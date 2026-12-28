// Source material and edit credits in metro75-LICENSE.txt. Times refer to the cut.
export const cues=[
 [4.7,[2.05,3.3],'Станция Сибирская.','ایستگاه سیبیرسکایا|Sibirskaya station|محطة سيبيرسكايا|Station Sibirskaya|Estación Sibirskaya|Estação Sibirskaya|Sibirskaya istasyonu|Ga Sibirskaya|西伯利亚站'],
 [7.7,[4.96,5.48,5.7,6.42,7.04],'Переход на станцию «Красный проспект»,','مسیر تعویض خط به ایستگاه کراسنی پراسپکت|Transfer to Krasny Prospekt station|التحويل لمحطة كراسني بروسبكت|Correspondance pour Krasny Prospekt|Transbordo a Krasny Prospekt|Baldeação para Krasny Prospekt|Krasnıy Prospekt istasyonuna aktarma|Chuyển sang ga Krasny Prospekt|换乘至红色大街站'],
 [10.5,[7.78,7.94,8.66,9.64],'к поездам Ленинской линии.','برای قطارهای خط لنینسکایا|for trains on the Leninskaya line|لقطارات خط لينينسكايا|pour les trains de la ligne Leninskaya|para trenes de la línea Leninskaya|para trens da linha Leninskaya|Leninskaya hattı trenlerine|đến tàu tuyến Leninskaya|前往列宁线列车'],
 [20.18,[16.65,17.92,18.75],'Осторожно, двери закрываются.','احتیاط کنید، درها بسته می‌شوند.|Careful, the doors are closing.|انتبهوا، الأبواب تغلق.|Attention, fermeture des portes.|Cuidado, se cierran las puertas.|Cuidado, as portas vão fechar.|Dikkat, kapılar kapanıyor.|Chú ý, cửa đang đóng.|注意，车门即将关闭。'],
 [24,[20.73,21.5,22.37,23.12],'Следующая станция «Речной вокзал».','ایستگاه بعدی رچنوی واکزال است.|Next station, Rechnoy Vokzal.|المحطة التالية ريتشنوي فوكزال|Prochaine station, Rechnoy Vokzal.|Próxima estación, Rechnoy Vokzal.|Próxima estação, Rechnoy Vokzal.|Sonraki istasyon Reçnoy Vokzal.|Ga tiếp theo là Rechnoy Vokzal.|下一站是河运码头站。'],
 [26.35,[24.35,25.44],'Платформа справа.','سکو سمت راست است.|The platform is on the right.|الرصيف على اليمين.|Le quai est à droite.|El andén está a la derecha.|A plataforma fica à direita.|Peron sağda.|Sân ga ở bên phải.|站台在右侧。']
]
export const terms=[
 'станция|ایستگاه|station|محطة|station|estación|estação|istasyon|ga|车站',
 'переход|تعویض خط|transfer|تحويل|correspondance|transbordo|baldeação|aktarma|chuyển tuyến|换乘',
 'закрываются|بسته می‌شوند|are closing|تغلق|se ferment|se cierran|fecham|kapanıyor|đang đóng|正在关闭',
 'следующая|بعدی|next|التالية|prochaine|siguiente|próxima|sonraki|tiếp theo|下一',
 'платформа|سکو|platform|رصيف|quai|andén|plataforma|peron|sân ga|站台',
 'справа|سمت راست|on the right|على اليمين|à droite|a la derecha|à direita|sağda|bên phải|在右侧'
]
const scenes=[
 [0,11,[0,1],'Переход на станцию …','Красный проспект','Речной вокзал',1],
 [11,20.36,[2,3],'Осторожно, двери …','закрываются','открываются',3],
 [20.36,29,[4,5],'Платформа …','справа','слева',5]
]
export function studio({modal,music,lang,ru,profile,save,learn,say,earn,finish,mode}){
 const i=['fa','en','ar','fr','es','pt','tr','vi','zh'].indexOf(lang)
 const tr=s=>s.split('|')[i]||s.split('|')[1]
 const label=(s,r)=>ru?r:tr(s)
 const play=label('تماشا|Watch|شاهد|Voir|Ver|Ver|İzle|Xem|观看','Смотреть')
 const next=label('ادامه|Continue|متابعة|Suite|Continuar|Avançar|Devam|Tiếp|继续','Дальше')
 const dub=label('دوبله|Dubbing|دبلجة|Doublage|Doblaje|Dublagem|Dublaj|Lồng tiếng|配音','Дубляж')
 const d=modal('МИРА　/　КИНО','<div class="cin75"></div>')
 d.classList.add('cinema75')
 const box=d.lastElementChild,$=s=>box.querySelector(s)
 const btn=(k,v,c='')=>'<button class="'+c+'" data-film="'+k+'">'+v+'</button>'
 const titles=['Станция','Двери','Платформа',dub]
 const codes=['film0','film1','film2','dub']
 let pos=codes.indexOf(mode),cleanup=()=>{},generation=0
 function clear(){generation++;cleanup();cleanup=()=>{};d.scrollTop=0;window.speechSynthesis?.cancel()}
 d.addEventListener('close',clear)
 function home(){
  clear()
  const done=profile(),n=codes.findIndex(x=>!done['metro75'+x])
  box.innerHTML='<div class="poster"><small>МОСКВА　 •　 A1　 /　 00:29</small><h1>В метро</h1>'+btn('go','▶　'+play,'gold')+'</div><div class="chapters">'+titles.map((x,j)=>btn(j,'<small>'+(done['metro75'+codes[j]]?'✓':'0'+(j+1))+'</small> '+x,j===n?'current':'')).join('')+'</div>'+
   btn('music','♫　'+label('رفتن به موسیقی|Music|موسيقى|Musique|Música|Música|Müzik|Âm nhạc|音乐','Музыка'),'music')+
   '<footer dir="ltr">Москва · Video © <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Metro_de_Mosc%C3%BA_1.webm">ProtoplasmaKid</a>　 /　 Новосибирск · Audio <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Nsk_Metro_voice_message_in_train_07-2016_sample.ogg">A.Savin</a> (PD)<br><a href="ui/metro75-LICENSE.txt" target="_blank" rel="noopener">Mira edit · CC BY-SA 4.0</a></footer>'
  $('[data-film=go]').onclick=()=>lesson(-1)
  $('[data-film=music]').onclick=()=>{d.close();music()}
  titles.forEach((_,j)=>$('[data-film="'+j+'"]').onclick=()=>lesson(j))
 }
 d.back74=()=>{if(!$('.poster')&&!mode){home();return true}}
 function lesson(j){
  clear()
  const token=generation
  pos=j
  const full=j<0,voice=j===3
  const [a,b,ids,q,ans,wrong,idx]=scenes[voice?1:Math.max(j,0)]
  const start=full?0:voice?16.25:a,end=full?29:b
  const words=ids.map(id=>terms[id].split('|'))
  box.innerHTML='<div class="filmbar">'+btn('back','‹　Кино')+'<b dir="ltr">'+(full?'В метро':'0'+(j+1)+'　/　'+titles[j])+'</b></div>'+
   '<div class="screen"><video playsinline preload="metadata" poster="ui/metro75.webp"><source src="ui/metro75.mp4" type="video/mp4"><source src="ui/metro75.webm" type="video/webm"></video><div class="sub" dir="ltr"></div></div>'+
   '<div class="desk" dir="ltr">'+btn('play','▶')+'<input aria-label="Seek" type="range" min="'+start+'" max="'+end+'" value="'+start+'" step=".01">'+btn('loop','↻')+'<select aria-label="Speed"><option>1</option><option>0.85</option><option>0.7</option><option>0.5</option><option>1.25</option></select></div><div class="lines"></div><section></section>'
  const v=$('video'),bar=$('input'),panel=$('section'),sub=$('.sub'),get=k=>$('[data-film="'+k+'"]')
  let raf,loop=false,stream,rec,url,preview,active=-2,tries=0,ended=false
  const stop=()=>stream?.getTracks().forEach(t=>t.stop())
  cleanup=()=>{cancelAnimationFrame(raf);v.pause();preview?.pause();stop();if(url)URL.revokeObjectURL(url)}
  get('back').onclick=()=>mode?d.close():home()
  const lines=$('.lines')
  cues.forEach(([end,t,txt,m],k)=>{
   if(t[0]<start||t[0]>=bar.max*1)return
   lines.insertAdjacentHTML('beforeend',btn('line'+k,'<strong dir="ltr">'+txt+'</strong><span dir="auto">'+tr(m)+'</span>'))
   get('line'+k).onclick=()=>{v.currentTime=t[0]-.08;run()}
  })
  function render(){
   const x=v.currentTime;bar.value=x
   const k=cues.findIndex(([end,t])=>x>=t[0]&&x<end)
   if(k!==active){
    active=k
    lines.querySelector('.current')?.classList.remove('current')
    get('line'+k)?.classList.add('current')
    sub.innerHTML=k<0?'':cues[k][2].split(' ').map(w=>'<span>'+w+'</span>').join(' ')
   }
   if(k>=0){const n=cues[k][1].findLastIndex(t=>x>=t);Array.from(sub.children).forEach((el,i)=>el.classList.toggle('lit',i===n))}
  }
  function tick(){
   if(token!==generation)return
   render()
   if(v.currentTime>=end-.035||v.ended){
    if(loop){v.currentTime=start;if(v.paused)run()}
    else{v.pause();if(!ended){ended=true;if(!full&&!voice)quiz();if(rec?.state==='recording')rec.stop()}return}
   }
   if(!v.paused)raf=requestAnimationFrame(tick)
  }
  function run(){if(v.ended||v.currentTime>=end-.05||v.currentTime<start)v.currentTime=start
   v.play().catch(e=>{if(e.name!=='AbortError')fallback()})}
  function fallback(){if(!full&&!voice&&!ended){ended=true;quiz()}}
  v.onerror=fallback
  v.onloadedmetadata=()=>{v.currentTime=start}
  v.onplay=()=>{get('play').textContent='Ⅱ';cancelAnimationFrame(raf);tick()}
  v.onpause=()=>{cancelAnimationFrame(raf);get('play').textContent='▶';preview?.pause();if(rec?.state==='recording')rec.stop()}
  v.onended=tick;v.onseeked=render
  v.onclick=get('play').onclick=()=>v.paused?run():v.pause()
  bar.oninput=()=>{v.currentTime=+bar.value;render()}
  get('loop').onclick=()=>{loop=!loop;get('loop').classList.toggle('current',loop)}
  $('select').onchange=e=>v.playbackRate=+e.target.value
  function confirm(){
   panel.innerHTML='<h3 dir="ltr">'+cues[idx][2]+'</h3>'+btn('finish',next,'gold')
   get('finish').onclick=()=>{
    const k='metro75'+codes[j],p=profile()
    if(!p[k]){p[k]=true;save(p);earn(k)}
    if(mode){d.close();finish(mode)}else if(j===3)home();else lesson(j+1)
   }
  }
  function quiz(){
   panel.innerHTML='<h3 dir="ltr">'+q+'</h3>'+[ans,wrong].sort(()=>Math.random()-.5).map(x=>btn(x===ans?'yes':'no',x)).join('')+'<output></output>'
   get('yes').onclick=confirm
   get('no').onclick=()=>{if(++tries>=2){confirm();$('h3').prepend('✕　');$('h3').style.color='#ffc0ad'}else{$('output').textContent='↻　'+q;get('line'+idx).click()}}
  }
  if(full){panel.innerHTML=btn('start','01　·　Станция　→','gold');get('start').onclick=()=>lesson(0);run();return}
  if(!voice){
   panel.innerHTML=words.map(([w,...m],n)=>btn('say'+n,'▷　'+w+' · '+tr(m.join('|')))+btn('add'+n,'＋ Leitner')).join('<br>')+'<hr>'+btn('start','▶　'+play,'gold')+btn('quiz','Тест')
   words.forEach(([w,...m],n)=>{get('say'+n).onclick=()=>{v.pause();say(w)};get('add'+n).onclick=e=>{learn(w,tr(m.join('|')));e.currentTarget.textContent='✓'}})
   get('start').onclick=run;get('quiz').onclick=()=>{v.pause();ended=true;quiz()}
   return
  }
  panel.innerHTML=btn('mic','●　'+dub,'gold')+btn('skip','Тест')+'<output></output>'
  get('skip').onclick=()=>{v.pause();stop();quiz()}
  get('mic').onclick=async e=>{
   const mic=e.currentTarget;mic.disabled=true;v.pause()
   try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true})
    if(token!==generation||!mic.isConnected){stop();return}
    const chunks=[]
    rec=new MediaRecorder(stream)
    rec.ondataavailable=e=>chunks.push(e.data)
    rec.onstop=()=>{
     stop();if(token!==generation||!mic.isConnected)return
     if(url)URL.revokeObjectURL(url)
     url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}))
     preview=new Audio(url);mic.disabled=false;v.muted=false
     $('output').innerHTML=btn('again','▶　'+dub)+btn('done',next)
     get('again').onclick=()=>{v.muted=true;v.currentTime=start;preview.currentTime=0;preview.play();run();preview.onended=()=>v.muted=false}
     get('done').onclick=confirm
    }
    loop=false;ended=false;v.muted=true;v.currentTime=start;rec.start();run()
    const r=rec;setTimeout(()=>{if(r.state==='recording')r.stop()},4800)
   }catch{stop();mic.disabled=false;$('output').textContent='⚠　Mic　→　Тест'}
  }
 }
 if(pos<0)home();else lesson(pos)
}
