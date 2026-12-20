import {test} from 'node:test'
import assert from 'node:assert/strict'
import {merge} from './merge.mjs'
test('two devices change different lessons',()=>{
 const base={xp:8,best:{a:4}}
 const left={xp:10,best:{a:4,b:5}}
 const right={xp:11,best:{a:9,c:6}}
 assert.deepEqual(JSON.parse(merge('madiPronV1',...[base,left,right].map(v=>JSON.stringify(v)))),{xp:11,best:{a:9,b:5,c:6}})
})
test('legacy completed lists are deduplicated',()=>{
 assert.deepEqual(JSON.parse(merge('phx-done',null,'[2,3]','[1,2]')),[1,2,3])
})
test('local deletion and new remote card',()=>{
 assert.deepEqual(JSON.parse(merge('madiLeitnerV1','{"w":{"a":1}}','{"w":{}}','{"w":{"a":1,"b":2}}')),{w:{b:2}})
})
test('plain preferences',()=>{
 assert.equal(merge('madiTheme','light','light','dark'),'dark')
})
test('10 desktop + 20 mobile cards converge on both devices without duplicates',()=>{
 const deck=(start,n)=>JSON.stringify({w:Object.fromEntries(Array.from({length:n},(_,i)=>['w'+(start+i),{box:1,know:0}]))})
 const a=deck(0,10),b=deck(10,20)
 const x=merge('madiLeitnerV1',null,a,b),y=merge('madiLeitnerV1',null,b,a)
 assert.equal(Object.keys(JSON.parse(x).w).length,30)
 assert.deepEqual(JSON.parse(x),JSON.parse(y))
 assert.equal(merge('madiLeitnerV1',a,a,x),x)
})
test('concurrent Leitner reviews keep best schedule and distinct additions',()=>{
 const deck=(box,due)=>JSON.stringify({w:{книга:{box,due}}})
 for(const [a,b] of [[2,4],[4,2]]){
  const card=JSON.parse(merge('madiLeitnerV1',deck(1,0),deck(a,a*5),deck(b,b*5))).w.книга
  assert.equal(card.box,4);assert.equal(card.due,20)
 }
})
test('independent best scores are merged by maximum',()=>{
 const s=n=>JSON.stringify({best:{test:n}})
 assert.equal(merge('madiTypeV1',s(1),s(3),s(8)),s(8))
})
