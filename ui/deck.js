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
// A successful retry never cancels the last scheduled check.
export function review67(w,g,day,now){
 if(!['know','forgot','soso'].includes(g))return false
 if(g==='know'){
  const pending=w.checks||[]
  if(!pending.length&& !w.plan67&&(w.forgot||w.soso)){
   w.checks=[day(w.forgot?3:7)]
  }else{
   w.checks=pending.filter(time=>time>now)
   if(!w.checks.length)return true
  }
 }else{
  w[g]=(w[g]||0)+1
  w.checks=[day(1),day(g==='forgot'?3:7)]
 }
 w.plan67=true;w.due=w.checks[0];w.last=now;w.box=1;w.done=0
 return false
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
 replace(/ if\(g=='forgot'\)\{w.box=1;[^]*?w.last=Date.now\(\);lbSave\(\)\}/,` if((${review67})(w,g,lbDayStart,Date.now())){(LB.retired??={})[id]=Date.now();delete LB.w[id]}lbSave()}`)
 replace('data-pl="mine">⭐ ${plE(plS(\'goMine\'))}</button>${rem?', 'data-backdeck>${plE(M6.label("lb"))}</button>${rem?')
 replace("if(tg.closest('[data-lb=\"more\"]'))",`if(tg.closest('[data-backdeck]')){e.stopPropagation();plClose();LBT.sec='lb';window.LBF='all';navGo(90);return}
 if(tg.closest('[data-lb="more"]'))`)
 replace(/const steps=`<div class="fc-steps"[^\n]+\n const next=[^\n]+/,`const next=M6.label('policy'),steps='<div class="lb61">'+plE(next)+'</div>';`)
 replace(/plE\(lbT\('امروز قوی[^\n]+?\)\)/,"plE(M6.label('policy'))")
 replace(/ <div class="lb-boxes">[^\n]+/,' </div>`;')
 replace(/<span class="fc-tag dark">\$\{plE\(lbStage\(b\)\)\}<\/span>/,'')
 replace(/<span class="lb-box b\$\{w.box\}">[^<]+<\/span>/,'')
 replace("plE(b>=5?'🏆':lbStage(b+1))","plE(w.checks?.some(d=>d>Date.now())||(!w.plan67&&(w.soso||w.forgot))?M6.label('retry'):M6.label('remove'))")
 replace("plE(lbT('فردا دوباره','again tomorrow'))","'1 · 7'")
 replace("plE(lbT('از اول','restart'))","'↻ · 1 · 3'")
 html=html.replaceAll('مسلط بودم','مسلطم')
 html=html.replaceAll('کم‌وبیش بلد بودم','کم‌وبیش مسلطم')
 html=prefix+html+tail
 replace('${lbCatPicker()}${pills}',`\${LBT.sec==='bank'?'<button class="pl-ghost" data-plh="sec" data-s="lb">‹ '+plE(M6.label('lb'))+'</button>'+lbCatPicker():''}`)
 replace('function lbnbHome(){', "function lbnbHome(){if(LBT.sec==='lb')window.LBF='all';")
 replace('<p class="ru">${m.words.map(esc).join(\' · \')}</p>',`<div class="lbo">\${m.words.map(w=>{const r=(LPC.state(SS.lid).words||[]).find(x=>x.ru===w),saved=lbHas(w);return '<button class="lbo-b" data-fl="lbadd" data-ru="'+esc(w)+'" data-m="'+esc(lbDictOf(w)||(typeof r?.m==='string'?S(r.m):''))+'" data-done="✓" '+(saved?'disabled':'')+'><i>'+(saved?'✓':'＋')+'</i><b class="ru">'+esc(w)+'</b><small>'+esc(M6.label('lb'))+'</small></button>'}).join('')}</div>`)
 return html
}
