(()=>{
'use strict';
const copy={
 "en": [
  "Hi, I’m Daniel!",
  "Too many pets upset even the sweetest of cats.",
  "How many is too many? Science and mathematics, even with AI, have yet to determine it. Dog refuses to help humanity find out… for now…",
  "Apologize to Dog",
  "Say hello",
  "Pet Dog",
  "Pause",
  "Play",
  "Sound",
  "Hide",
  "Show",
  "Dog purrs.",
  "Daniel and Dog companion controls"
 ],
 "ar": [
  "يا هلا، أنا دانيال!",
  "حتى أحنّ قطوّة بالدنيا تزعل من كثر التمليس.",
  "كم مرّة وتصير واجد؟ العلم والرياضيات، حتى بمساعدة الذكاء الاصطناعي، ما لقوا جواب. ودوغ رافضة تساعد البشريّة تكتشفه… إلى الحين…",
  "اعتذر لدوغ",
  "سلّم على دانيال",
  "ملّس على دوغ",
  "وقّف",
  "شغّل",
  "الصوت",
  "إخفاء",
  "إظهار",
  "دوغ تخرخر.",
  "أزرار دانيال ودوغ"
 ],
 "es": [
  "¡Hola, soy Daniel!",
  "Hasta la gata más dulce se enfada con tantas caricias.",
  "¿Cuántas son demasiadas? Ni la ciencia ni las matemáticas, incluso con IA, lo saben aún. Dog se niega a ayudar a la humanidad a averiguarlo… por ahora…",
  "Pedir perdón a Dog",
  "Saludar",
  "Acariciar a Dog",
  "Pausa",
  "Reproducir",
  "Sonido",
  "Ocultar",
  "Mostrar",
  "Dog ronronea.",
  "Controles de Daniel y Dog"
 ],
 "fr": [
  "Bonjour, moi c’est Daniel !",
  "Trop de caresses agacent même la plus douce des chattes.",
  "Combien, c’est trop ? Les sciences et les maths, même avec l’IA, cherchent encore. Dog refuse d’aider l’humanité à le découvrir… pour le moment…",
  "Présenter ses excuses à Dog",
  "Dire bonjour",
  "Caresser Dog",
  "Pause",
  "Lecture",
  "Son",
  "Masquer",
  "Afficher",
  "Dog ronronne.",
  "Commandes de Daniel et Dog"
 ],
 "it": [
  "Ciao, sono Daniel!",
  "Troppe carezze irritano anche la gatta più dolce.",
  "Quante sono troppe? Scienza e matematica, anche con l’IA, non lo sanno ancora. Dog si rifiuta di aiutare l’umanità a scoprirlo… per ora…",
  "Chiedi scusa a Dog",
  "Saluta",
  "Accarezza Dog",
  "Pausa",
  "Avvia",
  "Audio",
  "Nascondi",
  "Mostra",
  "Dog fa le fusa.",
  "Comandi di Daniel e Dog"
 ],
 "cs": [
  "Ahoj, já jsem Daniel!",
  "I ta nejmilejší kočka se po přílišném hlazení rozzlobí.",
  "Kolik je příliš? Věda ani matematika to zatím nezjistily ani s pomocí AI. Dog odmítá lidstvu pomoci… prozatím…",
  "Omluvit se Dog",
  "Pozdravit",
  "Pohladit Dog",
  "Pauza",
  "Spustit",
  "Zvuk",
  "Skrýt",
  "Zobrazit",
  "Dog přede.",
  "Ovládání Daniela a Dog"
 ],
 "hi": [
  "नमस्ते, मैं डैनियल हूँ!",
  "बहुत ज़्यादा सहलाने पर सबसे प्यारी बिल्ली भी नाराज़ हो जाती है।",
  "कितना ज़्यादा है? विज्ञान और गणित भी एआई की मदद से अब तक पता नहीं लगा पाए हैं। डॉग ने मानवता की मदद से इनकार कर दिया है… फ़िलहाल…",
  "डॉग से माफ़ी माँगें",
  "नमस्ते कहें",
  "डॉग को सहलाएँ",
  "रोकें",
  "चलाएँ",
  "आवाज़",
  "छिपाएँ",
  "दिखाएँ",
  "डॉग घुरघुराती है।",
  "डैनियल और डॉग के नियंत्रण"
 ],
 "ur": [
  "آداب، میں ڈینیئل ہوں!",
  "زیادہ سہلانے سے پیاری سے پیاری بلی بھی خفا ہو جاتی ہے۔",
  "کتنا زیادہ ہے؟ سائنس اور ریاضی بھی مصنوعی ذہانت کی مدد سے اب تک معلوم نہ کر سکیں۔ ڈاگ انسانیت کی مدد سے انکاری ہے… فی الحال…",
  "ڈاگ سے معافی مانگیں",
  "سلام کہیں",
  "ڈاگ کو سہلائیں",
  "روکیں",
  "چلائیں",
  "آواز",
  "چھپائیں",
  "دکھائیں",
  "ڈاگ گھروار کرتی ہے۔",
  "ڈینیئل اور ڈاگ کے کنٹرول"
 ],
 "ru": [
  "Привет, я Даниэль!",
  "От избытка ласки сердится даже самая милая кошка.",
  "Сколько это? Наука и математика даже с ИИ пока не выяснили. Дог отказывается помочь человечеству найти ответ… пока что…",
  "Извиниться перед Дог",
  "Поздороваться",
  "Погладить Дог",
  "Пауза",
  "Пуск",
  "Звук",
  "Скрыть",
  "Показать",
  "Дог мурлычет.",
  "Управление Даниэлем и Дог"
 ],
 "pt": [
  "Oi, eu sou o Daniel!",
  "Carinho demais irrita até a gata mais doce.",
  "Quanto é demais? Nem a ciência nem a matemática descobriram, mesmo com IA. A Dog se recusa a ajudar a humanidade a descobrir… por enquanto…",
  "Pedir desculpas à Dog",
  "Cumprimentar",
  "Acariciar a Dog",
  "Pausar",
  "Reproduzir",
  "Som",
  "Ocultar",
  "Mostrar",
  "A Dog ronrona.",
  "Controles de Daniel e Dog"
 ]
};
// Native navigation works without scripting. Keep the disclosure on screen.
const menus = [...document.querySelectorAll('details.paw-menu')];
function place(m){
 if(!m.open)return;
 const box=m.querySelector('div');
 box.style.left='0px';
 const r=box.getBoundingClientRect();
 box.style.left=Math.round(Math.max(6-r.left,Math.min(innerWidth-r.right-6,(m.offsetWidth-r.width)/2)))+'px';
}
menus.forEach(m=>m.addEventListener('toggle',()=>place(m)));
addEventListener('resize',()=>menus.forEach(place));
addEventListener('pointerdown',e=>menus.forEach(m=>{if(!m.contains(e.target))m.open=false}));
addEventListener('keydown',e=>{if(e.key==='Escape')menus.filter(m=>m.open).forEach(m=>{m.open=false;m.querySelector('summary').focus()})});
// Both types of language pages share the same greetings and controls.
Object.assign(copy,{
 "zh-Hans": [
  "嗨，我是 Daniel！",
  "再温柔的猫，被摸太久也会不开心。",
  "摸几下才算太多？就算加上 AI，科学和数学也还没找到答案。Dog 拒绝帮人类解开谜团……至少目前如此……",
  "向 Dog 道歉",
  "打个招呼",
  "摸摸 Dog",
  "暂停",
  "播放",
  "声音",
  "隐藏",
  "显示",
  "Dog 打起了呼噜。",
  "Daniel 和 Dog 的互动控件"
 ],
 "zh-Hant": [
  "嗨，我是 Daniel！",
  "再溫柔的貓，被摸太久也會不開心。",
  "摸幾下才算太多？就算加上 AI，科學和數學也還沒找到答案。Dog 拒絕幫人類解開謎團……至少目前如此……",
  "向 Dog 道歉",
  "打個招呼",
  "摸摸 Dog",
  "暫停",
  "播放",
  "聲音",
  "隱藏",
  "顯示",
  "Dog 打起了呼嚕。",
  "Daniel 和 Dog 的互動控制項"
 ],
 "ja": [
  "こんにちは、Daniel です！",
  "どんなに優しい猫でも、なですぎると嫌がります。",
  "何回からがなですぎ？ 科学と数学に AI まで動員しても、まだ答えは出ていません。Dog は人類の調査に協力する気はないそうです…今のところは。",
  "Dog に謝る",
  "あいさつする",
  "Dog をなでる",
  "一時停止",
  "再生",
  "音",
  "隠す",
  "表示",
  "Dog が喉をゴロゴロ鳴らしています。",
  "Daniel と Dog の操作メニュー"
 ],
 "ko": [
  "안녕하세요, Daniel이에요!",
  "아무리 순한 고양이도 너무 많이 쓰다듬으면 싫어해요.",
  "몇 번부터 너무 많은 걸까요? 과학과 수학에 AI까지 동원해도 아직 답을 못 찾았어요. Dog는 인류의 연구에 협조할 생각이 없대요… 아직은요.",
  "Dog에게 사과하기",
  "인사하기",
  "Dog 쓰다듬기",
  "일시 정지",
  "재생",
  "소리",
  "숨기기",
  "표시",
  "Dog가 가르랑거려요.",
  "Daniel과 Dog 조작 메뉴"
 ],
 "de": [
  "Hallo, ich bin Daniel!",
  "Auch der liebsten Katze wird es irgendwann zu viel mit dem Streicheln.",
  "Wie viel ist zu viel? Selbst mit KI haben Wissenschaft und Mathematik darauf noch keine Antwort. Dog weigert sich, uns bei der Suche zu helfen. Vorerst.",
  "Bei Dog entschuldigen",
  "Hallo sagen",
  "Dog streicheln",
  "Pause",
  "Abspielen",
  "Ton",
  "Ausblenden",
  "Anzeigen",
  "Dog schnurrt.",
  "Einstellungen für Daniel und Dog"
 ],
 "tr": [
  "Merhaba, ben Daniel!",
  "Fazla sevilmek en tatlı kediyi bile kızdırır.",
  "Peki ne kadarı fazla? Bilim ve matematik, yapay zekânın yardımıyla bile bu soruyu henüz çözemedi. Dog insanlığa yardım etmeyi reddediyor… şimdilik…",
  "Dog’dan özür dile",
  "Selam ver",
  "Dog’u sev",
  "Duraklat",
  "Oynat",
  "Ses",
  "Gizle",
  "Göster",
  "Dog mırıldanıyor.",
  "Daniel ve Dog ayarları"
 ],
 "fa": [
  "سلام، من دنیلم!",
  "نوازش بیش از حد حتی مهربان‌ترین گربه را هم کلافه می‌کند.",
  "چقدرش زیادی است؟ علم و ریاضی حتی با کمک هوش مصنوعی هنوز جواب را پیدا نکرده‌اند. داگ هم فعلاً حاضر نیست برای پیدا کردن جواب به بشر کمک کند…",
  "از داگ عذرخواهی کن",
  "سلام کن",
  "نوازش داگ",
  "مکث",
  "پخش",
  "صدا",
  "پنهان کردن",
  "نمایش",
  "داگ خرخر می‌کند.",
  "تنظیمات دنیل و داگ"
 ],
 "eo": [
  "Saluton, mi estas Daniel!",
  "Tro da karesoj ĝenas eĉ la plej mildan katon.",
  "Kiom da karesoj estas tro multaj? Eĉ helpe de AI, scienco kaj matematiko ankoraŭ ne trovis la respondon. Dog rifuzas helpi nin. Almenaŭ nun.",
  "Petu pardonon de Dog",
  "Salutu",
  "Karesu Dog",
  "Paŭzigu",
  "Ludu",
  "Sono",
  "Kaŝu",
  "Montru",
  "Dog ronronas.",
  "Agordoj por Daniel kaj Dog"
 ],
 "la": [
  "Salve! Daniel sum.",
  "Nimiae blanditiae etiam mitissimas feles vexant.",
  "Quot sunt nimiae? Scientia et mathematica, etiam intellegentia artificiali adiuvante, adhuc nesciunt. Dog homines in hac re quaerenda adiuvare recusat… adhuc…",
  "Veniam pete a fele Dog",
  "Saluta",
  "Demulce Dog",
  "Siste",
  "Perge",
  "Sonus",
  "Cela",
  "Ostende",
  "Dog murmurat.",
  "Moderamina Danielis et felis Dog"
 ],
 "tok": [
  "toki! mi jan Tanije!",
  "luka li mute ike la soweli suwi mute kin li pilin ike.",
  "mute seme li mute ike? sona en nanpa en ilo sona kin li ken ala pana e sona ni lon tenpo ni. soweli To li wile ala pona e jan lon alasa sona ni… lon tenpo ni…",
  "o toki pona tawa soweli To",
  "o toki",
  "o luka suwi e soweli To",
  "o awen",
  "o open sin",
  "kalama",
  "o len",
  "o pana",
  "soweli To li kalama suwi.",
  "ilo pi jan Tanije en soweli To"
 ]
});
const languages=Object.keys(copy);
function lang(){
 const root=document.documentElement;
 return [root.dataset.reading,root.lang,root.lang.split('-')[0]].find(k=>Object.hasOwn(copy,k))||'en';
}
let w=copy[lang()]||copy.en, next=languages.indexOf(lang());
const stage=document.createElement('div'), dialog=document.createElement('dialog');
stage.id='paw-stage'; dialog.id='paw-error';
stage.innerHTML='<canvas class="prop" width="50" height="45"></canvas><button class="actor" id="paw-dan"><canvas width="42" height="48"></canvas></button><button class="actor" id="paw-dog"><canvas width="40" height="32"></canvas></button><div class="talk" aria-hidden="true" hidden></div><div class="paw-live" role="status" aria-live="polite" aria-atomic="true"></div><div class="gear"><div class="tools" hidden><button id="paw-pause"></button><button id="paw-sound">♫</button><button id="paw-hide"></button></div><button id="paw-menu" aria-expanded="false">•••</button></div>';
dialog.innerHTML='<canvas aria-hidden="true"></canvas><section hidden class="screen"><strong dir="ltr">:3</strong><p id="paw-why"></p><p></p><small dir="ltr">DOG_OS · TOO_MANY_PETS</small><button></button></section>';
dialog.setAttribute('aria-labelledby','paw-why');
dialog.tabIndex=-1;
document.body.append(stage,dialog);
const $=s=>stage.querySelector(s), dan=$('#paw-dan'), dog=$('#paw-dog'), talk=$('.talk'), live=$('.paw-live'), prop=$('.prop'), tools=$('.tools'), gear=$('.gear'), toggle=$('#paw-menu'), pause=$('#paw-pause'), mute=$('#paw-sound'), hide=$('#paw-hide'), screen=dialog.querySelector('section'), ok=dialog.querySelector('button');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const preferenceKey='catnamed-dog:paw:v1';
function readPreferences(){
 try{
  const value=JSON.parse(localStorage.getItem(preferenceKey)||'{}');
  return {stopped:value.stopped===true,silent:value.silent===true,hidden:value.hidden===true};
 }catch(error){console.warn('Companion preferences could not be read.',error);return {}}
}
const saved=readPreferences();
let userPaused=saved.stopped===true,sessionMotionOverride=false,stopped=userPaused||(reduced.matches&&!sessionMotionOverride),silent=saved.silent===true,hidden=saved.hidden===true,tick=0,freeze=0,greet=0,dx=0,cx=0,scale=2,last=0,loop=0;
function savePreferences(){
 try{localStorage.setItem(preferenceKey,JSON.stringify({stopped:userPaused,silent,hidden}))}
 catch(error){console.warn('Companion preferences could not be saved.',error)}
}
function updateLoop(){
 if(document.hidden||hidden||stopped||dialog.open){
  if(loop){cancelAnimationFrame(loop);loop=0}
  return;
 }
 if(loop)return;
 last=performance.now();
 loop=requestAnimationFrame(runFrame);
}
function runFrame(now){
 if(document.hidden||hidden||stopped||dialog.open){loop=0;return}
 if(now-last>=66)frame(now);
 loop=requestAnimationFrame(runFrame);
}
const label=(el,s)=>{el.title=s;el.setAttribute('aria-label',s)};
function controls(){
 w=copy[lang()]||copy.en;
 stage.lang=lang();dialog.lang=lang();tools.setAttribute('aria-label',w[12]);
 label(dan,w[4]);label(dog,w[5]);label(toggle,w[12]);
 label(pause,w[stopped?7:6]);pause.textContent=stopped?'▶':'Ⅱ';
 label(hide,w[hidden?10:9]);hide.textContent=hidden?'+':'−';
 label(mute,w[8]);mute.textContent=silent?'×♪':'♫';mute.setAttribute('aria-pressed',String(!silent));
 dialog.querySelectorAll('p').forEach((p,i)=>p.textContent=w[i+1]);ok.textContent=w[3];
}
controls();
new MutationObserver(()=>{next=languages.indexOf(lang());controls()}).observe(document.documentElement,{attributeFilter:['lang','data-reading']});
toggle.onclick=()=>{tools.hidden=!tools.hidden;toggle.setAttribute('aria-expanded',String(!tools.hidden));if(!tools.hidden)pause.focus();else placeGear(true);scheduleDockCheck()};
document.addEventListener('pointerdown',e=>{if(!tools.hidden&&!$('.gear').contains(e.target))toggle.click()});
stage.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tools.hidden){toggle.click();toggle.focus()}});
pause.onclick=()=>{
 if(stopped){userPaused=false;if(reduced.matches)sessionMotionOverride=true}
 else{userPaused=true;sessionMotionOverride=false}
 stopped=userPaused||(reduced.matches&&!sessionMotionOverride);savePreferences();controls();updateLoop();
};
reduced.onchange=()=>{sessionMotionOverride=false;stopped=userPaused||(reduced.matches&&!sessionMotionOverride);controls();updateLoop()};
hide.onclick=()=>{
 hidden=!hidden;
 for(const item of [dan,dog,prop])item.hidden=hidden;
 talk.hidden=true;toggle.click();toggle.focus();savePreferences();controls();updateLoop();
};
mute.onclick=()=>{silent=!silent;if(silent&&audio)audio.suspend();savePreferences();controls()};
let audio,previous;
function voice(angry){
 if(silent)return;
 try{
  audio ||= new (window.AudioContext||window.webkitAudioContext)();
  audio.resume().catch(()=>{});
  const a=audio,t=a.currentTime, bus=a.createGain(), end=t+(angry?.82:1.15);
  if(previous)previous.disconnect();previous=bus;
  bus.gain.setValueAtTime(0,t);bus.gain.linearRampToValueAtTime(angry?.095:.17,t+.06);
  bus.gain.exponentialRampToValueAtTime(.001,end);
  bus.connect(a.destination);
  if(angry){
   const tone=a.createOscillator(), filter=a.createBiquadFilter();
   tone.type='sawtooth';filter.frequency.value=1650;filter.Q.value=2;
   for(const [dt,f] of [[0,395],[.1,710],[.21,680],[.48,465],[.74,290]])tone.frequency.linearRampToValueAtTime(f,t+dt);
   tone.connect(filter).connect(bus);tone.start(t);tone.stop(end);
  }else{
   const sr=a.sampleRate,b=a.createBuffer(1,Math.ceil(sr*1.16),sr),data=b.getChannelData(0);
   let air=0;
   for(let i=0;i<data.length;i++){
    const u=i/sr,phase=2*Math.PI*(25*u+.13*Math.sin(7*u));
    air=.91*air+.09*(Math.random()*2-1);
    data[i]=(.26+.74*Math.pow(.5+.5*Math.sin(phase),3))*(air+.48*Math.sin(phase*4)+.26*Math.sin(phase*6));
   }
   const s=a.createBufferSource();s.buffer=b;s.connect(bus);s.start();
  }
 }catch{}
}
// Pixel brush. Shapes snap to the source grid even at fractional display scales.
let ctx;
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,a,b,color){
 for(let i=-b;i<=b;i++){let r=Math.round(a*Math.sqrt(1-i*i/(b*b+.1)));rect(x-r,y+i,2*r+1,1,color)}
}
function line(x,y,X,Y,r,c){
 let n=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)));
 for(let i=0;i<=n;i++)rect(x+(X-x)*i/n-r,y+(Y-y)*i/n-r,2*r+1,2*r+1,c);
}
const ink='#211c31',hair='#342633',skin='#f4d4c9',light='#fff0e7',fur='#ddad77',cream='#ffe3ac',seal='#654039',blue='#87d8ff',white='#fff7da',gold='#ffbc47';
function head(x,y,angry,blink){
 const cocoa='#452c29', velvet='#23191e', mink='#855c46',ice='#a7ebfa';
 oval(x,y,13,10,mink);oval(x,y,12,10,fur);oval(x,y+1,11,9,cream);
 oval(x,y-3,10,6,'#bf8d66');
 for(const s of [-1,1]){
  // Folded ears sit almost flush against her ruff.
  oval(x+7*s,y-8,4,2,cocoa);oval(x+8*s,y-7,3,2,velvet);
  line(x+4*s,y-9,x+8*s,y-10,0,mink);
  line(x+7*s,y-5,x+12*s,y-3,1,fur);
  line(x+8*s,y-4,x+12*s,y-1,0,cream);
  line(x+8*s,y+2,x+13*s,y+6,1,cream);
  line(x+7*s,y+5,x+9*s,y+9,0,white);
  line(x+5*s,y+6,x+6*s,y+10,0,fur);
  oval(x+4*s,y-1,5,6,mink);
 }
 oval(x,y+1,9,6,cocoa);oval(x,y+2,6,6,'#553328');
 for(const s of [-1,1]){
  const a=x+s*4;
  oval(a,y-1,4,5,'#382222');oval(a,y,4,4,velvet);
  if(blink&&!angry){
    line(a-2,y,a,y+1,0,fur);line(a,y+1,a+2,y,0,fur);
  }else{
   oval(a,y,3,3,'#629bbe');oval(a,y,2,3,ice);
   oval(a,y-1,2,2,'#101829');rect(a-1,y-2,2,1,'#fff');rect(a+1,y+1,1,1,'#efffff');
   if(angry)line(a-2*s,y-1,a+2*s,y-3,0,fur);
  }
  for(let k=0;k<2;k++)line(x+s*4,y+4+k,x+s*13,y+2+k*5,0,'#ecd5b1');
  line(x,y+5,x+s*2,y+6,0,velvet);
 }
 oval(x,y+2,1,3,'#342020');rect(x-1,y+3,3,2,'#140f15');rect(x-1,y+3,1,1,'#846460');
 if(angry)rect(x-1,y+6,3,2,'#f47c88');
}
function cat(t,walk,feed,pet){
 const s=Math.sin(t*12),bob=walk?Math.abs(s)*2:0;
 for(let i=0;i<14;i++){
  const x=12-6*Math.sin(i*.21),y=22-i*1.34+Math.sin(t*3+i*.18)*1.6,r=i<3?3:i>11?4:5;
  oval(x,y,r,r,'#48302c');oval(x+1,y-1,r-1,r-1,i>9?'#674234':'#80573f');
  if(i%3===0)line(x-2,y,x+1,y-2,0,'#a47855');
 }
 for(let i=0;i<4;i++)oval(12+i*5+(walk?Math.sin(t*12+i*3)*3:0),29-(walk?Math.max(0,Math.sin(t*12+i*3))*3:0),3,2,'#492e29');
 oval(20,20-bob,14,9,'#926246');oval(20,19-bob,13,9,fur);
 oval(23,19-bob,12,10,cream);
 for(let j=0;j<6;j++)line(12+j*4,20-bob,11+j*4,26-bob+(j%2),0,j%2?white:fur);
 head(25,(feed?19+Math.sin(t*7):12)-bob+(pet?1:0),false,pet||t%4<.14);
}
function human(t,walk,action,hello){
 const stride=walk?Math.sin(t*11):0,kneel=action?9:0,b=kneel-Math.abs(stride)*2;
 for(const s of [-1,1]){
  const hip=19+s*4,shoe=hip+stride*s*6-(action?4:0);
  line(hip,31+b,shoe,44,2,skin);
  line(hip,29+b,hip+stride*s*3,36+b*.6,3,'#233561');
  rect(shoe-3,43,8,4,ink);rect(shoe-3,46,9,1,white);rect(shoe,43,3,1,blue);
 }
 line(13,24+b,10-stride*4,32+b,2,skin);
 const navy='#182855',royal='#3056a2',sky='#507aca';
 oval(20,24+b,10,5,navy);rect(11,22+b,18,12,navy);
 rect(12,22+b,16,10,royal);rect(13,23+b,2,8,sky);
 line(12,21+b,20,25+b,1,navy);line(27,21+b,20,25+b,1,navy);
 line(14,21+b,20,24+b,0,sky);line(26,21+b,20,24+b,0,sky);
 rect(16,24+b,1,5,white);rect(20,25+b,1,4,white);
 rect(22,26+b,5,3,cream);rect(22,25+b,1,1,cream);rect(26,25+b,1,1,cream);rect(23,27+b,3,1,seal);
 rect(15,31+b,10,1,navy);
 const x=20+(action?2:0),y=12+b;
 const beard='#554041',tan='#e9bdb2',peach='#ffede5',black='#171420';
 oval(x,y,10,11,black);oval(x,y+1,10,10,'#a28280');oval(x,y,9,10,tan);oval(x+1,y,8,9,peach);
 oval(x-9,y+1,2,3,tan);rect(x-10,y,2,2,peach);
 oval(x,y-6,10,5,black);oval(x+1,y-5,7,3,peach);
 oval(x-3,y-8,7,4,hair);oval(x+3,y-9,6,3,black);
 for(let i=0;i<4;i++)line(x-8+i*3,y-8,x-5+i*3,y-11,0,i%2?'#493438':'#654849');
 rect(x-10,y-6,3,6,'#524348');rect(x-10,y-5,1,4,'#a19894');
 rect(x-8,y-4,1,3,'#91857f');rect(x+9,y-5,1,4,'#71656a');
 for(const j of [-4,5]){
  rect(x+j-3,y-2,8,6,black);rect(x+j-2,y-1,6,4,'#fff6f0');
  rect(x+j-2,y+3,6,1,black);rect(x+j,y-1,3,4,'#653d29');rect(x+j+1,y,2,3,black);
  rect(x+j,y-1,1,1,'#fff');rect(x+j-2,y-2,3,1,'#5a5366');
  rect(x+j-2,y-4,5,1,black);rect(x+j-3,y-3,2,1,beard);
 }
 rect(x,y-1,2,1,black);rect(x-10,y-2,3,2,black);rect(x,y+3,3,1,tan);
 // Fair skin shows through a light, close trim.
 for(const [dx,dy] of [[-8,4],[-7,6],[-5,8],[-3,9],[-1,10],[2,10],[5,9],[7,7],[8,5],[-6,5],[4,8]])
  rect(x+dx,y+dy,1,1,'#a98480');
 rect(x-3,y+5,3,1,'#97716a');rect(x+2,y+5,3,1,'#97716a');
 rect(x-4,y+6,10,1,'#96595a');rect(x-3,y+6,8,1,'#fff');
 rect(x-2,y+7,6,1,hello?'#fff':'#cf8d8a');rect(x-1,y+8,4,1,'#edc2b8');
 const hand=hello?34+Math.sin(t*16)*3:action?37:28+stride*5;
 const hy=hello?12:action?20+b+Math.sin(t*6)*2:32+b;
 line(26,23+b,31,hello?22:28+b,2,skin);line(31,hello?22:28+b,hand,hy,2,light);
 rect(29,hello?18:27+b,4,2,ink);rect(26,21+b,5,7,royal);rect(27,22+b,3,4,sky);
 if(action==='brush'){rect(hand-2,hy,7,3,'#e56550');rect(hand-1,hy+3,6,2,white)}
 if(action==='treat')oval(hand+2,hy,2,1,gold);
 if(action==='water'){rect(hand-4,hy-6,7,9,'#65b3db');rect(hand+2,hy,3,2,white)}
 if(action==='dry'||action==='wet'){rect(hand-3,hy-5,7,7,action==='dry'?gold:'#e56c6a');rect(hand-2,hy-2,5,2,white)}
}
function setCanvas(el,x,face,jump=0){
 const cv=el.querySelector('canvas')||el;
 cv.style.width=cv.width*scale+'px';cv.style.height=cv.height*scale+'px';
 el.style.transform='translate('+Math.round(x-cv.width*scale/2)+'px,'+Math.round(-jump)+'px)';
 ctx=cv.getContext('2d');ctx.resetTransform();ctx.clearRect(0,0,cv.width,cv.height);
 if(face<0){ctx.translate(cv.width,0);ctx.scale(-1,1)}
}
function supplies(action,t){
 if(action==='play'){oval(25,39-15*Math.abs(Math.sin(t*4)),4,4,'#dd475c');return}
 if(!['water','wet','dry','treat'].includes(action))return;
 const water=action==='water',c=water?blue:action==='dry'?'#985024':action==='wet'?'#ef987e':gold;
 if(action!=='treat'){
  oval(25,40,10,4,water?'#439ac0':action==='dry'?'#d78734':'#cd5b47');
  oval(25,38,10,2,white);oval(25,38,8,1,c);
  if(water){rect(22,31,6,8,'#487fab');oval(25,31,7,2,white);line(25,29,25,26,1,blue);line(26,26,31,36,0,blue)}
 }
 if(t<2.4)for(let i=0;i<6;i++){
  const v=(t*1.5+i/6)%1;
  rect(13+v*10,24+v*v*12,2,water?4:2,c);
 }
}
const scenes=['play','chase','return','treat','brush','bound','follow','water','wet','dry','cuddle'];
const mix=(x,y,t)=>x+(y-x)*Math.min(1,Math.max(0,t));
let petUntil=0;
function draw(time){
 scale=Math.min(2.25,Math.max(innerWidth<540?1.5:1.8,innerWidth/320));
 const a=50,b=Math.max(164,innerWidth-90),mid=(a+b)/2;
 const scene=scenes[Math.floor(tick/5)%scenes.length],u=tick%5;
 const run=['chase','return','bound','follow'].includes(scene);
 const gap=scale*48;
 let x=mid-gap/2,y=mid+gap/2,df=1,cf=-1,jump=0;
 if(innerWidth<540){x=a;y=b}
 if(run){
  const out=scene==='chase'||scene==='bound',fast=scene==='bound',left=scene==='return';
  const start=out?mix(mid-gap/2,a,u<1?u:1):b-gap, end=out?b-gap:mid-gap/2;
  x=mix(start,end,(u-(out?.45:0))/3.9);y=mix(start+gap,end+gap,(u-(out?0:.45))/3.9);
  if(left){x=mix(b-gap,a,u/2.5);y=mix(b,a+gap,(u-.35)/2.5);
    if(u>2.5){x=mix(a,mid-gap/2,(u-2.8)/2.2);y=mix(a+gap,mid+gap/2,(u-2.5)/2.2)}}
  df=cf=out||left&&u>2.5?1:-1;
  jump=scale*(fast?13:4)*Math.abs(Math.sin(u*(fast?5:6)));
 }else if(scene==='play'){
  x-=Math.min(30,(x-a))*Math.sin(u*2)**2;
  y+=Math.min(30,b-y)*Math.sin(u*2)**2;
  jump=12*Math.max(0,Math.sin(u*5));
 }else if(scene==='brush'||scene==='cuddle')y-=scale*11;
 const acting=!run&&scene!=='play'&&u<3.2?scene:'';
 dx=x;cx=y;
 setCanvas(dan,x,df);human(tick,run,acting,time<greet);
 setCanvas(dog,y,cf,jump);cat(tick,run,['water','wet','dry'].includes(scene)&&u>2.3,time<petUntil||scene==='cuddle');
 setCanvas(prop,mid+scale*4,1);supplies(scene,u);
}
let drawn=false;
let dockFrame=0;
function overlaps(a,b){
 return a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
}
function syncCompactDock(){
 dockFrame=0;
 placeGear();
 if(hidden)return;
 const actors=[dan,dog,prop];
 const base=stage.getBoundingClientRect().bottom;
 const boxes=actors.map(el=>{
  const r=el.getBoundingClientRect(),lift=parseFloat(el.style.marginBottom)||0;
  const move=parseFloat(el.style.left)||0;return {left:r.left-move,right:r.right-move,top:r.top+lift,bottom:r.bottom+lift};
 });
 const controls=[...document.querySelectorAll('button,input,select,textarea,summary,a,[role=button],audio,footer')];
 const focused=document.activeElement;
 if(focused&&focused!==document.body&&!stage.contains(focused))controls.push(focused);
 // A directory may fill the whole screen with linked illustrations.
 const cards=controls.filter(x=>x.matches('#creations a,.paw-models a')&&x.querySelector('.paw-pic')&&x!==focused);
 const images=cards.map(x=>x.getBoundingClientRect());
 const targets=controls.flatMap(x=>cards.includes(x)?[...x.children].filter(c=>!c.matches('.paw-pic')):[x]);
 const obstacles=targets.filter(el=>!stage.contains(el)&&el.getClientRects().length)
   .map(el=>el.getBoundingClientRect()).filter(r=>r.bottom>0&&r.top<base&&r.width&&r.height);
 if(focused&&focused!==document.body&&!stage.contains(focused)){
  const f=focused.getBoundingClientRect();obstacles.push({left:f.left-7,right:f.right+7,top:f.top-7,bottom:f.bottom+7});
 }
 obstacles.push(gear.getBoundingClientRect());
 if(!tools.hidden)obstacles.push(tools.getBoundingClientRect());
 // Use the lowest free lane. Never conceal the pair because a link is underneath.
 const hits=(r,h)=>obstacles.filter(o=>overlaps({left:r.left-2,right:r.right+2,top:r.top-h-3,bottom:r.bottom-h+3},o));
 function lane(group){
  let h=0;
  while(group.every(r=>h<=r.top-1)){
   const collisions=group.flatMap(r=>hits(r,h).map(o=>r.bottom-o.top+4));
   if(!collisions.length)return h;
   h=Math.ceil(Math.max(...collisions));
  }
  return null;
 }
 const together=lane(boxes);
 const shifts=[];
 actors.forEach((el,i)=>{
  const r=boxes[i];
  let lift=together??lane([r]),move=0;
  if(lift===null){
   // On a crowded screen, search sideways as well as up.
   let cost=Infinity;
   for(let x=2;x+r.right-r.left<innerWidth;x+=10){
    const candidate={...r,left:x,right:x+r.right-r.left};
    const h=lane([candidate]),distance=h+Math.abs(x-r.left);
    if(h!==null&&distance<cost){cost=distance;move=x-r.left;lift=h}
   }
  }
  const origin=parseFloat(el.style.transform.split('(')[1])||0;
  move=Math.max(2-origin,Math.min(move,innerWidth-origin-el.offsetWidth-2));
  el.style.left=move+'px';
  el.style.marginBottom=(lift||0)+'px';
  el.style.visibility=lift===null?'hidden':'visible';
  if(i<2){
   const b={left:r.left+move,right:r.right+move,top:r.top-lift,bottom:r.bottom-lift};
   el.style.pointerEvents=images.some(o=>overlaps(o,b))?'none':'auto';
  }
  shifts.push(lift||0);
  if(i<2&&lift!==null)obstacles.push({left:r.left+move,right:r.right+move,top:r.top-lift,bottom:r.bottom-lift});
 });
 talk.style.marginBottom=shifts[0]+'px';
}
function scheduleDockCheck(){if(!dockFrame)dockFrame=requestAnimationFrame(syncCompactDock)}
function placeGear(force=false){
 if(!force&&stage.contains(document.activeElement)&&tools.hidden)return;
 const focused=document.activeElement;
 const blockers=[...document.querySelectorAll('button,input,select,summary,a')].flatMap(element=>{
  if(stage.contains(element)||element.hidden||element.getClientRects().length===0)return [];
  const rect=element.getBoundingClientRect();
  return rect.bottom>0&&rect.top<innerHeight?[{left:rect.left-6,right:rect.right+6,top:rect.top-6,bottom:rect.bottom+6}]:[];
 });
 if(focused instanceof HTMLElement&&focused!==document.body&&focused!==document.documentElement&&!stage.contains(focused)&&focused.getClientRects().length){
  const rect=focused.getBoundingClientRect();
  blockers.push({left:rect.left-6,right:rect.right+6,top:rect.top-6,bottom:rect.bottom+6});
 }
 const dockWidth=tools.hidden?46:190,gearWidth=46,gearHeight=46;
 const xs=tools.hidden?[6,(innerWidth-gearWidth)/2,innerWidth-gearWidth-6]:[dockWidth-gearWidth+6,(innerWidth-gearWidth)/2,innerWidth-gearWidth-6];
 const ys=[6,(innerHeight-gearHeight)/2,innerHeight-gearHeight-6];
 const candidates=[];
 for(const x of xs)for(const y of ys)candidates.push([x,y]);
 for(let y=6;y<innerHeight-gearHeight;y+=24)for(const x of xs)candidates.push([x,y]);
 for(const [x,y] of candidates){
  gear.style.position='fixed';gear.style.left=x+'px';gear.style.top=y+'px';gear.style.right='auto';gear.style.bottom='auto';
  const boxes=[gear,...(tools.hidden?[]:[tools])].map(element=>element.getBoundingClientRect());
  if(boxes.every(box=>box.left>=0&&box.right<=innerWidth&&box.top>=0&&box.bottom<=innerHeight)&&boxes.every(box=>blockers.every(blocked=>!overlaps(box,blocked))))return;
 }
 if(!tools.hidden){tools.hidden=true;toggle.setAttribute('aria-expanded','false');if(stage.contains(document.activeElement))toggle.focus();placeGear(true);return}
 gear.style.position='fixed';gear.style.right='6px';gear.style.left='auto';gear.style.top='auto';gear.style.bottom='5px';
}
function refitStage(){
 for(const el of [dan,dog,prop]){el.style.transition='none';el.style.left='0px';el.style.marginBottom='0px'}
 drawn=false;draw(performance.now());placeGear(true);syncCompactDock();
}
let resizeTimer;
addEventListener('resize',()=>{
 clearTimeout(resizeTimer);refitStage();
 resizeTimer=setTimeout(refitStage,160);
});
addEventListener("scroll",()=>{placeGear(true);syncCompactDock()},{passive:true});
function frame(now){
 if(document.hidden||hidden||dialog.open){last=now;return}
 if(!stopped&&now>freeze&&!stage.querySelector('.actor:focus-visible'))tick+=Math.min(.09,(now-last)/1000);
 last=now;
 if(!stopped||!drawn||now<Math.max(greet,petUntil)+130)draw(now);
 drawn=true;
 syncCompactDock();
}
draw(0);
document.addEventListener('focusin',syncCompactDock);
document.addEventListener('focusout',event=>{
 if(stage.contains(event.relatedTarget))return;
 queueMicrotask(()=>{
 const focused=document.activeElement;

 if(!stage.contains(focused)){tools.hidden=true;toggle.setAttribute('aria-expanded','false');placeGear()}
 scheduleDockCheck();
 })
});
document.addEventListener('visibilitychange',updateLoop);
for(const item of [dan,dog,prop])item.hidden=hidden;
updateLoop();
scheduleDockCheck();
for(const el of [dog,dan]){
 el.onpointerenter=()=>{freeze=performance.now()+950};
 // A focus change can move the character between press and release.
 el.onpointerdown=e=>{
  freeze=performance.now()+1200;
  if(!e.isPrimary||e.button!==0||!el.setPointerCapture)return;
  const box=el.getBoundingClientRect();
  el.setPointerCapture(e.pointerId);
  el.onpointermove=move=>{
   if(move.pointerId!==e.pointerId)return;
   const {clientX:x,clientY:y}=move;
   if(x<box.left||x>box.right||y<box.top||y>box.bottom)el.releasePointerCapture(e.pointerId);
  };
  el.onlostpointercapture=()=>{el.onpointermove=null};
 };
}
let greetingTimer;
function announce(message,language=lang(),delay=2300){
 talk.lang=language;talk.dir='auto';talk.hidden=false;talk.textContent=message;
 live.lang=language;live.textContent='';
 queueMicrotask(()=>{live.textContent=message});
 talk.style.left=Math.max(6,Math.min(innerWidth-talk.offsetWidth-6,dx-talk.offsetWidth/2))+'px';
 clearTimeout(greetingTimer);greetingTimer=setTimeout(()=>talk.hidden=true,delay);
}
dan.onclick=()=>{
 const l=languages[next];next=(next+1)%languages.length;
 greet=freeze=performance.now()+1800;
 announce(copy[l][0],l);
};
const patience=()=>6+Math.floor(Math.random()*9);
let left=patience(),lastPet=0,sequence=0;
let lastPurrAnnouncement=-Infinity;
dog.onclick=()=>{
 const now=performance.now();
 if(now-lastPet>14000)left=patience();
 lastPet=now;petUntil=freeze=now+1250;
 if(--left===0){voice(true);swat();return}
 voice(false);
 if(now-lastPurrAnnouncement>2500){lastPurrAnnouncement=now;announce(w[11])}
 for(let i=-1;i<=1;i++){
  const h=document.createElement('span');h.className='hearts';h.setAttribute('aria-hidden','true');
  h.textContent='♥';h.style.left=(cx+12*i-10)+'px';stage.append(h);
  if(!reduced.matches)h.animate([{transform:'translateY(0)',opacity:1},{transform:'translate('+i*24+'px,-75px)',opacity:0}],{duration:850+i*90,fill:'forwards'});
  setTimeout(()=>h.remove(),1000);
 }
};
function swat(){
 talk.hidden=true;const id=++sequence;
 const cv=dialog.querySelector('canvas');
 screen.hidden=true;dialog.showModal();
 dialog.focus({preventScroll:true});
 updateLoop();
 const start=performance.now();
 const cracks=Array.from({length:15},(_,i)=>[Math.PI*2*(i+Math.random()*.55)/15,Math.random()]);
 function attack(now){
  if(sequence!==id||!dialog.open)return;
  const t=reduced.matches?2:(now-start)/1000;
  if(t>1.65){screen.hidden=false;ok.focus();return}
  const W=cv.width=Math.round(innerWidth/2),H=cv.height=Math.round(innerHeight/2);
  ctx=cv.getContext('2d');
  const k=Math.min(1,t/.78)**2;
  ctx.save();ctx.translate(mix(cx/2,W/2,k),mix(H-20,H*.51,k));
  const z=mix(1,Math.max(W/21,H/18),k);
  ctx.scale(z,z);head(0,0,true,false);ctx.restore();
  if(t>.7){
   const s=Math.min(1,(t-.7)/.36),r=Math.ceil(Math.min(W,H)*.2);
   const x=W*(1.22-.74*s),y=H*(1-.55*s);
   ctx.save();ctx.translate(x,y);ctx.scale(r/8,r/8);
   line(16,18,0,0,6,seal);oval(0,0,8,8,hair);oval(0,2,5,3,'#b96673');
   for(let i=-1;i<=1;i++){oval(i*5,-4,2,2,'#d28584');line(i*5-2,-9,i*5,-6,0,white)}
   ctx.restore();
  }
  if(t>1.02){
   const x=W*.49,y=H*.45;
   for(const [angle,f] of cracks){
    let a=x,b=y;
    for(let i=1;i<11;i++){
     const theta=angle+.1*Math.sin(i*8+f*30),d=Math.max(W,H)*i/10;
     const X=x+Math.cos(theta)*d,Y=y+Math.sin(theta)*d;
     line(a+1,b+1,X+1,Y+1,0,ink);line(a,b,X,Y,0,'#fff');
     if(i<4)line(X,Y,X+Math.cos(theta+.8)*d*.45,Y+Math.sin(theta+.8)*d*.45,0,'#fff');
     a=X;b=Y;
    }
   }
  }
  requestAnimationFrame(attack);
 }
 requestAnimationFrame(attack);
}
ok.onclick=()=>dialog.close();
dialog.onclose=()=>{sequence++;left=patience();lastPet=0;screen.hidden=true;dog.focus({preventScroll:true});freeze=performance.now()+1200};
dialog.addEventListener('close',updateLoop);

})();

// Load site preferences outside the companion animation.
{const editionScript=document.createElement('script');editionScript.src='/locale/editions.js?v=homes3';document.head.append(editionScript)}
