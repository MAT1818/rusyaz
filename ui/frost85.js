export function polish(html){
 const code='<link rel="stylesheet" href="ui/frost85.css"><script>('+frost85+')()</script>'
 return html.replace(/  for\(let i=0;i<ws.length;i\+=5\)\{out.push\(\{k:'table',head:null,ttl:'Words\|واژه‌ها'[^\n]+/,'  out[0].chips="";return out}')
 .replace(/ out.push\(\{k:'recap',lab:RLAB,[^\n]+/,' return out}')
 .replace(/function tpMenu\(\)[^]*?function tpTick/,s=>s.replaceAll('$("m").innerHTML=h;','$("m").innerHTML=window.bar85(25)+h;window.keyboard85();'))
 .replace('else{tp.err++;const el=',"else{tp.err++;window.error85(exp);const el=")
 .replace('$("m").innerHTML=cxPage();cxInit()','$("m").innerHTML=window.bar85(18)+cxPage();cxInit();window.calc85()')
 .replace("const i=document.getElementById('fl-in');if(i&&!i.disabled)", "window.readWord85();const i=document.getElementById('fl-in');if(i&&!i.disabled)")
 .replace('<script id="app-changelog">',()=>code+'<script id="app-changelog">')
}
function frost85(){
 const t=(fa,en,ru)=>window.miraRU?ru:window.miraText?.(en,lang==='fa'?fa:en)??(lang==='fa'?fa:en)
 const el=id=>document.getElementById(id)
 function credit(){
  const v=parent.document.querySelector('meta[name=app-version]')?.content||document.querySelector('meta[name=app-version]')?.content
  if(el('m')&&v)el('m').dataset.ver85='Mira  ·  '+v
 }
 credit();document.addEventListener('DOMContentLoaded',credit)
 window.voice85=(word,button)=>{
  const fail=()=>{if(button)button.title=t('پخش نشد، دوباره بزن','Tap to retry','Нажмите ещё раз'),button.classList.add('failed85')}
  if(!window.speechSynthesis)return fail()
  const u=new SpeechSynthesisUtterance(word)
  u.lang='ru-RU';u.rate=.88;u.onerror=fail
  u.onstart=()=>button?.classList.add('playing85')
  u.onend=()=>button?.classList.remove('playing85')
  speechSynthesis.speak(u)
 }
 let last=''
 window.readWord85=()=>{
  const b=document.querySelector('.fl-wd .fl-say')
  if(!b){last='';return}
  if(last!==b.dataset.t){last=b.dataset.t;window.voice85(last,b)}
 }
 window.bar85=id=>'<div class="bar85"><button data-tool85="home">‹　'+M6.label('tools')+'</button><b>'+(id===25?'Й Ц У К Е Н':'ƒ ( x )')+'</b></div>'
 window.keyboard85=()=>{
  const keys=el('tpkc')
  if(!keys){
   const next=[...document.querySelectorAll('.tlv:not(:disabled)')].find(x=>!x.classList.contains('ok'))
   if(next){const b=document.createElement('button');b.textContent=t('ادامهٔ تمرین','Resume','Продолжить')+' · '+next.dataset.lv;b.onclick=()=>next.click();document.querySelector('.bar85').append(b)}
   return
  }
  const restart=document.createElement('button'),bad=document.createElement('output'),errors=new Map()
  restart.textContent='↻ '+t('از نو','Restart','Заново')
  restart.onclick=()=>tpStart(tp.lvl)
  document.querySelector('.bar85').append(bad,restart)
  window.error85=x=>{
   errors.set(x,(errors.get(x)||0)+1)
   bad.textContent=[...errors].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,n])=>(k===' '?'␣':k)+' × '+n).join('   ')
  }
  let shift=false
  keys.addEventListener('click',e=>{
   const key=e.target.closest('.key');if(!key||!tp.run)return
   const code=key.id.slice(2)
   if(code.startsWith('Shift'))shift=!shift
   else{tpKey({code,shiftKey:shift,getModifierState:()=>false,preventDefault(){}});shift=false}
   keys.classList.toggle('shift85',shift)
  })
 }
 const history=[]
 window.calc85=()=>{
  const input=el('cxin'),box=document.createElement('section')
  box.className='graph85';box.dir='ltr'
  box.innerHTML='<div></div><canvas width="820" height="280"></canvas><label>± <output>10</output>　<input type="range" min="2" max="40" value="10"></label><output></output>'
  input.closest('.card')?.after(box)
  if(!box.isConnected)el('m').append(box)
  const [list,canvas,label,out]=box.children,z=label.lastChild,ctx=canvas.getContext('2d')
  function chips(){
   list.replaceChildren()
   for(const expr of new Set(['x^2','sin(x)','1/x',...history])){
    const b=document.createElement('button');b.textContent=expr;b.onclick=()=>{input.value=cxS.ci=expr;drawGraph();if(!/x/i.test(expr))cxRun()};list.append(b)
   }
  }
  function drawGraph(){
   const span=+z.value,src=input.value.trim()
   label.firstElementChild.textContent=span
   canvas.hidden=label.hidden=true;out.textContent=''
   el('cxw').textContent=el('cxr').textContent=''
   el('cxwb').hidden=true
   if(src.length>120)return
   try{
    const ast=cxParse(src)
    if(!/\bx\b/i.test(src)||/[∫ΣΠ]|sum|prod|integr/i.test(src)){
     if(!/[∫ΣΠ]|sum|prod|integr/i.test(src))cxRun()
     return
    }
    ctx.clearRect(0,0,820,280)
    for(let i=0;i<=20;i++){
     ctx.fillStyle=i===10?'#90b8cd':'#749acc33'
     ctx.fillRect(i*41,0,1,280);ctx.fillRect(0,i*14,820,1)
    }
    ctx.lineWidth=3;ctx.strokeStyle='#27bda6';ctx.beginPath()
    let prev=NaN
    for(let i=0;i<=820;i++){
     let y
     try{y=140-140*cxEv(ast,{x:(i-410)*span/410})/span}catch{y=NaN}
     if(Number.isFinite(y))Math.abs(y-prev)<240?ctx.lineTo(i,y):ctx.moveTo(i,y)
     prev=y
    }
    ctx.stroke();el("cxr").textContent="y = "+src;canvas.hidden=label.hidden=false
   }catch{}
  }
  function remember(){
   const s=input.value.trim()
   if(!s||s.length>60||history.includes(s))return
   history.unshift(s);history.length=Math.min(5,history.length);chips()
  }
  let frame
  function redraw(){cancelAnimationFrame(frame);frame=requestAnimationFrame(drawGraph)}
  input.addEventListener('input',redraw)
  input.addEventListener('change',remember)
  input.addEventListener('keydown',e=>{if(e.key==='Enter')remember()})
  z.oninput=redraw
  el('m').addEventListener('click',function onClick(event85){if(!box.isConnected)return el('m').removeEventListener('click',onClick);if(event85.target.closest('[data-ex]')){canvas.hidden=label.hidden=true;remember()}else if(event85.target.closest('[data-ck],[data-cbs],[data-cc],[data-dg],[data-rl],[data-cx]'))redraw()})
  chips();drawGraph()
 }
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-tool85]');if(!btn||btn.disabled)return
  const id=btn.dataset.tool85
  if(id==='home'){tpStop();return homeView('tools')}
  if(id==='18'||id==='25'){navGo(+id);window.scrollTo(0,0);return}
  const d=document.createElement('dialog')
  d.className='mini85'
  const make=(tag,label='',parent=d)=>{const a=document.createElement(tag);a.textContent=label;parent.append(a);return a}
  const button=(title,fn,p)=>{const b=make('button',title,p);b.type='button';b.onclick=fn;return b}
  button('×',()=>d.close()).className='close85'
  make('h2',btn.textContent)
  document.body.append(d);d.onclose=()=>d.remove();d.showModal()
  if(id==='near'){
   const city=make('input');city.placeholder=t('شهر یا محله','City or district','Город или район');city.value='Москва'
   for(const name of ['Метро','Аптека','Супермаркет','Банкомат','Копицентр','Библиотека','Парк','Кафе']){
    button(name+' ↗',()=>window.open('https://yandex.ru/maps/?text='+encodeURIComponent(city.value+' '+name),'_blank','noopener'))
   }
   return
  }
  if(id==='money'||id==='dates'){
   const money=id==='money',key='daily85_'+id,store=parent.lessonStore
   let entries=JSON.parse(store.getItem(key)||'[]')
   const month=make('input')
   month.type='month';month.value=new Date().toLocaleDateString('sv-SE').slice(0,7);month.hidden=!money
   make('small',t('فقط روی همین دستگاه ذخیره می‌شود','Saved only on this device','Сохранено только на этом устройстве'))
   const total=make('h3'),form=make('form'),name=make('input','',form),amt=make('input','',form)
   name.placeholder=t('عنوان','Title','Название');name.required=amt.required=true;name.maxLength=60
   amt.type=money?'number':'date';amt.step=money?'0.01':'1';amt.placeholder=t('درآمد مثبت، خرج منفی ₽','Income + / expense − ₽','Доход + / расход − ₽')
   make('button',t('ثبت','Save','Сохранить'),form)
   const list=make('div')
   const refresh=()=>{
    list.replaceChildren()
    const rows=entries.filter(a=>!money||a.month===month.value)
    if(!money)rows.sort((a,b)=>a.v.localeCompare(b.v))
    total.textContent=money?rows.reduce((s,a)=>s+Number(a.v),0).toLocaleString(undefined,{maximumFractionDigits:2})+' ₽':t('موعدهای ثبت‌شده','Saved dates','Даты')+' · '+rows.length
    if(money){
     const sum=sign=>rows.reduce((n,a)=>Math.sign(+a.v)===sign?n+Number(a.v):n,0).toFixed(2)
     make('small',t('درآمد','Income','Доход')+' '+sum(1)+' ₽　·　'+t('هزینه','Expenses','Расходы')+' '+sum(-1)+' ₽',list)
    }
    for(const a of rows){
     const n=Date.parse(a.v)-Date.parse(new Date().toLocaleDateString('sv-SE'))
     const row=make('p',a.name+'　'+a.v+(money?' ₽':'　'+(n/86400000)+' '+t('روز','days','дн.')),list)
     button('×',()=>{entries=entries.filter(r=>r!==a);save()},row)
    }
   }
   const save=()=>{store.setItem(key,JSON.stringify(entries));refresh()}
   month.onchange=refresh
   form.onsubmit=e=>{e.preventDefault();if(!name.value.trim())return;entries.push({name:name.value,v:amt.value,month:month.value});save();form.reset()}
   refresh();return
  }
  const phrases={
   guide:[['Какие документы нужны?','چه مدارکی لازم است؟','Which documents do I need?'],['Мне нужна сим-карта.','سیم‌کارت می‌خواهم.','I need a SIM card.'],['Как открыть счёт?','چطور حساب باز کنم؟','How do I open an account?'],['Где я могу получить ключ?','کلید را از کجا بگیرم؟','Where can I get the key?'],['Можно копию договора?','یک نسخه از قرارداد را می‌دهید؟','Can I get a copy of the contract?']],
   student:[['Есть скидка для студентов?','تخفیف دانشجویی دارید؟','Is there a student discount?'],['Вот мой студенческий билет.','این کارت دانشجویی من است.','Here is my student ID.'],['Где деканат?','دفتر دانشکده کجاست؟','Where is the dean’s office?'],['Как продлить книгу?','چطور کتاب را تمدید کنم؟','How can I renew this book?'],['Когда пересдача?','امتحان مجدد کی است؟','When is the resit?']],
   talk:[['На какой станции пересадка?','کدام ایستگاه باید خط عوض کنم؟','Where do I change lines?'],['Можно без сахара?','می‌شود بدون شکر باشد؟','Can I have it without sugar?'],['Мне нужен пластырь.','چسب زخم می‌خواهم.','I need a plaster.'],['Можно оплатить картой?','می‌توانم با کارت پرداخت کنم؟','Can I pay by card?'],['Остановите здесь, пожалуйста.','لطفاً همین‌جا توقف کنید.','Please stop here.'],['Повторите помедленнее, пожалуйста.','لطفاً آهسته‌تر تکرار کنید.','Please repeat more slowly.']]
  }
  if(!window.miraRU)button(t('تمرین یادآوری','Recall practice','Практика'),()=>{
   const pairs=[...phrases[id]],panel=make('section')
   d.querySelectorAll('button:not(.close85)').forEach(b=>b.remove())
   function ask(){
    panel.replaceChildren()
    const [ru,fa,en]=pairs.shift()
    make('h3',t(fa,en,ru),panel)
    const reveal=button(t('نمایش پاسخ','Show answer','Показать ответ'),()=>{
     reveal.remove();window.voice85(ru)
     make('h3',ru,panel).dir='ltr'
     button(t('تکرار','Repeat','Повторить'),()=>window.voice85(ru),panel)
     button(pairs.length?t('بعدی','Next','Далее'):t('پایان','Finish','Готово'),()=>pairs.length?ask():d.close(),panel)
    },panel)
   }
   ask()
  })
  for(const [ru,fa,en] of phrases[id]){
   const b=button('▷　'+ru,()=>window.voice85(ru));b.dir='ltr';b.className='phrase85'
   if(!window.miraRU)make('small',t(fa,en,ru),b).dir='auto'
  }
 })
}
