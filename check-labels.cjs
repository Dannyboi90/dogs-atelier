const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const expected=require('./labels.json');
const origin=process.env.LIVE?'https://studio.catnamed.dog':'http://127.0.0.1:8791';
(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
try{
const errors=[];let total=0;
const page=await browser.newPage();
page.on('pageerror',e=>errors.push(e.message));
for(const [lang,chart] of Object.entries(expected)){
 for(const guest of [false,true]){
 const path='/'+(lang==='en'?'':lang+'/')+(guest?'dress-your-pet/':'');
 const url=origin+path;
 await page.setViewportSize(guest?{width:390,height:844}:{width:1280,height:960});
 const r=await page.goto(url,{waitUntil:'domcontentloaded'});assert.equal(r.status(),200);assert.equal(page.url(),url);
 await page.waitForFunction(()=>typeof assets!=='undefined'&&assets.catalog!=null);
 assert.equal(await page.locator('html').getAttribute('dir'),['ar','ur'].includes(lang)?'rtl':'ltr');
 for(const [k,labels] of Object.entries(chart)){
 const select=page.locator('#choice-'+k);
 const values=await select.locator('option').allTextContents();
 assert.equal(values.length,35);
 for(let i=0;i<35;i++)assert.equal(values[i],labels[i],url+' '+k+' '+i);
 await select.selectOption('34');assert.equal(await select.inputValue(),'34');total+=35;
 }
 console.log('CHECK',url,140)
 }
}
await page.goto(origin+'/',{waitUntil:'networkidle'});
await page.selectOption('#choice-cape','34');
await page.locator('.cnd-language-picker:visible summary').first().click();
await page.locator('a[hreflang="es-ES"]:visible').first().click();
await page.waitForURL('**/es/');
await page.waitForFunction(()=>document.getElementById('choice-cape')?.value==='34');
assert.equal(await page.locator('#choice-cape option:checked').textContent(),expected.es.cape[34]);
assert.equal(total,2800);assert.deepEqual(errors,[]);console.log('PASS',total,'menu labels and language switch');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})