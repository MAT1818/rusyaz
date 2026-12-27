import test from 'node:test'
import assert from 'node:assert/strict'
import {groups,script,samples,meanings,basics,readings} from './foundations.js'
import {forms} from './forms.js'
import {normalize} from './deck.js'

test('each Cyrillic letter has its own stroke guide, example, and gloss',()=>{
 const letters=[...'абвгдеёжзийклмнопрстуфхцчшщъыьэюя']
 assert.deepEqual([...groups.join('')].sort(),letters.slice().sort())
 for(const group of groups)assert.equal(group.length,3)
 letters.forEach((c,i)=>{
  assert.match(script[c],/^M/)
  assert.ok(samples[i].includes(c),c)
  assert.equal(meanings[i].split('|').length,2)
 })
})
test('preparatory and reading questions have distinct answers',()=>{
 assert.equal(basics.length,9)
 assert.equal(readings.length,6)
 for(const lesson of [...basics.map(x=>x.slice(6)),...readings.map(x=>x.slice(5))]){
  assert.ok(lesson.length>=3)
  for(const s of lesson){
   const [q,a,b]=s.split('|')
   assert.ok(q&&a&&b)
   assert.notEqual(a,b)
  }
 }
})
test('duplicate forms retain review history and respect retirement',()=>{
 const w={parks:{ru:'парки',last:2,forgot:1},park:{ru:'парк',last:7,know:2}}
 const deck=normalize({w},forms)
 assert.deepEqual(Object.keys(deck.w),['парк'])
 assert.equal(deck.w.парк.forgot,1)
 assert.equal(deck.w.парк.last,7)
 assert.deepEqual(Object.keys(normalize({w,retired:{парк:8}},forms).w),[])
})
