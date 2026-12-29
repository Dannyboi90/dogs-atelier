(()=>{
'use strict';
const $=id=>document.getElementById(id);
const art=$('art'),summary=$('art-summary'),message=$('message'),stageTitle=$('stageTitle'),cutbar=$('cutbar');
if(!art||!summary||!message||!stageTitle||!cutbar)return;
const locale={
 en:{camera:'Camera preview',photo:'Selfie ready. Arrange everyone, then download your signed JPEG.',cut:'Use arrow keys to move the brush. Hold Shift with an arrow, or press Enter or Space, to apply. Control or Command plus Z undoes. Escape finishes.',signature:'Dog’s signature and paw print',position:'Brush position',percent:'percent',preview:'Fitting preview',saveError:'The portrait could not be kept for the language change. Your current page is unchanged; download the JPEG before continuing.',restoreError:'The saved portrait could not be restored. The page remains private and no photo was sent anywhere.'},
 ar:{camera:'معاينة الكاميرا',photo:'السيلفي جاهز. رتّب الصورة أو نزّل الـ JPEG الموقّع.',cut:'استخدم الأسهم لتحريك الفرشاة. اضغط Shift مع سهم أو Enter أو Space للتطبيق. Control أو Command مع Z للتراجع، وEscape للإنهاء.',signature:'توقيع دوغ وأثر مخلبها',position:'مكان الفرشاة',percent:'بالمئة',preview:'معاينة الصورة',saveError:'ما قدرنا نحفظ الصورة لتبديل اللغة. صفحتك ما تغيّرت؛ نزّل صورة JPEG قبل ما تكمل.',restoreError:'ما رجعت الصورة المحفوظة. الصفحة خاصّة وما انرسل أي ملف.'},
 cs:{camera:'Náhled kamery',photo:'Selfie je připravená. Upravte portrét nebo stáhněte podepsaný JPEG.',cut:'Šipkami posuňte štětec. Shift se šipkou nebo Enter či mezerník nanesou úpravu. Control nebo Command plus Z vrací, Escape dokončí.',signature:'Podpis a otisk tlapky Dog',position:'Poloha štětce',percent:'procent',preview:'Náhled zkoušky',saveError:'Portrét se před změnou jazyka nepodařilo zachovat. Stránka zůstala beze změny; nejdřív si stáhněte JPEG.',restoreError:'Uložený portrét se nepodařilo obnovit. Nic nebylo odesláno ani veřejně uloženo.'},
 es:{camera:'Vista previa de la cámara',photo:'Selfie listo. Organiza el retrato o descarga el JPEG firmado.',cut:'Usa las flechas para mover el pincel. Mayús con una flecha, o Intro o Espacio, aplica. Control o Comando más Z deshace y Escape termina.',signature:'Firma y huella de Dog',position:'Posición del pincel',percent:'por ciento',preview:'Vista previa del retrato',saveError:'No se pudo conservar el retrato al cambiar de idioma. La página no ha cambiado; descarga primero el JPEG.',restoreError:'No se pudo restaurar el retrato guardado. Nada se envió ni se publicó.'},
 fr:{camera:'Aperçu de la caméra',photo:'Selfie prêt. Ajustez le portrait ou téléchargez le JPEG signé.',cut:'Utilisez les flèches pour déplacer le pinceau. Maj avec une flèche, Entrée ou Espace applique. Contrôle ou Commande plus Z annule, Échap termine.',signature:'Signature et empreinte de Dog',position:'Position du pinceau',percent:'pour cent',preview:'Aperçu du portrait',saveError:'Le portrait n’a pas pu être conservé pour le changement de langue. La page reste inchangée; téléchargez d’abord le JPEG.',restoreError:'Le portrait enregistré n’a pas pu être restauré. Rien n’a été envoyé ni publié.'},
 hi:{camera:'कैमरा पूर्वावलोकन',photo:'सेल्फ़ी तैयार है। चित्र सजाएँ या हस्ताक्षरित JPEG डाउनलोड करें।',cut:'ब्रश चलाने के लिए तीर कुंजियाँ लें। Shift और तीर, Enter या Space से लागू करें। Control या Command और Z से वापस लें; Escape से पूरा करें।',signature:'डॉग के हस्ताक्षर और पंजे की छाप',position:'ब्रश की जगह',percent:'प्रतिशत',preview:'चित्र का पूर्वावलोकन',saveError:'भाषा बदलते समय चित्र सुरक्षित नहीं रखा जा सका। यह पन्ना नहीं बदला; पहले JPEG डाउनलोड करें।',restoreError:'सहेजा गया चित्र वापस नहीं आ सका। कुछ भी भेजा या प्रकाशित नहीं हुआ।'},
 it:{camera:'Anteprima della fotocamera',photo:'Selfie pronto. Disponi il ritratto o scarica il JPEG firmato.',cut:'Usa le frecce per spostare il pennello. Maiusc con una freccia, Invio o Spazio applicano. Control o Comando più Z annulla, Esc termina.',signature:'Firma e zampa di Dog',position:'Posizione del pennello',percent:'per cento',preview:'Anteprima del ritratto',saveError:'Il ritratto non è stato conservato per il cambio di lingua. La pagina non è cambiata; scarica prima il JPEG.',restoreError:'Il ritratto salvato non è stato ripristinato. Nulla è stato inviato o pubblicato.'},
 pt:{camera:'Prévia da câmera',photo:'Selfie pronta. Organize o retrato ou baixe o JPEG assinado.',cut:'Use as setas para mover o pincel. Shift com seta, Enter ou Espaço aplica. Control ou Command mais Z desfaz; Escape conclui.',signature:'Assinatura e patinha da Dog',position:'Posição do pincel',percent:'por cento',preview:'Prévia do retrato',saveError:'Não foi possível manter o retrato ao trocar de idioma. A página não mudou; baixe o JPEG antes de continuar.',restoreError:'Não foi possível restaurar o retrato salvo. Nada foi enviado ou publicado.'},
 ru:{camera:'Предпросмотр камеры',photo:'Селфи готово. Расположите портрет или скачайте подписанный JPEG.',cut:'Двигайте кисть стрелками. Shift со стрелкой, Enter или пробел применяют. Control или Command с Z отменяет, Escape завершает.',signature:'Подпись и отпечаток лапы Дог',position:'Положение кисти',percent:'процентов',preview:'Предпросмотр портрета',saveError:'Не удалось сохранить портрет при смене языка. Страница не изменилась; сначала скачайте JPEG.',restoreError:'Сохранённый портрет не удалось восстановить. Ничего не отправлялось и не публиковалось.'},
 ur:{camera:'کیمرہ پیش منظر',photo:'سیلفی تیار ہے۔ پورٹریٹ سجائیں یا دستخط شدہ JPEG ڈاؤن لوڈ کریں۔',cut:'برش حرکت دینے کے لیے تیر والی کنجیاں استعمال کریں۔ Shift اور تیر، Enter یا Space سے لگائیں۔ Control یا Command اور Z واپس لے، Escape مکمل کرے۔',signature:'ڈاگ کے دستخط اور پنجہ',position:'برش کی جگہ',percent:'فیصد',preview:'پورٹریٹ کا پیش منظر',saveError:'زبان بدلتے وقت پورٹریٹ محفوظ نہیں رہ سکا۔ یہ صفحہ نہیں بدلا؛ پہلے JPEG ڈاؤن لوڈ کریں۔',restoreError:'محفوظ پورٹریٹ واپس نہیں آیا۔ کچھ بھی نہیں بھیجا گیا۔'},
};
function strings(){return locale[document.documentElement.lang.split('-')[0]]||locale.en}
const fictionCopy={
 en:'Digital fiction: Dog’s makeup, clothes, perfume and signature effects are imaginary; nothing is applied to her.',
 ar:'خيال رقمي: مكياج دوغ ولبسها وعطرها والتوقيع كلها افتراضية؛ ما نطبّق عليها شي حقيقي.',
 cs:'Líčení, oblečení, parfémy i podpisy jsou jen na obrazovce. Skutečná kočka Dog má zatím svůj klid.',
 es:'Todo ocurre en la pantalla. El maquillaje, la ropa, los perfumes y las firmas de Dog son de ficción. A la gata de verdad la dejamos tranquila.',
 fr:'Tout se passe à l’écran. Maquillage, tenues, parfums et signatures sont imaginaires. Pendant ce temps, la vraie Dog a la paix.',
 hi:'मेकअप, कपड़े, इत्र और दस्तख़त सिर्फ़ स्क्रीन पर हैं। असली डॉग को इनमें से कुछ भी नहीं लगाया या पहनाया गया है।',
 it:'Trucco, abiti, profumi e firme di Dog esistono solo sullo schermo. La vera Dog se ne sta in pace.',
 pt:'Tudo acontece na tela. A maquiagem, as roupas, os perfumes e as assinaturas são de faz de conta. A Dog de verdade fica sossegada.',
 ru:'Наряды, макияж, духи и подпись существуют только на экране. Настоящую Дог никто не красил и не наряжал.',
 ur:'میک اپ، کپڑے، عطر اور دستخط صرف اسکرین پر ہیں۔ اصل ڈاگ کو ان میں سے کچھ بھی لگایا یا پہنایا نہیں گیا۔'
};
function updateLocalizedCopy(){
 $('cameraView').setAttribute('aria-label',strings().camera);
 art.closest('section').setAttribute('aria-label',strings().preview);
 $('fiction').textContent=fictionCopy[document.documentElement.lang.split('-')[0]]||fictionCopy.en;
 cutHelp.textContent=strings().cut;
 updateDescription();
}
const live=document.createElement('p'),cursor=document.createElement('span'),cutHelp=document.createElement('p');
live.className='cutout-live';live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');
cursor.className='cutout-cursor';cursor.hidden=true;cursor.setAttribute('aria-hidden','true');
cutHelp.id='cutout-help';cutHelp.className='cutout-help';cutHelp.hidden=true;
art.parentElement.append(cursor,live,cutHelp);
message.tabIndex=-1;
updateLocalizedCopy();
for(const id of ['petfile','selffile'])$(id)?.setAttribute('aria-describedby','message');
function announce(text){
 live.textContent='';
 queueMicrotask(()=>{live.textContent=text});
}
function selected(select){return select?.selectedOptions?.[0]?.textContent.trim()||''}
function labelFor(select){
 const label=select?.closest('label');
 return label?.querySelector('span')?.textContent.trim()||'';
}
function updateDescription(){
 const text=[stageTitle.textContent.trim()];
 const classic=!$('classicRack').hidden;
 if(classic){
  for(const select of $('classicChoices').querySelectorAll('select'))text.push(`${labelFor(select)}: ${selected(select)}`);
 }else{
  for(const type of ['cape','pearls','tiara','kohl']){
   const checked=$(type);
   const choice=$('choice-'+type);
   if(checked?.checked&&choice)text.push(`${labelFor(choice)}: ${selected(choice)}`);
  }
  if(!$('angle').disabled)text.push(`${labelFor($('angle'))}: ${selected($('angle'))}`);
 }
 const name=$('name').value.trim(),petName=$('petName').value.trim();
 if(!$('booth').hidden&&name)text.push(`${labelFor($('name'))}: ${name}`);
 if(!$('booth').hidden&&$('includeGuest').checked&&petName)text.push(`${labelFor($('petName'))}: ${petName}`);
 if($('art').dataset.cutoutEditing==='true')text.push($('eraseCut').getAttribute('aria-pressed')==='true'?$('eraseCut').textContent:$('restoreCut').textContent);
 text.push(strings().signature);
 summary.textContent=[...new Set(text.filter(Boolean))].join(' · ');
}
let editing=false,origin=null,cursorX=.5,cursorY=.5;
function syncEditing(){
 const next=!cutbar.hidden;
 if(next&&!editing)origin=$('eraseCut').getAttribute('aria-pressed')==='true'?$('eraseCut'):$('restoreCut');
 if(next){
  art.removeAttribute('role');
  art.tabIndex=0;
  art.dataset.cutoutEditing='true';
  art.setAttribute('aria-describedby','art-summary cutout-help');
  art.setAttribute('aria-keyshortcuts','ArrowUp ArrowDown ArrowLeft ArrowRight Shift+ArrowUp Shift+ArrowDown Shift+ArrowLeft Shift+ArrowRight Enter Space Control+Z Meta+Z Escape');
  cutHelp.textContent=strings().cut;
  cutHelp.hidden=false;
 }else if(editing){
  art.setAttribute('role','img');
  art.removeAttribute('tabindex');
  delete art.dataset.cutoutEditing;
  art.setAttribute('aria-describedby','art-summary');
  cursor.hidden=true;
  cutHelp.hidden=true;
 }
 editing=next;
 updateDescription();
}
function positionCursor(){
 const a=art.getBoundingClientRect(),box=art.parentElement.getBoundingClientRect(),diameter=Math.max(22,Math.min(44,24*(+$('brush').value/32)));
 cursor.style.left=(a.left-box.left+cursorX*a.width)+'px';
 cursor.style.top=(a.top-box.top+cursorY*a.height)+'px';
 cursor.style.width=diameter+'px';cursor.style.height=diameter+'px';
 cursor.hidden=!editing||document.activeElement!==art;
}
function imagePoint(x,y){
 const box=art.getBoundingClientRect();
 return window.localPoint({clientX:box.left+x*box.width,clientY:box.top+y*box.height});
}
function positionAnnouncement(){
 return `${labelFor($('x'))}: ${Math.round(cursorX*100)} ${strings().percent}; ${labelFor($('y'))}: ${Math.round(cursorY*100)} ${strings().percent}`;
}
function stroke(from,to){
 if(typeof window.saveCut!=='function'||typeof window.drawBrush!=='function')return;
 window.saveCut();
 window.drawBrush(imagePoint(...from),imagePoint(...to));
 window.refresh();
 updateDescription();
 announce(positionAnnouncement());
}
art.addEventListener('focus',()=>{syncEditing();positionCursor()});
art.addEventListener('blur',positionCursor);
art.addEventListener('keydown',event=>{
 if(!editing)return;
 const moves={ArrowLeft:[-0.025,0],ArrowRight:[0.025,0],ArrowUp:[0,-0.025],ArrowDown:[0,0.025]};
 if(moves[event.key]){
  event.preventDefault();
  const from=[cursorX,cursorY];
  cursorX=Math.max(.04,Math.min(.96,cursorX+moves[event.key][0]));
  cursorY=Math.max(.04,Math.min(.96,cursorY+moves[event.key][1]));
  positionCursor();
  if(event.shiftKey)stroke(from,[cursorX,cursorY]);
  else announce(positionAnnouncement());
 }else if(event.key==='Enter'||event.key===' '||event.key==='Spacebar'){
  event.preventDefault();stroke([cursorX,cursorY],[cursorX,cursorY]);
 }else if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='z'){
  event.preventDefault();$('undoCut').click();announce($('undoCut').textContent);
 }else if(event.key==='Escape'){
  event.preventDefault();$('doneCut').click();origin?.focus();
 }
});
$('doneCut').addEventListener('click',()=>queueMicrotask(()=>{syncEditing();origin?.focus()}));
$('undoCut').addEventListener('click',()=>queueMicrotask(()=>{updateDescription();announce($('undoCut').textContent)}));
for(const id of ['eraseCut','restoreCut'])$(id).addEventListener('click',()=>queueMicrotask(()=>{
 syncEditing();positionCursor();if(editing){art.focus();announce(cutHelp.textContent)}
}));
document.addEventListener('input',event=>{
 if(event.target.matches('#name,#petName,#brush'))queueMicrotask(()=>{updateDescription();positionCursor()});
});
document.addEventListener('change',()=>queueMicrotask(()=>{syncEditing();updateDescription();positionCursor()}));
document.addEventListener('click',event=>{
 if(event.target!==art)queueMicrotask(()=>{syncEditing();updateDescription();positionCursor()});
});
new MutationObserver(()=>queueMicrotask(updateDescription)).observe($('swatches'),{childList:true,subtree:true,attributes:true});
let statusVersion=0;
new MutationObserver(()=>{statusVersion++}).observe(message,{childList:true,subtree:true,characterData:true});
function monitorFile(input,ready){
 input.setAttribute('aria-invalid','false');
 const version=statusVersion;
 const finish=()=>{
  if(input.value){
   requestAnimationFrame(finish);
   return;
  }
  const changed=statusVersion>version,success=ready();
  if(changed&&!success){
   input.setAttribute('aria-invalid','true');
   message.focus();
  }else{
   input.removeAttribute('aria-invalid');
   const target=success&&!success.disabled?success:$('selffile');
   target.focus();
  }
 };
 requestAnimationFrame(finish);
}
function readyPet(){return $('autoCut').disabled?null:$('autoCut')}
function readySelf(){return $('download').disabled?null:$('download')}
for(const [id,ready] of [['petfile',readyPet],['selffile',readySelf]])$(id).addEventListener('change',()=>monitorFile($(id),ready));
// A photo picked while the page was still starting had no listener yet. Hand it over now.
for(const id of ['petfile','selffile'])if($(id).files.length)$(id).dispatchEvent(new Event('change',{bubbles:true}));
$('openCamera').addEventListener('click',()=>{
 const check=()=>{
  if(!$('takeCamera').hidden){$('takeCamera').focus();announce(strings().camera);return}
  if(!$('openCamera').disabled){message.focus();return}
  requestAnimationFrame(check);
 };
 requestAnimationFrame(check);
});
$('closeCamera').addEventListener('click',()=>queueMicrotask(()=>{$('openCamera').focus();announce($('openCamera').textContent)}));
$('takeCamera').addEventListener('click',()=>queueMicrotask(()=>{
 message.textContent=strings().photo;
 (readySelf()||$('selffile')).focus();
}));
addEventListener('resize',positionCursor);
new MutationObserver(()=>{
 updateLocalizedCopy();
}).observe(document.documentElement,{attributeFilter:['lang']});
cutHelp.textContent=strings().cut;
$('cameraView').setAttribute('aria-label',strings().camera);
art.removeAttribute('aria-label');
art.setAttribute('role','img');
syncEditing();
positionCursor();
const stateKey='catnamed-dog:atelier-navigation:v2',stateDatabase='catnamed-dog-atelier-state',stateStore='snapshots';
let navigationPending=false;
function openStateDatabase(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(stateDatabase,1);
  request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(stateStore))request.result.createObjectStore(stateStore)};
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
async function saveSnapshot(token,state){
 const db=await openStateDatabase();
 await new Promise((resolve,reject)=>{
  const transaction=db.transaction(stateStore,'readwrite');
  transaction.objectStore(stateStore).put({createdAt:Date.now(),state},token);
  transaction.oncomplete=()=>{db.close();resolve()};
  transaction.onerror=()=>{db.close();reject(transaction.error)};
  transaction.onabort=()=>{db.close();reject(transaction.error)};
 });
}
async function removeSnapshot(token){
 const db=await openStateDatabase();
 await new Promise((resolve,reject)=>{
  const transaction=db.transaction(stateStore,'readwrite');
  transaction.objectStore(stateStore).delete(token);
  transaction.oncomplete=()=>{db.close();resolve()};
  transaction.onerror=()=>{db.close();reject(transaction.error)};
  transaction.onabort=()=>{db.close();reject(transaction.error)};
 });
}
async function takeSnapshot(token){
 const db=await openStateDatabase();
 return new Promise((resolve,reject)=>{
  const transaction=db.transaction(stateStore,'readwrite'),store=transaction.objectStore(stateStore),request=store.get(token);
  let record=null;
  request.onsuccess=()=>{record=request.result;store.delete(token)};
  transaction.oncomplete=()=>{db.close();record?resolve(record.state):reject(Error('Atelier snapshot missing'))};
  transaction.onerror=()=>{db.close();reject(transaction.error)};
  transaction.onabort=()=>{db.close();reject(transaction.error)};
 });
}
document.addEventListener('click',async event=>{
 const link=event.target.closest?.('.cnd-language-picker a[href]');
 if(!link||event.defaultPrevented||link.hasAttribute('data-lang')||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(navigationPending)return;
 navigationPending=true;
 let token=null;
 try{
  const state=await window.CoutureAtelierState.snapshot();
  token=crypto.randomUUID();
  await saveSnapshot(token,state);
  sessionStorage.setItem(stateKey,token);
  const destination=new URL(link.href,location.href);
  if(location.hostname==='127.0.0.1'||location.hostname==='localhost')location.assign(destination.pathname+destination.search+destination.hash);
  else location.assign(destination.href);
 }catch(error){
  if(token)await removeSnapshot(token).catch(removeError=>console.warn('Atelier snapshot cleanup failed.',removeError));
  navigationPending=false;
  console.warn('Atelier state could not be preserved.',error);
  message.textContent=strings().saveError;message.focus();
 }
});
async function restoreNavigationState(){
 let token=null,interrupted=false;
 // A failed restore is an accessible status, not a modal. Never steal focus
 // if the visitor has already interacted or left while private state was loading.
 const interrupt=()=>{interrupted=true};
 const events=['pointerdown','keydown','pagehide'];
 const unwatch=()=>events.forEach(type=>window.removeEventListener(type,interrupt,true));
 try{
  token=sessionStorage.getItem(stateKey);
  if(!token)return;
  events.forEach(type=>window.addEventListener(type,interrupt,{capture:true,once:true}));
  sessionStorage.removeItem(stateKey);
  await window.CoutureAtelierState.restore(await takeSnapshot(token));
  syncEditing();updateDescription();
 }catch(error){
  console.warn('Atelier state could not be restored.',error);
  message.textContent=strings().restoreError;
  if(!interrupted){
   message.focus();
   // IndexedDB can finish before navigation has settled. A browser's initial
   // focus restoration may override that early focus; retry after page load
   // and its event task, but only if the visitor has not interacted.
   if(document.readyState!=='complete')await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
   await new Promise(resolve=>setTimeout(resolve,0));
   const active=document.activeElement;
   if(!interrupted&&(!active||active===document.body||active===document.documentElement))message.focus();
  }
 }finally{unwatch()}
}
void restoreNavigationState();
})();
/* Direct positioning draft. Append to majlis/accessibility.js at da9a4afd. */
(()=>{
'use strict';
const art=document.getElementById('art'),$=id=>document.getElementById(id);
if(!art||!$('pick')||!$('poseTarget')||art.dataset.directPositioning==='true')return;
art.dataset.directPositioning='true';
const copy={
en:['Touch drag','Done dragging','Drag a visible piece or portrait subject. On touchscreens, turn on Touch drag first. The sliders also work with a keyboard.','Touch dragging is on. Turn it off to scroll over the portrait.'],
ar:['حرّك بالسحب','خلصت التحريك','اسحب القطعة الظاهرة أو أحد عناصر الصورة. بالجوال شغّل التحريك بالسحب أول. وتقدر تستخدم المؤشرات بلوحة المفاتيح.','التحريك بالسحب شغّال. طفّه إذا تبي تمرّر الصفحة فوق الصورة.'],
cs:['Přesouvat dotykem','Dokončit přesouvání','Přetáhněte viditelný doplněk nebo postavu. Na dotykové obrazovce nejprve zapněte přesouvání. Posuvníky fungují i s klávesnicí.','Přesouvání dotykem je zapnuté. Vypněte je, chcete-li přes portrét posouvat stránku.'],
es:['Arrastrar con el dedo','Terminar de arrastrar','Arrastra una pieza visible o a un participante del retrato. En pantallas táctiles, activa primero el arrastre. También puedes usar los deslizadores con el teclado.','Arrastre táctil activado. Desactívalo para desplazarte por la página sobre el retrato.'],
fr:['Déplacer au toucher','Terminer le déplacement','Faites glisser une pièce visible ou un sujet du portrait. Sur écran tactile, activez d’abord le déplacement. Les curseurs sont également utilisables au clavier.','Déplacement tactile activé. Désactivez-le pour faire défiler la page sur le portrait.'],
hi:['छूकर खिसकाएँ','खिसकाना पूरा','दिख रहे कपड़े, गहने या व्यक्ति को खींचें। टचस्क्रीन पर पहले यह मोड चालू करें। स्लाइडर कीबोर्ड से भी चलते हैं।','छूकर खिसकाने का मोड चालू है। चित्र के ऊपर से पेज स्क्रॉल करने के लिए इसे बंद करें।'],
it:['Sposta con il tocco','Termina lo spostamento','Trascina un accessorio visibile o un soggetto del ritratto. Sul touchscreen attiva prima lo spostamento. I cursori funzionano anche con la tastiera.','Spostamento tattile attivo. Disattivalo per scorrere la pagina sopra il ritratto.'],
pt:['Arrastar com o dedo','Concluir arraste','Arraste uma peça visível ou um participante do retrato. Na tela sensível ao toque, ative primeiro o arraste. Os controles deslizantes também funcionam pelo teclado.','Arraste por toque ativo. Desative para rolar a página sobre o retrato.'],
ru:['Перемещение касанием','Завершить перемещение','Перетащите видимый аксессуар или участника портрета. На сенсорном экране сначала включите этот режим. Ползунки доступны и с клавиатуры.','Перемещение касанием включено. Отключите его, чтобы прокручивать страницу над портретом.'],
ur:['چھو کر کھینچیں','کھینچنا مکمل','نظر آنے والی چیز یا تصویر کے کسی کردار کو کھینچیں۔ ٹچ اسکرین پر پہلے یہ موڈ فعال کریں۔ سلائیڈر کی بورڈ سے بھی کام کرتے ہیں۔','چھو کر کھینچنے کا موڈ فعال ہے۔ تصویر کے اوپر سے صفحہ اسکرول کرنے کے لیے اسے بند کریں۔'],
tr:['Dokunarak sürükle','Sürüklemeyi bitir','Görünen bir aksesuarı veya portredeki bir kişiyi sürükleyin. Dokunmatik ekranda önce bu modu açın. Kaydırıcılar klavyeyle de çalışır.','Dokunarak sürükleme açık. Portre üzerinde sayfayı kaydırmak için kapatın.'],
'zh-hans':['触摸拖动','结束拖动','拖动可见的饰品或肖像中的对象。使用触摸屏时，请先开启触摸拖动。滑块也支持键盘操作。','触摸拖动已开启。若要在肖像上滚动页面，请关闭此模式。'],
'zh-hant':['觸控拖曳','結束拖曳','拖曳可見的配件或肖像中的對象。使用觸控螢幕時，請先開啟觸控拖曳。滑桿也支援鍵盤操作。','觸控拖曳已開啟。若要在肖像上捲動頁面，請關閉此模式。'],
ja:['タッチで移動','移動を終了','表示中の小物や人物をドラッグします。タッチ画面では先に移動モードをオンにしてください。スライダーはキーボードでも操作できます。','タッチ移動がオンです。絵の上でページをスクロールするにはオフにします。'],
ko:['터치로 이동','이동 마치기','보이는 장식이나 초상화 속 대상을 끌어 이동하세요. 터치 화면에서는 먼저 이동 모드를 켜세요. 슬라이더는 키보드로도 조작할 수 있습니다.','터치 이동 모드가 켜져 있습니다. 그림 위에서 페이지를 스크롤하려면 끄세요.'],
de:['Per Berührung ziehen','Ziehen beenden','Ziehen Sie ein sichtbares Accessoire oder eine Person im Porträt. Auf Touchscreens zuerst den Ziehmodus aktivieren. Die Regler lassen sich auch per Tastatur bedienen.','Touch-Ziehen ist aktiv. Zum Scrollen über dem Porträt ausschalten.'],
fa:['جابه‌جایی با لمس','پایان جابه‌جایی','یک اکسسوری یا سوژهٔ قابل مشاهده در تصویر را بکشید. روی صفحهٔ لمسی ابتدا حالت جابه‌جایی را فعال کنید. لغزنده‌ها با صفحه‌کلید هم کار می‌کنند.','حالت جابه‌جایی لمسی فعال است. برای پیمایش صفحه روی تصویر آن را خاموش کنید.'],
la:['Trahe tactu','Trahere desine','Ornamentum visibile aut figuram in imagine trahe. Si velum tactu regitur, hunc modum prius elige. Regulae etiam clavibus moventur.','Modus tactus valet. Eum claude ut pagina supra imaginem volvatur.'],
eo:['Treni per tuŝo','Fini trenadon','Trenu videblan akcesoraĵon aŭ figuron en la portreto. Sur tuŝekrano unue aktivigu la trenadon. La glitiloj ankaŭ funkcias per klavaro.','Tuŝa trenado estas aktiva. Malaktivigu ĝin por rulumi la paĝon super la portreto.'],
tok:['o tawa e ijo kepeken luka','o pini e tawa','o tawa e len anu e sijelo lon sitelen. ilo lukin li jo e luka la o open e nasin ni. ilo sitelen kin li ken tawa e ijo.','nasin tawa luka li open. o pini ona tawa ni: sina ken tawa e lipu.']
};
const lang=()=>{const root=document.documentElement;const reading=(root.dataset.reading||'').toLowerCase(),native=root.lang.toLowerCase();return Object.hasOwn(copy,reading)?reading:Object.hasOwn(copy,native)?native:Object.hasOwn(copy,native.split('-')[0])?native.split('-')[0]:'en'};
const words=()=>copy[lang()];
const button=document.createElement('button');button.type='button';button.id='touch-drag';button.setAttribute('aria-controls','art');button.setAttribute('aria-describedby','direct-drag-help');button.setAttribute('aria-pressed','false');
const help=document.createElement('p');help.id='direct-drag-help';help.className='muted';
const stage=art.closest('.stage');stage.querySelector('.stage-tools').append(button);art.after(help);
let touchMode=false,drag=null,ignoreClickUntil=0,pendingFrame=0;
function scheduleRefresh(){if(!pendingFrame)pendingFrame=requestAnimationFrame(()=>{pendingFrame=0;refresh()})}
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const roundedValue=(v)=>Math.round(v);
function available(){return !crop&&!marks&&!pinMode&&!!assets.catalog&&!!assets.dog&&(mode==='both'||(!(mode==='dog'&&classic)&&!!anchorTarget&&(mode!=='guest'||!!subjects())))}
function cancelIfUnavailable(){if(drag&&(!available()||mode!==drag.mode||(drag.kind==='piece'&&current()!==drag.fit)))finish(true)}
function sync(){
 cancelIfUnavailable();
 const enabled=available();
 if(!enabled)touchMode=false;
 button.disabled=!enabled;button.hidden=mode==='dog'&&classic;
 button.setAttribute('aria-pressed',String(touchMode));
 button.textContent=words()[touchMode?1:0];
 const code=lang(),tag=code==='zh-hans'?'zh-Hans':code==='zh-hant'?'zh-Hant':code;
 for(const el of [button,help]){el.lang=tag;el.dir=['ar','ur','fa'].includes(code)?'rtl':'ltr'}
 // While the wardrobe is loading the tip is already shown, so nothing jumps when it arrives.
 help.hidden=(!enabled&&!!assets.catalog)||button.hidden;help.textContent=words()[touchMode?3:2];
 art.dataset.directAvailable=String(enabled);
 art.dataset.directDrag=String(enabled&&touchMode);
}
button.addEventListener('click',()=>{if(!available())return;touchMode=!touchMode;sync()});
function canvasPoint(e){
 const b=art.getBoundingClientRect(),sx=b.width/(art.offsetWidth||b.width),sy=b.height/(art.offsetHeight||b.height);
 const rw=art.clientWidth*sx,rh=art.clientHeight*sy;
 if(!rw||!rh)return null;
 return [(e.clientX-b.left-art.clientLeft*sx)*W/rw,(e.clientY-b.top-art.clientTop*sy)*H/rh];
}
const rotate=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
function boxContains(pt,cx,cy,width,height,angle,pad=0){
 const [x,y]=rotate(pt[0]-cx,pt[1]-cy,-angle);
 return Math.abs(x)<=width/2+pad&&Math.abs(y)<=height/2+pad;
}
function pieceAt(pt,f,box){
 const [x,y,w,h]=box;
 const side=f.angle!=='front';
 for(const k of ['kohl','tiara','pearls','cape']){
  if(!f.on[k])continue;
  const [u,v,s,r]=f.fit[k],cx=x+w*u/100,cy=y+h*v/100,p=piece(k,f);
  if(!p||!p.width||!p.height)continue;
  if(k==='kohl'){
   const reference=presetFor(f,f===fitDog?'cat':guestKind).kohl;
   const radius=reference[2]*.32*w/100;
   const single=side&&mode==='guest'&&guestKind==='upload'&&!f.landmarks?.paired;
   const nominal=clamp(reference[2],5,119);
   const factor=s<=nominal?.16+.84*s/nominal:1+.48*(s-nominal)/(120-nominal);
   const ww=radius*(single?1.6:1.25)*factor;
   const src=f.selected.kohl<6?eyePair(p):[p,p],axis=reference[3]*Math.PI/180;
   const halo=f.selected.kohl>=15&&f.selected.kohl<20;
   for(const sign of single?[0]:[-1,1]){
    const im=src[sign===1||(sign===0&&f.angle==='right')?1:0];
    const hh=ww*im.height/im.width*(halo?1:.85),shift=rotate(0,-(halo?radius*.28:h*.01),r*Math.PI/180);
    if(boxContains(pt,cx+sign*radius*Math.cos(axis)+shift[0],cy+sign*radius*Math.sin(axis)+shift[1],ww,hh,r*Math.PI/180,18))return k;
   }
  }else{
   const stretch=k==='cape'?(f.drape||1):k==='pearls'?(f.selected.pearls>=10?(side?.45:.58):(side?.65:1)):(side?.91:1);
   const ww=w*s/100,hh=ww*p.height/p.width*stretch;
   if(k==='cape'&&(pt[0]<x||pt[0]>x+w||pt[1]<y||pt[1]>y+h))continue;
   if(boxContains(pt,cx,cy,ww,hh,r*Math.PI/180,12))return k;
  }
 }
 return null;
}
function boothAt(pt){
 if(pt[0]<32||pt[0]>1168||pt[1]<104||pt[1]>1296)return null;
 for(const [key,im,rect,cover] of [
  ['dog',catImage(classic?'front':fitDog.angle,true),[-256,-349,512,698],false],
  ['guest',includeGuest?subjects(true):null,[-270,-345,540,690],false],
  ['self',self,[-568,-596,1136,1192],true]
 ]){
  if(!im)continue;
  const p=pose[key],scale=p.s/100;
  const [bx,by,bw,bh]=frame(im,...rect,cover);
  const center=rotate((bx+bw/2)*scale,(by+bh/2)*scale,p.r*Math.PI/180);
  if(boxContains(pt,W*p.x/100+center[0],104+1192*p.y/100+center[1],bw*scale,bh*scale,p.r*Math.PI/180))return key;
 }
 return null;
}
function reflect(d){
 if(d.kind==='piece'){$('x').value=d.values[0];$('y').value=d.values[1]}
 else{$('px').value=d.values.x;$('py').value=d.values.y}
}
function finish(cancel=false){
 if(!drag)return;
 const d=drag;drag=null;
 if(pendingFrame){cancelAnimationFrame(pendingFrame);pendingFrame=0}
 const same=mode===d.mode&&(d.kind==='booth'||current()===d.fit);
 if(cancel&&same){
  if(d.kind==='piece'){d.values[0]=d.startX;d.values[1]=d.startY}
  else{d.values.x=d.startX;d.values.y=d.startY}
 }
 if(same){reflect(d);refresh()}
 if(d.changed)ignoreClickUntil=performance.now()+500;
 if(art.hasPointerCapture?.(d.id))art.releasePointerCapture(d.id);
 delete art.dataset.dragging;
}
art.addEventListener('pointerdown',e=>{
 if(drag||!e.isPrimary||e.button!==0||!available()||(e.pointerType==='touch'&&!touchMode))return;
 const pt=canvasPoint(e);if(!pt)return;
 if(mode==='both'){
  const key=boothAt(pt);if(!key)return;
  $('poseTarget').value=key;defaultPose();
  const v=pose[key];drag={kind:'booth',mode,key,values:v,startX:v.x,startY:v.y,pt,w:W,h:1192,id:e.pointerId};
 }else{
  const fit=current(),box=anchorTarget.slice(),key=pieceAt(pt,fit,box);if(!key)return;
  $('pick').value=key;controls();
  const v=fit.fit[key];drag={kind:'piece',mode,key,fit,values:v,startX:v[0],startY:v[1],pt,w:box[2],h:box[3],id:e.pointerId};
 }
 e.preventDefault();art.setPointerCapture(e.pointerId);art.dataset.dragging='true';
});
art.addEventListener('pointermove',e=>{
 const d=drag;if(!d||e.pointerId!==d.id)return;
 cancelIfUnavailable();if(!drag)return;
 const pt=canvasPoint(e);if(!pt)return;
 e.preventDefault();
 const dx=(pt[0]-d.pt[0])*100/d.w,dy=(pt[1]-d.pt[1])*100/d.h;
 if(!d.changed&&Math.hypot(dx,dy)<.5)return;
 d.changed=true;
 const x=roundedValue(clamp(d.startX+dx,0,100)),y=roundedValue(clamp(d.startY+dy,0,d.kind==='booth'?110:100));
 if(d.kind==='piece'){d.values[0]=x;d.values[1]=y}else{d.values.x=x;d.values.y=y}
 reflect(d);scheduleRefresh();
});
art.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId)finish()});
art.addEventListener('pointercancel',e=>{if(drag?.id===e.pointerId)finish(true)});
art.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)finish(true)});
art.addEventListener('click',e=>{if(performance.now()<ignoreClickUntil){e.preventDefault();e.stopImmediatePropagation();ignoreClickUntil=0}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drag){e.preventDefault();finish(true)}});
document.addEventListener('click',e=>{if(e.target!==art&&drag)finish(true);},true);
document.addEventListener('click',e=>{if(e.target!==art)queueMicrotask(sync)});
document.addEventListener('change',()=>{if(drag)finish(true)},true);
document.addEventListener('change',()=>queueMicrotask(sync));
new MutationObserver(sync).observe(document.documentElement,{attributeFilter:['lang','data-reading']});
new MutationObserver(sync).observe($('swatches'),{childList:true,subtree:true});
window.addEventListener('pagehide',()=>finish(true));
sync();
})();


/* Optional original Atelier background music. Explicit playback only; no storage or remote requests. */
(()=>{
'use strict';
const art=document.getElementById('art'),stage=art?.closest('.stage');if(!stage||document.getElementById('atelier-music'))return;
const copy={"en":["Background music (optional)","Off when the page opens. Play or pause as you like while styling."],"ar":["موسيقى خلفية (اختياري)","تكون مطفّية أول ما تفتح الصفحة. شغّلها ووقّفها على راحتك وأنت تنسّق."],"es":["Música de fondo (opcional)","Está desactivada al abrir la página. Reprodúcela o páusala cuando quieras mientras diseñas."],"fr":["Musique de fond (facultative)","Désactivée à l’ouverture de la page. Lancez-la ou mettez-la en pause pendant vos créations."],"it":["Musica di sottofondo (facoltativa)","È disattivata all’apertura della pagina. Riproducila o mettila in pausa mentre crei."],"pt":["Música de fundo (opcional)","Começa desligada. Reproduza ou pause à vontade enquanto cria."],"de":["Hintergrundmusik (optional)","Beim Öffnen der Seite ausgeschaltet. Beim Gestalten nach Belieben abspielen oder pausieren."],"cs":["Hudba na pozadí (volitelné)","Při otevření stránky je vypnutá. Při úpravách ji kdykoli spusťte nebo pozastavte."],"hi":["पृष्ठभूमि संगीत (वैकल्पिक)","पेज खुलने पर संगीत बंद रहता है। सजाते समय जब चाहें चलाएँ या रोकें।"],"ur":["پس منظر کی موسیقی (اختیاری)","صفحہ کھولنے پر موسیقی بند رہتی ہے۔ سجاتے وقت جب چاہیں چلائیں یا روک دیں۔"],"ru":["Фоновая музыка (необязательно)","При открытии страницы выключена. Включайте и ставьте на паузу во время примерки."],"tr":["Arka plan müziği (isteğe bağlı)","Sayfa açıldığında kapalıdır. Tasarım yaparken dilediğiniz zaman oynatın veya duraklatın."],"fa":["موسیقی پس‌زمینه (اختیاری)","با باز کردن صفحه خاموش است. هنگام طراحی هر وقت خواستید آن را پخش یا متوقف کنید."],"ja":["BGM（任意）","最初はオフです。スタイリング中にお好きなタイミングで再生・一時停止できます。"],"ko":["배경 음악(선택 사항)","페이지를 열면 꺼져 있습니다. 꾸미는 동안 원하는 때에 재생하거나 일시 정지하세요."],"zh-hans":["背景音乐（可选）","打开页面时默认关闭。搭配造型时，可以随时播放或暂停。"],"zh-hant":["背景音樂（選用）","開啟頁面時預設關閉。搭配造型時，可以隨時播放或暫停。"],"eo":["Fona muziko (laŭvola)","Komence ĝi estas malŝaltita. Ludigu aŭ paŭzigu ĝin laŭvole dum vi ornamas."],"la":["Musica submissa (ad libitum)","In principio tacet. Dum ornas, musicam pro libitu incipe vel siste."],"tok":["kalama musi (sina wile la)","sina open e lipu la, kalama musi li ala. sina pona e sitelen la, sina ken open e kalama musi anu pini e ona."]};
const language=()=>{const root=document.documentElement,reading=(root.dataset.reading||'').toLowerCase(),native=root.lang.toLowerCase();return Object.hasOwn(copy,reading)?reading:Object.hasOwn(copy,native)?native:Object.hasOwn(copy,native.split('-')[0])?native.split('-')[0]:'en'};
const group=document.createElement('div'),title=document.createElement('p'),help=document.createElement('p'),audio=document.createElement('audio');
group.id='atelier-music';group.className='atelier-music';group.setAttribute('role','group');group.setAttribute('aria-labelledby','atelier-music-title');title.id='atelier-music-title';title.className='atelier-music-title';help.id='atelier-music-help';help.className='muted';audio.id='atelier-music-player';audio.controls=true;audio.preload='none';audio.loop=true;audio.volume=.25;audio.src='/assets/atelier/a-visit-to-her-ladyship.mp3';audio.setAttribute('aria-labelledby',title.id);audio.setAttribute('aria-describedby',help.id);
group.append(title,audio,help);stage.append(group);
let currentLanguage='';function sync(){const code=language();if(currentLanguage&&code!==currentLanguage)audio.pause();currentLanguage=code;group.lang=code==='zh-hans'?'zh-Hans':code==='zh-hant'?'zh-Hant':code;group.dir=['ar','ur','fa'].includes(code)?'rtl':'ltr';title.textContent=copy[code][0];help.textContent=copy[code][1]}
new MutationObserver(sync).observe(document.documentElement,{attributeFilter:['lang','data-reading']});window.addEventListener('pagehide',()=>audio.pause());document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()});sync();
})();
