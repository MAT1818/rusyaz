import test from 'node:test'
import assert from 'node:assert/strict'
import {aurora83} from './aurora83.js'
globalThis.document={baseURI:'https://example.test/course/',addEventListener(){}}
const data={p:{},g:{all:[]},word:0,n:0,vis:0,streak:0}
const a=aurora83({get:()=>data.p,t:(_,en)=>en,total:d=>d.score})
test('15 permanent ranks, including boundaries across two periods',()=>{
 const {cuts,names}=a.tier()
 assert.equal(new Set(names).size,15)
 assert.equal(cuts.length,15)
 cuts.forEach((v,i)=>{
  data.p.days={old:{score:Math.floor(v/2)},now:{score:Math.ceil(v/2)}}
  assert.equal(a.tier().rank,i)
  if(i){data.p.days.now.score--;assert.equal(a.tier().rank,i-1)}
 })
})
test('13 sublevels and completed prerequisites',()=>{
 const levels=new Set()
 for(const cefr of 'A0 A1 A2 B1 B2 C1 C2'.split(' ')){
  for(const acc of [.84,.85])levels.add(a.snapshot({...data,g:{cefr,all:[]}},[],Array(6).fill({acc})).level)
 }
 assert.deepEqual([...levels],Array.from({length:13},(_,i)=>i))
 const tree=['base63','pk.1A','pk.2A','pk.1B','pk.2B'].map(id=>({id,agg:{n:10,done:10}}))
 assert.equal(a.snapshot(data,tree).level,8)
 tree[1].agg.done=4
 assert.equal(a.snapshot(data,tree).level,1)
})
test('20 distinct goals, placement exclusions, retired words and retained streaks',()=>{
 const empty=a.snapshot(data,[]).medals
 assert.equal(new Set(empty.map(m=>m.art)).size,20)
 assert(!empty.some(m=>m.won))
 const series=(key,n)=>Array.from({length:n},(_,i)=>key+i)
 const all=[...series('base63-',11),...series('lab80-',5),...series('voice63-',5),...series('scene68-',10),...'01 02 03 04 05 21 31 39 47 54'.split(' ').map(k=>'1A-S1-'+k)].map(id=>({id,completed:true}))
 const s={n:100,word:5000,streak:100,vis:10,g:{all,cefr:'A2'},p:{wins:{w:true},winter71:true,days:{day:{chat:series('chat',20)}}}}
 assert.deepEqual(a.snapshot(s,[]).medals.filter(m=>!m.won),[])
 all[0].placed=true
 assert(!a.snapshot(s,[]).medals[0].won)
 assert(a.snapshot({...data,p:{honors83:{10:true}}},[]).medals[10].won)
})
