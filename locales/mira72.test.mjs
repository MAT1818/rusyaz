import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {localized} from './mira72.js'

for(const song of ['snow70','winter71']) test(song+' translations and cue order',()=>{
 const lines=JSON.parse(readFileSync(new URL('../ui/'+song+'.json',import.meta.url)))
 const groups=lines.flatMap(line=>line.groups)
 const words=groups.flatMap(g=>g.w.toLowerCase().match(/[а-яё]+(?:-[а-яё]+)*/g))
 for(const code of ['ar','fr','es','pt','tr','vi','zh']){
  const keys=['Reset speed','Sunny',...lines.map(line=>line.en),...words.map(w=>'word:'+w)]
  assert.deepEqual([...new Set(keys.filter(key=>!localized(code,key)))],[],code)
 }
 for(const cue of ['at','minus']){
  const times=groups.map(g=>g[cue]).filter(Number.isFinite)
  assert.ok(times.length>0)
  assert.deepEqual(times,[...times].sort((a,b)=>a-b))
 }
})
