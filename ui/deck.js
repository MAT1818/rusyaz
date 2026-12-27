import {forms} from './forms.js'
export function normalize(deck,lookup,meaning=()=>'',keyOf=s=>s.trim().toLowerCase().replace(/́/g,'').replace(/ё/g,'е')){
 if(!deck?.w)return deck
 const w=Object.create(null),gone=deck.retired||{}
 for(const [key,c] of Object.entries(deck.w)){
  if(!c||!c.ru){w[key]=c;continue}
  const k=keyOf(c.ru),ru=Object.hasOwn(lookup,k)?lookup[k]:c.ru,id=keyOf(ru)
  if(c.done){gone[id]=Math.max(gone[id]||0,c.last||c.added||1);continue}
  const card={...c,id,ru,m:k===id?c.m:meaning(ru)||c.m}
  const old=w[id]
  if(!old){w[id]=card;continue}
  const best=(old.last||0)>(card.last||0)?old:card
  w[id]={...best,m:k===id&&card.m||old.m||card.m,added:Math.max(old.added||0,card.added||0)}
  for(const name of ['forgot','soso','know'])w[id][name]=Math.max(old[name]||0,card[name]||0)
 }
 for(const [k,t] of Object.entries(gone))if(w[k]&&(w[k].added||0)<=t)delete w[k]
 if(Object.keys(gone).length)deck.retired=gone
 deck.w=w
 return deck
}
export function deckPatch(html){
 const first=html.indexOf("const PLU="),end=html.indexOf("function plFinish3",first)
 const prefix=html.slice(0,first),tail=html.slice(end)
 html=html.slice(first,end)
 const replace=(s,t)=>{if(typeof s==='string'?!html.includes(s):!s.test(html))throw Error(String(s));html=html.replace(s,()=>t)}
 replace(/const lbId=s=>[^\n]+/, `const lbForms=${JSON.stringify(forms)},lbRaw=s=>String(s||'').trim().toLowerCase().replace(/́/g,'').replace(/ё/g,'е'),lbBase=s=>Object.hasOwn(lbForms,lbRaw(s))?lbForms[lbRaw(s)]:s,lbId=s=>lbRaw(lbBase(s));`)
 replace('const k=lbId(w.ru);if(k&&!d[k])','const k=lbRaw(w.ru);if(k&&!d[k])')
 replace('const k=lbId(ru);if(k&&!d[k])','const k=lbRaw(ru);if(k&&!d[k])')
 replace('function lbAdd(ru,meaning){',`window.cleanDeck=d=>{
  const history=PLP.v3?.granted||[]
  for(const entry of history)for(const [raw,ts] of entry.w||[]){
   const key=d.w?.[raw]?raw:lbId(raw),card=d.w?.[key]
   if(card&&card.added===ts&&card.box===2&&card.know===1&&!card.last&&!card.soso&&!card.forgot){
    delete d.w[key]
   }
  }
  return (${normalize})(d,lbForms,lbDictOf,lbRaw)
 };
 {const prev=JSON.stringify(LB);cleanDeck(LB);if(prev!==JSON.stringify(LB))lbSave()}
 function lbAdd(ru,meaning){if(lbBase(ru)!==ru){ru=lbBase(ru);meaning=lbDictOf(ru)||meaning}`)
 replace('rows.forEach(r=>{const id=lbId(r.ru);if(!id||LB.w[id])return;LB.w[id]={id,ru:r.ru,m:r.m', 'rows.forEach(r=>{const ru=lbBase(r.ru),id=lbId(ru);if(!id||LB.w[id]||LB.retired?.[id])return;LB.w[id]={id,ru,m:(ru!==r.ru&&lbDictOf(ru))||r.m')
 replace('LBBANKS.forEach(w=>{const id=lbId(w.ru);','LBBANKS.forEach(w=>{if(lbBase(w.ru)!==w.ru&&LBDICT[lbId(w.ru)])return;const id=lbId(w.ru);')
 replace(/  \(sp\.words\|\|\[\]\)\.forEach\(w=>\{const wid=lbId[^\n]*?gr\.push\(e\)/,'  gr.push(e)')
 replace(/ else\{w.know\+\+;[^\n]+/,` else if(g==='know'){(LB.retired??={})[id]=Date.now();delete LB.w[id];lbSave();return}`)
 replace("if(g=='forgot'&&!(LBX.re","if((g==='forgot'||g==='soso')&&!(LBX.re")
 replace(/const steps=`<div class="fc-steps"[^\n]+\n const next=[^\n]+/,`const next=M6.label('policy'),steps='<div class="lb61">'+plE(next)+'</div>';`)
 replace(/plE\(lbT\('امروز قوی[^\n]+?\)\)/,"plE(M6.label('policy'))")
 replace(/ <div class="lb-boxes">[^\n]+/,' </div>`;')
 replace(/<span class="fc-tag dark">\$\{plE\(lbStage\(b\)\)\}<\/span>/,'')
 replace(/<span class="lb-box b\$\{w.box\}">[^<]+<\/span>/,'')
 replace("plE(b>=5?'🏆':lbStage(b+1))","plE(M6.label('remove'))")
 replace("plE(lbT('فردا دوباره','again tomorrow'))","plE(M6.label('retry'))")
 replace("plE(lbT('از اول','restart'))","plE(M6.label('retry'))")
 replace('مسلط بودم','مسلطم')
 replace('کم‌وبیش بلد بودم','کم‌وبیش مسلطم')
 html=prefix+html+tail
 replace('<p class="ru">${m.words.map(esc).join(\' · \')}</p>',`<div class="lbo">\${m.words.map(w=>{const r=(LPC.state(SS.lid).words||[]).find(x=>x.ru===w),saved=lbHas(w);return '<button class="lbo-b" data-fl="lbadd" data-ru="'+esc(w)+'" data-m="'+esc(lbDictOf(w)||(typeof r?.m==='string'?S(r.m):''))+'" data-done="✓" '+(saved?'disabled':'')+'><i>'+(saved?'✓':'＋')+'</i><b class="ru">'+esc(w)+'</b><small>'+esc(M6.label('lb'))+'</small></button>'}).join('')}</div>`)
 return html
}
