import {bank84,fold84,lookup84} from './lex84.js'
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
// Review on calendar days in the learner's timezone. A known card remains active.
export function review67(w,g,day,now){
 const partial=g==='partialKnow'
 if(partial)g='soso'
 if(!['know','forgot','soso'].includes(g))return
 if(g==='forgot')w.lock93=day(1)
 const locked=now<(w.lock93||0)
 if(locked)g='forgot'
 const graduate=g==='know'&&w.known84&&w.due>0&&now>=w.due
 w[g]=(w[g]||0)+1
 w.checks=partial&&!locked?[day(2)]:g==='know'?[day(7)]:[day(1),day(g==='forgot'?3:7)]
 w.known84=g==='know'
 w.plan67=true;w.due=w.checks[0];w.last=now;w.box=1;w.done=0
 return !!graduate
}
export function round85(ids,rand=Math.random){
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const a=shuffle([...ids]),b=shuffle([...ids])
 if(b.length>1&&a.at(-1)===b[0])b.reverse()
 const first=new Map(a.map(k=>[k,rand()<.5]))
 return {q:[...a,...b],reverse:[...a.map(k=>first.get(k)),...b.map(k=>!first.get(k))],grades:Object.create(null),limit:ids.length*2}
}
export function answer85(x,g){
 const k=x.q[x.i],first=x.grades[k]
 if(x.i>=x.limit)return
 if(!first){x.grades[k]=g;return}
 const grade=[first,g].includes('forgot')?'forgot':[first,g].includes('soso')?'soso':'know'
 if(grade==='forgot'){x.q.push(k);x.reverse.push(first==='forgot'?x.reverse[x.q.indexOf(k)]:x.reverse[x.i])}
 return first==='soso'&&g==='know'?'partialKnow':grade
}
export function deckPatch(html){
 const first=html.indexOf("const PLU="),end=html.indexOf("function plFinish3",first)
 const prefix=html.slice(0,first),tail=html.slice(end)
 html=html.slice(first,end)
 const replace=(s,t)=>{if(typeof s==='string'?!html.includes(s):!s.test(html))throw Error(String(s));html=html.replace(s,()=>t)}
 replace(/const lbId=s=>[^\n]+/, `const lbForms=${JSON.stringify({...forms,точна:'точный',точная:'точный',точные:'точный',учебники:'учебник',учебника:'учебник',учебников:'учебник'})},lbRaw=s=>String(s||'').trim().toLowerCase().replace(/́/g,'').replace(/ё/g,'е'),lbBase=s=>Object.hasOwn(lbForms,lbRaw(s))?lbForms[lbRaw(s)]:s,lbId=s=>lbRaw(lbBase(s));`)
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
 function lbAdd(ru,meaning){const base=dictionary84.base(lbBase(ru));if(base!==ru){ru=base;meaning=dictionary84.meaning({ru,m:meaning})}`)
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
 replace("plE(b>=5?'🏆':lbStage(b+1))","plE(M6.label('week84'))")
 replace("plE(lbT('فردا دوباره','again tomorrow'))","'1 · 7'")
 replace("plE(lbT('از اول','restart'))","'↻ · 1 · 3'")
 html=html.replaceAll('مسلط بودم','بلدم')
 html=html.replaceAll('کم‌وبیش بلد بودم','کم‌وبیش مسلطم')
 html=prefix+html+tail
 replace('${lbCatPicker()}${pills}',`\${LBT.sec==='bank'?'<button class="pl-ghost" data-plh="sec" data-s="lb">‹ '+plE(M6.label('lb'))+'</button>'+lbCatPicker():''}`)
 replace('function lbnbHome(){', "function lbnbHome(){if(LBT.sec==='lb')window.LBF='all';")
 replace('<p class="ru">${m.words.map(esc).join(\' · \')}</p>',`<div class="lbo">\${m.words.map(w=>{const r=(LPC.state(SS.lid).words||[]).find(x=>x.ru===w),saved=lbHas(w);return '<button class="lbo-b" data-fl="lbadd" data-ru="'+esc(w)+'" data-m="'+esc(lbDictOf(w)||(typeof r?.m==='string'?S(r.m):''))+'" data-done="✓" '+(saved?'disabled':'')+'><i>'+(saved?'✓':'＋')+'</i><b class="ru">'+esc(w)+'</b><small>'+esc(M6.label('lb'))+'</small></button>'}).join('')}</div>`)
 replace('const LBCATS=[',`const dictionary84=(${bank84})(${fold84},${lookup84})
 const LBCATS=[{id:'noun84',ic:'N',g:'lang',c:'#148a98',n:['Nouns','اسم‌ها','Noms','الأسماء','Danh từ','名词','Substantivos','Sustantivos','İsimler']},`)
 replace('LBALL={lang,rows,map:null,cnt:null};return rows}',"LBALL={lang,rows:dictionary84.extend(rows),map:null,cnt:null};return LBALL.rows}")
 replace(/function lbBankMatch[^\n]*\nfunction lbBankRows[^\n]*/,`function lbBankRows(){
 const f=lbCurCat(),q=LBQ.trim()
 const rows=f==='all'?lbBankAll():lbCatRows(f)
 return q?dictionary84.find(rows,q):rows}`)
 replace('function lbnbHome(){if(LBT.sec', "function lbnbHome(){dictionary84.load();if(LBT.sec")
 replace('function lbStart(){const q=',"function lbStart(){dictionary84.load();const q=")
 replace(/   <div class="fc-mid"><small class="fc-cap"[^\n]*/, '   <div class="fc-mid" translate="no"><small class="fc-cap" dir="ltr">Как по-русски?</small><b class="fc-word ask84" dir="auto">${plE(dictionary84.meaning(w))}</b></div>')
 replace(/   <div class="fc-top fc-line"><span class="fc-tag dark">[^\n]*\n   <div class="fc-mid"><small class="fc-h">[^\n]*/, '   <div class="fc-top fc-line" translate="no"><span class="lb-mean" dir="auto">${plE(reverse?dictionary84.meaning(w):w.ru)}</span></div><div class="fc-mid"><div class="answer84" dir="ltr" translate="no"><b class="ru" dir="auto">${plE(reverse?w.ru:dictionary84.meaning(w))}</b><button type="button" class="fc-say" data-lb="say" aria-label="Listen">▶</button></div><span class="fc-tr" dir="ltr">[${plE(tr)}]</span>')
 replace(/    <div class="fc-box"><small class="fc-h terra">[^\n]+/,'    </div>')
 html=html.replaceAll("${plE(plS('lb_bankSub'))}","${dictionary84.banner()}").replaceAll("${plE(plS('lb_bankPH'))}","${plE(dictionary84.intro())}")
 .replaceAll('<p class="tr">${dictionary84.banner()}</p>','${dictionary84.banner()}')
 .replaceAll('<span class="lb-bm" dir="auto">','<span translate="no" class="lb-bm" dir="auto">')
 .replaceAll('<span class="lb-m" dir="auto">${plE(w.m||\'—\')}','<span class="lb-m" dir="auto">${plE(dictionary84.meaning(w))}')
 .replaceAll("rows.filter(r=>!lbHas(r.ru)).length","rows.filter(r=>!lbHas(r.ru)&&!LB.retired?.[r.id]).length")
 .replace("lbCatRows(f).filter(r=>!lbHas(r.ru));","lbCatRows(f).filter(r=>!lbHas(r.ru)&&!LB.retired?.[r.id]).slice(0,20);")
 replace("plE(plS('lb_addAll',{n:rem}))","plE(plS('lb_bankAdd84',{n:Math.min(rem,20)}))")
 replace("const plS=(k,r)=>", "PLU.lb_bankAdd84=['Add {n} cards','افزودن {n} کارت','Ajouter {n} cartes','إضافة {n} بطاقات','Thêm {n} thẻ','添加 {n} 张卡','Adicionar {n} cartões','Añadir {n} tarjetas','{n} kart ekle'];const plS=(k,r)=>")
 replace("const q=VN(raw.trim());if(q.length<2){box.hidden=true;return}", "const q=VN(raw.trim());box.first84=null;box._top=[];if(q.length<2&&!/[一-鿿]/.test(q)){box.hidden=true;return}")
 replace('box._top=top}', 'box._top=top;window.lexSearch84?.(box,raw)}')
 replace("function ggo(x,raw){const box=document.getElementById('gres');box.hidden=true;", "function ggo(x,raw){const box=document.getElementById('gres');box.hidden=true;if(x.word84){window.lexOpen84(x.word84);return}")
 replace("ggo(box._top[0],q.value)", "ggo(box.first84?{word84:box.first84}:box._top[0],q.value)")
 replace('LBX={q,i:0,',`LBX={...(${round85})(q),i:0,`)
 replace(/function lbGradeClick[^\n]*/,`function lbGradeClick(g){
  if(!LBX||!LBX.flipped)return
  const w=lbCard(),result=(${answer85})(LBX,g)
  if(w&&result){lbGrade(w.id,result);LBX[result==='partialKnow'?'soso':result]++}
  LBX.i++;LBX.flipped=false;lbRenderPlx()
 }`)
 replace("const next=M6.label('policy'),steps=", "const reverse=LBX.reverse[LBX.i],retry=LBX.i>=LBX.limit,next=M6.label(retry?'again85':'policy'),steps=")
 replace('>Как по-русски?</small><b class="fc-word ask84" dir="auto">${plE(dictionary84.meaning(w))}', `>\${reverse?'Как по-русски?':plE(M6.label('meaning85'))}</small><b class="fc-word ask84" dir="auto">\${plE(reverse?dictionary84.meaning(w):w.ru)}`)
 replace("plE(M6.label('week84'))","plE(M6.label(w.known84?'remove':'week84'))")
 replace('<div class="lb-grades${LBX.flipped?', `\${retry?'<button type="button" class="lb-show retry85" data-lb="grade" data-g="soso">'+plE(M6.label('next85'))+'</button>':''}<div class="lb-grades\${retry?' hide85':''}\${LBX.flipped?`)
 replace("g.classList.toggle('on',LBX.flipped)", "g.classList.toggle('on',LBX.flipped);const b=document.querySelector('.retry85');if(b)b.hidden=!LBX.flipped")
 replace('class="lb-show retry85"', 'hidden class="lb-show retry85"')
 return html
}
