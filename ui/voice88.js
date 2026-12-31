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
function install(index,key,rank,phrases,dialogue){
 const cast=new Map(dialogue)
 window.miraTurns89=text=>cast.get(key(text))?.[1]
 const synth=window.speechSynthesis
 if(!synth)return
 const speak=synth.speak.bind(synth),cancel=synth.cancel.bind(synth)
 const bank=new Map(index),memory=new Map()
 let frame,active=null,queue=[],timer,token=0,player,objectURL
 function clearPlayer(){
  if(frame){cancelAnimationFrame(frame);frame=null}
  if(player){player.onplaying=player.onended=player.onerror=null;player.pause();player=null}
  if(objectURL)URL.revokeObjectURL(objectURL)
  objectURL=null
 }
 function stop(){
  active?.mark89?.(-1);++token;clearTimeout(timer);queue=[];active=null;clearPlayer();cancel()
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
  const scene=cast.get(key(u.text)),turns=scene?.[1]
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
   const parts=turns?turns.map(t=>t[3].replace(/^— /,'').replace(/[«»]/g,'')):phrases(u.text.trim().replace(/\s+/g,' '))
   let pos=0
   function next(retry=false){
    if(!current())return
    const text=parts[pos],item=new SpeechSynthesisUtterance(text)
    item.lang='ru-RU';item.volume=u.volume;item.pitch=u.pitch
    const voices=rank(synth.getVoices(),!retry&&navigator.onLine!==false)
    let voice=voices[0]
    if(turns){
     const role=turns[pos][1],male='mgN'.includes(role)
     const match=male?/dmitr|yuri|pavel|maksim|ivan|nikolai|filipp|дмитр|юрий|павел|иван/i:/anya|katya|milena|svetlana|irina|tatiana|анна|катя|милена|ирина|светлана/i
     voice=voices.find(v=>match.test(v.name))||voices[male&&voices.length>1?1:0]
     item.pitch={n:.94,N:.88,f:1.09,m:.92,b:.95,g:1.12}[role]
    }
    if(voice)item.voice=voice
    item.rate=u.rate<.8||u.rate>1?u.rate:parts.length>1 ? .94 : .92
    item.onstart=()=>{if(current()){begin();u.mark89?.(pos)}}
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
  const clip=scene?.[0]||bank.get(key(u.text))
  if(!clip)return native()
  const [id,offset,size]=clip
  timer=setTimeout(native,3500)
  pack(id).then(bytes=>{
   if(!current()||fallback)return
   if(offset+size>bytes.byteLength)return native()
   const data=new Blob([bytes.slice(offset,offset+size)],{type:'audio/mpeg'})
   objectURL=URL.createObjectURL(data)
   const a=player=new Audio(objectURL)
   a.volume=u.volume;a.preservesPitch=true
   a.playbackRate=u.rate<.8?Math.max(.55,u.rate/.9):u.rate>1?Math.min(1.6,u.rate):1
   let last=-1
   function follow(){
    if(!current()||player!==a)return
    let i=0
    while(i+1<turns.length&&turns[i+1][0]<=a.currentTime)i++
    if(i!==last){last=i;u.mark89(i)}
    frame=requestAnimationFrame(follow)
   }
   a.onplaying=()=>{
    clearTimeout(timer);begin()
    if(turns&&u.mark89&&!frame)follow()
   }
   a.onended=()=>finish(true)
   a.onerror=()=>started?finish(false):native()
   return a.play()
  }).catch(native)
 }
 synth.cancel=stop
 synth.speak=u=>{
  if(!/^ru(?:[-_]|$)/i.test(u.lang||u.voice?.lang||'')||!u.text?.trim())return speak(u)
  queue.push(u);play()
 }
 window.miraRecording88=text=>cast.has(key(text))||bank.has(key(text))
 window.addEventListener('pagehide',stop)
 document.addEventListener('click',e=>{
  if(e.target.closest?.('[data-step63="practice"],[data-step63="record"],[data-step63="word85"],[data-fl="next"],#nav button'))stop()
 },true)
}

export function voices88(html){
 // Install beneath the course sound switch so muted speech never triggers a download.
 const hook='try{const ss=window.speechSynthesis;if(ss&&!ss.__bn)'
 if(!html.includes(hook))throw Error('Russian speech hook missing')
 return html.replace(hook,()=>';('+install+')('+JSON.stringify(clips88)+','+key88+','+rank88+','+phrases88+','+JSON.stringify(dialogue89())+');'+hook)
}
