'use strict';
Object.assign(ar,{tag:'أتيليه دوغ للأزياء',intro:'حيّاكم في مجلس دوغ. اختاروا لها كشخة أو جيبوا صورة أليفكم، وتصوّروا سوا. مكان النص محجوز لدوغ.',dog:'كشّخ دوغ',guest:'كشّخ أليفك',both:'ركن التصوير',live:'المعاينة',framed:'مع خلفية سادة جرّب القص السريع، أو امسح ورجّع بيدك. وتقدر تخلّي الصورة على حالها.',autoCut:'قصّ سريع',eraseCut:'امسح',restoreCut:'رجّع',undoCut:'تراجع',brush:'حجم الفرشاة',doneCut:'تمّ القص',rack:'خزانة الأزياء',newrack:'مجلس نصّ الليل · ١٤٠ قطعة',classicrack:'الأتيليه الأول · دوغ من قدّام',surprise:'فاجئني',look:'الطلّات الأولى',perfume:'عطر من الخيال',includeGuest:'ضمّ أليفي للصورة',camera:'افتح الكاميرا',takePhoto:'التقط الصورة',closeCamera:'سكّر الكاميرا',pose:'رتّب الصورة',target:'حرّك',dogName:'دوغ',petSubject:'أليفكم',selfSubject:'صورتك',sampleSelf:'جرّب بصورة جاهزة',notice:'صورك والأسماء اللي تكتبها تبقى في متصفّحك. ما نرفع منها شي.',sound:'موسيقى الأتيليه',song:'اسمها دوغ (The Main Event)',lyrics:'اقرأ كلمات الأغنية',studies:'من كواليس الخزانة: تصوّرات Adobe Firefly'});
let classic=false,currentPerfume='',classicChoice={},includeGuest=false,boothStarted=false,crop=null,originalPet=null,undo=[],down=null,stream=null,ctoken=0;
const pose={dog:{x:76,y:69,s:100,r:0},guest:{x:28,y:70,s:100,r:0},self:{x:50,y:48,s:100,r:0}};
const legacy=new Map(),legacyPromise=new Map();
const dictEn=originalEnglish;
function tell(en,sa){$('message').textContent=t(en,sa)}
function selectOptions(select,values,selected){select.replaceChildren(...values.map(([k,v])=>new Option(v,k,k===selected,k===selected)))}
const legacyModel=()=>classicCatalog[arab?'ar':'en'];
classicCatalog.en.categories.forEach(c=>{classicChoice[c.id]='none'});
function needLegacy(){
 if(!classic)return;
 for(const c of legacyModel().categories){const q=c.items.find(i=>i.id===classicChoice[c.id]);if(q?.file&&!legacyPromise.has(q.file)){
 const result=load('/'+q.file).then(im=>{legacy.set(q.file,im);refresh()}).catch(()=>{legacyPromise.delete(q.file);tell('An original piece couldn’t load.','فيه قطعة من المجموعة الأولى ما تحمّلت.')});legacyPromise.set(q.file,result);}}
}
function drawLegacy(b){
 const [x,y,w,h]=b,m=legacyModel(),sx=w/1024,sy=h/1536;
 for(const c of m.categories){const q=c.items.find(i=>i.id===classicChoice[c.id]),im=legacy.get(q?.file);if(!im)continue;
 const z={...m.rendering[c.id],...q};g.save();g.globalAlpha=z.opacity??1;
 if(z.mask){g.beginPath();g.rect(x,y,w,h);for(const e of m.eyeProtection){g.moveTo(x+(e.cx+e.rx)*sx,y+e.cy*sy);g.ellipse(x+e.cx*sx,y+e.cy*sy,e.rx*sx,e.ry*sy,0,0,Math.PI*2)}g.clip('evenodd');}
 if(z.filter)g.filter=z.filter;else if(z.hue)g.filter='hue-rotate('+z.hue+'deg)';
 g.drawImage(im,x,y+(z.translateY||0)*sy,w,h);g.restore();
 }
 const shade=m.perfumes.find(p=>p.id===currentPerfume);
 if(shade){g.save();for(const [a,b1,r] of [[.17,.19,.13],[.84,.38,.11],[.22,.71,.15]]){const xx=x+w*a,yy=y+h*b1,rr=w*r,q=g.createRadialGradient(xx,yy,0,xx,yy,rr);q.addColorStop(0,shade.color+'4d');q.addColorStop(1,shade.color+'00');g.fillStyle=q;g.fillRect(xx-rr,yy-rr,rr*2,rr*2)}g.restore();}
}
function legacyControls(){
 const w=$('classicChoices');w.replaceChildren();
 for(const c of legacyModel().categories){const lab=document.createElement('label'),cap=document.createElement('span'),sel=document.createElement('select');cap.textContent=c.label;sel.id='legacy-'+c.id;selectOptions(sel,c.items.map(q=>[q.id,q.name]),classicChoice[c.id]);sel.onchange=()=>{classicChoice[c.id]=sel.value;needLegacy();refresh()};lab.append(cap,sel);w.append(lab);}
 selectOptions($('classicPreset'),[['',t('Choose a look','اختَر طلّة')],...legacyModel().presets.map(p=>[p.id,p.name])],'');
 selectOptions($('perfume'),[['',t('None','بدون')],...legacyModel().perfumes.map(p=>[p.id,p.name])],currentPerfume);
}
function badge(){const name={dog:['Dress Dog','كشّخ دوغ'],guest:['Dress Your Pet','كشّخ أليفك'],both:['Portrait Booth','ركن التصوير']}[mode];$('stageTitle').textContent=name[arab?1:0];art.setAttribute('aria-label',name[arab?1:0]+' · '+t('live portrait','المعاينة'));}
function localize(l,route=true){
 arab=l==='ar';document.documentElement.lang=arab?'ar-SA':'en-US';document.documentElement.dir=arab?'rtl':'ltr';document.title=t('Dog’s Couture Atelier: Midnight Majlis','أتيليه دوغ للأزياء: مجلس نصّ الليل');
 document.querySelectorAll('[data-i]').forEach(e=>{const key=e.dataset.i; e.textContent=(arab?ar[key]:dictEn[key])||e.textContent});
 for(const k of ['en','ar'])$('nav-'+k).hidden=l!==k;
 $('skip').textContent=t('Skip to the Atelier','روح لمحتوى الأتيليه');$('songLyrics').href=t('/lyrics/','/ar/lyrics/');
 if(route){const sub=location.pathname.includes('dress-your-pet')?'dress-your-pet/':'';history.replaceState(null,'',(arab?'/ar/':'/')+sub+location.search+location.hash);}
 badge();guideText();legacyControls();renderChoices();refresh();
}
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();const v=a.dataset.lang;if(v===(arab?'ar':'en'))return;localize(v);const active=document.querySelector('#nav-'+v+' .cnd-language-picker');if(active){active.open=false;active.querySelector('summary').focus();}
}));
$('classicPreset').onchange=e=>{const p=legacyModel().presets.find(x=>x.id===e.target.value);if(p){Object.assign(classicChoice,p.choices);legacyControls();needLegacy();refresh()}};
$('perfume').onchange=e=>{currentPerfume=e.target.value;refresh()};
function panels(){
 $('wardrobeArea').hidden=mode==='both';$('booth').hidden=mode!=='both';$('guests').hidden=mode!=='guest';
 $('rack').value=mode==='dog'&&classic?'classic':'new';$('rack').querySelector('[value="classic"]').disabled=mode!=='dog';
 const useClassic=classic&&mode==='dog';$('classicRack').hidden=!useClassic;$('newrack').hidden=useClassic;
 for(const n of ['dog','guest','both'])$(n).setAttribute('aria-pressed',String(n===mode));$('includeGuest').checked=includeGuest;badge();
}
$('rack').onchange=e=>{classic=e.target.value==='classic'&&mode==='dog';if(classic){needLegacy();legacyControls()}panels();controls();refresh()};
$('surprise').onclick=()=>{if(mode==='dog'&&classic){let p=legacyModel().presets;Object.assign(classicChoice,p[Math.floor(Math.random()*p.length)].choices);legacyControls();needLegacy();refresh();return}
 const f=current();for(const k of types){f.selected[k]=Math.floor(Math.random()*catalog[k].length);f.on[k]=true;fitOne(f,k)}controls();refresh()};
const originalRefresh=refresh,originalBase=base;
base=function(im,f,x,y,w,h,cover=false,pinnable=false,known=true){
 if(f===fitDog&&classic){if(!im)return;const b=frame(assets.dog||im,x,y,w,h,cover);g.drawImage(im,...b);drawLegacy(b);return;}
 originalBase(im,f,x,y,w,h,cover,pinnable,known);
};
function defaultPose(){const z=pose[$('poseTarget').value];for(const [n,a] of [['px','x'],['py','y'],['ps','s'],['pr','r']])$(n).value=z[a];}
$('poseTarget').onchange=defaultPose;
for(const [n,a] of [['px','x'],['py','y'],['ps','s'],['pr','r']])$(n).oninput=e=>{pose[$('poseTarget').value][a]=+e.target.value;refresh()};
$('includeGuest').onchange=()=>{includeGuest=$('includeGuest').checked;pose.dog.x=includeGuest?76:58;defaultPose();refresh()};
function positioned(p,draw){g.save();g.translate(W*p.x/100,104+1192*p.y/100);g.rotate(p.r*Math.PI/180);g.scale(p.s/100,p.s/100);draw();g.restore();}
refresh=function(){
 if(marks&&mode==='guest'){showMarks();return}if(crop&&pet&&mode==='guest'){renderCut();return}
 if(mode!=='both'){originalRefresh();return}
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#101527');bg.addColorStop(.53,'#27324a');bg.addColorStop(1,'#211933');g.fillStyle=bg;g.fillRect(0,0,W,H);
 g.save();rounded(32,104,1136,1192,18);
 if(self){positioned(pose.self,()=>{const b=frame(self,-568,-596,1136,1192,true);g.drawImage(self,...b);});
  const fade=g.createLinearGradient(0,660,0,1296);fade.addColorStop(0,'#161a2c00');fade.addColorStop(1,'#101626c5');g.fillStyle=fade;g.fillRect(32,660,1136,636);
 } else lettering(t('YOUR SELFIE GOES HERE','صورتك هنا'),600,421,'600 27px Georgia','#f3ddae',900);
 if(includeGuest)positioned(pose.guest,()=>base(subjects(true),fitGuest,-270,-345,540,690,false,false,guestKind!=='upload'));
 positioned(pose.dog,()=>base(catImage(classic?'front':fitDog.angle,true),fitDog,-256,-349,512,698));
 g.restore();g.strokeStyle='#bd975a';g.lineWidth=3;g.strokeRect(24,24,1152,1452);
 lettering(t('DOG’S COUTURE ATELIER / MIDNIGHT MAJLIS','أتيليه دوغ للأزياء / مجلس نصّ الليل'),600,72,'28px Georgia','#eec98c',1050);
 const a=$('name').value.trim()||t('You','أنت'),b=$('petName').value.trim()||t('Your pet','أليفك');
 const isolateName=value=>'\u2068'+value.replace(/[\u202a-\u202e\u2066-\u2069]/g,'')+'\u2069';
 lettering([a,...(includeGuest?[b]:[]),'Dog'].map(isolateName).join('  ·  '),68,1395,'italic 39px Georgia','#ffedcd',780,'left');
 lettering('© CATNAMED.DOG / ATELIER',68,1434,'18px system-ui','#d2b581',550,'left');stamp();
 $('download').disabled=!assets.catalog||!assets.dog||!self||(includeGuest&&!subjects());
};
function showMode(n){
 if(n==='both'&&!boothStarted){boothStarted=true;includeGuest=mode==='guest';pose.dog.x=includeGuest?76:58;}
 if(n!=='both')endCamera();
 marks=null;guideText();mode=n;pinMode=false;setCut(null);panels();controls();defaultPose();refresh();
}
for(const n of ['dog','guest','both'])$(n).onclick=()=>showMode(n);
function endCamera(){ctoken++;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;$('cameraView').srcObject=null;$('cameraView').hidden=true;$('takeCamera').hidden=true;$('closeCamera').hidden=true;$('openCamera').disabled=false;}
$('openCamera').onclick=async()=>{
 const tk=++ctoken;$('openCamera').disabled=true;
 if(window.self!==window.top||!window.isSecureContext){endCamera();tell('Camera unavailable here. Try the selfie picker.','الكاميرا ما اشتغلت هنا. جرّب تختار سيلفي من الصور.');return;}
 try{const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});if(tk!==ctoken){media.getTracks().forEach(t=>t.stop());return;}stream=media;const v=$('cameraView');v.srcObject=media;v.hidden=false;$('takeCamera').hidden=false;$('closeCamera').hidden=false;await v.play();}
 catch{if(tk===ctoken){endCamera();tell('Camera unavailable here. Try the selfie picker.','الكاميرا ما اشتغلت هنا. جرّب تختار سيلفي من الصور.');}}
};
$('closeCamera').onclick=endCamera;
$('takeCamera').onclick=()=>{const v=$('cameraView');if(!v.videoWidth)return;selfMode++;const c=blank(v.videoWidth,v.videoHeight);c.getContext('2d').drawImage(v,0,0);self=c;endCamera();refresh();};
document.addEventListener('visibilitychange',()=>{if(document.hidden)endCamera();});window.addEventListener('pagehide',endCamera);
$('selffile').addEventListener('change',endCamera);
for(const k of ['name','petName'])$(k).oninput=()=>refresh();
function cutTools(){for(const id of ['autoCut','eraseCut','restoreCut'])$(id).disabled=!originalPet||guestKind!=='upload';$('undoCut').disabled=!undo.length||guestKind!=='upload';}
function setCut(v){if(v&&marks){marks=null;guideText()}crop=v;down=null;$('cutbar').hidden=!v;if(v){pinMode=false;$('pin').setAttribute('aria-pressed','false')}art.dataset.pin=String(!!v||pinMode);$('eraseCut').setAttribute('aria-pressed',String(v==='erase'));$('restoreCut').setAttribute('aria-pressed',String(v==='restore'));cutTools();}
const oldChoose=choose;
choose=function(k){if(k!=='upload'){originalPet=null;undo=[];setCut(null)}marks=null;setCut(null);pinMode=false;art.dataset.pin="false";$("pin").setAttribute("aria-pressed","false");oldChoose(k);cutTools();guideText();};
$('petfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;const tick=++uploadMode;try{const im=await photo(f);if(tick!==uploadMode)return;originalPet=im;pet=blank(im.width,im.height);pet.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0);undo=[];choose('upload');tell('Pet photo ready. Dress it or tidy the background.','صورة أليفك جاهزة. كشّخه أو رتّب الخلفية.');}catch{if(tick===uploadMode)tell('Use a JPEG, PNG or WebP up to 32 MB, 52 megapixels and 12,000 pixels per side.','اختر صورة JPEG أو PNG أو WebP بحدّ ٣٢ ميغابايت و٥٢ ميغابكسل و١٢ ألف بكسل لكل ضلع.');}finally{e.target.value=''}};
function cutBox(){return frame(pet,42,100,1116,1300)}
function renderCut(){
 if(!pet)return;g.fillStyle='#e7ddcb';g.fillRect(0,0,W,H);g.fillStyle='#d1c3af';for(let y=0;y<H;y+=50)for(let x=0;x<W;x+=50)if((x/50+y/50)%2===0)g.fillRect(x,y,50,50);
 g.drawImage(pet,...cutBox());lettering(t('CUTOUT STUDIO','ركن القصّ'),600,65,'700 30px system-ui','#141f35',900);$('download').disabled=true;
}
function saveCut(){undo.push(pet.getContext('2d',{willReadFrequently:true}).getImageData(0,0,pet.width,pet.height));if(undo.length>5)undo.shift();cutTools();}
$('undoCut').onclick=()=>{const a=undo.pop();if(a&&pet)pet.getContext('2d',{willReadFrequently:true}).putImageData(a,0,0);cutTools();refresh()};
for(const [k,id] of [['erase','eraseCut'],['restore','restoreCut']])$(id).onclick=()=>{setCut(crop===k?null:k);refresh()};
$('doneCut').onclick=()=>{setCut(null);refresh();$('eraseCut').focus()};
function drawBrush(a,b){
 const c=pet,k=c.getContext('2d'),m=+$('brush').value*c.width/cutBox()[2];k.save();
 if(crop==='erase'){k.globalCompositeOperation='destination-out';k.strokeStyle='#000';k.lineWidth=m*2;k.lineCap='round';k.beginPath();k.moveTo(...a);k.lineTo(b[0]+.01,b[1]+.01);k.stroke();}
 else {k.beginPath();const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(m*.45)));for(let i=0;i<=n;i++){const u=i/n,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;k.moveTo(x+m,y);k.arc(x,y,m,0,7)}k.clip();k.drawImage(originalPet,0,0);}
 k.restore();
}
function localPoint(e){const a=art.getBoundingClientRect(),b=cutBox();return [(W*(e.clientX-a.left)/a.width-b[0])*pet.width/b[2],(H*(e.clientY-a.top)/a.height-b[1])*pet.height/b[3]]}
art.addEventListener('pointerdown',e=>{if(!crop||!pet||down)return;e.preventDefault();saveCut();art.setPointerCapture(e.pointerId);down={id:e.pointerId,p:localPoint(e)};drawBrush(down.p,down.p);refresh()});
art.addEventListener('pointermove',e=>{if(!down||down.id!==e.pointerId||!crop)return;const pt=localPoint(e);drawBrush(down.p,pt);down.p=pt;refresh()});
for(const evt of ['pointerup','pointercancel','lostpointercapture'])art.addEventListener(evt,()=>down=null);
$('autoCut').onclick=()=>{
 if(!pet)return;if(marks){marks=null;guideText();setCut(null);refresh()}const w=pet.width,h=pet.height,k=pet.getContext('2d',{willReadFrequently:true}),im=k.getImageData(0,0,w,h),b=im.data,seen=new Uint8Array(w*h),queue=new Int32Array(w*h);
 const corners=[0,w-1,w*(h-1),w*h-1].map(i=>[b[4*i],b[4*i+1],b[4*i+2]]);
 const dist=(a,c)=>a.reduce((n,x,j)=>n+(x-c[j])**2,0),ref=corners.find(a=>corners.filter(c=>dist(a,c)<1700).length>=3);
 if(!ref){tell('That backdrop is too varied. Use Erase or Restore.','الخلفية ألوانها كثيرة. جرّب المسح أو الترجيع.');return;}
 let i=0,j=0,changed=0,survivors=0;
 function push(n){if(seen[n])return;seen[n]=1;const x=4*n;if(!b[x+3]||dist(ref,[b[x],b[x+1],b[x+2]])<2200)queue[j++]=n;}
 for(let n=0;n<w;n++){push(n);push(n+w*(h-1))}for(let n=0;n<h;n++){push(w*n);push(w*n+w-1)}
 while(i<j){const n=queue[i++],o=4*n,x=n%w;if(b[o+3])changed++;b[o+3]=0;if(x>0)push(n-1);if(x<w-1)push(n+1);if(n>=w)push(n-w);if(n<w*(h-1))push(n+w)}
 for(let n=3;n<b.length;n+=4)if(b[n]>10)survivors++;
 if(!changed||survivors<w*h*.07){tell('I couldn’t make a reliable cutout. Your photo is unchanged.','ما ضبط القص. صورتك ما تغيّرت.');return}
 saveCut();k.putImageData(im,0,0);tell('Cutout applied. Use Restore to bring back any details.','تمّ القص. استخدم الترجيع لو نقص شي.');refresh();
};
const initial=location.pathname.startsWith('/ar/')?'ar':'en';
// A photo never leaves the canvas. Guided points belong to this upload only.
let marks=null,fitCursor=[50,50];
const guideLabels=[['Leftmost eye','العين اللي يسار الصورة'],['Rightmost eye','العين اللي يمين الصورة'],['Under the chin','تحت الذقن'],['Left shoulder edge','طرف الكتف اليسار بالصورة'],['Right shoulder edge','طرف الكتف اليمين بالصورة']];
const guide=document.createElement('div');
guide.id='guide';guide.innerHTML='<button id="measure"></button> <button id="estimate"></button><p id="fitNote" role="status"></p>';
$('guests').append(guide);
const promptLine=document.createElement('p');promptLine.id='fit-prompt';promptLine.setAttribute('role','status');art.before(promptLine);
function syncFittingAccess(){
 const active=Array.isArray(marks);
 art.dataset.fitting=String(active);
 if(active){
  art.removeAttribute('role');art.tabIndex=0;
  art.setAttribute('aria-label',t('Fitting canvas. Use arrow keys to move the point and Enter to place it.','معاينة القياس. حرّك النقطة بالأسهم واضغط Enter لتثبيتها.'));
  art.setAttribute('aria-describedby','art-summary fit-prompt');
  art.setAttribute('aria-keyshortcuts','ArrowUp ArrowDown ArrowLeft ArrowRight Enter Space Escape');
 }else{
  art.setAttribute('role','img');art.removeAttribute('tabindex');art.removeAttribute('aria-keyshortcuts');art.setAttribute('aria-describedby','art-summary');badge();
 }
}
function guideText(){
 guide.hidden=guestKind!=='upload';
 $('measure').textContent=marks?t('Cancel fitting','إلغاء القياس'):t('Mark 5 fitting points','حدّد خمس نقاط للمقاس');
 $('estimate').textContent=t('Estimate again','قدّر المقاس من جديد');
 $('fitNote').textContent=fitGuest.guided?t('Using your marks. Change pieces without losing the fit.','ثبّتنا مقاسك. بدّل القطع على راحتك.'):fitGuest.landmarks?t('Estimated from eye highlights. Check the fit or mark five points.','قدّرنا المقاس من لمعة العيون. تأكّد منه أو حدّد خمس نقاط.'):t('Using a general fit. For two visible eyes, mark five points. For a profile, use the placement controls.','المقاس مبدئي. إذا العينين واضحات حدّد خمس نقاط، وللصورة الجانبية اضبط كل قطعة يدوي.');
 promptLine.hidden=!marks;
 if(marks){
  const count=document.createElement('bdi');count.dir='ltr';count.textContent=(marks.length+1)+'/5';
  promptLine.replaceChildren(count,document.createTextNode(' · '+t('Tap the portrait · ','اضغط على الصورة · ')+t(...guideLabels[marks.length])));
 }
 syncFittingAccess();
}
function refitGuest(points,manual=false){
 const fitting=Array.isArray(marks);marks=null;if(!manual)fitGuest.angle=points?.angle||"front";fitGuest.landmarks=points;fitGuest.guided=manual;
 for(const k of types)fitOne(fitGuest,k);
 art.dataset.pin='false';guideText();controls();refresh();
 if(fitting)$('measure').focus();
}
$('estimate').onclick=()=>{setCut(null);pinMode=false;$('pin').setAttribute('aria-pressed','false');refitGuest(estimatePet(pet))};
$('measure').onclick=()=>{
 const start=!marks;setCut(null);pinMode=false;$('pin').setAttribute('aria-pressed','false');
 marks=start?[]:null;fitCursor=[50,50];art.dataset.pin=String(start);guideText();refresh();
 if(start){art.scrollIntoView({block:'center'});art.focus()}
};
function showMarks(){
 g.fillStyle='#151d32';g.fillRect(0,0,W,H);anchorTarget=frame(pet,32,104,1136,1192);g.drawImage(pet,...anchorTarget);
 const [x,y,w,h]=anchorTarget;
 for(const [a,b] of marks){g.beginPath();g.arc(x+w*a/100,y+h*b/100,12,0,7);g.fillStyle='#ffdf97';g.fill();g.strokeStyle='#151d32';g.lineWidth=4;g.stroke()}
 if(document.activeElement===art){g.beginPath();g.arc(x+w*fitCursor[0]/100,y+h*fitCursor[1]/100,22,0,7);g.strokeStyle='#ffdf97';g.lineWidth=6;g.stroke();g.beginPath();g.moveTo(x+w*fitCursor[0]/100-34,y+h*fitCursor[1]/100);g.lineTo(x+w*fitCursor[0]/100+34,y+h*fitCursor[1]/100);g.moveTo(x+w*fitCursor[0]/100,y+h*fitCursor[1]/100-34);g.lineTo(x+w*fitCursor[0]/100,y+h*fitCursor[1]/100+34);g.stroke()}
 $('download').disabled=true;
}
function placeFitMark(u,v){
 if(!marks||mode!=='guest'||crop)return;
 if(u<0||v<0||u>100||v>100)return false;
 marks.push([u,v]);
 if(marks.length===5){
  const points=measurePet(...marks,pet.width/pet.height);
  if(points){refitGuest(points,true);return}
  marks=[];tell('Check the eye and shoulder positions and try again.','تأكّد من مكان العيون والأكتاف وجرّب مرّة ثانية.');
 }
 guideText();refresh();
 return true;
}
art.addEventListener('click',e=>{
 if(!marks||mode!=='guest'||crop)return;
 e.stopImmediatePropagation();
 const box=art.getBoundingClientRect(),[x,y,w,h]=anchorTarget;
 fitCursor=[((e.clientX-box.left)*W/box.width-x)*100/w,((e.clientY-box.top)*H/box.height-y)*100/h];
 placeFitMark(...fitCursor);
},true);
art.addEventListener('keydown',e=>{
 if(!marks)return;
 const moves={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]};
 if(moves[e.key]){
  e.preventDefault();fitCursor=[Math.max(0,Math.min(100,fitCursor[0]+moves[e.key][0])),Math.max(0,Math.min(100,fitCursor[1]+moves[e.key][1]))];refresh();
 }else if(e.key==='Enter'||e.key===' '||e.key==='Spacebar'){
  e.preventDefault();placeFitMark(...fitCursor);
 }else if(e.key==='Escape'){
  e.preventDefault();e.stopPropagation();$('measure').click();$('measure').focus();
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&marks){$('measure').click();$('measure').focus()}});
guideText();

$('pin').addEventListener('click',()=>{if(marks){marks=null;guideText();refresh()}},true);

function pixelState(source){return source?source.getContext('2d',{willReadFrequently:true}).getImageData(0,0,source.width,source.height):null}
function pixelRestore(pixels){if(!pixels)return null;const out=blank(pixels.width,pixels.height);out.getContext('2d',{willReadFrequently:true}).putImageData(pixels,0,0);return out}
async function snapshotAtelier(){
 return {mode,classic,currentPerfume,classicChoice:structuredClone(classicChoice),includeGuest,boothStarted,crop,guestKind,
  marks:marks?structuredClone(marks):null,fitCursor:structuredClone(fitCursor),fitDog:structuredClone(fitDog),fitGuest:structuredClone(fitGuest),pose:structuredClone(pose),brush:$('brush').value,
  name:$('name').value,petName:$('petName').value,pet:pixelState(pet),originalPet:pixelState(originalPet),self:pixelState(self),undo:undo.map(pixels=>structuredClone(pixels))};
}
async function restoreAtelier(state){
 Object.assign(fitDog,state.fitDog);Object.assign(fitGuest,state.fitGuest);for(const key of Object.keys(pose))Object.assign(pose[key],state.pose[key]);
 classic=!!state.classic;currentPerfume=state.currentPerfume||'';Object.assign(classicChoice,state.classicChoice);includeGuest=!!state.includeGuest;boothStarted=!!state.boothStarted;guestKind=state.guestKind||'spaniel';
 pet=pixelRestore(state.pet);originalPet=pixelRestore(state.originalPet);self=pixelRestore(state.self);undo=(state.undo||[]).map(pixels=>structuredClone(pixels));
 $('name').value=state.name||'';$('petName').value=state.petName||'';$('brush').value=state.brush||'32';
 showMode(state.mode||'dog');setCut(state.crop||null);marks=state.marks?structuredClone(state.marks):null;fitCursor=state.fitCursor?structuredClone(state.fitCursor):[50,50];art.dataset.pin=String(Array.isArray(marks));guideText();needLegacy();legacyControls();controls();cutTools();refresh();
}
window.CoutureAtelierState={snapshot:snapshotAtelier,restore:restoreAtelier};
showMode(location.pathname.includes('dress-your-pet')?'guest':'dog');localize(initial,false);
