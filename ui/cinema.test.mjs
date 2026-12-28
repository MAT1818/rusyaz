import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cues,terms} from './cinema.js'
import {translations,questionsFA} from './translations.js'
test('metro captions and translations cover all timed words',()=>{
 let last=0
 for(const [end,t,line,m] of cues){
  assert.equal(t.length,line.split(' ').length)
  for(const time of [...t,end]){assert.ok(time>last&&time<=29);last=time}
  assert.equal(m.split('|').filter(Boolean).length,9)
 }
 for(const s of terms)assert.equal(s.split('|').filter(Boolean).length,10)
})
test('all map scene translations have Persian and English text',()=>{
 assert.equal(translations.length,56);assert.equal(questionsFA.length,50)
 for(const [fa,en] of translations){assert.match(fa,/[آ-ی]/);assert.match(en,/[a-z]/)}
})
