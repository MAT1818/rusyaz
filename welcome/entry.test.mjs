import {test} from 'node:test'
import assert from 'node:assert/strict'
import {guide} from './tour.js'
import {emailCode} from './email.js'
import {copy} from './lang.js'
import {readFileSync} from 'node:fs'
test('nine complete guides without the trailer',()=>{
 assert.equal(Object.keys(copy).length,9)
 for(const lang in copy){
  const g=guide(lang)
  assert.equal(g.pages.length,10)
  assert.equal(g.controls.length,8)
  for(const p of g.pages)assert.ok(p.length===3&&p.every(Boolean))
  if(lang!=='en')assert.ok(g.pages.every((p,i)=>p[2]!==guide('en').pages[i][2]))
 }
 assert.doesNotMatch(readFileSync(new URL('tour.js',import.meta.url),'utf8'),/\.mp4|<video/)
})
test('raw code, pasted link, in-app link and wrong action',()=>{
 const link='https://rusyaz.firebaseapp.com/__/auth/action?mode=resetPassword&oobCode=abc-def_123&lang=en'
 for(const value of ['abc-def_123',link,'https://mat1818.github.io/rusyaz/#verify='+link,'https://mat1818.github.io/rusyaz/#verify='+encodeURIComponent(link)])assert.equal(emailCode(value),'abc-def_123')
 assert.equal(emailCode(link.replace('resetPassword','verifyEmail')),'')
 assert.equal(emailCode('https://example.com/'),'')
})
