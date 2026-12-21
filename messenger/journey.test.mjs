import test from 'node:test'
import assert from 'node:assert/strict'
import {merge} from '../merge.mjs'
import {check} from './check.js'
import {reply} from './dialog.js'
import {course} from '../ui/course.js'
test('a late offline device never reopens a completed tour',()=>{
 const done='{"stage":13,"lang":"fa"}'
 for(const [a,b] of [[done,'{"stage":4}'],['{"stage":7}',done]])assert.equal(merge('welcomeV1','{"stage":3}',a,b),done)
})
test('new Russian hints handle verbs, age, greeting and pronouns',()=>{
 for(const [input,output] of [['Добрый утро!','Доброе утро!'],['Я ждёшь.','Я жду.'],['У я есть книга.','У меня есть книга.'],['Мне двадцать два лет.','Мне двадцать два года.'],['Они зовут маму.','Они зовут маму.'],['Я занимаюсь спорт.','Я занимаюсь спортом.']])assert.equal(check(input).text,output)
 assert.match(reply(1,'Я изучаю русский','')[0],/труднее/)
})
test('one recommended task at a time',()=>{
 const g={placed:false,ruleDue:2,lbDue:5}
 const w={}
 Function('window','document','HMG','lang','('+course.toString()+')()')(w,{addEventListener(){}},()=>g,'fa')
 for(const [index,patch] of [{},{placed:true},{ruleDue:0},{lbDue:0}].entries()){
   Object.assign(g,patch)
   assert.equal(w.journey.plan().at,index)
 }
})
