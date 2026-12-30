import { studio, cafe } from "./profiles.mjs";
import template from "./kundenprofil.mjs";
import { newDialog, isUrgent } from "./engine.mjs";

function element(tag,text,cls) {
  const node=document.createElement(tag);
  node.textContent=text;
  if(cls) node.className=cls;
  return node;
}
function button(text,run,cls) {
  const btn=element("button",text,cls);
  btn.type="button";
  btn.addEventListener("click",run);
  return btn;
}
function handoff(name,detail) {
  const event=new CustomEvent(name,{detail,cancelable:true});
  window.dispatchEvent(event);
  return event.defaultPrevented;
}

class FinnChat extends HTMLElement {
  connectedCallback(){
    if(this.shadowRoot) return;
    const root=this.attachShadow({mode:"open"});
    const css=element("link","");
    css.rel="stylesheet";
    css.href=new URL("./widget.css",import.meta.url).href;
    // This markup is constant. Dynamic values are always text or input values.
    root.innerHTML=[
      '<button class="launch" aria-expanded="false" aria-controls="panel" type="button"><span aria-hidden="true">✦</span> Finn fragen</button>',
      '<section id="panel" aria-label="Chat mit Finn">',
      '<header><span class="mark" aria-hidden="true">✦</span><div><strong>Finn</strong><small id="brand"></small></div>',
      '<button type="button" class="reset">Neu starten</button><button type="button" class="close" aria-label="Chat schließen">×</button></header>',
      '<div class="switch" role="group" aria-label="Beispielbetrieb wechseln"><button type="button">CoreSites</button><button type="button">Café-Demo</button></div>',
      '<div class="main"><div class="log" role="log" aria-label="Verlauf" aria-live="polite" tabindex="0"></div><div class="typing" hidden aria-hidden="true"><i></i><i></i><i></i></div><div class="actions"></div></div>',
      '<div class="foot"><form class="compose"><input aria-label="Deine Frage an Finn" placeholder="Schreib deine Frage …" maxlength="480" autocomplete="off" required>',
      '<button class="send" aria-label="Frage stellen"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></button></form>',
      '<div class="tools"><button type="button" class="callback">Rückruf vorbereiten</button><span class="mode"></span></div>',
      '<small class="note"></small></div>',
      '<form class="review" hidden autocomplete="off"><strong>Rückrufnotiz prüfen</strong><p class="hint"></p>',
      '<label>Name<input name="person" maxlength="100" required></label><label>Telefonnummer<input name="phone" type="tel" inputmode="tel" maxlength="50" required></label>',
      '<label>Gewünschter Rückruf<input name="when" placeholder="z. B. morgen ab 15 Uhr" maxlength="120" required></label>',
      '<label>Anliegen<textarea name="issue" maxlength="480" rows="3" required></textarea></label>',
      '<div class="review-actions"><button type="submit" class="primary"></button><button type="button" class="back">Zurück</button></div>',
      '<p class="feedback" role="status"></p></form></section>'
    ].join("");
    root.prepend(css);
    const $=s=>root.querySelector(s);
    const panel=$("#panel"), launch=$(".launch"), close=$(".close"), main=$(".main"), log=$(".log"), actions=$(".actions");
    const compose=$(".compose"), input=$(".compose input"), review=$(".review"), foot=$(".foot"), feedback=$(".feedback");
    const callback=$(".callback"), brand=$("#brand"), tabs=[...root.querySelectorAll(".switch button")];
    const floating=this.hasAttribute("floating"), preview=this.dataset.preview==="1";
    const agency=this.dataset.studio ? studio(JSON.parse(this.dataset.studio)) : null;
    const online=agency && this.dataset.online==="1" && !preview;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const typing=$(".typing");
    let profile, ask, request="", generation=0, controller, replyTimer, pendingReply;
    function finishReply(){
      clearTimeout(replyTimer);
      typing.hidden=true;
      const reply=pendingReply;
      pendingReply=null;
      reply?.();
    }
    const useOffice=()=>profile===agency;
    const demo=()=>preview||profile.demo;
    const field=k=>review.elements.namedItem(k);
    const scroll=()=>{main.scrollTop=main.scrollHeight};
    const say=(text,cls="bot")=>{
      const row=element("div",text,cls);
      row.setAttribute("aria-label", (cls==="user"?"Du":"Finn")+" · "+text);
      log.append(row);
      while(log.childElementCount>40) log.firstChild.remove();
      scroll();
    };
    const contact=()=>{
      if(!profile.contact) return;
      try{
        const url=new URL(profile.contact,location.href);
        if(url.protocol!=="https:" && !(url.origin===location.origin && url.protocol==="http:")) return;
        const link=element("a",useOffice()?"Persönlicher Kontakt":"Zum Betrieb");link.href=url.href;
        actions.append(link);
      }catch{ /* Ignore invalid optional URLs. */ }
    };
    function cancel(){
      generation++;
      clearTimeout(replyTimer);
      pendingReply=null;
      typing.hidden=true;
      controller?.abort();
      controller=null;
    }
    function showChat(){
      review.hidden=true; main.hidden=foot.hidden=false;
      scroll();
    }
    function start(next){
      cancel();
      profile=next;
      ask=newDialog(profile);request="";
      brand.textContent=profile.title;
      log.replaceChildren();actions.replaceChildren();
      compose.reset();review.reset();feedback.textContent="";
      tabs.forEach((tab,i)=>tab.setAttribute("aria-pressed",String((i===0)===useOffice())));
      $(".mode").textContent="Automatisch";
      $(".note").textContent=demo()?"Nur Beispieldaten verwenden. Kein Versand.":"Keine sensiblen Daten eingeben. Antworten können Fehler enthalten.";
      callback.hidden=false;
      showChat();
      say(profile.welcome);
      for(const q of profile.ideas) actions.append(button(q,()=>send(q)));
      contact();main.scrollTop=0;
    }
    function openNote(){
      cancel();
      field("issue").value=request;
      feedback.textContent="";
      $(".hint").textContent=(demo()?"Nur Beispieldaten verwenden. ":"")+(useOffice()?"Ergänze im nächsten Schritt deine E-Mail. Die Übernahme allein verschickt nichts.":"Kopiere die Notiz und gib sie selbst an den Betrieb weiter. Kein automatischer Versand.");
      $(".primary").textContent=useOffice()?"Ins Kontaktformular übernehmen":"Notiz kopieren";
      main.hidden=foot.hidden=true;review.hidden=false;
      review.scrollTop=0;field("person").focus({preventScroll:true});
    }
    review.onsubmit=async e=>{
      e.preventDefault();
      const values=Object.fromEntries([...new FormData(review)].map(([key,v])=>[key,v.trim()]));
      const {person,phone,when,issue}=values;
      if(isUrgent(issue)) {showChat();send(issue);return;}
      if(!person||!when||!issue){feedback.textContent="Bitte fülle alle Felder aus.";return;}
      if(!/^\+?[\d ()\/.-]+$/.test(phone)||!/^\d{6,16}$/.test(phone.replace(/\D/g,""))){
        feedback.textContent="Bitte prüfe deine Telefonnummer (6 bis 16 Ziffern).";field("phone").focus();return;
      }
      const note="Rückruf gewünscht · "+when+"\nAnliegen · "+issue;
      if(useOffice()) {
        if(!handoff("finn-callback",{person,phone,note})){
          feedback.textContent="Keine Angaben übernommen. Prüfe bitte dein Kontaktformular.";
          return;
        }
        review.reset();showChat();
        say("Die Notiz steht im Kontaktformular. Es wurde noch nichts verschickt.");
        return;
      }
      const text=person+" · "+phone+"\n"+note;
      const n=generation;
      try{
        await navigator.clipboard.writeText(text);
        if(n===generation) feedback.textContent="Kopiert. Es wurde nichts versendet.";
      }catch{
        if(n===generation) feedback.textContent="Bitte manuell kopieren\n"+text;
      }
      review.scrollTop=review.scrollHeight;
    };
    async function onlineAnswer(question,btn){
      const n=generation;
      controller=new AbortController();
      btn.disabled=true;btn.textContent="Antwort wird erstellt …";
      typing.hidden=false;
      scroll();
      try{
        const response=await fetch("/api/finn",{method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({question}),signal:controller.signal,credentials:"omit",cache:"no-store"});
        if(n!==generation) return;
        if(response.status===429) {say("Das Limit für Online-Fragen ist erreicht. Du kannst hier lokal weiterfragen oder Leon schreiben.");return;}
        if(response.status===400) {say("Bitte formuliere eine kurze Frage ohne persönliche Daten oder Links.");return;}
        if(!response.ok) throw Error();
        const {answer}=await response.json();
        if(n!==generation) return;
        if(typeof answer!=="string"||!answer) throw Error();
        say("OpenAI · "+answer);
      }catch{
        if(n===generation) say("Keine Online-Antwort verfügbar. Leon hilft dir persönlich weiter.");
      }finally{if(n===generation){typing.hidden=true;actions.replaceChildren();contact();scroll();}}
    }
    function send(question){
      if(!question.trim()) return;
      // Keep consecutive messages in order even when the next one arrives early.
      if(pendingReply) finishReply();
      cancel();actions.replaceChildren();
      const r=ask(question);
      request=r.request;
      say(question,"user");
      if(r.urgent || r.action==="callback" || motion.matches || document.hidden){
        showAnswer(r,question);
        return;
      }
      callback.hidden=false;
      typing.hidden=false;
      scroll();
      pendingReply=()=>showAnswer(r,question);
      replyTimer=setTimeout(finishReply,360);
    }
    function showAnswer(r,question){
      say(r.text,r.urgent?"urgent":"bot");
      callback.hidden=!!r.urgent;
      if(r.urgent){
        review.reset();
        const link=element("a","112 anrufen");link.href="tel:112";actions.append(link);
      } else if(r.action==="callback") {
        openNote();return;
      } else {
        if(r.action==="offer") actions.append(button("Ja, Rückruf vorbereiten",openNote));
        if(r.selection?.length && useOffice()) actions.append(button("Für meine Anfrage auswählen",()=>{
          if(handoff("finn-selection",r.selection)) say("Deine Auswahl steht im Formular. Du kannst sie dort prüfen und unverbindlich anfragen.","confirmed");
          else say("Deine Auswahl wurde nicht geändert.");
        }));
        if(r.topic==="quote" && !r.selection?.includes("care")) actions.append(button("Und mit Betreuung?",()=>send("Und mit Betreuung?")));
        if(r.unknown || r.direct || r.action==="offer") contact();
        if(online && useOffice() && r.unknown && !/[@]|\d{4}|https?:|www\./i.test(question)){
          const btn=button("Diese Frage an OpenAI senden",()=>onlineAnswer(question,btn));
          actions.append(element("small","Mit dem Klick willigst du ein, dass OpenAI deine letzte Frage für eine Antwort verarbeitet. Bitte gib keine persönlichen Daten ein."),btn);
        }
      }
      scroll();
      // Keep the start of a long quote visible on small screens.
      const last=log.lastElementChild;
      if(last) main.scrollTop=Math.min(main.scrollTop,Math.max(0,last.offsetTop-15));
    }
    compose.onsubmit=e=>{
      e.preventDefault();
      const q=input.value.trim();input.value="";
      send(q);
      if(!foot.hidden) input.focus({preventScroll:true});
    };
    $(".switch").hidden=!agency;
    tabs[0].onclick=()=>start(agency);tabs[1].onclick=()=>start(cafe);
    $(".reset").onclick=()=>{start(profile);input.focus({preventScroll:true});};
    $(".back").onclick=()=>{showChat();callback.focus({preventScroll:true});};
    callback.onclick=()=>{
      if(pendingReply) finishReply();
      openNote();
    };
    function toggle(open){
      panel.hidden=!open; launch.hidden=open;
      launch.setAttribute("aria-expanded",String(open));
      if(open) input.focus({preventScroll:true});
      else {start(profile);launch.focus({preventScroll:true});}
    }
    close.hidden=launch.hidden=!floating;panel.hidden=floating;
    launch.onclick=()=>toggle(true);close.onclick=()=>toggle(false);
    root.addEventListener("keydown",event=>{
      if(event.key!=="Escape")return;
      if(!review.hidden) $(".back").click(); else if(floating) toggle(false);
    });
    this.cleanup=cancel;
    start(agency||template);
  }
  disconnectedCallback(){this.cleanup?.();}
}
if(!customElements.get("finn-chat")) customElements.define("finn-chat",FinnChat);
