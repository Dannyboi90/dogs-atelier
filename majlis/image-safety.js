'use strict';
// Check bounded headers before handing a visitor-selected file to the browser decoder.
const PhotoSafety=(()=>{
 const maxBytes=32*1024*1024,maxPixels=52_000_000,maxSide=12000,maxHeader=262144;
 const starts=(a,b)=>a.length>=b.length&&b.every((v,i)=>a[i]===v);
 function dimensions(input){
  const b=input instanceof Uint8Array?input:new Uint8Array(input);
  const view=new DataView(b.buffer,b.byteOffset,b.byteLength);
  const u16=i=>view.getUint16(i),u32=i=>view.getUint32(i);
  const ascii=(i,n)=>String.fromCharCode(...b.subarray(i,i+n));
  if(b.length>=33&&starts(b,[137,80,78,71,13,10,26,10])&&u32(8)===13&&ascii(12,4)==='IHDR')
   return [u32(16),u32(20)];
  if(b.length>=30&&ascii(0,4)==='RIFF'&&ascii(8,4)==='WEBP'){
   const chunk=ascii(12,4),size=view.getUint32(16,true),le24=i=>b[i]+(b[i+1]<<8)+(b[i+2]<<16);
   if(chunk==='VP8X'&&size===10)return [le24(24)+1,le24(27)+1];
   if(chunk==='VP8L'&&size>=5&&b[20]===47){const p=view.getUint32(21,true);return [(p&16383)+1,((p>>>14)&16383)+1];}
   if(chunk==='VP8 '&&size>=10&&(b[20]&1)===0&&b[23]===157&&b[24]===1&&b[25]===42)
    return [view.getUint16(26,true)&16383,view.getUint16(28,true)&16383];
  }
  if(starts(b,[255,216])){
   for(let i=2;i+3<b.length;){
    if(b[i++]!==255)return null;
    while(i<b.length&&b[i]===255)i++;
    const tag=b[i++];
    if(tag===218||tag===217||tag===0||i+2>b.length)return null;
    if(tag===1||(tag>=208&&tag<=215))continue;
    const n=u16(i);
    if(n<2||i+n>b.length)return null;
    if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(tag))
     return n>=8?[u16(i+5),u16(i+3)]:null;
    i+=n;
   }
  }
  return null;
 }
 // Browsers open a photo that was cut short and leave the rest blank. Its own structure says whether the end is there.
 // Extra data after the picture is fine: many phones add some.
 function whole(b){
  const view=new DataView(b.buffer,b.byteOffset,b.byteLength),n=b.length;
  if(b[0]===137){
   for(let i=8;i+12<=n;){const last=view.getUint32(i+4)===0x49454e44;i+=12+view.getUint32(i);if(last)return i<=n;}
   return false;
  }
  if(b[0]===82)return view.getUint32(4,true)+8<=n+1;
  for(let i=2;i+1<n;){
   if(b[i]!==255){i++;continue;}
   const tag=b[i+1];
   if(tag===217)return true;
   if(tag===255){i++;continue;}
   if(tag<2||(tag>=208&&tag<=216)){i+=2;continue;}
   if(i+3>=n)return false;
   i+=2+view.getUint16(i+2);
  }
  return false;
 }
 async function check(file){
  if(!file||file.size<=0||file.size>maxBytes)return false;
  try {
   const d=dimensions(await file.slice(0,maxHeader).arrayBuffer());
   if(!d||!d.every(n=>Number.isInteger(n)&&n>0&&n<=maxSide)||d[0]*d[1]>maxPixels)return false;
   return whole(new Uint8Array(await file.arrayBuffer()));
  } catch {return false;}
 }
 return Object.freeze({check});
})();
