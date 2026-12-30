import {localize,post,metroChecks} from './film76.js'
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
 const d=modal('Mira Studio','<div class="cin75"></div>')
 d.classList.add('cinema75')
 const box=d.lastElementChild,$=s=>box.querySelector(s)
 const btn=(k,v,c='')=>'<button class="'+c+'" data-film="'+k+'">'+v+'</button>'
 const titles=['Станция','Двери','Платформа',dub]
 const codes=['film0','film1','film2','dub']
 let pos=codes.indexOf(mode),cleanup=()=>{},generation=0
 function clear(){generation++;cleanup();cleanup=()=>{};d.scrollTop=0;window.speechSynthesis?.cancel()}
 d.addEventListener('close',clear)
 const L=localize(lang,ru),get=k=>$('[data-film="'+k+'"]')
 const metro={id:'metro75',name:'В метро',level:'A1',duration:29,cues,terms,checks:metroChecks}
 const src=f=>'ui/'+f.id
 const credits='<footer dir="ltr">Москва · Video © <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Metro_de_Mosc%C3%BA_1.webm">ProtoplasmaKid</a> · Новосибирск · Audio <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Nsk_Metro_voice_message_in_train_07-2016_sample.ogg">A.Savin</a> (PD) · <a target="_blank" href="ui/metro75-LICENSE.txt">CC BY-SA 4.0</a><br>Почта · 1929 · <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Почта_(1929,_немой,_фрагмент).ogv">Совкино · М. Цехановский · С. Маршак · PD</a></footer>'
 const stars=n=>'<svg width="100" height="19" viewBox="0 0 100 19" class="stars76" role="img" aria-label="'+n+'/5">'+Array.from({length:5},(_,k)=>'<path fill="'+(k<n?'#ffb128':'#8893af')+'" transform="translate('+20*k+' 0)" d="m10 1 2.6 5.5 6.1.8-4.4 4.3 1 6-5.3-2.8-5.3 2.8 1-6-4.4-4.3 6.1-.8Z"/>').join('')+'</svg>'
 const types=['V','G','L'],names=[L.vocab,L.grammar,L.gap]
 const chips=f=>types.map((k,i)=>'<i class="type76 '+k+'" title="'+names[i]+'">'+k+' '+f.checks.filter(x=>x[2]===k).length+'</i>').join('')
 const clock=t=>'0:'+String(Math.floor(t)).padStart(2,'0')
 let back
 d.back74=()=>{if(back){back();return true}}
 function layout(title,prev,body){
  clear()
  d.querySelector('.top68 b').textContent=L.studio
  back=prev
  box.innerHTML=(prev?'<div class="filmbar">'+btn('return','‹　'+title)+'<small>MIRA　 /　 CINEMA</small></div>':'')+body
  if(prev)get('return').onclick=prev
 }
 function home(){
  layout('',null,'<div class="doors76">'+[L.films,L.music].map((s,i)=>btn('enter'+i,'<span><small>0'+(i+1)+'　/　'+(i?'МУЗЫКА':'КИНО')+'</small><b>'+s+'</b><strong>↗</strong></span>','door76')).join('')+'</div>')
  get('enter0').onclick=films
  get('enter1').onclick=()=>{d.close();music()}
 }
 function films(){
  layout(L.studio,home,'<h2 class="title76">'+L.films+'</h2><div class="legend76">'+types.map((k,i)=>'<span><i class="type76 '+k+'">'+k+'</i> '+names[i]+'</span>').join('')+'</div>'+
   [metro,post].map((f,i)=>btn('pick'+i,'<img alt="" src="'+src(f)+'.webp"><span><small>0'+(i+1)+'　/　'+f.level+'　 •　'+clock(f.duration)+'</small><b>'+f.name+'</b><span dir="auto">'+(i?L.silent:L.listen)+'</span><span class="legend76">'+chips(f)+stars(+profile()['best'+f.id]||0)+'</span></span>','tile76')).join('')+credits)
  get('pick0').onclick=()=>intro(metro)
  get('pick1').onclick=()=>intro(post)
 }
 function intro(f,part=-1){
  const words=part<0?f.terms:scenes[part][2].map(n=>f.terms[n])
  const qs=part<0?f.checks:f.checks.filter(x=>part===0?x[1]<3:part===1?x[1]===3:x[1]>3)
  const rules=qs.filter(x=>x[5])
  const title=f.name+(part<0?'':' · '+titles[part])
  layout(L.films,mode?null:films,'<div class="preview76"><div class="art76" style="background-image:linear-gradient(0deg,#020a22ee,transparent),url('+src(f)+'.webp)"><small>'+f.level+'　/　'+clock(part<0?f.duration:scenes[part][1]-scenes[part][0])+'</small><h2>'+title+'</h2><p>'+(f===post?L.silent:L.listen)+'</p>'+btn('start','▶　'+play,'gold')+(f===metro&&!mode?btn('dub',dub):'')+'</div><div class="notes76"><small>'+L.before+'</small><h3>'+L.vocab+'</h3>'+
   words.map((w,j)=>'<div>'+btn('s'+j,'<b dir="ltr">▷　'+w.split('|')[0]+'</b> · '+tr(w.slice(w.indexOf('|')+1)))+btn('add'+j,'＋ Leitner')+'</div>').join('')+
   (rules.length?'<h3>'+L.grammar+'</h3>'+rules.map(x=>'<p dir="ltr">'+x[5]+'</p>').join(''):'')+btn('watch','▶　'+play,'gold')+'</div></div>'+credits)
  words.forEach((s,j)=>{
   const [w,...m]=s.split('|')
   get('s'+j).onclick=()=>say(w)
   get('add'+j).onclick=e=>{learn(w,tr(m.join('|')));e.currentTarget.textContent='✓'}
  })
  if(get('dub'))get('dub').onclick=()=>lesson(3)
  const start=()=>screen(f,part,qs)
  get('start').onclick=get('watch').onclick=start
  if(part<0){
   const last=profile()['last'+f.id]
   if(Array.isArray(last)&&last.some(Boolean)){
    $('.notes76').insertAdjacentHTML('beforeend','<h3>'+L.review+'</h3>'+qs.map(([,idx],n)=>last[n]?btn('last'+n,'▷　'+f.cues[idx][2]):'').join(''))
    qs.forEach(([,idx],n)=>{if(get('last'+n))get('last'+n).onclick=()=>say(f.cues[idx][2])})
   }
  }
 }
 function screen(f,part,qs){
  const [a,b]=part<0?[0,f.duration]:scenes[part]
  const last=()=>intro(f,part)
  layout(f.name,last,'<div class="stage76" dir="ltr"><div class="picture76"><video playsinline preload="auto" poster="'+src(f)+'.webp"><source src="'+src(f)+'.mp4" type="video/mp4">'+(f===metro?'<source src="ui/metro75.webm" type="video/webm">':'')+'</video><div class="hud76"><div></div>'+btn('full','⛶')+'</div><div class="ask76" hidden></div></div><div class="caption76"></div><div class="track76"><input type="range" min="'+a+'" max="'+b+'" step="0.01" value="'+a+'" aria-label="Seek">'+qs.map(([t,,k],n)=>'<button data-film="goto'+n+'" class="marker76 '+k+'" style="left:'+100*(t-a)/(b-a)+'%">'+k+'</button>').join('')+'</div><div class="desk">'+btn('pp','▶')+btn('again','−3s')+'<time></time><select aria-label="Speed"><option>1</option><option>0.85</option><option>0.7</option><option>0.5</option><option>1.25</option></select>'+btn('translate','Ａ/آ')+'</div></div><output role="status"></output>')
  const stage=$('.stage76'),vid=$('video'),track=$('input'),ask=$('.ask76'),cap=$('.caption76')
  let lost87=0
  const results=[]
  let raf,waiting=false,translated=false,lastCue='',stopped=false,miss=0
  function leave(){if(document.fullscreenElement===stage)document.exitFullscreen().catch(()=>{});stage.classList.remove('wide76')}
  cleanup=()=>{stopped=true;cancelAnimationFrame(raf);vid.pause();leave()}
  get('full').setAttribute('aria-label','Fullscreen');get('full').onclick=()=>{if(document.fullscreenElement||stage.classList.contains('wide76'))return leave()
   if(stage.requestFullscreen)stage.requestFullscreen().catch(()=>stage.classList.add('wide76'))
   else stage.classList.add('wide76')}
  const score=()=>results.filter(n=>!n).length
  const paint=()=>{$('.hud76 div').innerHTML=stars(Math.round(5*score()/qs.length))+'　'+results.length+' / '+qs.length}
  paint()
  function subtitles(x){
   const row=f.cues.find(([end,t])=>x>=t[0]&&x<end)
   const k=row?row[1].findLastIndex(t=>x>=t):-1
   const key=[row?.[0],k,translated].join('/')
   if(lastCue===key)return
   lastCue=key
   cap.innerHTML=row?row[2].split(' ').map((w,n)=>n===k?'<em>'+w+'</em>':w).join(' ')+(translated?'<small dir="auto">'+tr(row[3])+'</small>':''):''
  }
  function run(){if(!waiting&&!stopped)vid.play().catch(e=>{if(!stopped&&e.name!=='AbortError')$('output').textContent=L.retry})}
  function seek(t){if(!waiting&&vid.readyState){vid.currentTime=Math.max(a,Math.min(qs[results.length]?.[0]??b,t));tick()}}
  function askNow(){
   waiting=true;vid.pause();paint();track.disabled=true;get('pp').disabled=get('again').disabled=true
   const n=results.length,[,idx,kind,w,distractors,rule]=qs[n],row=f.cues[idx]
   const opts=[w,...distractors.split(' ')]
   for(let j=3;j;j--){const k=Math.floor(Math.random()*(j+1));[opts[j],opts[k]]=[opts[k],opts[j]]}
   cap.innerHTML=row[2].replace(w,'<em>_____</em>')+'<small dir="auto">'+tr(row[3])+'</small>'
   ask.hidden=false
   ask.innerHTML=C87.hearts(lost87)+'<b dir="auto">'+names[types.indexOf(kind)]+'　·　'+L.gap+'</b><div>'+opts.map((x,j)=>btn('choice'+j,x)).join('')+'</div><span role="status"></span>'
   opts.forEach((x,j)=>get('choice'+j).onclick=e=>{
    const yes=x===w
    if(!yes){
     miss++;e.currentTarget.classList.add('wrong76');e.currentTarget.disabled=true
     if(miss<2){ask.querySelector('span').textContent=C87.hint({},{show:w,user:x});return}
     if(++lost87>=3){
      ask.innerHTML=C87.hearts(3)+C87.simple(row[2],w,x,rule||tr(row[3]))+C87.out()+btn('restart87',C87.restart(),'gold')
      get('restart87').onclick=()=>screen(f,part,qs);return
     }
     ask.querySelector('.lives87').outerHTML=C87.hearts(lost87)
    }
    results.push(miss);miss=0;paint()
    get('goto'+n).classList.add(yes?'pass76':'wrong76')
    ask.querySelectorAll('button').forEach(el=>{el.disabled=true;if(el.textContent===w)el.classList.add('pass76')})
    cap.innerHTML=row[2].replace(w,'<em class="green76">'+w+'</em>')+'<small dir="auto">'+(rule||tr(row[3]))+'</small>'
    ask.querySelector('span').innerHTML=(yes?'':C87.simple(row[2],w,x,rule||tr(row[3])))+btn('resume',next+'　▶','gold')
    get('resume').onclick=()=>{ask.hidden=true;waiting=false;track.disabled=false;get('pp').disabled=get('again').disabled=false;lastCue='';seek(Math.max(a,row[1][0]-.23));run()}
   })
  }
  function tick(){
   cancelAnimationFrame(raf)
   if(stopped||waiting)return
   const x=vid.currentTime
   track.value=x;$('time').textContent=clock(Math.max(0,x-a))+' / '+clock(b-a)
   if(qs[results.length]&&x>=qs[results.length][0]-.015){askNow();return}
   if(x>=b-.04||vid.ended){summary();return}
   subtitles(x)
   if(!vid.paused)raf=requestAnimationFrame(tick)
  }
  function summary(){
   const p=profile(),key=part<0?'best'+f.id:'metro75'+codes[part]
   if(part<0){p[key]=Math.max(+p[key]||0,score());p['last'+f.id]=results.slice()}
   else p[key]=true
   save(p);earn('watch76'+f.id+'_'+part)
   const errors=qs.filter((_,n)=>results[n])
   layout(f.name,last,'<div class="result76"><small>'+L.result+'　 /　'+f.name+'</small><h2 dir="ltr">'+score()+' / '+qs.length+'</h2>'+stars(Math.round(5*score()/qs.length))+'<p>'+L.first+'</p>'+
    types.map((k,i)=>{const all=qs.filter(x=>x[2]===k).length,ok=qs.filter((x,n)=>x[2]===k&&!results[n]).length
     return all?'<p>'+names[i]+'　<bdi dir="ltr">'+ok+' / '+all+' · '+Math.round(100*ok/all)+'%</bdi></p><progress value="'+ok+'" max="'+all+'"></progress>':''}).join('')+
    (errors.length?'<h3>'+L.review+'</h3>'+errors.map(([,idx,,w],n)=>btn('err'+n,'▷　'+f.cues[idx][2])+btn('save'+n,'＋ Leitner')).join('<br>'):'')+
    '<div>'+btn('repeat',L.replay)+btn('finish',next,'gold')+'</div></div>')
   errors.forEach(([,idx,,w],n)=>{
    const row=f.cues[idx];get('err'+n).onclick=()=>say(row[2])
    get('save'+n).onclick=e=>{const target=f.terms.find(t=>t.split('|')[0]===w.toLowerCase());learn(target?target.split('|')[0]:row[2],target?tr(target.slice(target.indexOf('|')+1)):tr(row[3]));e.currentTarget.textContent='✓'}
   })
   get('repeat').onclick=()=>screen(f,part,qs)
   get('finish').onclick=()=>{if(mode){d.close();finish(mode)}else if(f===metro)intro(post);else films()}
  }
  vid.onplay=()=>{if(stopped)return;get('pp').textContent='Ⅱ';tick()}
  vid.onpause=()=>{if(stopped)return;get('pp').textContent='▶';cancelAnimationFrame(raf)}
  vid.onseeked=vid.onended=tick
  vid.onerror=()=>{if(!stopped)$('output').textContent=L.fail}
  vid.onclick=get('pp').onclick=()=>vid.paused?run():vid.pause()
  $('select').onchange=e=>vid.playbackRate=+e.target.value
  get('again').onclick=()=>seek(vid.currentTime-3)
  get('translate').onclick=()=>{translated=!translated;get('translate').classList.toggle('current',translated);if(!waiting)subtitles(vid.currentTime)}
  get('translate').title=L.reveal;get('translate').textContent=L.reveal
  track.oninput=()=>seek(+track.value)
  qs.forEach(([time],n)=>get('goto'+n).onclick=()=>seek(time-.6))
  vid.onloadedmetadata=()=>{if(!stopped&&a)vid.currentTime=a}
  run()
 }
 function lesson(j){
  clear()
  const token=generation
  pos=j;back=mode?null:()=>intro(metro)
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
  get('back').onclick=()=>mode?d.close():intro(metro)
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
  v.onplay=()=>{if(token!==generation)return;get('play').textContent='Ⅱ';cancelAnimationFrame(raf);tick()}
  v.onpause=()=>{if(token!==generation)return;cancelAnimationFrame(raf);get('play').textContent='▶';preview?.pause();if(rec?.state==='recording')rec.stop()}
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
    if(mode){d.close();finish(mode)}else films()
   }
  }
  function quiz(){
   panel.innerHTML='<h3 dir="ltr">'+q+'</h3>'+[ans,wrong].sort(()=>Math.random()-.5).map(x=>btn(x===ans?'yes':'no',x)).join('')+'<output></output>'
   get('yes').onclick=confirm
   get('no').onclick=()=>{if(++tries>=2){confirm();panel.insertAdjacentHTML('beforeend',C87.simple(q,ans,wrong,tr(cues[idx][3])));$('h3').prepend('✕　');$('h3').style.color='#ffc0ad'}else{$('output').textContent='↻　'+q;get('line'+idx).click()}}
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
 if(mode==='mail')intro(post);else if(pos<0)home();else if(pos===3)lesson(3);else intro(metro,pos)
}
