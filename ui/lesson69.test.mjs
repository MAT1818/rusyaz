import test from 'node:test'
import assert from 'node:assert/strict'
import {material} from './primer.js'
const {pairs69,stories,readings}=JSON.parse(material)
test('every story teaches two different answers in the same translated sentence',()=>{
 const all=[...stories,...readings]
 assert.equal(all.length,pairs69.length)
 all.forEach((s,i)=>{
  const [v,fa,en]=pairs69[i]
  const words=v.split(' ')
  assert.equal(words.length,6)
  assert.ok(fa&&en)
  for(let k=0;k<3;k++)assert.notEqual(words[k],words[k+3])
  assert.ok(s[4].split(/[.!?]/).some(line=>[words[0],words[3]].every(w=>line.split(/[^а-яё]+/i).includes(w))),s[1])
 })
})
