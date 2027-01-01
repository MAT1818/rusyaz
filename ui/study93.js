function memory95(x,w,el){
 const t=lbT, e=plE, norm=v=>String(v||'').normalize().toLowerCase().replace(/\u0301/g,'').replace(/[.!?،,؛…]+$/g,'').trim().replace(/\s+/g,' ')
 const labels=[t('معنی','Meaning'),t('یادآوری','Recall'),t('در جمله','Context'),t('دیکتهٔ شنیداری','Dictation')]
 const ru=w.ru,m=dictionary84.meaning(w)||w.m||'',k=norm(ru)
 const lex=`дом|Вот наш _.
квартира|У нас новая _.
университет|Это Московский государственный _.
врач|Моя сестра — _.
парк|Мы идём в _.
улица|Где эта _?
горы|Вдали видны _.
озеро|Рядом большое _.
самолёт|Наш _ уже взлетел.
поезд|Когда отправляется _?
такси|Вызовите _, пожалуйста.
автобус|Вот наш _!
книга|На столе лежит _.
телефон|У меня звонит _.
деньги|Где мои _?
часы|На стене висят _.
хлеб|Купи свежий _.
молоко|Я пью тёплое _.
вода|В стакане холодная _.
чай|Я люблю _ с лимоном.
яблоко|Я ем красное _.
груша|Эта _ сладкая.
борщ|На обед у нас _.
рыба|Сегодня на ужин _.
семья|Это моя _.
подруга|Анна — моя лучшая _.
идти|Мне пора _ домой.
спать|Пора ложиться _.
писать|Я учусь _ по-русски.
работать|Я начинаю _ в девять.
слушать|Я люблю _ музыку.
говорить|Вы умеете _ по-русски?
метро|Я еду на _.
замо́к|На двери висит _.
за́мок|На холме стоит старый _.
рынок|По субботам мы ходим на _.
кофе|Один _, пожалуйста.
с собой|Кофе _, пожалуйста.|36
билет|Где можно купить _?|32
билета|Два _, пожалуйста.|32
из|Я выхожу _ метро.|32
хожу|Я каждый день _ в школу пешком.|26
сколько стоит|_ этот хлеб?|16
доброе утро|_! Как вы спали?|1
спасибо|Большое _ за помощь!|25
пожалуйста|Один кофе, _.|36
магазин|Я иду в _ за фруктами.|35
аэропорт|Мы едем в _.|8
вокзал|Нам нужен Киевский _.|9
машина|Это моя _.|10
москва|_ — столица России.|5
город|Это мой родной _.|5
студент|Я _ первого курса.|2
учиться|Я хочу _ в Москве.|2
читать|Я люблю _ книги.|12
время|У меня есть свободное _.|15
купить|Я хочу _ яблоки.|35
есть|Я хочу _ суп.|22
пить|Я хочу _ воду.|18
идти пешком|До парка лучше _.|26
как дела|Привет! _?|25
спокойной ночи|_! До завтра!|27
домой|Пора идти _.|0
привет|_! Как дела?|25
до свидания|_! До завтра!|25
помощь|Спасибо за _!|3
больница|Где ближайшая _?|3
урок|Скоро начнётся _.|2
школа|Это наша _.|2
учитель|Он _ математики.|2
друг|Это мой лучший _.|40
мама|Моя _ дома.|24
папа|Мой _ работает.|24
сын|Это их _.|24
дочь|Это их _.|24
погода|Какая сегодня _?|4
лес|За домом густой _.|7
гора|Какая высокая _!|6
небо|Посмотри на _!|6
ехать|Нам пора _ на вокзал.|10
гулять|Мы любим _ в парке.|4
бежать|Я могу быстро _.|55
сидеть|Можно здесь _?|4
готовить|Я люблю _ борщ.|22
еда|Здесь вкусная _.|22
суп|Я ем горячий _.|22
завтрак|Что у нас на _?|16
обед|Пора на _.|22
ужин|Что на _?|23
музыка|Мне нравится эта _.|50
гитара|У меня есть _.|50
компьютер|Мой _ работает.|47
работа|Мне нравится моя _.|29
звонить|Можно вам _ вечером?|31
повторить|Вы можете _ вопрос?|2
понимать|Я начинаю _ по-русски.|2
любить|Важно _ свою работу.|52
жить|Я хочу _ в Москве.|5
строить|Они начали _ дом.|44
цена|Какая _ у этого товара?|35
рубль|У меня остался один _.|14
купить билет|Где можно _?|32
на метро|Я еду в центр _.|32
в парк|Мы идём гулять _.|4
на работу|Утром я еду _.|29
врачом|Я хочу стать _.|3`.split('\n').map(l=>l.split('|'))
 let idx=lex.findIndex(a=>norm(a[0])===k)
 if(k==='замок')idx=/قلعه|castle/i.test(m)||ru.includes('а́')?34:/قفل|lock/i.test(m)||ru.includes('о́')?33:-1
 if(k==='есть'&&!/خورد|eat/i.test(m))idx=-1
 let row=lex[idx],scene=Number(row?.[2]??idx)
 const parts=ru.trim().split(/\s+/)
 const blank=parts.reduce((best,p,i)=>p.length>parts[best].length?i:best,0)
 const fill=idx<0&&parts.length>=2
 const phrase=fill?parts.map((v,i)=>i===blank?'_':v).join(' '):row?.[1]?.includes('_')?row[1]:''
 const full=fill?ru:phrase.replace("_",()=>ru)

 const hash=Array.from(k).reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)
 if(scene<0){
 const cats={food:35,travel:9,transport:11,nature:7,home:1,city:5,health:3,work:29,education:2,family:24,time:15,money:14}
 const more={people:40,math:41,phys:42,eng:43,build:44,elec:45,auto:46,cs:47,hist:48,geo:49,leisure:50,body:51,feelings:52,func:53,gen:53,adj:54,verbs:55,med:3,school:2}
 const cat=window.lbCatOf(w)
 scene=more[cat]??cats[cat]??53
 }
 function art(){
 let n=scene>=40?4:scene<32?4:scene<36?2:1,src=scene>=40?'pro95':scene<16?'scene950':scene<32?'scene951':scene<36?'gridLR':'cafeLR',i=scene>=40?scene-40:scene<32?scene%16:scene%4
 
 if(scene<0)return '<div class="mu95" style="--h:'+hash%360+'"><span dir="ltr">'+e(ru.slice(0,2).toUpperCase())+'</span></div>'
 return '<div class="art95"><div style="width:'+n*104+'%;aspect-ratio:1;left:-'+(2+(i%n)*104)+'%;top:'+(-35.8-Math.floor(i/n)*171.6)+'%;background-image:url(ui/'+src+'.webp);background-size:'+(scene===36?'cover;background-position:center':'100% 100%')+'"></div>'+(idx<0?'<span class="topic95">'+e(t('فضای موضوعی','Topic'))+' · '+e(ru.slice(0,2).toUpperCase())+'</span>':'')+'</div>'
 }
 const retry=x.i>=x.limit, stats=w.skills95||{}, rev=x.reverse[x.i]
 let mode=rev?(phrase&&stats[1]?.[0]>0&&(!stats[2]||stats[2][0]<=stats[1][0])?2:1):0
 if(!m)mode=3;else if(!rev&&stats[0]?.[0]>=2&&(!stats[3]||stats[3][0]<stats[0][0]/2))mode=3
 let help=false, tried=false,played=false,self=false, answer=mode===0?m:ru
 const btn=(id,label,c='')=>'<button type="button" class="'+c+'" data-do="'+id+'">'+label+'</button>'
 const bar='<div class="track95"><i style="width:'+100*(x.i+1)/x.q.length+'%"></i></div>'
 el.innerHTML=plTop()+'<div class="wrap95"><div class="m95" translate="no"></div></div>'
 const root=el.querySelector('.m95'),q=s=>root.querySelector(s)
 const head=()=>bar+'<div class="cap95"><span>МИРА　/　'+(retry?t('تکرار','Retry'):labels[mode])+'</span><span dir="ltr">'+(x.i+1)+' / '+x.q.length+'</span></div>'
 let speechTimer
 function pronounce(delay=0){
  clearTimeout(speechTimer)
  speechTimer=setTimeout(()=>{
   if(x===LBX&&root.isConnected&&root.querySelector('.back95,.ask95 strong')&&!document.hidden)plSay(ru,.85)
  },delay)
 }
 function feedback(state){
  root.dataset.verdict=state
  const lines={
   know:t('✓ درست بود، قبول شد','✓ Correct · accepted'),
   soso:t('✓ قبول شد، با کمک','✓ Correct with help'),
   again:t('✕ اشتباهه، دوباره امتحان کن','✕ Incorrect · try again'),
   forgot:t('✕ اشتباه بود، قبول نشد','✕ Incorrect · not accepted'),
   compare:t('؟ تأیید خودکار نشد، معنی رو مقایسه کن','? Not verified · compare meanings'),
   review:t('◉ فقط نمایش پاسخ، خودت ارزیابی کن','◉ Answer revealed · rate yourself')
  }
  q('.verdict951').textContent=lines[state]
  if(state!=='review'&&state!=='compare')try{window.SFX?.play(state==='again'?'forgot':state)}catch{}
 }
 const notice='<div class="verdict951" role="status" aria-live="polite"></div>'
 function ask(){
 clearTimeout(speechTimer);delete root.dataset.verdict
 answer=mode===0?m:mode===2&&fill?parts[blank]:ru
 root.innerHTML=head()+notice+'<div class="ask95">'+(mode===3?btn('play','▶　'+t('گوش کن','Listen'),'gold95'):'<strong dir="auto">'+e(mode?m:ru)+'</strong>')+
 (mode===2?'<p dir="ltr">'+e(phrase.replace('_',' _____ '))+'</p>':'')+
 '<small>'+ (mode===0?t('معنی‌اش یادت هست؟','What does it mean?'):mode===2?t('فقط جای خالی رو بنویس','Fill the blank only'):mode===3?t('چه شنیدی؟','What did you hear?'):t('به روسی چی می‌شه؟','How do you say it in Russian?'))+'</small></div>'+
 '<form><input autocomplete="off" spellcheck="false" dir="auto" aria-label="'+labels[mode]+'" placeholder="'+(mode?'По-русски…':labels[0])+'"><div class="tip95" aria-live="polite"></div><button class="gold95">'+t('بررسی پاسخ','Check')+'</button></form><div class="controls95">'+btn('hint',t('سرنخ','Hint'))+btn('show',t('دیدن پاسخ','Reveal'))+(m?btn('switch',mode===3?t('متنی','Text'):'♫ '+t('دیکته','Dictation')):'')+'</div>'
 if(mode===0)pronounce();q('input').onkeydown=ev=>ev.stopPropagation();q('form').onsubmit=event=>{event.preventDefault();check()}
 q('input').onfocus=()=>setTimeout(()=>q('input')?.scrollIntoView({block:'center'}),280)
 }
 function check(){
 const value=norm(q('input').value)
 if(!value||mode===3&&!played){q('.tip95').textContent=mode===3&&!played?t('اول گوش کن','Listen first'):t('پاسخ رو بنویس','Enter an answer');return}
 if(value===norm(answer))return reveal(tried||help?'soso':'know')
 if(!mode){self=true;return reveal('compare')}
 if(tried)return reveal('forgot')
 tried=true;feedback('again')
 const mask=Array.from(norm(answer)).map((c,i)=>c===' '?'　':value[i]===c?e(c):'＿').join(' ')
 q('.tip95').innerHTML=t('✕ غلطه، حروف جاافتاده رو اصلاح کن','✕ Incorrect · fix the marked letters')+'<div dir="ltr">'+mask+'</div>'
 q('input').focus()
 }
 function reveal(grade,shown=false){
 const compare=grade==='compare',val=q('input')?.value||''
 root.innerHTML=head()+notice+art()+'<div class="back95">'+
 '<strong dir="ltr">'+e(ru)+'</strong>'+btn('play','▶','sound95')+'<div dir="auto">'+e(m)+'</div>'+
 (phrase?'<p dir="ltr">'+e(full)+' '+btn('example','♫','sound95')+'</p>':'')+
 (val&&grade!=='know'?'<small dir="auto">'+t('پاسخ تو ‌','Your answer · ')+'<bdi>'+e(val)+'</bdi>'+'</small>':'')+'</div>'+
 (grade==='forgot'&&!shown&&!retry?'<div class="result95">'+t('این کارت دوباره مرور می‌شه','This card will return')+'</div>':'')+
 (retry?btn('retry',t('ادامه','Next'),'gold95'):grade==='soso'||grade==='know'||grade==='forgot'&&!shown?btn(grade,t('ادامه','Next'),'gold95'):'<div class="controls95">'+['forgot','soso',...(help?[]:['know'])].map(g=>btn(g,e(plS('lb_'+g)))).join('')+'</div>')
  feedback(shown?'review':grade);pronounce(shown||compare?0:365)
 }
 root.onclick=ev=>{
 const b=ev.target.closest('button[data-do]');if(!b||!root.contains(b)||x!==LBX)return
 const action=b.dataset.do
 if(action==='play'||action==='example'){clearTimeout(speechTimer);played=true;plSay(action==='play'?ru:full,.85);return}
 if(action==='switch'){if(tried)help=true;mode=mode===3?(rev?1:0):3;played=false;ask();return}
 if(action==='hint'){help=true;q('.tip95').textContent=answer.split(/\s+/).map(v=>v[0]+'·'.repeat(Math.min(12,v.length-1))).join(' ');q('input').focus();return}
 if(action==='show'){self=true;if(tried)help=true;reveal('forgot',true);return}
 if(!retry){
 const counts=[...(stats[mode]||[0,0,0])];const slot=self&&action==='know'?3:['know','soso','forgot'].indexOf(action);counts[slot]=(counts[slot]||0)+1
 w.skills95={...stats,[mode]:counts}
 ;(x.log95??=[]).push([mode,self&&action==='know'?'self':action])
 lbSave()
 }
 x.flipped=true;lbGradeClick(retry?'soso':action)
 }
 ask()
}

import {dict} from './fa93.js'
const prompts='اسمتان چیست؟|چه کمکی از دستم برمی‌آید؟|کی به شما زنگ بزنم؟|جمعه وقت دارید؟|کِی و کجا همدیگر را ببینیم؟|چند بلیت و به چه مقصدی؟|فقط رفت؟|کجا برویم؟|هشتصد روبل می‌شود. چطور پرداخت می‌کنید؟|معمولاً چطور سر کار می‌روید؟|چرا امروز پیاده می‌روید؟|در شهر ما به چه چیزی علاقه دارید؟|دوست دارید کجا بروید؟|چه مشکلی دارید؟|چه موقع می‌توانید بیایید؟|کجایید؟ منتظرتان هستیم.|پس چه پیشنهادی دارید؟|موافق دورکاری هستید؟|پس تکلیف ارتباط با دیگران چه می‌شود؟|چرا به جلسه نیامدید؟|چطور می‌شود در آینده از این مشکل جلوگیری کرد؟|اگر زمان تغییر کند چه؟|با چه کسی زندگی می‌کنید؟|از چه چیزی خوشتان نمی‌آید؟|چهارشنبه برایتان مناسب است؟|چه ساعتی؟|کاپشن چه مشکلی پیدا کرده؟|می‌خواهید چه کار کنید؟|بهترین راه برای رفتن به مرکز شهر چیست؟|کجا باید خط عوض کنم؟|چرا سر کلاس نبودید؟|چه زمانی برای ملاقات مناسب است؟|برای بازگشایی سالن چه چیزهایی لازم است؟|چطور پیدایشان می‌کنید؟|چرا کار هنوز آماده نیست؟|کی نتیجه را تحویل می‌دهید؟|چه چیزی در این شغل برایتان جذاب است؟|چه ساعت کاری برایتان مناسب است؟|چطور نتیجه‌گیری‌های کمیسیون را بررسی می‌کنید؟|همین کافی است؟|چه پیشنهادی می‌دهید؟'.split('|')
function install(dict,prompts){
 const t=(fa,en,ru)=>window.M63?.t?.(fa,en,ru)||en
 const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const clean=x=>String(x||'').replace(/<[^>]*>|\u0301/g,'').replace(/\s+/g,' ').trim()
 const norm=x=>clean(x).toLowerCase().replaceAll('ё','е')
 const key=x=>norm(x).replace(/[.!?…»«]+/g,'').trim()
 const translations=new Map(Object.entries(dict).map(([k,v])=>[key(k),v]))
 const fa=()=>typeof lang!=='undefined'?lang==='fa':t('fa','en','ru')==='fa'
 function meaning(text,lid){
  if(!text)return ''
  const k=key(text)
  if(fa()&&translations.has(k))return translations.get(k)
  const known=window.trans90?.[text]
  if(known)return known[fa()?0:1]
  try{
   const sp=window.PACK?.spec(lid)
   for(const e of [...(sp?.card?.ex||[]),...(sp?.sents||[]),...(sp?.words||[])]){
    if(key(e.ru)!==k)continue
    const s=e.tr||e.gl||e.m
    if(typeof s==='string')return s.split('|')[fa()?1:0]||s.split('|')[0]
    if(s)return s[fa()?'fa':'en']||s.en||''
   }
  }catch{}
  return ''
 }
 function tr(text,lid){
  const m=meaning(text,lid)
  return m?'<details class="tr93"><summary>'+t('ترجمه','Translation','Перевод')+'</summary><div dir="auto">'+esc(m)+'</div></details>':''
 }
 function feedback(q,fb){
  const a=fb.show||q.show
  for(const s of [q.example77,q.full,q.line87,q.html?.split('px-s ru">')[1]?.split('</p>')[0],q.say,q.w,a]){
   if(!s)continue
   const r=tr(clean(s).replace(/_+|＿|…/,()=>a),q.les)
   if(r)return r
  }
  return ''
 }
 const hour=3600000
 function balance(now=Date.now()){
  let events={},ends=[]
  try{events=JSON.parse(localStorage.getItem('miraLife93')||'{}')||{}}catch{}
  for(const time of Object.values(events).filter(Number.isFinite).sort((a,b)=>a-b)){
   ends=ends.filter(x=>x>time)
   if(ends.length<12)ends.push((ends.at(-1)||time)+hour)
  }
  ends=ends.filter(x=>x>now)
  return {events,remaining:12-ends.length,next:ends[0]||0}
 }
 function label(){
  const {remaining,next}=balance(),s=Math.max(0,Math.ceil((next-Date.now())/1000))
  return '♥ '+remaining+' / 12'+(next?'　+1 '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'')
 }
 const hearts=()=>'<div dir="ltr" class="lives87 life93">'+label()+'</div>'
 function refresh(){
  const badges=document.querySelectorAll('.life93')
  if(!badges.length)return
  const s=label()
  for(const b of badges)if(b.textContent!==s)b.textContent=s
 }
 function can(){
  if(balance().remaining)return true
  const host=document.querySelector('dialog[open]')||document.body
  document.getElementById('empty93')?.remove()
  const el=document.createElement('div');el.id='empty93';el.setAttribute('role','alert')
  el.textContent=t('جان نداری. زمان تا جان بعدی','Next heart in','Следующее сердце через')+' '+label().split('+1 ').pop()
  host.append(el);setTimeout(()=>el.remove(),4000)
  return false
 }
 function spend(){
  if(!can())return false
  let {events,remaining}=balance()
  if(remaining===12)events={}
  events[crypto.randomUUID()]=Date.now()
  localStorage.setItem('miraLife93',JSON.stringify(events));refresh()
  return true
 }
 setInterval(refresh,1000)
 function align(a,b){
  a=Array.from(a);b=Array.from(b).slice(0,a.length+80)
  const d=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i+j))
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
   d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+Number(a[i-1]!==b[j-1]))
  let i=a.length,j=b.length,out=[]
  while(i||j){
   if(i&&j&&d[i][j]===d[i-1][j-1]+Number(a[i-1]!==b[j-1]))out.push([a[--i],b[--j]])
   else if(i&&d[i][j]===d[i-1][j]+1)out.push([a[--i],''])
   else out.push(['',b[--j]])
  }
  return out.reverse()
 }
 function diff(a,b,blank=false){
  return align(norm(a),norm(b)).map(([x,y])=>x===y?'<b>'+esc(x)+'</b>':'<em>'+(blank?(x?'_':'×'):esc(!x?'+'+y:!y?x+'·':x))+'</em>').join('')
 }
 function mask(a,b){
  return '<span class="fix93">'+t('از اول بنویس. جای خالی را درست کن و × را حذف کن.','Retype from the start. Fill gaps and remove ×.','Напишите заново. Заполните пропуски и уберите ×.')+'<span dir="ltr">'+diff(a,b,true)+'</span></span>'
 }
 function run(d,n,done,line,roles,tone,lang){
  const [name,...rows]=roles[n]?.split('|')||['МИРА']
  const extra=[
   ['Откуда вы?','Я из Ирана.','اهل کجا هستید؟','من اهل ایرانم.','I’m from Iran.'],
   ['Вам показать дорогу?','Да, пожалуйста.','راه را نشانتان بدهم؟','بله، لطفاً.','Yes, please.'],
   ['Вам удобно утром?','Лучше после обеда.','صبح برایتان مناسب است؟','بعد از ناهار بهتر است.','After lunch is better.']
  ]
  const base=roles.slice(0,n).reduce((a,r)=>a+(r.split('|').length-1)/3,0)
  let pairs=[]
  for(let j=0;j<rows.length;j+=3)pairs.push([rows[j],rows[j+1],prompts[base+j/3],...(window.trans90[rows[j+1]]||[])])
  if(pairs.length===1)pairs.push(extra[n])
  if(line){
   const words=line.split(/\s+/),mid=Math.ceil(words.length/2),m=meaning(line,d.dataset.lesson)
   pairs=[['',words.slice(0,mid).join(' ')],['',words.slice(mid).join(' ')],['',line,'',m,m]]
  }
  const plan=[pairs[0],pairs[1],pairs[2]||pairs[0],pairs.at(-1)]
  d.querySelector(':scope > progress')?.remove()
  const box=document.createElement('section');box.className='studio93';d.append(box)
  let index=0,rec,paid=false,passed=false
  function stop(){
   if(rec){rec.onend=rec.onerror=rec.onresult=null;try{rec.abort()}catch{}rec=null}
   window.speechSynthesis?.cancel()
  }
  d.addEventListener('close',stop,{once:true})
  const get=s=>box.querySelector(s)
  const words=s=>norm(s).match(/[а-яa-z0-9]+/g)?.map(w=>({'1':'один','2':'два','3':'три','5':'пять','10':'десять'}[w]||w))||[]
  function turn(){
   stop()
   const [prompt,target,pfa,mfa,men]=plan[index],m=lang==='fa'?mfa:men
   const hidden=!!m&&!paid&&(index===3||index===2&&pairs.length===2)
   const instruction=hidden?t('به روسی جواب بده','Answer in Russian','Ответьте по-русски'):t('این متن روسی را بلند بخوان','Read this aloud','Прочитайте вслух')
   const play=(id,v)=>'<button type="button" data-'+id+'>'+v+'</button>'
   box.innerHTML='<header><b dir="ltr">'+esc(line?'МИРА':name)+'</b><strong dir="ltr">'+(index+1)+' / 4</strong></header><div class="steps93">'+plan.map((_,j)=>'<i class="'+(j<index?'past':j===index?'here':'')+'"></i>').join('')+'</div>'+
    (prompt?'<div class="other93"><small>'+t('طرف مقابل','Partner','Собеседник')+'</small><div dir="ltr" lang="ru">'+esc(prompt)+'</div>'+(lang==='fa'?'<div>'+esc(pfa)+'</div>':'')+play('hear','▷ '+t('شنیدن سؤال','Listen','Слушать'))+'</div>':'')+
    '<div class="say93"><small>'+instruction+'</small><strong dir="auto" lang="'+(hidden?lang:'ru')+'">'+esc(hidden?m:target)+'</strong>'+
    (hidden?play('reveal',t('نمایش متن روسی · هزینه ۱ ♥','Show Russian · 1 ♥','Показать текст · 1 ♥')):'<div dir="auto">'+esc(m)+'</div>'+play('play','▷ '+t('نمونه','Model','Образец'))+play('slow','▷ 0.75×'))+
    '</div><div class="actions93">'+play('mic','● '+t('شروع صحبت','Speak','Говорить'))+play('alt',t('پاسخ تایپی','Type instead','Написать'))+'</div><form hidden><input type="text" lang="ru" dir="ltr" autocomplete="off" spellcheck="false" required maxlength="250"><button>'+t('بررسی','Check','Проверить')+'</button></form><output aria-live="polite"></output><footer>'+t('بعد از پاسخ درست، دکمهٔ ادامه را بزن.','When correct, tap Continue.','После верного ответа нажмите «Далее».')+'</footer>'+play('next',index===3?t('پایان تمرین','Finish','Готово'):t('ادامه','Continue','Далее'))
   const next=get('[data-next]'),mic=get('[data-mic]'),out=get('output'),form=get('form')
   next.hidden=true
   function listen(text,rate){
    if(rec)return
    if(!window.speechSynthesis){out.textContent=t('پخش صدا در دسترس نیست','Audio unavailable','Нет звука');return}
    stop();const u=new SpeechSynthesisUtterance(text);u.lang='ru-RU';u.rate=rate;speechSynthesis.speak(u)
   }
   if(prompt)get('[data-hear]').onclick=()=>listen(prompt,.95)
   if(hidden)get('[data-reveal]').onclick=()=>{if(!passed&&!paid&&spend()){paid=true;turn()}}
   else{
    get('[data-play]').onclick=()=>listen(target,.92)
    get('[data-slow]').onclick=()=>listen(target,.75)
   }
   const expected=words(target)
   function check(value,typed){
    if(passed||!paid&&!can())return
    const got=words(value)
    if(!got.length)return fail()
    const result=align(expected,got)
    passed=result.every(([a,b])=>a===b)
    if(!passed){if(!balance().remaining){can();return}spend()}
    tone(passed?5:6)
    out.innerHTML='<small>'+ (typed?t('نوشتهٔ تو','Your answer','Ваш ответ'):t('برداشت میکروفون · مقایسهٔ متن، نه سنجش دقیق صدا','Recognized words · text comparison only','Распознанная речь · сравнение текста'))+'</small><div dir="ltr" lang="ru">'+result.map(([a,b])=>a===b?'<b>✓ '+esc(b)+'</b>':'<em>× '+esc(b||'＿')+'</em>').join(' ')+'</div>'+
     (!passed&&!hidden?(typed?mask(target,value):'<small>'+t('حروف هدف · نقطه یعنی حرف جاافتاده، + یعنی اضافه','Target · missing · or extra +','Цель · пропуск · или лишнее +')+'</small><div dir="ltr">'+diff(expected.join(' '),got.join(' '))+'</div>'):'')+
     (passed&&hidden?'<strong dir="ltr">'+esc(target)+'</strong>':'')
    get('footer').textContent=passed?t('درست بود!','Correct!','Верно!'):t('با نمونه فرق داشت. دوباره امتحان کن.','Different from the model. Try again.','Есть отличия. Попробуйте ещё раз.')
    if(passed){
     next.hidden=false;get('.actions93').hidden=form.hidden=true;get('[data-reveal]')?.remove()
    }else if(typed){form.reset();form.querySelector('input').focus()}
    ;(passed?next:out).scrollIntoView({block:'nearest'})
   }
   function fail(){
    stop();mic.disabled=false;box.classList.remove('live')
    out.textContent=t('صدا دریافت نشد. دوباره بگو یا تایپ کن. جانی کم نشد.','No speech received. Retry or type. No heart lost.','Нет речи. Повторите или напишите. Сердце сохранено.')
   }
   mic.onclick=()=>{
    if(passed||!paid&&!can())return
    stop();form.hidden=true
    try{
     rec=new (window.SpeechRecognition||window.webkitSpeechRecognition)()
     rec.lang='ru-RU';rec.maxAlternatives=3
     rec.onresult=e=>{
      const choices=Array.from(e.results[0],x=>x.transcript)
      stop();mic.disabled=false;box.classList.remove('live')
      check(choices.find(x=>words(x).join(' ')===expected.join(' '))||choices[0],false)
     }
     rec.onerror=rec.onend=fail
     mic.disabled=true;box.classList.add('live')
     out.textContent=t('دارم گوش می‌دهم…','Listening…','Слушаю…');rec.start()
    }catch{fail()}
   }
   get('[data-alt]').onclick=()=>{stop();mic.disabled=false;box.classList.remove('live');form.hidden=false;form.querySelector('input').focus()}
   form.onsubmit=e=>{e.preventDefault();check(form.querySelector('input').value,true)}
   next.onclick=()=>{if(!passed)return;paid=passed=false;index++;stop();if(index<4)turn();else{box.remove();done()}}
   box.scrollIntoView({block:'nearest'})
  }
  turn()
 }
 window.X93={tr,feedback,run,mask,spend,can,hearts,balance}
}
export function study93(html){
 const begin=html.indexOf("function lbRenderPlx(){if(!LBX)return;")
 const end=html.indexOf("function lbFlip(){",begin)
 const grad="(LB.retired??={})[id]=Date.now();delete LB.w[id]"
 if(begin>=0&&end>begin&&html.includes(grad)){
 const render=memory95.toString()+'\nfunction lbRenderPlx(){if(!LBX)return;if(LBX.i>=LBX.q.length)return lbRenderSummary();const w=lbCard();if(!w){LBX.i++;return lbRenderPlx()}const el=$("plin");if(!el)return;try{return memory95(LBX,w,el)}catch(error){console.warn(error);return old95()}}\n'
 html=html.slice(0,begin)+render+html.slice(begin).replace("function lbRenderPlx()","function old95()")
 html=html.replace('M63.win(new Set(LBX.q).size,','if(!LBX.log95)M63.win(new Set(LBX.q).size,').replace('window.SFX&&SFX.play(g)','!document.querySelector(".m95")&&window.SFX&&SFX.play(g)').replace(grad,"w.gap95=Math.min(90,Math.max(14,(w.gap95||7)*2));w.due=lbDayStart(w.gap95);w.checks=[w.due]")
 .replace("w.known84=g==='know'","if(g!=='know')w.gap95=0;w.known84=g==='know'")
 .replace("plE(M6.label('policy'))",'plE(lbT("مرور دوطرفه · کارت‌ها پس از تسلط حفظ می‌شن","Two-way review · mastered cards stay saved"))')
 .replace('clearTimeout(window.__lbT);LBX=null}', `if(el&&LBX.log95){
 const logs=LBX.log95,labels=[lbT('معنی','Meaning'),lbT('یادآوری','Recall'),lbT('جمله','Context'),lbT('دیکته','Dictation')]
 el.querySelector('.pl-act')?.insertAdjacentHTML('beforebegin','<b>'+lbT('مستقل از کل تلاش‌ها','Independent / attempts')+'</b><div class="report95">'+labels.map((l,i)=>{const a=logs.filter(v=>v[0]===i);return a.length?'<span>'+l+' <b dir="ltr">'+a.filter(v=>v[1]==='know').length+' / '+a.length+'</b></span>':''}).join('')+'</div>')
 }clearTimeout(window.__lbT);LBX=null}`)
 }

 const patch=(a,b)=>{if(!html.includes(a))throw Error('Missing 9.3 hook '+a);html=html.replace(a,()=>b)}
 const tag='<script id="app-changelog">'
 patch(tag,'<link rel="stylesheet" href="ui/study93.css"><script>('+install+')('+JSON.stringify(dict)+','+JSON.stringify(prompts)+')</script>'+tag)
 patch('STY.kb=STY.coarse','STY.kb=false')
 html=html.replaceAll('inputmode="none"','inputmode="text"').replace("${PL.kb?plKbHTML():''}","")
 patch('<span class="nh-nm">МИРА</span>','<span class="nh-nm">МИРА<small class="version93">9.5.1</small></span>${X93.hearts()}')
 patch("if(!item||s.fb)return null;const q=item.q;","if(!item||s.fb||!X93.can())return null;const q=item.q;")
 patch("h+='</div>';if(!fb.ok)h+=lbOffer(q)","h+=X93.feedback(q,fb)+'</div>';if(!fb.ok)h+=lbOffer(q)")
 patch("'<mark>'+form+'</mark>'))+'</div>'","'<mark>'+form+'</mark>'))+X93.tr(ex[side])+'</div>'")
 patch("if(!ok&&!g.bad)h+=C87.card","h+=X93.feedback(q,g);if(!ok&&!g.bad)h+=C87.card")
 patch('if(st.g)return;const g=grade(q,st);',`if(st.g||!X93.can())return;const g=grade(q,st);
 if(!g.ok){
  X93.spend()
  const el=document.getElementById('pxin')
  if(q.mode==='typed'&&el&&!st.retry93){
   st.retry93=true;el.insertAdjacentHTML('beforebegin',X93.mask(g.show||q.show,g.user||el.value));st.val=el.value='';el.focus();return
  }
 }`)
 patch('function wdAnswer(k){','function wdAnswer(k){if(!X93.can())return;')
 patch('if(!ok){const alt=WDQ.find','if(!ok){X93.spend();const alt=WDQ.find')
 patch('if(z.sel!=null)return;z.sel=i;const ok=i==q.ok?1:0;','if(z.sel!=null||!X93.can())return;z.sel=i;const ok=i==q.ok?1:0;if(!ok)X93.spend();')
 patch('if(!ok){const row=GM.find','if(!X93.can())return;if(!ok){X93.spend();const row=GM.find')
 patch('const ok=exact||close;if(ok)STY.score++;',`if(!X93.can())return;const ok=exact;if(!ok){
 X93.spend();if(!i.dataset.retry93){i.dataset.retry93='1';i.insertAdjacentHTML('beforebegin',X93.mask(cands[0],val));i.value='';i.focus();return}
 }if(ok)STY.score++;`)
 html=html.replaceAll('if(bx.dataset.d)return;bx.dataset.d=1;const k=+b.dataset.k', 'if(bx.dataset.d||!X93.can())return;if(+b.dataset.k!==0)X93.spend();bx.dataset.d=1;const k=+b.dataset.k')
 patch('if(r.dataset.d)return;r.dataset.d=1;const ok=n(v)==n(a);',`if(r.dataset.d||!v.trim()||!X93.can())return;const ok=n(v)==n(a);
 if(!ok){X93.spend();if(!r.dataset.retry93){r.dataset.retry93='1';r.innerHTML=X93.mask(a,v);$("w"+i).value='';$("w"+i).focus();return}}
 r.dataset.d=1;`)
 patch("if(box.dataset.d)return;box.dataset.d=1;const ok=a.dataset.ok=='1';","if(box.dataset.d||!X93.can())return;box.dataset.d=1;const ok=a.dataset.ok=='1';if(!ok)X93.spend();")
 patch('EQ.typed=inp.value;EQ.res=ok;ecGrade(c,ok);',`if(!X93.can())return;if(!ok){
 X93.spend();if(!inp.dataset.retry93){inp.dataset.retry93='1';inp.insertAdjacentHTML('beforebegin',X93.mask(c[3][0],inp.value));inp.value='';inp.focus();return}}
 EQ.typed=inp.value;EQ.res=ok;ecGrade(c,ok);`)
 return html
}