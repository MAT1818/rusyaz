import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cases77,observe} from './grammar77.js'
import {applied,basic77} from './story77.js'
import {merge} from '../merge.mjs'

test('every grammar topic has a second context and unambiguous answer keys',()=>{
 assert.equal(Object.keys(cases77).length,214)
 for(const [id,lines] of Object.entries(cases77)){
  assert.ok(lines.length>=2,id)
  assert.notEqual(lines[0],lines[1],id)
  for(const sentence of lines){
   const gaps=[...sentence.matchAll(/\[([^/]+)\/([^\]]+)\]/g)]
   assert.equal(gaps.length,1,sentence)
   assert.notEqual(gaps[0][1].trim(),gaps[0][2].trim(),sentence)
  }
 }
 assert.equal(applied.length,76)
 assert.equal(basic77.length,9)
 for(const line of applied){
  const [prompt,answer,other,why]=line.split('|')
  assert.ok(prompt.includes('___')&&answer&&other&&why,line)
  assert.notEqual(answer,other,line)
 }
})
test('an immediate correction cannot skip spaced practice',()=>{
 const day=86400000
 const fail=observe(undefined,false,1,0,0)
 assert.equal(fail.after,1)
 const retry=observe(fail,true,10,0,1)
 assert.equal(retry.step,0)
 const good=observe(retry,true,20,1,0)
 assert.equal(good.due,20+day)
 assert.equal(observe(good,true,21,2,1).step,1)
 assert.equal(observe(good,true,21,4,1).step,2)
 const next=observe(good,true,21+day,2,1)
 assert.equal(next.due,21+4*day)
 assert.equal(observe(next,false,22+day,2,1).step,0)
})
test('two devices retain the most recent complete schedule and distinct rules',()=>{
 const a=observe(undefined,true,1,1,0),b=observe(a,false,2,2,1)
 const pack=grammar77=>JSON.stringify({grammar77})
 const result=merge('madiPackV1',pack({}),pack({x:a,y:a}),pack({x:b,z:b}))
 assert.deepEqual(JSON.parse(result).grammar77,{x:b,y:a,z:b})
})
