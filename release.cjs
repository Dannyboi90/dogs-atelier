const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
try{
const page=await browser.newPage(),errors=[];
page.on('pageerror',e=>{console.log('ERROR',e.message);errors.push(e.message)});
page.on('response',r=>{if(r.status()>=400)console.log('missing',r.url())});
const origin=process.env.LIVE?'https://studio.catnamed.dog':'http://127.0.0.1:8791';
async function open(path){
 const resp=await page.goto(origin+path,{waitUntil:'domcontentloaded'});assert.equal(resp.status(),200);assert.equal(page.url(),origin+path);
 await page.waitForFunction(()=>typeof assets!=='undefined'&&assets.catalog!=null,null,{timeout:15000});
}
for(const locale of ['','ar/','pt/','es/','ru/','hi/','fr/','cs/','it/','ur/']){
 for(const route of ['','dress-your-pet/']){
 await open('/'+locale+route);
 for(const k of ['cape','kohl','tiara','pearls']){
  assert.equal(await page.locator('#choice-'+k+' option').count(),35);
  await page.selectOption('#choice-'+k,'34');
 }
 assert(!/40 pieces(?![0-9])/.test((await page.locator('#rack').innerText()).replaceAll('140','')));
 console.log('CHECK',page.url(),'140');
 }
}
await open('/');
await page.selectOption('#choice-cape','34');
await page.locator('.cnd-language-picker:visible summary').first().click();
await page.locator('a[hreflang="es-ES"]:visible').first().click();
await page.waitForURL('**/es/');
await page.waitForFunction(()=>document.getElementById('choice-cape')?.value==='34');
console.log('CHECK restored 35th garment in Spanish');
await open('/');
async function sheet(key,kind,angle,model,start,count,cols){
 const data=await page.evaluate(({kind,angle,model,start,count,cols})=>{
  showMode(model==='dog'?'dog':'guest');if(model!=='dog')choose(model);
  const f=current();f.angle=angle;
  for(const k of types){f.on[k]=k===kind;fitOne(f,k)}
  const c=blank(cols*128,Math.ceil(count/cols)*182),q=c.getContext('2d');
  for(let j=0;j<count;j++){
   f.selected[kind]=start+j;fitOne(f,kind);refresh();
   q.drawImage(art,182,104,836,1192,j%cols*128,Math.floor(j/cols)*182,128,182);
  }
  return c.toDataURL('image/jpeg',.79).split(',')[1]
 },{kind,angle,model,start,count,cols});
 for(let i=0;i<data.length;i+=3500)console.log('PROOF'+key+'_'+i+'='+data.slice(i,i+3500)+'!');
}
page.setDefaultTimeout(12000);
const fs=require('node:fs');
async function exportCheck(label){
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#download').click()]);
 const b=fs.readFileSync(await download.path());
 assert.equal(b.readUInt16BE(0),65535-39);
 const size=await page.evaluate(async data=>{const i=new Image();i.src='data:image/jpeg;base64,'+data;await i.decode();return [i.width,i.height]},b.toString('base64'));
 assert.deepEqual(size,[1200,1500]);console.log('CHECK JPEG',label,b.length);
}
async function inspect(key){
 const data=await page.evaluate(()=>{const c=blank(360,450);c.getContext('2d').drawImage(art,0,0,360,450);return c.toDataURL('image/jpeg',.87).split(',')[1]});
 for(let i=0;i<data.length;i+=3500)console.log('PROOF'+key+'_'+i+'='+data.slice(i,i+3500)+'!');
}
await exportCheck('Dog');
for(const route of ['/ar/','/ar/dress-your-pet/','/dress-your-pet/']){
 await open(route);
 assert.equal(await page.locator('html').getAttribute('dir'),route.startsWith('/ar/')?'rtl':'ltr');
 for(const k of ['cape','kohl','tiara','pearls'])assert.equal(await page.locator('#choice-'+k+' option').count(),35);
 console.log('CHECK route',route);
}
await page.setViewportSize({width:390,height:844});
for(const [i,file] of ['majlis/atelier-catalog/spaniel-front.webp','majlis/spaniel.webp','majlis/dog.webp'].entries()){
 await page.locator('#petfile').setInputFiles(file);
 await page.waitForFunction(()=>guestKind==='upload'&&document.querySelector('#petfile').value==='');
 console.log('CHECK estimate',file,await page.evaluate(()=>JSON.stringify(fitGuest.landmarks)));
 
 assert(await page.evaluate(()=>!!fitGuest.landmarks));assert.equal(await page.evaluate(()=>fitGuest.angle),i===1?'left':'front');
}
const before=await page.evaluate(()=>JSON.stringify(fitDog));
await page.locator('#measure').click();
await page.locator('#art').scrollIntoViewIfNeeded();
for(const [x,y] of [[40,32],[60,32],[50,45],[6,62],[94,62]]){
 const [px,py]=await page.evaluate(([x,y])=>{const b=art.getBoundingClientRect(),[l,t,w,h]=anchorTarget;return [b.left+(l+w*x/100)*b.width/W,b.top+(t+h*y/100)*b.height/H]},[x,y]);
 await page.mouse.click(px,py);
}
assert(await page.evaluate(()=>fitGuest.guided===true));
await page.selectOption('#choice-cape','23');
await page.selectOption('#choice-tiara','7');
assert(await page.evaluate(()=>fitGuest.guided&&fitGuest.selected.cape===23&&Math.abs(fitGuest.fit.kohl[0]-50)<1));
assert.equal(await page.evaluate(()=>JSON.stringify(fitDog)),before);
await exportCheck('Guest');
await page.locator('#both').click();await page.locator('#sampleSelf').click();
assert(await page.evaluate(()=>includeGuest));await exportCheck('Pair');
console.log('CHECK guided and independent outfits');
await page.setViewportSize({width:1280,height:1000});
const total=await page.evaluate(()=>{
 const probe=blank(120,150),q=probe.getContext('2d',{willReadFrequently:true});
 const sample=()=>{q.drawImage(art,0,0,120,150);return q.getImageData(0,0,120,150).data};
 let checked=0;
 for(const subject of ['upload','dog','spaniel','cat']){
  showMode(subject==='dog'?'dog':'guest');if(subject==='cat'||subject==='spaniel')choose(subject);
  const f=current();
  for(const angle of ['front','left','right']){
   f.angle=angle;
   for(const k of types)f.on[k]=false;
   refresh();const reference=sample();
   for(const k of types)for(let i=0;i<35;i++){
    f.on[k]=true;
    f.selected[k]=i;fitOne(f,k);
    const pic=piece(k,f),[x,y,w,r]=f.fit[k];
    if(!pic.width||!pic.height||![x,y,w,r].every(Number.isFinite)||x<0||x>100||y<0||y>100||w<4||w>120)throw Error([subject,k,i,angle,x,y,w,r]);
    refresh();const pixels=sample();
    if(!pixels.some((v,j)=>Math.abs(v-reference[j])>=2))throw Error('Invisible '+[subject,angle,k,i]);
    f.on[k]=false;checked++;
   }
  }
 }
 return checked;
});
assert.equal(total,1680);console.log('CHECK placements',total);
await open('/ar/dress-your-pet/');
await page.locator('#petfile').setInputFiles('majlis/atelier-catalog/spaniel-front.webp');
await page.waitForFunction(()=>guestKind==='upload');
await page.locator('#autoCut').click();
await page.locator('#undoCut').click();
await page.locator('#measure').click();
await page.keyboard.press('Escape');
assert(await page.evaluate(()=>marks===null&&!crop));
await page.locator('#both').click();await page.locator('#sampleSelf').click();
await exportCheck('Arabic pair');
await page.evaluate(()=>{const photo=blank(120,160);if(estimatePet(photo))throw Error('Empty photo estimate')});
console.log('CHECK Arabic upload, cutout, undo, cancel, fallback');
await open('/');











assert.deepEqual(errors,[]);console.log('DONE',errors);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
