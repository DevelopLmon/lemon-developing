import { normalize, train } from "./model.mjs";
import { shared } from "./profiles.mjs";

const cache = new WeakMap();
const packages = ["web","pro","premium"];
const names = { web:"Starter", pro:"Pro", premium:"Premium", bot:"Finn", care:"Betreuung" };
const money = x => x.toLocaleString("de-DE",{maximumFractionDigits:2})+" €";
const danger = /\b(notfall|feuer|es brennt|brand|gasgeruch|riecht nach gas|gasleck|atemnot|keine luft|bewusstlos|brustschmerz\w*|lebensgefahr|schwer verletzt|herzinfarkt|schlaganfall|stark\w* blutung)\b/;
export function isUrgent(input) { return danger.test(normalize(input)); }

export function newDialog(profile) {
  const {topics,prices}=profile;
  if (!cache.has(profile)) cache.set(profile,train({
    ...shared, ...Object.fromEntries(Object.entries(topics).map(([id,fact])=>[id,fact.samples])),
  }));
  const predict=cache.get(profile);
  let picked=[],last="",pending="",lastRequest="";
  const result=(text,opts={})=>{
    if(opts.action==="offer") pending="offer";
    if(opts.action==="callback") pending="";
    return {text,request:lastRequest,...opts};
  };

  function pricing(keys, question) {
    const selected=new Set(keys);
    const plans=packages.filter(p=>selected.has(p));
    picked=[...selected];
    const parts=[];
    const extras=selected.has("bot") ? prices.chatbot : 0;
    for(const plan of plans) {
      const rate=prices[plan==="web"?"starter":plan];
      const sum=(Math.round(rate*100)+Math.round(extras*100))/100;
      parts.push(names[plan]+(extras?" mit Finn":"")+" ab "+money(sum)+" einmalig.");
    }
    if(!plans.length && extras) parts.push("Finn kostet ab "+money(extras)+" für die einmalige Einrichtung.");
    if(selected.has("care")) parts.push("Die optionale Betreuung kostet ab "+money(prices.care)+" pro Monat.");
    parts.push("Die Leistungen sind gemäß § 19 UStG umsatzsteuerfrei. Verbindlich ist das individuelle Angebot von Leon.");
    if(plans.length===1 && extras) parts.push("Davon entfallen "+money(extras)+" auf die Chatbot-Einrichtung.");
    if(selected.size===1 || /inklusive|enthalten|dabei|drin|unterschied/.test(question)) {
      for(const key of selected) parts.push(topics[key].answer);
    } else {
      if(selected.has("care") && plans.length) parts.push("Die Betreuung beginnt nach dem enthaltenen Support oder der Wartung.");
      if(extras) parts.push("Nur bei vereinbarter externer KI können zusätzliche Nutzungsgebühren anfallen.");
    }
    if(plans.length) parts.push("Domain und Hosting werden separat kalkuliert.");
    if(selected.size===1 && selected.has("web")) parts.push("Reicht dir eine Seite oder brauchst du mehrere Unterseiten?");
    return result(parts.join(" "),{selection:plans.length<=1?picked.slice():undefined,topic:"quote"});
  }

  return function ask(input) {
    const raw=String(input).trim().slice(0,480);
    const q=normalize(raw);
    if(isUrgent(raw)) {
      lastRequest=last=pending="";picked=[];
      return result("Bei akuter Gefahr in Deutschland ruf sofort 112. Dieser Chat ist kein Notdienst und löst keinen Einsatz aus.",{urgent:true,request:""});
    }
    if(!q && !raw) return result("Was möchtest du wissen?");
    if(/^(nein|abbrechen|vergiss es|stopp|stop)$/.test(q)) {
      pending="";picked=[];last="";lastRequest="";
      return result("Okay. Was möchtest du stattdessen wissen?");
    }
    const tableInquiry=profile.demo && topics.table && /\b(tisch\w*|reservier\w*|plaetze|platz)\b/.test(q);
    const label=tableInquiry ? "table" : predict(q).label;
    if(/^(ja|ja bitte|gerne|bitte|okay|ok|ja gerne|ja gern|bitte ja)$/.test(q) && pending==="offer"){
      return result("Hier kannst du deinen Rückruf vorbereiten.",{action:"callback"});
    }
    const wantsCall=/rueckruf|zurueckruf|ruf(t|en)?\b.*\bzurueck|bitte anrufen|mich anrufen/.test(q) || label==="callback";
    if (/\b(kein\w*|nicht)\b.*(ruf|kontakt)|\bruf\w* .*nicht\b/.test(q)) {
      pending="";return result("Okay, ich bereite keinen Rückruf vor. Was möchtest du wissen?");
    }
    if(wantsCall) {
      if(!/@|\d{5,}/.test(raw) && (raw.length>34 || /wegen|zum thema|betreff|zu(m|r)? (dem |der )?\w+/.test(q))) lastRequest=raw;
      return result("Ich kann einen Rückrufwunsch vorbereiten. Prüfe die Angaben anschließend selbst. Ein Termin ist damit noch nicht bestätigt.",{action:"callback"});
    }
    if(prices) {
      let detail="";
      if(/kuendig|laufzeit|vertragsdauer|mindestdauer|wie lange .*betreuung/.test(q) && !/domain|hosting/.test(q))
        detail=topics.care.answer;
      else if(/(wie (funktionier|arbeit)|generativ|welche ki|bist du .*ki|chatgpt|sprachmodell|datenschutz|speicherst)/.test(q) && /finn|chatbot|\bdu\b|\bki\b|chatgpt|sprachmodell|datenschutz/.test(q))
        detail="Ich ordne Fragen im Browser einem Thema zu und zeige vorbereitete Antworten. Übernommene Angaben bleiben im Formular, bis du es absendest oder sie entfernst. Einzelheiten stehen im Datenschutz.";
      else if(/^wer (ist|steckt|betreibt)|inhaber|gruender/.test(q) && /studio|coresites|inhaber|gruender/.test(q))
        detail="Leon Schächtel hat CoreSites Studio in Zeven gegründet und ist dein persönlicher Ansprechpartner.";
      else if(/\b(software\w*|webapp\w*|webanwendung\w*|automatisierung\w*|automatisieren|schnittstell\w*|dashboard\w*)\b/.test(q) && !/chatbot|finn/.test(q))
        detail="Leon prüft die technische Machbarkeit im kostenlosen Erstgespräch. Der Preis hängt vom Umfang ab. Welcher Arbeitsschritt kostet dich Zeit und welche Programme nutzt du dafür?";
      else if(/(gehoert|eigentum|nutzungsrecht|rechte an)/.test(q))
        detail="Leon hält im Angebot fest, welche Dateien, Zugänge und Nutzungsrechte du erhältst. Für externe Inhalte können eigene Lizenzbedingungen gelten.";
      else if(/korrektur|aenderungsrunden|feedbackrunden/.test(q))
        detail="Bei allen drei Website-Paketen sind zwei Korrekturrunden enthalten. Sammle dafür am besten die Rückmeldungen zu jeder Version.";
      else if(/(ueberarbeit|modernisier|relaunch|redesign)/.test(q))
        detail="Ja, Leon prüft auch bestehende Websites. Was möchtest du verbessern, zum Beispiel die mobile Darstellung oder die Kontaktaufnahme?";
      else if(/(premium|enthalten|inklusive|unterschied|support)/.test(q) && /wartung/.test(q) && !/kosten|preis|wie teuer|zusaetzlich/.test(q))
        detail=topics.premium.answer+" Support hilft bei Bedienfragen. Neue Funktionen und Inhaltsänderungen sind separat zu vereinbaren.";
      if(detail){lastRequest=raw;pending="";return result(detail,{direct:true});}
    }
    if((prices && /\bleon\b/.test(q)) || label==="human" || /\b(mensch|mitarbeiter|kontakt|telefonnummer)\b/.test(q))
      return result(prices ? "Leon Schächtel ist dein persönlicher Ansprechpartner. Möchtest du eine Rückrufnotiz für ihn vorbereiten?" : "Möchtest du eine Rückrufnotiz für den Betrieb vorbereiten?",{action:"offer"});
    if(/^(hallo|hey|guten tag|guten morgen|hi|moin|servus|hallo finn|hey finn|guten abend)$/.test(q)) return result(profile.welcome);
    if(label==="greet" && !/kost|preis|website|chatbot/.test(q)) return result(profile.welcome);
    if(label==="thanks" && q.split(" ").length<=4) return result("Gerne. Was möchtest du noch klären?");
    if(pending==="date" && !/preis|kost|teuer/.test(q) && /\d|woche|monat|ende|anfang|bald|sofort/.test(q)){
      lastRequest=("Website · Wunschtermin und Umfang · "+raw).slice(0,480);pending="";
      return result("Ich kann das als Wunsch für das Erstgespräch festhalten. Leon prüft, ob der Termin passt.",{action:"offer"});
    }
    if(prices) {
      if(/\b(alle (pakete|preise)|paketvergleich|preisliste|pakete vergleichen)\b/.test(q)) {
        return result(packages.map(k=>names[k]+" ab "+money(prices[k==="web"?"starter":k])).join(", ")+" einmalig. Die Einrichtung von Finn kostet zusätzlich ab "+money(prices.chatbot)+", Betreuung ab "+money(prices.care)+" pro Monat. Domain und Hosting sind separat. Welches Paket interessiert dich?",{direct:true});
      }
      if(/betreuung|pflegepaket/.test(q) && /\b(muss|muesste|pflicht|noetig|notwendig|verpflichtend|zwingend|obligatorisch)\b/.test(q)){
        lastRequest=raw;
        return result("Nein, die Betreuung ab "+money(prices.care)+" pro Monat ist freiwillig. Finn lässt sich einzeln einrichten. Nur bei vereinbarter externer KI sind zusätzliche Nutzungsgebühren möglich.");
      }
      const includes = {
        web:/\b(website\w*|webseite\w*|homepage\w*|hompage|webdesign|internetauftritt|internetseite|onepager|one pager|landingpage|starter\w*|eine seite)\b/,
        pro:/\b(pro(?! monat| jahr| stunde| tag)|propaket|mehrere|mehrseitig\w*|unterseiten|cms)\b/,
        premium:/\b(premium\w*|sonderfunktionen|mehr als acht seiten)\b/,
        bot:/\b(finn|digitale\w* assistent\w*|bot|chatbot\w*|chat bot|ki assistent\w*|chatfunktion)\b/,
        care:/\b(betreuung\w*|pflege|pflegepaket|wartung\w*|websitepflege|updates)\b/,
      };
      const query=q.replace(/^(hallo |moin |hey |hi )?finn (?=was |warum |wie |wann |kann|welche|bitte |ich |gibt |rechn)/,"");
      const found=Object.keys(includes).filter(k=>includes[k].test(query));
      if(found.includes("web") && found.some(k=>k==="pro"||k==="premium") && !/starter/.test(q)) found.splice(found.indexOf("web"),1);
      const add= /^(und|mit|plus|zusaetzlich|noch|dazu|inklusive)\b|\bdazu\b/.test(q);
      const without=q.split(/\b(?:ohne|kein|keine|keinen|entferne)\b/).slice(1).join(" ");
      const omitted=Object.keys(includes).filter(k=>without && includes[k].test(without.split(/\b(?:aber|dafuer|stattdessen|mit)\b/)[0]));
      let use=found.filter(k=>!omitted.includes(k));
      if(/schon eine|vorhanden|bestehend|bereits eine|^nur (den |der |die |das )?(chatbot|finn|betreuung)|habe eine (eigene )?web/.test(q) && use.length>1) use=use.filter(k=>k!=="web");
      if(/mehr als acht seiten/.test(q)) use=use.filter(k=>k!=="pro");
      if((label==="timing" && !found.includes("bot")) || (found.includes("web") && /wie (lange|lang|schnell)|wann .*fertig/.test(q))) {
        pending="date";lastRequest=raw;return result(topics.timing.answer);
      }
      if((label==="domain" || /\b(domain|hosting)\b/.test(q)) && !found.includes("bot")) { lastRequest=raw;return result(topics.domain.answer); }
      if(!use.length && !omitted.length && names[label]) use=[label];
      if(!use.length && !omitted.length && /\b(unter)?seiten?\b/.test(q) && /preis|kost|teuer/.test(q)) use=["web"];
      const follow=/^(was kostet (das|es)|was ist (da |alles )?(enthalten|dabei|drin)|was ist da (alles |mit )?(drin|dabei)|wie teuer ist das|wie viel insgesamt|und zusammen|zusammen|was kostet das zusammen)$/.test(q);
      if(follow && picked.length) use=picked.slice();
      if((add || omitted.length) && !/\bnur\b/.test(q)) {
        let before=picked.filter(k=>!omitted.includes(k));
        if(use.some(k=>packages.includes(k))) before=before.filter(k=>!packages.includes(k));
        use=[...new Set([...before,...use])];
      }
      if(omitted.length && !use.length) {
        picked=[];return result("Welche Leistung interessiert dich stattdessen?",{selection:[]});
      }
      if(use.length){
        last="quote";pending="";
        lastRequest="Interesse an "+use.map(k=>names[k]).join(", ");
        return pricing(use,q);
      }
    }
    if(profile.demo && !tableInquiry && topics.hours && /\b(sonntags?|montags?|dienstags?|mittwochs?|donnerstags?|freitags?|heute|morgen|feiertag)\b/.test(q) && (label==="hours"||q.split(" ").length<4||/\b(auf|oeffnet|offen|geoeffnet|oeffnungszeiten)\b/.test(q))) {
      lastRequest=raw;pending="offer";
      return result("Mir liegen nur die regulären Zeiten für Samstag vor. Für deinen Wunschtag kann das Café die Öffnung bestätigen. Möchtest du einen Rückruf?",{action:"offer"});
    }
    if(tableInquiry || (pending==="table" && topics.table && /\d|heute|morgen|\w+tag|mittwoch|personen|uhr|zwei|drei|vier|fuenf/.test(q) && !/offen|oeffnungs|geoeffnet|bezahlen|karte/.test(q))) {
      const alongside=pending==="table" && !/\b(tisch|reservierung)\b/.test(q);
      const bareCount=/^(eins?|zwei|drei|vier|fuenf|sechs|sieben|acht|neun|zehn|\d{1,2})$/.test(q);
      const entry=alongside && bareCount ? raw+" Personen" : raw;
      lastRequest=alongside ? (lastRequest+" · "+entry).slice(0,480) : raw;
      const details=normalize(lastRequest);
      const date=/\b(morgen|heute|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\b/.test(details) || /\b\d{1,2}[./]\d{1,2}\b/.test(lastRequest);
      const people=/\b(fuer|zu) (ein\w*|zwei\w*|drei\w*|vier\w*|fuenf\w*|sechs|sieben|acht|\d+)\b|\b(ein\w*|zwei|drei|vier|fuenf|sechs|sieben|acht|neun|zehn|\d+) (leute|person\w*|gaeste)\b/.test(details);
      const time=/\b\d+ (uhr|\d{2} uhr)\b/.test(details) || /\b([01]?\d|2[0-3]):[0-5]\d\b/.test(lastRequest);
      if(date && people && time) return result("Das Café muss den Tisch bestätigen. Soll ich eine Rückrufnotiz vorbereiten?",{action:"offer"});
      pending="table";
      const missing=[!date?"an welchem Tag":"",!time?"um wie viel Uhr":"",!people?"für wie viele Personen":""].filter(Boolean);
      const end=missing.pop();
      const question=missing.length ? missing.join(", ")+" und "+end : end;
      return result("Nur das Café kann einen Tisch bestätigen. "+question[0].toUpperCase()+question.slice(1)+" möchtest du anfragen?",{topic:"table"});
    }
    const parts=raw.split(/\bund\b|[?;]/i).map(x=>x.trim()).filter(x=>x.length>3);
    const matches=new Set(parts.length>1 && !prices ? parts.map(x=>predict(x).label).filter(i=>topics[i]) : []);
    if(topics[label] && !matches.size) matches.add(label);
    if(matches.size){
      const ids=[...matches].slice(0,2);
      last=ids[0];pending=ids.includes("table")?"table":"";
      lastRequest=raw;
      return result(ids.map(id=>topics[id].answer).join(" "),{topic:last});
    }
    if(last && topics[last] && /^(mehr|und sonst|was noch|was genau)$/.test(q)) return result(topics[last].answer);
    if(pending==="offer" && lastRequest && (lastRequest+" · "+raw).length<=480) {
      lastRequest=(lastRequest+" · "+raw).slice(0,480);
      return result(prices ? "Soll ich zu diesem Anliegen einen Rückruf durch Leon vorbereiten?" : "Soll ich dazu eine Rückrufnotiz vorbereiten?",{action:"offer"});
    }
    lastRequest=raw;pending="offer";
    return result(prices ? "Das kann Leon persönlich mit dir klären. Du kannst ihm schreiben oder hier einen Rückruf vorbereiten." : "Dazu habe ich keine bestätigte Information. Soll ich eine Rückrufnotiz vorbereiten?",{action:"offer",unknown:true});
  };
}
