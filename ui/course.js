export function course(){
 const tr=(a,b)=>lang==='fa'?a:b
 function plan(){
  const g=HMG()
  const rows=[
   [tr('تعیین سطح','Placement'),g.placed||g.skipped?0:1],
   [tr('مرور تمرین‌ها','Review exercises'),g.ruleDue],
   [tr('مرور واژه‌ها','Review words'),g.lbDue],
   [tr('ادامهٔ مسیر','Continue learning'),1]
  ]
  const at=rows.findIndex(r=>r[1]>0)
  return {g,rows,at,label:rows[at][0]}
 }
 function next(){
  switch(plan().at){
   case 0:plEnsure();plStart3(true);break
   case 1:{
    const btn=document.createElement('button')
    btn.type='button';btn.hidden=true;btn.dataset.ex='daily'
    document.body.append(btn);btn.click();btn.remove();break
   }
   case 2:lbStart();break
   default:{const next=HMG().nx?.lesson;if(!next||!LPC.open(next.id,{restore:true}))homeView('map')}
  }
 }
 function page(me,details=''){
  const {g,rows,at,label}=plan()
  const esc=window.HMX.esc
  const p=JSON.parse(parent.lessonStore.getItem('profile')||'{}')
  const n=x=>Math.round(x).toLocaleString(lang)
  return `<div class="journey" dir="${['fa','ar'].includes(lang)?'rtl':'ltr'}">
   <div class="jr-top"><strong ${me&&p.name?'translate="no"':''}>${me?esc(p.name||tr('من','Me')):tr('مرور امروز','Daily review')}</strong>
   <span dir="ltr">${esc(g.cefr||'МИРА')} · ${n(g.done)} / ${n(g.total)}</span></div>
   ${G62.summary()}${me?M6.settings():''}
   <div class="jr-hero"><img src="welcome/robot.svg" alt="Mira">
   <small>${tr('قدم بعدی تو','Your next step')}</small>
   <h2>${label}</h2><span>${n(g.min)} / ${n(g.goal)} ${tr('دقیقه امروز','min today')}</span>
   <progress max="${g.goal||30}" value="${g.min}"></progress>
   <button data-journey="go">${tr('شروع کن','Start')}　▶</button></div>
   <section>${rows.map(([title,count],i)=>`<div class="jr-line ${i===at?'jr-now':''}"><b>${i<at?'✓':n(i+1)}</b><span>${title}</span><small>${i<at?tr('انجام شد','Clear'):i===1||i===2?n(count):i===at?tr('الان','Now'):tr('بعدی','Later')}</small></div>`).join('')}</section>
   ${me?`<div class="jr-pair"><button data-journey="profile">${tr('حساب کاربری','Account')}</button><button data-bn="set">${tr('تنظیمات','Settings')}</button></div><div class="jr-pair"><button data-bn="rep">${tr('گزارش تمرین‌ها','Exercises')}</button><button data-bn="test">${tr('آزمون تعیین سطح','Placement')}</button></div>`:
   `<details ${window.jrOpen?'open':''} ontoggle="window.jrOpen=this.open"><summary>${tr('جزئیات مباحث و برنامه','Topic and plan details')}</summary><div class="jr-pair"><button data-bn="rep">${tr('گزارش تمرین‌ها','Exercises')}</button><button data-bn="test">${tr('آزمون تعیین سطح','Placement')}</button></div>${details}</details>`}
  </div>`
 }
 window.journey={next,page,plan}
 document.addEventListener('click',e=>{
  const job=e.target.closest('[data-journey]')?.dataset.journey
  if(job==='travel'||job==='events'){
   const button=e.target.closest('button')
   if(button.disabled)return
   button.disabled=true
   import(new URL('explore/guide.js',document.baseURI).href).then(m=>m.openGuide(lang,parent.lessonStore,job==='events')).catch(()=>{
    const title=button.querySelector('strong')
    title.textContent='↻ '+M6.label('travel')
   }).finally(()=>{button.disabled=false})
   return
  }
  if(job==='profile')parent.openAccount()
  if(job==='go')next()
  if(job==='more'){G62.show('report')}
  if(job==='ai'){
   navGo(9)
   let ticks=0
   const wait=setInterval(()=>{
    const b=document.querySelector('#dialogs [data-ai]')
    if(b||++ticks>50){clearInterval(wait);b?.click()}
   },80)
  }
 })
}
