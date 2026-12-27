import test from 'node:test'
import assert from 'node:assert/strict'
import {nearB1} from './six.js'
import {russian} from './russian.js'
import {integrate} from './integrate.js'
import {readFileSync} from 'node:fs'
test('immersion follows placement or completed core A2 without resetting the learning language',()=>{
 const g={placed:true,cefr:'A2',all:Array.from({length:10},(_,i)=>({id:'2A-'+i,sub:i%2?'W':'T',status:i<7?'done':'open'}))}
 assert.equal(nearB1(g),false)
 g.all[7].status='done'
 assert.equal(nearB1(g),true)
 assert.equal(nearB1({...g,placed:false}),false)
 assert.equal(nearB1({placed:true,cefr:'B1'}),true)
 assert.equal(nearB1({placed:true,cefr:'A2',all:[]}),false)
 for(const label of ['زبان روسی','Russian','کتابخانه','Explore','امکانات','گفت‌وگو','Me'])assert.match(russian[label],/[А-Яа-я]/)
})
test('new shell retains existing navigation actions and chapter engine',()=>{
 const page=integrate(readFileSync(new URL('../lessons.txt',import.meta.url),'utf8'))
 for(const token of ["['mall','mall']",'M6.map(g,openSe,seList)','Shelf64.list(', 'data-mall="open"', 'miraFocus6','madiPathV1','madiLeitnerV1'])assert.ok(page.includes(token),token)
})
