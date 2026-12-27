import {test} from 'node:test'
import assert from 'node:assert/strict'
import {gradePen} from './pen.js'
import {normalizeSearch} from './shelf.js'
import {extra} from './units.js'
const line=Array.from({length:61},(_,x)=>({x,y:32}))
test('strict tracing respects direction, trajectory and shape regardless of speed',()=>{
 assert.ok(gradePen(line,[line[0],line[4],line[60]]))
 assert.ok(gradePen(line,line.map(p=>({...p,y:p.y+5}))))
 for(const trail of [line.slice(0,36),line.slice().reverse(),[...line,...line.slice().reverse(),...line],line.map((p,i)=>({...p,y:p.y+i%3*8})),line.map(p=>({...p,y:p.y+13})),[line[1]]])assert.equal(gradePen(line,trail),false)
 assert.ok(gradePen(line.slice(0,3),[line[1]]))
 assert.equal(gradePen(line.slice(0,3),[line[10]]),false)
})
test('keyboard variants are folded across scripts',()=>{
 for(const [a,b] of [['فیزیک','فيزيك'],['е́хать','ехать'],['Ёлка','елка'],['МАТЕМАТИКА','математика'],['médEcine','medecine']])assert.equal(normalizeSearch(a),normalizeSearch(b))
})
test('six additional grammar lessons each have five practice items',()=>{
 assert.equal(extra.length,6)
 for(const x of extra){
  assert.equal(x.length,10)
  for(const item of x.slice(5)){
   const [q,a,b]=item.split('|')
   assert.ok(q.includes('___')&&a&&b&&a!==b)
  }
 }
})
