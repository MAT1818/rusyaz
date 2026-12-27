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
