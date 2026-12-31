// Pick a likely reading only when there is a useful local cue.
export function readings90(raw,before,after){
 let rows=(raw||'').split('|').filter(Boolean).map(s=>s.split(' '))
 const cases={из:'gent',от:'gent',до:'gent',без:'gent',для:'gent',у:'gent',около:'gent',после:'gent',к:'datv',ко:'datv',по:'datv',о:'loct',об:'loct',при:'loct',над:'ablt',перед:'ablt',между:'ablt',через:'accs',про:'accs'}
 const prep=before.at(-1),loc=['в','во','на'].includes(prep)
 const hint=cases[prep]||(loc?(/^(иду|идём|еду|едем|пошёл|поехал|пойду|летим|хожу|езжу|пойдем)$/.test(before.at(-2))?'accs':'loct'):null)
 const person={я:'1per',мы:'1per',ты:'2per',вы:'2per',он:'3per',она:'3per',они:'3per'}[prep]
 const prefer=fn=>{const hits=rows.filter(fn);if(hits.length)rows=hits}
 if(person)prefer(r=>r[1]==='VERB'&&(!r[6]||r[6]==='-'||r[6]===person))
 if(hint)prefer(r=>r[2]===hint)
 if(loc)prefer(r=>['loct','loc2','accs'].includes(r[2]))
 if(prep==='с'||prep==='со')prefer(r=>['gent','ablt'].includes(r[2]))
 if(/^(мой|моя|моё|мои|этот|эта|это|эти)$/.test(prep))prefer(r=>r[1]==='NOUN'&&r[2]==='nomn')
 if(after&&rows.some(r=>r[1]==='PREP')&&rows[0][1]==='PREP')prefer(r=>r[1]==='PREP')
 return rows
}
export function counted90(answers,deck,root){
 const ids=new Set()
 for(const [w,ok] of Object.entries(answers||{}))if(ok>0)ids.add(root(w))
 for(const w of Object.keys(deck.retired||{}))ids.add(root(w))
 for(const w of Object.values(deck.w||{})){
  if(w.known84)ids.add(root(w.ru))
  else ids.delete(root(w.ru))
 }
 return [...ids].filter(w=>/^[а-яё]+(?:-[а-яё]+)*$/i.test(w)).length
}
export function lens90(html){
 return html.replace('<script id="app-changelog">',()=>'<link rel="stylesheet" href="ui/lens90.css"><script>('+install+')('+readings90+','+counted90+','+JSON.stringify(trials)+','+JSON.stringify(roles)+')</script><script id="app-changelog">')
 .replace('function plFinish3(){','function plFinish3(){setTimeout(()=>window.probe90(),300);')
 .replace('function plFinishTest(){','function plFinishTest(){setTimeout(()=>window.probe90(),300);')
 .replace('bad:g.bad||null};','bad:g.bad||null};window.evidence90(q,g,s);')
 .replace('sheet=qBody(v.item,v)+(v.fb?`<div class="fl-prz">','sheet=qBody(v.item,v)+window.mix90(v)+(v.fb?`<div class="fl-prz">')
}
const trials=[
'дом خانه house|хлеб نان bread|книга کتاب book|школа مدرسه school|вода آب water|врач پزشک doctor|окно پنجره window|город شهر city',
'билет بلیت ticket|вокзал ایستگاه railway_station|скидка تخفیف discount|ключ کلید key|погода آب‌وهوا weather|сосед همسایه neighbour|письмо نامه letter|кошелёк کیف‌پول wallet',
'достичь رسیدن‌به reach|сравнить مقایسه‌کردن compare|улучшить بهترکردن improve|проверить بررسی‌کردن check|заметить متوجه‌شدن notice|отменить لغوکردن cancel|избегать اجتناب‌کردن avoid|предлагать پیشنهاد‌دادن suggest',
'доказательство مدرک evidence|преимущество مزیت advantage|недостаток کاستی drawback|обязанность وظیفه duty|последствие پیامد consequence|разногласие اختلاف‌نظر disagreement|соглашение توافق agreement|исключение استثنا exception',
'неизбежный اجتناب‌ناپذیر inevitable|убедительный قانع‌کننده convincing|противоречивый متناقض contradictory|предвзятый جانبدارانه biased|уместный بجا appropriate|достоверный موثق reliable|неоднозначный چندپهلو ambiguous|посредственный متوسط mediocre',
'снисходительность اغماض leniency|проницательность تیزبینی insight|неприязнь بیزاری dislike|тщеславие خودپسندی vanity|предусмотрительность دوراندیشی foresight|щепетильность موشکافی scrupulousness|самообладание خویشتن‌داری composure|непреклонность سرسختی inflexibility'
]
export const roles=[
'Знакомство|Как вас зовут?|Меня зовут Анна.|меня зовут',
'В городе|Чем вам помочь?|Где ближайшее метро?|где метро',
'По телефону|Когда вам позвонить?|Позвоните мне завтра.|позвоните завтра',
'Встреча|Вы свободны в пятницу?|В пятницу я занят, но могу в субботу.|пятницу занят/занята/работаю/могу субботу|Во сколько и где встретимся?|Давайте в три часа у метро.|давайте/встретимся три метро',
'Касса|Сколько билетов и куда?|Два билета в Москву, пожалуйста.|два билета москву|Только туда?|Туда и обратно на пятницу.|туда обратно пятницу',
'Такси|Куда поедем?|На вокзал. Сколько стоит поездка?|вокзал сколько стоит|Восемьсот рублей. Как будете платить?|Можно оплатить картой? Мне нужен чек.|картой/карту чек',
'Маршрут|Как вы обычно добираетесь до работы?|Обычно я езжу на метро, а сегодня иду пешком.|обычно езжу метро сегодня иду пешком|Почему сегодня пешком?|Потому что станция закрыта на ремонт.|потому станция закрыта ремонт',
'Экскурсия|Что вас интересует в нашем городе?|Я интересуюсь историей города и архитектурой.|интересуюсь историей города архитектурой|А куда вы хотели бы сходить?|Я хотел бы сходить в музей, чтобы увидеть старые фотографии.|хотел/хотела бы музей чтобы фотографии',
'Поликлиника|Что вас беспокоит?|У меня болит горло уже три дня.|болит горло три дня|Когда вам удобно прийти?|Я хотел бы записаться на приём завтра утром.|хотел/хотела бы записаться приём завтра утром',
'Опоздание|Где вы? Мы вас ждём.|Извините, я опаздываю, потому что автобус сломался.|извините опаздываю потому автобус сломался|Что тогда предлагаете?|Давайте встретимся через полчаса у главного входа.|давайте встретимся через полчаса главного входа',
'Обсуждение|Вы за работу из дома?|Мне кажется, что дома удобнее, поскольку не нужно тратить время на дорогу.|кажется дома удобнее поскольку/потому время дорогу|А как быть с общением?|Хотя мы работаем дома, мы можем общаться по видеосвязи.|хотя работаем можем общаться видеосвязи',
'Переговоры|Почему вы не пришли на встречу?|Если бы я знал об этом раньше, я бы пришёл.|если бы знал/знала раньше пришёл/пришла|Как избежать этого в будущем?|Предлагаю заранее подтверждать время, чтобы избежать подобных ситуаций.|предлагаю заранее подтверждать время чтобы избежать ситуаций|А если время изменится?|В таком случае я сразу сообщу вам о переносе встречи.|таком случае сразу сообщу переносе встречи',
'Квартира|С кем вы живёте?|Я живу с другом в новой квартире.|живу другом новой квартире|А что вам не нравится?|На кухне мало места, поэтому мы купим маленький стол.|кухне мало места поэтому стол',
'Расписание|Вам удобно в среду?|В среду у меня лекция, давайте в пятницу.|среду лекция давайте пятницу|А в какое время?|После обеда, в половине третьего.|после обеда половине третьего',
'Возврат|Что случилось с курткой?|Я заметил пятно на рукаве, когда пришёл домой.|заметил/заметила пятно рукаве когда домой|Что вы хотите сделать?|Можно обменять куртку или вернуть деньги?|можно обменять или вернуть деньги',
'Пересадка|Как лучше добраться до центра?|Я советую поехать на метро, так как поезд отменили.|советую поехать метро поезд отменили|А где пересаживаться?|Выйдите на следующей станции и перейдите на другую линию.|выйдите следующей станции перейдите линию',
'Семинар|Почему вас не было на занятии?|Извините, я пропустил семинар из-за болезни.|извините пропустил/пропустила семинар болезни|Когда вам удобно встретиться?|Я могу прийти в четверг после трёх, если вам удобно.|могу прийти четверг после трёх если удобно',
'Читальный зал|Что нужно для открытия зала?|Нам нужно найти дежурных, чтобы зал работал вечером.|нужно найти дежурных чтобы зал работал вечером|Как вы их найдёте?|Я размещу объявление и попрошу соседей помочь.|размещу объявление попрошу соседей помочь',
'Отчёт|Почему работа ещё не готова?|Я писал отчёт два часа, но не успел его закончить.|писал/писала отчёт два часа успел/успела закончить|Когда ждать результат?|Как только получу данные, я пришлю готовый отчёт до пяти.|как только получу данные пришлю отчёт пяти',
'Собеседование|Чем вас привлекает эта работа?|Помимо зарплаты, для меня важна возможность учиться.|помимо зарплаты важна возможность учиться|Какой график вам подойдёт?|Я бы хотел начинать после занятий, если это возможно.|бы хотел/хотела начинать после занятий если возможно',
'Городской проект|Как вы проверите выводы комиссии?|Я сравню динамику продаж в двух похожих районах.|сравню динамику продаж двух похожих районах|Достаточно ли этого?|Нет, необходимо также учесть сезонные изменения спроса.|нет необходимо учесть сезонные изменения спроса|Что вы предложите?|Прежде чем делать выводы, предлагаю провести повторный опрос.|прежде чем выводы предлагаю провести повторный опрос'
]
function install(readings,counted,bank,roles){
 const translations=[["اسم من آناست.", "My name is Anna."], ["نزدیک‌ترین مترو کجاست؟", "Where is the nearest metro?"], ["فردا با من تماس بگیرید.", "Call me tomorrow."], ["جمعه سرم شلوغ است ولی شنبه می‌توانم.", "I'm busy on Friday but free on Saturday."], ["ساعت سه کنار مترو چطور است؟", "Let's meet at three by the metro."], ["لطفاً دو بلیت به مسکو بدهید.", "Two tickets to Moscow, please."], ["رفت و برگشت برای جمعه.", "A round trip for Friday."], ["به ایستگاه قطار. کرایه چقدر می‌شود؟", "To the station. How much is the fare?"], ["می‌توانم با کارت پرداخت کنم؟ رسید می‌خواهم.", "Can I pay by card? I need a receipt."], ["معمولاً با مترو می‌روم ولی امروز پیاده می‌روم.", "I usually take the metro, but today I'm walking."], ["چون ایستگاه برای تعمیرات بسته است.", "Because the station is closed for repairs."], ["به تاریخ شهر و معماری علاقه دارم.", "I'm interested in the city's history and architecture."], ["دوست دارم برای دیدن عکس‌های قدیمی به موزه بروم.", "I'd like to visit a museum to see old photographs."], ["سه روز است گلودرد دارم.", "I've had a sore throat for three days."], ["می‌خواستم برای فردا صبح وقت بگیرم.", "I'd like an appointment for tomorrow morning."], ["ببخشید، چون اتوبوس خراب شد دیر می‌رسم.", "Sorry, I'm late because the bus broke down."], ["نیم ساعت دیگر جلوی ورودی اصلی همدیگر را ببینیم.", "Let's meet at the main entrance in half an hour."], ["به نظرم خانه راحت‌تر است چون لازم نیست برای رفت‌وآمد وقت بگذاریم.", "I think home is more convenient because there's no commute."], ["با اینکه در خانه کار می‌کنیم، می‌توانیم تماس تصویری داشته باشیم.", "Although we work from home, we can talk by video."], ["اگر زودتر می‌دانستم می‌آمدم.", "If I'd known earlier, I would have come."], ["پیشنهاد می‌کنم زمان را از قبل تأیید کنیم تا چنین وضعی پیش نیاید.", "I suggest confirming the time in advance to avoid this situation."], ["در این صورت فوراً تغییر زمان جلسه را اطلاع می‌دهم.", "In that case I'll tell you right away about the rescheduling."], ["با دوستم در آپارتمان جدیدی زندگی می‌کنم.", "I live with a friend in a new flat."], ["در آشپزخانه جا کم است، پس یک میز کوچک می‌خریم.", "The kitchen is small, so we'll buy a small table."], ["چهارشنبه کلاس دارم، جمعه چطور است؟", "I have a lecture on Wednesday. How about Friday?"], ["بعد از ناهار، ساعت دو و نیم.", "After lunch at half past two."], ["وقتی به خانه رسیدم روی آستین لکه‌ای دیدم.", "I noticed a stain on the sleeve when I got home."], ["می‌شود کاپشن را عوض کرد یا پول را پس گرفت؟", "Can I exchange the jacket or get a refund?"], ["پیشنهاد می‌کنم با مترو بروید چون قطار لغو شد.", "I recommend the metro because the train was cancelled."], ["ایستگاه بعد پیاده شوید و به خط دیگر بروید.", "Get off at the next station and change lines."], ["ببخشید به خاطر بیماری در سمینار نبودم.", "Sorry, I missed the seminar because I was ill."], ["اگر برایتان مناسب است پنجشنبه بعد از سه می‌آیم.", "I can come on Thursday after three if that suits you."], ["برای باز بودن سالن در عصرها به مسئولان شیفت نیاز داریم.", "We need people on duty to keep the hall open in the evening."], ["آگهی می‌گذارم و از همسایه‌ها کمک می‌خواهم.", "I'll post a notice and ask the neighbours to help."], ["دو ساعت گزارش نوشتم ولی فرصت نشد تمامش کنم.", "I worked on the report for two hours but couldn't finish it."], ["به محض دریافت داده‌ها، گزارش نهایی را تا ساعت پنج می‌فرستم.", "As soon as I have the data I'll send the final report by five."], ["علاوه بر حقوق، فرصت یادگیری برایم مهم است.", "Besides salary, the chance to learn matters to me."], ["اگر ممکن باشد، دوست دارم بعد از کلاس‌ها شروع کنم.", "I'd like to start after classes if possible."], ["روند فروش دو منطقهٔ مشابه را مقایسه می‌کنم.", "I'll compare sales trends in two similar areas."], ["خیر، تغییرات فصلی تقاضا را هم باید در نظر بگیریم.", "No, seasonal changes in demand also need to be considered."], ["پیشنهاد می‌کنم پیش از نتیجه‌گیری دوباره نظرسنجی کنیم.", "I suggest another survey before drawing conclusions."]]
 window.trans90=Object.fromEntries(roles.flatMap(r=>r.split('|').slice(1).filter((_,j)=>j%3===1)).map((r,i)=>[r,translations[i]]))
 const t=(fa,en,ru)=>window.miraRU?ru:lang==='fa'?fa:window.miraText?.(en,en)||en
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const norm=s=>s.toLowerCase().replace(/́/g,'').replace(/ё/g,'е')
 const tokens=s=>norm(s).match(/[а-я]+/g)||[]
 const say=w=>{window.speechSynthesis?.cancel();window.voice85?.(w)}
 window.topics90=roles.map(r=>r.split('|')[0])
 window.lines90=i=>roles[i].split('|').slice(1).filter((_,j)=>j%3===1)
 const guide=()=>t('واژه‌سنج','Word check','Словарный тест')
 let ctx
 function tone(id){
  if(window.SFX?.muted()||window.SFX?.volume()===0||window.BN_SND?.('finish')===false)return
  try{
   ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()
   const [f,end,duration,delay=0]=[[420,900,.11],[1200,460,.07],[620,1140,.18,.09],[320,520,.12],[480,300,.12],[830,1280,.15,.07],[320,110,.21],[610,740,.08],[960,1560,.22,.11],[850,520,.1],[390,690,.19,.085],[280,180,.07]][id]
   for(const dt of delay?[0,delay]:[0]){
    const o=ctx.createOscillator(),g=ctx.createGain(),a=ctx.currentTime+dt
    o.type=id===3||id===6?'triangle':'sine'
    o.frequency.setValueAtTime(f*(dt?1.5:1),a);o.frequency.exponentialRampToValueAtTime(end*(dt?1.28:1),a+duration)
    g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.085*(window.SFX?.volume()??.6),a+.008);g.gain.exponentialRampToValueAtTime(.0001,a+duration)
    o.connect(g).connect(ctx.destination);o.start(a);o.stop(a+duration+.01)
   }
  }catch{}
 }
 const fx=['[data-memo86]','[data-level90]','[data-home90]','[data-bn]','[data-lb=flip]','[data-lb=grade][data-g=know]','[data-lb=grade][data-g=forgot]','[data-step63=word85]','[data-fl=lbadd]','[data-step63=close]','[data-node68]','[data-lb=grade][data-g=soso]']
 document.addEventListener('click',e=>{const i=fx.findIndex(s=>e.target.closest?.(s));if(i>=0)tone(i)
  if(e.target.closest?.('[data-probe90]'))probe()
 },true)
 const mark=(w,ok)=>{
  if(!w||!/^[а-яё́-]+$/iu.test(w))return
  const k=lbId(dictionary84.entry90(w)?.[0]||w);(PLP.words90??={})[k]=ok?1:-1
 }
 window.count90=()=>counted(PLP.words90,LB,lbId)
 let helped=false
 window.evidence90=(q,g,s)=>{
  if(!q.retry&&!helped){
   if(q.ty==='mean')mark(q.w,g.ok)
   if(q.mode==='pairs')q.pairs.forEach((p,i)=>{if(g.ok||q.pairs.length&&g.bad)mark(p[0],g.ok||!g.bad[i])})
   if(q.mode==='typed'||q.mode==='mc'){
    const answer=norm(String(q.show||''))
    const w=LPC.state(s.lid)?.words?.find(x=>norm(x.ru)===answer||norm(x.m||'')===answer)
    if(w)mark(w.ru,g.ok&&!q.attempt75)
   }
   plSave()
  }
  helped=false
 }
 window.storyMark90=(w,ok)=>{if(!helped){mark(w,ok);plSave()}helped=false}
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function probe(){
  if(document.querySelector('#probe90'))return
  const d=document.createElement('dialog');d.className='memo86';d.id='probe90';d.translate=false
  const sets=bank.map(group=>shuffle(group.split('|').map(x=>x.split(' '))).slice(0,4))
  const scores=[],results=[];let i=0,selected=new Map()
  document.body.append(d);d.showModal()
  function render(){
   const rows=sets[i],choices=shuffle(rows.slice())
   d.innerHTML='<div class="top90"><button>×</button><b>'+guide()+'</b><b dir="ltr">'+(i+1)+' / 6</b></div><progress max="6" value="'+i+'"></progress><p>'+t('هر واژه را به معنی‌اش وصل کن. مواردی که نمی‌دانی خالی بگذار.','Match each word. Leave unknown words blank.','Найдите перевод. Пропустите незнакомые слова.')+'</p><section></section><button class="gold90">'+t('ثبت و ادامه','Continue','Дальше')+'</button>'
   d.querySelector('button').onclick=()=>d.close()
   const gloss=row=>lang==='fa'?row[1]:lang==='en'||window.miraRU?row[2].replaceAll('_',' '):dictionary84.entry90(row[0])?.[2+'en fa fr ar vi zh pt es tr'.split(' ').indexOf(lang)]||row[2].replaceAll('_',' ')
   for(const row of rows){
    const label=document.createElement('label')
    label.innerHTML='<b dir="ltr">'+row[0]+'</b><select><option value="">—</option>'+choices.map(c=>'<option value="'+c[0]+'">'+esc(gloss(c))+'</option>').join('')+'</select>'
    label.onchange=e=>{selected.set(row,e.target.value);tone(1)}
    d.querySelector('section').append(label)
   }
   d.lastChild.onclick=()=>{
    let n=0
    for(const row of rows){
     const ok=selected.get(row)===row[0];if(ok)n++
     results.push([row[0],gloss(row),ok])
    }
    selected.clear();scores.push(n);i++
    if(i<sets.length){tone(3);render();return}
    for(const [w,,ok] of results)mark(w,ok)
    PLP.sample90=scores;plSave();tone(8)
    d.innerHTML='<h2>'+guide()+' · '+scores.reduce((a,b)=>a+b,0)+' / 24</h2>'+report()+'<section>'+results.map(([w,m,ok])=>'<p dir="auto">'+(ok?'✓ ':'× ')+w+' · '+esc(m)+'</p>').join('')+'</section><button class="gold90">'+t('پایان','Finish','Готово')+'</button>'
    d.scrollTop=0;d.lastChild.onclick=()=>d.close()
   }
  }
  d.onclose=()=>{d.remove();document.querySelectorAll('[data-total90]').forEach(x=>x.textContent=window.count90());const b=document.querySelector('[data-summary90]');if(b)b.innerHTML=report()}
  render();dictionary84.load()
 }
 function report(){
  const s=PLP.sample90
  if(!s)return ''
  return '<small>'+t('آخرین نمونه از ساده تا دشوار · نمرهٔ رسمی سطح نیست','Last sample, easy to difficult · not certification','От простого к сложному · пробная оценка')+'</small><div class="bands90" dir="ltr">'+s.map((v,i)=>'<span>'+['A1','A2','B1','B2','C1','C2'][i]+'<progress max="4" value="'+v+'"></progress>'+v+'/4</span>').join('')+'</div>'
 }
 window.probe90=probe
 window.panel90=()=>'<div data-summary90>'+report()+'</div><button class="gold90" data-probe90>'+guide()+' · 24</button>'
 let pending,box
 async function data(){
  if(!pending)pending=(async()=>{
   const blobs=await Promise.all([0,1].map(async n=>{const r=await fetch('ui/morph90-'+n+'.dat');if(!r.ok)throw Error();return r.text()}))
   const compressed=Uint8Array.from(atob(blobs.join('')),c=>c.charCodeAt(0))
   return new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
  })().catch(()=>{pending=null;return [{},{}]})
  return pending
 }
 const tags={
 NOUN:'اسم|noun|сущ.',ADJF:'صفت|adjective|прил.',ADJS:'صفت کوتاه|short adj.|кр. прил.',ADVB:'قید|adverb|нареч.',VERB:'فعل|verb|глаг.',INFN:'مصدر|infinitive|инф.',PREP:'حرف اضافه|prep.|предлог',PRTF:'صفت فعلی|participle|прич.',PRTS:'صفت فعلی کوتاه|short participle|кр. прич.',GRND:'قید فعلی|gerund|деепр.',CONJ:'پیوند|conjunction|союз',NPRO:'ضمیر|pronoun|мест.',NUMR:'عدد|number|числ.',PRCL:'ادات|particle|част.',INTJ:'ندا|interjection|межд.',PRED:'مسند|predicative|предикатив',COMP:'تفضیلی|comparative|сравн.',
 nomn:'И.п.',gent:'Р.п.',gen2:'Р.п. II',datv:'Д.п.',accs:'В.п.',ablt:'Т.п.',loct:'П.п.',loc2:'П.п. II',pres:'حال|present|наст.',past:'گذشته|past|прош.',futr:'آینده|future|буд.',sing:'مفرد|singular|ед.',plur:'جمع|plural|мн.',masc:'مذکر|masculine|м.р.',femn:'مؤنث|feminine|ж.р.',neut:'خنثی|neuter|ср.р.',perf:'کامل · СВ|Perfective · СВ|СВ',impf:'ناقص · НСВ|Imperfective · НСВ|НСВ','1per':'اول شخص|1st|1 л.','2per':'دوم شخص|2nd|2 л.','3per':'سوم شخص|3rd|3 л.'}
 const label=k=>tags[k]?.includes('|')?t(...tags[k].split('|')):tags[k]||''
 function hide(){box?.remove();box=null}
 function locate(x,y){
  const pos=document.caretPositionFromPoint?.(x,y),r=pos?null:document.caretRangeFromPoint?.(x,y)
  const node=pos?.offsetNode||r?.startContainer,i=pos?.offset??r?.startOffset
  if(node?.nodeType!==3)return
  const s=node.data
  for(const m of s.matchAll(/[А-Яа-яЁё́]+(?:-[А-Яа-яЁё́]+)*/g)){
   const end=m.index+m[0].length
   if(m.index>i||i>end)continue
   const range=document.createRange();range.setStart(node,m.index);range.setEnd(node,end)
   for(const rect of range.getClientRects())if(x>=rect.left-1&&x<=rect.right+1&&y>=rect.top&&y<=rect.bottom)return {word:m[0],rect,node,before:tokens(s.slice(0,m.index)),after:s[end+1]}
  }
 }
 async function show(hit){
  hide()
  const {word,rect,node,before,after}=hit
  if(!node.isConnected)return
  const b=box=document.createElement('aside');b.id='word90';b.translate=false;b.setAttribute('role','dialog')
  const host=node.parentElement.closest('dialog[open]')||document.body
  host.append(b)
  if(b.showPopover){b.popover='manual';b.showPopover()}
  function position(){
   b.style.left=Math.max(6,Math.min(innerWidth-b.offsetWidth-6,rect.left+(rect.width-b.offsetWidth)/2))+'px'
   b.style.top=Math.max(4,rect.top>b.offsetHeight+12?rect.top-b.offsetHeight-9:Math.min(innerHeight-b.offsetHeight-4,rect.bottom+8))+'px'
  }
  b.textContent=word+' …';position();say(word)
  if(node.parentElement.closest('.fl-q,#lesson63 .hint63,[data-step63="right"],[data-step63="wrong"]'))helped=true
  const [[dict,gloss]]=await Promise.all([data(),dictionary84.load().catch(()=>{})])
  if(box!==b)return
  const raw=word.toLowerCase().replace(/́/g,''),rows=readings(dict[raw]||dict[norm(raw)],before,after)
  const base=rows[0]?.[0]||dictionary84.base(lbBase(raw)),entry=dictionary84.entry90(base)
  const meaning=entry?.[2+Math.max(0,'en fa fr ar vi zh pt es tr'.split(' ').indexOf(lang))]||lbDictOf(base)||gloss[base]||''
  const matching=rows.filter(r=>r[0]===base&&r[1]===rows[0][1])
  const chips=Array.from({length:7},(_,i)=>[...new Set(matching.map(row=>label(row[i+1])).filter(Boolean))].join(' / ')).filter(Boolean)
  if(!chips.length&&entry)chips.push(label({noun:'NOUN',adj:'ADJF',verb:'INFN'}[entry[1]])||entry[1])
  b.innerHTML='<div class="top90"><button aria-label="Close">×</button><strong dir="ltr">'+esc(window.stress92?.(base)||base)+'</strong><button aria-label="Replay">▷</button></div><div dir="auto">'+esc(meaning||t('ترجمه پیدا نشد','No translation','Нет перевода'))+'</div><section>'+chips.map(c=>'<small>'+esc(c)+'</small>').join('')+'</section><button class="gold90">＋ '+t('لایتنر','Leitner','Карточки')+'</button>'
  const [close,play,add]=b.querySelectorAll('button')
  close.onclick=hide;play.onclick=()=>say(word);if(norm(word)!==norm(base)){const root=document.createElement("button");root.dir="ltr";root.textContent="▷ "+(window.stress92?.(word)||word)+" → "+(window.stress92?.(base)||base);root.onclick=()=>{say(word);window.voice85?.(base)};b.querySelector("section").before(root)}
  const done=()=>{add.disabled=true;add.textContent='✓ '+base}
  if(lbHas(base))done()
  add.onclick=()=>{if(lbAdd(base,meaning)){tone(2);done()}}
  position()
 }
 // A finger can land on the badge, whitespace or arrow, even with text selection disabled.
 const choice='.fl-o,.fl-chp,[data-fl="pick"],[data-step63="right"],[data-step63="wrong"],[role="option"],.rcl-opt,.wd-opt,.pl-opt,.mq-opt'
 function nearest(el,x,y){
  if(!el)return
  const root=el.querySelector('.ru')||el,walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  let best,dist=Infinity
  for(let node;node=walk.nextNode();){
   if(node.parentElement.closest('svg,kbd'))continue
   for(const m of node.data.matchAll(/[А-Яа-яЁё́]+(?:-[А-Яа-яЁё́]+)*/g)){
    const r=document.createRange(),end=m.index+m[0].length
    r.setStart(node,m.index);r.setEnd(node,end)
    for(const rect of r.getClientRects()){
     if(!rect.width)continue
     const d=Math.hypot(Math.max(rect.left-x,0,x-rect.right),Math.max(rect.top-y,0,y-rect.bottom))
     if(d<dist){dist=d;best={word:m[0],node,rect,before:tokens(node.data.slice(0,m.index)),after:node.data[end+1]}}
    }
   }
  }
  if(!best&&el.matches(choice)){
   const value=root.textContent.trim()
   if(value&&typeof LBDICT!=='undefined'){
    const found=Object.keys(LBDICT).find(w=>String(LBDICT[w]).split(/[|;,،]/).some(v=>v.trim().toLowerCase()===value.toLowerCase()))
    if(found)best={word:found,node:root.firstChild||root,rect:root.getBoundingClientRect(),before:[],after:''}
   }
  }
  return best
 }
 let down
 document.addEventListener('contextmenu',e=>{if(down?.timer&&down.el?.contains(e.target))e.preventDefault()},true)
 const exclude='input,textarea,select,option,[contenteditable=true],#word90,#probe90,[data-bn],[data-node68],.pins86,.kb69'
 document.addEventListener('pointerdown',e=>{
  if(e.target.closest('#word90'))return
  hide();clearTimeout(down?.timer)
  down=null;if(e.target.closest('input,textarea,select,option,[contenteditable=true],#word90,#probe90,.kb69'))return
  down={x:e.clientX,y:e.clientY}
  const el=e.target.closest(choice)||e.target.closest('button,a,[role=button],summary,[data-fl]')
  if(el&&!el.closest(exclude)){
   down.el=el
   const press=down,exact=locate(e.clientX,e.clientY)
   const h=exact&&el.contains(exact.node)?exact:nearest(el,e.clientX,e.clientY)
   if(h)down.timer=setTimeout(()=>{if(press===down){down.open=true;show(h)}},440)
  }
 },true)
 document.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>9)clearTimeout(down.timer)},true)
 for(const name of ['pointerup','pointercancel'])document.addEventListener(name,()=>clearTimeout(down?.timer),true)
 document.addEventListener('click',e=>{
  if(e.target.closest('#word90'))return
  if(down?.open&&e.detail!==0){down=null;e.stopImmediatePropagation();e.preventDefault();return}
  if(!e.detail||e.target.closest(exclude+',button,a,[role=button],summary,[data-fl]'))return
  const h=locate(e.clientX,e.clientY)
  if(h){e.stopImmediatePropagation();e.preventDefault();show(h)}
 },true)
 document.addEventListener('scroll',e=>{if(!e.target.closest?.('#word90'))hide()},true)
 document.addEventListener('close',e=>{if(box&&e.target.contains(box))hide()},true)
 document.addEventListener('contextmenu',e=>{if(down?.timer&&down.open)e.preventDefault()},true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box){hide();e.stopImmediatePropagation();e.preventDefault()}},true)
 function match(text,groups){
  const words=tokens(text.replace(/\b2\b/g,'два').replace(/\b3\b/g,'три'))
  let pos=-1
  const misses=groups.split(' ').filter(group=>{
   const i=words.findIndex((w,n)=>n>pos&&norm(group).split('/').includes(w))
   if(i<0)return true
   pos=i;return false
  })
  return misses
 }
 function run(d,n,done,line){
  const [name,...script]=line?['МИРА',t('جمله را تکرار کن','Repeat the sentence','Повторите фразу'),line,tokens(line).join(' ')]:roles[n].split('|')
  let i=0,rec,attempt=0
  function stop(){
   if(rec){rec.onend=rec.onerror=rec.onresult=null;rec.abort();rec=null}
   window.speechSynthesis?.cancel()
  }
  d.addEventListener('close',stop,{once:true})
  const container=document.createElement('section');container.className='speech90';d.append(container)
  function turn(){
   stop()
   const [prompt,sample,goals]=script.slice(i,i+3)
   const hints=goals.split(' ').map(g=>g.split('/')[0])
   const words=shuffle(tokens(sample))
   container.innerHTML='<div class="top90"><b>'+name+'</b><b dir="ltr">'+(i/3+1)+' / '+script.length/3+'</b></div><progress max="'+script.length+'" value="'+(i+3)+'"></progress><p dir="auto">'+esc(prompt)+'</p><button data-hear>▷ '+t('شنیدن','Listen','Слушать')+'</button><p>'+t('با این کلیدواژه‌ها به ترتیب جواب بده','Respond with these keywords in order','Ответьте с опорой на слова по порядку')+'</p><strong dir="ltr">'+esc(line||hints.join(' · '))+'</strong><p dir="auto">'+esc(window.trans90[sample]?.[lang==='fa'?0:1]||'')+'</p><details><summary>'+t('نمونه','Model','Образец')+'</summary><p dir="ltr">'+esc(sample)+'</p><button data-play>▷</button></details><div class="wave90"><i></i><i></i><i></i><i></i><i></i></div><button class="gold90" data-mic>'+t('شروع صحبت','Speak','Говорить')+'</button><button data-alt>'+t('صدا در دسترس نیست · جمله‌سازی','No audio · Build sentence','Без звука · Собрать фразу')+'</button><div class="build90" hidden dir="ltr"></div><output aria-live="polite"></output><button class="gold90" data-next hidden>'+t('ادامه','Next','Далее')+'</button>'
   const get=s=>container.querySelector(s),mic=get('[data-mic]'),alt=get('[data-alt]'),build=get('.build90'),next=get('[data-next]'),out=get('output')
   const fail=()=>{container.classList.remove('live90');mic.disabled=false;out.textContent=t('صدا دریافت نشد. دوباره بگو یا جمله بساز.','No speech. Retry or build the sentence.','Нет речи. Попробуйте ещё раз или соберите фразу.')}
   get('[data-hear]').onclick=()=>say(line||prompt)
   get('[data-play]').onclick=()=>say(sample)
   function check(value,typed){
    const missing=match(value,typed?tokens(sample).join(' '):goals)
    container.classList.remove('live90');mic.disabled=false
    out.textContent=value+' · '+(missing.length?t('جاافتاده یا خارج از ترتیب','Missing or out of order','Пропуск или неверный порядок')+' · '+missing.join(' · '):'✓')
    if(!missing.length){
     tone(5);next.hidden=false;mic.hidden=alt.hidden=build.hidden=true
    }else{
     tone(6);if(++attempt>=2||typed)get('details').open=true
    }
   }
   mic.onclick=()=>{
    stop()
    const R=window.SpeechRecognition||window.webkitSpeechRecognition
    if(!R)return fail()
    try{
     rec=new R();rec.lang='ru-RU';rec.maxAlternatives=3
     let received=false
     rec.onresult=e=>{
      if(!d.isConnected||received)return
      received=true
      const candidates=Array.from(e.results[0],x=>x.transcript)
      check(candidates.sort((a,b)=>match(a,goals).length-match(b,goals).length)[0],false)
     }
     rec.onerror=rec.onend=()=>{if(!received)fail()}
     rec.start();mic.disabled=true;container.classList.add('live90')
     out.textContent=t('در حال شنیدن…','Listening…','Слушаю…')
    }catch{fail()}
   }
   alt.onclick=()=>{
    stop();container.classList.remove('live90');mic.hidden=true;build.hidden=false;out.textContent=''
    alt.textContent=t('از نو','Reset','Сначала')
    let input=[]
    build.innerHTML='<p></p>'
    for(const word of words){
     const key=document.createElement('button');key.textContent=word;build.append(key)
     key.onclick=()=>{key.disabled=true;input.push(word);build.firstChild.textContent=input.join(' ');if(input.length===words.length)check(input.join(' '),true)}
    }
   }
   next.onclick=()=>{i+=3;attempt=0;if(i<script.length)turn();else{stop();done()}}
   container.scrollIntoView({block:'nearest'})
  }
  turn()
 }
 window.role90=run
 window.mix90=v=>{
  if(!v.fb||v.i!==1)return ''
  const sp=PACK.spec(v.lid),line=[...(sp?.card?.ex||[]),...(sp?.sents||[])].find(e=>e.ru?.includes(' ')&&!/[_.]{2}/.test(e.ru)&&tokens(e.ru).length>=2)?.ru
  return line?'<button class="gold90" data-mix90="'+esc(line)+'">'+t('چالش گفتاری همین درس','Speak this lesson','Устная практика')+'</button>':''
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-mix90]')
  if(!b)return
  const d=document.createElement('dialog');d.className='memo86';d.translate=false
  d.innerHTML='<button>×</button>';document.body.append(d);d.showModal()
  d.firstChild.onclick=()=>d.close();d.onclose=()=>d.remove()
  run(d,0,()=>{b.disabled=true;b.textContent='✓';d.close()},b.dataset.mix90)
 })
}
