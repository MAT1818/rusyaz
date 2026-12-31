import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {roles,readings90,counted90,lens90} from './lens90.js'
const [dict]=JSON.parse(gunzipSync(Buffer.from([0,1].map(n=>readFileSync(new URL('./morph90-'+n+'.dat',import.meta.url),'utf8')).join(''),'base64')))
test('prepositions disambiguate cases and number',()=>{
 assert.equal(readings90(dict.школы,['из'])[0][2],'gent')
 assert.equal(readings90(dict.школы,['эти'])[0][4],'plur')
 assert.deepEqual(readings90(dict.заказали,[])[0].slice(0,5),['заказать','VERB','-','past','plur'])
 assert.equal(readings90(dict.книгами,[])[0][0],'книга')
})
test('learnt lemmas deduplicate, exclude missed, active and multi-word items',()=>{
 assert.equal(counted90({дом:1,книга:1,нет:-1,'я дома':1},{retired:{дом:2},w:{книга:{ru:'книга'}}},x=>x),1)
})
test('every model satisfies its ordered cues and each advanced topic has follow-ups',()=>{
 assert.equal(roles.length,21)
 const normalize=x=>x.toLowerCase().replace(/ё/g,'е')
 for(const [n,row] of roles.entries()){
  const parts=row.split('|').slice(1)
  assert.ok(parts.length%3===0&&(n<3||parts.length>=6))
  for(let i=1;i<parts.length;i+=3){
   const words=normalize(parts[i]).match(/[а-я]+/g)
   for(const cue of normalize(parts[i+1]).split(' ')){
    const k=words.findIndex(w=>cue.split('/').includes(w))
    assert.ok(k>=0,parts[i]+' '+cue);words.splice(0,k+1)
   }
  }
 }
})
test('probe, evidence and mixed practice are wired',()=>{
 const html=lens90(readFileSync('lessons.txt','utf8'))
 for(const s of ['window.mix90(v)','window.evidence90(q,g,s)','()=>window.probe90()'])assert.ok(html.includes(s),s)
})
