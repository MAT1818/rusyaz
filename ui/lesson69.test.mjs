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

import {readFileSync} from 'node:fs'
test('graded map stories retain their IDs and have two questions and three translated blanks',()=>{
 const source=readFileSync(new URL('../lessons.txt',import.meta.url),'utf8')
 const books=JSON.parse(source.match(/^const STYD=(.+);$/m)[1])
 const {bookPrompts}=JSON.parse(material)
 assert.equal(books.length,bookPrompts.length)
 for(const book of books){
  const [targets,...quiz]=bookPrompts[book.id-1]
  assert.equal(quiz.length,6)
  assert.ok(quiz.every(Boolean))
  assert.equal(book.q.length,3)
  book.q.forEach((index,i)=>{
   const [line,en,fa]=book.s[index]
   assert.ok(en&&fa)
   assert.ok(line.toLowerCase().split(/[^а-яё]+/i).includes(targets.split(' ')[i]),line)
  })
 }
})
