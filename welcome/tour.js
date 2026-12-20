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
export async function welcome({read,save,flush,fa}){
 const last=JSON.parse(read('welcomeV1').value||'{}')
 if(last.stage>=13)return false
 let stage=last.stage||0,lang=last.lang||(fa?'fa':'en'),audio,muted=false
 const t=(a,b)=>lang==='fa'?a:b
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
    o.connect(v).connect(audio.destination);o.start(a);o.stop(a+.5)
   })
  }catch{}
 }
 return new Promise(resolve=>{
  function advance(){
   if(stage===0){
    lang=box.querySelector('select').value
    save('madiSetV1',JSON.stringify({...JSON.parse(read('madiSetV1').value||'{}'),lang}))
    save('madiAppSeenV','4.0.0')
   }
   stage++
   save('welcomeV1',JSON.stringify({stage,lang}))
   if(stage===13){flush();box.close();box.remove();audio?.close();resolve(true);return}
   if(stage>1)chime()
   draw()
  }
  function draw(){
   box.querySelector('video')?.pause()
   box.dir=lang==='fa'?'rtl':'ltr'
   const [ru,a,b,c,d]=steps[stage-2]||[]
   const languages={fa:'فارسی',en:'English',ar:'العربية',fr:'Français',es:'Español',tr:'Türkçe',pt:'Português',vi:'Tiếng Việt',zh:'中文'}
   const end=stage===12
   box.innerHTML=`<div class="tourbar"><b>М И Р А</b><button id="sound">${muted?t('صدا خاموش','Muted'):t('صدا روشن','Sound on')}</button></div>
   ${stage===1?'<video playsinline controls src="welcome/mira.mp4"></video>':`<div class="toursky"><span lang="ru">${ru||'Привет!'}</span><img src="welcome/robot.svg" alt="Mira"></div>`}
   <section aria-live="polite">
   ${!stage?`<h2>${t('سلام، من میرا هستم!','Hi, I’m Mira!')}</h2><label>${t('زبان مادریت چیه؟','What’s your native language?')}<select>${Object.entries(languages).map(([v,n])=>'<option value="'+v+'" '+(lang===v?'selected':'')+'>'+n+'</option>').join('')}</select></label>`:
   stage===1?`<p>${t('۱۵ ثانیه تا مسکو','15 seconds to Moscow')}</p>`:
   end?`<h2>${t('حالا نوبت توئه','Your turn')}</h2><p>${t('با حوصله به سؤال‌های تعیین سطح جواب بده. لازم نیست همه رو بلد باشی. جواب‌های واقعی کمک می‌کنن از درس مناسب خودت شروع کنی.','Take your time with placement. You don’t have to know every answer. Honest answers help us choose your first lesson.')}</p>`:
   `<small dir="ltr">${String(stage-1).padStart(2,'0')} / 10</small><progress max="10" value="${stage-1}"></progress>
   ${stage===2?'<p>'+t('می‌دونیم معمولاً این توضیحات رو رد می‌کنید، ولی بهمون اعتماد کنید. ما اینجاییم تا بهترین تجربهٔ ممکن رو براتون بسازیم.','We know you usually skip introductions. Trust us for a moment. We’re here to make this work beautifully for you.')+'</p>':''}
   <h2>${t(a,b)}</h2><p>${t(c,d)}</p>`}
   <div class="tourfoot">${stage>1?'<button id="prev">'+t('قبلی','Back')+'</button>':''}<button id="next">${!stage?t('تماشای داستان میرا','Watch Mira’s story'):stage===1?t('رفتن به راهنما','Go to guide'):end?t('شروع تعیین سطح','Start placement'):t('فهمیدم، بعدی','Got it, next')}</button></div></section>`
   const video=box.querySelector('video')
   if(video){video.muted=muted;video.onended=()=>{if(video.isConnected)advance()};video.play().catch(()=>{})}
   box.querySelector('#next').onclick=advance
   const prev=box.querySelector('#prev')
   if(prev)prev.onclick=()=>{stage--;draw()}
   box.querySelector('#sound').onclick=e=>{
    muted=!muted;if(video)video.muted=muted
    e.target.textContent=muted?t('صدا خاموش','Muted'):t('صدا روشن','Sound on')
    if(!muted&&!video)chime()
   }
   box.scrollTop=0
  }
  draw()
 })
}
