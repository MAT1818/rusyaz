import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {alias,russian} from './circle.js'
test('circle requires a nickname and a Cyrillic message',()=>{
 for(const word of ['Аня','Amin 2','نگار'])assert.ok(alias(word))
 for(const word of ['foo@example.com','<i>','я'])assert.ok(!alias(word))
 for(const text of ['Привет!','Куда пойдём в 12:00?','Я — врач.'])assert.ok(russian(text))
 for(const text of ['123','Hi, Катя','سلام','Я'.repeat(321)])assert.ok(!russian(text))
})
test('Mira has 54 different bilingual reactions',()=>{
 const js=readFileSync(new URL('../scenery/mira.js',import.meta.url),'utf8')
 const lines=js.split('const repertoire={')[1].split('const cursor=')[0].match(/'[^'\n]+\|[^'\n]+\|[^'\n]+'/gu)
 assert.equal(new Set(lines).size,54)
})
