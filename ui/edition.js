export function edition(){
 const t=(fa,en,ru)=>window.miraRU?ru:window.miraText?.(en,lang==='fa'?fa:en)??(lang==='fa'?fa:en)
 const teaching=(fa,en)=>window.miraLesson?.(fa,en)??(lang==='fa'?fa:en)
 const esc=s=>HMX.esc(String(s))
 const season=x=>LPC.chapter(x.chapter)?.season
 function modal(title,html){
  const d=document.createElement('dialog')
  d.className='edition68';d.setAttribute('translate','no')
  d.innerHTML='<div class="top68"><button aria-label="Close">×</button><b>'+esc(title)+'</b></div>'+html
  d.querySelector('button').setAttribute('aria-label',t('بستن','Close','Закрыть'))
  d.querySelector('button').onclick=()=>d.close()
  d.onclose=()=>{d.querySelector('audio')?.pause();d.remove()}
  document.body.append(d);d.showModal();return d
 }
 function summary(sid){
  const lv=LPC.tree().levels.find(l=>l.seasons.some(s=>s.id===sid))
  const se=lv.seasons.find(x=>x.id===sid)
  const list=LPC.all().filter(x=>season(x)===sid)
  const groups=[[['S'],t('داستان‌ها','Stories','Рассказы')],[['W','B'],t('واژگان','Vocabulary','Слова')],[['V'],t('گفتار','Speaking','Речь')],[['E','C','G','X','R'],t('ارزیابی','Checkpoints','Проверки')]]
  groups.unshift([[...new Set(list.map(x=>x.sub))].filter(k=>!groups.some(([a])=>a.includes(k))),t('مباحث اصلی','Core topics','Темы')])
  modal(t('در این فصل','Inside the chapter','В этой главе'),'<article><small>'+esc(lv.def.cefr)+'</small><h2>'+esc(HMX.S(se.def.t||se.id))+'</h2><progress value="'+list.filter(x=>x.completed).length+'" max="'+list.length+'"></progress></article>'+groups.map(([tags,name])=>{
   const a=list.filter(x=>tags.includes(x.sub))
   return a.length?'<section><h3>'+name+' · '+a.length+'</h3>'+a.map(x=>'<span dir="ltr">'+(x.completed?'✓ ':'')+esc(x.title.ru)+'</span>').join('')+'</section>':''
  }).join(''))
 }
 window.route68=id=>{
  const list=LPC.all(),target=list.find(x=>x.id===id),first=M63.first(list)
  if(!target)return
  if(target.completed||first?.id===id){homeView('map');window.__mqOpen=season(target);draw();M63.open(id);return}
  window.target68=id;homeView('map');window.__mqOpen=season(target);draw()
  const box=document.querySelector('.hm-mp'),node=document.querySelector('[data-node68="'+id+'"]')
  const lv=LPC.tree().levels.find(l=>l.seasons.some(s=>s.id===season(target)))
  const title=HMX.S(lv.seasons.find(s=>s.id===season(target)).def.t)
  const msg=document.createElement('div')
  msg.className='lock68'
  msg.innerHTML='<b>'+esc(lv.def.cefr+' · '+title+' / '+target.title.ru)+'</b><p>'+t('این داستان قفل است. ابتدا مرحله‌های قبل را به ترتیب بگذران.','Locked. Finish preceding stages in order.','Закрыто. Сначала пройдите предыдущие уроки.')+'</p><button>'+t('ادامه از','Continue from','Продолжить')+' · '+esc(first?.title.ru||'')+'</button>'
  box?.prepend(msg);if(node)node.setAttribute('aria-disabled','true')
  msg.querySelector('button').onclick=()=>{window.target68=null;window.__mqOpen=first&&season(first);homeView('map')}
  node?.classList.add('pin68')
  setTimeout(()=>{if(node?.isConnected)node.scrollIntoView({block:'center',behavior:'smooth'});window.target68=null},480)
 }
 const lyrics=[
 ['До́брое у́тро, Москва́!','صبح بخیر، مسکو!','Good morning, Moscow!','у́тро','ве́чер'],
 ['Со́лнце в моём окне́.','آفتاب در پنجره‌ام است.','Sunlight in my window.','окне́','го́роде'],
 ['Я выхожу́ из до́ма,','از خانه بیرون می‌آیم،','I step out of the house,','до́ма','па́рка'],
 ['Ты улыба́ешься мне.','تو به من لبخند می‌زنی.','You smile at me.','мне','ей'],
 ['Шаг за ша́гом вперёд,','قدم‌به‌قدم به پیش،','Step by step, onward,','вперёд','наза́д'],
 ['Го́род со мно́й поёт.','شهر با من می‌خواند.','The city sings with me.','поёт','идёт'],
 ['Ка́ждый день я учу́','هر روز یاد می‌گیرم','Every day I learn','день','год'],
 ['Сло́во, что я люблю́.','واژه‌ای را که دوست دارم.','A word I love.','люблю́','пишу́']]
 function finishStation(route){
  const id='studio74-'+route
  if(!LPC.lesson(id))return
  const fresh=!LPC.state(id).completed
  LPC.setDone(id,true);homeView('map')
  if(fresh)M63.lessonWin(id)
 }
 let opening=false
 window.studio74=async mode=>{
  if(opening||document.querySelector('.edition68[open]'))return
  P66.prime()
  if(mode==='winter'||mode==='snow')return song(mode)
  opening=true
  try{
   const {studio}=await import('./ui/cinema.js')
   studio({modal,music:()=>song(),lang,ru:window.miraRU,profile:P66.get,save:P66.save,finish:finishStation,mode,tone:P66.tone,
    earn:key=>P66.earn('quest',key),learn:(word,m)=>{if(!lbHas(word))lbAdd(word,m)},
    say:word=>{if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang='ru-RU';speechSynthesis.speak(u)}}})
  }catch(err){console.error(err);modal('Mira Studio','<p>'+t('اتصال را بررسی کن','Check your connection','Проверь соединение')+'</p>')}
  finally{opening=false}
 }
 function song(route){
  const d=modal(t('استودیوی میرا','Mira Studio','Студия Мира'),'<div class="stage69"></div>')
  d.classList.add('music76')
  const box=d.lastChild,urls=[],R=window.SpeechRecognition||window.webkitSpeechRecognition
  let activeAudio,frame,rec,sound,seq=0
  const stop=()=>{seq++;cancelAnimationFrame(frame);activeAudio?.pause();rec?.abort();rec=null;window.speechSynthesis?.cancel()}
  d.addEventListener('close',()=>{stop();urls.forEach(s=>URL.revokeObjectURL(s));sound?.close()})
  function fx(i){
   try{
    sound??=new AudioContext()
    const o=sound.createOscillator(),g=sound.createGain(),now=sound.currentTime
    o.frequency.value=400+i*115;g.gain.setValueAtTime(.055,now);g.gain.exponentialRampToValueAtTime(.0001,now+.32)
    o.connect(g).connect(sound.destination);o.start();o.stop(now+.33)
   }catch{}
  }
  const $=s=>box.querySelector(s)
  const file=f=>{const u=URL.createObjectURL(f);urls.push(u);return u}
  function library(){
   stop()
   urls.splice(0).forEach(s=>URL.revokeObjectURL(s))
   box.innerHTML='<article class="song68"><small>01 · '+t('کارائوکه','Karaoke','Караоке')+'</small><h2>Снежинку</h2><a href="https://deti-online.com/pesni/novogodnie/iz-filmov/snezhinka/" target="_blank" rel="noopener noreferrer">'+t('صفحهٔ ترانه ↗','Song page ↗','Страница песни ↗')+'</a></article><details><summary>'+t('تمرین با فایل‌های خودم','Practice with my files','Мои файлы')+'</summary><form></form></details><button class="demo69">03　·　Утро в Москве　▷<small>'+t('تمرین نمونه با موسیقی بی‌کلام میرا','Mira instrumental demo','Минус · тренировка')+'</small></button>'
   box.insertAdjacentHTML('afterbegin','<button class="home74">‹　Mira Studio</button>')
   $('.home74').onclick=()=>{d.close();window.studio74()}
   d.back74=()=>{if($('.home74'))$('.home74').click();else if($('.back69'))$('.back69').click();else return false;return true}
   const first=$('.song68')
   first.insertAdjacentHTML('afterend','<article class="song68 winter71"><small>02 · '+t('کارائوکه','Karaoke','Караоке')+'</small><h2>Кабы не было зимы</h2><button class="snow70">▷　'+t('پخش و شروع تمرین','Play and practice','Слушать и учиться')+'</button><output role="status"></output></article>')
   const winter=$('.winter71 button')
   winter.onclick=async()=>{
    winter.disabled=true
    const note=$('.winter71 output')
    note.textContent='…'
    try{
     const response=await fetch('ui/winter71.json')
     if(!response.ok)throw Error()
     const cues=await response.json()
     if(winter.isConnected&&d.open)play(cues,'ui/winter71.mp3','ui/winter71-minus.mp3',false,cues)
    }catch{note.textContent=t('اتصال را بررسی کن','Check your connection','Проверь соединение')}
    finally{winter.disabled=false}
   }
   first.insertAdjacentHTML('beforeend','<button class="snow70">▷　'+t('باز کردن بستهٔ تمرین','Open practice pack','Открыть урок')+'</button><input type="file" class="pack70" accept=".json" hidden><output role="status"></output>')
   const pick=$('.pack70'),snow=$('.snow70')
   const extra=document.createElement('button')
   extra.type='button';extra.textContent=snow.textContent;extra.onclick=()=>pick.click()
   $('details summary').after(extra)
   snow.textContent='▷　'+t('پخش و شروع تمرین','Play and practice','Слушать и учиться')
   snow.onclick=async()=>{
    snow.disabled=true
    const note=first.querySelector('output')
    note.textContent='…'
    try{
     const response=await fetch('ui/snow70.json')
     if(!response.ok)throw Error()
     const cues=await response.json()
     if(first.isConnected&&d.open)play(cues,'ui/snow-vocal.mp3','ui/snow-karaoke.mp3',false,cues)
    }catch{note.textContent=t('اتصال را بررسی کن','Check your connection','Проверь соединение')}
    finally{snow.disabled=false}
   }
   pick.onchange=async()=>{
    const pack=pick.files[0]
    if(!pack)return
    snow.disabled=true
    try{
     if(pack.size>24000000)throw Error()
     const {voice,back,cues}=JSON.parse(await pack.text())
     if(!Array.isArray(cues)||![32,34].includes(cues.length)||!cues.every((line,i)=>line.groups?.length&&line.groups.length<=20&&line.groups.every(g=>typeof g.w==='string'&&g.w.length<100&&Number.isFinite(g.minus)&&g.minus>=0&&g.minus<line.stop&&(Number.isFinite(g.at)&&g.at>=0&&g.at<line.end||g.at===undefined&&cues.length===34&&i>=10&&i<20))&&Number.isFinite(line.stop)&&(Number.isFinite(line.end)||cues.length===34&&i>=10&&i<20)))throw Error()
     const mp3=src=>file(new Blob([Uint8Array.from(atob(src),s=>s.charCodeAt(0))],{type:'audio/mpeg'}))
     if(d.open&&first.isConnected)play(cues,mp3(voice),mp3(back),false,cues)
    }catch{first.querySelector('output').textContent=t('بستهٔ تمرین معتبر نیست','Invalid practice pack','Ошибка файла')}
    finally{pick.value='';snow.disabled=false}
   }
   const form=$('form')
   for(const [i,label] of [t('با کلام','Vocals','С голосом'),t('بی‌کلام هم‌زمان','Aligned backing track','Синхронный минус'),t('متن زمان‌دار','Timed lyrics','Текст с метками')].entries()){
    const l=document.createElement('label');l.textContent=label
    const f=document.createElement('input');f.type='file';f.accept=i===2?'.lrc,.txt':'audio/*';f.required=true;l.append(f);form.append(l)
   }
   form.insertAdjacentHTML('beforeend','<small>'+t('زمان شروع هر سطر و هر گروه را مثل نمونه بده. واژه‌های پیوسته زیر یک زمان می‌آیند.','Set a time per group. Keep joined words under one timestamp.','Одна метка на группу слов.')+'</small><code dir="ltr">[00:05.00]Доброе &lt;00:05.70&gt;утро</code><button>▷ '+t('شروع','Start','Начать')+'</button><output></output>')
   form.onsubmit=async e=>{
    e.preventDefault()
    const [voice,back,text]=Array.from(form.querySelectorAll('input'),x=>x.files[0])
    try{
     if(text.size>300000)throw Error()
     const lines=[];let last=-1
     for(const row of (await text.text()).split(/\r?\n/)){
      const parts=[...row.matchAll(/[<\[](\d+):(\d{1,2}(?:\.\d+)?)[>\]]([^<\[]*)/g)]
      const groups=[]
      for(const [,m,s,w] of parts){
       if(!w.trim())continue
       const at=Number(m)*60+Number(s)
       if(at<=last||Number(s)>=60)throw Error()
       groups.push({at,w:w.trim()});last=at
      }
      if(groups.length)lines.push({groups,meaning:''})
     }
     if(!lines.length||lines.length>500)throw Error()
     if(d.open&&form.isConnected)play(lines,file(voice),file(back),false)
    }catch{form.querySelector('output').textContent=t('زمان‌ها و قالب متن را بررسی کن','Check timing and format','Проверь метки времени')}
   }
   $('.demo69').onclick=()=>{
    const lines=lyrics.map(([line,fa,en],i)=>{
     const chunks=line.replace(/ (в|из|за|со) /g,' $1~').split(' ')
     return {groups:chunks.map((w,j)=>({w:w.replace('~',' '),at:5+2.5*(i+j/chunks.length)})),meaning:teaching(fa,en)}
    })
    const button=$('.demo69')
    button.disabled=true
    fetch('ui/song.mp3').then(r=>r.blob()).then(blob=>{
     if(button.isConnected&&d.open){const url=file(blob);play(lines,url,url,true)}
    }).catch(()=>{button.disabled=false;button.textContent=t('تلاش دوباره','Retry','Повторить')})
   }
  }
  function play(raw,voice,back,demo,cues=null){
   stop()
   const vocal=raw.filter(l=>Number.isFinite(l.groups[0].at))
   // The vocal outro repeats two lines absent from the backing track. Older packs reuse their timestamps.
   const starts=new Set()
   const minus=cues?raw.filter(l=>{
    const at=l.groups[0].minus
    if(!Number.isFinite(at)||starts.has(at))return false
    starts.add(at)
    return true
   }).map(l=>({...l,end:l.stop,groups:l.groups.map(g=>({...g,at:g.minus}))})):raw
   const words=s=>s.toLowerCase().replace(/́/g,'').replace(/12/g,'двенадцать').match(/[а-яё]+(?:-[а-яё]+)*/g)||[]
   const normalize=w=>w.replaceAll('ё','е')
   const dict=new Map()
   for(const row of `а|اما|but
б бы|نشانهٔ شرط|would
бьют|ضربه می‌زنند|strike
в|در|in
вдаль|به دوردست|into the distance
вдруг|ناگهان|suddenly
вмиг|در یک لحظه|instantly
вокруг|اطراف|around
вот-вот|هر لحظه|any moment
всё|همه‌چیز|everything
входит|وارد می‌شود|enters
год|سال|year
дано|مقدر است|is destined
двенадцать|دوازده|twelve
дней|روزها|days
дом|خانه|house
если кабы|اگر|if
жар-птицей|مرغ آتشین|firebird
желай|آرزو کن|wish
желание|آرزو|wish
загадай загадывай|آرزو کن|make a wish
замрёт|بی‌حرکت می‌شود|will stand still
затихнет|آرام می‌شود|will go quiet
и|و|and
исполнит|برآورده می‌کند|will grant
когда|وقتی|when
ладони ладонь|کف دست|palm
любой|هر|any
мечталось|آرزویش را داشتی|dreamed of
мечте мечту|رویا|dream
молодой|جوان|young
надеждой|امید|hope
настанет|فرا می‌رسد|will arrive
не|نشانهٔ نفی|not
некрепко|به‌آرامی|loosely
новый новых|جدید|new
ночную|شبانه|nighttime
ночь|شب|night
о|دربارهٔ|about
обернётся|تبدیل می‌شود|will turn into
пока|تا وقتی|while
преддверии|آستانه|eve
приходит|می‌آید|comes
проси|بخواه|ask for
прочь|دور|away
растает|آب می‌شود|will melt
руке|دست|hand
с|با|with
свершиться|محقق شدن|come true
сжимай|بفشار|squeeze
синь|آبیِ آسمان|blue expanse
смотри|نگاه کن|look
снежинка снежинку|دانهٔ برف|snowflake
спрячь|پنهان کن|hide
старый|قدیمی|old
такая|چنین|such
твоей твою|مال تو|your
уж|برای تأکید|indeed
уходит|می‌رود|leaves
хрупкую|ظریف و شکننده|delicate
часы|ساعت|clock
что|که|that
чём|چه چیزی|what
это|این|this
было|بود|was
зимы|زمستان|winter
городах|شهرها|cities
сёлах|روستاها|villages
никогда|هرگز|never
знали|می‌دانستند|knew
мы|ما|we
этих|این‌ها|these
весёлых|شاد|joyful
кружила|می‌چرخید|was circling
малышня|بچه‌ها|little children
возле|نزدیک|near
снежной|برفی|snowy
бабы|پیکرهٔ زنانه در آدم‌برفی|snow woman
петляла|پیچ‌وتاب می‌خورد|wound around
лыжня|رد اسکی|ski track
этом|این|this
нет|وجود ندارد|there is no
секрета|راز|secret
от|از|from
жары|گرما|heat
устали|خسته شدند|got tired
надоело|خسته‌کننده شد|got tiresome
лето|تابستان|summer
пришла|آمد|came
к|به‌سوی|towards
нам|ما|us
метель|کولاک|blizzard
на|روی|on
денёк|یک روز کوتاه|a day
хотя|حداقل، همراه бы|at least with бы
снегирь|سهرهٔ سرخ|bullfinch
сел|نشست|landed
ель|درخت صنوبر|spruce
время|زمان|time
кутерьмы|هیاهو|commotion
новогодней|مربوط به سال نو|New Year’s
этой|این|this
спешил|عجله داشت|hurried
дед|پدربزرگ|grandfather
мороз|یخبندان|frost
через|از میان|across
ухабы|دست‌اندازها|bumps
лёд|یخ|ice
речке|رود کوچک|little river
замёрз|یخ زد|froze
доброе|خوب|good
утро|صبح|morning
москва|مسکو|Moscow
солнце|خورشید|sun
моём|مال من|my
окне|پنجره|window
я|من|I
выхожу|بیرون می‌روم|go out
из|از|from
дома|خانه|home
ты|تو|you
улыбаешься|لبخند می‌زنی|smile
мне|به من|to me
шаг шагом|قدم|step
за|پشت|after
вперёд|به جلو|forward
город|شهر|city
со|با|with
мной|من|me
поёт|می‌خواند|sings
каждый|هر|every
день|روز|day
учу|یاد می‌گیرم|learn
слово|واژه|word
люблю|دوست دارم|love`.split('\n')){
    const [keys,fa,en]=row.split('|')
    for(const k of keys.split(' '))dict.set(normalize(k),window.miraText?.('word:'+k,lang==='fa'?fa:en)??(lang==='fa'?fa:en))
   }
   const labels=[t('گوش کن','Listen','Слушай'),t('هم‌خوانی','Sing along','Подпевай'),t('بی‌کلام','Karaoke','Караоке'),t('از حفظ','Memory','Наизусть')]
   const title=demo?'Утро в Москве':raw.length===34?'Кабы не было зимы':voice.includes('snow-')||raw.length===32?'Снежинку':'Караоке'
   const first=l=>l.groups[0].at
   const clock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')
   let phase=0,lines=vocal,i=0,current=-1,part=-2,A=null,B=null,attempt=0,heard='',finish=false
   const session=seq
   box.innerHTML='<div class="deck71"><audio preload="metadata"></audio><nav>'+labels.map((v,j)=>'<button data-phase="'+j+'"><i>0'+(j+1)+'</i>'+v+'</button>').join('')+'</nav><div class="sky71"><div class="vinyl71"></div><div><b dir="ltr">'+title+'</b><small class="count71" dir="ltr"></small></div></div><section dir="ltr"></section><div class="lex71" hidden></div><div class="time71" dir="ltr"><output></output><input type="range" min="0" max="1" value="0" step=".01" aria-label="Время"><output></output></div><div class="transport71" dir="ltr"><button>−5</button><button>◀</button><button class="play71">▶</button><button>▶</button><button>+5</button></div><div class="loop71" dir="ltr"><button>A</button><button>B</button><button>↻ '+t('همین سطر','Line','Строка')+'</button><button>×</button></div><div class="rate71" dir="ltr"><output>1×</output><input type="range" min=".5" max="1.25" step=".05" value="1" aria-label="Темп"><button type="button" class="reset72">↺ 1×</button><input aria-label="Цвет" type="color" value="#ffad49"></div><div role="status" class="status69"></div><button hidden class="next69"></button><button class="back69">'+t('فهرست ترانه‌ها','Tracks','Песни')+'</button></div>'
   const a=activeAudio=$('audio'),stage=$('section'),lex=$('.lex71'),msg=$('.status69'),next=$('.next69'),seek=$('.time71 input'),speed=$('.rate71 input'),toggle=$('.play71')
   const all=s=>[...box.querySelectorAll(s)],phases=all('[data-phase]'),transport=all('.transport71 button'),loop=all('.loop71 button')
   if(route&&((route==='winter'&&raw.length===34)||(route==='snow'&&raw.length===32))){
    const test=document.createElement('button')
    test.textContent=t('تمرین مسیر','Path practice','Практика')+'　›'
    $('.back69').before(test)
    test.onclick=()=>{
     a.pause();abort()
     const items=route==='winter'?[['Кабы не было …','зимы','лето'],['В городах и …','сёлах','дома']]:[['Когда в дом входит год …','молодой','старые'],['Пока часы двенадцать …','бьют','идёт']]
     function ask(j){
      const [q,right,wrong]=items[j]
      const task=modal('Mira Studio','<h2 dir="ltr">'+q+'</h2>'+[right,wrong].sort(()=>Math.random()-.5).map(x=>'<button data-answer>'+x+'</button>').join(' '))
      task.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
       const ok=b.textContent===right;P66.tone(ok)
       if(!ok){
        b.disabled=true;b.style.background='#9e3046'
        const why=route==='winter'?['не было + Р. п. · зима → зимы','в + П. п. мн. ч. · города → городах, сёла → сёлах']:['год · он → молодой (ед. ч.)','часы · они → бьют (мн. ч.)']
        b.parentElement.insertAdjacentHTML('beforeend',C87.simple(q,right,b.textContent,why[j]));return
       }
       task.close();if(j===0)ask(1);else{d.close();finishStation(route)}
      })
     }
     ask(0)
    }
   }
   const limit=()=>Number.isFinite(a.duration)?a.duration:0
   const end=j=>lines[j].end??(lines[j+1]?first(lines[j+1]):limit())
   const last=()=>phase===3
   const valid=()=>d.open&&session===seq&&a.isConnected
   const retry=t('دوباره بخوان','Sing again','Спой ещё раз')
   const prompt=t('با هدفون بخوان. تشخیص گفتار مرورگر ممکن است آنلاین باشد.','Use headphones. Voice may be processed online.','Надень наушники. Распознавание может работать онлайн.')
   function abort(){
    attempt++;clearTimeout(timer);const r=rec;rec=null
    if(r)try{r.abort()}catch{}
    a.pause();window.speechSynthesis?.cancel()
   }
   let timer
   function tell(s){msg.textContent=s}
   function display(j){
    current=j;part=-2
    const l=lines[j],line=k=>esc(lines[k]?.groups.map(g=>g.w).join(' ')||'')
    if(last()){
     stage.innerHTML='<small>'+t('بدون متن','From memory','По памяти')+'</small><h2 class="blind71"></h2>'
     return
    }
    const cells=l.groups.map((g,k)=>'<span data-group="'+k+'">'+g.w.split(/\s+/).map(w=>'<button data-word>'+esc(w)+'</button>').join(' ')+'</span>').join(' ')
    stage.innerHTML='<small>'+line(j-1)+'</small><h2>'+cells+'</h2><div dir="auto">'+esc(l.meaning??teaching(l.fa||'',l.en||''))+'</div><small>'+line(j+1)+'</small>'
   }
   function paint(x){
    seek.value=x;$('.time71 output').textContent=clock(x)
    seek.style.setProperty('--pos',(100*x/(limit()||1))+'%')
    const j=last()?i:Math.max(0,lines.findLastIndex(l=>first(l)<=x))
    if(j!==current)display(j)
    const l=lines[j],k=x>=end(j)?-1:l.groups.findLastIndex(g=>g.at<=x)
    const start=x>=end(j)?lines[j+1]&&first(lines[j+1]):first(l)
    const label=(j+1)+' / '+lines.length+(k<0&&start>x?'　·　'+Math.ceil(start-x)+' s':'')
    if($('.count71').textContent!==label)$('.count71').textContent=label
    if(part!==k&&!last()){part=k;all('[data-group]').forEach((el,n)=>el.classList.toggle('beam69',k===n))}
   }
   function tick(){
    if(!valid()||a.paused)return
    if(last()&&a.currentTime>=end(i)){stopLine();return}
    if(!last()&&B!=null&&a.currentTime>=B)a.currentTime=A
    paint(a.currentTime);frame=requestAnimationFrame(tick)
   }
   function begin(){
    if(!last())next.hidden=true
    lex.hidden=true;window.speechSynthesis?.cancel()
    a.playbackRate=+speed.value
    a.play().catch(e=>{if(valid()&&e.name!=='AbortError'){abort();tell(t('دکمهٔ پخش را بزن','Press play','Нажми ▶'))}})
   }
   function jumping(x){
    if(last()||!limit())return
    const z=Math.max(0,Math.min(limit(),x))
    if(B!=null&&(z<A||z>=B))range(null,null)
    lex.hidden=true;next.hidden=true;window.speechSynthesis?.cancel();a.currentTime=z;paint(z)
   }
   function range(from,to){
    A=from;B=to
    loop[0].textContent='A'+(A!=null?' '+clock(A):'')
    loop[1].textContent='B'+(B!=null?' '+clock(B):'')
    loop[1].disabled=A==null
    $('.loop71').classList.toggle('on71',B!=null)
    if(B!=null){jumping(A);begin()}
   }
   loop[0].onclick=()=>range(a.currentTime,null)
   loop[1].onclick=()=>a.currentTime>A+.24?range(A,a.currentTime):tell(t('پایان باید بعد از شروع باشد','Set B after A','B должно быть после A'))
   loop[2].onclick=()=>range(first(lines[current]),end(current))
   loop[3].onclick=()=>range(null,null)
   seek.oninput=()=>jumping(+seek.value)
   speed.oninput=()=>{a.defaultPlaybackRate=a.playbackRate=+speed.value;$('.rate71 output').textContent=speed.value+'×'}
   const reset=$('.reset72')
   reset.title=t('بازنشانی سرعت','Reset speed','Сбросить скорость')
   reset.setAttribute('aria-label',reset.title)
   reset.onclick=()=>{speed.value='1';speed.oninput()}
   speed.setAttribute('aria-label',t('سرعت','Speed','Темп'))
   seek.setAttribute('aria-label',t('زمان','Time','Время'))
   $('input[type=color]').setAttribute('aria-label',t('رنگ','Colour','Цвет'))
   $('input[type=color]').oninput=e=>box.style.setProperty('--beam',e.target.value)
   transport.forEach((b,k)=>b.onclick=()=>{
    if(k===2){
     if(last()){if(rec){abort();tell(retry);toggle.textContent='●'}else testLine();return}
     if(a.paused)begin();else a.pause()
    }else if(!last()){
     if(k===0||k===4)jumping(a.currentTime+(k===0?-5:5))
     else jumping(first(lines[Math.min(lines.length-1,Math.max(0,current+(k===1?-1:1)))]))
    }
   })
   stage.onclick=e=>{
    const button=e.target.closest('[data-word]')
    if(!button||last())return
    a.pause()
    const word=words(button.textContent)[0]
    if(!word)return
    const meaning=dict.get(normalize(word))||lbDictOf(word)||'—'
    lex.hidden=false
    lex.innerHTML='<strong dir="ltr">'+esc(word)+'</strong><span dir="auto">'+esc(meaning)+'</span><button>▷ '+t('تلفظ','Listen','Слушать')+'</button><button>＋ '+t('لایتنر','Leitner','Карточки')+'</button>'
    const [hear,save]=all('.lex71 button')
    hear.textContent='▷ '+t('تلفظ','Pronounce','Произнести');hear.onclick=()=>say(word)
    save.onclick=()=>{if(!lbHas(word))lbAdd(word,meaning==='—'?'':meaning);save.textContent='✓ '+t('ذخیره شد','Saved','Сохранено');save.disabled=true}
    if(lbHas(word))save.onclick()
   }
   function mark(final){
    const target=words(lines[i].groups.map(g=>g.w).join(' ')),got=words(heard)
    const L=target.length,N=got.length
    const dp=Array.from({length:L+1},()=>Array(N+1).fill(0))
    for(let r=1;r<=L;r++)for(let c=1;c<=N;c++)
     dp[r][c]=normalize(target[r-1])===normalize(got[c-1])?1+dp[r-1][c-1]:Math.max(dp[r-1][c],dp[r][c-1])
    const ok=new Set(),extra=[]
    let r=L,c=N
    while(c){
     if(r&&normalize(target[r-1])===normalize(got[c-1])){ok.add(--r);c--}
     else if(r&&dp[r-1][c]>=dp[r][c-1])r--
     else extra.unshift(got[--c])
    }
    $('.blind71').innerHTML=target.map((w,k)=>ok.has(k)?'<span class="yes71">'+esc(w)+'</span>':final?'<span class="miss69">'+esc(w)+'</span>':'<span>•••</span>').join(' ')+extra.map(w=>'<del class="miss69">'+esc(w)+'</del>').join(' ')
    return ok.size===L&&N===L
   }
   function result(){
    if(!valid()||finish||!last())return
    finish=true;clearTimeout(timer);rec=null;toggle.textContent='●'
    if(!heard.trim()){tell(t('صدایی تشخیص داده نشد. دوباره بخوان.','No speech detected. Retry.','Не слышно. Повтори.'));return}
    const passed=mark(true);fx(passed?3:0)
    if(!passed){tell(retry);return}
    tell('✓　'+(i+1)+' / '+lines.length)
    if(i===lines.length-1){
     tell(t('تمام سطرها را از حفظ خواندی!','All lines passed!','Все строки пройдены!'))
     if(demo||cues){const key=demo?'song68':raw.length===34?'winter71':'snow70',p=P66.get();p[key]=true;P66.save(p);P66.earn('quest',key)}
     toggle.disabled=true;return
    }
    next.hidden=false;next.textContent=t('سطر بعد','Next line','Следующая строка')
    next.onclick=()=>{next.hidden=true;i++;testLine()}
   }
   function stopLine(){
    a.pause()
    if(!rec)return
    clearTimeout(timer)
    timer=setTimeout(()=>{if(valid()&&rec){const old=rec;result();old.abort()}},2400)
    try{rec.stop()}catch{result()}
   }
   function testLine(){
    abort();next.hidden=true;finish=false;heard=''
    if(!R){tell(t('این مرورگر تشخیص گفتار ندارد. مرحلهٔ آخر به میکروفون و تشخیص روسی نیاز دارد.','Russian speech recognition required.','Нужно распознавание русской речи.'));return}
    display(i);mark(false)
    const id=attempt
    const fail=()=>{abort();toggle.textContent='●';tell(t('میکروفون، اجازهٔ دسترسی و اتصال را بررسی کن.','Check mic permission and connection.','Проверь микрофон и соединение.'))}
    try{
     const r=rec=new R()
     const fresh=()=>valid()&&id===attempt&&rec===r
     r.lang='ru-RU';r.continuous=true;r.interimResults=true
     toggle.textContent='■';tell('●　…')
     r.onstart=()=>{
      if(!fresh())return
      a.currentTime=Math.max(0,first(lines[i])-.75);tell('●　'+t('بخوان','Sing','Пой'));begin()
     }
     r.onresult=e=>{
      if(!fresh())return
      heard=Array.from(e.results,x=>x[0].transcript).join(' ');mark(false)
     }
     r.onerror=()=>{if(fresh())fail()}
     r.onend=()=>{if(fresh()){a.pause();result()}}
     r.start()
    }catch{fail()}
   }
   function mode(n,autoplay){
    abort();range(null,null);phase=n;current=-1;next.hidden=lex.hidden=true
    phases.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===phase)))
    lines=n<2?vocal:minus
    transport.forEach((b,k)=>b.disabled=last()&&k!==2)
    toggle.textContent=last()?'●':'▶'
    seek.disabled=last();$('.loop71').hidden=last()
    tell(last()?prompt:n===2&&raw.length!==vocal.length?t('بند دوم فقط در تمرین بی‌کلام است.','Verse two is instrumental only.','Второй куплет только под минус.'):t('برای معنی و لایتنر روی واژه بزن','Tap a word to study it','Нажми на слово'))
    const src=n<2?voice:back
    const start=last()?Math.max(0,first(lines[i])-.75):0
    function ready(){
     if(!valid()||phase!==n)return
     if(first(lines.at(-1))>=limit()){tell(t('زمان متن را بررسی کن','Check timing','Проверь время'));return}
     seek.max=limit();$('.time71 output:last-child').textContent=clock(limit())
     a.currentTime=start;paint(start)
     if(last()){mark(false);toggle.disabled=false}
    }
    a.onloadedmetadata=ready
    if(a.getAttribute('src')!==src)a.src=src
    else if(a.readyState)ready()
    paint(start)
    if(last()){mark(false);toggle.disabled=!a.readyState}
    if(autoplay&&!last())begin()
   }
   a.onplay=()=>{box.classList.add('playing69');toggle.textContent=last()?'■':'Ⅱ';cancelAnimationFrame(frame);tick()}
   a.onpause=()=>{box.classList.remove('playing69');if(!last())toggle.textContent='▶'}
   a.ontimeupdate=()=>{if(!last()||!a.paused)paint(a.currentTime)}
   a.onended=()=>{
    if(!valid())return
    if(last()){stopLine();return}
    if(B!=null){a.currentTime=A;begin();return}
    next.hidden=false;next.textContent=labels[phase+1];next.onclick=()=>mode(phase+1,true)
   }
   a.onerror=()=>{if(valid()){abort();tell(t('فایل صوتی در دسترس نیست','Audio unavailable','Ошибка аудио'))}}
   phases.forEach((b,n)=>b.onclick=()=>mode(n,true))
   $('.back69').onclick=()=>{abort();library()}
   mode(0,true)
  }
  library()
  if(route)$(route==='winter'?'.winter71 button':'.snow70').click()
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-summary68],[data-song68]')
  if(!b)return
  e.preventDefault();e.stopPropagation()
  if(b.hasAttribute('data-song68'))window.studio74();else summary(b.dataset.summary68)
 })
 function offline(){
  document.documentElement.classList.toggle('offline68',!navigator.onLine)
  if(navigator.onLine)return
  document.querySelectorAll('dialog[open]').forEach(d=>d.close())
  if(document.querySelector('#bn [data-bn=notes]')&&!document.querySelector('#bn [data-bn=notes].on'))document.querySelector('#bn [data-bn=notes]').click()
 }
 window.addEventListener('online',offline)
 window.addEventListener('offline',offline)
 document.addEventListener('DOMContentLoaded',()=>setTimeout(offline,800))
 new MutationObserver(()=>{if(!navigator.onLine&&document.querySelector('.nh,.hm-mp,.me66,#square66,.v6-tools'))offline()}).observe(document.documentElement,{subtree:true,childList:true})
 document.addEventListener('click',e=>{
  if(navigator.onLine)return
  if(e.target.closest('[data-bn]:not([data-bn=notes]),[data-song68],[data-hm=home],[data-hm=continue],[data-hm=lesson],[data-screen],[data-journey],.nh-cta,[data-t="90"],[data-piece]')){
   e.preventDefault();e.stopImmediatePropagation();offline()
  }
 },true)
}
