// Attach to the lesson engine's actual decisions. Keep chat text inside the lesson frame.
export function wire(html){
  return html
    .replace('</head>','<link rel="stylesheet" href="scenery/mira.css"></head>')
    .replace('<span class="fl-qi">${IC.list}</span>','<span class="orb-slot" data-orb="quiz"></span>')
    .replace('<div class="fl-prz">${mx()}','<div class="fl-prz">')
    .replace('<div class="tgx-nm" data-ch="prof">','<div class="orb-slot" data-orb="chat"></div><div class="tgx-nm" data-ch="prof">')
    .replace('<div class="rcl-qh">','<div class="rcl-qh"><span class="orb-slot" data-orb="review"></span>')
    .replace('<div class="pl-brand"><img src="${LOGO}" alt="MADI"><b>MADI</b>', '<div class="pl-brand"><span class="orb-slot" data-orb="test"></span><b>МИРА</b>')
    .replace("function setTyping(v){typing=v;", "function setTyping(v){typing=v;if(chatOpen())window.MIRA_EYES?.chat(v?'wait':'reply');")
    .replace("FX=mkFX(R,txt,p);fixUI();shakeTip();","FX=mkFX(R,txt,p);fixUI();shakeTip();window.MIRA_EYES?.chat(R.r,FX.msg);")
    .replace("const ty=R.typo;mine.ok=1;", "const ty=R.typo;window.MIRA_EYES?.chat(ty?'typo':'ok',ty?.e);mine.ok=1;")
    .replace("msg:S(T.fxok)}:mkFX(R,v,p);fixUI()", "msg:S(T.fxok)}:mkFX(R,v,p);fixUI();if(FX.ok)window.MIRA_EYES?.chat('fixed')")
    .replace("if(!PLP.done&&!PLP.skipped&&tab!=100)plWelcome()", "if(!PLP.done&&!PLP.skipped&&tab!=100&&tab!=9&&!document.querySelector('.tgx'))plWelcome()")
    .replace("try{const M=m.w=='her'?MSG(m.pid,m.mi):RX[m.x];plSay(M[0],.8)", "try{const M=m.w=='her'?MSG(m.pid,m.mi):RX[m.x];window.MIRA_EYES?.speak(M[0]);plSay(M[0],.8)")
    .replace("plHook('cases',ok);","plHook('cases',ok);window.MIRA_EYES?.inline(b,ok);")
}
export function guide(){
  const storage=parent.lessonStore
  let off=storage.getItem('miraOff')==='1',hint,timeout
  const root=document.createElement('button')
  root.className='mira-guide'
  root.type='button'
  root.innerHTML=`<span class="orb-body"><svg viewBox="0 0 128 126" aria-hidden="true">
   <defs>
    <linearGradient id="mi-shell" x1=".2" y1="0" x2=".7" y2="1">
     <stop stop-color="#adc9f4"/><stop offset=".14" stop-color="#546a9a"/><stop offset=".35" stop-color="#2a3c67"/><stop offset=".77" stop-color="#111c3b"/><stop offset="1" stop-color="#465b85"/>
    </linearGradient>
    <linearGradient id="mi-chrome" x1="0" y1="0" x2=".4" y2="1">
     <stop stop-color="#fffadf"/><stop offset=".23" stop-color="#fbda95"/><stop offset=".51" stop-color="#a56d37"/><stop offset=".85" stop-color="#ffd487"/><stop offset="1" stop-color="#fff2c5"/>
    </linearGradient>
    <radialGradient id="mi-glass" cx=".35" cy=".09" r=".91">
      <stop stop-color="#364869"/><stop offset=".5" stop-color="#101c33"/><stop offset="1" stop-color="#03091b"/>
    </radialGradient>
    <linearGradient id="mi-led" x2="0" y2="1"><stop stop-color="#efffff"/><stop offset=".32" stop-color="#8cfff9"/><stop offset="1" stop-color="#12d7ec"/></linearGradient>
    <filter id="mi-light" x="-.7" y="-.7" width="2.4" height="2.4"><feGaussianBlur stdDeviation="3"/></filter>
   </defs>
   <ellipse class="orb-shadow" cx="64" cy="118" rx="34" ry="5" fill="#050e29" opacity=".27"/>
   <g class="orb-hull">
    <rect x="41" y="76" width="46" height="36" rx="17" fill="url(#mi-shell)" stroke="#97b1d5"/>
    <path d="M56 97l8 5 8-5" fill="none" stroke="#90fbff" stroke-width="3" stroke-linecap="round"/>
    <g class="orb-legs" fill="url(#mi-shell)" stroke="#91acd5" stroke-width="1.3">
     <rect x="34" y="102" width="24" height="16" rx="8" transform="rotate(-12 46 110)"/><rect x="70" y="102" width="24" height="16" rx="8" transform="rotate(12 82 110)"/>
     <path d="M40 113l12-2m24 0 12 2" stroke="#ffd486" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="orb-arm"><rect x="26" y="82" width="14" height="23" rx="7" fill="url(#mi-shell)" stroke="#b1cae9"/></g>
    <rect x="88" y="82" width="14" height="23" rx="7" fill="url(#mi-shell)" stroke="#b1cae9"/>
   </g>
   <g class="orb-head">
    <path d="M9 62C6 -11 122 -11 119 62" fill="none" stroke="url(#mi-shell)" stroke-width="8"/>
    <path d="M27 19Q64 -8 101 19" fill="none" stroke="#a9dcff" stroke-width="2"/>
    <path d="M24 21l8-6m64 0 8 6" stroke="#69ffff" stroke-width="5"/>
    <rect x="10" y="15" width="108" height="79" rx="33" fill="url(#mi-shell)" stroke="#99b7de" stroke-width="1.5"/>
    <g fill="url(#mi-shell)" stroke="#95b6e4" stroke-width="1.3"><rect x="3" y="39" width="17" height="38" rx="9"/><rect x="108" y="39" width="17" height="38" rx="9"/></g>
    <path stroke="#4cfbed" stroke-width="4" stroke-linecap="round" d="M9 50v15m110 0V50"/>
    <g class="orb-mask">
     <rect x="19" y="23" width="90" height="64" rx="24" fill="url(#mi-glass)" stroke="url(#mi-chrome)" stroke-width="3.3"/>
     <path d="M25 51Q24 28 46 28H81Q39 35 25 51" fill="#e1fcff" opacity=".18"/>
     <g class="orb-look">
      <g class="orb-lids">
       <g fill="#00ede8" filter="url(#mi-light)" opacity=".74"><rect x="37" y="41" width="20" height="24" rx="7"/><rect x="71" y="41" width="20" height="24" rx="7"/></g>
       <g fill="url(#mi-led)"><rect x="37" y="41" width="20" height="24" rx="7"/><rect class="orb-right" x="71" y="41" width="20" height="24" rx="7"/></g>
      </g>
      <path class="orb-smile" d="M36 56q10-19 21 0m14 0q11-19 21 0" fill="none" stroke="#69fff6" stroke-linecap="round" stroke-width="6"/>
      <path class="orb-brow" d="M37 39l17-5m20 0 17 5" stroke="#ffdb92" stroke-linecap="round" stroke-width="4"/>
      <path class="orb-cheek" d="M33 67h9m44 0h9" stroke="#ff919a" stroke-width="4" stroke-linecap="round"/>
      <path class="orb-mouth" d="M58 70q6 6 12 0" stroke="#87fdfb" stroke-width="3" stroke-linecap="round" fill="none"/>
      <g class="orb-eq" stroke="#89ffff" stroke-linecap="round" stroke-width="3"><path d="M54 70v4"/><path d="M59 68v8"/><path d="M64 67v10"/><path d="M69 68v8"/><path d="M74 70v4"/></g>
     </g>
    </g>
   </g>
   <g class="orb-pop" fill="#ffda79"><path d="M104 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM22 15l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g>
  </svg></span>`
  const tip=document.createElement('div')
  tip.className='mira-tip'
  tip.setAttribute('role','status')
  tip.hidden=true
  function close(){clearTimeout(talk);root.classList.remove('speaking');tip.hidden=true;root.setAttribute('aria-expanded','false');clearTimeout(timeout)}
  const repertoire={
   home:[
    'Поехали!|کمربندتو ببند، بریم!|Buckle up, let’s go!',
    'Привет, пилот!|سلام خلبان، مسیر با تو!|Hello, pilot!',
    'Я на связи!|آنتن‌هام روی موج روسی‌ان!|Tuned in to Russian!',
    'Разминка?|یه گرم‌کردن کوچولو؟|Tiny warm-up?',
    'Пять минут?|پنج دقیقه وقت داری؟ من پایه‌ام!|Got five minutes? I’m in!',
    'Я готова!|باتری من پره، تو چطوری؟|I’m charged. How about you?',
    'Давай вместе!|تو بخون، من تشویق می‌کنم!|You read, I cheer!',
    'Твой ход!|نوبت توئه، استاد!|Your move, chief!',
    'Снова вместе!|دلم برای تمرین دوتایی تنگ شده بود!|I missed our practice!',
    'Маленький шаг!|یه قدم کوچیکم حسابه!|Small steps count!',
    'Три, два, один…|شمارش معکوس رو شروع کردم!|Starting the countdown!',
    'Без спешки!|امروز با ریتم خودت برو.|Go at your own pace.'
   ],
   win:[
    'Точно!|وسط خال!|Bullseye!',
    'Браво!|یه تعظیم رباتی برات!|Take a robot bow!',
    'Красиво!|چه تمیز حلش کردی!|Nicely done!',
    'Вот так!|همینه، گرفتی چی شد!|You got it!',
    'Ура!|چراغام روشن شد!|You lit me up!',
    'Пять!|بزن قدش!|High five!',
    'Супер!|این یکی مزه داد!|That felt good!',
    'Есть!|یه تیک طلایی!|Gold check!',
    'Блестяще!|از چشمام برق پرید!|You made my eyes sparkle!',
    'Молодец!|لبخندم جا نمی‌شه!|My grin won’t fit!',
    'Верно!|آفرین به این دقت!|Nice precision!',
    'Класс!|یه دور پیروزی بزنیم؟|Victory lap?'
   ],
   retry:[
    'Ещё раз?|یه بار دیگه با هم؟|Another go together?',
    'Бывает!|منم گاهی به دیوار می‌خورم!|I bump into walls too!',
    'Не спеши.|این بار آروم‌تر بخون.|Read it slowly.',
    'Внимание!|ته کلمه رو دوباره ببین.|Check the ending.',
    'Попробуем?|بیا دو گزینه رو مقایسه کنیم.|Compare the choices.',
    'Я рядом.|من کنارتم، ادامه بده.|Right here with you.',
    'Пауза…|یه نفس، بعد دوباره.|Breathe, then retry.',
    'Подсказка?|دنبال سرنخ توی جمله بگرد.|Look for a clue in the sentence.',
    'Ничего!|اشتباه بخشی از تمرینه.|Mistakes are practice too.',
    'Смотри!|جواب درست رو یه بار بلند بخون.|Read the correction aloud.'
   ],
   finish:[
    'Победа!|پرچم رو بردم بالا!|Flag raised!',
    'Готово!|یه قدم نزدیک‌تر به مسکو!|One step closer to Moscow!',
    'Зачёт!|درست به خط پایان رسیدیم!|We crossed the line!',
    'Празднуем!|رقص پیروزی با من!|Victory dance on me!',
    'Отлично!|این لحظه رو یادت بمونه.|Remember this moment.',
    'Так держать!|قدم‌های کوچیک جمع می‌شن!|Small steps add up!',
    'Успех!|یه ستاره برای پشتکارت!|A star for persistence!',
    'Получилось!|انجامش دادی!|You did it!',
    'Финиш!|وقت یه کش‌وقوس کوچیکه.|Stretch break!',
    'Есть результат!|تلاشت نتیجه داد!|Your work paid off!'
   ],
   chat:[
    'Как дела?|از حالش بپرس.|Ask how they are.',
    'А ты?|حالا سؤال رو برگردون!|Ask them back!',
    'Почему?|دلیلش رو هم بپرس.|Ask why.',
    'Серьёзно?|با تعجب جواب بده!|Sound surprised!',
    'Расскажи ещё!|بگو بیشتر تعریف کنه.|Ask for more.',
    'Понятно!|یعنی متوجه شدم.|That means I see.',
    'А дальше?|بپرس بعدش چی شد؟|Ask what happened next.',
    'Интересно!|نشون بده کنجکاوی.|Show some curiosity.',
    'Например?|یه مثال بخواه.|Ask for an example.',
    'А у тебя?|حالا از خودش بپرس.|How about you?'
   ]
  }
  const cursor={}
  let lastCue=-Infinity
  function cue(group,display=true){
    if(off||!root.isConnected)return ''
    const list=repertoire[group],i=cursor[group]??Math.floor(Math.random()*list.length)
    cursor[group]=(i+1)%list.length
    const [ru,fa,en]=list[i].split('|'),phrase=window.miraRU?ru:ru+'  '+(lang==='fa'?fa:en)
    const n=i%6
    mood(group==='retry'?'peek':['wink','happy','star','wave','peek','happy'][n])
    if(!reduced.matches){
      const tilt=[-14,12,-7,15,-9,6][n],jump=[5,9,3,7,4,10][n]
      root.querySelector('.orb-body').animate([{}, {rotate:tilt+'deg',translate:'0 -'+jump+'px',scale:'1.045'},{rotate:-tilt*.46+'deg',translate:'0 1px',scale:'.98'},{}],{duration:570+n*55,easing:'ease-in-out'})
    }
    if(display&&tip.hidden&&performance.now()-lastCue>8500){
      lastCue=performance.now();speak(phrase);bubble(phrase,2200)
    }
    return phrase
  }

  function show(){
    land()
    if(!tip.hidden){close();if(place==='home'){playCount=Math.max(1,playCount);fly()}return}
    const fa=lang==='fa',home=root.closest('.nh'),info=home&&window.HMG()
    let advice=''
    if(info){
      const count=info.ruleDue+info.lbDue
      const minutes=Math.max(0,Math.ceil(info.goal-info.min))
      if(count)advice=fa?count+' مورد برای مرور داری. از حلقهٔ مرور شروع کن.':count+' items due. Tap the review ring to start.'
      else if(!info.placed)advice=fa?'اگه قبلاً روسی خوندی، تعیین سطح رو بزن. برای ادامهٔ آزمون دکمهٔ زیر رو بزن.':'Already know some Russian? Take the level test. Resume placement below.'
      else if(minutes)advice=fa?'تا هدف امروزت '+minutes+' دقیقه مونده. با دکمهٔ پخش درس بعدی رو باز کن.':minutes+' min left today. Press play for the next lesson.'
      else advice=document.querySelector('.nh-ct small')?.textContent

    }else if(place==='chat')advice=document.querySelector('#chtip:not([hidden]) span')?.innerText||document.querySelector('.tgx-rp')?.innerText||chatLine||(fa?'وقتی پیامت آماده شد بفرست، با هم چکش می‌کنیم.':'Send your reply when ready. I’ll help you check it.')
    else if(place==='test'||place==='review')advice=document.querySelector('.pl-fb,.rcl-fb')?.innerText||(fa?'وقت داری، سؤال رو یک بار دیگه بخون.':'Take a moment to reread the question.')
    else advice=hint?.()||document.querySelector('.fl-fb')?.innerText||document.querySelector('.fl-bub')?.innerText
    if(info)advice=cue('home',false)+' '+(advice||'')
    if(place==='chat'&&!chatLine)advice=cue('chat',false)
    speak(advice||'')
    if(!advice){mood('wink',900);return}
    bubble(advice,8500)
  }
  function bubble(advice,ms){
    clearTimeout(timeout)
    tip.textContent=advice
    if(place==='home'&&window.journey){
      tip.style.pointerEvents='auto'
      for(const [key,label] of [['go',journey.plan().label]]){
        const b=document.createElement('button')
        b.type='button';b.dataset.journey=key;b.textContent=label;b.onclick=close
        b.style.cssText='display:block;width:100%;font:inherit;font-weight:800;border:0;border-radius:10px;color:#0d2441;background:#ffda87;padding:6px;margin-top:6px'
        tip.append(b)
      }
    }
    tip.dir='auto'
    document.body.append(tip)
    tip.hidden=false
    root.setAttribute('aria-expanded','true')
    const r=root.getBoundingClientRect()
    tip.style.left=Math.max(12,Math.min(innerWidth-tip.offsetWidth-12,r.left+r.width/2-tip.offsetWidth/2))+'px'
    tip.style.top=(r.bottom+tip.offsetHeight+12<innerHeight?r.bottom+8:Math.max(8,r.top-tip.offsetHeight-8))+'px'
    timeout=setTimeout(close,ms)
  }
  root.onclick=show
  addEventListener('pointerdown',e=>{if(!root.contains(e.target)&&!tip.contains(e.target))close()},true)
  addEventListener('keydown',e=>{if(e.key==='Escape')close()})
  addEventListener('resize',close)
  addEventListener('scroll',close,{passive:true})
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  let place='',reset,talk,flight,canvas,chatLine='',lastFeedback,homeTimer,playCount=0
  function land(){
    cancelAnimationFrame(flight)
    canvas?.remove()
    canvas=null
    root.style.removeProperty('transform')
    root.classList.remove('flying')
  }
  function takeoff(){
    if(place!=='home'||off||reduced.matches||playCount)return
    if(document.querySelector('#splash,body.intro,.wn,dialog[open]')||document.hidden){
      homeTimer=setTimeout(takeoff,800)
      return
    }
    playCount++
    fly()
  }
  function fly(){
    if(reduced.matches||off||document.hidden||place!=='home'||!tip.hidden||!root.isConnected||
       document.querySelector('.tgx,#mall-ov,#plx,dialog[open]')||innerHeight<480)return
    land()
    const r=root.getBoundingClientRect()
    if(r.top<0||!r.width)return
    const x=r.left+r.width/2,y=r.top+r.height/2,sign=x>innerWidth/2?-1:1
    const distance=Math.min(244,innerWidth*.46),dip=Math.min(235,innerHeight*.30)
    const start=performance.now(),duration=2550,points=[]
    canvas=document.createElement('canvas')
    canvas.className='orb-trail'
    canvas.setAttribute('aria-hidden','true')
    const ratio=Math.min(2,devicePixelRatio)
    const originX=sign===1?x-55:x-distance-55,originY=y-60
    canvas.style.cssText='left:'+originX+'px;top:'+originY+'px;width:'+(distance+110)+'px;height:'+(dip+130)+'px'
    canvas.width=(distance+110)*ratio;canvas.height=(dip+130)*ratio
    root.closest('.nh-hero').append(canvas)
    const ctx=canvas.getContext('2d')
    if(!ctx)return land()
    ctx.scale(ratio,ratio)
    root.classList.add('flying')
    function frame(now){
      if(!root.isConnected||place!=='home'||document.hidden||reduced.matches||document.documentElement.classList.contains('mall-open'))return land()
      const t=Math.min(1,(now-start)/duration)
      if(t>=1)return land()
      const phase=2*Math.PI*(t*t*(3-2*t)),u=(1-Math.cos(phase))/2
      const dx=sign*distance*u*(1-.18*Math.sin(phase)),dy=dip*(u+.19*Math.sin(phase)*Math.sin(phase*0.5))
      const tilt=sign*Math.sin(phase)*16
      root.style.transform='translate3d('+dx+'px,'+dy+'px,0) rotate('+tilt+'deg) scale('+(1+.29*u)+')'
      points.push([x+dx-originX,y+dy-originY,now])
      while(points.length>1&&points[0][2]<now-350)points.shift()
      ctx.clearRect(0,0,distance+110,dip+130)
      ctx.lineCap='round'
      for(let i=1;i<points.length;i++){
        const [px,py,stamp]=points[i],a=1-(now-stamp)/350
        for(const [w,c,d] of [[11,'#22cfff',0],[2.5,'#b1fffe',0],[1.5,'#ffdb8e',8]]){
          ctx.globalAlpha=a*(w>5?.19:.85)
          ctx.lineWidth=w*a
          ctx.strokeStyle=c
          ctx.beginPath();ctx.moveTo(points[i-1][0],points[i-1][1]+d);ctx.lineTo(px,py+d);ctx.stroke()
        }
        if(i%5===0){ctx.fillStyle='#ffdc8a';ctx.fillRect(px+Math.sin(stamp*.03)*8,py+13*(1-a),2.6,2.6)}
      }
      flight=requestAnimationFrame(frame)
    }
    flight=requestAnimationFrame(frame)
  }
  function speak(line){
    if(off)return
    clearTimeout(talk)
    root.classList.add('speaking')
    talk=setTimeout(()=>root.classList.remove('speaking'),Math.min(2900,750+line.length*30))
  }
  function mood(name,ms=1750){
    if(off)return
    clearTimeout(reset)
    root.dataset.mood=name
    reset=setTimeout(()=>root.dataset.mood='neutral',ms)
  }
  function react(k){
    cue(['finish','streak'].includes(k)?'finish':['correct','recall-ok'].includes(k)?'win':'retry',place!=='inline')
  }
  function chat(k,msg){
    if(off||place!=='chat'||!root.isConnected)return
    const fa=lang==='fa'
    if(k==='wait'){if(root.dataset.mood==='neutral')mood('peek',2200);return}
    if(k==='reply'){if(tip.hidden&&root.dataset.mood!=='happy')mood('wink',760);return}
    if(k==='fixed'&&root.dataset.mood==='wink')return
    if(k==='fixed'||k==='ok'){close();mood(k==='fixed'?'wink':'happy');chatLine='';return}
    chatLine=k==='typo'?(fa?'یه حرف بازیگوش پیدا کردم! درستش می‌شه ':'Tiny typo! Try ')+(msg||''):msg
    if(!chatLine)return
    mood('oops');speak(chatLine)
    // The correction panel already explains rejected answers; don't cover the conversation.
    if(k==='typo')bubble(chatLine,3300)
    if(k==='lat'&&fa)bubble('کیبوردمون هنوز روسی یاد نگرفته؟ روی ⌨ بزن تا حروف روسی بیاد.',4000)
  }
  function mountAll(){
    const slot=document.querySelector('.tgx:not(.out) [data-orb]')||document.querySelector('#dialogs [data-orb]')||
      document.querySelector('#plx [data-orb]')||
      document.querySelector('#fl-root [data-orb],#fl-root .fl-mx[data-mx],.rcl-qh [data-orb],.guide-slot[data-mx]')
    if(slot)slot.hidden=off
    if(!slot||off){
      if(!off&&place==='inline'&&root.isConnected)return
      if(place){land();close();clearTimeout(homeTimer);root.remove();place=''}
      return
    }
    const next=slot.dataset.orb||(slot.matches('.guide-slot')?'home':'focus')
    if(root.parentNode!==slot){
      land();close();clearTimeout(homeTimer)
      if(place!==next){
        chatLine=''
        if(!['quiz','focus'].includes(next))mood('neutral')
        clearTimeout(talk);root.classList.remove('speaking')
      }
      place=next;root.dataset.place=place
      root.setAttribute('aria-label',lang==='fa'?'میرا، راهنمای من':'Mira · Help')
      slot.append(root)
      if(place==='home'&&!playCount)homeTimer=setTimeout(takeoff,1300)
    }
    const fb=place==='chat'?null:document.querySelector('#plx .pl-fb,.rcl-fb.good,.rcl-fb.bad,#fl-root .fl-fb')
    if(fb&&fb!==lastFeedback){
      lastFeedback=fb
      if(root.dataset.mood!=='star')react(fb.matches('.good,.ok')?'correct':'wrong')
    }
  }
  function inline(b,ok){
    if(off||place||!b?.isConnected)return
    const slot=document.createElement('span')
    slot.className='orb-slot in-answer'
    slot.dataset.orb='inline'
    b.after(slot);slot.append(root);place='inline';root.dataset.place=place
    react(ok?'correct':'wrong')
    setTimeout(()=>{if(root.parentNode===slot){root.remove();place=''}slot.remove()},2100)
  }
  addEventListener('resize',land)
  document.addEventListener('visibilitychange',land)
  root.addEventListener('pointerenter',()=>{if(place==='home'&&!canvas)mood('wink',920)})
  document.addEventListener('input',e=>{
    if(place==='chat'&&e.target.id==='chin'){
      if(!tip.hidden)close()
      if(root.dataset.mood==='neutral')mood('peek',900)
    }
  })
  let last=0
  document.addEventListener('pointermove',e=>{
    if(!place||off||reduced.matches||canvas||e.pointerType!=='mouse'||e.timeStamp-last<65)return
    last=e.timeStamp
    const r=root.getBoundingClientRect()
    root.style.setProperty('--look-x',Math.max(-4,Math.min(4,(e.clientX-r.left-r.width/2)/55))+'px')
    root.style.setProperty('--look-y',Math.max(-2,Math.min(3,(e.clientY-r.top-r.height/2)/70))+'px')
  },{passive:true})
  const observer=new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&n!==root&&n!==tip&&
      (n.matches('.tgx,#plx,#fl-root,.nh,.pl-fb,.rcl-fb,[data-orb]')||n.querySelector('[data-orb],[data-mx]')))))mountAll()
  })
  observer.observe(document.body,{subtree:true,childList:true})
  setInterval(()=>{
    if(place!=='home'||document.hidden||off||!root.isConnected||!tip.hidden||canvas||reduced.matches||document.querySelector('#mall-ov,.tgx,#plx'))return
    const action=playCount++%5
    if(action===0)fly()
    else mood(['','peek','wink','wave','sleep'][action],action===4?3400:1550)
  },19000)
  window.MIRA_EYES={state:()=>({off,place,mood:root.dataset.mood}),speak,mountAll,hint:f=>hint=f,mood,react,chat,inline,
    collapse:value=>{off=!!value;storage.setItem('miraOff',off?'1':'0');mountAll()}}
  const init=window.homeInit
  window.homeInit=function(){const r=init?.apply(this,arguments);mountAll();return r}
  addEventListener('load',mountAll)
}
