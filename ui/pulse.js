export function pulse(create){
 const t=(fa,en,ru)=>window.miraRU||lang==='ru'?ru:lang==='fa'?fa:window.miraText?.(en,lang==='fa'?fa:en)??(lang==='fa'?fa:en)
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
  save(p);awards?.schedule()
  clearTimeout(flush);flush=setTimeout(()=>parent.publishSteps?.(scores()),3000)
 }
 let active=0,stamp=0
 for(const ev of ['pointerdown','keydown','scroll'])addEventListener(ev,()=>stamp=Date.now(),{passive:true,capture:true})
 setInterval(()=>{
  if(!window.frameElement?.isConnected||document.hidden||Date.now()-stamp>45000)return
  if(++active>=6){earn('minute',Math.floor(Date.now()/60000));active=0}
 },10000)
 function stats(g=HMG()){
  const p=get(),a=g.all.filter(x=>x.completed&&!x.placed&&x.sub!=='B'),days=p.days||{}
  const vals=Array.from({length:7},(_,i)=>{const d=new Date(today());d.setUTCDate(d.getUTCDate()+i-6);const k=d.toISOString().slice(0,10);return [k.slice(5),total(days[k])]})
  return {g,p,vals,n:a.length,word:g.mastered||0,step:scores()[0][1],vis:size(p.places),friends:p.friends||0,streak:g.streak||0,quiz:size(G62.get().best),quest:size(G62.get().quests)}
 }
 const awards=create?.({get,save,stats,total,t,audio})
 const report=(...args)=>awards.report(...args)
 function me(){
  return '<div class="me66 cosmos83">'+report()+M63.lab.summary()+'</div>'
 }
 let timer,sound,good=0,bad=0
 function audio(name,rate=1,vol=1){
  if(window.SFX?.muted()||window.BN_SND?.('finish')===false)return
  sound?.pause();sound=new Audio('ui/'+name+'.mp3');sound.volume=Math.min(1,(window.SFX?.volume()??.65)*vol);sound.preservesPitch=false;sound.playbackRate=rate;sound.play().catch(()=>{})
 }
 function tone(ok){
  if(ok){bad=0;good=Math.min(good+1,9);audio('ding',.88+good*.115,.54+good*.06)}
  else{good=0;bad++;sound?.pause()}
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
   for(const [el,start,end] of [[box.querySelector('strong'),was.step,current.step],[els[1],was.n,current.n],[els[2],was.word,current.word],[els[17],was.n,current.n]]){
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
  if(p.completed?.[id]){window.result86?.(id,0,true);return}
  previous??={...stats(),n:Math.max(0,stats().n-1)}
  const start=scores()[0][1];(p.completed??={})[id]=true;save(p);earn('lesson',id)
  if(window.result86){window.result86(id,scores()[0][1]-start,false);audio('rise')}else setTimeout(()=>panel(id),180)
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
 window.addEventListener?.("load",()=>awards?.schedule())
 window.P66={awards,medals:()=>report(true,true),me,report,panel,earn,finish,tone,get,save,scores,periods,past,visit,prime(){previous=stats();good=bad=0}}
}
