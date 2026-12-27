import {test} from 'node:test'
import assert from 'node:assert/strict'
import {units,missions} from './units.js'
import {matches} from './growth.js'
import {merge} from '../merge.mjs'
import {rows} from './verb-data.js'
test('twelve topics each have five two-choice practice items',()=>{
 assert.equal(units.length,12)
 for(const unit of units){
  assert.equal(unit.length,10)
  for(const a of unit.slice(5)){
   const [gap,key,contrast]=a.split('|')
   assert.equal(gap.split('___').length,2)
   assert.ok(key&&contrast&&key!==contrast)
  }
 }
})
test('each mission recognizes its two samples and rejects empty or unrelated answers',()=>{
 assert.equal(missions.length,12)
 for(const m of missions)for(const i of [5,8]){
  assert.ok(matches(m[i],m[i+1]),m[i])
  for(const text of ['','test','Спасибо!','?!','Мне хочется спать.'])assert.equal(matches(text,m[i+1]),false)
 }
})
test('two devices retain the highest topic score and different mission wins',()=>{
 const a=JSON.stringify({best:{verb300:5},quests:{2:1}})
 const b=JSON.stringify({best:{verb300:2},quests:{1:1}})
 for(const [x,y] of [[a,b],[b,a]])assert.deepEqual(JSON.parse(merge('miraProgress62',null,x,y)),{best:{verb300:5},quests:{1:1,2:1}})
})
test('all verb contrast choices are distinct',()=>{
 for(const [i,v] of rows.entries()){
  assert.notEqual(v[6][8],v[6][6])
  assert.notEqual(v[5][i>=230&&i<235?5:3],v[5][2])
 }
})
