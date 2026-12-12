/* Language lab and portrait links. */
(()=>{
'use strict';
const root=document.documentElement, lang=root.lang.split('-')[0];
if(document.querySelector('.lab-destination'))return;
delete root.dataset.edition;
try{
 if(document.cookie.split('; ').some(v=>v.startsWith('cnd-edition=')))document.cookie='cnd-edition=; Domain=catnamed.dog; Path=/; Max-Age=0; SameSite=Lax; Secure';
 localStorage.removeItem('cnd-edition');
}catch{}
function el(tag,txt,cls){const x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x}
const style=el('link');style.rel='stylesheet';style.href='/locale/editions.css?v=lab1';
document.head.append(style);
const words={"en":"Language Lab|Page languages|Translation previews|Partial translations|Playful readings|Words and scripts|She is a cat named Dog.|See what happens to one sentence as it travels between languages, scripts and codes.|Try another reading|Read the homepage|Compare translations|Play with Daniel and Dog|Single word or symbol|A writing sample is still in progress.|Back to the site","ar":"مختبر اللغات|لغات الموقع|ترجمات تجريبية|ترجمات جزئية|قراءات للوناسة|كلمات وخطوط|هي قطوة واسمها دوغ.|شوفوا وش يصير لهالجملة لا تنقّلت بين اللغات والخطوط والرموز.|جرّبوا قراءة ثانية|اقرؤوا الصفحة الرئيسية|قارنوا الترجمات|العبوا مع دانيال ودوغ|كلمة أو رمز واحد|عيّنة الخط للحين قيد الإعداد.|الرجوع للموقع","es":"Laboratorio de idiomas|Idiomas del sitio|Traducciones de prueba|Traducciones parciales|Lecturas divertidas|Palabras y escrituras|Es una gata llamada Dog.|Descubre cómo cambia una frase al pasar de un idioma, una escritura o un código a otro.|Prueba otra lectura|Leer la portada|Comparar traducciones|Jugar con Daniel y Dog|Una palabra o símbolo|Estamos preparando una muestra de escritura.|Volver al sitio","fr":"Laboratoire de langues|Langues du site|Traductions à l’essai|Traductions partielles|Lectures ludiques|Mots et écritures|C’est une chatte qui s’appelle Dog.|Découvrez comment une phrase se transforme au fil des langues, des écritures et des codes.|Essayer une autre lecture|Lire la page d’accueil|Comparer les traductions|Jouer avec Daniel et Dog|Un mot ou un symbole|L’exemple d’écriture est en préparation.|Retour au site","it":"Laboratorio linguistico|Lingue del sito|Traduzioni in prova|Traduzioni parziali|Letture per gioco|Parole e scritture|È una gatta di nome Dog.|Scopri come cambia una frase passando da una lingua, una scrittura o un codice all’altro.|Prova un’altra lettura|Leggi la pagina iniziale|Confronta le traduzioni|Gioca con Daniel e Dog|Una parola o un simbolo|Stiamo preparando un esempio di scrittura.|Torna al sito","pt":"Laboratório de idiomas|Idiomas do site|Traduções em teste|Traduções parciais|Leituras divertidas|Palavras e escritas|Ela é uma gata chamada Dog.|Veja como uma frase muda ao passar por diferentes idiomas, escritas e códigos.|Experimente outra leitura|Ler a página inicial|Comparar traduções|Brincar com Daniel e Dog|Uma palavra ou símbolo|A amostra de escrita está em preparação.|Voltar ao site","cs":"Jazyková laboratoř|Jazyky webu|Zkušební překlady|Částečné překlady|Hravé čtení|Slova a písma|Je to kočka jménem Dog.|Podívejte se, jak se jedna věta mění v různých jazycích, písmech a kódech.|Zkusit jinou verzi|Číst úvodní stránku|Porovnat překlady|Hrát si s Danielem a Dog|Jedno slovo nebo znak|Ukázku písma připravujeme.|Zpět na web","hi":"भाषा प्रयोगशाला|साइट की भाषाएँ|अनुवाद के मसौदे|आंशिक अनुवाद|मज़ेदार रूप|शब्द और लिपियाँ|वह एक बिल्ली है जिसका नाम डॉग है।|देखिए, एक ही वाक्य अलग-अलग भाषाओं, लिपियों और कोड में कैसे बदलता है।|दूसरा रूप आज़माएँ|मुखपृष्ठ पढ़ें|अनुवादों की तुलना करें|डैनियल और डॉग के साथ खेलें|एक शब्द या चिह्न|लिपि का नमूना तैयार हो रहा है।|साइट पर वापस जाएँ","ur":"زبانوں کی تجربہ گاہ|ویب سائٹ کی زبانیں|آزمائشی تراجم|جزوی تراجم|دلچسپ انداز|الفاظ اور رسم الخط|وہ ایک بلی ہے جس کا نام ڈاگ ہے۔|دیکھیے کہ ایک ہی جملہ مختلف زبانوں، رسم الخط اور کوڈ میں کیسے بدلتا ہے۔|کوئی اور انداز آزمائیں|مرکزی صفحہ پڑھیں|تراجم کا موازنہ کریں|ڈینیئل اور ڈاگ کے ساتھ کھیلیں|ایک لفظ یا علامت|رسم الخط کا نمونہ تیار ہو رہا ہے۔|سائٹ پر واپس جائیں","ru":"Языковая лаборатория|Языки сайта|Черновые переводы|Частичные переводы|Языковые игры|Слова и письменность|Это кошка по имени Дог.|Посмотрите, как меняется одна фраза в разных языках, системах письма и кодах.|Выбрать другой вариант|Читать главную страницу|Сравнить переводы|Поиграть с Даниэлем и Дог|Одно слово или символ|Образец письма готовится.|Вернуться на сайт","tr":"Dil laboratuvarı|Site dilleri|Çeviri önizlemeleri|Kısmi çeviriler|Eğlenceli okumalar|Sözcükler ve yazılar|O, Dog adında bir kedi.|Bir cümlenin farklı dillerde, yazılarda ve kodlarda nasıl değiştiğini keşfet.|Başka bir seçenek dene|Ana sayfayı oku|Çevirileri karşılaştır|Daniel ve Dog ile oyna|Tek sözcük veya işaret|Yazı örneği hazırlanıyor.|Siteye dön"},entries=[["zh-Hans","简体中文","她是一只名叫 Dog 的猫。"],["zh-Hant","繁體中文","她是一隻名叫 Dog 的貓。"],["ja","日本語","ドッグという名前の猫です。"],["ko","한국어","이름이 도그인 고양이예요."],["de","Deutsch","Sie ist eine Katze namens Dog."],["tr","Türkçe","O, Dog adında bir kedi."],["fa","فارسی","او گربه‌ای به نام داگ است."],["la","Latina","Fēlēs est. Nōmen eī est Dog."],["egy","Ancient Egyptian","𓃠"],["eo","Esperanto","Ŝi estas kato nomata Dog."],["tok","Toki Pona","ona li soweli suwi li jo e nimi To."],["wak","Wakandan","Archive of the little queen"],["tlh","Klingon","vIghro'"],["sjn","Sindarin","miog"],["aure","Aurebesh","DOG"],["hvy","High Valyrian","kēli"],["meow","Meow (Native)","Mrrp? Meow. Meeeow!"],["pirate","Pirate English","Aye, she be a cat. Captain Dog to ye."],["bard","Shakespearean English","A cat she is, though Dog be her name."],["non","Old Norse","Kǫttr"],["binary","Binary",""],["morse","Morse code",""],["emoji","Emoji","🐈 🏷️ 🐕"],["lol","LOLcat","I iz cat. Mai name iz Dog."]];
const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,?!',key='.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. ----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----. .-.-.- --..-- ..--.. -.-.--'.split(' ');
function play(id,s){
 if(id==='binary')return Array.from(new TextEncoder().encode(s),b=>b.toString(2).padStart(8,'0')).join(' ');
 if(id==='morse')return Array.from(s.toUpperCase(),ch=>ch===' '?'/':key[abc.indexOf(ch)]||'['+ch+']').join(' ');
 if(id==='meow')return s.replace(/[A-Za-z]+/g,w=>w==='Dog'?'Mrrp':w.length<=2?'mi':w.length<6?'meow':'mrrroow');
 const rules={pirate:{my:'me',you:'ye',your:'yer',the:'the',is:'be',are:'be',yes:'aye',hello:'ahoy',friend:'matey',home:'Home port',room:'cabin',food:'grub',cat:'ship’s cat'},bard:{you:'thou',your:'thy',yours:'thine',has:'hath',does:'doth',before:'ere',now:'this very hour',hello:'well met',room:'chamber',cat:'most noble cat'},lol:{the:'teh',is:'iz',are:'r',please:'plz',your:'ur',you:'u',has:'haz',have:'haz',cat:'kitteh',food:'noms',hello:'oh hai',my:'mah',with:'wif',this:'dis'},emoji:{dog:'🐈',cat:'🐱',food:'🍽️',fish:'🐟',box:'📦',room:'🏠',home:'🏠',camera:'📷',play:'▶️',music:'🎶',eyes:'👀',family:'🌳',math:'🧮',water:'💧',blue:'💙',heart:'❤️',clothes:'👕',photo:'🖼️',catnip:'🌿',paw:'🐾',milk:'🥛',moon:'🌙'}};
 const v=s.replace(/[A-Za-z]+/g,w=>Object.hasOwn(rules[id],w.toLowerCase())?rules[id][w.toLowerCase()]:w);
 return v===s?({pirate:'Ahoy! ',bard:'Hark! ',lol:'O hai! ',emoji:'🐾 '})[id]+s:v;
}
const labRoot=document.getElementById('cnd-lab-page');
const annex=!!labRoot||!!document.getElementById('cnd-extra-nav');
const url=new URL(location.href),site='https://catnamed.dog',labURL=site+'/language-lab/';
const reading=url.searchParams.get('reading');
const local=url.searchParams.get('lang');
const locale=annex&&Object.hasOwn(words,local)?local:root.lang.split('-')[0];
const copy=(words[locale]||words.en).split('|');
const split=id=>['egy','non','tlh','sjn','hvy','aure','wak'].includes(id)?5:['meow','emoji','pirate','morse','binary','lol','bard'].includes(id)?4:['la','tok'].includes(id)?3:2;
const find=id=>entries.find(e=>e[0]===id);
const labLink=(l,id)=>labURL+'?lang='+encodeURIComponent(l)+(id?'&sample='+encodeURIComponent(id):'');
const visit=(base,id)=>{const x=new URL(base,location.href);x.searchParams.set('reading',id);return x.href};
function link(text,href,cls){const a=el('a',text,cls);a.href=href;return a}
if(annex){
 const holder=document.getElementById('cnd-extra-nav');
 const navLang=Object.hasOwn(window.dogHeaders,locale)?locale:'en';
 holder.innerHTML=window.dogHeaders[navLang];
 if(labRoot){
  root.lang=locale;root.dir=['ar','fa','ur'].includes(locale)?'rtl':'ltr';
  document.title=copy[0]+' | catnamed.dog';
  const intro=el('section',null,'study-intro'),sheet=el('section',null,'study-sheet');
  const portrait=el('img');portrait.src='/images/dog.jpg';portrait.alt='Dog';portrait.width=600;portrait.height=750;
  const lead=el('div');lead.append(el('span','catnamed.dog','study-kicker'),el('h1',copy[0]),el('p',copy[7]));
  intro.append(lead,portrait);
  const choose=el('label',copy[8]),select=el('select'),source=el('p',copy[6],'study-source'),output=el('output'),note=el('p'),jump=link(copy[9],site+'/','study-go'),desk=link(copy[10],site+'/translations/'),pair=link(copy[11],site+'/companions/');
  select.id='study-choice';choose.htmlFor=select.id;output.setAttribute('for',select.id);output.setAttribute('aria-live','polite');
  const native=Array.from(holder.querySelectorAll('.cnd-language-picker a')).map(a=>[a.lang.split('-')[0],a.textContent.trim(),words[a.lang.split('-')[0]].split('|')[6]]);
  const options=[...native,...entries];
  for(let n=1;n<=5;n++){
   const group=el('optgroup');group.label=copy[n];
   for(const [id,name] of options.filter(x=>(native.includes(x)?1:split(x[0]))===n))group.append(new Option(name,id));
   select.append(group);
  }
  const render=()=>{
   const [id,name,sample]=options.find(o=>o[0]===select.value);
   const kind=native.some(n=>n[0]===id)?1:split(id);
   output.dir='auto';output.lang=kind===4?'en':id;
   output.textContent=['wak','aure'].includes(id)?'Dog':sample||play(id,'She is a cat named Dog.');
   note.textContent=kind===5?(['wak','aure'].includes(id)?copy[13]:copy[12]):copy[kind];
   jump.hidden=kind===5;
   jump.href=kind===1?site+'/'+(id==='en'?'':id+'/'):visit(site+'/',id);
   desk.href=site+'/translations/'+([1,5].includes(kind)?'':'#'+id);
  };
  const chosen=url.searchParams.get('sample');
  select.value=options.some(o=>o[0]===chosen)?chosen:'tr';
  select.onchange=()=>{render();url.searchParams.set('sample',select.value);history.replaceState(null,'',url)};
  const actions=el('div',null,'study-actions');actions.append(jump,desk,pair);
  sheet.append(source,choose,select,output,note,actions);labRoot.replaceChildren(intro,sheet);render();
 }
}
function install(header){
 const nav=header.querySelector('nav'),picker=header.querySelector('.cnd-language-picker,.locale-picker');
 if(!nav||!picker||nav.querySelector('.lab-destination'))return;
 const menu=picker.querySelector('ul,.locale-options');
 const native=[...menu.querySelectorAll('a[hreflang],a[data-page-lang]')];
 if(!native.length)return;
 const base=native.find(a=>a.lang.startsWith('en'))?.href||location.href;
 const ui=annex?locale:(picker.lang||root.lang).split('-')[0],labels=(!annex&&reading==='tr'?words.tr:words[ui]||words.en).split('|');
 const dest=link(labels[0],labLink(ui,find(reading)?reading:null),'cnd-link lab-destination');
 if(labRoot)dest.setAttribute('aria-current','page');nav.append(dest);
 menu.classList.add('dog-options');
 function row(a){
  if(menu.tagName==='UL'){const li=el('li');li.append(a);return li}return a;
 }
 if(labRoot)for(const a of native){a.href=labLink(a.lang.split('-')[0],url.searchParams.get('sample'))}
 if(annex&&!labRoot)for(const a of native)a.removeAttribute('aria-current');
 const label=n=>{const title=el('span',labels[n],'dog-option-group');const wrap=row(title);wrap.classList.add('dog-group-row');return wrap};
 menu.prepend(label(1));
 for(let n=2;n<=5;n++){
  menu.append(label(n));
  for(const [id,name] of entries.filter(e=>split(e[0])===n)){
   const href=labRoot||n===5?labLink(ui,id):visit(base,id);
   const a=link(name,href,'dog-option');a.dataset.reading=id;a.dir='auto';
   if(n<4)a.lang=id;
   if(n===5&&!labRoot&&location.hostname==='studio.catnamed.dog'){a.target='_blank';a.rel='noopener';a.addEventListener('click',e=>e.stopPropagation())}
   if(reading===id&&!labRoot){
    native.forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');
    const summary=picker.querySelector('summary'),nameNode=summary.querySelector('bdi,span');
    if(nameNode){nameNode.textContent=name;nameNode.lang=id}
    summary.setAttribute('aria-label',labels[1]+' · '+name);
   }
   menu.append(row(a));
  }
 }
 picker.addEventListener('keydown',e=>{if(e.key==='Escape'){picker.open=false;picker.querySelector('summary').focus()}});
 picker.addEventListener('toggle',()=>{if(picker.open)menu.scrollTop=0});
 document.addEventListener('pointerdown',e=>{if(picker.open&&!picker.contains(e.target))picker.open=false});
 if(reading&&location.hostname==='studio.catnamed.dog')for(const a of native){const fresh=a.cloneNode(true);fresh.removeAttribute('data-lang');a.replaceWith(fresh)}
}
document.querySelectorAll('.cnd-header,header.mast').forEach(install);

if(!annex&&find(reading)&&split(reading)!==5&&locale==='en'){
 const [id,title]=find(reading),kind=split(id);
 const notice=el('div',null,'reading-note');
 const original=new URL(location.href);original.searchParams.delete('reading');
 const back=link('English',original.href);
 const badges={tr:'Taslak çeviri · Bazı bölümler İngilizce',de:'Entwurf · Teile auf Englisch',ja:'試訳 · 一部は英語です',ko:'번역 초안 · 일부 영어 포함',fa:'ترجمهٔ آزمایشی · بخشی به انگلیسی',eo:'Malneto · Parte en la angla','zh-Hans':'翻译草稿 · 部分内容为英文','zh-Hant':'翻譯草稿 · 部分內容為英文',la:'Versio imperfecta · Partial',tok:'pali li pini ala · Partial'};
 const status=el('span',title+' · '+(badges[id]||'Playful reading'));
 notice.append(status,back);
 const header=[...document.querySelectorAll('.cnd-header,header.mast')].find(x=>x.getClientRects().length);
 if(header)header.after(notice);
 const stars=new Set(['catnamed.dog','room.catnamed.dog','studio.catnamed.dog']);
 for(const a of document.querySelectorAll('a[href]')){
  if(a===back||a.closest('details.cnd-language-picker,details.locale-picker,.lab-destination,.reading-note')||a.getAttribute('href').startsWith('#'))continue;
  const target=new URL(a.href,location.href);
  if(stars.has(target.hostname)&&target.pathname.endsWith('/')&&!/^\/(language-lab|translations|companions)\//.test(target.pathname))a.href=visit(target,id);
 }
 if(location.hostname==='studio.catnamed.dog')back.addEventListener('click',e=>{
  const base=document.querySelector('.cnd-language-picker a[lang^="en"]');
  if(base&&!e.ctrlKey&&!e.metaKey){e.preventDefault();base.click()}
 });
 function start(data){
  const table=new Map();
  if(data)data.src.forEach((s,i)=>{const text=data.dict[id][i];if(text)table.set(s,text)});
  const playful=kind===4,code=id==='binary'||id==='morse';
  const exclude='script,style,pre code,template,textarea,[contenteditable],input,.dog-options,.cnd-lang,.locale-picker,.reading-note,.lab-destination,.cnd-wordmark,#paw-stage,#paw-error,.token-list,svg,[translate=no],#nav-ar';
  const done=new WeakMap(),clean=s=>s.replace(/\s+/g,' ').trim();
  const convert=s=>table.get(s)||(playful&&/[A-Za-z]/.test(s)&&s!=='Dog'&&s!=='Dog.'&&!/^https?:/.test(s)?play(id,s):'');
  function translate(node){
   const parent=node.parentElement;
   if(!parent||!node.isConnected||parent.closest(exclude)||done.get(node)===node.data)return;
   const s=clean(node.data);if(!s)return;
   if(code&&parent.closest('button,nav,header,summary,option,label,footer,select,a,.label'))return;
   if(playful&&parent.closest('button,select,label,summary,nav,header,footer'))return;
   let v=parent.tagName==='PRE'?node.data.split('\n').map(x=>convert(clean(x))||x).join('\n'):convert(s);
   if(!v||v===s)return;
   if(parent.tagName!=='PRE')v=node.data.replace(node.data.trim(),()=>v);
   done.set(node,v);node.data=v;
   if(!playful&&parent.childElementCount===0){parent.lang=id;if(id==='fa')parent.dir='rtl'}
   if(code)parent.classList.add('reading-code');
   if(playful&&!parent.title)parent.title=s;
  }
  function scan(el){
   if(el.nodeType===3){translate(el);return}
   if(el.nodeType!==1||el.closest(exclude))return;
   const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   while(w.nextNode())translate(w.currentNode);
  }
  if(!playful){
   const h=document.getElementById('hero-title');
   if(h&&table.has('Her name is Dog.')){h.textContent=table.get('Her name is Dog.');h.lang=id}
   if(table.has(document.title))document.title=table.get(document.title);
   if(id==='fa'){const main=document.querySelector('main');if(main)main.dir='rtl'}
   for(const a of document.querySelectorAll('[alt],[aria-label],[placeholder]')){
    if(a.closest(exclude))continue;
    for(const k of ['alt','aria-label','placeholder'])if(table.has(a.getAttribute(k)))a.setAttribute(k,table.get(a.getAttribute(k)));
   }
  }
  scan(document.body);
  new MutationObserver(records=>{
   for(const r of records){if(r.type==='characterData')translate(r.target);else r.addedNodes.forEach(scan)}
  }).observe(document.body,{subtree:true,childList:true,characterData:true});
 }
 if(kind===4)start(null);
 else{
  const script=el('script');script.src='/locale/readings-v1.js';
  script.onload=()=>start(window.cndReadingData);
  script.onerror=()=>{status.textContent='Preview unavailable · English'};
  document.head.append(script);
 }
}
})();