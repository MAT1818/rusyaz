import {test} from 'node:test'
import assert from 'node:assert/strict'
import {stories} from './stories.js'
import {scenes} from './crystal.js'
import {readFileSync,existsSync} from 'node:fs'
test('each puzzle owns a unique graded story with three questions',()=>{
 assert.equal(stories.length,50)
 assert.equal(new Set(stories.map(s=>s[1])).size,50)
 assert.equal(new Set(stories.map(s=>s[0])).size,12)
 stories.forEach(([chapter,title,fa,en,text,...questions],i)=>{
  assert.deepEqual([fa,en],scenes[i].slice(1,3))
  assert.equal(questions.length,3)
  assert.equal(questions.at(-1).split('|')[1],scenes[i][3])
  for(const item of questions){const [q,a,b]=item.split('|');assert.ok(q&&a&&b&&a!==b)}
 })
})
test('library artwork uses distinct slots and all sheets exist',()=>{
 const ids=JSON.parse(readFileSync(new URL('./shelf.js',import.meta.url),'utf8').match(/const atlas=(\[.*\])/)[1])
 assert.equal(new Set(ids).size,190)
 for(let i=0;i<8;i++)assert.ok(existsSync(new URL('./atlas'+i+'.webp',import.meta.url)))
})
