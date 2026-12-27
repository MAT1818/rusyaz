import {test} from 'node:test'
import assert from 'node:assert/strict'
import {pulse} from './pulse.js'
import {readFileSync} from 'node:fs'
function setup(){
 let value=null
 const win={},store={getItem:()=>value,setItem:(k,v)=>{value=v}}
 Function('window','parent','document','setInterval','addEventListener','setTimeout','('+pulse+')()')(win,{lessonStore:store},{addEventListener(){}},()=>{},()=>{},()=>{})
 return win.P66
}
test('Moscow calendar Monday boundary and January rollover',()=>{
 const p=setup()
 assert.deepEqual(p.periods(0,'2026-01-01'),['w2025-12-29','m2026-01-01','y2026-01-01'])
 assert.deepEqual(p.periods(-1,'2026-01-01'),['w2025-12-22','m2025-12-01','y2025-01-01'])
})
test('repeat lesson, review and visits award once and chat has a daily limit',()=>{
 const p=setup()
 for(let n=0;n<100;n++){p.earn('lesson','1');p.earn('review','мир');p.visit('1001');p.earn('chat',n+1)}
 assert.deepEqual(p.scores().map(s=>s[1]),[121,121,121])
 assert.equal(Object.keys(p.get().places).length,1)
})
test('league history contains previously active closed periods only',()=>{
 const p=setup()
 p.save({days:{'2021-10-19':{},'2021-10-20':{}},checked:{'m2021-10-01':true}})
 assert.deepEqual(p.past().sort(),['w2021-10-18','y2021-01-01'])
})
test('all 12 lessons include a build-up and a correctable error',()=>{
 const code=readFileSync(new URL('./growth.js',import.meta.url),'utf8')
 const formulas=Function('tr',code.slice(code.indexOf(' function formula(i)'),code.indexOf(' function fold('))+';return formula')((a,b,c)=>c)
 for(let i=6;i<18;i++)assert.match(formulas(i),/Формула.*→.*✗.*✓/)
})
