import * as ai from './brain.js?m5'
import {check} from './check.js?m5'
export function assistant(root,input,t,store,active){
 const panel=document.createElement('dialog'),hint=root.querySelector('.advice')
 panel.className='mind';panel.dir=t('rtl','ltr')
 panel.innerHTML=`<button data-close aria-label="Close">×</button><small>МИРА　/　AI</small><h2>${t('هوش میرا','Mira AI')}</h2>
 <p>${t('پیشنهادهای املا و دستور زبان هنگام تایپ فعال‌اند. برای پاسخ آزاد، ویرایش یا نوشتن متن روسی، مدل اختیاری را روی همین دستگاه اجرا کن.','Spelling and grammar suggestions work as you type. Enable a local model for open conversation, proofreading and writing in Russian.')}</p>
 <p>${t('مدل پیشرفته برای دستگاه‌های پرحافظه است و ممکن است کندتر باشد. منبع دانلود Hugging Face است. متن چت برای پردازش از دستگاه خارج نمی‌شود. سرعت به دستگاه بستگی دارد. پاسخ‌ها ممکن است اشتباه باشند.','Downloads from Hugging Face. Pro requires more memory and can be slower. Chats are processed on this device. Speed varies and answers may be incorrect.')}</p>
 <select aria-label="Qwen3" style="font:inherit;width:100%;padding:10px;border-radius:12px;background:#102441;color:white;direction:ltr"><option value="lite">Qwen3 0.6B · 400 MB</option><option value="pro">Qwen3 1.7B Pro · 1.11 GB</option></select><output role="status"></output><button data-load></button><button data-disable>${t('حالت ساده','Basic mode')}</button>
 <button data-remove>${t('حذف مدل از این دستگاه','Delete model from device')}</button>
 <div class="work" style="flex-wrap:wrap"><button data-job="explain">${t('میرا، توضیح بده','Explain')}</button><button data-job="variants">${t('سه لحن متفاوت','Three tones')}</button><button data-job="correct">${t('اصلاح نوشته','Proofread')}</button><button data-job="write">${t('تولید متن تازه','Write new text')}</button></div>
 <small>Qwen3 · Q4_K_M · Unsloth</small>`
 root.append(panel)
 const get=q=>panel.querySelector(q),output=get('output'),load=get('[data-load]')
 const life=new AbortController(),key='miraLocalAI'
 let worker,timer,seq=0,enabled=store.getItem(key)==='yes',loading=false,draft,loaded=false
 const picker=get('select')
 picker.value=store.getItem('miraTier')||'lite'
 const init=ai.select(picker.value==='pro').catch(()=>{picker.value=ai.isPro()?'pro':'lite'})
 picker.onchange=async()=>{
   picker.disabled=true;abandon();prefer(false)
   try{await ai.select(picker.value==='pro');store.setItem('miraTier',picker.value)}
   finally{picker.disabled=false;refresh()}
 }
 const tasks=new Map()
 const available=()=>enabled&&ai.ready()
 function clear(){
  seq++;clearTimeout(timer);hint.hidden=true;hint.replaceChildren()
 }
 const put=(element,text)=>{element.textContent=text;return element}
 function suggestion(title,choices){
  const before=input.value
  hint.replaceChildren(put(document.createElement('small'),title))
  for(const [label,value] of choices){
   const b=put(document.createElement('button'),label)
   b.type='button';b.dir='auto'
   b.onclick=()=>{if(input.value!==before)return;input.value=value.slice(0,500);input.dispatchEvent(new Event('input'));input.focus();window.MIRA_EYES?.chat('fixed')}
   hint.append(b)
  }
  hint.hidden=false
 }
 const reasons={case:t('حالت ضمیر','Pronoun case'),verb:t('تطابق فعل','Verb agreement'),spelling:t('املا','Spelling'),gender:t('جنس و شمار','Gender or number'),number:t('عدد و اسم','Numeral'),object:t('مفعول مستقیم','Accusative'),place:t('مکان','Location'),motion:t('جهت حرکت','Direction'),from:t('مبدأ','Origin')}
 function inspect(){
  clear()
  const text=input.value
  if(!/[а-яё]/i.test(text))return
  const result=check(text)
  if(result.changes.length){
   suggestion(result.changes.map(k=>reasons[k]).join(' · '),[[result.text,result.text]])
   return
  }
  const id=seq
  timer=setTimeout(()=>{
   if(!worker){
    try{worker=new Worker(new URL('./words.js',import.meta.url),{type:'module'})}catch{return}
    worker.onmessage=({data})=>{
     if(data.id!==seq||!data.word)return
     const {at,word,words}=data,source=input.value
     suggestion(t('املای پیشنهادی','Possible spelling')+' · '+word,words.map(w=>{
      if(word[0]===word[0].toUpperCase())w=w[0].toUpperCase()+w.slice(1)
      return [w,source.slice(0,at)+w+source.slice(at+word.length)]
     }))
    }
   }
   worker.postMessage({text,id})
  },520)
 }
 input.addEventListener('input',inspect)
 function badge(){
  const b=root.querySelectorAll('[data-ai]')
  b.forEach(button=>button.classList.toggle('on',available()))
 }
 async function refresh(){
  await init;picker.disabled=loading;loaded=await ai.cached()
  badge()
  load.hidden=available()
  load.textContent=loading?t('لغو','Cancel'):loaded||ai.ready()?t('فعال‌سازی','Enable'):ai.isPro()?t('دانلود و فعال‌سازی · ۱٫۱۱ گیگابایت','Download and enable · 1.11 GB'):t('دانلود و فعال‌سازی · ۴۰۰ مگابایت','Download and enable · 400 MB')
  get('[data-disable]').hidden=!available()
  get('[data-remove]').hidden=loading||!(loaded||ai.ready())
  get('.work').hidden=!available()
  if(!loading)output.textContent=available()?loaded?t('فعال · پردازش روی دستگاه','Active · on device'):t('فعال تا بستن برنامه؛ فضای ذخیره کافی نبود.','Active for this session. Storage unavailable.'):t('حالت ساده','Basic mode')
 }
 function prefer(value){enabled=value;store.setItem(key,value?'yes':'no');badge()}
 async function start(allowDownload=true){
  if(loading){ai.stop();return}
  if(allowDownload&&!loaded)navigator.storage?.persist?.().catch(()=>{})
  loading=true;picker.disabled=true;load.textContent=t('لغو','Cancel');output.textContent='…'
  get('[data-remove]').hidden=true
  try{
   await ai.load(n=>{output.textContent=n===100?t('آماده‌سازی…','Preparing…'):n+'%'},allowDownload)
   if(life.signal.aborted)return
   prefer(true);loading=false;await refresh()
  }catch(e){
   loading=false;prefer(false);await refresh()
   output.textContent=e.name==='AbortError'?t('لغو شد','Cancelled'):t('بارگذاری ممکن نشد. اینترنت، مرورگر و فضای خالی دستگاه را بررسی کن.','Could not load. Check connection, storage and browser.')
  }
 }
 function abandon(){for(const task of tasks.values())task.abort();draft?.abort()}
 function show(text){
  hint.hidden=false
  hint.replaceChildren(put(document.createElement('span'),text))
 }
 async function edit(mode){
  if(!input.value.trim()){output.textContent=t('اول یک متن یا موضوع در کادر پیام بنویس.','Enter a draft or topic in the message box first.');return}
  panel.close();draft?.abort()
  const controller=draft=new AbortController(),i=active(),original=input.value
  const valid=()=>i===active()&&original===input.value&&draft===controller
  clear();show(t('در حال نوشتن…','Writing…'))
  try{
   const out=await ai.generate(i,[{mine:true,line:[mode==='explain'?original:check(original).text]}],mode,v=>{if(valid())show(v)},controller.signal)
   if(valid()&&['explain','variants'].includes(mode)){show(out);window.MIRA_EYES?.chat('fixed');return}
   if(valid())suggestion(t('پیشنهاد میرا · برای استفاده لمس کن','Tap to use suggestion'),[[out,out]])
  }catch{if(valid())show(t('تولید انجام نشد. متن کوتاه‌تری امتحان کن.','Could not generate. Try a shorter prompt.'))}
 }
 panel.onclick=async e=>{
  const d=e.target.dataset
  if('close' in d)panel.close()
  if('load' in d)start()
  if('disable' in d){abandon();prefer(false);refresh()}
  if('remove' in d){
   prefer(false);abandon();load.disabled=true
   try{await ai.remove();await refresh()}catch{output.textContent=t('حذف مدل انجام نشد. پنجره‌های دیگر میرا رو ببند.','Could not remove. Close other Mira tabs.')}finally{load.disabled=false}
  }
  if(d.job)edit(d.job)
 }
 root.addEventListener('click',e=>{
  if(e.target.closest('[data-ai]')){refresh();panel.showModal()}
  if(e.target.closest('[data-stop]'))tasks.get(active())?.abort()
 })
 const watch=new MutationObserver(()=>{
  if(!root.isConnected){
   watch.disconnect();worker?.terminate();clearTimeout(timer);life.abort();abandon()
   if(loading)ai.stop()
  }
 })
 watch.observe(root.parentNode,{childList:true})
 if(enabled&&!ai.ready())init.then(()=>ai.cached()).then(yes=>{if(yes&&root.isConnected)start(false)})
 return {
  change(){draft?.abort();clear();badge()},clear,enabled:available,
  async reply(i,log){
   const ctrl=new AbortController();tasks.set(i,ctrl)
   const past=log.slice(-12).map(m=>m.mine?{...m,line:[check(m.line[0]).text]}:m)
   try{return await ai.generate(i,past,'reply',value=>{
    const row=root.querySelector('.typing span')
    if(active()===i&&row){
     row.textContent=value
     const s=root.querySelector('.stream');s.scrollTop=s.scrollHeight
    }
   },ctrl.signal)}finally{tasks.delete(i)}
  },
  fail(i){if(i===active())show(t('پاسخ ساده جایگزین شد.','Switched to a basic reply.'))},
  translate(text,lang){return available()?ai.generate(lang,[{mine:true,line:[text]}],'translate',()=>{},life.signal):Promise.reject()}
 }
}
