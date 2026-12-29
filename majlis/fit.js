'use strict';
const $=s=>document.getElementById(s), art=$('art'),g=art.getContext('2d'),W=art.width,H=art.height;
const ar={tag:'بروفة خاصة · المجموعة الرابعة',mid:'مجلس',maj:'نصّ الليل',intro:'مخمل نيلي، وخيط ذهب، ولمعة ياقوت تكفي حقّ دخلة تليق بالنجمة.',dog:'كشّخ دوغ',guest:'كشّخ أليفك',both:'صورة مع دوغ',spaniel:'جرّب سبانييل',cat:'جرّب بسّة طويلة الشعر',upload:'جرّب صورة أليفك',framed:'الصورة العادية تبقى بإطارها. إذا عندك صورة PNG بخلفية شفّافة، يطلع الفرو طبيعي على الخلفية. صورك تبقى بجهازك.',pieces:'القطع الأربع',cape:'رداء المخمل النيلي',pearls:'طوق لولو وذهب',tiara:'تاج الياقوت الأزرق',kohl:'لمسة كحل خفيفة',angle:'زاوية الرداء',front:'من قدّام',left:'وجهه يسار',right:'وجهه يمين',adjust:'اضبط اللبس على المقاس',item:'القطعة',x:'يمين ويسار',y:'فوق وتحت',w:'الحجم',r:'الميلان',reset:'رجّع المقاس الأول',name:'اسمك',petName:'اسم أليفك',selfie:'صوّر أو اختر سيلفي',sampleSelf:'جرّب سيلفي تجريبي',download:'نزّل الصورة الموقّعة JPEG',notice:'هذي بروفة، مب إصدار. الأتيليه العام ما تغيّر.',studies:'دراسات الطلّة من Adobe Firefly',studyNote:'هذي تصوّرات للخامة والإضاءة والقصّة. البروفة تستخدم صورة دوغ الأصلية من قدّام وقطع من Magnific وAdobe. زاوية اليمين للصور التجريبية نسخة معكوسة.',studyDog:'من قدّام · ثنيات المخمل ولمعة الذهب على الطرف',studyGuest:'من الجنب · التطريز يمشي مع الكتف',footer:'دوغ وافقت على المخمل. الفاتورة للحين.'};
Object.assign(ar,{pieces:'خزانة الأزياء الموسّعة',angle:'زاوية الصورة',clothesCat:'الملابس',jewelCat:'الحليّ والمجوهرات',accessCat:'الإكسسوارات',makeupCat:'أدوات التجميل',showHide:'المربعات تشغّل أو تطفّي القطعة اللي اخترتها.',pin:'حدّد مكانها بالصورة',fitHint:'اختر قطعة، واضغط على مكانها بالصورة. وللضبط الأخير استخدم المؤشرات.',reset:'رجّع مكان القطعة'});
const cats={cape:['Clothes','الملابس'],pearls:['Jewelry','الحليّ والمجوهرات'],tiara:['Accessories','الإكسسوارات'],kohl:['Makeup','أدوات التجميل']};
const nodes=[...document.querySelectorAll('[data-i]')].map(e=>[e,e.textContent]);let arab=document.documentElement.lang.startsWith('ar');
const t=(e,a)=>arab?a:e;
const types=['cape','pearls','tiara','kohl'];
const presets={cat:{angle:'front',cape:[50,77,96,0],pearls:[50,53,46,0],tiara:[50,16.5,32,0],kohl:[50,32,32,0]},spaniel:{angle:'left',cape:[51,76,76,-3],pearls:[42,50,38,9],tiara:[43,16,31,4],kohl:[33.3,25.3,25,5]},upload:{angle:'front',cape:[50,72,77,0],pearls:[50,58,50,0],tiara:[50,24,34,0],kohl:[50,42,38,0]}};
presets.catSide={angle:'left',cape:[53,76,93,-3],pearls:[45,53,42,6],tiara:[45,16.5,29,3],kohl:[39.3,32,27,0]};
presets.spanielFront={angle:'front',cape:[50,79,81,0],pearls:[50,51,41,0],tiara:[50,16,32,0],kohl:[50,26.6,33,0]};
function make(p){return {angle:p.angle,selected:Object.fromEntries(types.map(k=>[k,0])),fit:Object.fromEntries(types.map(k=>[k,[...p[k]]])),on:Object.fromEntries(types.map(k=>[k,true]))}}
const fitDog=make(presets.cat);let fitGuest=make(presets.spaniel),guestKind='spaniel',mode='dog',pet=null,self=null,uploadMode=0,selfMode=0;
const assets={};let anchorTarget=null,pinMode=false;
function blank(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function load(path){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(Error(path));im.src=path.startsWith('/')||path.startsWith('blob:')?path:'/majlis/'+path})}
async function photo(f){if(!await PhotoSafety.check(f))throw Error('photo');return new Promise((ok,no)=>{const url=URL.createObjectURL(f);load(url).then(im=>{const s=Math.min(1,1600/Math.max(im.width,im.height));const c=blank(Math.max(1,Math.round(im.width*s)),Math.max(1,Math.round(im.height*s)));c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c)},no).finally(()=>URL.revokeObjectURL(url));})}
const dividers={front:[.499,.441],side:[.446,.46],jewel2:[.511,.505],acc2:[.626,.548],beauty2:[.497,.508]};
function isolate(sheet,col,row,cols=2,rows=2,name=''){const manual=dividers[name],edge=.012;
 const ax=manual?[0,manual[0],1]:Array.from({length:cols+1},(_,i)=>i/cols);
 const ay=manual?[0,manual[1],1]:Array.from({length:rows+1},(_,i)=>i/rows);
 const pad=manual?edge:0, x1p=Math.ceil((ax[col]+pad)*sheet.width),y1p=Math.ceil((ay[row]+pad)*sheet.height);
 const w=Math.floor((ax[col+1]-pad)*sheet.width)-x1p,h=Math.floor((name==="front"&&row===1 ? .95 : ay[row+1]-pad)*sheet.height)-y1p,c=blank(w,h),cg=c.getContext('2d');cg.drawImage(sheet,x1p,y1p,w,h,0,0,w,h);
 const im=cg.getImageData(0,0,w,h),b=im.data;let x0=w,y0=h,x1=-1,y1=-1;
 for(let i=0;i<w*h;i++){const j=i*4, red=b[j],gr=b[j+1],blue=b[j+2];if(manual&&gr>88&&gr-red>23&&gr-blue>25){const excess=gr-Math.max(red,blue);b[j+3]=Math.round(b[j+3]*Math.max(0,1-excess/34));b[j+1]=Math.min(gr,Math.max(red,blue)+6);}if((name==='front'||name==='side')&&col===1&&row===0&&b[j+3]){b[j+1]=Math.min(gr,red*.77);b[j+2]=Math.min(blue,red*.62);b[j+3]*=.94}if(b[j+3]>22){const x=i%w,y=Math.floor(i/w);x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1)}}
 if(x1<x0||y1<y0)throw Error('empty piece '+name+':'+col+':'+row);cg.putImageData(im,0,0);const item=blank(x1-x0+1,y1-y0+1);item.getContext('2d').drawImage(c,x0,y0,item.width,item.height,0,0,item.width,item.height);return item;
}
// Coordinates in percent of each trimmed sprite. Keep closures across the opening.
const frontCuts=[
'M30 -2H70L66 10Q66 16 57 22Q52 27 52 52L52 101H48V52Q48 27 43 22Q34 16 34 10Z',
'M32 -2H68L64 10Q60 27 53 42L52 101H48L47 42Q40 27 36 10Z',
'M30 -2H70L65 11L51 74L52 90H48L49 74L35 11Z',
'M30 -2H70Q67 9 57 16Q51 21 51 35H48Q48 22 43 17Q33 10 30 -2Z M48 43H51V59H48Z M48 66H52L56 91H44Z',
'M27 -2H73L68 10L50 39L32 10Z',
'M30 -2H70Q68 8 58 15Q54 20 54 26H46Q46 20 42 15Q32 8 30 -2Z',
'M25 -2H75Q76 32 50 34Q24 32 25 -2Z',
'M28 -2H72L68 28H32Z',
'M27 -2H73L69 15Q61 37 51 51L32 15Z',
'M26 -2H74Q74 30 50 30Q26 30 26 -2Z'
];
const profileCuts=[
'M6 -2H40Q24 10 16 19Q6 14 6 -2Z M-1 46Q10 36 13 44L10 81L-1 78Z',
'M6 -2H31L13 24Z M-1 45L6 42L4 82H-1Z M11 43Q32 46 27 88L9 82Z',
'M9 -2H36Q30 13 15 18Q9 14 9 -2Z M30 43Q42 47 40 79Q20 76 30 43Z',
'M6 -2H40L17 20Z M-1 56L12 50L13 77L-1 71Z',
'M1 -2H32L10 21Z',
'M1 -2H34L14 21Z',
'M19 -2H71Q54 20 36 22Q19 20 19 -2Z',
'M11 34L11 -3H75V9Q58 29 11 34Z',
'M20 16L34 -2H56L43 11Z',
'M26 -2H56Q46 12 33 11Z'
];
function tailor(source,i,side){
 const w=source.width,h=source.height,c=blank(w,h),ctx=c.getContext('2d');
 ctx.drawImage(source,0,0);
 ctx.save();ctx.scale(w/100,h/100);ctx.globalCompositeOperation='destination-out';
 ctx.shadowColor='#0009';ctx.shadowBlur=Math.max(1,w*.004);
 ctx.fill(new Path2D((side?profileCuts:frontCuts)[i]));
 ctx.restore();
 // Sink the rear edge under the ruff. Preserve the trim below it.
 const fade=ctx.createLinearGradient(0,0,0,h*(i===7?.09:.16));
 fade.addColorStop(0,'#0000');fade.addColorStop(.32,'#0004');fade.addColorStop(1,'#000');
 ctx.globalCompositeOperation='destination-in';ctx.fillStyle=fade;ctx.fillRect(0,0,w,h);
 if(side||i===7)return c;
 // Widen the shoulders, keeping hems within the original box.
 const out=blank(w,h),q=out.getContext('2d');
 for(let y=0;y<h;y++){
   const u=y/h,extra=w*(i>=6?.035:.095)*Math.pow(Math.max(0,1-u/.68),1.35);
   const gap=i<2?w*.025*Math.sin(Math.PI*u):0;
   for(const right of [0,1]){
     const mid=Math.floor(w/2),sw=right?w-mid:mid;
     q.drawImage(c,right*mid,y,sw,1,right?mid+gap:-extra,y,sw+extra-gap,1);
   }
 }
 return out;
}
function salonPieces(sheet){
 const out=[];
 // Bounds measured on the 800 x 800 Magnific proof, with narrow gutters.
 const xs=[0,162,321,479,638,800],ys=[0,157,314,480,616,800];
 for(let i=0;i<25;i++){
   const col=i%5,row=Math.floor(i/5),x=xs[col],y=ys[row];
   const c=blank(xs[col+1]-x,ys[row+1]-y),ctx=c.getContext('2d');
   ctx.drawImage(sheet,-x,-y,800,800);
   const pixels=ctx.getImageData(0,0,c.width,c.height),p=pixels.data;
   // Attenuate translucent matte noise around the polished edges.
   for(let j=3;j<p.length;j+=4)p[j]=Math.min(255,Math.max(0,(p[j]-105)*1.95));
   ctx.putImageData(pixels,0,0);
   out.push(isolate(c,0,0,1,1,'salon'));
 }
 return out;
}
// Source coordinates measured on 800px transparent sheets.
function seasonBounds(name,i){
 const r=Math.floor(i/5),col=i%5;
 const xs=name==='couture'?[
  [0,173,328,484,640,800],[0,166,322,480,641,800],
  [0,167,326,485,640,800],[0,166,328,484,640,800],
  [0,160,326,484,644,800]][r]:[0,160,320,480,640,800];
 const ys=name==='pendants'?[0,154,314,473,632,800]:[0,157,317,472,631,800];
 return [xs[col],ys[r],xs[col+1]-xs[col],ys[r+1]-ys[r]];
}
const collarSlots=[
 [82,32,33,8],[249,31,33,9],[405,33,34,9],[563,34,32,8],[725,34,31,8],
 [80,200,34,10],[235,200,34,10],[396,198,34,10],[560,199,33,9],[717,199,32,10],
 [72,351,33,9],[235,351,33,9],[398,347,27,8],[550,355,29,10],[717,348,28,8],
 [75,502,29,8],[230,502,29,8],[391,501,30,8],[552,502,30,8],[714,503,29,8],
 [75,665,32,9],[239,665,33,10],[395,665,33,9],[553,663,33,9],[713,666,31,9]
];
function seasonPieces(sheet,name){
 return Array.from({length:25},(_,i)=>{
  const [x,y,w,h]=seasonBounds(name,i),c=blank(w,h),q=c.getContext('2d');
  q.drawImage(sheet,-x,-y,800,800);
  const im=q.getImageData(0,0,w,h),d=im.data;
  for(let j=3;j<d.length;j+=4)d[j]=(d[j]-50)*1.38;
  q.putImageData(im,0,0);
  if(name==='profile25'){
   const [cx,cy,rx,ry]=collarSlots[i];
   q.globalCompositeOperation='destination-out';q.beginPath();
   q.ellipse(cx-x,cy-y,rx,ry,-.54,0,2*Math.PI);q.fill();
   // Hide the back rim as well as the lining so the neck can enter the opening.
   q.save();q.translate(cx-x,cy-y);q.rotate(-.54);
   q.fillRect(-rx,-58,rx*2,59);q.restore();
   if(i===13){q.beginPath();q.ellipse(109,60,12,21,-.12,0,2*Math.PI);q.fill()}
  }
  if(name!=='pendants'){
   q.globalCompositeOperation='destination-in';
   const fade=q.createLinearGradient(0,5,0,32);
   fade.addColorStop(0,'#0000');fade.addColorStop(1,'#000');
   q.fillStyle=fade;q.fillRect(0,0,w,h);
  }
  return isolate(c,0,0,1,1,name);
 });
}
// A single left-eye accent. The renderer mirrors it for the other eye.
function eyeAccent(i){
 const c=blank(256,120),q=c.getContext('2d'),[,,dark,light]=pigments[i%5],style=Math.floor(i/5);
 const wash=q.createLinearGradient(20,30,225,80);
 wash.addColorStop(0,light);wash.addColorStop(.43,dark);wash.addColorStop(1,light);
 q.lineCap='round';q.fillStyle=wash;q.strokeStyle=wash;
 const trace=(path,w)=>{q.lineWidth=w;q.stroke(new Path2D(path))};
 if(style===0)q.fill(new Path2D('M9 17 Q42 43 85 38 Q164 21 233 89 Q155 39 78 67 Q48 65 9 17Z'));
 if(style===1){
  // Feather a crescent above the lash line without painting across the iris.
  const arc=new Path2D('M20 95 Q105 0 236 88');
  q.strokeStyle=light;
  for(const [weight,opacity] of [[52,.055],[40,.09],[28,.15],[18,.23],[9,.32]]){
   q.lineWidth=weight;q.globalAlpha=opacity;q.stroke(arc);
  }
  q.globalAlpha=1;
 }
 if(style===2){
  for(let j=0;j<18;j++){
   const x=13+j*12,y=50-22*Math.sin(j*.19)+12*Math.cos(j*4),r=j%4===0?11:4;
   q.fillStyle=j%2?dark:light;q.beginPath();
   for(let k=0;k<8;k++){const t=k*Math.PI/4,v=k%2?r*.34:r;q.lineTo(x+v*Math.cos(t),y+v*Math.sin(t))}
   q.closePath();q.fill();
  }
 }
 if(style===3){trace('M16 32 Q67 78 106 52 Q176 33 230 84',10);q.strokeStyle=light;trace('M37 15 Q69 52 105 35 Q157 18 187 42',6)}
 if(style===4){
  for(let j=0;j<6;j++){q.fillStyle=j%2?dark:light;q.beginPath();q.ellipse(29+29*j,56-24*Math.sin(.55*j),8,19,-1.1+j*.33,0,7);q.fill()}
  trace('M14 75 Q106 38 222 70',5);
 }
 return c;
}

function frame(im,x,y,w,h,cover=false){const scale=Math[cover?'max':'min'](w/im.width,h/im.height),wi=im.width*scale,he=im.height*scale;return[x+(w-wi)/2,y+(h-he)/2,wi,he]}
function rounded(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);g.clip()}
function item(im,box,pose,mirror=false,heightScale=1){if(!im)return;const [x,y,w,h]=box,[px,py,s,r]=pose,wi=w*s/100,he=wi*im.height/im.width*heightScale;
 g.save();g.translate(x+w*px/100,y+h*py/100);g.rotate(r*Math.PI/180);if(mirror)g.scale(-1,1);g.shadowColor='#140e27a8';g.shadowBlur=8;g.shadowOffsetY=4;g.drawImage(im,-wi/2,-he/2,wi,he);g.restore();
}
// Scaling changes the brush footprint only. Eye spacing belongs to the portrait.
const splitEyes=new WeakMap();
function eyePair(source){
 if(!splitEyes.has(source)){
  const w=Math.floor(source.width/2),right=blank(w,source.height);
  right.getContext('2d').drawImage(source,w,0,w,source.height,0,0,w,source.height);
  splitEyes.set(source,[half(source),right]);
 }
 return splitEyes.get(source);
}
function paintEyes(box,fit,known){
 const [x,y,w,h]=box,[u,v,scale,tilt]=fit.fit.kohl;
 const kind=fit===fitDog?'cat':guestKind;
 const reference=presetFor(fit,kind).kohl;
 const singleEye=fit.angle!=='front'&&!known&&!fit.landmarks?.paired;
 const index=fit.selected.kohl,src=piece('kohl',fit);
 const pair=index<6?eyePair(src):[src,src];
 const radius=reference[2]*.32*w/100;
 // Keep the full slider responsive while limiting the largest brush to the eye area.
 const nominal=limit(reference[2],5,119);
 const factor=scale<=nominal ? .16+.84*scale/nominal : 1+.48*(scale-nominal)/(120-nominal);
 const width=radius*(singleEye?1.6:1.25)*factor;
 const a=tilt*Math.PI/180,axis=reference[3]*Math.PI/180;
 const halo=index>=15&&index<20;
 for(const sign of singleEye?[0]:[-1,1]){
  const right=sign===1||(sign===0&&fit.angle==='right');
  const image=pair[right?1:0],height=width*image.height/image.width*(halo?1:.85);
  g.save();
  g.translate(x+w*u/100+sign*radius*Math.cos(axis),y+h*v/100+sign*radius*Math.sin(axis));
  g.rotate(a);
  if(right&&index>=6)g.scale(-1,1);
  g.globalAlpha=index<10?.32:halo?.72:.62;
  g.drawImage(image,-width/2,-height/2-(halo?radius*.28:h*.01),width,height);
  g.restore();
 }
}
function piece(k,f){const [,,,i]=catalog[k][f.selected[k]], file=catalog[k][f.selected[k]][2];if(k==='cape'&&f.angle!=='front')return assets.catalog[file==='couture'?'profile25':file==='cloth'?'profile':'side'][i];return assets.catalog[file][i]}
function horizontalFlip(im){if(!im)return null;const c=blank(im.width,im.height),k=c.getContext('2d');k.translate(c.width,0);k.scale(-1,1);k.drawImage(im,0,0);return c}
function half(im){const c=blank(Math.floor(im.width/2),im.height);c.getContext('2d').drawImage(im,0,0,c.width,c.height,0,0,c.width,c.height);return c}
// Drop at the neckline in portrait percent, front and three-quarter views.
const frontDrop=[-1,-2,-2,0,-1,-1,-2,-2,-1,-2, -2,-2,-2,-2,-2, -2,-1,-1,-2,-1, 0,0,-1,-1,-1, -1,-1,-1,-1,-1, -1,-2,-1,-3,-1];
const sideDrop=[-2,-2,-2,-2,-2,-2,-1,-2,-1,-1, -2,-2,-2,-2,-2, -2,-1,-1,-2,-1, -1,-2,-1,-1,-1, -1,-1,-1,-1,-1, -1,-2,-1,-3,-1];
const sideShift=[12,10,8,11,9,10,4,3,4,5, 7,7,8,8,7, 6,6,5,6,5, 6,6,6,5,6, 6,6,6,6,6, 6,5,6,6,5];
const limit=(a,l,h)=>Math.max(l,Math.min(h,a));
function dress(f,kind,p,v,i){
 const im=piece('cape',f),profile=f.angle!=='front',dir=f.angle==='right'?-1:1;
 const model=kind==='upload'?pet:kind==='cat'?catImage(f.angle):f.angle==='front'?assets.spanielFront:assets.spaniel;
 const ratio=model?model.width/model.height:2/3;
 const top=limit(p.pearls[1]-(kind==="upload"?p.cape[2]*.09:8)+(profile?sideDrop:frontDrop)[i],8,89);
 const dx=profile?dir*sideShift[i]*p.cape[2]/100:0;
 const x=(kind==="upload"?p.cape[0]:p.pearls[0])+dx;
 v[3]=limit(v[3],-16,16);
 const tilt=Math.abs(Math.sin(v[3]*Math.PI/180));
 const available=99-top;
 let width=Math.min(v[2],i===7?57:97,available/(ratio*(im.height/im.width*.74+tilt)));
 width=Math.max(4,Math.min(width,97/(1+tilt*im.height/im.width)));
 const scale=limit((available/ratio-width*tilt)/(width*im.height/im.width),.66,1);
 const height=width*im.height/im.width*scale;
 const half=(width+height*tilt)/2;
 v[0]=limit(x,half,100-half);v[1]=top+ratio*(height+width*tilt)/2;v[2]=width;
 f.drape=scale;
}
// Feather the original muzzle and long ears back over the fabric.
function overlap(im,b,f,p,kind){
 const [x,y,w,h]=b,side=f.angle!=='front',flip=f.angle==='right';
 function fur(cx,cy,rx,ry){
  const c=blank(Math.ceil(w*rx/50),Math.ceil(h*ry/50)),q=c.getContext('2d');
  const ox=w*cx/100-c.width/2,oy=h*cy/100-c.height/2;
  q.drawImage(im,-ox,-oy,w,h);
  q.globalCompositeOperation='destination-in';q.scale(c.width/2,c.height/2);
  const m=q.createRadialGradient(1,1,.6,1,1,1);m.addColorStop(0,'#fff');m.addColorStop(1,'#fff0');
  q.fillStyle=m;q.fillRect(0,0,2,2);g.drawImage(c,x+ox,y+oy);
 }
 const scale=kind==='upload'?limit(p.kohl[2]/32,.3,1.6):p.pearls[2]/45;
 const ry=kind==='upload'?scale*15*im.width/im.height:10*scale;fur(p.kohl[0],p.pearls[1]-1.32*ry,23*scale,ry);
 if(kind==='spaniel'){
  if(side){fur(flip?36:64,43,18,20);fur(flip?78:22,45,8,14)}
  else{fur(24,44,14,19);fur(76,44,14,19)}
 }
}
function base(im,fit,x,y,w,h,cover=false,pinnable=false,known=true){
 if(!im)return;
 const b=frame(im,x,y,w,h,cover);g.drawImage(im,...b);if(pinnable)anchorTarget=b;if(!assets.catalog)return;
 const side=fit.angle!=='front',flip=fit.angle==='right',p=fit.fit;
 if(fit.on.cape){
   const [bx,by,bw,bh]=b;
   g.save();g.beginPath();g.rect(bx,by,bw,bh);g.clip();
   item(piece('cape',fit),b,p.cape,flip,fit.drape||1);
   const kind=fit===fitDog?'cat':guestKind;
   overlap(im,b,fit,presetFor(fit,kind),kind);
   g.restore();
 }
 if(fit.on.pearls)item(piece('pearls',fit),b,p.pearls,flip,fit.selected.pearls>=10?(side?.45:.58):(side?.65:1));
 if(fit.on.tiara)item(piece('tiara',fit),b,p.tiara,flip,side?.91:1);
 if(fit.on.kohl)paintEyes(b,fit,known);
}
function lettering(s,x,y,font,c,max,align='center'){g.save();g.textAlign=align;g.direction=/[\u0600-\u06ff]/.test(s)?'rtl':'ltr';g.font=font;g.fillStyle=c;g.fillText(s,x,y,max);g.restore()}
function paw(x,y){g.save();g.translate(x,y);g.rotate(-.18);g.fillStyle='#f5cf8d';for(const [x,y,rx,ry] of [[0,10,19,13],[-22,-13,6,8],[-8,-19,6,8],[8,-19,6,8],[22,-13,6,8]]){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}g.restore()}
function stamp(){lettering('Dog',1026,1395,'italic 82px cursive, Georgia, serif','#f5ce91',172);g.save();g.strokeStyle='#f5ce91';g.lineWidth=3;g.beginPath();g.moveTo(956,1401);g.bezierCurveTo(1004,1436,1113,1381,1093,1406);g.bezierCurveTo(1076,1427,1021,1423,1030,1411);g.stroke();g.restore();paw(1119,1361)}
function selfieSample(){const c=blank(700,900),k=c.getContext('2d');k.fillStyle='#453153';k.fillRect(0,0,700,900);k.fillStyle='#b5928055';for(let i=0;i<12;i++)k.fillRect(i*64,0,1,900);for(const [x,y,a,b] of [[350,295,105,137],[350,600,216,216]]){k.fillStyle='#252641';k.beginPath();k.ellipse(x,y,a,b,0,0,7);k.fill()}k.fillStyle='#ddc18e';k.textAlign='center';k.font='20px Georgia';k.fillText('SAMPLE / تجربة',350,590);return c}
function catImage(a,cut=false){return a==='left'?assets.dogSide||assets.dog:a==='right'?assets.dogRight||assets.dog:cut?assets.dogCut||assets.dog:assets.dog}
function subjects(cut=false){const a=fitGuest.angle;if(guestKind==='upload')return pet;if(guestKind==='cat')return catImage(a,cut);return a==='front'?assets.spanielFront||assets.spaniel:a==='right'?(cut?assets.spanielCutRight:assets.spanielRight)||assets.spaniel:(cut?assets.spanielCut:assets.spaniel)||assets.spaniel}
// Local, conservative contrast estimate for a single, upright face.
// Measurements are portrait percentages. Distances use the original aspect.
function measurePet(left,right,chin,a,b,ratio){
 const [l,r]=[left,right].sort((u,v)=>u[0]-v[0]);
 const eyeX=(l[0]+r[0])/2,eyeY=(l[1]+r[1])/2;
 const gap=Math.hypot(r[0]-l[0],(r[1]-l[1])/ratio);
 const width=Math.abs(a[0]-b[0]),center=(a[0]+b[0])/2;
 if(gap<4||gap>62||width<gap*1.1||chin[1]<=eyeY+2||Math.abs(r[1]-l[1])>gap*ratio*.55||Math.min(a[1],b[1])<eyeY)return null;
 const tilt=Math.atan2((r[1]-l[1])/ratio,r[0]-l[0])*180/Math.PI;
 const size=limit(width*.49,8,52),neck=limit(chin[1]+.105*width*ratio,eyeY+4,93);
 return {paired:true,angle:'front',cape:[center,neck,width,tilt*.25],
  pearls:[.55*chin[0]+.45*center,neck,size,tilt*.55],
  tiara:[eyeX,limit(eyeY-.76*gap*ratio,4,90),limit(gap*1.38,8,46),tilt],
  kohl:[eyeX,eyeY,gap/.64,tilt]};
}
function estimatePet(photo){
 const ratio=photo.width/photo.height;
 if(ratio<.32||ratio>2.6)return null;
 const w=192,h=Math.round(w/ratio),c=blank(w,h),q=c.getContext('2d');
 q.drawImage(photo,0,0,w,h);
 const d=q.getImageData(0,0,w,h).data,L=new Float32Array(w*h);
 for(let j=0;j<L.length;j++)L[j]=(d[j*4]*3+d[j*4+1]*6+d[j*4+2])/10;
 const points=[];
 for(let y=8;y<h*.69;y++)for(let x=9;x<w-9;x++){
  const n=y*w+x;if(d[4*n+3]<180||L[n]<78)continue;
  let dark=0,mean=0,outer=0;
  for(const delta of [-3,3,3*w,-3*w,2*w+2,2*w-2,-2*w+2,-2*w-2]){
   if(L[n+delta]<87)dark++;mean+=L[n+delta]/8;outer+=L[n+delta*3]/8;
  }
  if(dark>=6&&L[n]-mean>48)points.push({x,y,s:L[n]-mean+Math.min(50,outer-mean)});
 }
 points.sort((a,b)=>b.s-a.s);points.length=Math.min(points.length,90);
 let best=0,pair;
 for(const a of points)for(const b of points){
  const dx=b.x-a.x,dy=Math.abs(b.y-a.y),cx=(a.x+b.x)/2;
  if(dx<16||dx>76||dy>.26*dx||a.y+dx>h)continue;
  const score=a.s+b.s-5*dy-Math.abs(cx-96)*1.3-Math.abs(dx-40)-Math.abs(a.y/h-.33)*130;
  if(score>best){best=score;pair=[a,b]}
 }
 if(best<155)return null;
 const [a,b]=pair,dx=b.x-a.x,mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
 const pt=(x,y)=>[100*x/w,100*y/h];
 // Estimate the torso from transparency or a consistent border. Do not
 // interpret a busy background as a reliable silhouette.
 const y=Math.min(h-1,Math.round(my+dx*1.72));
 const avg=(x,row)=>Array.from(d.slice(4*(row*w+x),4*(row*w+x)+3));
 const ref=avg(0,0),delta=(x,row)=>avg(x,row).reduce((t,c,j)=>t+(c-ref[j])**2,0);
 const plain=delta(w-1,0)<1100&&delta(0,y)<1500&&delta(w-1,y)<1500;
 const transparent=d[3]<64&&d[(w-1)*4+3]<64;
 const visible=x=>d[(y*w+x)*4+3]>90&&(transparent||!plain||delta(x,y)>1600);
 let lo=0,hi=w-1;
 while(lo<hi&&!visible(lo))lo++;
 while(hi>lo&&!visible(hi))hi--;
 const contour=(plain||transparent)&&hi-lo>=dx*2&&hi-lo<=dx*5.8&&lo<a.x&&hi>b.x;
 if(!contour){lo=Math.max(0,mx-2*dx);hi=Math.min(w-1,mx+2*dx)}
 const middle=(lo+hi)/2,offset=(middle-mx)/dx;
 const side=contour&&Math.abs(offset)>.39;
 const chinY=my+dx*(side?1.49:1.22);
 if(chinY>=h*.9)return null;
 const result=measurePet(pt(a.x,a.y),pt(b.x,b.y),pt(mx,chinY),pt(lo,y),pt(hi,y),ratio);
 if(!result)return null;
 result.kohl[1]+=Math.min(1.4,dx*7/h);
 result.tiara[1]=limit(result.kohl[1]-.98*dx*100/h,5,85);
 if(side){
  result.angle=offset>0?'left':'right';
  result.tiara[0]+=(middle-mx)*64/w;
  result.tiara[1]+=2;
  result.pearls[3]=offset>0?8:-8;
  result.cape[0]=result.pearls[0];
 }
 return result;
}

function presetFor(f,kind){if(kind==="upload"&&f.landmarks)return structuredClone(f.landmarks);const a=f.angle,side=a!=='front';const b=kind==='upload'?presets.upload:kind==='cat'?(side?presets.catSide:presets.cat):side?presets.spaniel:presets.spanielFront;
 const out=structuredClone(b);if(a==='right'){for(const k of types){out[k][0]=100-out[k][0];out[k][3]=-out[k][3]}}return out}
function fitOne(f,k){const kind=f===fitDog?'cat':guestKind,p=presetFor(f,kind), ix=f.selected[k], v=[...p[k]], entry=catalog[k][ix];v[2]=Math.round(v[2]*catalogSizes[k][ix]);if(k==='cape'&&assets.catalog)dress(f,kind,p,v,ix);
 if(k==='tiara'&&entry[4]==='neck'){v[0]=p.pearls[0];v[1]=p.pearls[1]+6;v[2]=p.pearls[2]*.57;v[3]=p.pearls[3]*.60}
 if(k==='tiara'&&[3,4,7].includes(ix)){v[2]*=ix===7?.88:.57;v[1]-=2}if(k==='tiara'&&entry[4]==='clip'){
   const d=f.angle==='left'?-1:1;
   v[0]+=d*(f.angle==='front'?16:9);v[1]+=3;v[3]+=d*12;
 }
 if(k==='tiara'&&entry[4]==='pin'){
   const d=f.angle==='right'?-1:1;
   v[0]=p.pearls[0]+d*14;v[1]=p.pearls[1]+10;v[3]=p.pearls[3]*.5;
 }
 if(k==='tiara'&&[2,3,4,7,9].includes(ix)){v[0]+=f.angle==='left'?-3:f.angle==='right'?3:7;v[1]+=ix===9?-2:2;}
 if(k==='kohl'&&!f.landmarks&&kind==='upload'&&f.angle!=='front'){v[0]+=f.angle==='left'?-10:10}
 if(kind==='upload'&&f.landmarks&&k==='tiara'){
   const scale=p.cape[2]/90;
   const anchor=entry[4]==='pin'||entry[4]==='neck'?p.pearls:p.tiara;
   v[0]=anchor[0]+(v[0]-anchor[0])*scale;v[1]=anchor[1]+(v[1]-anchor[1])*scale;
 }
 v[0]=limit(v[0],0,100);v[1]=limit(v[1],0,100);v[2]=limit(v[2],4,120);
 f.fit[k]=v;
}
// Holds a preview's place until its picture is ready, so the controls below it don't move.
const EMPTY_PREVIEW='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function renderChoices(){const root=$('swatches'),f=current();for(const k of types){
 let block=root.querySelector('[data-row="'+k+'"]');if(!block){block=document.createElement('label');block.className='swatch';block.dataset.row=k;const title=document.createElement('span'),im=document.createElement('img'),select=document.createElement('select');im.alt='';im.width=140;im.height=42;select.id='choice-'+k;select.onchange=()=>{fittingChoice(k,+select.value)};block.append(title,im,select);root.append(block)}
 block.querySelector('span').textContent=cats[k][arab?1:0];
 const toggler=$(k).closest('label')?.querySelector('span'); if(toggler)toggler.textContent=t('Show ','أظهر ')+cats[k][arab?1:0];
 const sl=block.querySelector('select');const value=f.selected[k];sl.replaceChildren(...catalog[k].map((piece,i)=>new Option(piece[arab?1:0],String(i),i===value,i===value)));
 const option=Array.from($('pick').options).find(o=>o.value===k);
 if(option){option.removeAttribute('data-i');option.textContent=sl.selectedOptions[0].textContent}
 const im=block.querySelector('img');if(assets.catalog){const p=piece(k,f),w=Math.min(220,p.width),h=Math.max(1,Math.round(p.height*w/p.width)),c=blank(w,h);c.getContext('2d').drawImage(p,0,0,w,h);im.src=c.toDataURL('image/webp',.72)}else im.src=EMPTY_PREVIEW;
 }}
function fittingChoice(k,ix){$('pick').value=k;const f=current();f.selected[k]=ix;f.on[k]=true;fitOne(f,k);controls();refresh()}
function refresh(){
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#101527');bg.addColorStop(.53,'#27324a');bg.addColorStop(1,'#211933');g.fillStyle=bg;g.fillRect(0,0,W,H);
 g.save();rounded(32,104,1136,1192,18);
 if(mode==='both'){
   if(self){const b=frame(self,32,104,1136,1192,true);g.drawImage(self,...b);const fade=g.createLinearGradient(0,600,0,1296);fade.addColorStop(0,'#161a2c00');fade.addColorStop(1,'#101626ed');g.fillStyle=fade;g.fillRect(32,600,1136,700)}
   else lettering(t('YOUR SELFIE GOES HERE','صورتك هنا'),600,421,'600 27px Georgia','#f3ddae',900);
   base(subjects(true),fitGuest,90,595,540,701,false,true,guestKind!=='upload');
   base(catImage(fitDog.angle,true),fitDog,609,580,512,722);
 } else if(mode==='dog')base(catImage(fitDog.angle),fitDog,32,104,1136,1192,false,true);
 else base(subjects(),fitGuest,32,104,1136,1192,false,true,guestKind!=='upload');
 g.restore();g.strokeStyle='#bd975a';g.lineWidth=3;g.strokeRect(24,24,1152,1452);
 lettering(t('MIDNIGHT MAJLIS / COLLECTION NO. 04','مجلس نصّ الليل / المجموعة الرابعة'),600,72,'28px Georgia','#eec98c',1050);
 const guestName=$('name').value.trim()||t('You','أنت'),pn=$('petName').value.trim()||t('your pet','أليفك');
 lettering(mode==='both'?guestName+'  ·  '+pn+'  ·  Dog':mode==='dog'?t('Dog / The house fitting','دوغ / بروفة الدار'):t('The guest fitting','بروفة الضيوف'),68,1395,'italic 39px Georgia','#ffedcd',780,'left');
 lettering('CATNAMED.DOG / ATELIER',68,1434,'18px system-ui','#d2b581',550,'left');stamp();
 $('download').disabled=!assets.catalog||!assets.dog||(mode!=='dog'&&!subjects())||(mode==='both'&&!self);
}
function current(){return mode==='dog'?fitDog:fitGuest}
function controls(){const f=current();$('angle').value=f.angle;for(const k of types)$(k).checked=f.on[k];for(const [i,k] of ['x','y','w','r'].entries())$(k).value=f.fit[$('pick').value][i];renderChoices()}
for(const n of ['dog','guest','both'])$(n).onclick=()=>{mode=n;for(const k of ['dog','guest','both'])$(k).setAttribute('aria-pressed',String(k===mode));$('guests').hidden=n==='dog';$('booth').hidden=n!=='both';controls();refresh()};
for(const k of types)$(k).onchange=()=>{current().on[k]=$(k).checked;refresh()};
$('angle').onchange=e=>{const f=current();f.angle=e.target.value;for(const k of types)fitOne(f,k);controls();refresh()};$('pick').onchange=controls;for(const [i,k] of ['x','y','w','r'].entries())$(k).oninput=e=>{current().fit[$('pick').value][i]=+e.target.value;refresh()};
$('reset').onclick=()=>{fitOne(current(),$('pick').value);controls();refresh()};
$('pin').onclick=()=>{pinMode=!pinMode;art.dataset.pin=String(pinMode);$('pin').setAttribute('aria-pressed',String(pinMode))};
art.onclick=e=>{if(!pinMode||!anchorTarget)return;const b=art.getBoundingClientRect(),[x,y,w,h]=anchorTarget;const px=(W*(e.clientX-b.left)/b.width-x)*100/w,py=(H*(e.clientY-b.top)/b.height-y)*100/h;if(px<0||px>100||py<0||py>100)return;const p=current().fit[$('pick').value];p[0]=px;p[1]=py;pinMode=false;art.dataset.pin='false';$('pin').setAttribute('aria-pressed','false');controls();refresh()};
function choose(kind){uploadMode++;guestKind=kind;fitGuest=make(presets[kind]);if(kind==="upload"){fitGuest.landmarks=estimatePet(pet);fitGuest.angle=fitGuest.landmarks?.angle||"front"}for(const k of types)fitOne(fitGuest,k);controls();refresh()}
$('sampleDog').onclick=()=>choose('spaniel');$('sampleCat').onclick=()=>choose('cat');
$('petfile').onchange=async e=>{const file=e.target.files[0];if(!file)return;const token=++uploadMode;try{const im=await photo(file);if(token!==uploadMode)return;pet=im;choose('upload');$('message').textContent=t('Photo loaded. Fine-tune the fit if needed.','الصورة جاهزة. عدّل المقاس على كيفك.')}catch{if(token===uploadMode)$('message').textContent=t('Use a JPEG, PNG or WebP up to 32 MB, 52 megapixels and 12,000 pixels per side.','اختر صورة JPEG أو PNG أو WebP بحدّ ٣٢ ميغابايت و٥٢ ميغابكسل و١٢ ألف بكسل لكل ضلع.')}finally{e.target.value=''}};
$('selffile').onchange=async e=>{const file=e.target.files[0];if(!file)return;const token=++selfMode;try{const im=await photo(file);if(token===selfMode){self=im;refresh()}}catch{if(token===selfMode)$('message').textContent=t('Use a JPEG, PNG or WebP up to 32 MB, 52 megapixels and 12,000 pixels per side.','اختر صورة JPEG أو PNG أو WebP بحدّ ٣٢ ميغابايت و٥٢ ميغابكسل و١٢ ألف بكسل لكل ضلع.')}finally{e.target.value=''}};
$('sampleSelf').onclick=()=>{selfMode++;self=selfieSample();refresh()};for(const k of ['name','petName'])$(k).oninput=refresh;
$('download').onclick=()=>{if($('download').disabled)return;art.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='midnight-majlis-signed-by-dog.jpg';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),12000);$('message').textContent=t('Signed by Dog. She was very particular about the ink.','توقيع دوغ. حتى الحبر نقّته بنفسها.');},'image/jpeg',.94)};
const names=Object.keys(sheets);
// The portraits come first, so Dog is on the page before her much heavier wardrobe.
const portrait=(key,file)=>load(file).then(im=>{assets[key]=im;refresh();return im});
const portraits=Promise.all([portrait('dog','dog-portrait.webp'),portrait('spaniel','spaniel.webp')]);
const loadingLine=document.createTextNode(t('Unpacking the wardrobe. Dog doesn’t travel light.','لحظة، نفكّ شنط الأزياء. دوغ ما تعرف تسافر خفيف.'));
$('message').replaceChildren(loadingLine);
for(const f of [fitDog,fitGuest])for(const k of types)fitOne(f,k);
// A piece the visitor moved, or one restored after a language change, keeps its place when the wardrobe arrives.
function moved(f,k){const kept=f.fit[k];fitOne(f,k);const untouched=String(f.fit[k])===String(kept);f.fit[k]=kept;return !untouched}
// Ten languages arrive as a word table after the page opens. Let the words in before the wardrobe, for six seconds at most.
const awaitingWords=/^(zh-hans|zh-hant|ja|ko|de|tr|fa|eo|la|tok)$/i.test(new URLSearchParams(location.search).get('reading')||'');
const wordsReady=awaitingWords?new Promise(done=>{const began=performance.now();(function look(){if(window.cndReadingData||performance.now()-began>6000)done();else setTimeout(look,60)})()}):Promise.resolve();
const wardrobeTurn=Promise.all([portraits,wordsReady]);
const basicLoad=wardrobeTurn.then(()=>Promise.all(names.map(async n=>{const im=await load('atelier-catalog/'+n+'.webp'),[cols,rows]=sheets[n];return [n,Array.from({length:cols*rows},(_,i)=>isolate(im,i%cols,Math.floor(i/cols),cols,rows,n))]})));
const artLoad=wardrobeTurn.then(()=>Promise.all([basicLoad,...['salon','couture','profile25','pendants'].map(n=>load('atelier-catalog/'+n+'.webp'))])).then(([all,sheet,front,profile,chains])=>{
 const atlas=Object.fromEntries(all);
 for(const [name,offset,side] of [['cloth',0,false],['front',6,false],['profile',0,true],['side',6,true]]){
   atlas[name]=atlas[name].map((im,i)=>tailor(im,i+offset,side));
 }
 atlas.salon=salonPieces(sheet);
 const comb=atlas.acc2[1],flat=blank(comb.height,comb.width),ctx=flat.getContext('2d');
 ctx.translate(0,flat.height);ctx.rotate(-Math.PI/2);ctx.drawImage(comb,0,0);atlas.acc2[1]=flat;
 atlas.couture=seasonPieces(front,'couture');
 atlas.profile25=seasonPieces(profile,'profile25');
 atlas.pendants=seasonPieces(chains,'pendants');
 atlas.pigment=Array.from({length:25},(_,i)=>eyeAccent(i));
 return Object.entries(atlas);
});
wardrobeTurn.then(([[dog,spaniel]])=>Promise.all([dog,spaniel,load('dog-cut.webp'),load('spaniel-cut.webp').catch(()=>null),load('atelier-catalog/dog-side.webp').catch(()=>null),load('atelier-catalog/spaniel-front.webp').catch(()=>null),artLoad])).then(([dog,spaniel,dogCut,spanielCut,dogSide,spanielFront,all])=>{
 const settled=[fitDog,fitGuest].flatMap(f=>types.filter(k=>!moved(f,k)).map(k=>[f,k]));
 Object.assign(assets,{dog,spaniel,dogCut,spanielCut,dogSide,spanielFront,spanielRight:horizontalFlip(spaniel),spanielCutRight:horizontalFlip(spanielCut),dogRight:horizontalFlip(dogSide),catalog:Object.fromEntries(all)});for(const [f,k] of settled)fitOne(f,k);controls();refresh();if(loadingLine.isConnected)$('message').textContent=t('140 pieces ready. Choose a portrait angle, then try an item.','١٤٠ قطعة جاهزة. اختَر زاوية الصورة وجرّب القطع.');
}).catch(e=>{$('message').textContent=t('The wardrobe assets did not load. Reload to try again.','ما تحمّلت قطع الأزياء. جرّب تحدّث الصفحة.');console.error(e)});
controls();refresh();
