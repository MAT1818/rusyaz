import test from 'node:test'
import assert from 'node:assert/strict'
import {mentorRules,finals} from './mentor.js'
import {missions,labs} from './labs80.js'
import {cases77,observe} from './grammar77.js'
const mentor=mentorRules()
test('All B2 workshops, final transfers and chapter missions have complete distinct choices',()=>{
 assert.equal(labs.length,24)
 assert.equal(missions.length,12)
 assert.equal(finals.length,labs.length)
 for(const [i,row] of [...labs,...missions].entries()){
  assert.equal(row.length,i<24?12:14)
  assert.ok(row.every(x=>x.trim()))
  assert.notEqual(row[6],row[7])
  assert.match(row[8],/___/)
  assert.ok(row[11].split(' ').length>=(i<24?5:2))
  if(i>=24)assert.notEqual(row[3],row[4])
 }
 for(const row of finals){
  assert.equal(row.length,4)
  assert.ok(row.every(Boolean))
  assert.notEqual(row[1],row[2])
 }
})
test('constrained movement of a temporal phrase preserves every word',()=>{
 const norm=s=>s.toLowerCase().replaceAll('.','')
 const words='В восемь мы поехали на вокзал'.split(' ')
 for(const s of ['Мы в восемь поехали на вокзал','Мы поехали на вокзал в восемь'])assert.ok(mentor.order(words,s.split(' '),norm))
 for(const s of ['Мы поехали в вокзал на восемь','Мы поехали на вокзал','Мы поехали на вокзале в восемь'])assert.ok(!mentor.order(words,s.split(' '),norm))
})
test('all diagrams render; tense differs from agreement and motion from aspect',()=>{
 for(const id of Object.keys(cases77))assert.equal(mentor.diagram(id).length,3)
 const q={mode:'typed',past80:true,les:'1A-S1-verb0',show:'читала'}
 assert.equal(mentor.diagnose(q,'читает'),'tense')
 assert.equal(mentor.diagnose(q,'читал'),'agreement')
 assert.equal(mentor.family('1B-S7-verb300'),'motion')
 assert.equal(mentor.family('1A-S1-verb0'),'aspect')
 assert.notEqual(mentor.family('1A-S2-21'),mentor.family('1A-S2-31'))
})
test('consecutive sessions in one day do not establish multi-day mastery',()=>{
 let r
 for(let j=0;j<80;j++)r=observe(r,true,100+j,j,0)
 assert.equal(r.days,1)
 r=observe(r,false,200,80,0)
 assert.equal(r.days,0)
})
