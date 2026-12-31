import {thread,capstones,sceneHelp,stressWords} from './series81.js'
import {labs,missions,workshop} from './labs80.js'
import {applied,basic77} from './story77.js'
import {translations,questionsFA} from './translations.js'
import {pairs69} from './words69.js'
import * as data from './foundations.js'
import {stories} from './stories.js'
const bookPrompts=`зовут студент приятно|Как зовут студента?|Али|Олег|Откуда Али?|Из Ирана|Из Москвы
семья сестра школе|Кто есть у рассказчика?|Брат и сестра|Два брата|Где учится брат?|В школе|В университете
молоко стоит сорок|Что нужно купить?|Хлеб и молоко|Рис и чай|Сколько стоит хлеб?|40 рублей|60 рублей
сахаром сахара рублей|Какой вариант выбрал гость?|Без сахара|С сахаром|Сколько нужно заплатить?|100 рублей|200 рублей
университет учусь сплю|Что рассказчик пьёт утром?|Чай|Кофе|Когда он учится?|Днём|Ночью
метро банком пешком|Что ищет человек?|Метро|Аптеку|Сколько идти пешком?|Пять минут|Час
снег куртку зиму|Какая сегодня погода?|Холодно|Жарко|Кто не любит зиму?|Друг|Сестра
голова восемь аптеке|Что болит?|Голова|Рука|Где берут лекарство?|В аптеке|В школе
комната маленькая кровать|Где есть свободная комната?|В общежитии|В отеле|Какая комната?|Маленькая и тёплая|Большая и холодная
билет поезд картой|Куда едет пассажир?|В Санкт-Петербург|В Казань|Чем он платит?|Картой|Наличными
аудиторию начинаются друзьями|Во сколько Али пришёл в аудиторию?|В 8:30|В 9:30|Когда начинаются лекции?|В девять|В восемь
счёт паспортом телефоном|Что хочет сделать Омар?|Открыть счёт|Купить билет|Что он взял с собой?|Паспорт|Диплом
извещение занятий посылку|О чём узнала Мария?|О посылке|О лекции|Когда она пошла на почту?|После занятий|До занятий
фотографировались футбол кафе|Во что играли друзья?|В футбол|В шахматы|Почему они пошли в кафе?|Стало холодно|Началась лекция
неполный объявление собеседование|Где Али нашёл объявление?|В интернете|В газете|Куда его пригласили?|На собеседование|На концерт
коменданту мастер починил|Кто не ответил на звонок?|Комендант|Сосед|Когда починили кран?|На следующий день|Через неделю
дорого работу сегодня|Почему сложно купить билет?|Он дорогой|Все рейсы отменили|Когда Мария начнёт искать работу?|Сегодня|Через месяц
гостеприимные занимается свободно|Как часто Омар занимается?|Каждый день|Раз в неделю|Когда он рассчитывает заговорить свободно?|Через год|Через неделю
непросто летом ответа|Что Али думает об учёбе?|Учиться непросто|Учиться очень легко|Когда он зовёт друга в гости?|Летом|Зимой
инженером повторял сильнее|Кем мечтает стать Али?|Инженером|Врачом|Что помогло Али стать сильнее?|Преодоление трудностей|Отказ от мечты`.split('\n').map(row=>row.split('|'))
export const material=JSON.stringify({...data,thread,capstones,sceneHelp,stressWords,labs,missions,translations,questionsFA,applied,basic77,bookPrompts,pairs69,stories})
export function primer({thread,capstones,sceneHelp,stressWords,labs,missions,translations,questionsFA,applied,basic77,bookPrompts,pairs69,groups,basics,readings,stories,samples,meanings,script},gradePen,workshop){
 const ru=()=>!!window.miraRU
 const t=(fa,en,r)=>ru()?r:window.miraText?.(en,lang==='fa'?fa:en)??(lang==='fa'?fa:en)
 const lessonText=(fa,en)=>window.miraLesson?.(fa,en)??(lang==='fa'?fa:en)
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const plain=s=>s.toLowerCase().replace(/́/g,'').trim()
 const letters='абвгдеёжзийклмнопрстуфхцчшщъыьэюя'
 const action=(a,s,c='')=>'<button type="button" class="'+c+'" data-step63="'+a+'">'+s+'</button>'
 const lab=workshop({labs,missions,thread,capstones},t,esc)
 const media=[
 ['1A-S1','Меня зовут Анна.'],['1A-S2','Где ближайшее метро?'],['1A-S3','Позвоните мне завтра.'],
 ['2A-S1','У меня есть свободное время.'],['2A-S2','Мы купили два билета.'],['2A-S3','Сколько стоит поездка?'],
 ['1B-S1','Обычно я езжу на метро, а сегодня иду пешком.'],['1B-S2','Я интересуюсь историей города.'],
 ['1B-S3','Я хотел бы записаться на приём.'],['1B-S4','Давайте встретимся через полчаса.'],
 ['1B-S5','Мне кажется, что так удобнее.'],['2B-S1','Если бы я знал об этом раньше, я бы пришёл.']]
 const ids=[]
 const abc=i=>'base63-'+i
 function expand(lvs,ses,chs,sgs,les){
  const front=[],s0=[],c0=[],g0=[]
  lvs.unshift({id:'base63',cefr:'A0',ru:'Старт',t:'Start|شروع'})
  for(let n=0;n<2;n++){
   const sid='base63.s'+n,ttl=n?'Первые слова':'Алфавит и письмо'
   s0.push({id:sid,level:'base63',t:n?'First words and pronunciation|واژه‌های اول و تلفظ':'Alphabet and handwriting|الفبا و دست‌نویسی'})
   c0.push({id:sid+'.c',season:sid,ru:ttl});g0.push({id:sid+'.g',chapter:sid+'.c',theme:'use',n:1})
   ;(n?basics:groups).forEach((a,i)=>{
    const id=abc(front.length)
    front.push({id,stage:sid+'.g',sub:'Z',min:5,ru:n?a[0]:[...a].map(x=>x.toUpperCase()+x).join(' · '),t:n?a[2]+'|'+a[1]:'Handwriting|دست‌نویسی',open:()=>open(id)})
   })
  }
  ses.unshift(...s0);chs.unshift(...c0);sgs.unshift(...g0)
  function insert(prefix,id,sub,ru,title){
   const stage=sgs[2+media.findIndex(x=>x[0]===prefix)]?.id;let i=les.findIndex(z=>z.stage===stage&&z.sub==='E')
   if(i<0)i=les.findLastIndex(z=>z.stage===stage&&z.sub!=='B')
   if(i<0)throw Error('Missing season '+prefix)
   les.splice(i,0,{id,stage:les[i].stage,ru,t:title,sub,min:4,open:()=>open(id)})
  }
  media.forEach(([prefix],i)=>{
   insert(prefix,'voice63-'+i,'V','Диалог · '+window.topics90[i],'Role play|مکالمهٔ موقعیتی')
   if(i<3)return
   const stage=sgs[i+2].id,items=les.filter(l=>l.stage===stage&&['W','T'].includes(l.sub))
   const anchor=items[Math.floor(items.length*.56)],j=i+9,id='voice63-'+j
   les.splice(les.indexOf(anchor)+1,0,{id,stage,sub:'V',min:5,ru:'Диалог · '+window.topics90[j],t:'Conversation challenge|چالش مکالمه',open:()=>open(id)})
  })
  readings.forEach(([prefix,title,fa,en],i)=>insert(prefix,'read63-'+i,'S',title,en+'|'+fa))
  // Put the existing graded readings inside their chapters, preserving stable IDs.
  STYD.forEach((book,n)=>{
   const stage=sgs[2+Math.floor(n*12/STYD.length)].id
   const candidates=les.filter(z=>z.stage===stage&&['W','T'].includes(z.sub))
   const before=candidates[Math.floor(candidates.length*(n%2?.78:.4))]
   const id='book64-'+book.id
   const at=before?les.indexOf(before):les.findIndex(z=>z.stage===stage)
   les.splice(at,0,{id,stage,sub:'S',min:6,ru:book.t[0],t:book.t.slice(1).join('|'),open:()=>open(id)})
  })
  for(let season=1;season<=12;season++){
   const stage=sgs[season+1].id
   const anchors=les.filter(l=>l.stage===stage&&['W','T'].includes(l.sub))
   const episodes=stories.map((row,i)=>({row,i})).filter(x=>x.row[0]===season)
   episodes.forEach(({row,i},j)=>{
    const anchor=anchors[Math.min(anchors.length-1,Math.floor(anchors.length*(.26+.73*(j+1)/(episodes.length+1))))]
    const id='scene68-'+i
    les.splice(les.indexOf(anchor)+1,0,{id,stage,sub:'S',min:4,ru:row[1],t:row[3]+'|'+row[2],open:()=>open(id)})
   })
  }
  // Keep the map order stable by anchoring each studio visit to a named lesson.
  for(const [anchor,route,ru] of [
   ['book64-5','film0','Метро · Станция'],['book64-8','film1','Метро · Двери'],
   ['book64-10','film2','Метро · Платформа'],['book64-12','winter','Кабы не было зимы'],
   ['book64-14','mail','Мультфильм · Почта'],['book64-15','dub','Дубляж · Метро'],['book64-18','snow','Снежинку']
  ]){
   const at=les.findIndex(z=>z.id===anchor)
   if(at<0)continue
   const id='studio74-'+route
   les.splice(at+1,0,{id,stage:les[at].stage,ru,sub:'K',t:'Mira Studio|استودیوی میرا',min:4,open:()=>window.studio74(route)})
  }
  const insertLab=(id,stage,at,ru,title)=>{
   if(at<0)throw Error('Missing lab anchor '+id)
   les.splice(at,0,{id,stage,ru,sub:'V',min:7,t:title,open:()=>lab.open(id)})
  }
  missions.forEach(([title],n)=>{
   const stage=sgs[n+2].id
   insertLab('mission80-'+n,stage,les.findIndex(z=>z.stage===stage&&z.sub==='E'),'Практикум · '+title,'Applied skills|مأموریت مهارت‌ها')
  })
  const end=sgs[13].id
  const p=les.filter(z=>z.stage===end&&['T','W'].includes(z.sub))
  labs.forEach(([title,fa,en],n)=>{
   const pre={15:'m_condition',16:'m_warn',17:'m_fact',18:'m_part',19:'m_passive',20:'m_gerund'}[n]
   const anchor=p[Math.max(Math.floor(n*p.length/labs.length),pre?p.findIndex(x=>x.id.endsWith('-'+pre)):0)]
   let at=les.indexOf(anchor)+1
   while(les[at]?.id.startsWith('lab80-'))at++
   insertLab('lab80-'+n,end,at,'B2 · '+title,en+'|'+fa)
  })
  capstones.forEach(([title],n)=>{
   const at=les.findIndex(z=>z.id==='lab80-'+(2+3*n))
   if(at<0)throw Error('Missing B2 workshop')
   insertLab('cap81-'+n,end,at+1,'Карта города · '+title,'B2 · '+title)
  })
  les.unshift(...front)
  for(const z of les)if(!['B','C'].includes(z.sub))ids.push(z.id)
 }
 function credited(id){
  if(id.startsWith('book64-'))return (STYP.done[+id.split('-')[1]]||0)>=2
  if(!id.startsWith('base63-'))return false
  return !!PLP.last&&PLP.done&&(/^[ABC][12]$/.test(PLP.last.cefr||'')||PLP.last.lvl>0)
 }
 function first(L){
  const by=new Map(L.map(x=>[x.id,x]))
  const last=ids.findLastIndex(id=>by.get(id)?.completed&&!id.startsWith('studio74-'))
  for(const [i,id] of ids.entries()){
   const x=by.get(id)
   if((x?.sub==='K'||/^(?:(?:mission|lab)80|cap81|voice63)-/.test(id))&&i<last)continue
   if(x&&!x.completed&&x.status!=='planned')return x
  }
  return L.find(x=>x.status==='open'&&!['C','B'].includes(x.sub))||null
 }
 function canView(sid){
  const next=first(LPC.all()),seasons=LPC.order().seasons
  if(!next)return true
  const stop=LPC.chapter(next.chapter)?.season
  return seasons.indexOf(sid)<=seasons.indexOf(stop)
 }
 function allowed(id){
  if(!ids.includes(id))return true
  const x=LPC.state(id)
  if(x?.completed)return true
  if(/^(?:(?:mission|lab)80|cap81|voice63)-/.test(id)&&ids.slice(ids.indexOf(id)+1).some(k=>LPC.state(k)?.completed&&!k.startsWith('studio74-')))return true
  if(id.startsWith('studio74-')&&LPC.state(ids[ids.indexOf(id)-1])?.completed)return true
  if(first(LPC.all())?.id===id)return true
  homeView('map');return false
 }
 let focusTimer
 function focus(){
  clearTimeout(focusTimer)
  focusTimer=setTimeout(()=>{
   if(window.target68)return
   const el=document.querySelector('.hm-mp .mq-nd.cu')
   if(el&&!document.querySelector('#fl-root,dialog[open],#chapters61:not([inert])')){
    el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    el.classList.add('target63')
   }
  },280)
 }
 let music,timer,variant=0
 function win(value,total,subtitle,from=value-1){
  if(!document.body)return
  document.getElementById('win63')?.remove();clearTimeout(timer)
  const w=document.createElement('aside');w.id='win63';w.role='status';w.setAttribute('translate','no')
  const count=Math.max(0,Math.min(value,total)),pct=count*100/Math.max(1,total)
  w.innerHTML='<div class="sparks63">'+Array.from({length:26},(_,i)=>'<i style="--i:'+i+';--x:'+Math.round(Math.cos(i*2.4)*(80+i*3))+'px;--y:'+Math.round(Math.sin(i*2.4)*105-20)+'px"></i>').join('')+'</div><strong>✦ '+t('آفرین!','Great work!','Отлично!')+'</strong><span>'+esc(subtitle)+' · <bdi dir="ltr">'+count+' / '+total+'</bdi></span><div class="track63"><i style="width:'+Math.max(0,100*from/Math.max(total,1))+'%"></i></div>'
  ;(document.querySelector('dialog[open]')||document.body).append(w)
  requestAnimationFrame(()=>requestAnimationFrame(()=>w.querySelector('.track63 i').style.width=pct+'%'))
  timer=setTimeout(()=>w.remove(),2600)
  music?.pause()
  if(window.SFX?.muted()||window.BN_SND?.('finish')===false)return
  music=new Audio('ui/win'+(variant++%3)+'.mp3');music.volume=Math.min(1,window.SFX?.volume()??.65);music.play().catch(()=>{})
 }
 function lessonWin(id){
  const x=LPC.state(id)
  if(!x)return
  if(x.completed&&!x.placed)P66.finish(id)
 }
 function trace(d,ch){
  const target=d.querySelector('.ink63'),pen=d.querySelector('.tip63'),sample=d.querySelector('.sample63')
  const start=d.querySelector('[data-step63=draw]'),go=d.querySelector('[data-step63=example]')
  const template=d.querySelector('.line63'),length=template.getTotalLength()
  let writing=false,stamp
  const note=d.querySelector('.hint63')
  function animate(ts){
   if(!d.open||!target.isConnected||writing)return
   stamp??=ts
   const p=Math.min(1,(ts-stamp)/Math.min(8500,4400+length*12))
   sample.style.strokeDashoffset=1-p
   const pos=template.getPointAtLength(p*length);pen.setAttribute('cx',pos.x);pen.setAttribute('cy',pos.y)
   if(p<1)requestAnimationFrame(animate)
   else {start.disabled=false;pen.style.opacity=0;note.textContent=t('حالا نوبت توست','Your turn','Теперь вы')}
  }
  requestAnimationFrame(animate)
  const pad=d.querySelector('.pad63')
  const refs=script[ch].split(/(?=M)/).map(s=>{
   const part=template.cloneNode();part.setAttribute('d',s)
   const len=part.getTotalLength(),n=Math.ceil(len)
   return Array.from({length:n+1},(_,i)=>part.getPointAtLength(i*len/n))
  })
  let idx=0,id=null,raw=[],ink='',done=''
  const mark=()=>{
   const p=refs[idx][0]
   pen.setAttribute('cx',p.x);pen.setAttribute('cy',p.y);pen.style.opacity=1
   note.textContent=t('از نقطهٔ طلایی شروع کن','Start at the gold dot','Начните с золотой точки')+' · '+(idx+1)+' / '+refs.length
  }
  start.onclick=()=>{
   writing=true;sample.style.opacity=0;idx=0;id=null;done='';target.removeAttribute('d')
   go.disabled=true;start.textContent=t('از نو','Clear','Очистить');mark()
  }
  function point(e){
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(pad.getScreenCTM().inverse())
   if(!Number.isFinite(p.x+p.y)||raw.length>4096)return
   ink+=(raw.length?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)
   raw.push(p);target.setAttribute('d',done+ink)
  }
  pad.onpointerdown=e=>{
   if(!writing||id!==null||idx>=refs.length)return
   pad.setPointerCapture(e.pointerId);id=e.pointerId;raw=[];ink='';point(e)
  }
  pad.onpointermove=e=>{if(id===e.pointerId)point(e)}
  pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
   if(id!==e.pointerId)return
   id=null
   if(e.type==='pointerup')point(e)
   if(e.type!=='pointerup'||!gradePen(refs[idx],raw)){
    target.setAttribute('d',done)
    note.textContent=t('همین حرکت را در جهت نمونه تکرار کن','Repeat this stroke in the direction shown','Повторите штрих по направлению образца')
    return
   }
   done+=ink+(raw.length===1?'l.1 .1':'')
   target.setAttribute('d',done)
   if(++idx<refs.length){mark();return}
   pen.style.opacity=0;go.disabled=false;note.textContent='✓ '+t('خوب نوشتی','Good tracing','Хорошо!')
  }
 }
 function open(id,preview=false){
  P66.prime()
  if(document.querySelector('#lesson63'))return
  const [kind,num]=id.split('-'),n=+num,isStory=['book64','scene68','read63'].includes(kind)
  const d=document.createElement(isStory?'div':'dialog')
  d.id='lesson63';d.className='learn63';d.setAttribute('translate','no');if(!isStory)document.body.append(d)
  const lesson=kind==='base63'&&n>=groups.length?basics[n-groups.length]:null
  const book=kind==='book64'?STYD.find(b=>b.id===n):null
  const local=row=>lang==='tr'?lessonText(row[2],row[1]):styT(row)
  const prompts=book&&bookPrompts[n-1]
  const graded=book&&[n,book.t[0],book.t[2],book.t[1],book.s.map(row=>row[0]).join(' '),prompts.slice(1,4).join('|'),prompts.slice(4).join('|')]
  const story=graded||(kind==='scene68'?stories[n]:kind==='read63'?readings[n]:null),voice=kind==='voice63'?window.topics90[n]:''
  const title=story?story[1]:voice?'Диалог':lesson?lesson[0]:'Аа · '+(n+1)+' / 11'
  const next=()=>t('ادامه','Continue','Дальше')
  let pos=0,qs=[],qi=0,stage='intro',line='',correct=false,progress=0
  let failed=0,reported=false,repair=false,wasWrong=false
  const toRepair=new Set()
  const focus77=story?applied[book?55+n:kind==='scene68'?n:50+n]:null
  const translated=!story?'':book?book.s.map(local).join(' '):lessonText(...translations[kind==='scene68'?n:50+n])
  const meaning75=()=>'<details class="tr75"><summary>'+t('ترجمهٔ داستان','Story translation','Перевод рассказа')+'</summary><p dir="auto">'+esc(translated)+'</p></details>'
  const help75=()=>'<details class="tr75"><summary>'+t('دیدن متن و ترجمه','Text and translation','Текст и перевод')+'</summary><p dir="ltr" lang="ru">'+esc(story[4])+'</p><p dir="auto">'+esc(translated)+'</p></details>'
  let lost87=0
  function lose87(content){
   d.querySelector('.lives87').outerHTML=C87.hearts(lost87)
   d.querySelector('.hint63').innerHTML=content
   d.querySelector('.hint63').scrollIntoView({block:'nearest'})
   return false
  }
  function page(html){
   html=C87.hearts(lost87)+html
   if(story){
    const pct=Math.max(4,Math.round(progress))
    d.innerHTML='<div id="fl-root" class="flx fl-q">'+window.lessonSky75()+'<div class="fl-wrap"><div class="fl-top fl-tp">'+action('close','×','fl-ib')+'<div class="fl-bar" role="progressbar" aria-valuenow="'+pct+'"><i style="width:'+pct+'%"></i></div><b class="fl-cnt" dir="ltr">'+esc(title)+'</b></div><section class="fl-sheet"><div class="fl-card">'+html+'</div></section></div></div>'
    const steps=[t('واژه','Words','Слова'),t('داستان','Story','Текст'),t('پرسش','Quiz','Тест'),t('نوشتن','Write','Письмо')]
    const active=progress<32?0:progress<40?1:progress<80?2:3
    d.querySelector('.fl-top').insertAdjacentHTML('afterend','<div class="rail75">'+steps.map((x,i)=>'<span class="'+(i===active?'now':'')+'">'+(i<active?'✓ ':'')+esc(x)+'</span>').join('')+'</div>')
    window.scrollTo(0,0)
    return
   }
   d.innerHTML='<div class="head63"><b dir="ltr">'+esc(title)+'</b>'+action('close','×')+'</div><progress max="100" value="'+progress+'"></progress>'+html
   d.scrollTop=0
  }
  function letter(){
   const ch=groups[n][pos],path=script[ch];stage='letter';progress=pos*25
   page('<div class="ab63"><span><small>'+t('تایپی','Print','Печатные')+'</small><b dir="ltr">'+ch.toUpperCase()+ch+'</b></span><span><small>'+t('دست‌نویس','Cursive','Прописная')+'</small>'+action('again','↻')+'</span></div><svg class="pad63" viewBox="0 0 120 140"><path class="line63" d="'+path+'"/><path class="sample63" pathLength="1" d="'+path+'"/><path class="ink63"/><circle class="tip63" r="4" fill="#ffb331"/></svg><p class="hint63">'+t('حرکت قلم رو ببین','Follow the pen','Следите за пером')+'</p><div class="two63">'+action('draw',t('خودم می‌نویسم','Let me write','Написать'))+action('example',next(),'gold63')+'</div>')
   d.querySelector('[data-step63=draw]').disabled=d.querySelector('[data-step63=example]').disabled=true
   trace(d,ch)
  }
  function example(){
   const ch=groups[n][pos],i=letters.indexOf(ch)
   line=samples[i]
   page('<h2 dir="ltr">'+line.replace(ch,'<mark>'+ch+'</mark>')+'</h2><p>'+meanings[i].split('|')[lang==='fa'?1:0]+'</p>'+action('listen','▷ '+line)+action('letter',next(),'gold63'))
  }
  let words,blanks,review=false,vocab85,teach85
  function vocabulary(){
   d.className='story75'
   if(book){
    words=book.v.map(row=>[row[0],local(row)])
    const targets=prompts[0].split(' ')
    blanks=book.q.map((idx,i)=>[targets[i],book.s[idx][0],local(book.s[idx])])
   }else{
    const [src,fa,en]=pairs69[kind==='scene68'?n:n+50],v=src.split(' ')
    words=[0,3].map(i=>[v[i],lessonText(v[i+1],v[i+2].replaceAll('_',' '))])
    const phrase=story[4].split(/[.!?]/).find(s=>words.every(([w])=>s.split(/[^а-яё]+/i).includes(w))).trim()
    blanks=words.map(([w])=>[w,phrase+'.',lessonText(fa,en)])
   }
   if(!book){
    const text=story[4].toLowerCase().split(/[^а-яё]+/i)
    const glossary=[...(kind==='scene68'?[sceneHelp[n]]:[]),'спрашивает|می‌پرسد|asks','говорит|می‌گوید|says','рядом|نزدیک|nearby','очках|عینک|glasses','школьник|دانش‌آموز|school pupil','отвечает|پاسخ می‌دهد|replies','друг|دوست|friend','сегодня|امروز|today','завтра|فردا|tomorrow','потом|بعد|then','сейчас|اکنون|now','вместе|با هم|together','встречает|ملاقات می‌کند|meets','девушку|دختر|young woman','нужно|لازم است|need','хочет|می‌خواهد|wants','можно|ممکن است|may','просит|درخواست می‌کند|asks for','почему|چرا|why','потому|به این دلیل|because','сколько|چقدر|how much','идёт|می‌رود|walks','зовут|نام دارد|is called','нашёл|پیدا کرد|found','работает|کار می‌کند|works']
    for(const entry of glossary.concat(pairs69.flatMap(([src])=>[src.split(' ').slice(0,3).join('|'),src.split(' ').slice(3,6).join('|')]))){
     const [w,fa,en]=entry.split('|')
     if(w&&fa&&en&&words.length<6&&text.includes(w.toLowerCase())&&!words.some(([old])=>old.toLowerCase()===w.toLowerCase()))words.push([w,lessonText(fa.replaceAll('_',' '),en.replaceAll('_',' '))])
    }
   }
   const known=([w])=>PACK.mentor80.familiarity(w)
   // Keep the two gap targets, rotate the third check toward unfamiliar words.
   const pool=words.slice(0,2).concat(words.slice(2).sort((a,b)=>known(a)-known(b)))
   qs=pool.slice(0,3).flatMap(([w,m],i)=>{
    const alt=pool.slice(i+1).concat(pool.slice(0,i)).find(([,x])=>x!==m)
    return alt?[[w,m,alt[1]].join('|')]:[]
   })
   review=true
   vocab85=0
   teach85=()=>{
    const [w,m]=words[vocab85]
    page('<small>01 / 04　·　'+(vocab85+1)+' / '+words.length+'</small><h2>'+t('واژه‌های داستان','Story words','Слова рассказа')+'</h2>'+action('hear'+vocab85,'<b dir="ltr">▷　'+esc(w)+'</b><span>'+esc(m)+'</span>','word69')+action(vocab85+1===words.length?'practice':'word85',next(),'gold63'))
    window.voice85?.(w)
   }
   teach85()
  }
  function blank(i){
   const [answer,phrase,translation]=blanks[i]
   page('<small>04 / 04　·　'+(i+1)+' / '+blanks.length+'</small><h2 dir="ltr">'+esc(phrase.split(/([а-яё]+)/i).map(x=>plain(x)===plain(answer)?'_____':x).join(''))+'</h2><p dir="auto">'+esc(translation)+'</p><form><input autocomplete="off" lang="ru" dir="ltr" spellcheck="false" aria-label="Слово" placeholder="'+esc(t('واژه','Word','Напиши слово'))+'" ><p role="status" class="hint63"></p><button>'+t('بررسی','Check','Проверить')+'</button></form>')
   let misses=0,resolved=false
   const form=d.querySelector('form'),input=form.querySelector('input')
   form.onsubmit=e=>{
    e.preventDefault()
    if(correct||resolved){
     if(repair){
      if(correct)toRepair.delete(i)
      else{toRepair.delete(i);toRepair.add(i)}
      if(toRepair.size){correct=false;blank([...toRepair][0]);return}
      quiz();return
     }
     qi++;quiz();return
    }
    if(!input.value.trim()||!X93.can())return
    const norm=x=>plain(x).replaceAll('ё','е')
    correct=norm(input.value)===norm(answer)
    P66.tone(correct)
    form.querySelector('p').textContent=correct?'✓ '+answer:t('دوباره تلاش کن','Try again','Ещё раз')+' · '+answer[0]+'…'
    if(!correct){X93.spend();if(!misses){form.querySelector('p').innerHTML=X93.mask(answer,input.value);input.value='';input.focus()}}
    if(!correct&&++misses===2){
     resolved=true;if(!repair){failed++;toRepair.add(i)}
     if(lose87(C87.simple(phrase,answer,input.value.trim(),translation)))return
     form.querySelector('p').classList.add('retry75')
     input.value=answer
    }
    if(correct||resolved){input.disabled=true;form.querySelector('button').textContent=next();form.querySelector('button').className='gold63'}
   }
  }
  function intro(){
   if(story){
    qs=story.slice(5).map(q=>q.replace('Какая реплика подходит к этой истории?','Что можно сказать?'))
    if(!book&&kind==='scene68'&&story[0]<=4)qs=qs.slice(0,2)
    qs.push(focus77)
    line=story[4]
    const cast=window.miraTurns89?.(line)
    const passage=cast?'<div class="cast89" lang="ru" dir="ltr">'+cast.map(([,r,name,text],i)=>
     '<div data-turn89="'+i+'" data-role="'+r+'"><b>'+esc(name)+'</b><span>'+esc(text)+'</span></div>').join('')+'</div>':'<p dir="ltr" lang="ru">'+esc(line)+'</p>'
    const pic=book?[0,3,7,6,18,10,16,29,31,45,24,47,39,43,37,35,14,20,49,23][n-1]:kind==='read63'?[10,39,30,7,12,31][n]:n
    const hero='<div class="storyPic68" style="background-image:url(ui/'+(pic<25?'north':'south')+'.webp);background-position:'+pic%5*25+'% '+Math.floor(pic%25/5)*25+'%"></div>'
    page('<small>02 / 04</small>'+hero+'<h3>'+(ru()?story[1]:book?esc(local(book.t)):lessonText(story[2],story[3]))+'</h3>'+passage+meaning75()+'<details class="tr75"><summary>'+t('قاعده در متن','Grammar in context','Грамматика в тексте')+'</summary><b dir="ltr">'+esc(focus77.split('|')[3])+'</b></details>'+'<div class="read88">'+action('listen','▷ '+t('شنیدن','Listen','Слушать'))+action('slow88','0.8×')+action('stop88','■ '+t('توقف','Stop','Стоп'))+'</div>'+action('practice',t('درک مطلب','Reading check','Проверка понимания'),'gold63'))
   }else if(voice){
    progress=10;page('')
    window.role90(d,n,()=>{qs=[];qi=0;quiz()})
   }else if(lesson){
    qs=lesson.slice(6).concat(basic77[n-groups.length]);line=lesson[5]
    page('<h2>'+lessonText(lesson[1],lesson[2])+'</h2><p dir="auto">'+lessonText(lesson[3],lesson[4])+'</p><p dir="ltr" lang="ru">'+line+'</p>'+action('listen','▷ '+t('نمونه','Sample','Пример'))+action('practice',next(),'gold63'))
   }else letter()
  }
  function quiz(){
   stage='quiz';correct=false;wasWrong=false
   if(review&&qi===qs.length){review=false;qi=0;progress=32;intro();return}
   if(story&&!review&&qi>=qs.length&&qi<qs.length+blanks.length){progress=80+(qi-qs.length)*20/blanks.length;blank(qi-qs.length);return}
   if(qi===qs.length+(story?blanks.length:0)){
    if(story&&failed&&!reported){
     reported=true
     page('<h2>'+t('یک بار دیگر، فقط جای خالی‌های سخت','Retry the gaps you missed','Повтори трудные пропуски')+'</h2><p>'+t('جای خالی اشتباه','Incorrect gaps','Ошибки в пропусках')+' · '+failed+' / '+blanks.length+'</p>'+action('result',next(),'gold63'))
     return
    }
    const firstTime=!LPC.state(id)?.completed
    if(!preview||allowedPreview()){LPC.setDone(id,true)
     if(book){STYP.done[n]=Math.max(STYP.done[n]||0,3-failed);styKeep();if(firstTime)G62.record('stories',n,3-failed)}
     if(kind==='base63')G62.record('alphabet',n)
    }
    d.close()
    if(!preview&&!story)homeView('map')
    if(failed&&preview&&!LPC.state(id)?.completed){win(blanks.length,blanks.length,t('اصلاح شد','Corrected','Исправлено'));return}
    if(!preview||!firstTime||LPC.state(id)?.completed)lessonWin(id)
    else win(qi,qi,t('تمرین داستان','Story practice','Чтение'))
    return
   }
   progress=(kind==='base63'&&!lesson?75:0)+(kind==='base63'&&!lesson?25:100)*qi/qs.length
   if(story)progress=review?10+20*qi/qs.length:40+40*qi/qs.length
   const [q,a,b]=qs[qi].split('|')
   page('<small dir="ltr">'+(qi+1)+' / '+qs.length+'</small><h2 dir="ltr">'+esc(q)+'</h2>'+[a,b].sort(()=>Math.random()-.5).map(x=>action(x===a?'right':'wrong',esc(x))).join('')+'<p class="hint63" role="status"></p>'+action('continue',next(),'gold63'))
   if(story&&!review){
    if(qs[qi]===focus77)d.querySelector('h2').insertAdjacentHTML('beforebegin','<strong>'+t('قاعده را در جمله به کار ببر','Apply the rule','Примени правило')+'</strong>')
   }
   d.querySelector('[data-step63=continue]').disabled=true
  }
  function meaning93(){
   if(story&&!review&&!d.querySelector('.meaning93')){
    d.querySelector('h2').classList.add('meaning93')
    if(lang==='fa'&&kind==='scene68'&&qs[qi]!==focus77){
     const question=qi===2?'کدام جمله به داستان می‌خورد؟':questionsFA[n]?.[qi]
     if(question)d.querySelector('h2').insertAdjacentHTML('afterend','<p dir="rtl">'+esc(question)+'</p>')
    }
    d.querySelector('.fl-card').insertAdjacentHTML('beforeend',help75())
   }
  }
  function allowedPreview(){return first(LPC.all())?.id===id||LPC.state(id).completed}
  d.onclick=e=>{
   const b=e.target.closest('[data-step63]');if(!b)return
   if(/^hear\d+$/.test(b.dataset.step63))return say(words[+b.dataset.step63.slice(4)][0])
   switch(b.dataset.step63){
    case 'word85':vocab85++;teach85();break
    case 'result':repair=true;correct=false;blank([...toRepair][0]);break
    case 'close':d.close();break
    case 'stop88':window.speechSynthesis?.cancel();break
    case 'slow88':case 'listen':{
     if(!story)return say(line)
     if(!window.speechSynthesis)return
     speechSynthesis.cancel()
     const u=new SpeechSynthesisUtterance(line)
     u.lang='ru-RU';u.rate=b.dataset.step63==='slow88' ? .72 : .92
     const turns=d.querySelectorAll('[data-turn89]')
     if(turns.length)u.mark89=i=>{
      for(const row of turns)row.classList.toggle('speaking89',+row.dataset.turn89===i)
     }
     u.onstart=()=>b.classList.add('playing85')
     u.onend=u.onerror=()=>b.classList.remove('playing85')
     speechSynthesis.speak(u)
     break
    }
    case 'again':letter();break
    case 'example':example();break
    case 'letter':if(++pos<3)letter();else {qs=[...groups[n]].map((ch,i)=>samples[letters.indexOf(ch)].replace(ch,'＿')+'|'+ch+'|'+groups[n][(i+1)%3]);quiz()}break
    case 'practice':quiz();break
    case 'restart87':d.close();setTimeout(()=>open(id,preview),80);break
    case 'wrong':{
     if(correct||wasWrong)return
     if(!X93.can())return;meaning93();X93.spend();wasWrong=true;P66.tone(false);b.disabled=true
     const [prompt,right,wrong,why]=qs[qi].split('|')
     let evidence=''
     if(story){
      const parts=story[4].match(/[^.!?]+[.!?]?/g)||[]
      const keys=right.toLowerCase().match(/[а-яё]{3,}/gi)||[]
      if(review)keys.push(prompt.toLowerCase())
      const score=x=>keys.filter(w=>x.toLowerCase().includes(w)).length
      const best=parts.sort((a,b)=>score(b)-score(a))[0]
      evidence=best&&score(best)?best:review?'':story[4]
     }
     const letter=kind==='base63'&&!lesson
     const reason=letter?meanings[letters.indexOf(right)]?.split('|')[lang==='fa'?1:0]:why||(lesson?lessonText(lesson[3],lesson[4]):review?words.find(x=>x[1]===wrong)?.join(' · '):translated)||line||voice
     lose87(C87.card({line87:evidence||prompt,highlight87:review?prompt:right},{show:right,user:wrong,msg:reason,rule:review?prompt+' · '+right:''}))
     break
    }
    case 'right':if(correct||!X93.can())return;meaning93();if(story&&review&&!preview){const w=qs[qi].split('|')[0];PACK.mentor80.familiarity(w,!wasWrong);window.storyMark90(w,!wasWrong)}if(focus77&&qs[qi]===focus77&&!preview)PACK.mentor80.story(book?55+n:kind==='scene68'?n:50+n,!wasWrong);if(!wasWrong)P66.tone(true);correct=true;b.classList.add('right63');d.querySelector('.hint63').textContent='✓ '+(qs[qi].split('|')[3]||'');d.querySelector('[data-step63=continue]').disabled=false;d.querySelector('[data-step63=wrong]').disabled=true;break
    case 'continue':if(correct){qi++;quiz()}break
   }
  }
  d.onclose=()=>{window.speechSynthesis?.cancel();d.remove()}
  if(story){
   document.body.classList.add('fl-on','hm-clean')
   document.getElementById('m').replaceChildren(d)
   d.setAttribute('open','')
   d.close=()=>{if(!d.isConnected)return;d.onclose();document.body.classList.remove('fl-on');homeView('map');d.dispatchEvent(new Event('close'))}
   vocabulary()
  }else{d.showModal();intro()}
 }
 function storyList(){return '<div class="advanced63"><h2>'+t('داستان‌های مسیر','Path stories','Рассказы курса')+'</h2>'+readings.map(([prefix,name],i)=>action('story:'+i,name+'　'+(LPC.state('read63-'+i)?.completed?'✓':'↗'))).join('')+'</div>'}
 document.addEventListener('click',e=>{const a=e.target.closest('[data-step63]')?.dataset.step63;if(a?.startsWith('story:'))open('read63-'+a.split(':')[1],true)})
 function shortcuts(){
  return '<div class="short63"><button data-rf="1">Аа　'+t('گرامرهای دیگر','Other grammar','Другие темы грамматики')+'</button><button data-hm="go" data-t="50">☺　'+t('صفت‌های انسان','Human traits','Внешность и характер')+'</button></div>'
 }
 document.addEventListener('mira-ui',()=>{for(const n of document.querySelectorAll('.short63'))n.outerHTML=shortcuts()})
 window.extras86=id=>{
  const [k,v]=id.split('-'),n=+v,words=[],lines=[]
  if(k==='voice63'){
   for(const phrase of window.lines90(n)){
    const pair=window.trans90[phrase]
    if(pair)lines.push([phrase,lessonText(...pair)])
   }
  }else if(k==='book64'){
   const book=STYD.find(b=>b.id===n)
   if(book)for(const [list,rows] of [[words,book.v],[lines,book.s]])for(const row of rows)list.push([row[0],lang==='tr'?lessonText(row[2],row[1]):styT(row)])
  }else if(k==='scene68'||k==='read63'){
   const [src,fa,en]=pairs69[k==='scene68'?n:50+n],a=src.split(' '),text=(k==='scene68'?stories:readings)[n][4]
   for(const i of [0,3])words.push([a[i],lessonText(a[i+1],a[i+2].replaceAll('_',' '))])
   const phrase=text.split(/[.!?]/).find(s=>words.every(([w])=>s.split(/[^а-яё]+/i).includes(w)))
   if(phrase)lines.push([phrase.trim()+'.',lessonText(fa,en)])
  }else if(k==='base63'&&n<groups.length){
   for(const ch of groups[n]){const i=letters.indexOf(ch);if(i>=0)words.push([samples[i],t(meanings[i].split('|')[1],meanings[i].split('|')[0],meanings[i].split('|')[0])])}
  }
  return {words,lines}
 }
 function recap91(n){
  const story=stories[n]
  if(!story||document.querySelector('#read91'))return
  const split=s=>s.match(/.+?(?:[.!?؟…]+[»”"]*)(?=\s+(?![—–-])|$)|.+$/gu)?.map(x=>x.trim())||[]
  const ruLines=split(story[4]),[fa,en]=translations[n].map(split)
  const joinAt=({0:6,1:1,3:1,20:0})[n]
  if(joinAt!=null)en.splice(joinAt,2,en.slice(joinAt,joinAt+2).join(' '))
  if(n===21){fa.splice(3,1,'کتابی دربارهٔ مسکوست.','عکس‌های زیادی دارد.');en.splice(3,1,'It’s a book about Moscow.','It has lots of photos.')}
  if(n===33){fa.splice(0,1,'اولگ در مغازه پلیور زیبایی دید.','با فروشنده صحبت کرد.');en.splice(0,1,'Oleg saw a nice sweater in the shop.','He spoke to the sales assistant.')}
  if(n===44){fa.splice(1,1,'مادربزرگ به نوه‌هایش زنگ می‌زند.','می‌پرسد کجا هستند.');en.splice(1,1,'Grandma calls her grandchildren.','She asks where they are.')}
  const other=lessonText(...translations[n])
  const tr=other===translations[n][0]?fa:other===translations[n][1]?en:split(other)
  const paired=tr.length===ruLines.length
  const d=document.createElement('dialog')
  d.id='read91';d.setAttribute('aria-labelledby','title91');d.translate=false
  const play=t('پخش','Play','Слушать'),stop=t('توقف','Stop','Стоп')
  const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4 Q6 2 8 3 L21 11 Q22 12 21 13 L8 21 Q6 22 6 20Z"/></svg>'
  const cuts=[0,...[[406,578,648,809,899,1011,1337],[169,473,773],[311,596,696],[108,373,610,717],[243,574,1037],[197,372,694],[128,387,578,755],[321,740],[285,525,751],[281,486,724],[309,872],[244,422,635],[176,376,869],[177,508,766],[267,536,823],[186,411,653,797],[279,436],[544,908],[236,558,793],[412,728],[248,550,715],[184,368,657,840],[313,656],[296,746],[277,498,852],[265,538,844],[317,814],[304],[188,475,717],[302,710],[300,734,1178],[438,760,1153],[299,551,918],[342,556,783],[194,507,993],[187,462,833],[210,547,819],[440,748],[337,971],[430,918],[461,705],[300,550,902],[457,980],[383,805],[119,307,501],[418,739],[650,977],[380,868],[323,689,1096],[548,1265]][n].map(x=>x/100)]
  const cast=window.miraTurns89?.(story[4])||[]
  const speaker=i=>cast.filter(t=>t[0]>=cuts[i]-.10&&t[0]<(cuts[i+1]??Infinity)).find(t=>!/^n$/i.test(t[1]))||cast.slice().reverse().find(t=>t[0]<=cuts[i]+.16)
  const words=(fa,en,r)=>esc(t(fa,en,r))
  const vocab=pairs69[n][0].split(' '),accent92='ку́хне общежи́тии покупа́ет торт пра́здник пла́тье вот фо́то гости́нице докуме́нт официа́нт меню́ Ко́ля кафе́ ры́нке фру́кты забы́л кошелёк прогу́лки пить впервы́е метро́ у́тром такси́ тури́ст вы́шел по́езда заде́ржка аэропорту́ рейс нет телефо́на окно́ бра́та вто́рник экза́мен буди́льник семь за́нят днём пе́рвый курс библиоте́ке ти́хо учи́тель вопро́с но́вый кружо́к живу́т до́ме пришла́ поликли́нику райо́не апте́ку позвони́ла стоматоло́гию покупа́ет кроссо́вки боли́т голова́ звони́т объявле́нию ко́мнату ма́ме прове́рила су́мку краси́вый сви́тер боти́нки жмут звони́т телефо́н ноутбу́ке свя́зи за́втраком рабо́те прое́кт сре́ду по́чте конве́рт две́ри закры́ты теа́тра места́ сосе́д конце́рта вме́сте матч ба́бушка вну́кам биле́т по́езд вы́хода па́спорта банк стипе́ндию рабо́тать перекрёстком встре́чу весны́'.split(' ').slice(n*2,n*2+2)
  const labels=[words('شنیدن','Listen','Слушать'),words('هم‌خوانی','Shadow','Повторять'),words('تکرار جمله','Loop line','По кругу'),words('واژه‌ها','Words','Слова')]
  const control=(name,body,label)=>'<button type="button" data-r92="'+name+'" aria-label="'+label+'" title="'+label+'">'+body+'</button>'
  const translate=words('ترجمه','Translation','Перевод')
  d.innerHTML='<div class="cover92">'+control('close','×',words('بستن','Close','Закрыть'))+
   '<div class="art91" style="--book:url('+(n<25?'north':'south')+'.webp);--x:'+25*(n%5)+'%;--y:'+25*Math.floor(n%25/5)+'%"></div><div class="meta92"><small dir="ltr">MIRA　•　'+String(n+1).padStart(2,'0')+' / 50</small><h2 id="title91" dir="ltr">'+esc(story[1])+'</h2><span>'+esc(lessonText(story[2],story[3]))+'</span></div></div>'+
   '<div class="modes92">'+labels.map((v,i)=>control('mode'+i,v,v)).join('')+'</div>'+
   '<section tabindex="0">'+ruLines.map((x,i)=>{
    const who=speaker(i)
    return '<article data-who="'+(who?.[1]||'n')+'">'+control('line'+i,icon,esc(play+' '+(i+1)))+'<div><small dir="ltr">'+String(i+1).padStart(2,'0')+(who?'　·　'+esc(who[2]):'')+'</small><b dir="ltr" lang="ru">'+esc(x)+'</b>'+(paired?'<p dir="auto">'+esc(tr[i])+'</p>':'')+'</div></article>'
   }).join('')+(paired?'':'<p dir="auto">'+esc(other)+'</p>')+'</section>'+
   '<section class="vocab92" hidden>'+[0,3].map((k,j)=>{
    const value=vocab[k],line=ruLines.findIndex(x=>x.toLowerCase().split(/[^а-яё]+/i).includes(value.toLowerCase()))
    return '<article>'+control('v'+j,icon,esc(play+' '+value))+'<div><small>'+String(j+1).padStart(2,'0')+'</small><b lang="ru">'+esc(accent92[j])+'</b><p dir="auto">'+esc(lessonText(vocab[k+1],vocab[k+2].replaceAll('_',' ')))+'</p>'+(line<0?'':control('example'+j,esc(ruLines[line]),esc(play+' '+ruLines[line])))+'</div></article>'
   }).join('')+'</section>'+
   '<footer><div class="status92"><output></output><span dir="ltr"></span></div><progress max="1" value="0"></progress><div class="dock92" dir="ltr">'+
   control('rate','1×',words('سرعت پخش','Playback speed','Скорость'))+control('prev','‹',words('جملهٔ قبل','Previous line','Назад'))+control('all',icon,esc(play))+control('next','›',words('جملهٔ بعد','Next line','Далее'))+control('tr',translate,translate)+'</div></footer>'
  document.body.append(d)
  const get=k=>d.querySelector('[data-r92="'+k+'"]'),all=get('all'),out=d.querySelector('output'),count=d.querySelector('footer span'),bar=d.querySelector('progress'),list=d.querySelector('section')
  const rows=[...list.querySelectorAll('article')],synth=window.speechSynthesis
  const rates=[1,.85,.7,1.15],policy=[words('پخش پیوسته','Continuous playback','Без пауз'),words('بعد از هر جمله تکرار کن','Repeat after each line','Повторяйте за диктором'),words('یک جمله را چند بار بشنو','Listen to one line on repeat','Повтор одной строки')]
  const vocabBox=d.querySelector(".vocab92")
  let pos=0,mode=0,rate=0,active=false,serial=0,timer,single=false
  function select(i,scroll=true){
   pos=i
   rows.forEach((row,j)=>{
    if(i===j)row.setAttribute('aria-current','true');else row.removeAttribute('aria-current')
    get('line'+j).innerHTML=active&&i===j?'■':icon
   })
   count.textContent=(i+1)+' / '+rows.length
   get('prev').disabled=i===0;get('next').disabled=i===rows.length-1
   bar.value=i/rows.length
   if(scroll){
    const r=rows[i].getBoundingClientRect(),box=list.getBoundingClientRect()
    if(r.top<box.top||r.bottom>box.bottom)list.scrollTop+=r.top-box.top-10
   }
  }
  function idle(){
   clearTimeout(timer);active=false;all.innerHTML=icon;all.setAttribute('aria-label',play);all.title=play
   out.textContent=policy[mode]||'';select(pos,false)
  }
  function halt(){
   ++serial
   if(active)synth?.cancel()
   idle()
  }
  function start(i,only=false){
   halt()
   if(window.canListen92&&!window.canListen92()){out.textContent=words('پخش صدا در تنظیمات خاموش است','Speech is off in settings','Звук отключён в настройках');return}
   if(!d.open||!synth){out.textContent=words('صدا در دسترس نیست','Audio unavailable','Нет звука');return}
   synth.cancel()
   single=only;active=true;select(i)
   const seq=serial,speed=rates[rate],one=only||mode!==0
   all.textContent='■';all.setAttribute('aria-label',stop);all.title=stop
   const u=new SpeechSynthesisUtterance(one?ruLines[i]:ruLines.slice(i).join(' '))
   const chunk=one?[ruLines[i]]:ruLines.slice(i)
   u.lang='ru-RU';u.rate=.92*speed
   let stamp=performance.now()
   u.cue92={story:story[4],single:one,from:cuts[i],to:one?cuts[i+1]:null,speed,lines:chunk,
    roles:chunk.map((_,j)=>speaker(i+j)?.[1]||'n'),
    step:j=>{if(serial===seq)select(i+j)},
    tick:(time,duration)=>{
     if(serial!==seq)return
     if(!one&&time>=cuts[pos+1])select(pos+1)
     if(Number.isFinite(duration)&&duration>0)bar.value=time/duration
    }}
   u.onstart=()=>{stamp=performance.now()}
   u.cancel92=()=>{if(serial===seq){serial++;idle()}}
   u.onerror=()=>{if(serial===seq){idle();out.textContent=words('پخش نشد','Audio unavailable','Нет звука')}}
   u.onend=()=>{
    if(serial!==seq||!d.open)return
    if(!only&&mode===2){timer=setTimeout(()=>start(i),480);return}
    if(!only&&mode===1){
     out.textContent=words('حالا تو بگو','Your turn','Ваша очередь')
     timer=setTimeout(()=>i+1<rows.length?start(i+1):idle(),Math.max(1450,performance.now()-stamp+550));return
    }
    idle();if(!only){select(0,false);bar.value=1}
   }
   synth.speak(u)
  }
  get('close').onclick=()=>d.close()
  d.onclose=()=>{halt();d.remove()}
  all.onclick=()=>active?halt():start(pos)
  get('tr').setAttribute('aria-pressed','true')
  get('tr').onclick=()=>get('tr').setAttribute('aria-pressed',String(!d.classList.toggle('ruOnly')))
  get('rate').onclick=()=>{rate=(rate+1)%rates.length;get('rate').textContent=rates[rate]+'×';if(active)start(pos,single)}
  get('prev').onclick=()=>start(Math.max(0,pos-1),true)
  get('next').onclick=()=>start(Math.min(rows.length-1,pos+1),true)
  rows.forEach((row,i)=>get('line'+i).onclick=()=>active&&pos===i?halt():start(i,mode!==2))
  const switchMode=i=>{halt();mode=i
   list.hidden=i===3;vocabBox.hidden=i!==3;d.querySelector('footer').hidden=i===3
   d.classList.toggle('lex92',i===3)
   labels.forEach((_,j)=>get('mode'+j).setAttribute('aria-pressed',String(i===j)));out.textContent=policy[i]||''}
  labels.forEach((_,j)=>get('mode'+j).onclick=()=>switchMode(j))
  for(let j=0;j<2;j++){
   const sayWord=get('v'+j)
   sayWord.onclick=()=>{
    halt()
    synth?.cancel()
    if(!window.canListen92?.()){sayWord.classList.add('failed85');sayWord.title=words('صدا خاموش است','Speech is off','Звук выключен');return}
    active=true
    window.voice85(vocab[3*j],sayWord)
   }
   const ex=get('example'+j)
   if(ex)ex.onclick=()=>{const i=ruLines.indexOf(ex.textContent);if(i>=0){switchMode(0);start(i,true)}}
  }
  switchMode(0)
  d.showModal()
 }
 window.M63={recap91,lab,shortcuts,canView,expand,first,allowed,credited,focus,win,lessonWin,storyList,open,t}
}
