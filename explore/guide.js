import {words,labels,languages} from './words.js'
import {sampleRates,tariffs,venues,official,features,transport,parks,phrases,costs} from './facts.js'
const paths={
 back:'M19 12H5m7-7-7 7 7 7',close:'M6 6l12 12M6 18 18 6',heart:'M12 21 3.9 13A5.9 5.9 0 0 1 12 4.5 5.9 5.9 0 0 1 20.1 13Z',search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',star:'m12 2 3.1 6.2 6.9 1-5 4.9 1.2 6.9-6.2-3.3L5.8 21 7 14.1 2 9.2l6.9-1Z',compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16 8l-3 5-5 3 3-5Z',ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zm13 1v2m0 3v2m0 3v2',sort:'M4 5h16M4 12h11M4 19h6',cat:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',external:'M6 18 18 6M6 6h12v12',listen:'M10 4 5 9H2v6h3l5 5ZM14 8q4 4 0 8m4-11q7 7 0 14',shuffle:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3',copy:'M8 8h12v13H8ZM4 16H3V3h12v1'}
const icon=(k,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${k==='star'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const esc=v=>String(v??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\-«»"’.,]/g,'')
const photo=(z,i=0)=>'https://dynamic-media-cdn.tripadvisor.com/media/'+z.p[i]+'?w=700&h=400&s=1'
const translit=s=>s.toLowerCase().replace(/[а-яё]/g,c=>'a b v g d e zh z i y k l m n o p r s t u f kh ts ch sh shch _ y _ e yu ya yo'.split(' ')[c==='ё'?32:c.charCodeAt(0)-1072]).replace(/_/g,'').replace(/(^|[ -])[a-z]/g,m=>m.toUpperCase())
const dist=(a,b)=>{const r=Math.PI/180;return 12742*Math.asin(Math.min(1,Math.sqrt(Math.sin((a.lat-b.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((a.lon-b.lon)*r/2)**2)))}
const major={'Москва':'Moscow|موسكو|Moscou|Moscú|Moskova|Moscou|Moskva|莫斯科','Санкт-Петербург':'Saint Petersburg|سانت بطرسبرغ|Saint-Pétersbourg|San Petersburgo|Sankt Petersburg|São Petersburgo|Saint Petersburg|圣彼得堡','Казань':'Kazan|قازان|Kazan|Kazán|Kazan|Kazan|Kazan|喀山','Сочи':'Sochi|سوتشي|Sotchi|Sochi|Soçi|Sochi|Sochi|索契','Кубинка':'Kubinka|كوبينكا|Koubinka|Kubinka|Kubinka|Kubinka|Kubinka|库宾卡'}
const external=(href,title,cl='link')=>`<a class="${cl}" target="_blank" rel="noopener noreferrer" href="${esc(href)}">${title}${icon('external',16)}</a>`
let active
export async function openGuide(language,store,live=false){
 if(active?.isConnected)return
 const l=languages.includes(language)?language:'en',ix=languages.indexOf(l),rtl=['fa','ar'].includes(l)
 const w=words(l),[types,tips]=labels(l)
 const host=document.createElement('div')
 host.setAttribute('translate','no')
 host.id='mira-travel';active=host
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<link rel="stylesheet" href="${new URL('guide.css',import.meta.url)}"><dialog aria-label="${live?w.live:w.title}" lang="${l}" dir="${rtl?'rtl':'ltr'}" style="visibility:hidden"><div class="scroll"><header><button class="round exit" data-do="exit" aria-label="${w.back}">${icon('back',21)}</button><strong>${live?w.live:w.title}</strong><button class="random" data-do="random" aria-label="${w.random}" title="${w.random}">${icon('shuffle',19)}</button></header><main><div class="loading">${live?w.live:w.title} …</div></main></div></dialog>`
 const $=sel=>root.querySelector(sel),$$=sel=>[...root.querySelectorAll(sel)]
 const modal=$('dialog'),sc=$('.scroll'),main=$('main')
 let saved={},tab=live?'live':'discover',query='',town='',type='',fee='',order='',max=16,deck=[],place=null,scroll=0,photos=new Map(),history=[],rows=[],filtered=[],dict=new Map()
 try{saved=JSON.parse(store.getItem('miraExploreV1')||'{}')||{}}catch{}
 const lock=document.documentElement.style.overflow
 const previous=document.activeElement
 const num=v=>v.toLocaleString(l,{maximumFractionDigits:1})
 const name=z=>l==='fa'?z.fa:z.i?.[l]||z.n
 const city=z=>l==='fa'?z.cf:major[z.city]?.split('|')[ix-1]||translit(z.city)
 const listed=z=>costs[z.id]?.[1]??sampleRates[z.id]
 const ranges=new Map()
 // Use the central half of comparable admission samples only for budgeting.
 function setRanges(){
  for(let type of new Set(rows.map(z=>z.type))){
   const sample=rows.filter(z=>z.type===type&&listed(z)).map(z=>parseInt(listed(z),10)).sort((a,b)=>a-b)
   if(sample.length<4)continue
   const low=sample[Math.floor(sample.length*.25)],high=sample[Math.floor(sample.length*.75)]
   ranges.set(type,low===high?String(low):low+'–'+high)
  }
 }
 const estimate=z=>!listed(z)&&z.fee==='ticket'&&ranges.get(z.type)
 const price=z=>listed(z)?'≈ '+listed(z)+' ₽':estimate(z)?w.budget+' '+estimate(z)+' ₽':w[z.fee]
 const feeOf=z=>listed(z)?'ticket':z.fee
 const neighbors=z=>z.neighbors??=rows.filter(x=>x!==z).map(x=>[x,dist(z,x)]).filter(x=>x[1]<50).sort((a,b)=>a[1]-b[1]).slice(0,3)
 const caption=z=>{
  const feature=features[z.id]?.split('|')[ix]
  if(feature)return feature
  const [next,d]=neighbors(z)[0]||[]
  return next&&d<4?w.near+' · '+name(next)+' ('+num(Math.max(.1,d))+' '+w.km+')':tips[z.type]
 }
 const address=z=>[z.city,z.addr||z.ru].join(', ')
 const map=z=>'https://yandex.ru/maps/?'+(z.byAddress?'text='+encodeURIComponent(address(z)):'ll='+z.lon+','+z.lat+'&z=16&pt='+z.lon+','+z.lat+',pm2rdm')
 const review=z=>'https://www.tripadvisor.'+({ar:'com.eg',zh:'com.tw',fr:'fr',es:'es',tr:'com.tr',vi:'com.vn',pt:'com.br'}[l]||'com')+z.url
 const badge=z=>`<span class="score" dir="ltr">${icon('star',15)} ${num(z.r)}<small>/${num(10)}</small></span>`
 const heart=z=>`<button data-do="save" data-id="${z.id}" aria-pressed="${!!saved[z.id]}" class="round heart" aria-label="${saved[z.id]?w.remove:w.save}">${icon('heart',20)}</button>`
 function gallery(z,detail=false){
  const n=photos.get(z.id)||0
  return `<div class="gallery ${detail?'big':''}" dir="ltr" data-id="${z.id}"><img draggable="false" loading="${detail?'eager':'lazy'}" alt="${esc(name(z))}" referrerpolicy="no-referrer" src="${esc(photo(z,n))}">${heart(z)}<button data-do="prev" aria-label="${w.prev}">${icon('left')}</button><button data-do="next" aria-label="${w.next}">${icon('right')}</button><div class="dots">${z.p.map((p,j)=>'<i class="'+(j===n?'on':'')+'"></i>').join('')}</div></div>`
 }
 function rotate(g,step){
  const z=dict.get(g.dataset.id),n=((photos.get(z.id)||0)+step+z.p.length)%z.p.length
  photos.set(z.id,n)
  const im=g.querySelector('img')
  im.src=photo(z,n)
  g.querySelectorAll('i').forEach((el,j)=>el.classList.toggle('on',j===n))
 }
 function card(z){
  return `<article data-id="${z.id}">${gallery(z)}<button class="info" data-do="detail"><span class="top">${badge(z)}<small>${num(z.v)} ${w.votes}</small></span><b dir="auto">${esc(name(z))}</b><span class="where">${icon('pin',14)} ${esc(city(z))} · ${types[z.type]}</span><span class="excerpt">${esc(caption(z))}</span><span class="price ${feeOf(z)}">${icon('ticket',15)} <bdi dir="auto">${price(z)}</bdi></span></button></article>`
 }
 function picker(key,ico,title,options,value){
  return `<label class="picker ${value?'chosen':''}">${icon(ico,17)}<span>${esc(options.find(([k])=>k===value)?.[1]||title)}</span>${icon('right',13)}<select aria-label="${title}" data-select="${key}"><option value="">${title}</option>${options.map(([k,v])=>`<option value="${esc(k)}" ${k===value?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`
 }
 function filters(){
  const cities=new Map(rows.map(z=>[z.city,city(z)]))
  const options=[...cities].sort((a,b)=>a[1].localeCompare(b[1],l))
  const head=['Москва','Санкт-Петербург','Казань','Сочи']
  options.sort((a,b)=>(head.indexOf(a[0])+1||100)-(head.indexOf(b[0])+1||100))
  return picker('city','pin',w.cities,options,town)+picker('type','cat',w.types,types.map((s,i)=>[String(i),s]),type)+picker('fee','ticket',w.cost,['free','ticket','limit','check'].map(k=>[k,w[k]]),fee)+picker('order','sort',w.order,['rating','popular'].map(k=>[k,w[k]]),order)
 }
 function matches(){
  const q=norm(query)
  filtered=rows.filter(z=>(tab!=='saved'||saved[z.id])&&(!town||town===z.city)&&(!type||+type===z.type)&&(!fee||feeOf(z)===fee||fee==='limit'&&(z.fee==='free'||parseInt(listed(z),10)<=1000))&&(!q||z.search.includes(q)))
  if(order==='rating')filtered.sort((a,b)=>b.r-a.r||b.v-a.v)
  if(order==='popular')filtered.sort((a,b)=>b.v-a.v)
 }
 function drawResults(){
  matches()
  $('.random').hidden=!filtered.length
  $('.count').textContent=num(filtered.length)+' / '+num(rows.length)
  $('.reset').hidden=!(query||town||type||fee||order)
  $('.results').innerHTML=filtered.length?filtered.slice(0,max).map(card).join(''):`<div class="empty">${icon(tab==='saved'?'heart':'search',38)}${tab==='saved'&&!Object.values(saved).some(Boolean)?w.emptyFav:w.empty}</div>`
  $('.more').hidden=filtered.length<=max
 }
 function browse(){
  place=null;history=[]
  const tabs=live?[]:['discover','saved']
  main.innerHTML=`<nav style="grid-template-columns:repeat(2,1fr);${live?'display:none':''}">${tabs.map((k,j)=>`<button data-do="${k}" aria-pressed="${k===tab}">${icon(['compass','heart'][j],17)}${w[k]}</button>`).join('')}</nav>${tab==='live'?events():`<div class="tools"><label class="search">${icon('search',21)}<input type="search" aria-label="${w.search}" placeholder="${w.search}" value="${esc(query)}" dir="auto"></label><div class="pickers">${filters()}</div></div><div class="sum"><span class="count" dir="ltr"></span><button data-do="reset" class="reset">${w.reset}</button></div><div class="results"></div><button class="more" data-do="more">${w.more}</button>`}`
  if(tab!=='live')drawResults()
  if(tab==='live')$('.random').hidden=true
 }
 function detail(z,push=true){
  if(!place)scroll=sc.scrollTop
  else if(push)history.push([place,sc.scrollTop])
  place=z
  const nearby=neighbors(z)
  const ticket=costs[z.id],amount=ticket?.[2]
  const ask=phrases[z.type]
  const ticketURL=tariffs[z.id],site=venues[z.id]||official[z.id]
  main.innerHTML=`<div class="detail"><div>${gallery(z,true)}<div class="credits">${external(review(z),w.source+' · Tripadvisor')}</div></div><section>
  <div class="top">${badge(z)}<small>${num(z.v)} ${w.votes}</small></div>
  <h1 dir="auto">${esc(name(z))}</h1><div class="ru" lang="ru" dir="ltr">${esc(z.ru)}</div>
  <div class="where">${icon('pin',16)} ${esc(city(z))} · ${types[z.type]}</div>
  ${features[z.id]?'<p>'+esc(caption(z))+'</p>':''}
  <div class="route"><bdi dir="ltr">${esc(address(z))}</bdi><div>${external(map(z),w.map,'primary')}<button data-do="visited">${JSON.parse(store.getItem("miraSteps66")||"{}").places?.[z.id]?"✓ ":""}${language==="fa"?"رفته‌ام":language==="en"?"Visited":"Здесь был"}</button><button data-do="copy">${icon('copy',16)} ${w.copy}</button></div></div>
  <h3>${w.cost} · <bdi dir="auto">${price(z)}</bdi></h3>
  ${amount?`<p>${w.reduced} · <bdi>${esc(amount)}</bdi></p>`:''}
  ${z.id==='21167956'?'<p>'+w.parkFee+'</p>':''}
  <p>${z.fee==='free'?w.freeNote:w.feeNote}</p>
  ${estimate(z)?'<p class="estimate">'+w.basis+'</p>':''}
  ${ticketURL?external(ticketURL,icon('ticket',19)+w.ticketPage,'primary buy'):site?external(site,w.official):''}
  <h3>${w.plan}</h3><p>${tips[z.type]}</p>
  <p>${w.when} · ${num([45,120,120,150,180,180,90,120,60,60,40,60,45][z.type])} ${w.min}</p>
  <div class="say"><small>${w.phrase}</small><div dir="ltr" lang="ru">${ask}</div>${window.speechSynthesis?`<button data-do="listen">${icon('listen')} ${w.listen}</button>`:''}</div>
  ${nearby.length?`<h3>${w.near}</h3><small>${w.nearMe}</small>${nearby.map(([x,d])=>`<button class="near" data-id="${x.id}" data-do="detail"><img loading="lazy" referrerpolicy="no-referrer" src="${esc(photo(x))}" alt=""><b dir="auto">${esc(name(x))}</b><small>${num(d<.1?.1:d)} ${w.km}</small></button>`).join('')}`:''}
  ${nearby.length&&nearby[0][1]<3&&!z.byAddress&&!nearby[0][0].byAddress?external('https://yandex.ru/maps/?rtext='+z.lat+','+z.lon+'~'+nearby[0][0].lat+','+nearby[0][0].lon+'&rtt=pd',w.walk+' · '+esc(name(nearby[0][0]))):''}
  <footer>Tripadvisor · ${w.method} · 2026-12-22</footer></section></div>`
  sc.scrollTop=0;$('.exit').focus({preventScroll:true})
 }
 function events(){
  const tile=(title,site,url,pic)=>external(url,`<img loading="lazy" referrerpolicy="no-referrer" src="${esc(pic)}" alt=""><span><b>${title}</b><small>${site}</small></span>`,'event')
  const ticket=(title,site,url,glyph)=>external(url,`<span class="sportIcon">${glyph}</span><span><b>${title}</b><small>${site}</small></span>`,'match')
  const cover=k=>photo(dict.get(String(k)))
  return `<div class="events"><p>${w.calendar}</p><h2>${w.sport}</h2><div class="matches">
  ${ticket(w.hockey,'Динамо · Москва','https://tickets.dynamo.ru/','🏒')}
  ${ticket(w.volley,'ВФВ','https://volley.ru/calendar','🏐')}
  ${ticket(w.basket,'ВТБ','https://vtb-league.com/ru/schedule/','🏀')}
  ${ticket(w.football,'Динамо · Москва','https://tickets.fcdm.ru/','⚽')}
  </div>${external('https://afisha.yandex.ru/moscow/selections/all-events-sport',w.sport+' · Яндекс Афиша')}
  <h2>${w.out}</h2><div class="tiles">
  ${tile(w.today,'KudaGo','https://kudago.com/msk/events/?date=today&only_free=y',cover(300366))}
  ${tile(w.free,'KudaMoscow','https://kudamoscow.ru/event/free/all/','https://kudamoscow.ru/assets/img/city-covers/moscow.jpg')}
  ${tile(w.exhibit,'KudaGo','https://kudago.com/msk/exhibitions/',cover(300237))}
  ${tile(w.museum,'Яндекс Афиша',transport,'https://avatars.mds.yandex.net/get-afishanew/4395007/09adf350fd6af625e90059932b15fa2a/1200x628_wmark_tickets')}
  ${tile(types[4],'Остров Мечты','https://dreamisland.ru/',cover(20249825))}
  ${Date.now()<Date.parse('2027-02-05T00:00:00+03:00')?tile('AIRVent 2027','01–04.02.2027 · Crocus Expo','https://hemah.pro/ru/news/HEMAH-primet-uchastie-v-airvent-2027','https://hemah.pro/uploads/12_Ax_XB_0_P_92f4e92b07.png'):''}</div>
  <h2>${w.parks} · ${esc(city(rows[0]))}</h2><p>${w.season}</p>
  <div class="tiles parks">${parks.map(k=>dict.get(k)).filter(Boolean).map(z=>`<button class="event" data-id="${z.id}" data-do="detail"><img loading="lazy" referrerpolicy="no-referrer" src="${esc(photo(z))}" alt=""><span><b>${esc(name(z))}</b><small>${esc(z.ru)}</small></span></button>`).join('')}
  ${tile('Покровский берег','Иваньковское ш., вл. 2','https://mosparks.ru/parks/pokrovskiy-bereg','https://mosparks.ru/storage/media/905ae0196b19ac655f4a5d71a52c84ed0d67b6c5317a35eadc9bbb6b790014cf-1600.webp')}
  </div></div>`
 }
 function back(){
  if(place){
   const prev=history.pop()
   if(prev){detail(prev[0],false);sc.scrollTop=prev[1]}
   else{browse();sc.scrollTop=scroll}
  }else modal.close()
 }
 function reset(){town=type=fee=order=query='';max=16}
 function favorite(z){
  saved[z.id]=!saved[z.id]
  store.setItem('miraExploreV1',JSON.stringify(saved))
  if(tab==='saved'&&!place){drawResults();return}
  $$('.heart').filter(x=>x.dataset.id===z.id).forEach(b=>{b.setAttribute('aria-pressed',String(saved[z.id]));b.setAttribute('aria-label',saved[z.id]?w.remove:w.save)})
 }
 let pointer,ignore=0
 root.addEventListener('pointerdown',e=>{const g=e.target.closest('.gallery');pointer=g&&!e.target.closest('button')?[g,e.clientX,e.clientY]:null})
 root.addEventListener('pointerup',e=>{if(pointer){const [g,x,y]=pointer;pointer=null;const dx=e.clientX-x;if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(e.clientY-y)){rotate(g,dx<0?1:-1);ignore=Date.now()+320}}})
 root.addEventListener('pointercancel',()=>pointer=null)
 root.addEventListener('error',e=>{
  if(e.target.tagName!=='IMG')return
  const im=e.target,g=im.closest('.gallery')
  if(g){
   const z=dict.get(g.dataset.id)
   const attempts=Number(im.dataset.tries||0)
   if(z&&attempts<z.p.length-1){im.dataset.tries=attempts+1;rotate(g,1);return}
  }
  im.style.opacity='0'
 },true)
 root.addEventListener('load',e=>{if(e.target.tagName==='IMG'){e.target.style.opacity='1';e.target.dataset.tries=0}},true)
 root.addEventListener('click',async e=>{
  const el=e.target.closest('[data-do]'),g=e.target.closest('.gallery')
  if(!el&&(!g||place||Date.now()<ignore))return
  const action=el?.dataset.do||'detail',z=dict.get(e.target.closest('[data-id]')?.dataset.id)
  if(action==='exit')return back()
  if(action==='retry')return load()
  if(action==='prev'||action==='next')return rotate(g,action==='next'?1:-1)
  if(action==='save')return favorite(z)
  if(action==='detail'&&z)return detail(z)
  if(action==='random'&&filtered.length)return detail(filtered[Math.floor(Math.random()*filtered.length)])
  if(action==='visited'&&place){window.P66?.visit(place.id);el.textContent='✓';return}
  if(action==='copy'&&place){
   try{await navigator.clipboard.writeText(address(place));el.textContent=w.ok}
   catch{const r=document.createRange();r.selectNodeContents($('.route bdi'));const s=window.getSelection();s.removeAllRanges();s.addRange(r)}
  }
  if(action==='listen'&&place){const msg=new SpeechSynthesisUtterance(phrases[place.type]);msg.lang='ru-RU';msg.rate=.88;speechSynthesis.speak(msg)}
  if(action==='more'){
   const prev=max;max+=16
   $('.results').insertAdjacentHTML('beforeend',filtered.slice(prev,max).map(card).join(''))
   el.hidden=max>=filtered.length
  }
  if(['discover','live','saved','reset'].includes(action)){if(action!=='reset')tab=action;reset();browse();sc.scrollTop=0}
 })
 root.addEventListener('input',e=>{if(e.target.type==='search'){query=e.target.value;max=16;drawResults()}})
 root.addEventListener('change',e=>{
  const k=e.target.dataset.select,v=e.target.value
  if(!k)return
  if(k==='city')town=v
  if(k==='type')type=v
  if(k==='fee')fee=v
  if(k==='order')order=v
  max=16;$('.pickers').innerHTML=filters();drawResults()
 })
 modal.oncancel=e=>{e.preventDefault();back()}
 modal.onclose=()=>{host.remove();document.documentElement.style.overflow=lock;previous?.focus?.({preventScroll:true})}
 async function load(){
  try{
   const r=await fetch(new URL('places.json',import.meta.url))
   if(!r.ok)throw Error()
   rows=await r.json()
   const square=rows.find(z=>z.id==='300366'),gum=rows.find(z=>z.n==='GUM')
   if(square&&gum)square.p=[gum.p[0],...square.p,gum.p[2]]
   setRanges()
   for(const z of rows){
    z.search=norm([z.n,z.ru,z.city,z.fa,z.cf,z.addr,city(z),types[z.type],...(Object.values(z.i||{})),z.id==='21167956'?'Главный храм Вооруженных сил РФ':z.id==='300367'?'Василия Блаженного واسیلی مقدس سنت بازیل':z.id==='300366'?'رد اسکوئر':''].join(' '))
    dict.set(z.id,z)
   }
   browse()
  }catch{main.innerHTML=`<div class="empty">${w.error}<button class="more" data-do="retry">${w.retry}</button></div>`}
 }
 const sheet=$('link')
 const ready=new Promise((yes,no)=>{sheet.onload=yes;sheet.onerror=no})
 document.body.append(host)
 try{await ready}catch{host.remove();throw Error('Travel stylesheet unavailable')}
 if(document.getElementById("v6-help"))immersion(modal,w,l)
 modal.style.visibility='visible';document.documentElement.style.overflow='hidden';modal.showModal()
 await load()
}

// Translate the guide controls without rebuilding the gallery or discarding a query.
function immersion(modal,w,l){
 const labels='Путешествия|Места|Афиша|Сохранённое|Место, город или адрес…|Все города|Категория|Вход|Бесплатно|По билету|Уточнить цену|Выбор Миры|Высокий рейтинг|Много отзывов|Сбросить фильтры|Ничего не найдено|Сохранить|Убрать|Назад|Следующее фото|Предыдущее фото|отзывов|Яндекс Карты|Скопировать адрес|Скопировано|Рядом|км|Совет|Планируйте около|мин|Бюджет|Билеты и цены|Оценка по похожим местам. Точная цена неизвестна.|Официальная информация|Цены и скидки|Заранее уточните цены и документы для льгот.|Выставки и аттракционы могут быть платными.|Фото и отзывы|Рейтинг путешественников по пятибалльной шкале × 2|Показать ещё|Спортивные события|Афиша Москвы|Выбор Негар|Сезонные встречи. Уточните расписание в парке.|Бесплатно сегодня|Выставки|Музей транспорта Москвы|Хоккей|Футбол|Баскетбол|Волейбол|Актуальные даты, цены и наличие билетов смотрите по ссылкам.|Спросите по-русски|Послушать|Случайное место|Нажмите на сердце, чтобы сохранить место.|Пешком до|По прямой|Повторить|Проверьте подключение к интернету.|Все|До 1 000 ₽|Льготы по документу|Другие гражданства|Первый час парковки бесплатно, далее 500 ₽ в день'.split('|')
 const lookup=new Map(Object.values(w).map((text,i)=>[text,labels[i]]))
 const original=new WeakMap(),mainHelp=document.getElementById('v6-help')
 const help=document.createElement('button')
 help.textContent='⇄ '+l.toUpperCase()+' · 10s'
 help.style.cssText='padding:5px 8px;font-size:12px;border-radius:14px;background:#112949;color:#fff;white-space:nowrap'
 help.onclick=()=>mainHelp?.click()
 modal.querySelector('header').append(help)
 function apply(node){
  if(node.nodeType===3){
   const v=original.get(node),s=v?.out===node.data?v.text:node.data
   const ru=lookup.get(s.trim()),out=window.miraRU&&ru?s.replace(s.trim(),ru):s
   if(out!==node.data){original.set(node,{text:s,out});node.data=out}
  }else if(node.nodeType===1){
   for(const a of ['placeholder','aria-label','title']){
    const attr=node.getAttributeNode(a)
    if(!attr)continue
    const s=original.get(attr)||attr.value,ru=lookup.get(s)
    if(ru){original.set(attr,s);attr.value=window.miraRU?ru:s}
   }
   for(const child of node.childNodes)apply(child)
  }
 }
 const refresh=()=>{help.hidden=!!mainHelp?.hidden;apply(modal)}
 refresh()
 const obs=new MutationObserver(changes=>{for(const r of changes)for(const n of r.addedNodes)apply(n)})
 obs.observe(modal,{childList:true,subtree:true})
 document.addEventListener('mira-ui',refresh)
 modal.addEventListener('close',()=>{obs.disconnect();document.removeEventListener('mira-ui',refresh)},{once:true})
}
