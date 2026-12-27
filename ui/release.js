export function release(html){
 const patch=(mark,value)=>{
  if(!html.includes(mark))throw Error('Missing 6.3 anchor '+mark.slice(0,55))
  html=html.replace(mark,()=>value)
 }
 patch('const r=LPC.register({front:true','M63.expand(lvs,ses,chs,sgs,les);const r=LPC.register({front:true')
 patch("const doneOf=def=>{const p=", "const doneOf=def=>{if(M63.credited(def.id))return true;const p=")
 patch("const open=L.filter(x=>x.status=='open'&&x.sub!=='C'&&x.sub!=='B'),nx=open.find(x=>!x.softMissing.length)||open[0]||null;", "const nx=M63.first(L);if(nx)return {resume:res?.id===nx.id?nx:null,next:nx,lesson:nx,kind:res?.id===nx.id?'resume':'next'};")
 patch("if(!def)return false;const s=state(def);if(!s||s.status=='locked'", "if(!def||!M63.allowed(def.id))return false;const s=state(def);if(!s||s.status=='locked'")
 patch("function openNode(lid){const w=","function openNode(lid){if(!M63.allowed(lid))return false;const w=")
 patch("function open(x,o){const I=info(x);","function open(x,o){if(typeof x==='string'&&!M63.allowed(x))return false;const I=info(x);")
 patch("st.lessons.forEach(x=>{if(x.sub==='B')","st.lessons.forEach(x=>{if(x.sub==='C')return;if(x.sub==='B')")
 patch("window.homeInit=()=>{nhInit();if(HV==='map'){mbFit();","window.homeInit=()=>{nhInit();if(HV==='map'){mbFit();M63.focus();")
 patch("const tag=x.sub==='G'?", "const tag=x.sub==='V'?M63.t('گفتار','Speaking','Речь'):x.sub==='S'?M63.t('داستان','Story','Рассказ'):x.sub==='G'?")
 patch("if(a==='chap'){window.__mqOpen=b.dataset.id;", "if(a==='chap'){if(!M63.canView(b.dataset.id)){document.querySelector('[data-catalog][aria-expanded=true]')?.click();homeView('map');return}window.__mqOpen=b.dataset.id;")
 patch("try{LPC.setDone(s.lid)}","try{LPC.setDone(s.lid);M63.lessonWin(s.lid)}")
 patch("const{know,soso,forgot}=LBX;","const{know,soso,forgot}=LBX;M63.win(new Set(LBX.q).size,new Set(LBX.q).size,M63.t('کارت مرورشده','Cards reviewed','Карточки повторены'),0);")
 patch("STYP.done[n]=Math.max(STYP.done[n]||0,STY.score);","STYP.done[n]=Math.max(STYP.done[n]||0,STY.score);if(STY.score>=2){G62.record('stories',n,STY.score);M63.win(STY.score,3,M63.t('داستان','Story','Рассказ'))}")
 patch("styResult():styList()", "styResult():M63.storyList()+styList()")
 patch('if(q.say)h+=`<button type="button" class="fl-say"', 'if(q.say&&!fb)h+=`<button class="skip63" type="button" data-fl="visual63">${M63.t("امکان شنیدن ندارم · تمرین متنی","Can’t listen · Text exercise","Не могу слушать · Другой вопрос")}</button>`;if(q.say)h+=`<button type="button" class="fl-say"')
 patch("if(a=='say'){speak(b.dataset.t);return}",`if(a==='visual63'){
   const q=viewData().item
   if(!q||!q.say||s.fb)return
   const correct=q.opts?.find(x=>x.ok)?.t||q.ans
   const text=String(correct||q.say).replace(/́/g,'')
   const masked=text.replace(/[аеёиоуыэюя]/gi,'＿')
   q.html='<p>'+esc(M63.t('واژه را کامل کن','Complete the word','Восстановите слово'))+'</p><p class="ru" dir="ltr">'+esc(masked===text?[...text].reverse().join(' · '):masked)+'</p>'
   q.ty='choose';q.say='';persist();redraw();return
  }
  if(a=='say'){speak(b.dataset.t);return}`)
 patch("d.fams.length==1?FD[d.fams[0]]:d,items=[];d.fams.forEach", "k===1?{...d,ru:'Другие темы грамматики',nm:['Other grammar','گرامرهای دیگر','Autres notions','قواعد أخرى','Ngữ pháp khác','其他语法','Outros tópicos','Otra gramática','Diğer dil bilgisi']}:d.fams.length==1?FD[d.fams[0]]:d,items=[];(k===1?[6]:d.fams).forEach")
 patch("+items(f.items,f.m,NS('Topics','موضوعات'))", "+(f.k===1?G62.nav():'')+items(f.items,f.m,NS('Topics','موضوعات'))")
 patch("fs.filter(f=>RG==='all'||f.g==RG)","fs.filter(f=>f.k!==1&&(RG==='all'||f.g==RG))")
 patch("const secure=ru=>{try{const w=Object.values(LB.w||{}).find(z=>strip(z.ru||'')===ru||z.id===ru);if(!w)return ORD.some(k=>", "const secure=ru=>{try{const key=lbId(ru),w=LB.w[key];if(!w&&LB.retired?.[key])return true;if(!w)return ORD.some(k=>")
 patch("((D.res[k]&&D.res[k].done)||(D.tested&&D.tested[P[k].season]))&&(P[k].words||[]).some(x=>x.ru===ru)", "((D.res[k]&&D.res[k].done)||(D.tested&&D.tested[P[k].season])||PLP.v3?.granted?.some(e=>e.id===k))&&(P[k].words||[]).some(x=>lbId(x.ru)===key)")
 patch("try{SFX.play('finish');if(s.sum.unlocked)setTimeout(()=>{try{SFX.play('unlock')}catch(e){}},1500)}catch(e){}", "")
 return html
}
