import test from 'node:test'
import assert from 'node:assert/strict'
import {rows} from './verb-data.js'
import {explain87} from './coach87.js'

const fa=x=>x
function motion(i,answer,wrong,line){
 return explain87({les:'1A-S2-verb'+i},answer,wrong,line,rows,fa,'motion')
}
test('Both directions and aspects resolve for 314 real verb pairs and nine forms per side',()=>{
 for(const [i,row] of rows.entries())for(const k of [0,1]){
  const other=row[6-k]
  for(const [j,form] of row[5+k].entries()){
   const info=motion(i,form,other[j],row[7][k])
   assert.equal(info.example,row[7][1-k],row[0]+' '+form)
   assert.ok(info.notes.some(x=>x.includes('→ '+form)),form)
  }
 }
})
test('Motion uses actual subject and habitual clue, with contrasting trip',()=>{
 const info=motion(300,'ходит','идёт','Маша часто ходит пешком.')
 assert.equal(info.cue,'часто')
 assert.match(info.notes.join(' '),/Маша · سوم‌شخص مفرد · حال/)
 assert.match(info.example,/идёт/)
 const past=motion(300,'шла','шёл','В тот момент она шла прямо ко мне пешком.')
 assert.match(past.notes.join(' '),/она · مفرد مؤنث · گذشته/)
 assert.match(motion(304,'плавает','плывёт','Лена отлично плавает.').notes[0],/توانایی/)
})
test('Contrast agreement, governing case and the first misplaced token',()=>{
 const ask=(q,a,u,line,f)=>explain87(q,a,u,line,rows,fa,f)
 assert.match(ask({},'мой','моя','Это мой дом.','agreement').notes.join(' '),/مذکر مفرد/)
 assert.equal(ask({},'школе','школу','Я в школе.','position').cue,'в')
 assert.match(ask({mode:'build',target:['Я','читаю','книгу']},'Я читаю книгу','Я книгу читаю','','').notes[0],/2/)
})
