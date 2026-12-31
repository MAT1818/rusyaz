export function keys(){
 let el,viewport=window.visualViewport
 try{viewport=parent.visualViewport||viewport}catch{}
 function close(){
  el=null
  document.documentElement.classList.remove('typing93')
  document.documentElement.style.removeProperty('--visible93')
 }
 function fit(){
  if(!el?.isConnected)return close()
  const h=viewport?.height||innerHeight,root=document.documentElement
  root.style.setProperty('--visible93',h+'px')
  root.classList.toggle('typing93',h<620||matchMedia('(pointer:coarse)').matches)
  requestAnimationFrame(()=>{
   if(!el)return
   const q=el.closest('.studio93,.fl-card,dialog,.px-card,.edk-card,form')?.querySelector('.fl-qt,.px-s,.say93,h2,legend')
   const both=q&&el.getBoundingClientRect().bottom-q.getBoundingClientRect().top<h-72
   ;(both?q:el).scrollIntoView({block:both?'start':'center',behavior:'instant'})
  })
 }
 document.addEventListener('focusin',e=>{
  if(!e.target.matches?.('input[lang=ru],input[id^=w][type=text],#ec-in,textarea,#pxin,#fl-in,#stq,#plinp,#find62,#circle65 input[dir=ltr],dialog input[type=text]'))return
  el=e.target;fit()
 },true)
 document.addEventListener('focusout',e=>{if(e.target===el)close()},true)
 viewport?.addEventListener('resize',()=>{if(el)fit()})
 new MutationObserver(()=>{if(el&&!el.isConnected)close()}).observe(document.documentElement,{childList:true,subtree:true})
 window.keys66=close
}