import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {languages,direction,lookup} from './i18n.js'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const bundle=read('../grand-mall-explorer/dist/bundle.js')
const zones=[...bundle.matchAll(/updateZoneUI\((.*)/g)].flatMap(m=>[...m[1].matchAll(/"([0-9. ]*[A-Z][A-Za-z& /-]+)"/g)].map(v=>v[1]))
const text=bundle.slice(bundle.indexOf('var STORIES ='),bundle.indexOf('// src/systems/avatars.ts')).replace(/\\u([a-f0-9]{4})/gi,(_,s)=>String.fromCharCode(parseInt(s,16))).replace(/\\x([a-f0-9]{2})/gi,(_,s)=>String.fromCharCode(parseInt(s,16)))
const lines=new Set([...text.replaceAll(String.raw`\u{1F4A1}`,'💡').matchAll(/"([^"\n]+)"/g)].flatMap(m=>m[1].split('|')).filter(v=>/[آ-ی]/.test(v)))
for(const code of Object.keys(languages)){
 test('Mira and Moscow · '+code,()=>{
   const [app,city]=['app','city'].map(area=>JSON.parse(read(area+'-'+code+'.json')))
   const t=lookup(city,code)
   assert.equal(direction(code),['fa','ar'].includes(code)?'rtl':'ltr')
   assert.equal(t('Здравствуйте!'), 'Здравствуйте!')
   if(code!=='en')assert.deepEqual(zones.filter(x=>t(x)===x),[])
   if(code!=='fa')assert.deepEqual([...lines].filter(x=>!city[x.trim()]&&!city[x.replace(/^💡 /,'')]),[])
   if(!['en','fa'].includes(code)){
    for(const k of ['Register','Sign in','Create your Mira account','Your next step','Practice chat','Mood','Settings','Daily review','Moscow','Admin'])assert.ok(app[k],k)
    assert.ok(Object.keys(app).length>5000)
   }
 })
}
