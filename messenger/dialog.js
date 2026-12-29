import {icon} from '../ui/square82.js'
import {assistant} from './tools.js?m5'
import {check} from './check.js?m5'
const people=[
 ['Анна','آنا','Anna','کافه و زندگی روزمره','Coffee & daily life','Привет! Я заняла столик у окна ☕ Тебе кофе или чай?','سلام! یه میز کنار پنجره گرفتم. قهوه می‌خوری یا چای؟','Hi! I got us a window table. Coffee or tea?','Кофе, пожалуйста!|Хочу чай.|А что ты пьёшь?',[
 [/чай|чаю|чای/,'Тогда возьмём чайник на двоих. С мятой или с лимоном?','پس یه قوری برای دوتامون بگیریم. با نعنا یا لیمو؟','Let’s share a pot. Mint or lemon?'],
 [/кофе|латте|قهوه/,'А я уже заказала капучино. Тебе с молоком или без?','من کاپوچینو سفارش دادم. تو با شیر می‌خوری یا بدون شیر؟','I ordered a cappuccino. Milk in yours?'],
 [/молок|лимон|мят|без|сахар/,'Хорошо! А к чаю или кофе тут есть отличный медовик. Поделим?','باشه! اینجا کیک عسلی خوبی هم داره. نصف کنیم؟','Great! Their honey cake is lovely. Shall we share?'],
 [/ты|тебе/,'Я обожаю капучино с корицей. А ты любишь сладкое?','عاشق کاپوچینو با دارچینم. تو شیرینی دوست داری؟','I love cinnamon cappuccino. Do you like sweets?']]],
 ['Максим','ماکسیم','Maxim','شهر و مسیرها','City walks','Я у метро «Арбатская». Пойдём пешком до Кремля?','کنار متروی آرباتسکایا هستم. تا کرملین پیاده بریم؟','I’m at Arbatskaya. Walk to the Kremlin?','Да, пойдём!|Далеко? |Лучше на метро.',[
 [/далеко|сколько|минут/,'Минут двадцать, если не останавливаться у каждой витрины 😄','اگه جلوی هر ویترینی نایستیم حدود بیست دقیقه!','About twenty minutes if we skip the window shopping!'],
 [/метро|поезд/,'Можно и на метро. У тебя есть карта «Тройка»?','با مترو هم می‌شه. کارت ترویکا داری؟','The metro works too. Do you have a Troika card?'],
 [/да|идём|пойд|пешком/,'Отлично! Я в зелёном пальто, стою у выхода. Видишь меня?','عالی! با پالتوی سبز دم خروجی وایسادم. منو می‌بینی؟','Great! Green coat by the exit. Can you see me?'],
 [/где|выход|вижу/,'Смотри направо, я рядом с киоском. Машу тебе рукой!','سمت راست رو ببین، کنار دکه‌ام. دارم دست تکون می‌دم!','Look right, I’m waving by the kiosk!']]],
 ['София','سوفیا','Sofia','کتاب و دانشگاه','Books & study','Я в библиотеке. Что тебе интереснее — детективы или фантастика?','کتابخونه‌ام. داستان پلیسی بیشتر دوست داری یا علمی‌تخیلی؟','I’m at the library. Mysteries or sci-fi?','Люблю детективы.|Фантастику!|А ты?',[
 [/детектив|шерлок/,'Тогда у меня для тебя есть рассказ о Шерлоке Холмсе. Читаем вместе?','پس یه داستان شرلوک هولمز برات دارم. با هم بخونیم؟','I have a Sherlock Holmes story for you. Read together?'],
 [/фантаст|космос/,'Мне тоже нравится фантастика. Какую планету ты хочешь увидеть?','منم علمی‌تخیلی دوست دارم. دلت می‌خواد کدوم سیاره رو ببینی؟','I love sci-fi too. Which planet would you like to visit?'],
 [/ты|тебе/,'Я люблю короткие рассказы. У Чехова иногда целая жизнь на двух страницах!','داستان کوتاه دوست دارم. چخوف گاهی یه زندگی رو تو دو صفحه جا می‌ده!','I love short stories. Chekhov can fit a life into two pages!'],
 [/да|чита|книг/,'Давай по одной странице вслух. Начнёшь?','بیا هرکدوم یه صفحه بلند بخونیم. شروع می‌کنی؟','One page each, out loud. Will you start?']]],
 ['Тимур','تیمور','Timur','عکاسی و سفر','Travel & photos','Смотри, какой свет! 📷 Снимаем на мосту или у реки?','نور رو ببین! روی پل عکس بگیریم یا کنار رودخونه؟','Look at that light! Photos on the bridge or by the river?','На мосту!|У реки.|А где ты?',[
 [/мост/,'С моста видно весь город. Дождёмся, когда зажгутся фонари?','از روی پل کل شهر پیداست. صبر کنیم چراغ‌ها روشن بشن؟','You can see the whole city. Wait for the lights?'],
 [/рек|вод/,'Супер! В воде отражаются облака. Хочешь попробовать мой объектив?','عالیه! ابرها توی آب افتادن. لنزم رو امتحان می‌کنی؟','The clouds are reflected in the water. Try my lens?'],
 [/где|ты/,'Я на набережной, в оранжевой шапке. А ты далеко?','کنار رودخونه‌ام با کلاه نارنجی. دوری؟','I’m on the embankment in an orange hat. Are you far?'],
 [/да|хочу|давай/,'Лови момент! Раз, два… ой, голубь в кадре 😂 Ещё раз?','لحظه رو بگیر! یک، دو… اِ، کبوتر اومد تو کادر! دوباره؟','One, two… a pigeon photobombed us! Again?']]],
 ['Лиза','لیزا','Liza','موسیقی و تفریح','Music & plans','У меня два билета на концерт в пятницу 🎸 Пойдёшь со мной?','برای کنسرت جمعه دو تا بلیت دارم. باهام میای؟','I have two concert tickets for Friday. Want to come?','Конечно!|Во сколько?|Что за музыка?',[
 [/сколько|когда|время/,'Начало в восемь. Встретимся в половине восьмого у входа?','ساعت هشت شروع می‌شه. هفت و نیم دم ورودی باشیم؟','It starts at eight. Meet outside at seven thirty?'],
 [/музык|групп|рок/,'Инди-рок! У них потрясающий барабанщик. А что у тебя в наушниках?','ایندی‌راک! درامر فوق‌العاده‌ای دارن. تو چی گوش می‌دی؟','Indie rock! Their drummer is great. What are you listening to?'],
 [/нет|не могу|занят/,'Жаль! Тогда в другой раз. Скинуть тебе их новую песню?','حیف! باشه یه وقت دیگه. آهنگ جدیدشون رو برات بفرستم؟','Another time then. Want to hear their new song?'],
 [/да|конечно|пойд|хочу/,'Ура! Тогда второй билет твой. Встретимся у кассы?','هورا! پس بلیت دوم مال تو. جلوی گیشه همدیگه رو ببینیم؟','Yay, the other ticket is yours! Meet at the box office?']]]
]
const fallback=[
 ['Я сегодня чуть не проспала завтрак. А ты обычно во сколько встаёшь?','امروز نزدیک بود صبحانه رو از دست بدم. تو معمولاً ساعت چند بیدار می‌شی؟','I nearly slept through breakfast. When do you normally get up?'],
 ['А в твоём городе есть любимая улица?','توی شهرت خیابون موردعلاقه داری؟','Do you have a favourite street in your city?'],
 ['Кстати, какое русское слово тебе больше всего нравится?','راستی کدوم کلمهٔ روسی رو بیشتر دوست داری؟','Which Russian word do you like most?'],
 ['А что ты чаще фотографируешь — людей или природу?','بیشتر از آدم‌ها عکس می‌گیری یا طبیعت؟','Do you photograph people or nature more often?'],
 ['Если бы можно было пойти на любой концерт, кого бы ты выбрал или выбрала?','اگه می‌شد هر کنسرتی بری، کی رو انتخاب می‌کردی؟','If you could go to any concert, who would you choose?']
]
export function reply(i,text,previous=''){
 const p=people[i],x=text.toLowerCase().trim()
 const general=[
 [/пока|до свидания|خداحافظ/,'До встречи! Напиши, когда будет время 👋','می‌بینمت! وقت داشتی پیام بده.','See you! Text when you’re free.'],
 [/как дела|как ты|چطوری/,'Всё хорошо, спасибо! А у тебя как день проходит?','خوبم، مرسی! روز تو چطور می‌گذره؟','Doing well, thanks! How’s your day going?'],
 [/как тебя зовут|اسمت/,'Меня зовут '+p[0]+'. А тебя?','اسمم '+p[1]+'ست. تو چی؟','I’m '+p[2]+'. And you?'],
 [/спасибо|ممنون/,'Всегда пожалуйста 😊','خواهش می‌کنم!','You’re welcome!'],
 [/грустно|плохо|устал/,'Хочешь рассказать, что случилось? Я слушаю.','دوست داری بگی چی شده؟ گوش می‌دم.','Want to tell me what happened? I’m listening.'],
 [/^(привет|приветик|здравствуй(те)?|سلام|hi|hello)[!.، ]*$/,'Привет! Я '+p[0]+'. Как тебя зовут?','سلام! من '+p[1]+' هستم. اسمت چیه؟','Hi! I’m '+p[2]+'. What’s your name?']]
 const shared=[
  [/как прош[её]л твой день|как день/,'День был насыщенный! А что у тебя сегодня получилось лучше всего?','روز شلوغی بود! تو امروز کدوم کار رو بهتر از همه انجام دادی؟','Busy day! What went best for you today?'],
  [/почему|зачем/,'Хороший вопрос. А как ты сам это объяснишь? Попробуй начать с «потому что».','سؤال خوبیه. خودت چطور توضیحش می‌دی؟ با «چون» شروع کن.','Good question. Try explaining it with “because”.'],
  [/я (учу|изучаю) русский/,'Здорово! Что пока труднее — говорить или понимать на слух?','عالیه! فعلاً حرف زدن سخت‌تره یا درک شنیداری؟','Great! Is speaking or listening harder so far?'],
  [/скучно|нечего делать/,'Давай сыграем. Опиши предмет рядом с тобой, а название пока не говори.','بیا بازی کنیم. یه چیز کنار خودت رو بدون گفتن اسمش توصیف کن.','Let’s play. Describe something nearby without naming it.'],
  [/устал|хочу спать/,'Пора передохнуть. Хочешь, сегодня ограничимся одной фразой?','وقت استراحته. امروز فقط یه عبارت تمرین کنیم؟','Time to rest. Just one phrase today?'],
  [/боюсь|стесняюсь/,'Ошибаться можно. Давай начнём с одной простой фразы о тебе.','اشتباه کردن عادیه. با یه جملهٔ ساده دربارهٔ خودت شروع کنیم.','Mistakes are fine. Let’s start with a short sentence about you.'],
  [/я из |живу в /,'А какое место в твоём городе ты покажешь друзьям первым?','کدوم جای شهرت رو اول به دوستات نشون می‌دی؟','What would you show friends first in your city?'],
  [/^(нет|не хочу|не знаю|не могу)([ !,.]|$)/,'Хорошо, не будем настаивать. А что тебе сейчас интересно?','باشه، اصرار نمی‌کنم. الان چه چیزی برات جالبه؟','No pressure. What are you interested in right now?'],
  [/^как сказать|не понимаю|повтори/,'Давай помедленнее. Нажми на значок звука под сообщением.','بیا آروم‌تر پیش بریم. روی علامت صدا زیر پیام بزن.','Let’s slow down. Tap the speaker below a message.']
 ]
 if(previous.endsWith('Как тебя зовут?')&&!general.some(([re])=>re.test(x))||x.startsWith('меня зовут'))return ['Очень приятно! '+p[5].replace('Привет! ',''),'خوشبختم! '+p[6],'Nice to meet you! '+p[7]]
 const line=[...general,...shared,...p[9]].find(([pattern])=>pattern.test(x))
 if(line&&line[1]!==previous)return line.slice(1)
 return previous!==fallback[i][0]?fallback[i]:['Можешь сказать это по-другому?','می‌تونی یه جور دیگه بگی؟','Could you say that another way?']
}
const paths={search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',send:'M3 3l18 9-18 9 3-9-3-9M6 12h15',voice:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',back:'M15 5l-7 7 7 7',learn:'M3 4q6-2 9 2 3-4 9-2v15q-6-2-9 1-3-3-9-1zM12 6v14'}
const svg=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const photo=i=>'<i class="portrait" style="background-position:'+i%3*50+'% '+(i<3?0:100)+'%"></i>'
const clock=t=>new Date(t).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})
export function open(root,{fa,say,store,partner=0,goal=partner,back,locale=fa?'fa':'en'}){
 const t=(a,b)=>fa?a:b, lang=fa?1:2, key=partner===goal?'miraDialog1.':'miraTopic66.'+goal+'.'
 const drafts=[],busy=[],unread=new Set()
 let active=0,query=''
 const histories=people.map((p,i)=>{
  try{const a=JSON.parse(store.getItem(key+i));if(a?.length)return a}catch{}
  return [{line:people[goal].slice(5,8)}]
 })
 const find=q=>root.querySelector(q)
 const slot=['ru','fa','en','fr','ar','vi','zh','pt','es','tr'].indexOf(locale)
 const meaning=line=>line[slot]||line[lang]
 root.dir=['fa','ar'].includes(locale)?'rtl':'ltr'
 root.innerHTML=`<aside><div class="sky"><small>МИРА　/　ЧАТ</small><button type="button" class="brain" data-ai disabled style="opacity:.45;cursor:default">✦ ${t('هوش میرا','Mira AI')}</button><strong>${t('پیام‌ها','Messages')}</strong><span>${t('۵ پارتنر تمرینی','5 practice partners')}</span></div>
 <label>${svg('search')}<input dir="auto" type="search" maxlength="64" placeholder="${t('جست‌وجوی مخاطب','Search contacts')}"></label>
 <div class="roster"></div></aside>
 <section><div class="person"></div><div class="stream" role="log" aria-live="polite"></div><div class="options"></div>
 <div class="advice" hidden aria-live="polite"></div><form><input lang="ru" spellcheck="true" autocomplete="off" maxlength="500" dir="auto" placeholder="${t('پیام بنویس…','Write a message…')}"><button aria-label="${t('ارسال','Send')}">${svg('send')}</button></form></section>`
 const viewport=parent.visualViewport
 if(viewport){
  const fit=()=>root.style.setProperty('--usable',Math.min(innerHeight,viewport.height)+'px')
  fit()
  viewport.addEventListener('resize',fit)
  const watch=new MutationObserver(()=>{
   if(!root.isConnected){viewport.removeEventListener('resize',fit);watch.disconnect()}
  })
  watch.observe(root.parentNode,{childList:true})
 }
 const input=find('form input'),stream=find('.stream')
 const tools=assistant(root,input,t,store,()=>active)
 function list(){
  find('.roster').innerHTML=people.map((p,i)=>{
   if(!p.slice(0,5).join(' ').toLowerCase().includes(query))return ''
   const last=histories[i].at(-1)
   return `<button data-user="${i}" aria-pressed="${i===active}">${photo(i)}<span><b>${p[0]}</b><small dir="auto" ${last.time?'translate="no"':''}>${esc(busy[i]?'печатает…':last.time?last.line[0]:p[lang+2])}</small></span><em>${unread.has(i)?'●':last.time?clock(last.time):'0'+(i+1)}</em></button>`
  }).join('')||'<p>'+t('مخاطبی پیدا نشد','No matches')+'</p>'
 }
 function messages(){
  const p=people[active]
  stream.innerHTML='<div class="tag">'+t('گفت‌وگوی تمرینی','Practice chat')+'</div>'+histories[active].map(({line,mine,time},j)=>
   `<article class="${mine?'mine':'theirs'}"><div dir="auto" translate="no">${esc(line[0])}</div>${mine?'':`<div class="meaning" dir="auto" hidden>${esc(meaning(line)||"")}</div>`}<footer>${mine?'✓✓':`<button data-sound="${j}" aria-label="${t('تلفظ','Listen')}">${svg('voice')}</button><button data-trans="${j}" aria-expanded="false">${t('ترجمه','Translate')}</button>`}<time>${time?clock(time):''}</time></footer></article>`).join('')+
   (busy[active]?tools.enabled()?`<article class="typing writing"><span>…</span> <button data-stop>${t('توقف','Stop')}</button></article>`:'<article class="typing">•••</article>':'')
  find('.person small').textContent=busy[active]?'печатает…':p[lang+2]
  find('.options').innerHTML=histories[active].length===1?p[8].split('|').map(v=>'<button data-answer>'+v.trim()+'</button>').join(''):''
  if(window.G62?.begin()?.person===active)find('.options').innerHTML='<button data-stopquest>✕　'+(window.miraRU?'Задание':fa?'پایان مأموریت':'End mission')+'</button>'
  stream.scrollTop=stream.scrollHeight
  find('form button').disabled=!!busy[active];list()
 }
 function select(i,show=true){
  drafts[active]=input.value;active=i;input.value=drafts[i]||''
  root.classList.toggle('inside',show)
  unread.delete(i)
  const p=people[i]
  find('.person').innerHTML=`<button data-back aria-label="${t('بازگشت','Back')}">${svg('back')}</button>${photo(i)}<span><b>${p[0]} <em>· ${p[lang]}</em></b><small></small></span><button class="brain" aria-label="Mira AI" data-ai disabled style="opacity:.45;cursor:default">✦ ${t('هوش میرا','AI')}</button><div class="orb-slot" data-orb="chat"></div>`
  tools.change()
  messages()
  window.MIRA_EYES?.mountAll?.()
 }
 function save(i){
  histories[i]=histories[i].slice(-100)
  try{store.setItem(key+i,JSON.stringify(histories[i]))}catch{find('.person small').textContent=t('ذخیره نشد','Not saved')}
 }
 function answer(i,missionReply){
  const log=histories[i],text=log.at(-1).line[0]
  const fallback=reply(goal,check(text).text,log.at(-2)?.line[0])
  busy[i]=true
  const deliver=line=>{
   if(!root.isConnected)return
   histories[i].push({line,time:Date.now()});busy[i]=false;save(i)
   if(i!==active||(!root.classList.contains('inside')&&innerWidth<=720)){unread.add(i);list();return}
   window.MIRA_EYES?.chat('reply');messages()
  }
  if(missionReply){setTimeout(()=>deliver([missionReply]),400);return}
  if(tools.enabled())tools.reply(i,log).then(v=>deliver([v])).catch(()=>{tools.fail(i);deliver(fallback)})
  else setTimeout(()=>deliver(fallback),680+Math.min(1100,fallback[0].length*14))
 }
 function send(){
  const text=input.value.trim()
  if(!text||busy[active])return
  if(!/^[А-Яа-яЁё0-9 ,.!?«»():…—-]*[А-Яа-яЁё][А-Яа-яЁё0-9 ,.!?«»():…—-]*$/u.test(text)){find('.person small').textContent='Только по-русски';return}
  window.P66?.earn('chat',Date.now())
  tools.clear()
  histories[active].push({line:[text],mine:true,time:Date.now()})
  input.value='';save(active);answer(active,window.G62?.respond(active,text));messages()
  window.MIRA_EYES?.chat('wait')
  input.focus({preventScroll:true})
 }
 find('form').onsubmit=e=>{e.preventDefault();send()}
 find('label input').oninput=e=>{query=e.target.value.trim().toLowerCase();list()}
 root.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if('stopquest' in d){window.G62.stop();messages()}
  if('user' in d)select(+d.user)
  if('back' in d&&back)return back()
  if('back' in d){root.classList.remove('inside');list()}
  if('sound' in d)say(histories[active][+d.sound].line[0])
  if('trans' in d){
   const el=b.closest('article').querySelector('.meaning')
   const i=active,m=histories[i][+d.trans]
   if(!meaning(m.line)){
    b.disabled=true;el.hidden=false;el.textContent='…'
    tools.translate(m.line[0],slot).then(v=>{m.line[slot]=v;save(i);messages()}).catch(()=>{el.textContent=t('برای ترجمهٔ این پیام، هوش میرا را فعال کن.','Enable AI for generated messages.')}).finally(()=>b.disabled=false)
    return
   }
   el.hidden=!el.hidden;b.setAttribute('aria-expanded',!el.hidden)
   el.closest('article').scrollIntoView({block:'nearest'})
  }
  if('answer' in d){input.value=b.textContent;send()}

 }
 histories.forEach((h,i)=>{if(h.at(-1).mine)answer(i)})
 const quest=window.G62?.begin()
 if(quest){
  const i=quest.person,line='◎ '+quest.prompt
  if(!busy[i]&&histories[i].at(-1)?.line?.[0]!==line){histories[i].push({line:[line],time:Date.now()});save(i)}
  select(i)
 }else select(partner,true)
}

export function square(el,opts){
 el.id='square66'
 const t=(fa,en,ru)=>window.miraRU?ru:window.miraText?.(en,opts.fa?fa:en)??(opts.fa?fa:en)
 const pages={league:t('لیگ','League','Лига'),friends:t('دوستان و پیام‌ها','Friends & chat','Друзья'),wall:t('میرا ایکس','Mira X','Мира X'),practice:t('پارتنر تمرینی','Practice','Практика')}
 let mode
 el.innerHTML='<div class="top66"><button aria-label="Menu">☰</button><b></b><small>ПЛОЩАДЬ</small></div><div class="side66">'+Object.entries(pages).map(([k,v],i)=>'<button data-room="'+k+'">'+icon(k)+'<span>'+v+'</span>'+'</button>').join('')+'</div><div class="stage66"></div>'
 const main=el.querySelector('.stage66'),nav=el.querySelector('.side66')
 el.querySelector('.top66 button').innerHTML=icon('menu')
 el.querySelector('.top66 button').onclick=()=>nav.classList.toggle('show66')
 nav.onclick=e=>{const k=e.target.closest('[data-room]')?.dataset.room;if(k)go(k)}
 const train=(i,j)=>{
  main.innerHTML='<div id="dialogs" class="solo66"></div>'
  open(main.firstChild,{...opts,partner:i,goal:j,back:()=>go('practice')})
 }
 function go(k){
  el.dataset.view=k;mode=k;nav.classList.remove('show66');el.querySelector('.top66 b').textContent=pages[k]
  for(const b of nav.children)b.setAttribute('aria-pressed',String(b.dataset.room===k))
  if(k!=='practice'){
   main.innerHTML='<div id="circle65"></div>'
   parent.openField?.(main.firstChild,t,k);return
  }
  main.innerHTML='<div class="select66"><h3>'+t('با کی تمرین کنیم؟','Pick a partner','С кем поговорим?')+'</h3><div>'+people.map((p,i)=>'<button data-choose="'+i+'">'+photo(i)+p[0]+'</button>').join('')+'</div><h3>'+t('هدف مکالمه','Choose a topic','Тема')+'</h3><select>'+people.map(p=>'<option>'+p[opts.fa?3:4]+'</option>').join('')+'</select><button class="begin66">▶　'+t('شروع','Start','Начать')+'</button></div>'
  let picked=0
  const choose=i=>{picked=i;main.querySelectorAll('[data-choose]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
  main.querySelectorAll('[data-choose]').forEach((b,i)=>b.onclick=()=>choose(i))
  choose(0)
  main.querySelector('.begin66').onclick=()=>train(picked,main.querySelector('select').selectedIndex)
 }
 window.fieldBack=()=>{
  if(!el.isConnected)return false
  if(nav.classList.contains('show66'))nav.classList.remove('show66')
  else if(main.querySelector('#dialogs'))go('practice')
  else if(main.querySelector('.message65'))go('friends')
  else if(mode!=='league')go('league')
  else return false
  return true
 }
 const quest=window.G62?.begin()
 if(quest){mode='practice';train(quest.person,quest.person)}
 else go('league')
}
