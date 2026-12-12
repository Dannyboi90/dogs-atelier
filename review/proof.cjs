const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
try{
const page=await browser.newPage(),errors=[];
page.on('pageerror',e=>{console.log('ERROR',e.message);errors.push(e.message)});
page.on('response',r=>{if(r.status()>=400)console.log('missing',r.url())});
async function open(path){
 await page.goto('http://127.0.0.1:8791'+path,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>typeof assets!=='undefined'&&assets.catalog!=null,null,{timeout:15000});
}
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
await sheet('A','cape','front','dog',0,35,7);
await sheet('B','cape','left','spaniel',0,35,7);
await sheet('C','pearls','front','dog',0,35,7);
await sheet('D','tiara','left','spaniel',0,35,7);
await sheet('E','kohl','front','dog',0,35,7);
await sheet('F','cape','left','dog',0,35,7);
await sheet('G','cape','front','spaniel',0,35,7);
console.log('DONE',errors);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
