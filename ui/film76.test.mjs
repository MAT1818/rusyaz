import test from 'node:test'
import assert from 'node:assert/strict'
import {post,metroChecks,localize} from './film76.js'
import {cues} from './cinema.js'
import {contexts,vocabulary,wordIds} from './practice76.js'

test('film checkpoints never reveal a word before testing it and have four distinct choices',()=>{
 for(const film of [post,{duration:29,checks:metroChecks,cues}]){
  let last=0
  for(const [end,t,text,m] of film.cues){
   assert.equal(text.split(' ').length,t.length)
   assert.equal(m.split('|').filter(Boolean).length,9)
   for(const time of [...t,end]){assert.ok(time>last&&time<=film.duration);last=time}
  }
  assert.equal(film.checks.length,5)
  let prev=0
  for(const [at,n,type,word,others,rule] of film.checks){
   const [,t,line]=film.cues[n]
   assert.ok(at>prev&&line.includes(word))
   const ix=line.split(' ').findIndex(x=>x.includes(word))
   assert.ok(at<t[ix]);prev=at
   assert.equal(new Set([word,...others.split(' ')]).size,4)
   if(type==='G')assert.ok(rule)
  }
 }
 for(const lang of ['fa','en','ar','fr','es','pt','tr','vi','zh','ru']){
  assert.ok(Object.values(localize(lang,lang==='ru')).every(Boolean))
 }
})
test('practice covers all 140 grammar and 40 vocabulary lessons',()=>{
 assert.equal(Object.keys(contexts).length,140)
 assert.equal(new Set(wordIds).size,40)
 assert.equal(vocabulary.length,40)
 const all=[...Object.values(contexts),...vocabulary.flatMap(x=>x.split('|'))]
 assert.equal(new Set(all).size,220)
 for(const line of all){
  const [,a,b]=line.match(/\[([^/]+)\/([^\]]+)\]/)
  assert.notEqual(a,b)
 }
})
