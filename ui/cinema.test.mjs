import {test} from 'node:test'
import assert from 'node:assert/strict'
import {rows,labels,vocabulary,subtitles} from './cinema.js'
test('studio has 18 captioned lines in nine languages and every gap matches the scene',()=>{
 assert.equal(rows.length,18)
 assert.equal(rows.length,vocabulary.length)
 for(const [i,row] of rows.entries()){
  assert.equal(row.length,12)
  assert.equal(vocabulary[i].length,10)
  assert.ok(row.every(Boolean)&&vocabulary[i].every(Boolean))
  assert.ok(row[2].toLowerCase().includes(vocabulary[i][0]))
 }
 assert.ok(labels.every(x=>x.length===9&&x.every(Boolean)))
})
test('local SRT and WebVTT cues parse in timestamp order, dropping invalid intervals',()=>{
 assert.deepEqual(subtitles('WEBVTT\n\n00:03.200 --> 00:04.900 align:start\n<b>мир</b>\n\n1\r\n00:00:00,700 --> 00:00:02,000\r\nПривет,\r\nМира!\n\n00:12.000 --> 00:08.000\nx'),[{a:.7,b:2,line:'Привет, Мира!'},{a:3.2,b:4.9,line:'мир'}])
})
