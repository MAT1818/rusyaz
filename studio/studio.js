const feelings=[
 ['calm','спокойный','آرام','calm','спокойная','спокойное','спокойные','Он спокоен перед экзаменом.','قبل از امتحان آرام است.','He is calm before the exam.'],
 ['happy','счастливый','خوشحال','happy','счастливая','счастливое','счастливые','Сегодня он очень счастлив.','امروز خیلی خوشحال است.','He is very happy today.'],
 ['sad','грустный','غمگین','sad','грустная','грустное','грустные','Почему ты такой грустный?','چرا این‌قدر غمگینی؟','Why are you so sad?'],
 ['angry','сердитый','عصبانی','angry','сердитая','сердитое','сердитые','У него сердитый голос.','لحن صدایش عصبانی است.','He sounds angry.'],
 ['surprised','удивлённый','متعجب','surprised','удивлённая','удивлённое','удивлённые','Она удивлена новостью.','از شنیدن خبر تعجب کرده است.','She is surprised by the news.'],
 ['tired','усталый','خسته','tired','усталая','усталое','усталые','У неё усталый вид.','خسته به نظر می‌رسد.','She looks tired.'],
 ['proud','гордый','سربلند','proud','гордая','гордое','гордые','У него гордый вид.','سربلند به نظر می‌رسد.','He looks proud.'],
 ['worried','встревоженный','نگران','worried','встревоженная','встревоженное','встревоженные','У них встревоженные лица.','چهره‌هایشان نگران است.','Their faces look worried.']
]
const wear=[
 ['outfit',0,'футболка','تی‌شرت','T-shirt',13],['outfit',1,'рубашка','پیراهن','shirt',14],['outfit',2,'куртка','کاپشن','jacket',15],['outfit',3,'костюм','کت و شلوار','suit',16],
 ['shoes',0,'кроссовки','کفش ورزشی','sneakers',17],['shoes',1,'туфли','کفش رسمی','dress shoes',18],['hat',true,'шляпа','کلاه لبه‌دار','hat',19],
 ['shoes',-1,'босиком','پابرهنه','barefoot',-1]
]
const hair=[['короткие','کوتاه','short'],['прямые','صاف','straight'],['до плеч','تا شانه','shoulder-length'],['длинные','بلند','long'],['кудрявые','فر','curly'],['лысый','بدون مو','bald']]
const palette=[
 ['#192333','чёрный','مشکی','black'],['#f5f2e8','белый','سفید','white'],['#919cac','серый','خاکستری','grey'],['#985930','коричневый','قهوه‌ای','brown'],
 ['#a51e39','красный','قرمز','red'],['#e99993','розовый','صورتی','pink'],['#ef872e','оранжевый','نارنجی','orange'],['#eabe41','жёлтый','زرد','yellow'],
 ['#26775f','зелёный','سبز','green'],['#63b2db','голубой','آبی روشن','light blue'],['#295094','синий','آبی','blue'],['#77539f','фиолетовый','بنفش','purple']
]
const icons={
 face:'M3 9a9 9 0 0 1 18 0v5a9 9 0 0 1-18 0zM8 10v1m8-1v1m-7 4q3 3 6 0',
 body:'M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M3 9l6 2v3l-2 8m14-13-6 2v3l2 8',
 wear:'M8 3Q12 9 16 3l6 4-3 5-2-1v10H7V11l-2 1-3-5z',
 color:'M12 2a10 10 0 0 0 0 20c4 0-2-7 3-7h4c6 0 2-13-7-13zM7 11h.5M11 7h.5M16 8h.5',
 listen:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 book:'M6 3h12v18l-6-4-6 4z',reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',turn:'M7 8Q1 9 2 13t10 4q10 0 10-5 0-3-6-4m-1 6-3 3 3 3M12 3v8',
 check:'M4 12l5 5L20 6',foot:'M5 5h6c0 5 5 8 10 9v4H3v-6zM3 15h18'
}
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const pic=i=>i<0?'<i class="st-pic empty">'+icon('foot')+'</i>':'<i class="st-pic" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*100/3+'%"></i>'
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const attr=(k,v,on=false)=>'type="button" data-do="'+k+'" data-val="'+esc(v)+'" aria-pressed="'+!!on+'"'
const btn=(k,v,title,on)=>'<button '+attr(k,v,on)+'>'+title+'</button>'
const ru=str=>'<b lang="ru" dir="ltr">'+esc(str)+'</b>'
const front={shoulder:'torso',elbow:'arm',wrist:'hand',ankle:'foot',thigh:'legs',calf:'legs',arm:'arm',hand:'hand',fingers:'hand',chest:'torso',back:'back',belly:'torso',pelvis:'all',leg:'legs',knee:'legs',foot:'foot',__gen:'all'}
export async function studio(el,data,signal){
 const {BP:original,GENP,lang,l,GR,GL,defaults,effect,save,has,say}=data
 const fa=lang==='fa',t=(faText,en)=>fa?faText:en
 const BP={...original}
 for(const [id,gender,w,f,e,term,faText,enText] of [
 ['shoulder','n','плечо','شانه','shoulder','широкие плечи','شانه‌های پهن','broad shoulders'],
 ['elbow','m','локоть','آرنج','elbow','согнутый локоть','آرنج خم‌شده','bent elbow'],
 ['wrist','n','запястье','مچ دست','wrist','тонкое запястье','مچ دست باریک','slender wrist'],
 ['ankle','f','лодыжка','مچ پا','ankle','правая лодыжка','مچ پای راست','right ankle'],
 ['thigh','n','бедро','ران','thigh','сильные бёдра','ران‌های قوی','strong thighs'],
 ['calf','f','икра','ماهیچهٔ ساق پا','calf','мышцы икры','عضلات ساق پا','calf muscles'],
 ['lips','p','губы','لب‌ها','lips','полные губы','لب‌های برجسته','full lips'],
 ['lashes','p','ресницы','مژه‌ها','eyelashes','длинные ресницы','مژه‌های بلند','long eyelashes'],
 ['teeth','p','зубы','دندان‌ها','teeth','белые зубы','دندان‌های سفید','white teeth']
 ]){
  BP[id]={id,ru:w,nm:[e,f],g:gender,gr:[{t:['','Useful phrase','ترکیب کاربردی'],i:[[term,enText,faText]]}]}
 }
 const root=el,find=q=>root.querySelector(q)
 const initial=()=>({features:{...defaults,liftAngle:0,s:'#ffffff',h:null,i:null},outfit:3,hair:0,shoes:1,hat:false,mood:'calm',view:'face',emote:{},top:null,bottom:null,shoeColor:null})
 let s=initial(),tab=0,id='face',zone='h',example=[],engine,word='',pending='',timer
 const tabs=[['face','حالت چهره','Mood'],['body','اعضای بدن','Body'],['wear','پوشاک','Clothes'],['color','رنگ‌ها','Colours']]
 const views={face:t('چهره','Face'),all:t('تمام‌قد','Full body'),torso:t('بالاتنه','Torso'),back:t('پشت','Back'),hand:t('دست','Hand'),legs:t('پاها','Legs')}
 const zones={h:t('مو','Hair'),i:t('چشم','Eyes'),s:t('پوست','Skin'),top:t('بالاتنه','Top'),bottom:t('شلوار','Trousers'),shoeColor:t('کفش','Shoes')}
 root.innerHTML=`<div class="st-layout">
 <div class="st-stage">
 <canvas aria-label="${t('مدل سه‌بعدی قابل چرخش','Rotatable 3D model')}"></canvas>
 <div class="st-label" dir="ltr"><i></i> МИРА <span> / </span> 3D</div>
 <button class="st-reset" data-do="reset" title="${t('بازنشانی','Reset')}" aria-label="${t('بازنشانی','Reset')}">${icon('reset')}</button>

 <div class="st-load" role="status">${t('در حال آماده‌سازی مدل…','Preparing model…')}</div>
 <div class="st-turn">${btn('turn',-1,'↶')}${btn('turn',0,icon('turn')+t('نمای روبه‌رو','Front'))}${btn('turn',1,'↷')}</div>
 <div class="st-views"></div></div>
 <div class="st-lab"><div class="st-head"><div><small dir="ltr">СЛОВАРЬ &nbsp; / &nbsp; 01</small><h2>${t('آدم‌ها را توصیف کن','Describe people')}</h2></div>
</div>
 <div class="st-tabs">${tabs.map(([i,f,e],j)=>btn('tab',j,icon(i)+'<span>'+t(f,e)+'</span>',j===0)).join('')}</div>
 <div class="st-word" aria-live="polite"></div><div class="st-menu"></div></div></div>`
 const menu=find('.st-menu')
 function focus(v,rotate=true){
  s.view=v
  find('.st-stage').classList.toggle('full',v==='all')
  if(rotate)engine?.view(v)
  find('.st-views').innerHTML=Object.entries(views).map(([k,title])=>btn('view',k,title,v===k)).join('')
 }
 function note(w,meaning,phrase='',translation=''){
  word=w;example=[w,meaning,phrase,translation]
  const added=has(w)
  find('.st-word').innerHTML=`<div class="st-row"><button data-do="listen" aria-label="${t('تلفظ','Listen')}">${icon('listen')}</button>
  <div>${ru(w)}<span>${esc(meaning)}</span></div>
  <button data-do="save" class="st-save" aria-pressed="${added}">${icon(added?'check':'book')}${t('لایتنر','Leitner')}</button></div>
  ${phrase?'<button class="st-phrase" data-do="phrase">'+ru(phrase)+'<span>'+esc(translation)+'</span></button>':''}`
 }
 function heading(f,e){return '<h3>'+t(f,e)+'</h3>'}
 function grid(items,cls=''){return '<div class="st-grid '+cls+'">'+items.join('')+'</div>'}
 function mood(){
  const m=feelings.find(x=>x[0]===s.mood)
  note(m[1],t(m[2],m[3]),m[7],t(m[8],m[9]))
  return grid(feelings.map(([key,w,f,e],i)=>btn('mood',key,pic(i)+ru(w)+'<span>'+t(f,e)+'</span>',s.mood===key)),'st-emotions')+
  heading('هماهنگی صفت با اسم','Adjective agreement')+grid([1,4,5,6].map((j,i)=>btn('form',m[j],'<span>'+t(['مذکر','مؤنث','خنثی','جمع'][i],['Masculine','Feminine','Neuter','Plural'][i])+'</span>'+ru(m[j]))),'st-forms')
 }
 function body(){
  const p=id==='__gen'?GENP:BP[id]
  const title=p.nm[l]||p.nm[0]
  note(p.ru,title+(p.g?' · '+(GL[p.g]?.[l]||GR[p.g]):''))
  const list=[GENP,...Object.values(BP)].map(x=>'<option value="'+x.id+'" '+(x.id===id?'selected':'')+'>'+esc(x.nm[l]||x.nm[0])+' · '+x.ru+'</option>').join('')
  return '<label class="st-parts">'+t('انتخاب عضو','Body part')+'<select>'+list+'</select></label><p class="st-guide">'+t('روی مدل بزن یا یک عضو از فهرست انتخاب کن.','Tap the model or pick a body part.')+'</p>'+
   (p.note?'<p>'+esc(p.note[1+l]||p.note[0])+'</p>':'')+p.gr.map((g,j)=>'<h3>'+esc(g.t[1+l]||g.t[0])+'</h3>'+grid(g.i.map((r,k)=>{
    const col=r.find(v=>/^#[\da-f]{6}$/i.test(v))
    return btn('adj',j+'-'+k,(col?'<i class="st-dot" style="background:'+col+'"></i>':'')+ru(r[0])+'<span>'+esc(r[1+l]||r[1])+'</span>',pending===r[0])
   }),'st-words')).join('')
 }
 function wardrobe(){
  const cards=wear.map(([key,value,w,f,e,i],j)=>btn('wear',j,pic(i)+ru(w)+'<span>'+t(f,e)+'</span>',s[key]===value))
  return heading('استایل و لباس','Outfit')+grid(cards.slice(0,4))+heading('کفش و کلاه','Footwear & hat')+grid(cards.slice(4))+
    heading('جزئیات پوشش','More words')+grid([['джинсы','شلوار جین','jeans'],['брюки','شلوار','trousers'],['галстук','کراوات','tie'],['пиджак','کت','blazer']].map(([w,f,e],i)=>btn('detail',i,ru(w)+'<span>'+t(f,e)+'</span>')),'st-words')
 }
 function colors(){
  const skin=zone==='s',iris=zone==='i',head=zone==='h'
  const shades=skin?[['#ffffff','светлая кожа','پوست روشن','fair skin'],['#eac094','смуглая кожа','پوست گندمی','olive skin'],['#975f42','тёмная кожа','پوست تیره','dark skin']]:iris?[['#633218','карие глаза','چشم قهوه‌ای','brown eyes'],['#85b9d1','голубые глаза','چشم آبی','blue eyes'],['#659866','зелёные глаза','چشم سبز','green eyes'],['#898f9b','серые глаза','چشم خاکستری','grey eyes']]:palette
  const extra=head?[['#e9c579','светлые волосы','موی بلوند','blond hair'],['#984322','рыжие волосы','موی مسی','red hair'],['#745039','каштановые волосы','موی شاه‌بلوطی','chestnut hair'],['#b8b8b8','седые волосы','موی جوگندمی','grey hair']]:[]
  const all=extra.concat(shades)
  return '<div class="st-zones">'+Object.entries(zones).map(([k,title])=>btn('zone',k,title,zone===k)).join('')+'</div>'+
    (head?heading('مدل مو','Hair style')+grid(hair.map(([w,f,e],i)=>btn('hair',i,(i===5?'<i class="st-pic empty">'+icon('face')+'</i>':pic(i+8))+'<span>'+t(f,e)+'</span>',s.hair===(i===5?-1:i))),'st-hair'):'')+
    heading('انتخاب رنگ','Colour')+grid(all.map(([hex,w,f,e])=>btn('paint',[hex,w,t(f,e)].join('|'),'<i style="background:'+hex+'"></i>'+ru(w)+'<span>'+t(f,e)+'</span>',(s.features[zone]||s[zone])===hex)),'st-paint')
 }
 function refresh(reset=false){
  const scroll=menu.scrollTop
  root.querySelectorAll('[data-do=tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.val===tab))
  menu.innerHTML=[mood,body,wardrobe,colors][tab]()
  menu.scrollTop=reset?0:scroll
 }
 function announce(...args){note(...args);say(args[0])}
 function part(k){
  if(!BP[k]&&k!=='__gen')return
  tab=1;id=k;pending='';refresh(true);focus(front[k]||'face')
  if(k==='teeth'){s.emote={open:.27};engine?.update()}
  say(word)
 }
 function garment(k){
  const [key,value,w,f,e]=wear[k]
  s[key]=key==='hat'?!s.hat:value
  if(key==='outfit'){s.top=s.bottom=null}
  if(key==='shoes')s.shoeColor=null
  if(s.hat&&key==='hat'){s.preHat=s.hair;s.hair=0}
  if(!s.hat&&key==='hat')s.hair=s.preHat??0
  focus(key==='hat'?'face':key==='shoes'?'foot':'all',false)
  refresh();announce(w,t(f,e),key==='hat'&&!s.hat?'Он без шляпы.':value===-1?'Он идёт босиком.':'На нём '+w+'.',t(key==='hat'&&!s.hat?'کلاه به سر ندارد.':value===-1?'پابرهنه راه می‌رود.':f+' پوشیده است.',key==='hat'&&!s.hat?'He is not wearing a hat.':value===-1?'He is walking barefoot.':'He is wearing '+e+'.'))
 }
 function paint(raw){
  const [hex,w,tr]=raw.split('|')
  if(['i','h','s'].includes(zone))s.features[zone]=hex
  else s[zone]=hex
  if(zone==='h'&&s.hair===-1)s.hair=0
  if(zone==='shoeColor'&&s.shoes<0)s.shoes=0
  const noun=zone==='h'?'волосы':zone==='bottom'?(s.outfit===3?'брюки':'джинсы'):zone==='shoeColor'?wear[4+s.shoes][2]:wear[s.outfit][2]
  const adj=zone==='top'?(s.outfit===3?w:w.replace(/[ыо]й$/,'ая').replace(/ий$/,'яя')):w.replace(/[ыо]й$/,'ые').replace(/ий$/,'ие')
  const phrase=w.includes(' ')?w:adj+' '+noun
  refresh();announce(w,tr,'У него '+phrase+'.',t('رنگ '+zones[zone]+' او · '+tr,zones[zone]+' · '+tr))
 }
 function applyPhrase(v){
  const [j,k]=v.split('-'),r=(id==='__gen'?GENP:BP[id]).gr[j].i[k],w=r[0],hex=r.find(v=>/^#[\da-f]{6}$/i.test(v))
  const p=effect(w,id,hex)||{}
  Object.assign(s.features,p)
  if(p.hlen)s.hair=({long:3,short:0,mid:2,shoulder:2,bald:-1})[p.hlen]??0
  if(p.htype)s.hair=({curly:4,wavy:2,straight:1,fluffy:4})[p.htype]??0
  if(id==='hair'){s.hat=false;if(p.h&&s.hair===-1)s.hair=0}
  if(p.bare)s.shoes=-1
  if(p.glasses)s.features.glasses=s.glasses=!s.glasses
  if(p.earring)s.features.earring=s.earring=!s.earring
  if(w==='широкие плечи')s.features.cw=1.19
  if(p.armR||p.armUp||p.wave){s.features.armR=p.armR||0;s.features.armUp=p.armUp||0;s.features.liftAngle=p.armR===2?.54:1.9;focus('all',false)}
  if(p.eo&&pending===w){s.emote={};s.features.eo=1}
  if(w==='моргать'||w==='зевать'||w==='чихать'){
    s.emote={blink:w==='зевать'?.55:.98,open:w==='моргать'?0:.55}
    clearTimeout(s.delay);s.delay=setTimeout(()=>{if(!signal.aborted){s.emote={};engine?.update()}},w==='моргать'?340:1050)
  }
  if(!(p.eo&&pending===w)&&(p.open||p.teeth||p.smile||p.browDown||p.eo||p.browUp||p.tired||p.slit||p.es)){
    s.mood=p.smile<0?'sad':p.smile>.4?'happy':p.tired?'tired':p.browDown?'angry':'calm'
    s.emote={open:p.open?.45:p.teeth?.16:0,blink:p.eo?1-p.eo:0,up:p.browUp?.85:0,squint:p.slit?.6:p.es<1?.48:0,wide:p.es>1?.75:0}
  }
  pending=p.eo&&pending===w?'':w;refresh();announce(w,r[1+l]||r[1])
 }
 root.onchange=e=>{if(e.target.matches('select'))part(e.target.value)}
 root.onclick=e=>{
  const b=e.target.closest('[data-do]')
  if(!b)return
  const {do:k,val:v}=b.dataset
  if(k==='retry')return data.retry()
  if(k==='listen'||k==='phrase'||k==='form')return say(k==='form'?v:k==='phrase'?example[2]:word)
  if(k==='save'){save(word,example[1]);note(...example);return}
  if(k==='turn')return engine?.turn(+v*.74)

  if(k==='reset'){clearTimeout(s.delay);s.earring=s.glasses=false;Object.assign(s,initial());tab=0;id='face';zone='h';pending='';refresh(true);focus('face');engine?.turn(0)}
  if(k==='tab'||k==='view'||k==='wear'||k==='zone'||k==='mood'){
   if(s.features.armR||s.features.armUp||s.features.liftAngle){
    Object.assign(s.features,{armR:0,armUp:0,liftAngle:0})
    engine?.update()
   }
  }
  if(k==='view')return focus(v)
  if(k==='tab'){
   tab=+v
   if(tab===2)note(wear[s.outfit][2],wear[s.outfit][fa?3:4])
   if(tab===0)s.emote={}
   if(tab===3){zone='h';note('волосы',zones.h)}
   refresh(true);focus(tab===2?'all':tab===1?front[id]||'face':'face');if(tab===0)engine?.update()
   return
  }
  if(k==='mood'){clearTimeout(s.delay);s.mood=v;s.emote={};focus('face',false);refresh();say(word)}
  if(k==='wear')garment(+v)
  if(k==='detail'){
    const w=b.querySelector('b').textContent
    s.outfit=+v===0?0:3;s.top=s.bottom=null
    focus(+v<2?'legs':'torso',false);refresh();announce(w,b.querySelector('span').textContent)
  }
  if(k==='zone'){
   zone=v;focus(({top:'torso',bottom:'legs',shoeColor:'foot'})[v]||'face')
   note(({h:'волосы',i:'глаза',s:'кожа',top:'одежда',bottom:'брюки',shoeColor:'обувь'})[v],zones[v]);refresh(true);return
  }
  if(k==='paint')paint(v)
  if(k==='hair'){
   s.hat=false;s.hair=+v===5?-1:+v
   const item=hair[+v];refresh();announce(+v===5?item[0]:+v===2?'волосы до плеч':item[0]+' волосы',item[fa?1:2])
  }
  if(k==='adj')applyPhrase(v)
  engine?.update()
 }
 refresh();focus('face')
 try{
  const {model}=await import('./model.js')
  if(signal.aborted)return
  engine=await model(find('canvas'),s,(partId,name,lower)=>{
   if(tab===2&&name.startsWith('outfit')&&lower){focus('legs');announce(s.outfit===3?'брюки':'джинсы',t(s.outfit===3?'شلوار':'شلوار جین',s.outfit===3?'trousers':'jeans'));return}
   part(partId)
  },signal)
  if(!signal.aborted){
   const msg=find('.st-load')
   msg.textContent=t('برای چرخاندن بکش، برای انتخاب لمس کن','Drag to rotate, tap to select')
   msg.classList.add('ready');timer=setTimeout(()=>msg.hidden=true,4400)
   signal.addEventListener('abort',()=>clearTimeout(timer),{once:true})
  }
 }catch(e){
  if(signal.aborted)return
  console.warn('3D studio',e)
  find('.st-load').innerHTML=t('نمای سه‌بعدی در دسترس نیست.','3D view unavailable.')+' '+btn('retry','',t('تلاش دوباره','Retry'))
 }
}
