import {test} from 'node:test'
import assert from 'node:assert/strict'
import {phase86,sky86} from './sky86.js'
import {readFileSync} from 'node:fs'
test('Moscow clock switches independently of the selected UI palette',()=>{
 assert.deepEqual([0,4,5,7,8,11,12,15,16,19,20,23].map(phase86),['night','night','dawn','dawn','morning','morning','noon','noon','evening','evening','night','night'])
})
test('session report and splash version mount exactly once in course template',()=>{
 const html=sky86(readFileSync('lessons.txt','utf8'))
 assert.equal(html.split('id="ver86"').length,2)
 assert.equal(html.split('window.summary86(SS)').length,2)
 assert.ok(html.includes('ui/sky86.css'))
})
