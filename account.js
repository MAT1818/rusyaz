import {pinService,digits,exchange} from './welcome/pin.js?m51'
let challenge='',clock
function pinError(reason){
  if(reason==='rate')return message('درخواست زیاد بود. کمی بعد دوباره امتحان کن.','Too many attempts. Try again later.')
  if(reason==='wrong')return message('کد درست نیست. آخرین ایمیل رو چک کن.','Incorrect code. Check your latest email.')
  if(reason==='expired')return message('کد منقضی شده. دوباره درخواست بده.','Code expired. Request a new one.')
  message('سرویس تأیید در دسترس نیست. کمی بعد امتحان کن.','Verification unavailable. Try again shortly.')
}
function countdown(){
  clearInterval(clock)
  const end=Date.now()+60000
  function tick(){
    const n=Math.ceil((end-Date.now())/1000)
    $('resend').disabled=n>0
    if(n<=0){clearInterval(clock);text('resend','ارسال دوباره','Resend email')}
    else text('resend','ارسال دوباره · '+n,'Resend · '+n)
  }
  tick();clock=setInterval(tick,1000)
}
import {emailCode} from './welcome/email.js'
let fromMail=location.hash.startsWith('#verify=')?location.href:''
if(fromMail)history.replaceState(null,'',location.pathname)
import {welcome} from './welcome/tour.js'
import {integrate} from './ui/integrate.js?m5'
import {activity} from './ui/activity.js?m5'
import {scene} from './scenery/scene.js?m5'
import config from './firebase-config.js'
import {merge} from './merge.mjs?m5'
const $=id=>document.getElementById(id)
const main=document.querySelector('main')
import {languages,valid,initial,mount,pack,direction,lookup} from './locales/i18n.js'
let locale=initial(),fa=locale==='fa',dict={},translate=x=>x,shell,courseView
const t=(a,b)=>fa?a:translate(b)
for(const [k,v] of Object.entries(languages))$('language').add(new Option(v,k))
async function selectLocale(code){
  if(!valid(code))return
  const changed=code!==locale
  locale=code;fa=code==='fa'
  localStorage.rusLang=code
  if(changed){
    shell?.stop();courseView?.stop()
    dict={};translate=x=>x;labels()
  }
  let data
  try{data=await pack(code)}catch{data={}}
  if(locale!==code)return
  dict=data;translate=lookup(dict,locale)
  shell?.stop();courseView?.stop()
  labels()
  shell=mount(document,locale,dict)
  if(!loading&&frame?.contentDocument?.body)bindCourse(frame.contentDocument)
}
window.miraLocale=code=>{if(valid(code)&&locale!==code)selectLocale(code)}
const text=(id,a,b)=>$(id).textContent=t(a,b)
const message=(a,b)=>text('msg',a,b)
let verified='',resetEmail='',attempt=0
let member,registered=false
let signup=true,auth,A,F,db,user,store,collection,frame,timer,unsub
let launchFailed=false,loading=false,online=false,busy=false,ready=false,failed=false
const keys=new Set(('miraLife93 leftLeague67 miraSteps66 miraDiscovery64 miraProgress62 miraFocus6 welcomeV1 madiChatRst madiChatV1 madiComfort madiCurrV1 madiEndSRS madiExamV1 madiEyesV1 madiFinV1 madiFlowV1 madiLbCat madiLeitnerV1 madiMathTheoryV1 madiPackV1 madiPadezV1 madiPathV1 madiPlaceSnd madiPlaceV2 madiPronV1 madiPxThink madiPxV1 madiPz2 madiRecallV1 madiSetV1 madiSfxV1 madiTS madiTS2 madiTheme madiTypeV1 madiWordExamV1 madi_stories_v1 gxqbest phx-done thvDone chx-done miraOff geoNoTr miraExploreV1 profile').split(' '))
const prefix=()=> 'mira.member.'+user.uid+'.'
const read=k=>JSON.parse(store.getItem(prefix()+k)||'{"value":null,"base":null}')
const dirty=()=>[...keys].filter(k=>{const r=read(k);return r.value!==r.base})
const visible=new Map()
function write(k,value,base){
  try{store.setItem(prefix()+k,JSON.stringify({value,base}))}
  catch(e){failed=true;status();throw e}
}
function save(k,v){
  if(!user||!auth.currentUser||auth.currentUser.uid!==user.uid)return
  const r=read(k)
  const value=merge(k,visible.has(k)?visible.get(k):r.value,String(v),r.value)
  visible.set(k,String(v))
  if(value===r.value)return
  write(k,value,keys.has(k)?r.base:value)
  if(keys.has(k)) schedule()
}
window.lessonStore={
  getItem:k=>{const v=read(k).value;visible.set(k,v);return v},
  setItem:save
}
const showPage=()=>document.body.classList.remove('starting')
$('reveal').onclick=()=>{
  const visible=$('pass').type==='password'
  $('pass').type=visible?'text':'password'
  $('reveal').setAttribute('aria-pressed',visible)
  $('reveal').setAttribute('aria-label',visible?t('پنهان کردن رمز','Hide password'):t('نمایش رمز','Show password'))
}
function labels(){
  text('metricsText','نام نمایشی و تاریخ عضویت همراه با تعداد بازدید، زمان حضور، گروه اندازهٔ نمایشگر و تعداد شروع درس و بازی با شناسهٔ حساب برای گزارش مدیریت ثبت می‌شود. متن پیام‌ها جزو این آمار نیست.','Mira records display name, registration date, visits, active time, screen category and lesson and game starts with your account ID for admin reports. Reports exclude messages.')
  challenge?text('codeLabel','کد شش‌رقمی','Six-digit code'):text('codeLabel','کد یا لینک کامل داخل ایمیل','Code or full link from the email')
  text('resend','ارسال دوباره','Resend email')
  text('newLabel','رمز جدید (حداقل ۸ نویسه)','New password (at least 8 characters)')
  text('againLabel','تکرار رمز جدید','Confirm new password')
  text('cancelReset','بازگشت به ورود','Back to sign in')
  text('verify',verified?'ذخیرهٔ رمز جدید':'بررسی کد',verified?'Save password':'Verify code')
  $('reveal').setAttribute('aria-label',t('نمایش رمز','Show password'))
  document.documentElement.lang=locale
  document.documentElement.dir=direction(locale)
  $('language').value=locale;$('language').setAttribute('aria-label',t('زبان','Language'))
  text('title',user?'حساب کاربری':signup?'حساب میرا رو بساز':'به میرا خوش اومدی',user?'Your account':signup?'Create your Mira account':'Welcome to Mira')
  text('enter','ورود','Sign in')
  text('join','ساخت حساب','Register')
  text('mailLabel','ایمیل (شناسهٔ ورود)','Email (login ID)')
  text('passLabel',signup?'رمز عبور (حداقل ۸ نویسه)':'رمز عبور',signup?'Password (8+ characters)':'Password')
  text('remember','دستگاه شخصی است، برای استفادهٔ آفلاین وارد بمانم','Personal device · stay signed in for offline use')
  text('reset','رمزم رو فراموش کردم','Forgot password?')
  text('nameLabel','نام نمایشی و آواتار','Display name and avatar')
  text('logout','خروج از حساب','Sign out')
  text('back','بازگشت','Back')
  text('sync','همگام‌سازی','Sync now')
  text('save',frame?'ذخیره':'ادامه به برنامه',frame?'Save':'Continue')
  $('submit').textContent=$(signup?'join':'enter').textContent
  $('pass').autocomplete=signup?'new-password':'current-password'
  $('pass').minLength=signup?8:1
  $('enter').setAttribute('aria-pressed',!signup)
  $('join').setAttribute('aria-pressed',signup)
  $('reset').hidden=signup
  if(!$('recovery').hidden)text('title','بازیابی رمز','Reset password')
  if(challenge&&!verified)text('info','کد شش‌رقمی ایمیل رو وارد کن. پنج دقیقه فرصت داری. پوشهٔ اسپم رو هم ببین.','Enter the six-digit code within five minutes. Check spam too.')
  else if(!$('recovery').hidden)text('info',verified?'ایمیل تأیید شد. رمز شخصی خودت رو بساز.':'لینک ایمیل تنظیم رمز رو باز نکن. روی گوشی نگهش دار یا روی لپ‌تاپ راست‌کلیک کن، «کپی لینک» رو بزن و اینجا بچسبون. پوشهٔ اسپم رو هم ببین.',verified?'Email confirmed. Choose your password.':'In the password reset email, long-press or right-click the link. Copy its address and paste it here without opening it. Check spam too.')
  else if(!user)$('info').textContent=''
  else text('info','پیشرفت، واژه‌ها و تنظیماتت در حساب ابری ذخیره می‌شن.','Progress, vocabulary and settings sync with your account.')
}
$('language').onchange=async e=>{
 const code=e.target.value
 await selectLocale(code)
 if(locale!==code)return
 if(frame)frame.contentWindow.BN?.setLang(code)
 if(user)status()
}
for(const id of ['join','enter'])$(id).onclick=()=>{signup=id==='join';labels();$('msg').textContent=''}
labels()
selectLocale(locale)
function error(e){
  const c=e.code||''
  if(c.includes('email-already'))message('این ایمیل قبلاً ثبت شده. وارد شو.','Email already registered. Sign in instead.')
  else if(c.includes('weak-password'))message('رمز قوی‌تری انتخاب کن.','Choose a stronger password.')
  else if(c.includes('too-many'))message('کمی بعد دوباره تلاش کن.','Too many attempts. Try later.')
  else if(c.includes('network')||!navigator.onLine)message('اتصال اینترنت رو بررسی کن.','Check your connection.')
  else message('ورود انجام نشد. ایمیل و رمز رو بررسی کن.','Unable to sign in. Check your email and password.')
}
$('login').onsubmit=async e=>{
  e.preventDefault()
  $('join').disabled=$('enter').disabled=$('reset').disabled=$('submit').disabled=true
  message('در حال اتصال…','Connecting…')
  try{
    if(!$('trust').checked)sessionStorage.setItem('rus3.session','session');else sessionStorage.removeItem('rus3.session')
    await A.setPersistence(auth,$('trust').checked?A.browserLocalPersistence:A.browserSessionPersistence)
    const submit=signup?A.createUserWithEmailAndPassword:A.signInWithEmailAndPassword
    await submit(auth,$('mail').value.trim(),$('pass').value)
    $('pass').value=''
  }catch(e){error(e)}
  finally{$('join').disabled=$('enter').disabled=$('reset').disabled=$('submit').disabled=false}
}
$('resetCode').oninput=e=>{if(challenge)e.target.value=digits(e.target.value)}
$('resetCode').onpaste=e=>{
  if(!challenge)return
  e.preventDefault()
  e.target.value=digits(e.clipboardData.getData('text'))
}
function recovery(open){
  if(!open){challenge='';clearInterval(clock)}
  const input=$('resetCode')
  input.inputMode=challenge?'numeric':'text'
  input.autocomplete=challenge?'one-time-code':'off'
  input.maxLength=challenge?6:4096
  if(challenge)input.pattern='[0-9]{6}'
  else input.removeAttribute('pattern')
  attempt++
  verified=''
  $('recovery').reset()
  $('recipient').textContent=resetEmail
  $('recovery').classList.remove('confirmed')
  $('resetCode').hidden=$('codeLabel').hidden=false
  $('resend').hidden=!resetEmail
  $('recovery').hidden=!open
  $('login').hidden=open
  $('newFields').hidden=true
  $('newPass').disabled=$('again').disabled=true
  $('resetCode').disabled=$('verify').disabled=false
  $('pass').value=''
  labels()
  if(open){
    challenge?text('codeLabel','کد شش‌رقمی','Six-digit code'):text('codeLabel','کد یا لینک کامل داخل ایمیل','Code or full link from the email')
    $('resetCode').focus()
  }
}
$('cancelReset').onclick=()=>{if(auth.currentUser)return location.reload();recovery(false);message('','')}
$('reset').onclick=()=>requestCode()
$('resend').onclick=()=>{if(resetEmail){$('mail').value=resetEmail;requestCode()}}
async function requestCode(){
  if(!$('mail').reportValidity())return
  $('resend').disabled=$('join').disabled=$('enter').disabled=$('submit').disabled=$('reset').disabled=true
  resetEmail=$('mail').value.trim()
  const run=++attempt
  try{
    const sent=pinService?await exchange('send',resetEmail):await A.sendPasswordResetEmail(auth,resetEmail)
    if(run!==attempt||user)return
    challenge=pinService?sent:''
    recovery(true)
    message('فقط از آخرین ایمیل استفاده کن.','Use the most recent email.')
  }catch(e){if(run===attempt)e.pin?pinError(e.pin):error(e)}
  finally{$('resend').disabled=$('join').disabled=$('enter').disabled=$('submit').disabled=$('reset').disabled=false;if(challenge&&run+1===attempt)countdown()}
}
$('recovery').onsubmit=async e=>{
  e.preventDefault()
  const run=++attempt
  $('verify').disabled=true
  try{
    if(!verified){
      const raw=$('resetCode').value.trim()
      const code=challenge?await exchange('verify',resetEmail,challenge,digits(raw)):emailCode(raw)
      if(!code)throw Error('Missing code')
      const address=await A.verifyPasswordResetCode(auth,code)
      if(run!==attempt)return
      if(resetEmail&&address.toLowerCase()!==resetEmail.toLowerCase())throw Error('Wrong account')
      resetEmail=address
      $('recipient').textContent=address
      $('mail').value=address
      verified=code
      $('resend').hidden=$('resetCode').hidden=$('codeLabel').hidden=true
      $('recovery').classList.add('confirmed')
      labels()
      $('resetCode').value=''
      $('resetCode').disabled=true
      $('newFields').hidden=false
      $('newPass').disabled=$('again').disabled=false
      text('verify','ذخیرهٔ رمز جدید','Save password')
      message('','')
      $('newPass').focus()
    }else{
      if($('newPass').value!==$('again').value)return message('رمزها یکی نیستند.','Passwords do not match.')
      const password=$('newPass').value
      if(auth.currentUser){
        if(auth.currentUser.email?.toLowerCase()!==resetEmail.toLowerCase()){
          message('این لینک متعلق به حساب بازشده نیست. در مرورگر دیگری بازش کن.','This link belongs to a different account. Open it in another browser.');return
        }
        await A.signOut(auth)
      }
      await A.confirmPasswordReset(auth,verified,password)
      if(run!==attempt)return
      recovery(false)
      try{await A.signInWithEmailAndPassword(auth,resetEmail,password);return}catch{}
      message('رمز عوض شد. با رمز جدید وارد شو.','Password changed. Sign in with your new password.')
    }
  }catch(e){
    if(run!==attempt)return
    if(e.pin)return pinError(e.pin)
    if(/weak-password|network-request-failed|too-many-requests/.test(e.code||''))error(e)
    else {recovery(true);message('لینک یا کد معتبر نیست یا منقضی شده. دوباره درخواست بده.','Invalid or expired reset link. Request a new one.')}
  }finally{if(run===attempt)$('verify').disabled=false}
}
function status(){
  if(launchFailed)return
  if(!user)return
  if(loading){message("در حال باز کردن درس‌ها…","Loading lessons…");return}
  if(!ready){message('برای ورود اولیه، اتصال به سرور لازمه.','Connect to the server for first sign-in.');return}
  const pending=dirty().length
  if(failed)message('فضای دستگاه کافی نیست. قبل از بستن برنامه فضا آزاد کن.','Storage full. Free up space before closing.')
  else if(!online)message('اتصال به سرور برقرار نیست. تغییرات روی دستگاه می‌مونن.','Server unavailable. Changes remain on this device.')
  else if(busy||pending)message('در انتظار همگام‌سازی…','Sync pending…')
  else message('همگام شد ✓','Synced ✓')
  $('notice').hidden=!frame||!main.hidden||!(failed||(!online&&pending))
  text('notice',failed?'خطای ذخیره‌سازی':'آفلاین · تغییرات روی دستگاه',failed?'Storage error':'Offline · Saved locally')
}
$('notice').onclick=()=>openProfile()
function schedule(delay=4000){
  if(timer)return
  timer=setTimeout(()=>{timer=null;flush()},delay)
}
async function flush(){
  if(!online||busy||!ready||!navigator.onLine)return
  busy=true
  status()
  try{
    for(const k of dirty()){
      const {value,base}=read(k)
      const ref=F.doc(collection,k)
      const committed=await F.runTransaction(db,async tx=>{
        const snap=await tx.get(ref)
        const remote=snap.data()?.value??null
        const result=merge(k,base,value,remote)
        if(result!==remote)tx.set(ref,{value:result})
        return result
      })
      const current=read(k)
      apply(k,merge(k,value,current.value,committed),committed)
    }
  }catch(e){online=false;setTimeout(listen,30000)}
  finally{busy=false;status();if(online&&dirty().length){clearTimeout(timer);timer=null;schedule(250)}}
}
function apply(k,value,base){
  const update=frame&&read(k).value!==value
  write(k,value,base)
  if(k==='welcomeV1'&&value)dispatchEvent(new CustomEvent('mira-welcome',{detail:JSON.parse(value)}))
  if(update&&k==='miraFocus6'){frame.contentWindow.M6?.sync();return}
  if(update){
    try{
      if(frame.contentWindow.receiveProgress?.(k,value)){visible.set(k,value);return}
    }catch{}
  }
}
function openProfile(){
  showPage()
  main.hidden=false
  if(frame)frame.hidden=true
  $('profile').hidden=false
  $('emailView').textContent=user.email
  const p=JSON.parse(read('profile').value||'{}')
  $('nickname').value=p.name||registered?.name||''
  const picker=$('faces83'),sel=$('avatar')
  const labels='Богатырь|Жар-птица|Медведь|Космонавт|Снегурочка|Сова|Гусар|Царевна|Поэт|Матрёшка|Волк|Леший|Музыкант|Кибербогатырь|Балерина|Мороз|Искатель|Шахматист|Царевич|Студент'.split('|')
  picker.replaceChildren();sel.replaceChildren()
  function pick(i){sel.value='p'+i;Array.from(picker.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
  labels.forEach((v,i)=>{
   sel.add(new Option(v,'p'+i))
   const b=document.createElement('button');b.type='button';b.title=v;b.setAttribute('aria-label',v)
   b.style.backgroundPosition=([155,413,672,929,1189][i%5]-62)*100/1220+'% '+([100,279,459,637][Math.floor(i/5)]-62)*100/632+'%'
   b.onclick=()=>pick(i);picker.append(b)
  })
  pick(/^p(?:[0-9]|1[0-9])$/.test(p.avatar)?+p.avatar.slice(1):p.avatar?Math.max(0,['🦊','🐻','🐳','🐧','🦉','🐼','🐈','🐯'].indexOf(p.avatar)):2)

  $('back').hidden=!frame
  $('edit').hidden=!ready
  labels();status()
}
window.openAccount=openProfile
$('back').onclick=()=>{main.hidden=true;frame.hidden=false;status()}
$('sync').onclick=()=>{if(!online)listen();else flush()}
$('logout').onclick=async()=>{
  if(busy||dirty().length||failed){message('قبل از خروج باید تغییرات همگام بشن.','Sync your changes before signing out.');return}
  unsub?.()
  if(frame)frame.remove()
  clearTimeout(timer)
  const key=prefix()
  user=null
  await A.signOut(auth)
  for(const k of Object.keys(store))if(k.startsWith(key))store.removeItem(k)
  location.reload()
}
$('edit').onsubmit=async e=>{
  e.preventDefault()
  const name=$('nickname').value.trim()
  if(!name)return $('nickname').focus()
  $('save').disabled=true
  try{
    await F.setDoc(member,{name,seen:F.serverTimestamp(),...(!registered?{joined:F.serverTimestamp()}:{})},{merge:true})
    registered={name}
  }catch{message('ثبت نام نمایشی انجام نشد. اتصال رو بررسی کن و دوباره بزن.','Could not save your name. Reconnect and retry.');return}
  finally{$('save').disabled=false}
  save('profile',JSON.stringify({name,avatar:$('avatar').value}))
  flush()
  if(frame){$('back').click();frame.contentWindow?.draw?.()}
  else launch()
}
function start(){
  if(ready||!user)return
  ready=true
  store.setItem(prefix()+'initialized','1')
  if(!read('profile').value)openProfile()
  else launch()
}
function listen(){
  if(!user||auth.currentUser?.uid!==user.uid)return
  unsub?.()
  unsub=F.onSnapshot(collection,{includeMetadataChanges:true},snap=>{
    if(snap.metadata.fromCache){online=false;status();return}
    online=true
    for(const d of snap.docs){
      if(!keys.has(d.id)||d.metadata.hasPendingWrites)continue
      const remote=d.data().value,r=read(d.id)
      if(remote===r.base)continue
      apply(d.id,merge(d.id,r.base,r.value,remote),remote)
    }
    start();status()
    if(dirty().length)schedule(500)
  },()=>{online=false;status()})
}
const previous={v:'3.0.0',d:'2026-12-20',tabs:[],items:[
 ['50',['Your conversation puzzle is in Me.','۵۰ داستان تازه، ۲۴ مدال و اولین تمرین موسیقی منتظرته.']],
 ['Я',['Install Mira and read your library offline.','برنامه را نصب کن و کتابخانه را آفلاین بخوان.']],
 ['Ш',['Automatic league entry with an alias.','ورود خودکار به لیگ با نام مستعار.']]
]}
const prior={v:'3.1.0',d:'2026-12-20',tabs:[],items:[
 ['🌨️',['Moscow at dusk and in snow','غروب بارانی و شب برفی مسکو','Moscou sous la pluie et la neige','موسكو تحت المطر والثلج','Mưa và tuyết ở Moskva','莫斯科的雨雪','Chuva e neve em Moscou','Lluvia y nieve en Moscú','Moskova’da yağmur ve kar']],
 ['💬',['Tap Mira for a hint','راهنمای میرا با یک لمس','Touchez Mira pour un indice','المس ميرا للتلميح','Chạm Mira để xem gợi ý','点击米拉查看提示','Toque na Mira para uma dica','Toca a Mira para una pista','İpucu için Mira’ya dokun']],
 ['🗺️',['A continuous lesson route','جادهٔ پیوسته در نقشهٔ یادگیری','Parcours continu','مسار دروس متصل','Lộ trình liền mạch','连贯的学习路线','Rota contínua','Recorrido continuo','Kesintisiz ders yolu']]
]}
const update={v:'9.6.3',d:'2027-01-02',tabs:[],items:[['✦',['Leitner · new dashboard and precise spelling feedback','لایتنر · جعبهٔ جدید و تشخیص دقیق حروف جاافتاده و اضافه']]]}
const release962={v:'9.6.2',d:'2027-01-02',tabs:[],items:[['✦',['Leitner · near answers, retries and session progress','لایتنر · تشخیص پاسخ نزدیک، فرصت اصلاح و آمار مرور']]]}
const release961={v:'9.6.1',d:'2027-01-02',tabs:[],items:[['✦',['Compact examples, optional verb conjugation and 112 new pictures','مثال‌های جمع‌وجور، صرف اختیاری فعل و ۱۱۲ تصویر جدید']]]}
const release960={v:'9.6.0',d:'2027-01-02',tabs:[],items:[['✦',['Leitner · bilingual examples, word forms and recall practice','لایتنر · مثال‌های روسی با ترجمه، شکل‌های واژه و تمرین یادآوری']]]}
const release952={v:'9.5.2',d:'2027-01-02',tabs:[],items:[['✦',['Word origins and hints after the first mistake','ریشه و هم‌خانوادهٔ واژه‌ها با اولین اشتباه در لایتنر','Indices sur les mots dès la première erreur','شرح الكلمات عند أول خطأ','Gợi ý từ sau lỗi đầu tiên','首次答错时显示词汇提示','Dicas após o primeiro erro','Pistas tras el primer error','İlk hatada kelime ipuçları']]]}
const release951={v:'9.5.1',d:'2027-01-02',tabs:[],items:[['♫',['Automatic Russian pronunciation and clearer flashcard feedback','تلفظ خودکار روسی و بازخورد رنگی و صوتی لایتنر','Prononciation russe automatique et retour visuel','نطق روسي تلقائي وتقييم أوضح','Tự động phát âm và phản hồi rõ hơn','俄语自动发音和清晰的答题反馈','Pronúncia automática e feedback visual','Pronunciación automática y respuestas más claras','Otomatik telaffuz ve görsel geri bildirim']]]}
const release950={v:'9.5.0',d:'2027-01-01',tabs:[],items:[['✦',['Visual Leitner, recall and dictation','لایتنر تصویری، یادآوری و دیکته','Cartes visuelles et dictée','بطاقات مصوّرة وإملاء','Thẻ hình và chính tả','图卡和听写','Cartões visuais e ditado','Tarjetas visuales y dictado','Görsel kartlar ve dikte']]]}
const release944={v:'9.4.4',d:'2027-01-01',tabs:[],items:[['✓',['Fixed opening lessons after sync','رفع مشکل ورود به درس‌ها پس از همگام‌سازی','Ouverture des leçons corrigée','إصلاح فتح الدروس','Sửa lỗi mở bài học','修复课程加载','Abertura das lições corrigida','Se corrigió la apertura de lecciones','Ders açılışı düzeltildi']]]}
const release943={v:'9.4.3',d:'2027-01-01',tabs:[],items:[['✨',['A compact home, a walking Mira and smoother maps','صفحهٔ اصلی جمع‌وجورتر، میرا با حرکت‌های تازه و نقشهٔ روان‌تر','Accueil compact, Mira animée et cartes fluides','واجهة أبسط وحركة ميرا وخرائط أكثر سلاسة','Trang chủ gọn hơn, Mira biết đi và bản đồ mượt hơn','简洁首页、会走路的米拉和更流畅的地图','Início compacto, Mira caminhando e mapas mais fluidos','Inicio compacto, Mira caminando y mapas más fluidos','Sade ana sayfa, yürüyen Mira ve akıcı haritalar']]]}
const release941={v:'9.4.1',d:'2027-01-01',tabs:[],items:[['🔥',['Richer landscapes, campfires and traffic through the ages','نقشه‌های خوش‌رنگ‌تر، دورهمی کنار آتش و رفت‌وآمد متناسب با هر دوره','Paysages plus vifs, feux de camp et circulation au fil des siècles','ألوان أغنى ونيران المخيم وحركة الشوارع عبر العصور','Màu sắc sống động, lửa trại và giao thông qua các thời kỳ','更鲜明的景色、篝火和不同时代的交通','Cores vivas, fogueiras e trânsito de cada época','Paisajes vivos, fogatas y tráfico de cada época','Canlı renkler, kamp ateşleri ve döneme özgü ulaşım']]]}
const release940={v:'9.4.0',d:'2027-01-01',tabs:[],items:[['🗺️',['A continuous historical route for each season','نقشهٔ پیوستهٔ هر فصل با بناهای تاریخی روسیه و آب‌وهوای ویژه','Une carte historique par saison','خريطة تاريخية لكل فصل','Bản đồ lịch sử từng chương','每章一张历史地图','Mapa histórico por capítulo','Mapa histórico por capítulo','Her bölüm için tarihî harita']]]}
const release930={v:'9.3.0',d:'2027-01-01',tabs:[],items:[['🎙️',['Guided speaking, spelling repair, 12 hearts and smarter reviews','مکالمهٔ چهارمرحله‌ای، اصلاح املا، ۱۲ جان و مرور زمان‌بندی‌شده','Oral guidé, orthographe, 12 vies et révisions','محادثة موجهة وإملاء و١٢ قلبًا ومراجعات','Luyện nói, chính tả, 12 tim và ôn tập','口语、拼写、12颗心和复习','Conversação, ortografia, 12 vidas e revisões','Conversación, ortografía, 12 vidas y repasos','Konuşma, yazım, 12 can ve tekrar']]]}
const release920={v:'9.2.0',d:'2026-12-31',tabs:[],items:[
 ['♫',['Story player with original audio and shadowing','پخش صدای اصلی داستان‌ها و تمرین هم‌خوانی','Audio et répétition des histoires','استماع وترديد القصص','Nghe và nhắc lại','故事原声与跟读','Áudio e repetição','Audio y repetición','Öykü sesleri ve tekrar']],
 ['А',['Russian word stress and everyday examples','تکیهٔ واژه‌ها و مثال‌های روزمرهٔ روسی','Accent tonique et exemples','النبر والأمثلة اليومية','Trọng âm và ví dụ','俄语重音与例句','Tônica e exemplos','Acentuación y ejemplos','Vurgu ve örnekler']]
]}
const release910={v:'9.1.0',d:'2026-12-31',tabs:[],items:[
 ['А',['Hold answers for word help','لمس طولانی گزینه‌ها برای راهنمای واژه','Appui long sur les réponses','اضغط مطولاً على الإجابات','Nhấn giữ đáp án','长按答案查词','Mantenha a resposta pressionada','Mantén pulsada la respuesta','Yanıtı basılı tut']],
 ['▦',['Grammar for each question','راهنمای گرامر متناسب با سؤال','Grammaire par question','قواعد لكل سؤال','Ngữ pháp theo câu hỏi','随题语法','Gramática por pergunta','Gramática por pregunta','Soruya özel dil bilgisi']],
 ['▤',['50 story recaps with audio','خلاصهٔ صوتی و ترجمهٔ ۵۰ داستان','50 récits avec audio','٥٠ قصة مع الصوت','50 truyện có âm thanh','50 篇有声故事','50 histórias com áudio','50 historias con audio','Sesli 50 öykü']],
 ['✦',['Five new Moscow views','پنج نمای تازه از مسکو','Cinq vues de Moscou','خمسة مشاهد لموسكو','Năm cảnh Moskva','五幅莫斯科新景','Cinco vistas de Moscou','Cinco vistas de Moscú','Beş Moskova manzarası']]
]}
const release900={v:'9.0.0',d:'2026-12-31',tabs:[],items:[
 ["✦",["Word check, Russian word details and role play","واژه‌سنج، تحلیل واژه و مکالمهٔ نقش‌محور","Test lexical, mots et jeux de rôle","اختبار المفردات وتحليل الكلمات والحوار","Kiểm tra từ vựng và hội thoại","词汇测试与情景对话","Vocabulário e diálogos","Vocabulario y diálogos","Kelime testi ve diyaloglar","Словарный тест, разбор слов и диалоги"]]
]}
const release650={v:'6.5.0',d:'2026-12-27',tabs:[],items:[
 ['✦',['Glass library, dedicated Leitner and illustrated grammar lessons.','جزوه‌های شیشه‌ای، لایتنر مجزا و گرامر تعاملی']],
 ['▶',['Moscow loads only when you choose Play.','بازی مسکو فقط با دکمهٔ ورود اجرا می‌شود.']]
]}
const release640={v:'6.4.0',d:'2026-12-27',tabs:[],items:[
 ['✦',['Explore the new dock and Library','منوی تازه و جست‌وجوی چندزبانهٔ جزوه‌ها','Nouvelle barre et bibliothèque','التنقل والمكتبة','Thanh điều hướng và thư viện','导航和资料库','Navegação e biblioteca','Navegación y biblioteca','Yeni menü ve kitaplık']],
 ['✎',['Stroke-by-stroke writing, stories and speech on the map','تمرین دقیق دست‌خط، داستان و گفتار روی نقشه','Écriture, histoires et oral','الكتابة والقصص والمحادثة','Viết, truyện và nói','书写、故事和口语','Escrita, histórias e fala','Escritura, relatos y conversación','Yazı, hikâyeler ve konuşma']]
]}
const release630={v:'6.3.0',d:'2026-12-27',tabs:[],items:[
 ['✦',['Two A0 chapters with handwriting','دو فصل سطح صفر با دست‌نویسی','Deux chapitres A0','فصلان للمستوى A0','Hai chương A0','两个 A0 章节','Dois capítulos A0','Dos capítulos A0','İki A0 bölümü']],
 ['◎',['Stories, speaking and text alternatives','داستان، گفتار و تمرین متنی جایگزین','Histoires et oral','قصص ومحادثة','Truyện và hội thoại','故事与口语','Histórias e fala','Cuentos y habla','Öyküler ve konuşma']]
]}
const release620={v:'6.2.0',d:'2026-12-27',tabs:[],items:[
 ['✦',['Grammar and motion verbs in Library','گرامر و افعال حرکتی در کتابخانه','Grammaire et verbes de mouvement','القواعد وأفعال الحركة','Ngữ pháp và động từ chuyển động','语法与运动动词','Gramática e verbos de movimento','Gramática y verbos de movimiento','Dil bilgisi ve hareket fiilleri']],
 ['◎',['My progress and 12 missions','پیشرفت من و ۱۲ مأموریت','Mes progrès et 12 missions','تقدمي و١٢ مهمة','Tiến độ và 12 nhiệm vụ','进度与12个任务','Progresso e 12 missões','Progreso y 12 misiones','İlerleme ve 12 görev']]
]}
const release610={v:'6.1.0',d:'2026-12-27',tabs:[],items:[
 ['А',['Alphabet • seven short lessons with tracing and practice','الفبا در هفت درس همراه با نوشتن و تمرین','Alphabet en sept leçons','الحروف في سبعة دروس','Bảy bài chữ cái','七节字母课','Alfabeto em sete lições','Alfabeto en siete lecciones','Yedi alfabe dersi']],
 ['✓',['Mastered removes a card. Other answers repeat once.','مسلطم کارت را حذف می‌کند. جواب‌های دیگر یک بار تکرار می‌شوند.','Maîtrisé retire la carte.','الإتقان يحذف البطاقة.','Đã thuộc sẽ xóa thẻ.','掌握后移除卡片。','Dominar remove o cartão.','Dominar elimina la tarjeta.','Öğrenilen kart kaldırılır.']]
]}
const release600={v:'6.0.0',d:'2026-12-27',tabs:[],items:[
 ['✦',['Russian, Library, Explore, Chat and Me','زبان روسی، کتابخانه، امکانات، گفت‌وگو و من','Russe, Bibliothèque, Explorer, Discussion et Moi','الروسية والمكتبة والاستكشاف والدردشة وحسابي','Tiếng Nga, Thư viện, Khám phá, Trò chuyện và Tôi','俄语、资料库、探索、聊天和我','Russo, Biblioteca, Explorar, Conversa e Eu','Ruso, Biblioteca, Explorar, Chat y Yo','Rusça, Kitaplık, Keşfet, Sohbet ve Ben']],
 ['◎',['Choose your focus and Russian interface in Me. Tap the language shortcut for 10 seconds of help.','از «من» رشته و رابط روسی رو انتخاب کن. دکمهٔ زبان ۱۰ ثانیه ترجمه رو نشون می‌ده.','Moi · Interface russe et traduction pendant 10 s','حسابي · واجهة روسية مع ترجمة لعشر ثوانٍ','Tôi · Giao diện tiếng Nga, dịch 10 giây','我 · 俄语界面与10秒翻译','Eu · Interface em russo e tradução por 10 s','Yo · Interfaz rusa y traducción durante 10 s','Ben · Rusça arayüz ve 10 saniye çeviri']]
]}
const release360={v:'3.6.0',d:'2026-12-21',tabs:[],items:[
 ['✦',['Messages · Open AI to download the optional local model for free-form Russian replies.','در پیام‌ها، از دکمهٔ هوش میرا مدل اختیاری را برای پاسخ آزاد روسی دانلود کن.']],
 ['✓',['Spelling and grammar suggestions. Chat is optional and separate from review.','پیشنهادهای املا و دستور زبان. چت از تکالیف مرور جدا شده است.']],
 ['☁',['Admin statistics include visits, time, screen category, lesson and game starts with account ID, excluding message content.','بازدید، زمان حضور، گروه اندازهٔ نمایشگر و تعداد شروع درس و بازی با شناسهٔ حساب برای گزارش مدیریت ثبت می‌شود. متن پیام‌ها جزو این آمار نیست.']]
]}
const release350={v:'3.5.0',d:'2026-12-21',tabs:[],items:[
 ['💬',['Messages · Five Russian practice partners with individual chats','پیام‌ها · پنج پارتنر تمرینی با گفت‌وگوهای جداگانه']],
 ['✨',['3D studio · Softer lighting, expressions and colour transitions','استودیوی سه‌بعدی · نورپردازی تازه و تغییر نرم‌تر چهره و رنگ‌ها']]
]}
const release340={v:'3.4.0',d:'2026-12-20',tabs:[],items:[
 ['✨',['3D studio in Body parts','استودیوی سه‌بعدی در جزوه‌ها، بخش اعضای بدن','Corps en 3D','أجزاء الجسم ثلاثية الأبعاد','Cơ thể 3D','人体三维模型','Corpo em 3D','Cuerpo en 3D','3B vücut']],
 ['🎨',['Explore emotions, outfits and colours','چهره، پوشاک و رنگ‌ها را تغییر بده و صفت‌های روسی را یاد بگیر.','Émotions et vêtements','المشاعر والملابس','Cảm xúc và trang phục','情绪和服装','Emoções e roupas','Emociones y ropa','Duygular ve giysiler']]
]}
const release330={v:'3.3.0',d:'2026-12-20',tabs:[],items:[
 ['✨',['Meet Mira. Tap for a hint.','میرا با چهرهٔ تازه، برای راهنمایی لمسش کن','Touchez Mira pour un indice','المس ميرا للتلميح','Chạm Mira để xem gợi ý','点击米拉查看提示','Toque na Mira para uma dica','Toca a Mira para una pista','İpucu için Mira’ya dokun']],
 ['💬',['New reactions in quizzes and partner chat','واکنش‌های تازه در تمرین و چت پارتنر','Réactions dans les exercices et le chat','تفاعل في الاختبارات والدردشة','Phản hồi trong bài tập và trò chuyện','练习与聊天反馈','Reações nos testes e no chat','Reacciones en pruebas y chat','Test ve sohbet tepkileri']]
]}
const release321={v:'3.2.1',d:'2026-12-20',tabs:[],items:[
 ['⛶',['Full screen from Home','تمام‌صفحه از گوشهٔ صفحهٔ خانه','Plein écran depuis l’accueil','ملء الشاشة من الرئيسية','Toàn màn hình từ trang chủ','从首页进入全屏','Tela cheia no início','Pantalla completa desde Inicio','Ana sayfada tam ekran']],
 ['🏙️',['Moscow in the bottom menu','مسکو در نوار پایین','Moscou dans le menu','موسكو في القائمة','Moskva trên thanh dưới','底部菜单中的莫斯科','Moscou no menu','Moscú en el menú','Menüde Moskova']],
 ['⚙️',['Settings under Me','تنظیمات در بخش «من»','Réglages dans Moi','الإعدادات في حسابي','Cài đặt trong Tôi','我的设置','Configurações em Eu','Ajustes en Yo','Ayarlar Ben bölümünde']]
]}
const release320={v:'3.2.0',d:'2026-12-20',tabs:[],items:[
 ['✨',['Mira • New home and lessons','خانه و درس‌های تازهٔ میرا','Nouveaux cours','دروس جديدة','Bài học mới','全新课程','Novas aulas','Nuevas clases','Yeni dersler']],
 ['☁️',['Shared progress across devices','ترکیب پیشرفت گوشی و لپ‌تاپ','Progrès synchronisés','مزامنة التقدم','Đồng bộ tiến độ','同步进度','Sincronização','Progreso sincronizado','Eşitlenen ilerleme']],
 ['🛍️',['Mall in the bottom menu','فروشگاه در منوی پایین','Boutique dans le menu','المتجر في القائمة','Cửa hàng','底部商店','Loja no menu','Tienda en el menú','Mağaza menüde']]
]}
// Only the common lesson shell is cached. User data is bound after restoration.
async function template(){
  const url=new URL('./__mira_template_963',location.href)
  let cache
  try{
    cache=await caches.open('rusyaz-9.6.3-r1')
    const hit=await cache.match(url)
    if(hit)return hit.text()
  }catch{}
  const response=await fetch('./lessons.txt')
  if(!response.ok)throw Error('lessons')
  const raw=await response.text()
  if(!raw.includes('const APP_CHANGELOG=['))throw Error('template')
  const html=integrate(scene(raw)).replaceAll('localStorage.', 'parent.lessonStore.')
  if(cache)cache.put(url,new Response(html)).catch(()=>{})
  return html
}
function bindCourse(page){
  // Keep the learning UI usable if a translation cannot be applied.
  try{
    courseView?.stop()
    courseView=mount(page,locale,dict)
  }catch(err){console.error('Mira course localization failed',err)}
}
async function launch(){
  if(frame||loading||!user)return
  launchFailed=false;loading=true;$('retry').hidden=true
  $('save').disabled=true
  $('logout').disabled=true
  status()
  try{
    const placement=await welcome({read,save,flush,fa,locale})
    const saved=JSON.parse(read('madiSetV1').value||'{}').lang
    if(valid(saved)&&saved!==locale)await selectLocale(saved)
    document.body.classList.add('starting')
    let html=await template()
    const label=fa?'حساب کاربری':'Account'
    const button='<button type="button" class="bs-row" onclick="parent.openAccount()">'+label+' · 9.6.3</button>'
    html=html
      .replace('const APP_CHANGELOG=[','const APP_CHANGELOG=['+JSON.stringify(update)+','+JSON.stringify(release962)+','+JSON.stringify(release961)+','+JSON.stringify(release960)+','+JSON.stringify(release952)+','+JSON.stringify(release951)+','+JSON.stringify(release950)+','+JSON.stringify(release944)+','+JSON.stringify(release943)+','+JSON.stringify(release941)+','+JSON.stringify(release940)+','+JSON.stringify(release930)+','+JSON.stringify(release920)+','+JSON.stringify(release910)+','+JSON.stringify(release900)+','+JSON.stringify(release650)+','+JSON.stringify(release640)+','+JSON.stringify(release630)+','+JSON.stringify(release620)+','+JSON.stringify(release610)+','+JSON.stringify(release600)+','+JSON.stringify(release360)+','+JSON.stringify(release350)+','+JSON.stringify(release340)+','+JSON.stringify(release330)+','+JSON.stringify(release321)+','+JSON.stringify(release320)+','+JSON.stringify(prior)+','+JSON.stringify(previous)+',')
      .replace('name="app-version" content="2.76.0"','name="app-version" content="9.6.3"')
      .replace('<section class="bs-hero">',button+'<section class="bs-hero">')
      .replace('<section class="bs-card"><h3>🌐',button+'<section class="bs-card"><h3>🌐')
    frame=document.createElement('iframe')
    frame.title='RUSYAZ'
    frame.allow='fullscreen; microphone; autoplay'
    document.body.append(frame)
    const page=frame.contentDocument
    page.open()
    page.write(html)
    page.close()
    // Stylesheets may still be blocking the parser before <body>.
    if(page.readyState==='loading'){
      await new Promise(resolve=>page.addEventListener('DOMContentLoaded',resolve,{once:true}))
    }
    if(!page.body||frame?.contentDocument!==page)throw Error('Course document unavailable')
    bindCourse(page)
    if(placement){
      const w=frame.contentWindow
      let count=0
      const wait=setInterval(()=>{
        if(page.getElementById('splash')&&count++<85)return
        clearInterval(wait)
        if(w.plEnsure&&w.plStart3&&!w.HMG?.().placed){w.plEnsure();w.plStart3(true)}
      },110)
    }
    main.hidden=true
    showPage()
    loading=false
    status()
   }catch(err){
    console.error('Mira course launch failed',err)
    frame?.remove();frame=undefined
    launchFailed=true;main.hidden=false;showPage();loading=false;message('درس‌ها باز نشدن. روی «تلاش دوباره» بزن.','Could not open lessons. Tap Retry.');$('retry').hidden=false}
  finally{$('save').disabled=false;$('logout').disabled=false}
}
async function boot(){
  if(!config)throw Error()
  const root='./sdk/firebase-'
  const [app,a,f]=await Promise.all(['app','auth','firestore'].map(k=>import(root+k+'.js')))
  A=a;F=f
  const project=app.initializeApp(config)
  auth=A.getAuth(project);db=F.getFirestore(project)
  A.onAuthStateChanged(auth,async u=>{
    if(fromMail){
      const link=fromMail;fromMail=''
      showPage();recovery(true)
      $('resetCode').value=link
      $('recovery').requestSubmit()
      return
    }
    if(!u&&verified)return
    if(user&&user.uid!==u?.uid)return location.reload()
    if(!u){showPage();$('profile').hidden=true;$('login').hidden=false;$('msg').textContent='';return}
    if(user)return
    registered=false
    if(!$('recovery').hidden)recovery(false)
    store=sessionStorage.getItem('rus3.session')==='session'?sessionStorage:localStorage
    member=F.doc(db,'members',u.uid)
    const known=store.getItem('mira.member.'+u.uid+'.initialized')
    try{
      const cached=known&&JSON.parse(store.getItem('mira.member.'+u.uid+'.profile')||'{}').value
      registered=cached?JSON.parse(cached):(await F.getDocFromServer(member)).data()
      if(registered)F.setDoc(member,{seen:F.serverTimestamp()},{merge:true}).catch(()=>{})
    }catch{showPage();$('retry').hidden=false;message('تأیید حساب انجام نشد. دوباره تلاش کن.','Could not verify account. Retry.');return}
    if(auth.currentUser?.uid!==u.uid)return
    user=u
    $('login').hidden=true
    collection=F.collection(db,'members',u.uid,'learning')
    activity({user,auth,A,F,db,store})
    if(store.getItem(prefix()+'initialized')&&read('profile').value){
      // A second device might already have finished the welcome flow.
      if(navigator.onLine&&JSON.parse(read('welcomeV1').value||'{}').stage!==13)setTimeout(start,4500)
      else start()
    }
    else setTimeout(()=>{if(user&&!ready)openProfile()},4500)
    listen()
  })
}
addEventListener('offline',()=>{online=false;status()})
addEventListener('online',listen)
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
boot().catch(()=>{showPage();message('سرویس حساب در دسترس نیست. اتصال رو بررسی کن.','Account service unavailable. Check your connection.');$('retry').hidden=false})

window.guardRefresh=w=>w.addEventListener('keydown',e=>{
  if(e.key==='F5'||((e.ctrlKey||e.metaKey)&&e.code==='KeyR'))e.preventDefault()
},true)
guardRefresh(window)

let arena
window.openField=async(root,t,mode)=>{
 if(!user||auth.currentUser?.uid!==user.uid)return
 const uid=user.uid
 try{
  const {field}=await import('./ui/field.js')
  if(!root.isConnected||user?.uid!==uid)return
  arena??=field(F,db,uid,window.lessonStore,()=>auth.currentUser?.uid===uid)
  await arena.load(root,t,mode)
 }catch{root.textContent=t('اتصال رو بررسی کن.','Check your connection.','Проверьте соединение.')}
}
window.publishSteps=async pairs=>{
 if(!user||auth.currentUser?.uid!==user.uid)return
 const uid=user.uid
 try{
  const {field}=await import('./ui/field.js')
  if(uid!==auth.currentUser?.uid)return
  arena??=field(F,db,uid,window.lessonStore,()=>auth.currentUser?.uid===uid)
  await arena.publish(pairs)
 }catch{}
}
