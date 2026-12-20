import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {scene} from './scene.js'
import {integrate} from '../ui/integrate.js'

const load=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8')
const html=integrate(scene(load('lessons.txt')))
test('one companion and one dock per supported template',()=>{
  for(const name of ['function guide(){','data-orb="quiz"','data-orb="chat"','data-orb="review"','data-orb="test"','class="guide-slot"']){
    assert.equal(html.split(name).length-1,1,name)
  }
  assert.ok(!html.includes('<div class="fl-prz">${mx()}'))
})
test('real grading, chat and speech hooks remain attached',()=>{
  for(const name of ["chat(R.r,FX.msg)","chat(ty?'typo':'ok',ty?.e)","chat('fixed')","chat(v?'wait':'reply')","speak(M[0])","inline(b,ok)","E.react(STK","E.react(s.fb.rt"]){
    assert.ok(html.includes(name),name)
  }
})
test('offline installation includes both local assets',()=>{
  for(const ext of ['css','js'])assert.ok(load('sw.js').includes('scenery/mira.'+ext))
})
