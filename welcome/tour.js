const steps=[
 ['Дом','خانه','Home','هر بار از دکمهٔ اصلی خانه شروع کن. میرا از روی پیشرفتت فقط یک قدم بعدی پیشنهاد می‌ده.','Start with the main button at Home. Mira picks one next step based on your progress.'],
 ['Маршрут','مسیر یادگیری','Learning map','بعد از تعیین سطح، روی ایستگاه روشن نقشه بزن. هر درس، قدم بعدی رو برات باز می‌کنه.','After placement, open the highlighted stop. Finish each lesson to unlock the next.'],
 ['Урок','داخل درس','Lessons','اول صدا رو گوش بده، بعد با صدای بلند تکرار کن. وقتی آماده‌ای به سؤال‌ها جواب بده.','Listen first, repeat aloud, then try the questions.'],
 ['Повторение','مرور امروز','Daily review','میرا اول تمرین‌های موعددار رو میاره. بعد نوبت کلمه‌هاست و آخرش برمی‌گردی به ادامهٔ درس.','Review due exercises first, then your words. Continue your lesson when they’re done.'],
 ['Слова','جعبهٔ لایتنر','Word cards','کلمهٔ تازه رو به جعبه اضافه کن. قبل از برگردوندن کارت، معنی رو حدس بزن و بگو چقدر یادت بود.','Save new words. Recall the meaning before flipping each card and rate how well you remembered it.'],
 ['Конспекты','جزوه‌ها','Notes','اگه قاعده‌ای یادت رفت، از دسته‌بندی جزوه‌ها پیداش کن. لازم نیست ترتیب مسیرت رو عوض کنی.','Use notes to look up a rule without changing your route.'],
 ['Диалоги','پیام‌ها','Messages','یک پارتنر انتخاب کن و مثلاً بنویس Привет! Как дела? چت اختیاریه و روی تکالیف روزانه‌ات اثر نداره.','Choose a partner and try Привет! Как дела? Chat is optional and separate from daily tasks.'],
 ['Помощь','هوش میرا','Mira AI','توی پیام‌ها اول جمله‌ات رو بنویس، بعد از هوش میرا بخواه توضیحش بده. مدل پیشرفته دانلود جداگانه داره.','Draft a sentence in Messages, then ask Mira AI to explain it. Pro is a separate optional download.'],
 ['Москва','مسکو','Moscow','وقتی برای مکالمه آماده‌ای، توی مسکو وارد یک مغازه شو و با فروشنده روسی تمرین کن.','When you’re ready, visit a shop in Moscow to practise with a seller.'],
 ['Профиль','من و تنظیمات','Me & settings','از «من» وضعیت امروز و حسابت رو ببین. روی دستگاه دیگه با همین ایمیل وارد شو، ثبت‌نام دوباره لازم نیست.','Find your day, settings and account under Me. Sign in with the same email on other devices.']
]
import {copy} from './lang.js'
export function guide(lang){
 const [controls,trust,end,...lines]=copy[lang].split('\n')
 const pages=steps.map(([ru,a,b,c,d],i)=>[ru,...(lines[i]?lines[i].split('|'):lang==='fa'?[a,c]:[b,d])])
 return {controls:controls.split('|'),trust,end:end.split('|'),pages}
}
export async function welcome({read,save,flush,fa,locale}){
 const last=JSON.parse(read('welcomeV1').value||'{}')
 if(last.stage>=13)return false
 let stage=last.stage===1?2:last.stage||0,lang=Object.hasOwn(copy,last.lang)?last.lang:locale||(fa?'fa':'en'),audio,muted=false
 let field=JSON.parse(read('miraFocus6').value||'{}').field||'general'
 const focus={en:'Your focus|General Russian|Engineering|Medicine and dentistry|Arts and humanities|Daily life and work|Skip',fa:'هدف و رشته|روسی عمومی|مهندسی|پزشکی و دندان‌پزشکی|هنر و علوم انسانی|زندگی و کار|رد کردن',fr:'Objectif|Russe général|Ingénierie|Médecine|Arts|Vie quotidienne|Passer',ar:'الهدف|الروسية العامة|الهندسة|الطب|الفنون|الحياة والعمل|تخطي',es:'Objetivo|Ruso general|Ingeniería|Medicina|Humanidades|Vida diaria|Omitir',pt:'Objetivo|Russo geral|Engenharia|Medicina|Humanidades|Vida diária|Pular',vi:'Mục tiêu|Tiếng Nga|Kỹ thuật|Y học|Nghệ thuật|Đời sống|Bỏ qua',zh:'目标|通用俄语|工程|医学|人文艺术|生活和工作|跳过',tr:'Hedef|Genel Rusça|Mühendislik|Tıp|Sanat|Günlük yaşam|Atla'}
 const box=document.createElement('dialog')
 box.id='tour'
 document.body.append(box)
 document.body.classList.remove('starting')
 box.oncancel=e=>e.preventDefault()
 box.showModal()
 function chime(){
  if(muted)return
  try{
   audio??=new AudioContext();audio.resume()
   const now=audio.currentTime
   ;[392,493.88,587.33,783.99].slice(0,stage===12?4:2).forEach((f,i)=>{
    const o=audio.createOscillator(),v=audio.createGain(),a=now+.085*i
    o.frequency.value=f*(stage%2?1:1.125)
    v.gain.setValueAtTime(.0001,a);v.gain.exponentialRampToValueAtTime(.06,a+.017);v.gain.exponentialRampToValueAtTime(.0001,a+.47)
    o.connect(v).connect(audio.destination)
    o.start(a);o.stop(a+.5)
   })
  }catch{}
 }
 return new Promise(resolve=>{
  function finish(place){
    removeEventListener('mira-welcome',follow)
    box.close();box.remove();audio?.close();resolve(place)
  }
  function follow({detail}){
    if(detail.stage<=stage||detail.stage<2||!Object.hasOwn(copy,detail.lang))return
    if(detail.stage>=13)return finish(false)
    lang=detail.lang;stage=detail.stage;draw()
  }
  addEventListener('mira-welcome',follow)
  function advance(){
   if(!stage){
    save('madiSetV1',JSON.stringify({...JSON.parse(read('madiSetV1').value||'{}'),lang}))
    save('madiAppSeenV','6.0.0')
    save('miraFocus6',JSON.stringify({...JSON.parse(read('miraFocus6').value||'{}'),field}))
   }
   stage=stage?stage+1:2
   save('welcomeV1',JSON.stringify({stage,lang}))
   flush()
   if(stage===13)return finish(true)
   chime();draw()
  }
  function draw(){
   box.lang=lang
   box.dir=['fa','ar'].includes(lang)?'rtl':'ltr'
   const {controls,trust,end,pages}=guide(lang)
   const [hello,native,start,back,next,test,on,off]=controls
   const done=stage===12
   const [ru,title,desc]=done?['Старт!',...end]:pages[stage-2]||['Привет!']
   const languages={fa:'فارسی',en:'English',ar:'العربية',fr:'Français',es:'Español',tr:'Türkçe',pt:'Português',vi:'Tiếng Việt',zh:'中文'}
   const fields=focus[lang].split('|')
   box.innerHTML=`<div class="tourbar"><b>М И Р А</b>${stage&&stage<12?'<button id="skip">'+fields[6]+'</button>':''}<button id="sound" aria-pressed="${!muted}">${muted?off:on}</button></div>
   <div class="toursky"><span lang="ru">${ru}</span><img src="welcome/robot.svg" alt="Mira"></div>
   <section aria-live="polite">
   ${!stage?`<h2>${hello}</h2><label>${native}<select>${Object.entries(languages).map(([v,n])=>'<option value="'+v+'" '+(lang===v?'selected':'')+'>'+n+'</option>').join('')}</select></label><label>${fields[0]}<select id="focus">${['general','engineering','med','arts','city'].map((k,i)=>'<option value="'+k+'" '+(field===k?'selected':'')+'>'+fields[i+1]+'</option>').join('')}</select></label>`:
   `${done?'<small dir="ltr">8–15 min</small>':'<small dir="ltr">'+String(stage-1).padStart(2,'0')+' / 10</small><progress max="10" value="'+(stage-1)+'"></progress>'}
   ${stage===2?'<p>'+trust+'</p>':''}
   <h2>${title}</h2><p>${desc}</p>`}
   <div class="tourfoot">${stage?'<button id="prev">'+back+'</button>':''}<button id="next">${!stage?start:done?test:next}</button></div></section>`
   const choice=box.querySelector('#focus'),skip=box.querySelector('#skip')
   if(choice)choice.onchange=()=>{field=choice.value}
   if(skip)skip.onclick=()=>{stage=11;advance()}
   const picker=box.querySelector('select')
   if(picker)picker.onchange=()=>{lang=picker.value;draw();box.querySelector('select').focus()}
   box.querySelector('#next').onclick=advance
   const prev=box.querySelector('#prev')
   if(prev)prev.onclick=()=>{stage=stage===2?0:stage-1;draw()}
   box.querySelector('#sound').onclick=e=>{
    muted=!muted;e.target.textContent=muted?off:on
    e.target.setAttribute('aria-pressed',!muted)
    if(!muted)chime()
   }
   box.scrollTop=0
  }
  draw()
 })
}
