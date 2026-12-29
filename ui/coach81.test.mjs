import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {coach} from './coach81.js'
import {cases77} from './grammar77.js'
import {notes} from './notes81.js'
import {mentorRules} from './mentor.js'
import {stories} from './stories.js'
import {pairs69} from './words69.js'
import {sceneHelp,stressWords,thread,capstones} from './series81.js'
import {localized} from '../locales/mira72.js'
test('81 • Russian responses and boundaries',()=>{
 const c=coach()
 assert.ok(c.match('Сегодня я читаю книгу.','Я читаю книгу сегодня'))
 assert.ok(!c.match('Я читаю книгу.','Я книгу читаюx'))
 assert.ok(c.typo('работаю','раобтаю'))
 assert.ok(!c.typo('работаю','работал'))
 assert.equal(c.writing('Что открыли? Открыли парк.','').repeated,false)
 assert.ok(c.writing('Я живу в Москва','').issues.length)
 assert.equal(c.writing('Я живу в Москве','').issues.length,0)
})
test('81 • grammar coverage and distinct alternatives',()=>{
 assert.equal(Object.keys(cases77).length,214)
 for(const [key,items] of Object.entries(cases77)){
  if(!key.startsWith('verb'))assert.equal((notes[key]||mentorRules().diagram(key)).length,3,key)
  for(const item of items){
   const [m]=item.matchAll(/\[([^/\]]+)\/([^\]]+)\]/g)
   assert.ok(m,item)
   assert.notEqual(coach().norm(m[1]),coach().norm(m[2]),item)
  }
 }
})
test('81 • extra vocabulary occurs in each scene',()=>{
 assert.equal(stories.length,sceneHelp.length)
 sceneHelp.forEach((v,i)=>{
  const word=v.split('|')[0]
  assert.ok(stories[i][4].toLowerCase().split(/[^а-яё]+/).includes(word),word)
  assert.ok(!pairs69[i][0].split(' ').includes(word),word)
 })
})
test('81 • workshop integrity and unique stressed syllable',()=>{
 assert.deepEqual([thread.length,capstones.length,stressWords.length],[12,8,12])
 for(const row of capstones){
  assert.equal(row.length,14)
  assert.ok(row.every(Boolean))
  assert.notEqual(row[3],row[4])
  assert.notEqual(row[6],row[7])
 }
 for(const v of stressWords)assert.equal(v.match(/[ё́]/g)?.length,1)
})
test('81 • translated controls for the seven additional languages',()=>{
 for(const file of ['primer','grammar77','labs80']){
  const src=readFileSync(new URL('./'+file+'.js',import.meta.url),'utf8')
  for(const [,key] of src.matchAll(/\bt\('[^']+','([^']+)'/g)){
   for(const code of ['ar','es','fr','pt','tr','vi','zh'])assert.ok(localized(code,key),code+' '+key)
  }
 }
})
