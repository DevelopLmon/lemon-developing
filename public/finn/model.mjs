// Supervised multinomial logistic regression. Trains only on the business's
// public examples. Chat messages are never added to the training set.
export const normalize = s => s.toLowerCase().replace(/ä/g,"ae").replace(/ü/g,"ue")
  .replace(/ö/g,"oe").replace(/ß/g,"ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .replace(/[^a-z0-9]+/g," ").trim();

const stop = new Set("ein eine einen die das der den dem des vom mein meine meiner ich wir an aus eine euch du er ihr mir mich sie bitte gerne auch fuer um von es denn man und oder bei zum mit was wie wann ist so kann aber in hat haben wird sind moechte haben brauche brauch wuerde meiner noch habt sehr alles eigenen uns ihre lassen ein eure einen deine euer fuer mich eigentlich so ein".split(" "));

function tokens(s) {
  const words = normalize(s).split(" ").filter(word => word.length > 1 && !stop.has(word));
  const terms = new Set();
  for (const word of words) {
    terms.add("="+word);
    const padded = "^"+word+"$";
    for (let i=0; i<padded.length-2; i++) terms.add(padded.slice(i,i+3));
  }
  return terms;
}

export function train(samples) {
  const labels = Object.keys(samples);
  const docs = labels.flatMap((label,c) => samples[label].map(s => ({label:c,terms:tokens(s)}))).filter(d=>d.terms.size);
  const vocab = new Map(), freq=[];
  for(const {terms} of docs) for(const term of terms) {
    if(!vocab.has(term)) {vocab.set(term,freq.length);freq.push(0);}
    freq[vocab.get(term)]++;
  }
  const weights=labels.map(()=>new Float32Array(freq.length));
  const idf=freq.map(n=>Math.log((docs.length+1)/(n+1))+1);
  function vector(terms) {
    let len=0;
    const values=[];
    for(const term of terms){
      const ix=vocab.get(term);
      if(ix===undefined) { len+=12;continue; }
      const v=idf[ix]*(term[0]==="="?1.6:1);
      values.push([ix,v]);len+=v*v;
    }
    const scale=1/Math.sqrt(len||1);
    return values.map(([k,v])=>[k,v*scale]);
  }
  const X=docs.map(d=>vector(d.terms));
  const scores = x => weights.map(w=>{
    let s=0;for (const [j,v] of x) s+=v*w[j];return s;
  });
  const order=X.map((_,i)=>i);
  let seed=105;
  for(let epoch=0;epoch<17;epoch++) {
    for(let i=order.length-1;i>0;i--) {
      seed=(seed*16807)%2147483647;
      const j=seed%(i+1);
      [order[i],order[j]]=[order[j],order[i]];
    }
    for(const i of order){
      const x=X[i], target=docs[i].label;
      const p=scores(x).map(Math.exp);
      const total=p.reduce((a,b)=>a+b,0);
      for(let k=0;k<p.length;k++){
        const step=(Number(target===k)-p[k]/total)*(.95/(1+epoch*.04));
        const w=weights[k];
        for(const [j,v] of x) w[j]+=step*v;
      }
    }
  }
  return text=>{
    const terms=tokens(text);
    const v=vector(terms);
    const knownWords=[...terms].filter(t=>t.startsWith("=") && vocab.has(t));
    const unfamiliar=[...terms].some(t=>t.startsWith("=") && t.length>=8 && !vocab.has(t));
    const ranked=scores(v).map((score,i)=>({label:labels[i],score})).sort((a,b)=>b.score-a.score);
    const best=ranked[0];
    const margin=best.score-(ranked[1]?.score||0);
    // Shared letter fragments alone are weak evidence for a new subject.
    const outsidePriceQuestion=best.label==="overview" && [...terms].some(t=>
      t.startsWith("=") && t.length>=4 && !vocab.has(t) && !/^=(mal|ungefaehr|ca|zusammen|eurer|mir|einen|deine|deinen|eure|ihre|rund|ungefaehr|ueberhaupt|denn|etwa|eigentlich)$/.test(t));
    const uncertain = outsidePriceQuestion || (!knownWords.length && best.score<3.15) ||
      (["timing","hours"].includes(best.label) && unfamiliar && !knownWords.some(w=>/^=(pakete|preise|leistungen|angebote|samstag|samstags|geoeffnet|offen|oeffnungszeiten)$/.test(w)));
    return { label: !uncertain && best.score>=1.85 && margin>=.45 ? best.label : null, score:best.score, margin };
  };
}
