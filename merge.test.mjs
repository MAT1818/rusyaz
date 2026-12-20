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
