import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {lookup84,fold84} from './lex84.js'
import {forms} from './forms.js'
const read=n=>JSON.parse(readFileSync(new URL('./lex84-'+n+'.json',import.meta.url)))
const patterns=[7,8,9,10].flatMap(read)
const rows=[1,2,3,4,5,6].flatMap(read).map(([ru,pos,...values])=>({ru,pos,pat:values.pop(),all84:[ru,...values]}))
const roots=new Set(rows.map(r=>fold84(r.ru)))
test('over ten thousand unique uninflected headwords, nine glosses each',()=>{
 assert.ok(roots.size>=10000)
 assert.equal(roots.size,rows.length)
 for(const {ru,pos,pat,all84} of rows){
  assert.match(ru,/^[а-яё]+$/)
  assert.ok(['verb','noun','adv','adj'].includes(pos))
  assert.equal(forms[fold84(ru)],undefined)
  assert.equal(all84.length,10)
  assert.ok(all84.every(v=>v.trim().length))
  assert.ok(patterns[pat])
 }
})
test('translations in every locale and inflections reach the same headword',()=>{
 const idx=new Map()
 for(const {ru,pat} of rows){
  const k=fold84(ru),[n,list]=patterns[pat]
  if(list)for(const e of list.split(' '))idx.set(k.slice(0,k.length-n)+(e==='-'?'':e),k)
 }
 const find=q=>lookup84(rows,q,fold84,k=>idx.get(k)||forms[k]||k)[0].ru
 for(const q of ['учебники','уче́бник','كتاب درسي','کتاب‌درسی','textbook','manuel scolaire','كتاب مدرسي','sach giao khoa','教科书','livro didático','libro de texto','ders kitabı'])assert.equal(find(q),'учебник',q)
 assert.equal(find('точна'),'точный')
 assert.equal(find('точно'),'точно')
 assert.equal(find('заказала'),'заказать')
 assert.equal(find('سفارش دادن'),'заказать')
})
