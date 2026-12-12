(()=>{
'use strict';
const $=id=>document.getElementById(id);
const art=$('art'),summary=$('art-summary'),message=$('message'),stageTitle=$('stageTitle'),cutbar=$('cutbar');
if(!art||!summary||!message||!stageTitle||!cutbar)return;
const locale={
 en:{camera:'Camera preview',photo:'Selfie ready. Arrange the portrait or download the signed JPEG.',cut:'Use arrow keys to move the brush. Hold Shift with an arrow, or press Enter or Space, to apply. Control or Command plus Z undoes. Escape finishes.',signature:'Dog’s signature and paw print',position:'Brush position',percent:'percent',preview:'Fitting preview',saveError:'The portrait could not be kept for the language change. Your current page is unchanged; download the JPEG before continuing.',restoreError:'The saved portrait could not be restored. The page remains private and no photo was sent anywhere.'},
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
 cs:'Digitální fikce: líčení, oblečení, parfémy i podpisové efekty Dog jsou jen smyšlené. Na Dog se nic skutečného nepoužívá.',
 es:'Ficción digital: el maquillaje, la ropa, los perfumes y las firmas de Dog son imaginarios; no se le aplica nada real.',
 fr:'Fiction numérique : maquillage, vêtements, parfums et effets de signature de Dog sont imaginaires ; rien de réel ne lui est appliqué.',
 hi:'डिजिटल कल्पना: डॉग के मेकअप, कपड़े, इत्र और हस्ताक्षर सब काल्पनिक हैं; उस पर कुछ भी असली नहीं लगाया जाता।',
 it:'Finzione digitale: trucco, abiti, profumi ed effetti di firma di Dog sono immaginari; non le viene applicato nulla di reale.',
 pt:'Ficção digital: a maquiagem, as roupas, os perfumes e os efeitos da assinatura da Dog são imaginários; nada real é aplicado nela.',
 ru:'Цифровая выдумка: макияж, одежда, духи и подпись Дог существуют только на экране; ничего настоящего на неё не наносят.',
 ur:'ڈیجیٹل افسانہ: ڈاگ کا میک اپ، کپڑے، عطر اور دستخط سب فرضی ہیں؛ اس پر کوئی حقیقی چیز نہیں لگائی جاتی۔'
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
 let token=null;
 try{
  token=sessionStorage.getItem(stateKey);
  if(!token)return;
  sessionStorage.removeItem(stateKey);
  await window.CoutureAtelierState.restore(await takeSnapshot(token));
  syncEditing();updateDescription();
 }catch(error){
  console.warn('Atelier state could not be restored.',error);
  message.textContent=strings().restoreError;message.focus();
 }
}
void restoreNavigationState();
})();
