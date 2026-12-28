export function pulse(){
 const t=(fa,en,ru)=>window.miraRU?ru:window.miraText?.(en,lang==='fa'?fa:en)??(lang==='fa'?fa:en)
 const key='miraSteps66',get=()=>JSON.parse(parent.lessonStore.getItem(key)||'{}'),save=p=>parent.lessonStore.setItem(key,JSON.stringify(p))
 const today=()=>new Date(Date.now()+10800000).toISOString().slice(0,10),size=x=>Object.keys(x||{}).length
 const weights={lesson:15,review:2,quiz:5,chat:2,visit:4,quest:10,minute:1}
 const total=d=>Object.entries(weights).reduce((s,[k,w])=>s+w*Math.min(k==='minute'?90:50,size(d?.[k])),0)
 let flush
 function periods(offset=0,when=today()){
  const d=new Date(when),w=new Date(d),y=d.getUTCFullYear(),m=d.getUTCMonth()
  w.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7+offset*7)
  return [w,new Date(Date.UTC(y,m+offset,1)),new Date(Date.UTC(y+offset,0,1))].map((x,i)=>'wmy'[i]+x.toISOString().slice(0,10))
 }
 function past(){
  const p=get(),current=periods()
  return [...new Set(Object.keys(p.days||{}).flatMap(d=>periods(0,d)))].filter(k=>!current.includes(k)&&!p.checked?.[k]).reverse().slice(0,12)
 }
 function scores(){
  const p=get(),days=Object.entries(p.days||{})
  return periods().map(k=>[k,days.reduce((a,[d,v])=>a+(d>=k.slice(1)&&d<=today()?total(v):0),0)])
 }
 function earn(k,id){
  const p=get(),day=(p.days??={})[today()]??={}
  if(!id||day[k]?.[id]||size(day[k])>=(k==='minute'?90:50))return
  ;(day[k]??={})[id]=true
  save(p)
  clearTimeout(flush);flush=setTimeout(()=>parent.publishSteps?.(scores()),3000)
 }
 let active=0,stamp=0
 for(const ev of ['pointerdown','keydown','scroll'])addEventListener(ev,()=>stamp=Date.now(),{passive:true,capture:true})
 setInterval(()=>{
  if(!window.frameElement?.isConnected||document.hidden||Date.now()-stamp>45000)return
  if(++active>=6){earn('minute',Math.floor(Date.now()/60000));active=0}
 },10000)
 function stats(){
  const g=HMG(),p=get(),a=g.all.filter(x=>x.completed&&!x.placed&&x.sub!=='B'),days=p.days||{}
  const vals=Array.from({length:7},(_,i)=>{const d=new Date(today());d.setUTCDate(d.getUTCDate()+i-6);const k=d.toISOString().slice(0,10);return [k.slice(5),total(days[k])]})
  return {g,p,vals,n:a.length,word:g.mastered||0,step:scores()[0][1],vis:size(p.places),friends:p.friends||0,streak:g.streak||0,quiz:size(G62.get().best),quest:size(G62.get().quests)}
 }
 function report(compact=false,summary=false){
  const {g,p,vals,n,word,step,vis,friends,streak,quiz,quest}=stats()
  const rank=i=>Object.keys(p.wins||{}).filter(x=>x[0]===i).length
  const badges=[
   ['I',t('سطح زبان','Level','Уровень'),g.cefr||'—',!!g.cefr],
   ['Я',t('واژهٔ مسلط','Mastered','Усвоено'),word,word>=10],
   ['✦',t('مرحله','Stages','Этапы'),n,n>=1],
   ['W',t('صدر هفته','Weekly wins','Недели'),rank('w'),rank('w')>0],
   ['M',t('صدر ماه','Monthly wins','Месяцы'),rank('m'),rank('m')>0],
   ['Y',t('صدر سال','Yearly wins','Годы'),rank('y'),rank('y')>0],
   ['⌖',t('بازدید','Visits','Места'),vis,vis>=3],
   ['☀',t('روز پیوسته','Streak','Серия'),streak,streak>=3],
   ['◎',t('دوستان','Friends','Друзья'),friends,friends>=1],
   ['А',t('آزمون گرامر','Grammar tests','Тесты'),quiz,quiz>=3],
   ['⚑',t('مأموریت','Missions','Задания'),quest,quest>0],
   ['Ш',t('قدم هفته','Weekly steps','Шаги'),step,step>=100]]
  const solved=g.all.filter(x=>x.completed&&!x.placed)
  const count=fn=>solved.filter(fn).length
  const days=Object.values(p.days||{}),sum=k=>days.reduce((a,d)=>a+size(d[k]),0)
  const extra=[
   [t('موسیقی','Music','Музыка'),Number(!!p.song68),1],
   [t('داستان‌خوان','Reader','Читатель'),count(x=>x.sub==='S'),5],
   [t('راوی','Storyteller','Рассказчик'),count(x=>x.id.startsWith('scene68-')),25],
   [t('پازل کامل','Full puzzle','Вся мозаика'),count(x=>x.id.startsWith('scene68-')),50],
   [t('الفبا','Alphabet','Алфавит'),count(x=>/^base63-([0-9]|10)$/.test(x.id)),11],
   [t('نویسنده','Writer','Письмо'),count(x=>x.id.startsWith('base63-')),20],
   [t('کاوشگر','Explorer','Исследователь'),vis,10],
   [t('صد واژه','100 words','Сто слов'),word,100],
   [t('روزهای فعال','Active days','Активные дни'),days.length,14],
   [t('زمان تمرین','Minutes','Минуты'),sum('minute'),300],
   [t('گفتار','Speaking','Речь'),count(x=>x.sub==='V'),5],
   [t('صد مرحله','100 stages','Сто этапов'),n,100]]
  for(const [name,v,goal] of extra)badges.push(['',name,v,v>=goal])
  if(summary)return badges.map(b=>[b[1],b[3]])
  const targets=[0,10,1,1,1,1,3,3,1,3,1,100,...extra.map(x=>x[2])]
  const peak=Math.max(1,...vals.map(x=>x[1]))
  return (compact?'':window.board67(g,p))+'<div class="report66"><div class="headline66"><strong dir="ltr">'+step+' Шаг</strong><span>'+t('تلاش این هفته','This week','За неделю')+'</span></div><div class="bars66" dir="ltr">'+vals.map(([d,x])=>'<div><b>'+x+'</b><i style="height:'+(3+72*x/peak)+'%"></i><small>'+d+'</small></div>').join('')+'</div><div class="ranks66">'+badges.map(([ic,l,v,on],i)=>'<section title="'+l+'" aria-label="'+l+'"><i style="background-position:'+i%4*100/3+'% '+Math.floor(i%12/4)*50+'%" class="'+(i>=12?'gem68 ':'')+(on?'gold66':'')+'"></i><b>'+HMX.esc(String(v))+'</b><small>'+l+'</small>'+(!compact&&targets[i]?'<progress dir="ltr" max="'+targets[i]+'" value="'+Math.min(v,targets[i])+'" aria-label="'+l+'"></progress>'+(!on?'<small dir="ltr">'+v+' / '+targets[i]+'</small>':''):'')+'</section>').join('')+'</div>'+
  (compact?'':'<div class="levels66">'+LPC.tree().levels.filter(x=>x.id.startsWith('pk.')).map(x=>'<div><b>'+x.def.cefr+'　'+x.agg.done+' / '+x.agg.n+'</b><progress max="'+Math.max(x.agg.n,1)+'" value="'+x.agg.done+'"></progress></div>').join('')+'</div>')+'</div>'
 }
 function me(){
  const a=JSON.parse(parent.lessonStore.getItem('profile')||'{}')
  return '<div class="me66"><article><img src="welcome/robot.svg" alt="Мира"><h1 translate="no">'+HMX.esc(a.name||'Мира')+'</h1><button data-journey="profile">'+t('پروفایل','Profile','Профиль')+'</button><button data-bn="set">'+t('تنظیمات','Settings','Настройки')+'</button></article>'+report()+'</div>'
 }
 let timer,sound,good=0,bad=0
 function audio(name,rate=1,vol=1){
  if(window.SFX?.muted()||window.BN_SND?.('finish')===false)return
  sound?.pause();sound=new Audio('ui/'+name+'.mp3');sound.volume=Math.min(1,(window.SFX?.volume()??.65)*vol);sound.preservesPitch=false;sound.playbackRate=rate;sound.play().catch(()=>{})
 }
 function tone(ok){
  if(ok){bad=0;good=Math.min(good+1,9);audio('ding',.88+good*.115,.54+good*.06)}
  else{good=0;if(++bad%3===0)audio('oops');else window.SFX?.answer(false)}
 }
 function panel(id){
  clearTimeout(timer)
  const old=document.getElementById('score66')
  old?.remove()
  if(!id&&old)return
  const box=document.createElement('aside');box.id='score66';box.setAttribute('translate','no')
  const anchor=document.querySelector('[data-screen]'),r=anchor?.getBoundingClientRect()
  const d=r?.width||44
  box.style.cssText='--size:'+d+'px;left:'+(r?.width?r.left:12)+'px;top:'+(r?.height?r.top:12)+'px'
  box.innerHTML='<button aria-label="Close">×</button>'+report(true)
  if(anchor)box.querySelector('button').innerHTML=anchor.innerHTML
  box.querySelector('button').onclick=()=>box.remove()
  ;(document.querySelector('dialog[open]')||document.body).append(box)
  const rail=box.querySelector('.ranks66')
  rail.onclick=()=>{box.remove();document.querySelector('#bn [data-bn="me"]')?.click()}
  if(id){
   const current=stats(),was=previous||current
   const els=box.querySelectorAll('.ranks66 b')
   for(const [el,start,end] of [[box.querySelector('strong'),was.step,current.step],[els[2],was.n,current.n],[els[1],was.word,current.word],[els[11],was.step,current.step]]){
    if(start>=end)continue
    el.parentElement.classList.add('rise66')
    if(el===els[2]||el===els[1])rail.prepend(el.parentElement)
    const at=performance.now()
    const frame=now=>{const f=Math.min(1,(now-at)/1800);el.textContent=Math.floor(start+(end-start)*f)+(el.tagName==='STRONG'?' Шаг':'');if(f<1&&box.isConnected)requestAnimationFrame(frame)}
    requestAnimationFrame(frame)
   }
   previous=current;audio('rise');timer=setTimeout(()=>box.remove(),5500)
  }
 }
 let previous
 function finish(id){
  const p=get()
  if(p.completed?.[id])return
  previous??={...stats(),n:Math.max(0,stats().n-1)}
  ;(p.completed??={})[id]=true;save(p);earn('lesson',id)
  setTimeout(()=>panel(id),180)
 }
 document.addEventListener('pointerdown',e=>{
  if(e.target.closest('[data-screen],#score66'))return
  document.getElementById('score66')?.remove()
 },true)
 function visit(id){
  const p=get()
  if(p.places?.[id])return
  ;(p.places??={})[id]=today();save(p);earn('visit',id)
 }
 if(parent.publishSteps){
  const sync=()=>{if(window.frameElement?.isConnected)parent.publishSteps(scores())}
  setTimeout(sync,1400);addEventListener('online',sync)
 }
 window.P66={medals:()=>report(true,true),me,report,panel,earn,finish,tone,get,save,scores,periods,past,visit,prime(){previous=stats();good=bad=0}}
}
