import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const read = file => readFileSync(new URL(file,import.meta.url))
const data = gunzipSync(read('alex.bin'))
const offset = 4+data.readUInt32LE()
const meshes = JSON.parse(data.subarray(4,offset))
test('wardrobe, hair, anatomy and expressions ship together',()=>{
  const names = new Set(meshes.map(m=>m.name))
  for(const name of ['skin','eyes','brows','lashes','teeth','hat','shoe0','shoe1','outfit0','outfit1','outfit2','outfit3','hair0','hair1','hair2','hair3','hair4']) assert.ok(names.has(name),name)
  for(const key of ['smile','sad','blink','open','squint','wide']) assert.ok(meshes.find(m=>m.name==='skin').m[key][1]>0,key)
  assert.equal(read('looks.webp').toString('ascii',8,12),'WEBP')
})
test('indices, sparse expression offsets, UVs and picking tags agree',()=>{
  for(const m of meshes){
    const count=m.xyz[1]/6
    assert.equal(m.tag[1],count)
    assert.equal(m.uv[1],4*count)
    assert.equal(m.ix[1]%6,0)
    for(const [p,n] of [m.xyz,m.tag,m.uv,m.ix,m.tex,...Object.values(m.m)]) assert.ok(p>=0 && offset+p+n<=data.length)
    assert.equal(data.toString('ascii',offset+m.tex[0]+8,offset+m.tex[0]+12),'WEBP')
    for(let i=0;i<m.ix[1];i+=2) assert.ok(data.readUInt16LE(offset+m.ix[0]+i)<count,m.name)
    for(const [p,n] of Object.values(m.m)){
      assert.equal(n%8,0)
      for(let i=0;i<n;i+=8)assert.ok(data.readInt16LE(offset+p+i)>=0 && data.readInt16LE(offset+p+i)<count,m.name)
    }
  }
})
test('sleeve weights are independent of pelvis and trousers',()=>{
 for(const m of meshes.filter(m=>m.name==='skin'||m.name.startsWith('outfit'))){
  assert.equal(m.arm[1],m.tag[1])
  let moved=0
  for(let i=0;i<m.tag[1];i++){
   const x=data.readInt16LE(offset+m.xyz[0]+i*6)/3000
   const y=data.readInt16LE(offset+m.xyz[0]+i*6+2)/3000
   const weight=data[offset+m.arm[0]+i]
   if(y<2.1&&Math.abs(x)<1.9)assert.equal(weight,0,m.name)
   if(weight===255)moved++
  }
  assert.ok(moved>0,m.name)
 }
})
