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
  const d=modal(t('فیلم و موسیقی','Film & music','Кино и музыка'),'<article class="song68"><small>A1 · МИРА</small><h2>Утро в Москве</h2></article><audio controls preload="metadata" src="ui/song.mp3"></audio><p>'+t('همراه قطعهٔ بی‌کلام بخوان. روی هر سطر بزن تا تلفظش را بشنوی.','Sing over the instrumental. Tap a line to hear it spoken.','Пой под музыку. Нажми на строку, чтобы услышать произношение.')+'</p><div class="lines68"></div>')
  const el=d.querySelector('.lines68'),a=d.querySelector('audio')
  el.innerHTML=lyrics.map(([line,fa,en],i)=>'<button data-line="'+i+'"><b dir="ltr">'+line+'</b><small>'+t(fa,en,'')+'</small></button>').join('')+'<button class="quiz68">'+t('تمرین حفظ متن','Recall lyrics','Запомнить текст')+'</button>'
  a.ontimeupdate=()=>el.querySelectorAll('[data-line]').forEach((b,i)=>b.classList.toggle('on68',Math.floor((a.currentTime-5)/2.5)===i))
  let i=0
  function ask(){
   if(i===lyrics.length){
    const p=P66.get();p.song68=true;P66.save(p);P66.earn('quest','song68')
    el.innerHTML='<h2>8 / 8 · Отлично!</h2>';return
   }
   const [line,,,v,w]=lyrics[i]
   el.innerHTML='<p>'+(i+1)+' / 8</p><h2 dir="ltr">'+line.replace(v,'___')+'</h2>'+[v,w].sort(()=>Math.random()-.5).map(x=>'<button data-answer>'+x+'</button>').join('')
  }
  el.onclick=e=>{
   const b=e.target.closest('button');if(!b)return
   a.pause()
   if(b.hasAttribute('data-line')){
    if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(lyrics[+b.dataset.line][0].replace(/́/g,''));u.lang='ru-RU';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)
   }else if(b.hasAttribute('data-answer')){
    if(b.textContent===lyrics[i][3]){i++;ask()}else{b.disabled=true;b.style.opacity=.4}
   }else ask()
  }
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
