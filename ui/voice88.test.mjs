import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {key88,rank88,phrases88} from './voice88.js'
import {clips88} from './clips88.js'
import {stories} from './stories.js'
import {samples} from './foundations.js'
test('pronunciation lookup respects ё, ignores stress marks and quotes',()=>{
 assert.equal(key88(' «Приве́т!» '),'привет')
 assert.notEqual(key88('все'),key88('всё'))
 const m=new Map(clips88)
 for(const row of stories)assert(m.has(key88(row[4])),row[1])
 assert.equal(m.size,clips88.length)
 for(const x of ['учебник','заказать','то́чно',stories[0][4],stories[1][4]])assert(m.has(key88(x)),x)
 assert(samples.filter(x=>m.has(key88(x))).length>=15)
})
test('every audio segment points to a complete run of mono MP3 frames',()=>{
 let packs=new Map()
 for(const [text,[id,start,len]] of clips88){
  if(!packs.has(id))packs.set(id,readFileSync(new URL('./ru88/'+id+'.bin',import.meta.url)))
  const data=packs.get(id)
  assert(start>=0&&len>1250&&start+len<=data.length,text)
  assert.equal(len%192,0,text)
  for(let i=start;i<start+len;i+=192)assert.equal(data[i],255,text)
 }
})
test('language filter and local fallback',()=>{
 const list=[{name:'Natural',lang:'en-US'},{name:'Plain',lang:'ru',localService:true},{name:'Natural',lang:'ru-RU',localService:false}]
 assert.deepEqual(rank88(list,true),[list[2],list[1]])
 assert.deepEqual(rank88(list,false),[list[1]])
})
test('the device voice does not lose quotation tails in narration',()=>{
 for(const story of stories)assert.equal(phrases88(story[4]).join(' '),story[4].trim())
})
import vm from 'node:vm'
import {voices88} from './voice88.js'
function environment(){
 const spoken=[],events=[],loads=[]
 const synth={getVoices:()=>[{name:'Local',lang:'ru-RU',localService:true}],speak(u){spoken.push(u);u.onstart?.();u.onend?.()},cancel(){}}
 const script=voices88('try{const ss=window.speechSynthesis;if(ss&&!ss.__bn)').split('try{const ss=window.speechSynthesis')[0]
 vm.runInNewContext(script,{window:{speechSynthesis:synth,addEventListener(){}},navigator:{onLine:true},document:{querySelectorAll:()=>[],addEventListener(){}},SpeechSynthesisUtterance:class{constructor(t){this.text=t}},Event,clearTimeout,setTimeout,AbortController,fetch:async url=>{loads.push(url);throw Error('offline')}})
 const run=text=>synth.speak({text,lang:'ru-RU',rate:.9,dispatchEvent:e=>events.push(e.type)})
 return {run,synth,spoken,events,loads}
}
test('missing audio and cancelled downloads cannot stall the next exercise',async()=>{
 const {run,synth,spoken,events,loads}=environment()
 run('Привет');synth.cancel();run('учебник')
 await new Promise(resolve=>setTimeout(resolve,30))
 assert.equal(loads.length,new Set(clips88.filter(([k])=>['привет','учебник'].includes(k)).map(([,p])=>p[0])).size)
 assert.deepEqual(spoken.map(u=>u.text),['учебник'])
 assert.deepEqual(events,['start','end'])
})
test('unrecorded narration pauses at sentence boundaries and ends once',async()=>{
 const {run,spoken,events,loads}=environment()
 run('Елена долго ждала подругу у метро. Они договорились встретиться в полдень.')
 await new Promise(resolve=>setTimeout(resolve,390))
 assert.equal(loads.length,0)
 assert.equal(spoken.length,2)
 assert.deepEqual(events,['start','end'])
})
import {dialogue89} from './voice88.js'
import {cast89} from './cast89.js'
import {readings} from './foundations.js'
test('cast covers direct speech without changing the course script',()=>{
 const books=JSON.parse(readFileSync(new URL('../lessons.txt',import.meta.url),'utf8').match(/const STYD=(.+);/)[1])
 const scripts=[...stories,...readings].map(x=>x[4]).concat(books.map(b=>b.s.map(row=>row[0]).join(' ')))
 const map=new Map(dialogue89())
 assert.equal(map.size,15)
 for(const [id,[[pack,start,size],turns]] of Object.entries(cast89)){
  assert.equal(turns.map(t=>t[3]).join(' '),scripts[id])
  assert(map.has(key88(scripts[id])))
  const data=readFileSync(new URL('./ru88/'+pack+'.bin',import.meta.url))
  assert(start>=0&&size>192&&start+size<=data.length)
  for(let i=start;i<start+size;i+=192)assert.equal(data[i],255)
  for(let j=0;j<turns.length;j++){
   const [time,role,name]=turns[j]
   assert(time>=0&&time<size/8000&&name)
   if(j)assert(turns[j-1][0]<time&&turns[j-1][1]!==role)
  }
 }
})
