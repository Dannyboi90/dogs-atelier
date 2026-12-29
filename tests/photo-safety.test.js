import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const safetySource=await readFile(new URL('../majlis/image-safety.js',import.meta.url),'utf8');
const fixtures=JSON.parse(await readFile(new URL('./photo-fixtures.json',import.meta.url),'utf8'));
const PhotoSafety=vm.runInNewContext(safetySource+'\nPhotoSafety');
const file=(k)=>new Blob([Buffer.from(fixtures[k],'base64')]);
const root=new URL('../',import.meta.url);
test('allows ordinary local JPEG, PNG and WebP',async()=>{
 for(const type of ['JPEG','PNG','WEBP'])assert.equal(await PhotoSafety.check(file(type)),true,type);
});
test('rejects non-image, truncated, and oversized inputs before decoding',async()=>{
 assert.equal(await PhotoSafety.check(new Blob(['not a photo'],{type:'image/jpeg'})),false);
 assert.equal(await PhotoSafety.check(file('PNG').slice(0,19)),false);
 assert.equal(await PhotoSafety.check({size:32*1024*1024+1,slice(){throw Error('should not read');}}),false);
});
test('rejects a photo that was cut short, and allows extra data after a whole one',async()=>{
 for(const type of ['JPEG','PNG','WEBP']){
  const data=Buffer.from(fixtures[type],'base64');
  assert.equal(await PhotoSafety.check(new Blob([data,'extra data some phones add'])),true,`${type} with extra data`);
  for(const missing of [3,Math.ceil(data.length/10)])
   assert.equal(await PhotoSafety.check(new Blob([data.subarray(0,data.length-missing)])),false,`${type} without its last ${missing} bytes`);
 }
});
test('rejects dimensions outside the photo import budget',async()=>{
 const data=Buffer.from(fixtures.PNG,'base64');
 data.writeUInt32BE(11900,16);data.writeUInt32BE(12000,20);
 assert.equal(await PhotoSafety.check(new Blob([data])),false);
});
test('every published wardrobe and photo booth loads the same local input check',async()=>{
 const locales=['','ar/','es/','fr/','it/','cs/','hi/','ur/','ru/','pt/'];
 for(const l of locales)for(const sub of ['','dress-your-pet/']){
  const html=await readFile(new URL(l+sub+'index.html',root),'utf8');
  assert.match(html,/connect-src 'none'/);assert.match(html,/form-action 'none'/);
  assert.match(html,/name="referrer" content="no-referrer"/);
  assert.match(html,/\/majlis\/image-safety\.js"><\/script><script src="[^"]+\/fit\.js"/);
  assert.equal([...html.matchAll(/accept="image\/jpeg,image\/png,image\/webp,\.jpg,\.jpeg,\.png,\.webp"/g)].length,2);
  assert.doesNotMatch(html,/\b(?:form|iframe)\s+[a-z-]+=/i);
 }
});
