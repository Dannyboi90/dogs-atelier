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
const style=el('style');
style.textContent=`
.dog-editions,.dog-lab{--cnd-page:#f5f1e8;--cnd-ink:#17233c;--cnd-line:#52627d;--cnd-focus:#985311;--cnd-font:system-ui,sans-serif}
@media(prefers-color-scheme:dark){.dog-editions,.dog-lab{--cnd-page:#10182a;--cnd-ink:#f9f7f2;--cnd-focus:#f3cb78}}
html[data-edition] .mast .mast-inner :is(.brand,nav>a:not([data-page-lang]),summary){color:white;background:transparent}

.dog-editions{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;font:600 .8rem/1.4 var(--cnd-font,system-ui);padding:.35rem .5rem;color:var(--cnd-ink);background:var(--cnd-page);border-bottom:1px solid var(--cnd-line)}
.dog-editions :is(select,button),dialog.dog-lab :is(select,button){width:auto;max-width:100%;margin:0;min-height:44px;padding:.4rem .75rem;background:var(--cnd-page);color:var(--cnd-ink);font:inherit;border:1px solid currentColor;border-radius:.55rem;cursor:pointer}
.dog-editions select{direction:ltr;appearance:auto}
.dog-editions button{border-color:transparent;text-decoration:underline;text-underline-offset:4px}
.dog-editions :focus-visible,.dog-lab :focus-visible{outline:3px solid var(--cnd-focus);outline-offset:2px}
@media(max-width:480px){.dog-editions{gap:.25rem;font-size:.75rem}.dog-editions>span{position:absolute;clip-path:inset(50%)}}
dialog.dog-lab{width:min(32rem,92vw);max-height:85dvh;overflow:auto;padding:1.3rem;border:1px solid var(--cnd-line);border-radius:1rem;color:var(--cnd-ink);background:var(--cnd-page);font:1rem/1.5 var(--cnd-font);text-align:start}
.dog-lab::backdrop{background:#07112aba}
dialog.dog-lab output{display:block;margin:1rem 0;overflow-wrap:anywhere;font-size:1.35rem;line-height:1.6}
dialog.dog-lab select{display:block;width:100%;margin-block:.6rem}
html[data-edition=forerunner]{--metal:#84f4ff;--space:#06172b;--glow:#194c71;--edge:3px;--trace:repeating-linear-gradient(115deg,transparent 0 23px,#81e9ff24 23px 24px,transparent 24px 48px)}
html[data-edition=covenant]{--metal:#ffb7ec;--space:#281344;--glow:#713c9b;--edge:2rem;--trace:repeating-radial-gradient(ellipse at 50% 200%,transparent 0 22px,#f6b6ff22 23px 24px,transparent 25px 44px)}
html[data-edition] :is(.cnd-header,.mast,.dog-editions,.cnd-footer){
 --cnd-page:var(--space);--cnd-ink:#fafaff;--cnd-muted:#e2e6ff;--cnd-blue:var(--metal);--cnd-blue-dark:var(--metal);--cnd-line:#ffffff45;--cnd-wash:var(--glow);--cnd-focus:#ffde7e;
 background:var(--trace),linear-gradient(105deg,var(--space),var(--glow),var(--space));color:#fff;border-block-end:1px solid var(--metal)}
html[data-edition] .cnd-header :is(.cnd-link,.cnd-wordmark,.paw-menu>summary){color:#fff}
html[data-edition] .dog-editions select{border-radius:var(--edge);color:var(--metal)}
html[data-edition] :is(.cnd-wordmark,.mast .brand):before{content:'';display:inline-block;width:.85em;height:.85em;margin-inline-end:.7em;border:2px solid var(--metal);transform:rotate(45deg);box-shadow:inset 0 0 0 3px var(--space),inset 0 0 0 5px var(--metal),0 0 10px var(--metal)}
html[data-edition=covenant] :is(.cnd-wordmark,.mast .brand):before{border-radius:100% 15% 100% 15%;transform:rotate(-45deg)}
html[data-edition] :is(.hero-portrait,.screen-frame,.panel,.paw-pic,.meet-section,details.sound,details.refs){border-radius:var(--edge);box-shadow:0 0 0 1px var(--glow),0 0 0 3px var(--metal),0 7px 24px color-mix(in srgb,var(--glow) 22%,transparent)}
html[data-edition] :is(.button-primary,button.primary,.door button[aria-pressed=true]){background:linear-gradient(120deg,var(--space),var(--glow));border-radius:var(--edge);color:#fff;border-color:var(--metal)}
html[data-edition] main h1:after{content:'';display:block;margin-block:.28em;width:min(5em,75%);height:6px;background:linear-gradient(90deg,var(--glow) 0 62%,transparent 62% 65%,var(--glow) 65% 77%,transparent 77% 80%,var(--glow) 80% 84%,transparent 84% 87%,var(--glow) 87% 91%);border-radius:var(--edge)}
`;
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
 const source='She is a cat named Dog.';
 const render=()=>{
  const [id,,sample,info]=entries.find(x=>x[0]===pick.value);
  out.dir='auto';out.lang=['binary','morse','lol','emoji','pirate','bard','meow','wak','aure'].includes(id)?'en':id;
  out.textContent=id==='binary'?Array.from(new TextEncoder().encode(source),b=>b.toString(2).padStart(8,'0')).join(' '):
   id==='morse'?Array.from(source.toUpperCase(),c=>c===' '?'/':morse[alphabet.indexOf(c)]).join(' '):sample;
  note.textContent=info||'';
 };
 pick.onchange=render;render();
 d.append(heading,el('p','Preview only · '+source),pick,out,note,exit);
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
