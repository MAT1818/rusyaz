export function edition(){
 const t=(fa,en,ru)=>window.miraRU?ru:lang==='fa'?fa:en
 const esc=s=>HMX.esc(String(s))
 const season=x=>LPC.chapter(x.chapter)?.season
 function modal(title,html){
  const d=document.createElement('dialog')
  d.className='edition68';d.setAttribute('translate','no')
  d.innerHTML='<div class="top68"><button aria-label="Close">×</button><b>'+esc(title)+'</b></div>'+html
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
 function song(){
  const d=modal(t('استودیوی میرا','Mira Studio','Студия Мира'),'<div class="stage69"></div>')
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
   box.innerHTML='<article class="song68"><small>01 · КАРАОКЕ</small><h2>Снежинку</h2><a href="https://deti-online.com/pesni/novogodnie/iz-filmov/snezhinka/" target="_blank" rel="noopener noreferrer">'+t('صفحهٔ ترانه ↗','Song page ↗','Страница песни ↗')+'</a></article><details><summary>'+t('تمرین با فایل‌های خودم','Practice with my files','Мои файлы')+'</summary><form></form></details><button class="demo69">02　·　Утро в Москве　▷<small>'+t('تمرین نمونه با موسیقی بی‌کلام میرا','Mira instrumental demo','Минус · тренировка')+'</small></button>'
   const first=$('.song68')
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
     if(!Array.isArray(cues)||cues.length!==32||!cues.every((line,i)=>line.groups?.length&&line.groups.length<=20&&line.groups.every(g=>typeof g.w==='string'&&g.w.length<100&&Number.isFinite(g.at)&&Number.isFinite(g.minus)&&g.at>=0&&g.minus>=0&&g.at<line.end&&g.minus<line.stop)&&Number.isFinite(line.end)&&Number.isFinite(line.stop)&&(!i||line.groups[0].at>=cues[i-1].end)))throw Error()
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
     return {groups:chunks.map((w,j)=>({w:w.replace('~',' '),at:5+2.5*(i+j/chunks.length)})),meaning:t(fa,en,'')}
    })
    const button=$('.demo69')
    button.disabled=true
    fetch('ui/song.mp3').then(r=>r.blob()).then(blob=>{
     if(button.isConnected&&d.open){const url=file(blob);play(lines,url,url,true)}
    }).catch(()=>{button.disabled=false;button.textContent=t('تلاش دوباره','Retry','Повторить')})
   }
  }
  function play(lines,voice,back,demo,cues=null){
   const vocal=lines
   const backing=cues?.map(l=>({...l,end:l.stop,groups:l.groups.map(g=>({...g,at:g.minus}))}))
   stop()
   let phase=0,index=0,current=-1,step=0,passed=false,live=null,finished=false
   const session=seq
   box.innerHTML='<div class="orb69"><b>М</b></div><div class="cue70" dir="ltr"></div><b class="phase69"></b><progress max="3"></progress><audio></audio><div class="controls69"><button type="button">▷</button><input type="range" min=".55" max="1.25" step=".05" value="1" aria-label="Темп"><output>1×</output><input aria-label="Цвет" type="color" value="#ffad49"></div><progress class="track69" max="1"></progress><section dir="ltr"></section><div class="status69" role="status"></div><button class="next69"></button><button class="back69">'+t('فهرست','Tracks','Треки')+'</button>'
   const a=box.querySelector('audio');a.preload='auto';activeAudio=a
   const msg=$('.status69'),next=$('.next69'),toggle=$('.controls69 button'),speed=$('input'),stage=$('section')
   $('.back69').onclick=library
   speed.oninput=()=>{a.playbackRate=+speed.value;$('output').textContent=speed.value+'×'}
   $('input[type=color]').oninput=e=>box.style.setProperty('--beam',e.target.value)
   const start=()=>{speed.oninput();a.play().catch(()=>{if(session===seq)msg.textContent=t('پخش را بزن','Press play','Нажми воспроизведение')})}
   toggle.onclick=()=>a.paused?start():a.pause()
   a.onerror=()=>{if(session===seq)msg.textContent=t('فایل صدا پخش نمی‌شود','Audio unavailable','Ошибка аудио')}
   a.onplay=()=>{toggle.textContent='Ⅱ';box.classList.add('playing69')}
   a.onpause=()=>{toggle.textContent='▷';box.classList.remove('playing69')}
   const norm=x=>x.toLowerCase().replace(/12/g,'двенадцать').replace(/ё/g,'е').replace(/[^а-я]/g,'')
   function show(i){
    current=i;step=-1
    const line=k=>esc(lines[k]?.groups.map(g=>g.w).join(' ')||'')
    stage.innerHTML='<small>'+line(i-1)+'</small><h2>'+lines[i].groups.map(g=>'<span>'+esc(g.w)+'</span>').join(' ')+'</h2><div dir="auto">'+esc(lines[i].meaning??t(lines[i].fa||'',lines[i].en||'',''))+'</div><small>'+line(i+1)+'</small>'
   }
   function tick(){
    if(session!==seq)return
    const time=a.currentTime
    if(a.duration)$('.track69').value=time/a.duration
    if(!a.paused){
     if(phase===2&&time>=(lines[index].end??lines[index+1]?.groups[0].at??a.duration)){a.pause();finishLine();return}
     const i=phase===2?index:Math.max(0,lines.findLastIndex(l=>l.groups[0].at<=time))
     if(i!==current)show(i)
     const k=time>=lines[i].end?-1:lines[i].groups.findLastIndex(g=>g.at<=time)
     const upcoming=lines[time>=lines[i].end?i+1:i]?.groups[0].at
     const cue=$('.cue70')
     const wait=k<0&&upcoming>time?Math.ceil(upcoming-time):0
     const label=wait?('◷　'+wait+' s'):((i+1)+' / '+lines.length)
     if(cue.textContent!==label)cue.textContent=label
     if(k!==step){
      step=k;stage.querySelectorAll('span').forEach((el,j)=>el.classList.toggle('beam69',j===k))
     }
    }
    frame=requestAnimationFrame(tick)
   }
   function check(heard){
    const words=norm(heard),missing=[]
    let cursor=0
    stage.querySelectorAll('span').forEach((el,j)=>{
     const val=norm(lines[index].groups[j].w),pos=words.indexOf(val,cursor)
     el.className=pos<0?'miss69':'beam69'
     if(pos<0)missing.push(el.textContent);else cursor=pos+val.length
    })
    passed=!missing.length&&words===norm(lines[index].groups.map(g=>g.w).join(' '))
    msg.textContent=passed?'✓ '+heard:t('تکرار کن','Repeat','Повтори')+' · '+(missing.join(' / ')||heard)
    fx(passed?3:0)
    if(passed){next.textContent=t('سطر بعد','Continue','Дальше');next.onclick=advance}
   }
   function sing(){
    if(!R||!$('.mic69')?.checked)return
    try{
     const r=rec=live=new R()
     let text=''
     r.lang='ru-RU';r.continuous=true
     r.onresult=e=>{text=Array.from(e.results,x=>x[0].transcript).join(' ')}
     r.onerror=()=>{text=''}
     r.onend=()=>{
      if(session!==seq||live!==r)return
      live=null;next.disabled=false
      if(text&&a.paused&&!next.hidden)check(text)
     }
     r.start()
    }catch{live=null}
   }
   function run(){
    finished=false
    lines=phase===2&&backing?backing:vocal
    cancelAnimationFrame(frame);next.hidden=true;toggle.disabled=false
    const labels=[t('گوش کن','Listen','Слушай'),t('همراهی کن','Sing along','Подпевай'),t('نوبت تو','Your turn','Твоя очередь')]
    $('.phase69').textContent=(phase+1)+' / 3　·　'+labels[phase]
    $('progress').value=phase+(phase===2?index/lines.length:0)
    msg.textContent=phase===2?t('با رنگ بخوان، سپس با میکروفون تکرار کن','Sing on cue, then repeat into the mic','Пой по цвету, затем повтори в микрофон'):demo?t('همراهی با ساز','Instrumental','Без вокала'):''
    if(phase===0||phase===2&&index===0){
     a.src=phase===2?back:voice
     a.defaultPlaybackRate=+speed.value
    }
    a.onloadedmetadata=()=>{
     if(lines.at(-1).groups.at(-1).at>=a.duration){a.pause();toggle.disabled=true;msg.textContent=t('زمان متن از آهنگ بلندتر است','Lyrics exceed track length','Текст длиннее трека');return}
     if(phase===2)a.currentTime=Math.max(0,lines[index].groups[0].at-.65)
    }
    a.currentTime=phase===2?Math.max(0,lines[index].groups[0].at-.65):0
    show(phase===2?index:0)
    if(phase===2){const opt=$('.mic69');if(opt)opt.parentElement.hidden=true;sing()}
    start();tick()
   }
   function advance(){
    if(++index<lines.length){fx(2);run();return}
    fx(4);$('progress').value=3;msg.textContent=t('تمرین تمام شد','Practice finished','Готово!')
    next.hidden=true
    if(demo||cues){const p=P66.get(),key=cues?'snow70':'song68';p[key]=true;P66.save(p);P66.earn('quest',key)}
   }
   function finishLine(){
    if(finished)return
    finished=true
    cancelAnimationFrame(frame);toggle.disabled=true
    next.hidden=false;passed=false
    if(live){
     const listening=live
     next.disabled=true
     try{live.stop()}catch{live=null;next.disabled=false}
     setTimeout(()=>{if(session===seq&&live===listening){live=null;listening.abort();next.disabled=false}},2300)
    }
    const retry=t('با میکروفون تکرار کن','Repeat with mic','Повтори в микрофон')
    const fallback=()=>{msg.textContent=t('تشخیص صدا در دسترس نیست. خودت مقایسه کن.','Speech unavailable. Self-check.','Нет распознавания. Самопроверка.');next.textContent=t('خودم بررسی کردم','Self-checked','Проверено');next.onclick=advance}
    if(!R||$('.mic69')&&!$('.mic69').checked){fallback();if(R)msg.textContent=t('خودت با متن مقایسه کن','Compare with the lyrics','Сравни с текстом');return}
    msg.textContent=t('تشخیص مرورگر ممکن است صدا را آنلاین پردازش کند.','Browser speech recognition may process audio online.','Распознавание голоса может работать онлайн.')
    next.textContent=retry
    next.onclick=()=>{
     if(passed){advance();return}
     try{
      const r=rec=new R();r.lang='ru-RU';next.disabled=true;msg.textContent='●　'+retry
      r.onerror=e=>{if(session!==seq)return;if(e.error==='no-speech')msg.textContent=retry;else fallback()}
      r.onend=()=>{next.disabled=false}
      r.onresult=e=>{
       if(session!==seq)return
       check(e.results[0][0].transcript)
      }
      r.start()
     }catch{next.disabled=false;fallback()}
    }
   }
   a.onended=()=>{
    if(session!==seq)return
    if(phase===2){finishLine();return}
    toggle.disabled=true;next.hidden=false;fx(phase+1)
    next.textContent=phase===0?t('همراه ترانه بخوان','Sing along','Подпевай'):t('شروع بی‌کلام','Start karaoke','Петь под минус')
    if(phase===1&&R){
     const opt=document.createElement('label')
     opt.innerHTML='<input class="mic69" type="checkbox"> '+t('هنگام خواندن با میکروفون بررسی کن. پردازش صدا ممکن است آنلاین باشد.','Check as I sing. Voice may be processed online.','Проверять пение с микрофоном. Возможна онлайн-обработка.')
     next.before(opt)
    }
    next.onclick=()=>{phase++;run()}
   }
   run()
  }
  library()
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-summary68],[data-song68]')
  if(!b)return
  e.preventDefault();e.stopPropagation()
  if(b.hasAttribute('data-song68'))song();else summary(b.dataset.summary68)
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
