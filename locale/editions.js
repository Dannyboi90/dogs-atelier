/* Site editions. Leave navigation, gameplay and the portrait canvas intact. */
(()=>{
'use strict';
const root=document.documentElement, lang=root.lang.split('-')[0];
if(document.querySelector('.dog-editions'))return;
const names={
 en:['Site version','Classic','Language lab','Close'],
 ar:['نسخة الموقع','الكلاسيكية','مختبر اللغات','إغلاق'],
 es:['Versión del sitio','Clásica','Laboratorio de idiomas','Cerrar'],
 fr:['Version du site','Classique','Laboratoire de langues','Fermer'],
 it:['Versione del sito','Classica','Laboratorio linguistico','Chiudi'],
 pt:['Versão do site','Clássica','Laboratório de idiomas','Fechar'],
 cs:['Verze webu','Klasická','Jazyková laboratoř','Zavřít'],
 ru:['Версия сайта','Классическая','Языковая лаборатория','Закрыть'],
 hi:['साइट का रूप','क्लासिक','भाषा प्रयोगशाला','बंद करें'],
 ur:['سائٹ کی شکل','کلاسیکی','زبانوں کی تجربہ گاہ','بند کریں']
};
const [label,classic,lab,close]=names[lang]||names.en;
const editions={classic,forerunner:'Forerunner',covenant:'Covenant'};
const key='cnd-edition';
const shared=/^(?:room\.|studio\.)?catnamed\.dog$/.test(location.hostname);
function saved(){
 try{return shared?document.cookie.split('; ').find(x=>x.startsWith(key+'='))?.split('=')[1]:localStorage.getItem(key)}catch{return null}
}
function apply(mode,remember=false){
 if(!Object.hasOwn(editions,mode))mode='classic';
 if(mode==='classic')delete root.dataset.edition;else root.dataset.edition=mode;
 document.querySelectorAll('.dog-editions select').forEach(x=>x.value=mode);
 if(remember)try{
  if(shared)document.cookie=key+'='+mode+'; Domain=catnamed.dog; Path=/; Max-Age='+(mode==='classic'?0:15552000)+'; SameSite=Lax; Secure';
  else if(mode==='classic')localStorage.removeItem(key);else localStorage.setItem(key,mode);
 }catch{}
}
function el(tag,txt,cls){const x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x}
const style=el('link');style.rel='stylesheet';style.href='/locale/editions.css';
document.head.append(style);
// Samples are separate from the ten complete locale routes.
const groups={
 'Earth':[
 ['zh-Hans','简体中文','她是一只名叫 Dog 的猫。'],
 ['zh-Hant','繁體中文','她是一隻名叫 Dog 的貓。'],
 ['ja','日本語','ドッグという名前の猫です。'],
 ['ko','한국어','이름이 도그인 고양이예요.'],
 ['de','Deutsch','Sie ist eine Katze namens Dog.'],
 ['tr','Türkçe','O, Dog adında bir kedi.'],
 ['fa','فارسی','او گربه‌ای به نام داگ است.'],
 ['la','Latina','Fēlēs est. Nōmen eī est Dog.'],
 ['egy','Ancient Egyptian','𓃠','Cat sign study. A single glyph, not a sentence.'],
 ['eo','Esperanto','Ŝi estas kato nomata Dog.'],
 ['tok','Toki Pona','ona li soweli suwi li jo e nimi To.','A sweet animal named To. A loose adaptation of Dog’s name.']
 ],
 'Beyond Earth':[
 ['wak','Wakandan','Archive of the little queen','English title study. Script artwork pending.'],
 ['tlh','Klingon','vIghro\'','Vocabulary study · a cat-like Klingon animal'],
 ['sjn','Sindarin','miog','Vocabulary study · tomcat. Draft for linguistic review.'],
 ['aure','Aurebesh','DOG','Transliteration study. Latin source shown until a suitable script font is cleared.'],
 ['hvy','High Valyrian','kēli','Vocabulary study · cat. Draft for linguistic review.']
 ],
 'Questionable Decisions':[
 ['meow','Meow (Native)','Mrrp? Meow. Meeeow!'],
 ['pirate','Pirate English','Aye, she be a cat. Captain Dog to ye.'],
 ['bard','Shakespearean English','A cat she is, though Dog be her name.'],
 ['non','Old Norse','Kǫttr','Vocabulary study · cat'],
 ['binary','Binary',''],['morse','Morse code',''],
 ['emoji','Emoji','🐈 🏷️ 🐕'],['lol','LOLcat','I iz cat. Mai name iz Dog.']
 ]
};
const morse='.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. ----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----. .-.-.-'.split(' ');
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.';
function showLab(){
 const d=el('dialog',null,'dog-lab');d.lang='en';d.dir='ltr';
 const heading=el('strong','International and Intergalactic Department of Feline Affairs');
 d.setAttribute('aria-label',heading.textContent);
 const pick=el('select'),out=el('output'),note=el('p'),exit=el('button',close);
 exit.lang=lang;exit.type='button';exit.onclick=()=>d.close();
 pick.setAttribute('aria-label','Preview a language or code');
 const entries=Object.values(groups).flat();
 for(const [name,list] of Object.entries(groups)){
  const group=el('optgroup');group.label=name;pick.append(group);
  for(const [id,title] of list)group.append(new Option(title,id));
 }
 const desk=el('a','Explore the translation drafts'),pair=el('a','Play with Daniel and Dog');
 pair.href='https://catnamed.dog/companions/';
 for(const link of [desk,pair]){link.target='_blank';link.rel='noopener noreferrer'}
 const source='She is a cat named Dog.';
 const render=()=>{
  const [id,,sample,info]=entries.find(x=>x[0]===pick.value);
  desk.href='https://catnamed.dog/translations/'+(['egy','wak','tlh','sjn','aure','hvy','non'].includes(id)?'':'#'+id);
  out.dir='auto';out.lang=['binary','morse','lol','emoji','pirate','bard','meow','wak','aure'].includes(id)?'en':id;
  out.textContent=id==='binary'?Array.from(new TextEncoder().encode(source),b=>b.toString(2).padStart(8,'0')).join(' '):
   id==='morse'?Array.from(source.toUpperCase(),c=>c===' '?'/':morse[alphabet.indexOf(c)]).join(' '):sample;
  note.textContent=info||'';
 };
 pick.onchange=render;render();
 d.append(heading,el('p','Preview only · '+source),pick,out,note,desk,pair,exit);
 document.body.append(d);d.onclose=()=>d.remove();d.showModal();
}
for(const header of document.querySelectorAll('.cnd-header,header.mast')){
 const bar=el('div',null,'dog-editions'),pick=el('select'),test=el('button',lab);
 pick.setAttribute('aria-label',label);
 for(const [id,title] of Object.entries(editions))pick.append(new Option(title,id));
 pick.onchange=()=>apply(pick.value,true);
 test.type='button';test.onclick=showLab;test.setAttribute('aria-haspopup','dialog');
 bar.append(el('span',label),pick,test);header.after(bar);
}
apply(saved());
window.addEventListener('pageshow',e=>{if(e.persisted)apply(saved())});
})();
