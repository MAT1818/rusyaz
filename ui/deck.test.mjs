import test from 'node:test'
import assert from 'node:assert/strict'
import {normalize} from './deck.js'
import {forms} from './forms.js'
import {merge} from '../merge.mjs'
const card=(ru,added=1)=>({ru,id:ru,added,box:1})
test('forms collapse without folding whole sentences and plural-only words',()=>{
 const input=['парки','парк','моя','мои','мой','хорошая','хороший','мне','я','очки','деньги','мои парки']
 const {w}=normalize({w:Object.fromEntries(input.map(k=>[k,card(k)]))},forms)
 assert.deepEqual(Object.keys(w),['парк','мой','хороший','я','очки','деньги','мои парки'])
})
test('mastery beats an older offline duplicate in both directions, explicit re-add survives',()=>{
 const a=JSON.stringify({w:{},retired:{парк:8}})
 const b=JSON.stringify({w:{парки:card('парки'),кот:card('кот')}})
 for(const [x,y] of [[a,b],[b,a]])assert.deepEqual(Object.keys(JSON.parse(merge('madiLeitnerV1',null,x,y)).w),['кот'])
 assert.equal(normalize({w:{парк:card('парк',9)},retired:{парк:8}},forms).w.парк.added,9)
})
import {review67} from './deck.js'
import {round85,answer85} from './deck.js'
test('both directions required, weakest response decides the schedule',()=>{
 for(const r of [.1,.7]){
  const x=round85(['a','b','c'],()=>r)
  for(const id of ['a','b','c'])assert.notEqual(x.reverse[x.q.indexOf(id)],x.reverse[x.q.lastIndexOf(id)])
  const y=round85(['a'],()=>r)
  y.i=0;assert.equal(answer85(y,'forgot'),undefined)
  y.i++;assert.equal(answer85(y,'know'),'forgot')
  y.i++;assert.equal(answer85(y,'know'),undefined)
 }
})
test('only consecutive weekly successes retire a word',()=>{
 const w={}
 assert.equal(review67(w,'know',n=>n+1,1),false)
 assert.equal(w.due,8)
 assert.equal(review67({...w},'know',n=>n+2,2),false)
 assert.equal(review67(w,'know',n=>n+8,8),true)
})
test('new grade replaces the previous schedule, including a same-round retry',()=>{
 const w={}
 review67(w,'soso',n=>n,0)
 assert.deepEqual(w.checks,[1,7])
 review67(w,'forgot',n=>1+n,1)
 assert.deepEqual(w.checks,[2,4])
 review67(w,'know',n=>1+n,1)
 assert.deepEqual(w.checks,[8])
 review67(w,'soso',n=>8+n,8)
 assert.equal(w.known84,false)
 assert.deepEqual(w.checks,[9,15])
})
