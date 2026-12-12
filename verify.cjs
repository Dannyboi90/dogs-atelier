const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
try{
const page=await browser.newPage(),errors=[];
page.on('pageerror',e=>{console.log('ERROR',e.message);errors.push(e.message)});
page.setDefaultTimeout(15000);
function emit(key,data){for(let i=0;i<data.length;i+=3500)console.log('PROOF'+key+'_'+i+'='+data.slice(i,i+3500)+'!')}
async function open(path){
 await page.goto('http://127.0.0.1:8791'+path,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>typeof assets!=='undefined'&&assets.catalog!=null);
 await page.waitForSelector('#paw-stage canvas',{state:'attached'});
}
for(const lang of ['','ar/','es/','it/','ru/','fr/','hi/','cs/','pt/','ur/']){
 for(const guest of [false,true]){
 await page.setViewportSize(guest?{width:390,height:844}:{width:1366,height:900});
 await open('/'+lang+(guest?'dress-your-pet/':''));
 const flags=await page.evaluate(()=>{
  const results=[];
  const sprites=[...document.querySelectorAll('#paw-stage canvas')];
  if(sprites.length<3||sprites.some(c=>getComputedStyle(c).backgroundColor!=='rgba(0, 0, 0, 0)'))throw Error('sprite background');
  if(getComputedStyle(art).backgroundColor==='rgba(0, 0, 0, 0)')throw Error('lost art background');
  for(const [k,i] of [['cape',27],['pearls',11],['tiara',0],['kohl',15]]){
    const node=$('choice-'+k);node.value=i;node.dispatchEvent(new Event('change'));
    if($('pick').value!==k)throw Error('did not follow '+k);
  }
  for(const o of $('pick').options){
   if(o.text!==$('choice-'+o.value).selectedOptions[0].text)throw Error('label '+o.text);results.push(o.text)
  }
  $('adjust').open=true;
  if(document.documentElement.scrollWidth>innerWidth+1)throw Error('overflow '+document.documentElement.scrollWidth);
  return results;
 });
 console.log('CHECK',lang,guest,flags.join(' / '));
 if(!lang&&!guest){
  for(const value of [32,94,120]){
   await page.locator('#w').fill(String(value));
   emit('H'+value,await page.evaluate(()=>{const c=blank(440,440);c.getContext('2d').drawImage(art,205,165,790,790,0,0,440,440);return c.toDataURL('image/jpeg',.92).split(',')[1]}))
  }
  await page.click('#reset');
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForTimeout(1600);
  console.log('CHECK rects',await page.evaluate(()=>JSON.stringify([...document.querySelectorAll('#paw-stage canvas')].map(c=>[c.getBoundingClientRect().x,c.getBoundingClientRect().y]))));
  emit('P',(await page.screenshot({type:'jpeg',quality:90,clip:{x:0,y:665,width:1366,height:235}})).toString('base64'));
 }
 }}
await open('/');
await page.setViewportSize({width:540,height:800});
for(let i=0;i<20;i++){
 const opened=!!(i%2);
 await page.evaluate(opened=>{document.querySelector('details.sound').open=opened;scrollTo(0,document.documentElement.scrollHeight)},opened);
 await page.waitForTimeout(240);
 assert.equal(await page.locator('#songLyrics').isVisible(),opened);
 const collisions = await page.evaluate(() => {
            const pageControls = [...document.querySelectorAll("button,input,select,summary,a")].filter((element) => {
              if (document.querySelector("#paw-stage").contains(element) || element.getClientRects().length === 0) return false;
              const rect = element.getBoundingClientRect();
              return rect.bottom > 0 && rect.top < innerHeight;
            });
            const pawControls = [...document.querySelectorAll("#paw-stage button,#paw-stage canvas")].filter((element) => {
              const style = getComputedStyle(element);
              return style.display !== "none" && style.visibility !== "hidden" && element.getClientRects().length > 0;
            });
            return pageControls.flatMap((pageControl) => {
              const a = pageControl.getBoundingClientRect();
              return pawControls.flatMap((pawControl) => {
                const b = pawControl.getBoundingClientRect();
                return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
                  ? [{ page: pageControl.id || pageControl.textContent?.trim().slice(0, 20), paw: pawControl.id || pawControl.className }]
                  : [];
              });
            });
          });
          
 assert.deepEqual(collisions,[],'soundtrack '+opened+' round '+i);
 await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(130);
}
console.log('PASS soundtrack toggles');
const checks=await page.evaluate(()=>{
 let count=0;const save=g.translate,seen=[];
 g.translate=function(x,y){seen.push([x,y]);save.call(this,x,y)};
 for(const modeKey of ['dog','guest']){
 showMode(modeKey);for(const angle of ['front','left','right']){
  const f=current();f.angle=angle;
  for(let i=0;i<35;i++){
   fittingChoice('kohl',i);let first,previous=0;const draw=g.drawImage;g.drawImage=function(im,x,y,w,h){if(w<=previous)throw Error("brush stalled");draw.call(this,im,x,y,w,h);seen.width=w};
   for(const size of [4,32,94,120]){
    f.fit.kohl[2]=size;seen.length=0;paintEyes([0,0,800,1200],f,true);
    previous=seen.width;const currentPoints=JSON.stringify(seen);
    if(!first)first=currentPoints;
    if(seen.length!==2||first!==currentPoints)throw Error('drift '+[i,size,angle]);
    count++;
   }g.drawImage=draw;
  }
 }}
 g.translate=save;return count;
});
console.log('PASS',checks,'anchor checks');assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})