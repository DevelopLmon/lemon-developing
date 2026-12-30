import test from "node:test";
import assert from "node:assert/strict";
import {newDialog} from "../public/finn/engine.mjs";
import {studio,cafe} from "../public/finn/profiles.mjs";
import template from "../public/finn/kundenprofil.mjs";

const prices={starter:499,pro:999,premium:1999,chatbot:299,care:49};
const agency=studio(prices);

test("Einmalig und monatlich trennen, auch bei Folgefragen",()=>{
  const ask=newDialog(agency);
  const a=ask("Was kostet eine Website mit Chatbot?");
  assert.match(a.text,/798 € einmalig/);
  assert.doesNotMatch(a.text,/49 € pro Monat/);
  const b=ask("Und mit Betreuung?");
  assert.match(b.text,/798 € einmalig/);
  assert.match(b.text,/49 € pro Monat/);
  assert.deepEqual(b.selection,["web","bot","care"]);
  assert.deepEqual(ask("Ohne Chatbot").selection,["web","care"]);
  assert.deepEqual(ask("Und mit Pro?").selection.sort(),["care","pro"]);
  assert.deepEqual(ask("Nur Finn").selection,["bot"]);
});
test("Andere Preise, bestehende Seite und Ausschlüsse",()=>{
  assert.match(newDialog(studio({...prices,starter:400.55,chatbot:210.65}))("Website mit Chatbot").text,/611,2 €/);
  assert.deepEqual(newDialog(agency)("Ich habe eine Website und möchte nur den Bot").selection,["bot"]);
  assert.deepEqual(newDialog(agency)("Starter und Bot aber keine Betreuung").selection,["web","bot"]);
  assert.deepEqual(newDialog(agency)("Kann ich selbst Texte ändern?").selection,["pro"]);
});
test("Freitext bleibt bei einer Übergabe erhalten",()=>{
  for (const p of [agency,cafe,template]){
    const ask=newDialog(p);
    const text="Steuerketten Wechsel";
    const r=ask(text);
    assert.equal(r.action,"offer");
    assert.equal(r.request,text);
    assert.equal(r.unknown,true);
    const b=ask("Ja, gerne!");
    assert.equal(b.action,"callback");
    assert.equal(b.request,text);
  }
  for(const text of ["Was kostet der Steuerkettenwechsel?", "Wie lange dauert der Steuerkettenwechsel?","Gibt es Pizza?","Was kostet ein Auto?","Was kostet ein Logo?"]) {
    assert.equal(newDialog(agency)(text).unknown,true);
  }
});
test("Betriebsprofile bleiben getrennt",()=>{
  for (const p of [agency,cafe,template]){
    for (const idea of p.ideas) assert.ok(!newDialog(p)(idea).unknown,idea);
  }
  assert.equal(newDialog(agency)("Kann ich bei euch mit Karte bezahlen?").unknown,true);
  assert.match(newDialog(cafe)("Kann ich bei euch mit Karte bezahlen?").text,/bar oder mit Karte/);
  assert.match(newDialog(cafe)("Wann habt ihr auf?").text,/9 bis 16/);
  assert.match(newDialog(cafe)("Wann habt ihr samstags auf?").text,/9 bis 16/);
  assert.doesNotMatch(newDialog(cafe)("Öffnungszeiten am Sonntag?").text,/9 bis 16/);
  assert.match(newDialog(template)("Wann kann ich vorbeikommen?").text,/montags bis freitags/);
});
test("Tischanfrage ohne erfundene Buchung",()=>{
  const ask=newDialog(cafe);
  const message="Tisch für vier am Samstag?";
  const a=ask(message);
  assert.match(a.text,/wie viel Uhr/);
  assert.doesNotMatch(a.text,/Personen/);
  assert.equal(ask("um 12 Uhr").action,"offer");
  const b=ask("ja");
  assert.equal(b.action,"callback");
  assert.equal(b.request,message+" · um 12 Uhr");
});
test("Übergabe, Gesprächsabbruch, Notfälle",()=>{
  const ask=newDialog(agency);
  assert.equal(ask("Wie lange dauert die Website?").request,"Wie lange dauert die Website?");
  assert.equal(ask("Drei Seiten in 4 Wochen").action,"offer");
  assert.equal(ask("Ja").action,"callback");
  assert.equal(ask("Nein").request,"");
  assert.notEqual(ask("Ich möchte keinen Rückruf").action,"callback");
  assert.equal(ask("Ein Mensch bitte").action,"offer");
  assert.equal(ask("ja").action,"callback");
  for (const text of ["Bitte Rückruf, es brennt","Atemnot","Notfall","Gasgeruch"]){
    const r=ask(text);
    assert.ok(r.urgent);
    assert.equal(r.request,"");
    assert.equal(r.action,undefined);
    assert.match(r.text,/112/);
  }
});

test("Alle 15 Kombinationen trennen Einrichtung und monatliche Betreuung",()=>{
  for(const plan of ["","web","pro","premium"]) for(const bot of [false,true]) for(const care of [false,true]){
    const keys=[plan,bot&&"bot",care&&"care"].filter(Boolean);
    if(!keys.length) continue;
    const q=keys.map(k=>({web:"Starter",pro:"Pro",premium:"Premium",bot:"Chatbot",care:"Betreuung"})[k]).join(" mit ");
    const a=newDialog(agency)(q);
    assert.deepEqual(a.selection,keys,q);
    const once=(prices[plan==="web"?"starter":plan]||0)+(bot?prices.chatbot:0);
    if(once) assert.ok(a.text.includes(once.toLocaleString("de-DE")+" €"),a.text);
    assert.equal(a.text.includes("49 € pro Monat"),care,a.text);
  }
});
test("Machbarkeit, Wartung und unvollständige Tischanfragen",()=>{
  assert.match(newDialog(agency)("Wie teuer ist eine individuelle Software?").text,/Machbarkeit/);
  assert.equal(newDialog(agency)("Was ist in der Premium Wartung enthalten?").selection,undefined);
  const ask=newDialog(cafe);
  assert.equal(ask("Einen Tisch bitte").topic,"table");
  assert.match(ask("Samstag").text,/Uhr/);
  assert.match(ask("12:30").text,/Personen/);
  assert.equal(ask("vier").action,"offer");
  assert.match(ask("ja").request,/Samstag · 12:30 · vier Personen/);
});

test("Finn als Anrede und als Zusatzleistung unterscheiden",()=>{
  assert.deepEqual(newDialog(agency)("Finn mit Betreuung").selection,["bot","care"]);
  assert.deepEqual(newDialog(agency)("Finn, was kostet Pro?").selection,["pro"]);
  assert.match(newDialog(agency)("Zeig alle Pakete").text,/Starter ab 499 €.*Pro ab 999 €.*Premium ab 1.999 €/);
});

test("Finn erklärt Betreuung, lokale Antworten und persönlichen Kontakt", () => {
  const ask = newDialog(agency);
  assert.match(ask("Wie kann ich die Betreuung kündigen?").text, /14 Tagen Frist zum Monatsende/);
  assert.match(ask("Wie funktioniert Finn?").text, /vorbereitete Antworten/);
  assert.match(ask("Wer ist der Inhaber?").text, /Leon Schächtel/);
  assert.match(ask("Wie erreiche ich Leon?").text, /Leon Schächtel/);
  assert.deepEqual(ask("Was kostet ein digitaler Assistent?").selection, ["bot"]);
});
