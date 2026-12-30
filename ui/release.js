export function release(html){
 const patch=(mark,value)=>{
  if(!html.includes(mark))throw Error('Missing 6.3 anchor '+mark.slice(0,55))
  html=html.replace(mark,()=>value)
 }
 patch('class="hm-nd mq-nd ', 'data-node68="${esc(x.id)}" ${x.sub==="S"?"data-story68":""} class="hm-nd mq-nd ')
 patch('class="hm-lvb hm-lvs mp-lv" data-hm="${g.placed?\'path\':\'test\'}"', 'class="hm-lvb hm-lvs mp-lv" data-summary68="${esc(openSe.id)}"')
 patch('const r=LPC.register({front:true','M63.expand(lvs,ses,chs,sgs,les);const r=LPC.register({front:true')
 patch("const doneOf=def=>{const p=", "const doneOf=def=>{if(M63.credited(def.id))return true;const p=")
 patch("const open=L.filter(x=>x.status=='open'&&x.sub!=='C'&&x.sub!=='B'),nx=open.find(x=>!x.softMissing.length)||open[0]||null;", "const nx=M63.first(L);if(nx)return {resume:res?.id===nx.id?nx:null,next:nx,lesson:nx,kind:res?.id===nx.id?'resume':'next'};")
 patch("if(!def)return false;const s=state(def);if(!s||s.status=='locked'", "if(!def||!M63.allowed(def.id))return false;const s=state(def);if(!s||s.status=='locked'")
 patch("function openNode(lid){const w=","function openNode(lid){if(!M63.allowed(lid))return false;const w=")
 patch("function open(x,o){const I=info(x);","function open(x,o){if(typeof x==='string'&&!M63.allowed(x))return false;const I=info(x);")
 patch("st.lessons.forEach(x=>{if(x.sub==='B')","st.lessons.forEach(x=>{if(x.sub==='C')return;if(x.sub==='B')")
 patch("window.homeInit=()=>{nhInit();if(HV==='map'){mbFit();","window.homeInit=()=>{nhInit();if(HV==='map'){mbFit();M63.focus();")
 patch("const tag=x.sub==='G'?", "const tag=/^(?:(?:mission|lab)80|cap81)-/.test(x.id)?'Mira Mentor':x.sub==='K'?'MIRA STUDIO':x.sub==='V'?M63.t('گفتار','Speaking','Речь'):x.sub==='S'?M63.t('داستان','Story','Рассказ'):x.sub==='G'?")
 patch("if(a==='chap'){window.__mqOpen=b.dataset.id;", "if(a==='chap'){if(!M63.canView(b.dataset.id)){document.querySelector('[data-catalog][aria-expanded=true]')?.click();homeView('map');return}window.__mqOpen=b.dataset.id;")
 patch("try{LPC.setDone(s.lid)}","try{LPC.setDone(s.lid);M63.lessonWin(s.lid)}")
 patch("const{know,soso,forgot}=LBX;","const{know,soso,forgot}=LBX;M63.win(new Set(LBX.q).size,new Set(LBX.q).size,M63.t('کارت مرورشده','Cards reviewed','Карточки повторены'),0);")
 patch("STYP.done[n]=Math.max(STYP.done[n]||0,STY.score);","STYP.done[n]=Math.max(STYP.done[n]||0,STY.score);if(STY.score>=2){const bid='book64-'+n;if(LPC.lesson(bid))LPC.setDone(bid,true);G62.record('stories',n,STY.score);if(LPC.lesson(bid))M63.lessonWin(bid);else M63.win(STY.score,3,M63.t('داستان','Story','Рассказ'))}")
 patch("styResult():styList()", "styResult():M63.storyList()+styList()")
 patch('if(q.say)h+=`<button type="button" class="fl-say"', 'if(q.say&&!fb)h+=`<button class="skip63" type="button" data-fl="visual63">${M63.t("امکان شنیدن ندارم · تمرین متنی","Can’t listen · Text exercise","Не могу слушать · Другой вопрос")}</button>`;if(q.say)h+=`<button type="button" class="fl-say"')
 patch("if(a=='say'){speak(b.dataset.t);return}",`if(a==='visual63'){
   const q=viewData().item
   if(!q||!q.say||s.fb)return
   if(q.text77){q.html=q.text77;q.say='';q.ty=q.mode==='typed'?'noun':'choose';persist();redraw();return}
   if(q.pack&&q.les&&PACK.spec(q.les)?.verbCards){
    const row=PACK.spec(q.les).verbCards[0].v
    const ix=row[5][2]===q.show?0:1
    const phrase=row[7][ix]
    if(phrase.includes(q.show)){
     q.html='<p class="px-s ru">'+esc(phrase.replace(q.show,'_____'))+'</p>'
     q.ty='choose';q.say='';persist();redraw();return
    }
   }
   const correct=q.opts?.find(x=>x.ok)?.t||q.ans
   const text=String(correct||q.say).replace(/́/g,'')
   const masked=text.replace(/[аеёиоуыэюя]/gi,'＿')
   q.html='<p>'+esc(M63.t('واژه را کامل کن','Complete the word','Восстановите слово'))+'</p><p class="ru" dir="ltr">'+esc(masked===text?[...text].reverse().join(' · '):masked)+'</p>'
   q.ty='choose';q.say='';persist();redraw();return
  }
  if(a=='say'){speak(b.dataset.t);return}`)
 patch("window.prStop=()=>", "window.speechBank64=()=>PL.map((_,i)=>lvItems(i+1).items);window.prStop=()=>")
 patch("bar.innerHTML=barHtml();", "const oldDock=bar.querySelector('.on')?.getBoundingClientRect();bar.innerHTML=barHtml();Shelf64.glide(oldDock,bar);")
 html=html.replace(/if\(ok&&n<20\)h\+=`[^`]+`;/,'')
 patch("function styGo(v){","function styGo(v){if(v==='words'){styStop();return window.route68('book64-'+STY.n)}if(v==='list'){styStop();homeView('map');return}")
 html=html.replaceAll("${styEsc(styS('backList'))}",'${M6.label("path")}')
 patch('${(k2=>k2?', '${["S","V","K"].includes(x.sub)?Shelf64.badge(x.sub):(k2=>k2?')
 html=html.replace(/if\(q\)q.oninput=e=>\{RF=e.target.value;.*?homeInit\(\)\}/,"if(q)q.oninput=e=>{RF=e.target.value;RO=-1;document.getElementById('rf-box').innerHTML=rfList()}")
 const begin=html.indexOf('function rfList(){'),end=html.indexOf('function refPage()',begin)
 if(begin<0||end<0)throw Error('Missing shelf')
 html=html.slice(0,begin)+`function rfList(){
  return Shelf64.list(RO,RF,(k,c)=>{
   const old=lang
   try{lang=c;return famSpecs(k,U[c])}finally{lang=old}
  },NA)
 }
 document.addEventListener('mira-ui',()=>{const el=document.getElementById('rf-box');if(el)el.innerHTML=rfList()})
 `+html.slice(end)
 patch('<label class="nb-q"><span>🔍</span>', '<label class="nb-q"><span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg></span>')
 html=html.replace(/<select id="nb-f".*?<\/select>/,'').replace('id="hm-q" type="search"','id="hm-q" dir="auto" type="search"')
 patch("const secure=ru=>{try{const w=Object.values(LB.w||{}).find(z=>strip(z.ru||'')===ru||z.id===ru);if(!w)return ORD.some(k=>", "const secure=ru=>{try{const key=lbId(ru),w=LB.w[key];if(!w&&LB.retired?.[key])return true;if(!w)return ORD.some(k=>")
 patch("((D.res[k]&&D.res[k].done)||(D.tested&&D.tested[P[k].season]))&&(P[k].words||[]).some(x=>x.ru===ru)", "((D.res[k]&&D.res[k].done)||(D.tested&&D.tested[P[k].season])||PLP.v3?.granted?.some(e=>e.id===k))&&(P[k].words||[]).some(x=>lbId(x.ru)===key)")
 patch("try{SFX.play('finish');if(s.sum.unlocked)setTimeout(()=>{try{SFX.play('unlock')}catch(e){}},1500)}catch(e){}", "")
 patch("function verbsPage(){const I=IX[lang],L=k=>VT[k][I],r=vrows();", `function verbsPage(){const I=IX[lang],rus={tit:'Спряжение глаголов',intro:'88 глаголов. Нажмите на русское слово, чтобы услышать его.',ph:'Найти глагол или форму…',inf:'Инфинитив',tr:'Значение',pres:'Настоящее',past:'Прошедшее',f_all:'Все',f1:'I спряжение',f2:'II спряжение',fp:'Совершенный вид',cnt:'глаголов',none:'Ничего не найдено'},L=k=>window.miraRU&&rus[k]||VT[k][I],r=vrows();`)
 patch("const g=grade(q,a);if(!g)return null;tick();",`const g=grade(q,a);if(!g)return null;tick();
 if(q.mode==='typed'&&!g.ok&&!q.attempt75){
  q.attempt75=true;q.tip87=C87.hint(q,g);P66.tone(false);persist();return null
 }`)
 patch("else if(q.mode=='typed')h+=", "else if(q.mode=='typed')h+=(q.attempt75&&!fb?'<p role=status class=retry75>'+esc(q.tip87||M63.t('دوباره امتحان کن · یک فرصت دیگر','Try again · one more attempt','Попробуйте ещё раз'))+'</p>':'')+")
 patch("E.mood('happy');try{SFX.play('hint')}catch(e){}", "E.mood('thinking')")
 const sky=html.match(/const A=ART\(\),sky=.+?;<*$/m)?.[0]
 if(!sky)throw Error('Missing lesson scenery')
 patch("function html(){const v=viewData();", "window.lessonSky75=()=>{"+sky+"return sky};function html(){const v=viewData();")
 return html.replace("function setPage(){","function setPage(){return M6.settings()+originalSettings()}function originalSettings(){")
 .replace("o.lbDue=ws.filter","o.mastered=new Set([...Object.keys(LB.retired||{}),...ws.filter(w=>w.known84).map(w=>w.id)]).size;o.lbDue=ws.filter")
 .replace("function sfx(ok,kind){try{window.SFX&&SFX.answer(!!ok,{kind:kind})}catch(e){}}","function sfx(ok,kind){P66.tone(!!ok)}")
 .replace("function openNode(lid){","function openNode(lid){P66.prime();")
 .replace('o.ruleDue=sf(()=>EXM.dueN(),0)','o.ruleDue=0').replace(/ if\(due>0\)return .*?data-ex="daily".*?;/,'')
}
