import {stories as stories92} from './stories.js'
import {cast89} from './cast89.js'
import {clips88} from './clips88.js'

export function key88(text){
 return String(text).normalize('NFC').toLowerCase().replace(/\u0301/g,'').replace(/[«»"“”]/g,'').replace(/\s+/g,' ').trim().replace(/[.!?…]+$/,'')
}
export function rank88(voices,online){
 const weight=v=>(/natural|neural|premium|enhanced|милена|milena|svetlana|dmitry|katya|yuri/i.test(v.name)?10:0)+(/google|yandex/i.test(v.name)?5:0)+(/ru[-_]ru/i.test(v.lang)?2:0)-( /espeak|compact|robot/i.test(v.name)?20:0)
 return voices.filter(v=>/^ru(?:[-_]|$)/i.test(v.lang)&&(online||v.localService!==false)).sort((a,b)=>weight(b)-weight(a))
}
export function phrases88(s){
 if(s.length<64||/[а-яё]\.[а-яё]\./i.test(s))return [s]
 return s.match(/.+?(?:[?!…]+[»”"]*|\.[»”"]*)(?=\s+(?![—–-])|$)|.+$/gu)?.map(x=>x.trim()).filter(Boolean)||[s]
}

export function dialogue89(){
 return Object.values(cast89).map(([clip,turns])=>[key88(turns.map(t=>t[3]).join(' ')),[clip,turns]])
}
function install(index,key,rank,phrases,dialogue,segments){
 const cast=new Map(dialogue)
 const samples92=new Map()
 const addPart=(text,story,from,to,role)=>{
  const k=key(text)
  if(k.length<3||samples92.has(k))return
  samples92.set(k,{story,single:true,from,to,roles:[role],lines:[text],step(){},tick(){}})
 }
 for(const [story,lines,starts] of segments){
  const turns=cast.get(key(story))?.[1]||[]
  lines.forEach((text,i)=>{
   const role=turns.find(t=>t[0]>=starts[i]-.10&&t[0]<(starts[i+1]??Infinity))?.[1]||'n'
   addPart(text,story,starts[i],starts[i+1],role)
  })
 }
 for(const [story,[,turns]] of dialogue)turns.forEach(([from,role,,text],i)=>addPart(text,story,from,turns[i+1]?.[0],role))
 window.miraTurns89=text=>cast.get(key(text))?.[1]
 const synth=window.speechSynthesis
 if(!synth)return
 const stresses=new Map('чита́ть прочита́ть открыва́ть откры́ть покупа́ть купи́ть спра́шивать спроси́ть звони́ть позвони́ть встава́ть встать убира́ть убра́ть смотре́ть посмотре́ть находи́ть найти́ начина́ть нача́ть выбира́ть вы́брать снима́ть снять отправля́ть отпра́вить запи́сываться записа́ться собира́ть собра́ть заполня́ть запо́лнить гото́виться подгото́виться счита́ть посчита́ть сра́внивать сравни́ть знако́миться познако́миться приходи́ть прийти́ приезжа́ть прие́хать подходи́ть подойти́ подъезжа́ть подъе́хать приноси́ть принести́ приводи́ть привести́ прилета́ть прилете́ть прибега́ть прибежа́ть поднима́ться подня́ться сади́ться сесть расска́зывать рассказа́ть проси́ть попроси́ть соглаша́ться согласи́ться слы́шать услы́шать отдыха́ть отдохну́ть разбира́ть разобра́ть измельча́ть измельчи́ть налива́ть нали́ть выполня́ть вы́полнить нанима́ть наня́ть перечи́тывать перечита́ть учи́ться научи́ться обраща́ться обрати́ться наруша́ть нару́шить занима́ть заня́ть собира́ться собра́ться происходи́ть произойти́ замерза́ть замёрзнуть засыпа́ть засну́ть обе́дать пообе́дать ра́доваться обра́доваться ошиба́ться ошиби́ться мири́ться помири́ться спо́рить поспо́рить пыта́ться попыта́ться создава́ть созда́ть загружа́ть загрузи́ть определя́ть определи́ть увели́чивать увели́чить публикова́ть опубликова́ть идти́ ходи́ть е́хать е́здить лете́ть лета́ть бежа́ть бе́гать плыть пла́вать нести́ носи́ть вести́ води́ть везти́ вози́ть брести́ броди́ть тащи́ть таска́ть ползти́ по́лзать лезть ла́зить гнать гоня́ть кати́ть ката́ть звоню́ звони́шь звони́т звони́м звони́те звоня́т звони́л звони́ла звони́ли позвоню́ позвони́шь позвони́т позвони́м позвони́те позвоня́т позвони́л позвони́ла позвони́ли на́чал на́чали начну́ на́чало поняла́ взяла́ дала́ жила́ сняла́ вы́брала брала́ догово́р догово́ры катало́г кварта́л то́рты краси́вее свёкла аэропо́рт аэропо́рты аэропорту́ метро́ библиоте́ка библиоте́ке магази́н магази́не вокза́л вокза́ле поликли́ника регистрату́ра докуме́нт докуме́нты общежи́тие общежи́тии заня́тие заня́тия занима́ться заня́тий биле́т биле́ты де́ньги деньга́ми рабо́та рабо́те рабо́ту го́род у́лица окно́ кни́га кни́гу кни́гами письмо́ молоко́ хоро́ший хорошо́ пожа́луйста спаси́бо здра́вствуйте приве́т извини́те спо́койной до́брое у́тро до́брый ве́чер свида́ния за́втра сего́дня вчера́ сейча́с обы́чно ка́ждый иногда́ Москва́ Москве́ Москву́ Росси́я Росси́и ру́сский языка́ язы́к университе́т учи́тель студе́нт студе́нтка экза́мен вопро́с отве́т зада́ние пра́вильно мо́жно нельзя́ почему́ отку́да куда́ когда́ ско́лько'.split(' ').map(w=>[key(w),w]))
 window.stress92=word=>String(word).replace(/[а-яёА-ЯЁ́]+/gu,w=>{
  const form=stresses.get(key(w))
  return !form||w.includes('́')?w:w[0]+form.slice(1)
 })
 window.canListen92=()=>typeof sayOK!=='function'||sayOK()
 const select92='.fl-qt .px-s,.fl-fb p.ru,.fl-fb .line87,.coach87 .line87,.coach87 [lang=ru] p,.fl-card .fl-h2.ru,.fl-card .fl-sen>.ru,.fl-card .fl-mist p.ru,.fl-wd p.ru,.fl-wd .fl-example,.rule91 [lang=ru] p,.rule91 td,.duo91 b,.guide80 p,.guide80 .forms81 b,.fl-fmt td,.tr75 p[lang=ru],.learn63 h2[dir=ltr],.story75 h2[dir=ltr],.story75 .hint63 p[dir=ltr],.story75 [data-turn89] span,.rcl-q .ru,p[lang=ru],blockquote[lang=ru],li[lang=ru],.ru-example,.ru[dir=ltr]:is(p,blockquote),p.ru,.vb-sample [lang=ru]'
 const raw92=el=>el.textContent.replace(/́/g,'').trim().replace(/\s+/g,' ')
 const valid92=x=>/[а-яё]{2}/i.test(x)&&!/[a-z\u0600-\u06ff_＿=→↔…|]/i.test(x)&&x.length<410
 function attach92(el){
  if((el.closest('.fl-qt')?.parentElement.querySelector('[data-fl=say]'))||el.closest('button,a,summary,[role=button],input,textarea,[contenteditable=true],#read91,#word90,.fl-opts,.fl-pr,.fl-bd,.fl-chips,.fl-sen')||el.querySelector('button,a,input,select')||!valid92(raw92(el)))return
  const b=document.createElement('button');b.type='button';b.className='say92'
  const title=window.M63?.t('شنیدن تلفظ','Listen','Слушать')||'Слушать'
  b.title=title;b.setAttribute('aria-label',title)
  b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>'
  el.append(b)
 }
 const roots=new Set()
 let scheduled=false
 function scan92(){
  scheduled=false
  for(const node of roots){
   if(!node.isConnected)continue
   if(node.matches(select92))attach92(node)
   node.querySelectorAll(select92).forEach(attach92)
  }
  roots.clear()
 }
 function observe92(){
  roots.add(document.body);scan92()
  new MutationObserver(list=>{
   for(const event of list)for(const e of event.addedNodes){
    if(e.nodeType!==1||e.matches('svg,path,canvas,.say92,script,style')||e.closest('#read91,.hx-scene,.hm-mp,.mq-sc,.nh-hero'))continue
    roots.add(e)
   }
   if(roots.size&&!scheduled){scheduled=true;requestAnimationFrame(scan92)}
  }).observe(document.body,{subtree:true,childList:true})
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe92,{once:true});else observe92()
 document.addEventListener('click',e=>{
  const b=e.target.closest('.say92')
  if(!b)return
  e.stopImmediatePropagation();e.preventDefault()
  const text=raw92(b.parentElement)
  if(!valid92(text))return
  const was=b.classList.contains('playing85')
  synth.cancel()
  if(was)return
  if(!window.canListen92()){b.title=window.M63.t('صدا در تنظیمات خاموش است','Speech is off','Звук выключен');b.classList.add('failed85');return}
  b.classList.remove('failed85')
  window.voice85(text,b)
 },true)
 const speak=synth.speak.bind(synth),cancel=synth.cancel.bind(synth)
 const bank=new Map(index),memory=new Map()
 let context92,source92,frame,active=null,queue=[],timer,token=0,player,objectURL
 function clearPlayer(){
  if(source92){source92.onended=null;try{source92.stop()}catch{}source92.disconnect();source92=null}
  if(frame){cancelAnimationFrame(frame);frame=null}
  if(player){player.onplaying=player.onended=player.onerror=player.ontimeupdate=null;player.pause();player=null}
  if(objectURL)URL.revokeObjectURL(objectURL)
  objectURL=null
 }
 function stop(){
  active?.cancel92?.();active?.mark89?.(-1);++token;clearTimeout(timer);queue=[];active=null;clearPlayer();cancel()
  document.querySelectorAll('.playing85').forEach(x=>x.classList.remove('playing85'))
 }
 function signal(u,type){
  try{u.dispatchEvent(new Event(type))}catch{}
 }
 function pack(id){
  if(memory.has(id))return memory.get(id)
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9000)
  const file=fetch('ui/ru88/'+id+'.bin',{signal:controller.signal}).then(r=>{
   if(!r.ok)throw Error('Missing recording')
   return r.arrayBuffer()
  }).then(buf=>{
   if(buf.byteLength<4||new Uint8Array(buf)[0]!==255)throw Error('Invalid recording')
   return buf
  }).catch(e=>{memory.delete(id);throw e}).finally(()=>clearTimeout(timeout))
  if(memory.size>=4)memory.delete(memory.keys().next().value)
  memory.set(id,file)
  return file
 }
 function play(){
  if(active||!queue.length)return
  const u=active=queue.shift(),stamp=++token
  const match92=samples92.get(key(u.text))
  const cue=u.cue92||(match92&&!bank.has(key(u.text))?{...match92,speed:u.rate<.8?u.rate/.9:u.rate>1?u.rate:1}:null),lookup=key(cue?.story||u.text)
  const scene=cast.get(lookup),turns=cue?.single?null:scene?.[1]
  let started=false,done=false,fallback=false
  const current=()=>stamp===token&&!done
  function begin(){if(current()&&!started){started=true;signal(u,'start')}}
  function finish(ok){
   if(!current())return
   u.mark89?.(-1);done=true;clearTimeout(timer);clearPlayer();active=null
   signal(u,ok?'end':'error');play()
  }
  function native(){
   if(!current()||fallback)return
   fallback=true;clearTimeout(timer);clearPlayer()
   const parts=cue?.lines|| (turns?turns.map(t=>t[3].replace(/^— /,'').replace(/[«»]/g,'')):phrases(u.text.trim().replace(/\s+/g,' ')))
   let pos=0
   function next(retry=false){
    if(!current())return
    const text=parts[pos],item=new SpeechSynthesisUtterance(text.replace(/\u0301/g,'').replace(/(^|[^а-яё])все ещё(?=$|[^а-яё])/gi,'$1всё ещё'))
    item.lang='ru-RU';item.volume=u.volume;item.pitch=u.pitch
    const voices=rank(synth.getVoices(),!retry&&navigator.onLine!==false)
    let voice=voices[0]
    if(turns||cue?.roles){
     const role=cue?.roles?.[pos]||turns?.[pos]?.[1]||'n',male='mgN'.includes(role)
     const match=male?/dmitr|yuri|pavel|maksim|ivan|nikolai|filipp|дмитр|юрий|павел|иван/i:/anya|katya|milena|svetlana|irina|tatiana|анна|катя|милена|ирина|светлана/i
     voice=voices.find(v=>match.test(v.name))||voices[male&&voices.length>1?1:0]
     item.pitch={n:.94,N:.88,f:1.09,m:.92,b:.95,g:1.12}[role]
    }
    if(voice)item.voice=voice
    item.rate=u.rate<.8||u.rate>1?u.rate:parts.length>1 ? .94 : .92
    if(cue)item.rate=.91*cue.speed
    item.onstart=()=>{if(current()){begin();u.mark89?.(pos);cue?.step(pos)}}
    item.onerror=()=>{if(current()&&!retry&&voice?.localService===false)next(true);else finish(false)}
    item.onend=()=>{
     if(!current())return
     if(++pos===parts.length)return finish(true)
     timer=setTimeout(()=>next(),/[?!…]/.test(text)?280:pos%3===0?310:160)
    }
    try{speak(item)}catch{finish(false)}
   }
   next()
  }
  const clip=scene?.[0]||bank.get(lookup)
  if(!clip)return native()
  const [id,offset,size]=clip
  const Context=window.AudioContext||window.webkitAudioContext
  try{
   if(Context&&(!context92||context92.state==='closed'))context92=new Context()
   if(context92?.state==='suspended')context92.resume().catch(()=>{})
  }catch{}
  timer=setTimeout(native,7500)
  pack(id).then(bytes=>{
   if(!current()||fallback)return
   if(offset+size>bytes.byteLength)return native()
   let tried=false
   async function buffered(){
    if(!current()||fallback||tried)return
    tried=true
    clearPlayer()
    if(!context92||context92.state!=='running')return native()
    try{
     const decoded=await context92.decodeAudioData(bytes.slice(offset,offset+size))
     if(!current()||fallback)return
     const src=source92=context92.createBufferSource(),gain=context92.createGain()
     src.buffer=decoded
     const from=cue?.from||0,end=Math.min(cue?.to||decoded.duration,decoded.duration)
     if(end<=from)return native()
     const rate=cue?.speed|| (u.rate<.8?Math.max(.7,u.rate/.9):u.rate>1?Math.min(1.5,u.rate):1)
     src.playbackRate.value=rate
     gain.gain.value=u.volume
     src.connect(gain);gain.connect(context92.destination)
     src.onended=()=>{if(current()&&source92===src)finish(true)}
     const origin=context92.currentTime
     src.start(origin,from,end-from);clearTimeout(timer);begin()
     let last=-1
     function animate(){
      if(!current()||source92!==src)return
      const time=from+(context92.currentTime-origin)*rate
      if(cue)cue.tick(time,decoded.duration)
      if(turns&&u.mark89){
       let j=0
       while(j+1<turns.length&&turns[j+1][0]<=time)j++
       if(j!==last){last=j;u.mark89(j)}
      }
      frame=requestAnimationFrame(animate)
     }
     if(cue||u.mark89)animate()
    }catch{native()}
   }
   if(cue?.speed===1&&context92?.state==='running')return buffered()
   const data=new Blob([bytes.slice(offset,offset+size)],{type:'audio/mpeg'})
   objectURL=URL.createObjectURL(data)
   const a=player=new Audio(objectURL)
   a.volume=u.volume;a.preservesPitch=true
   a.playbackRate=u.rate<.8?Math.max(.55,u.rate/.9):u.rate>1?Math.min(1.6,u.rate):1
   if(cue?.from)a.currentTime=cue.from
   if(cue)a.playbackRate=cue.speed
   let last=-1
   function follow(){
    if(!current()||player!==a)return
    if(cue){
     if(cue.to&&a.currentTime>=cue.to){finish(true);return}
     cue.tick(a.currentTime,a.duration)
    }
    let i=0
    if(turns&&u.mark89){
    while(i+1<turns.length&&turns[i+1][0]<=a.currentTime)i++
    if(i!==last){last=i;u.mark89(i)}}
    frame=requestAnimationFrame(follow)
   }
   a.onplaying=()=>{
    clearTimeout(timer);begin()
    if((cue||turns&&u.mark89)&&!frame)follow()
   }
   a.ontimeupdate=()=>{if(cue?.to&&current()&&player===a&&a.currentTime>=cue.to)finish(true)}
   a.onended=()=>finish(true)
   a.onerror=()=>started?finish(false):buffered()
   return a.play().catch(buffered)
  }).catch(native)
 }
 synth.cancel=stop
 synth.speak=u=>{
  if(!/^ru(?:[-_]|$)/i.test(u.lang||u.voice?.lang||'')||!u.text?.trim())return speak(u)
  queue.push(u);play()
 }
 window.miraRecording88=text=>cast.has(key(text))||bank.has(key(text))||samples92.has(key(text))
 window.addEventListener('pagehide',stop)
 document.addEventListener('click',e=>{
  if(e.target.closest?.('[data-step63="practice"],[data-step63="record"],[data-step63="word85"],[data-fl="next"],#nav button'))stop()
 },true)
}

const offsets92=[[406,578,648,809,899,1011,1337],[169,473,773],[311,596,696],[108,373,610,717],[243,574,1037],[197,372,694],[128,387,578,755],[321,740],[285,525,751],[281,486,724],[309,872],[244,422,635],[176,376,869],[177,508,766],[267,536,823],[186,411,653,797],[279,436],[544,908],[236,558,793],[412,728],[248,550,715],[184,368,657,840],[313,656],[296,746],[277,498,852],[265,538,844],[317,814],[304],[188,475,717],[302,710],[300,734,1178],[438,760,1153],[299,551,918],[342,556,783],[194,507,993],[187,462,833],[210,547,819],[440,748],[337,971],[430,918],[461,705],[300,550,902],[457,980],[383,805],[119,307,501],[418,739],[650,977],[380,868],[323,689,1096],[548,1265]]
const split92=s=>s.match(/.+?(?:[.!?؟…]+[»”"]*)(?=\s+(?![—–-])|$)|.+$/gu)?.map(x=>x.trim())||[]
const segments92=stories92.map((row,i)=>[row[4],split92(row[4]),[0,...offsets92[i].map(x=>x/100)]])
export function voices88(html){
 // Install beneath the course sound switch so muted speech never triggers a download.
 const hook='try{const ss=window.speechSynthesis;if(ss&&!ss.__bn)'
 if(!html.includes(hook))throw Error('Russian speech hook missing')
 return html.replace(hook,()=>';('+install+')('+JSON.stringify(clips88)+','+key88+','+rank88+','+phrases88+','+JSON.stringify(dialogue89())+','+JSON.stringify(segments92)+');'+hook)
}
