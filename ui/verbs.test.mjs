import test from 'node:test'
import assert from 'node:assert/strict'
import {rows,anchors} from './verb-data.js'
import {withVerbs} from './verbs.js'
import {expandPath} from './path.js'
import {readFileSync} from 'node:fs'

test('every verb group has a unique insertion point across all four levels',()=>{
 const starts=Object.values(anchors).flat().sort((a,b)=>a-b)
 assert.deepEqual(starts,Array.from({length:74},(_,i)=>i<60?i*5:300+i-60))
 assert.equal(new Set(Object.keys(anchors).map(k=>k.split('-')[0])).size,4)
 const html=withVerbs(expandPath(readFileSync(new URL('../lessons.txt',import.meta.url),'utf8')))
 assert.ok(html.includes('verbPair'))
})
test('paired forms and contextual answers are present and distinct',()=>{
 assert.equal(rows.length,314)
 assert.equal(new Set(rows.slice(0,300).map(r=>r.slice(0,2).join(' '))).size,300)
 for(const [i,[a,b,obj,en,fa,l,r,ex]] of rows.entries()){
  assert.ok(en&&fa&&a!==b)
  assert.equal(!!obj,i<300)
  for(const [side,v] of [l,r].entries()){
   assert.equal(v.length,9)
   assert.ok(v.every(Boolean))
   assert.ok(ex[side].includes(v[2]),a)
   assert.notEqual(v[2],v[4])
  }
  assert.notEqual(l[2],r[2])
 }
})
