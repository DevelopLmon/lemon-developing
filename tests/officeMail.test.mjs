import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import ts from "typescript";

// Isolated route test. Supply a temporary SQLite DB, a fake inbox and a mock
// session so no local Vercel secrets, real mail or existing records are used.
const require = createRequire(import.meta.url);
async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), "coresites-mail-"));
  const env = {
    DATABASE_URL: "file:" + join(dir, "test.db"), NODE_ENV: "production", AUTH_SECRET: "isolated-test-only",
    NEXT_PUBLIC_STUDIO_PREVIEW: "0", RESEND_API_KEY: "test-only",
    CONTACT_TO_EMAIL: "office@example.invalid", CONTACT_FROM_EMAIL: "forms@example.invalid",
  };
  const ctx = { env, requests: [], role: null, response: () => Response.json({ id: "fake" }) };
  const modules = new Map([
    ["next/cache", { revalidatePath: () => {} }],
    ["sharp", { default: require("sharp") }],
    ["@/lib/auth", { auth: async () => ({ user: { role: ctx.role } }) }],
    ["@emailjs/browser", { default: { send: async (...args) => ctx.requests.push(args) } }],
  ]);
  function load(name) {
    if (modules.has(name)) return modules.get(name);
    if (!name.startsWith("@/")) return require(name);
    const file = new URL("../src/" + name.slice(2) + ".ts", import.meta.url);
    const source = ts.transpileModule(readFileSync(file, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const exports = {};
    const send = async (url, opts) => {
      ctx.requests.push({ url, ...opts, data: JSON.parse(opts.body) });
      return ctx.response();
    };
    new Function("exports", "require", "process", "fetch", source)(exports, load, { env }, send);
    modules.set(name, exports);
    return exports;
  }
  ctx.db = load("@/lib/prisma").prisma;
  t.after(async () => {
    await ctx.db.$disconnect();
    await rm(dir, { recursive: true, force: true });
  });
  await ctx.db.$executeRaw`CREATE TABLE Inquiry (id TEXT PRIMARY KEY, name TEXT NOT NULL,
    email TEXT NOT NULL, company TEXT, phone TEXT, message TEXT, status TEXT DEFAULT 'NEU',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP)`;
  const { POST } = load("@/app/api/kontakt/route");
  ctx.submit = (extra = {}, headers = {}) => POST(new Request("https://example.invalid/api/kontakt", {
    method: "POST", headers: { origin:"https://example.invalid", "content-type":"application/json", ...headers }, body: JSON.stringify({ name: "Test", email: "guest@example.invalid",
      phone: "000 000", message: "Paket Starter\n\nRückruf gewünscht · Mittwoch ab 14 Uhr", ...extra }),
  }));
  ctx.sendExample = load("@/app/admin/anfragen/mailTest").sendExample;
  ctx.load = load;
  return ctx;
}

test("Vorschau sperrt Besucher. Nur Admins können das feste Beispiel senden.", async t => {
  const f = await fixture(t);
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW = "1";
  delete f.env.CONTACT_FROM_EMAIL;
  assert.equal((await f.submit()).status, 403);
  for (const role of [null, "CUSTOMER"]) {
    f.role = role;
    assert.match(await f.sendExample(), /anmelden/);
  }
  assert.equal(f.requests.length, 0);
  f.role = "ADMIN";
  for (let i = 0; i < 3; i++) assert.match(await f.sendExample(), /angenommen/);
  assert.match(await f.sendExample(), /aufgebraucht/);
  assert.equal(f.requests.length, 3);
  assert.equal(await f.db.inquiry.count(), 0);
  const { data } = f.requests[0];
  assert.equal(data.from, "onboarding@resend.dev");
  assert.deepEqual(data.to, [f.env.CONTACT_TO_EMAIL]);
  assert.match(data.subject, /^\[TEST\]/);
  assert.match(data.text, /erfunden/);
  assert.equal(data.reply_to, undefined);
});

test("Erst speichern, dann festes Postfach benachrichtigen. Kein zweiter Browserversand.", async t => {
  const f = await fixture(t);
  let rowsAtSend;
  f.response = async () => {
    rowsAtSend = await f.db.inquiry.count();
    return Response.json({ id: "fake" });
  };
  const result = await (await f.submit({ to: "stranger@example.invalid", from: "other@example.invalid" })).json();
  assert.equal(rowsAtSend, 1);
  assert.equal(result.legacyEmail, false);
  assert.equal(f.requests.length, 1);
  const { url, headers, data } = f.requests[0];
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(headers["Idempotency-Key"], "inquiry/" + result.id);
  assert.deepEqual(data.to, [f.env.CONTACT_TO_EMAIL]);
  assert.equal(data.from, f.env.CONTACT_FROM_EMAIL);
  assert.equal(data.reply_to, "guest@example.invalid");
  assert.match(data.text, /000 000/);
  assert.match(data.text, /Mittwoch ab 14 Uhr/);
  assert.equal(data.html, undefined);
  assert.equal((await f.submit({ email: "guest@example.invalid\nBcc: other@example.invalid" })).status, 400);
  await f.db.$executeRaw`DROP TABLE Inquiry`;
  assert.equal((await f.submit()).status, 500);
  assert.equal(f.requests.length, 1);
});

test("Fehler verlieren keine Anfrage. Testabsender und falsche Empfänger bleiben gesperrt.", async t => {
  const f = await fixture(t);
  f.response = () => { throw new Error("offline"); };
  for (const from of ["forms@example.invalid", "onboarding@resend.dev", ""]) {
    f.env.CONTACT_FROM_EMAIL = from;
    const result = await (await f.submit()).json();
    assert.equal(result.ok, true);
    assert.equal(result.legacyEmail, false);
  }
  f.env.CONTACT_FROM_EMAIL = "forms@example.invalid";
  f.env.CONTACT_TO_EMAIL = "a@example.invalid,b@example.invalid";
  assert.equal((await (await f.submit()).json()).ok, true);
  assert.equal(f.requests.length, 1);
  delete f.env.CONTACT_FROM_EMAIL;
  delete f.env.CONTACT_TO_EMAIL;
  assert.equal((await (await f.submit()).json()).legacyEmail, false);
  assert.equal(await f.db.inquiry.count(), 5);
});

test("Ablehnung, unklare Antworten und Tagesgrenze lösen keine Zweitzustellung aus.", async t => {
  const f = await fixture(t);
  f.role = "ADMIN";
  f.response = () => Response.json({ id: "ignored" }, { status: 403 });
  assert.match(await f.sendExample(), /unbestätigt/);
  f.response = () => Response.json({});
  assert.match(await f.sendExample(), /unbestätigt/);
  f.response = () => Response.json({ id: "fake" });
  await f.submit();
  await f.db.$executeRaw`UPDATE OfficeMailQuota SET used=24 WHERE slot=0`;
  const last = await Promise.all([f.submit(), f.submit()]);
  for (const receipt of last) assert.equal((await receipt.json()).legacyEmail, false);
  assert.equal(await f.db.inquiry.count(), 3);
  assert.equal(f.requests.length, 4);
  await f.db.$executeRaw`UPDATE OfficeMailQuota SET day='1999-12-31' WHERE slot=0`;
  await f.submit();
  assert.equal(f.requests.length, 5);
});

function useEmailJs(f) {
  delete f.env.CONTACT_FROM_EMAIL;
  delete f.env.CONTACT_TO_EMAIL;
  Object.assign(f.env, {
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: "template-test", NEXT_PUBLIC_EMAILJS_SERVICE_ID: "service-test",
    NEXT_PUBLIC_STUDIO_TEST_TEMPLATE: "template-preview",
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: "public-test",
  });
}

test("Browsermodus gibt nur Admins das feste Beispiel nach Bestätigung zurück", async t => {
  const f = await fixture(t);
  useEmailJs(f);
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW = "1";
  assert.equal((await f.submit()).status, 403);
  assert.match(await f.sendExample(true), /anmelden/);
  f.role = "ADMIN";
  assert.match(await f.sendExample(), /Empfänger/);
  const { browserExample } = await f.sendExample(true);
  assert.match(browserExample.name, /TEST/);
  assert.match(browserExample.message, /Mittwoch ab 14 Uhr/);
  assert.equal(browserExample.email, "erika@example.invalid");
  assert.equal(await f.db.inquiry.count(), 0);
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW = "0";
  assert.equal((await (await f.submit()).json()).legacyEmail, true);
  assert.equal(await f.db.inquiry.count(), 1);
  assert.equal(f.requests.length, 0);
});

test("EmailJS mit privatem Schlüssel sendet nur über den Server", async t => {
  const f = await fixture(t);
  useEmailJs(f);
  f.env.EMAILJS_PRIVATE_KEY = "private-test";
  f.role = "ADMIN";
  f.response = () => new Response("OK");
  assert.match(await f.sendExample(), /Empfänger/);
  assert.match(await f.sendExample(true), /angenommen/);
  assert.match(f.requests[0].data.template_params.message, /TEST/);
  const result = await (await f.submit({ to_email: "ignore@example.invalid" })).json();
  assert.equal(result.legacyEmail, false);
  assert.equal(JSON.stringify(result).includes("private-test"), false);
  const { data, url } = f.requests[1];
  assert.equal(url, "https://api.emailjs.com/api/v1.0/email/send");
  assert.equal(data.accessToken, "private-test");
  assert.equal(data.service_id, "service-test");
  assert.equal(data.template_id, "template-test");
  assert.equal(data.user_id, "public-test");
  assert.match(data.template_params.time, /\d{2}:\d{2}/);
  assert.deepEqual(data.template_params, {
    from_email: "guest@example.invalid", from_name: "Test", company: "", phone: "000 000",
    message: "Paket Starter\n\nRückruf gewünscht · Mittwoch ab 14 Uhr",
    time: data.template_params.time,
  });
  f.response = () => new Response("Forbidden", { status: 403 });
  assert.equal((await (await f.submit()).json()).legacyEmail, false);
  assert.match(await f.sendExample(true), /unbestätigt/);
  assert.equal(f.requests.length, 4);
  assert.equal(await f.db.inquiry.count(), 2);
});

test("Vorschau nutzt nur eine separate Testvorlage und lässt eigene Angaben im Browser", async t => {
  const f = await fixture(t);
  useEmailJs(f);
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW = "1";
  const { contactExample, testExample } = f.load("@/lib/contactExample");
  const { inquiryMessage } = f.load("@/lib/offers");
  const { sendBrowserMail } = f.load("@/lib/browserMail");
  const { emailJsConfig } = f.load("@/lib/emailJs");
  const extras = { chatbot: true, care: true };
  const fields = { ...contactExample, message: inquiryMessage("Starter", extras, contactExample.message) };
  const sample = testExample(fields, "Starter", extras);
  assert.ok(sample);
  for (const key of Object.keys(fields)) {
    assert.equal(testExample({ ...fields, [key]: "Eigene Angabe" }, "Starter", extras), null);
  }
  assert.equal(testExample(fields, "Pro", extras), null);
  assert.equal(testExample(fields, "Fremder Text", extras), null);
  for (const value of [undefined, "", "template-test"]) {
    f.env.NEXT_PUBLIC_STUDIO_TEST_TEMPLATE = value;
    assert.equal(emailJsConfig(), null);
    await assert.rejects(sendBrowserMail(sample));
  }
  assert.equal(f.requests.length, 0);
  f.env.NEXT_PUBLIC_STUDIO_TEST_TEMPLATE = "template-preview";
  await sendBrowserMail(sample);
  assert.equal(f.requests.length, 1);
  const [service, template, params, key] = f.requests[0];
  assert.deepEqual([service, template, key], ["service-test", "template-preview", "public-test"]);
  assert.equal(params.from_email, contactExample.email);
  assert.match(params.message, /^\[TEST\].*Kontaktformular/);
  assert.match(params.message, /Paket Starter.*Finn.*Monatliche Betreuung/);
  assert.match(params.message, /Mittwoch ab 14 Uhr/);
  assert.equal(params.to_email, undefined);
  assert.equal(await f.db.inquiry.count(), 0);
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW = "0";
  assert.equal(emailJsConfig().template, "template-test");
});

test("Posteingang trennt Paket und Finn-Rückruf von freiem Text", async t => {
  const { load } = await fixture(t);
  const { describeRequest, previewItems } = load("@/lib/inbox");
  const { inquiryMessage } = load("@/lib/offers");
  const note = "Beim bisherigen Anbieter fehlt die Galerie.\n\nKönnt ihr helfen?";
  const combined = inquiryMessage("Pro", { chatbot: true, care: true },
    "Rückruf gewünscht · morgen ab 10 Uhr\nAnliegen · " + note);
  assert.deepEqual(describeRequest(combined), {
    services: ["Paket Pro", "Finn", "Monatliche Betreuung"], callback: "morgen ab 10 Uhr", note,
  });
  assert.equal(describeRequest("Paket Pro mit Änderungswunsch\n\n" + note).note, "Paket Pro mit Änderungswunsch\n\n" + note);
  assert.equal(describeRequest(note).callback, "");
  for (const free of ["Rückruf", "Bitte um rückruf!", "Termin?\n\nRÜCKRUF ab 15 Uhr", "Rueckruf", "Ru\u0308ckruf", "Ein Rückruf wäre toll."]) {
    const parsed = describeRequest("Thema · Website\n\nPaket Pro\n\n" + free);
    assert.deepEqual(parsed.services, ["Website", "Paket Pro"]);
    assert.ok(parsed.callback);
    assert.equal(parsed.note, free);
  }
  for (const other of ["Rückrufnummer", "Produktrückruf", "", "Angebot bitte", "Rückrufe"]) {
    assert.equal(describeRequest(other).callback, "");
  }
  const rows = previewItems(Date.now());
  assert.equal(rows.filter(row => describeRequest(row.message).callback).length, 2);
  assert.equal(rows.every(row => row.email.endsWith("@example.invalid")), true);
});

test("Mailentwürfe schützen Bürodaten und übernehmen keine Eingaben ins Kunden-HTML", async t => {
  const { load } = await fixture(t);
  const { mailDesign } = load("@/lib/mailDesign");
  const fields = { name: "Anna & Max", company: "Test", email: "private@example.invalid",
    phone: "000 999", message: '<img src="x" onerror="alert(1)">\nGeheim' };
  const rendered = mailDesign("office", fields);
  assert.match(rendered, /Anna &amp; Max/);
  assert.match(rendered, /&lt;img/);
  assert.doesNotMatch(rendered, /<img src="x"/);
  assert.match(mailDesign("office"), /{{from_email}}/);
  assert.match(mailDesign("office"), /{{message}}/);
  assert.ok(mailDesign("office").includes("https://www.coresites-studio.de/admin/anfragen"));
  assert.ok(!mailDesign("receipt").includes("/admin/"));
  assert.doesNotMatch(mailDesign("receipt", fields), /Anna|private@|Geheim|000 999/);
  assert.doesNotMatch(mailDesign("receipt"), /{{/);
  assert.match(mailDesign("receipt"), /CoreSites Studio/);
});

test("Statuswechsel und Löschung nur in der Verwaltung, mit gültigem Status und außerhalb der Vorschau", async t => {
  const f = await fixture(t);
  const { PATCH, DELETE } = f.load("@/app/api/admin/anfragen/[id]/route");
  const { id } = await (await f.submit()).json();
  const ctx = { params: Promise.resolve({ id }) };
  const update = (status, origin = "https://example.invalid") => PATCH(
    new Request("https://example.invalid/api/admin/anfragen/" + id, {
      method: "PATCH", headers: { origin }, body: JSON.stringify({ status }),
    }), ctx);
  const remove = () => DELETE(new Request("https://example.invalid/api/admin/anfragen/" + id, { method: "DELETE" }), ctx);
  f.role = "CUSTOMER";
  assert.equal((await update("ABGESCHLOSSEN")).status, 401);
  assert.equal((await remove()).status, 401);
  f.role = "ADMIN";
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW = "1";
  assert.equal((await update("ABGESCHLOSSEN")).status, 403);
  assert.equal((await remove()).status, 403);
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW = "0";
  for (const bad of [null, "__proto__", "unbekannt", ["NEU"], {set:"NEU"}]) {
    assert.equal((await update(bad)).status, 400);
  }
  assert.equal((await update("NEU", "https://other.invalid")).status, 403);
  assert.equal((await f.db.inquiry.findUnique({ where: { id } })).status, "NEU");
  for (const status of ["IN_BEARBEITUNG", "ABGESCHLOSSEN", "NEU"]) {
    assert.equal((await update(status)).status, 200);
    assert.equal((await f.db.inquiry.findUnique({ where: { id } })).status, status);
  }
  assert.equal((await remove()).status, 200);
  assert.equal((await remove()).status, 404);
  assert.equal((await update("NEU")).status, 404);
  assert.equal(await f.db.inquiry.count(), 0);
  assert.equal(f.requests.length, 1);
});

test("Admin akzeptiert denselben öffentlichen Host bei intern abweichender Next-Adresse", async t => {
  const f = await fixture(t);
  const { PATCH } = f.load("@/app/api/admin/anfragen/[id]/route");
  const { id } = await (await f.submit()).json();
  f.role = "ADMIN";
  const update = headers => PATCH(new Request("http://localhost:3116/api/admin/anfragen/" + id, {
    method: "PATCH", body: JSON.stringify({ status: "IN_BEARBEITUNG" }),
    headers: { origin: "https://studio.example.invalid", host: "studio.example.invalid",
      "x-forwarded-proto": "https", "sec-fetch-site": "same-origin", ...headers },
  }), { params: Promise.resolve({ id }) });
  assert.equal((await update({ "sec-fetch-site": "cross-site" })).status, 403);
  assert.equal((await update({ origin: "https://wrong.example.invalid" })).status, 403);
  assert.equal((await update({})).status, 200);
});

test("Fremde Herkunft, Botfeld, ungültiges Telefon, große Anfragen und Wiederholungen stoppen vor der Speicherung", async t => {
  const f=await fixture(t);
  assert.equal((await f.submit({}, {origin:"https://other.invalid"})).status,403);
  assert.equal((await f.submit({}, {"content-type":"text/plain"})).status,415);
  assert.equal((await f.submit({website_url:"filled"})).status,400);
  assert.equal((await f.submit({phone:"test"})).status,400);
  assert.equal((await f.submit({message:"x".repeat(33000)})).status,413);
  assert.equal(await f.db.inquiry.count(),0);
  for(let i=0;i<6;i++) assert.equal((await f.submit()).status,200);
  assert.equal((await f.submit()).status,429);
  assert.equal(await f.db.inquiry.count(),6);
  assert.equal(f.requests.length,6);
});
test("Bestätigung nur einmal je Adresse und Stunde, ohne freien Nachrichtentext", async t=>{
  const f=await fixture(t);
  f.env.CONTACT_RECEIPTS_ENABLED="1";
  await f.submit({message:"niemals spiegeln"});
  await f.submit();
  assert.equal(f.requests.length,3);
  assert.deepEqual(f.requests[1].data.to,["guest@example.invalid"]);
  assert.doesNotMatch(f.requests[1].body,/niemals spiegeln/);
  f.response=()=>Response.json({}, {status:500});
  assert.equal((await f.submit({email:"next@example.invalid"})).status,200);
  assert.equal(f.requests.length,4);
});
test("EmailJS nutzt für Bestätigungen ausschließlich die separate Vorlage", async t=>{
  const f=await fixture(t);useEmailJs(f);
  Object.assign(f.env,{CONTACT_RECEIPTS_ENABLED:"1",EMAILJS_PRIVATE_KEY:"dummy",EMAILJS_RECEIPT_TEMPLATE_ID:"template-test"});
  f.response=()=>new Response("OK");
  await f.submit();
  assert.equal(f.requests.length,1);
  f.env.EMAILJS_RECEIPT_TEMPLATE_ID="receipt-only";
  await f.submit();
  assert.equal(f.requests[2].data.template_id,"receipt-only");
  assert.deepEqual(f.requests[2].data.template_params,{to_email:"guest@example.invalid"});
});

test("Das runde Profilbild kommt nur über die Verwaltung auf die Live-Seite", async t => {
  const f=await fixture(t);
  await f.db.$executeRawUnsafe("CREATE TABLE SiteContent(id TEXT PRIMARY KEY NOT NULL, key TEXT UNIQUE NOT NULL, label TEXT NOT NULL, section TEXT NOT NULL, value TEXT NOT NULL, updatedAt DATETIME NOT NULL)");
  const {POST}=f.load("@/app/api/admin/portraet/route");
  const {publishedPortrait}=f.load("@/lib/studioPortrait");
  const send=(photo,origin="https://example.invalid")=>POST(new Request("https://example.invalid/api/admin/portraet",{
    method:"POST",headers:{origin,"content-type":"application/json"},body:JSON.stringify({photo})
  }));
  const sharp=require("sharp");
  const sample=await sharp({create:{width:240,height:240,channels:3,background:"#85cdff"}}).withMetadata().jpeg().toBuffer();
  const data="data:image/jpeg;base64,"+sample.toString("base64");
  assert.equal(await publishedPortrait(),null);
  for (const role of [null,"CUSTOMER"]) {
    f.role=role;
    assert.equal((await send(data)).status,403);
  }
  f.role="ADMIN";
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW="1";
  assert.equal((await send(data)).status,404);
  f.env.NEXT_PUBLIC_STUDIO_PREVIEW="0";
  assert.equal((await send(data,"https://other.invalid")).status,403);
  assert.equal((await send("data:image/jpeg;base64,/9j/AAAA")).status,400);
  assert.equal((await send(data)).status,200);
  const stored=await publishedPortrait();
  assert.match(stored,/^data:image\/webp;base64,/);
  const img=await sharp(Buffer.from(stored.split(",")[1],"base64")).metadata();
  assert.equal(img.width,240);
  assert.equal(img.height,240);
  assert.equal(img.exif,undefined);
  assert.equal((await send(null)).status,200);
  assert.equal(await publishedPortrait(),null);
  assert.equal(f.requests.length,0);
});

test("Büro erhält berechnete Beträge, Rückruf und frühere Anfragen bleiben lesbar", async t => {
  const f = await fixture(t);
  const { describeRequest } = f.load("@/lib/inbox");
  assert.deepEqual(describeRequest("KI-Chatbot (einmalige Einrichtung)\n\nAlt").services, ["KI-Chatbot"]);
  const selection = { choice:"Pro", extras:{chatbot:true, care:true}, once:1 };
  const message = f.load("@/lib/offers").inquiryMessage("Pro", selection.extras,
    "Rückruf gewünscht · morgen\nAnliegen · Neue Website");
  assert.equal((await f.submit({ selection:{...selection, choice:"Privat"} })).status, 400);
  assert.equal((await f.submit({ selection:{...selection, extras:{chatbot:"no"}} })).status, 400);
  assert.equal((await f.submit({ selection, message })).status, 200);
  assert.match(f.requests[0].data.text, /einmalig ab 1\.298 € · monatlich ab 49 €/);
  const saved = await f.db.inquiry.findFirst();
  assert.equal(saved.message, message);
  assert.equal(describeRequest(saved.message).callback, "morgen");
  assert.equal(await f.db.inquiry.count(), 1);
});

test("Alle Pakete und Extras mit geänderten Centpreisen in Finn, Formular und Büromail", async t => {
  const f = await fixture(t);
  const { priceEstimate, officeEstimate } = f.load("@/lib/offers");
  const { newDialog } = await import("../public/finn/engine.mjs");
  const { studio } = await import("../public/finn/profiles.mjs");
  const prices = { starter:440.55, pro:975.90, premium:2010.75, chatbot:298.67, care:48.55 };
  const profile = studio(prices);
  for (const choice of ["","Starter","Pro","Premium"]) for (const chatbot of [false,true]) for (const care of [false,true]) {
    const extras = {chatbot,care};
    const line = officeEstimate(prices,{choice,extras});
    if (!choice && !chatbot && !care) {assert.equal(line, "");continue;}
    const question = [choice, chatbot && "Finn", care && "Betreuung"].filter(Boolean).join(" mit ");
    const answer = newDialog(profile)(question);
    const {once,monthly} = priceEstimate(prices,choice,extras);
    for(const n of [once,monthly].filter(Boolean)) {
      const rate = n.toLocaleString("de-DE") + " €";
      assert.ok(answer.text.includes(rate),question);
      assert.ok(line.includes(rate),question);
    }
    assert.equal(line.includes("monatlich"),care);
  }
});

test("Fehlerhafte Adressen führen weder zu einem Eintrag noch zu einer Mail", async t => {
  const f = await fixture(t);
  for(const email of ["..@example.org", "anna..b@example.org", "a@-example.de", "a@firma-.de", "a@firma..de"]) {
    assert.equal((await f.submit({ email })).status, 400);
  }
  assert.equal(await f.db.inquiry.count(), 0);
  assert.equal(f.requests.length, 0);
});

test("Spamschutz und Eingabegrenzen verhindern Speicherung und Versand", async t => {
  const f = await fixture(t);
  assert.equal((await f.submit({ website_url: "Testfeld" })).status, 400);
  assert.equal((await f.submit({}, { origin: "https://other.invalid" })).status, 403);
  assert.equal((await f.submit({}, { "content-type": "text/plain" })).status, 415);
  assert.equal((await f.submit({ message: "x".repeat(33000) })).status, 413);
  assert.equal(await f.db.inquiry.count(), 0);
  assert.equal(f.requests.length, 0);
  for (let i = 0; i < 6; i++) assert.equal((await f.submit()).status, 200);
  const sent = f.requests.length;
  assert.equal((await f.submit()).status, 429);
  assert.equal(await f.db.inquiry.count(), 6);
  assert.equal(f.requests.length, sent);
});
