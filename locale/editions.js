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
const style=el('link');style.rel='stylesheet';style.href='/locale/editions.css?v=homes3';
document.head.append(style);
const words={"en":"Language Lab|Page languages|Translated editions||Playful readings|Words and scripts|She is a cat named Dog.|One cat. One sentence. Try it in another language, another script, or Morse code.|Try another reading|Read the homepage|Compare translations|Play with Daniel and Dog|Three animal words or signs|Dog’s name, letter by letter|Back to the site","ar":"مختبر اللغات|لغات الموقع|نسخ مترجمة||قراءات للوناسة|كلمات وخطوط|هي قطوة واسمها دوغ.|نفس القطوة ونفس الاسم. جرّبوا تقولونها بلغة ثانية، أو حتى بشفرة مورس.|جرّبوا قراءة ثانية|اقرؤوا الصفحة الرئيسية|قارنوا الترجمات|العبوا مع دانيال ودوغ|ثلاث كلمات أو رموز لحيوانات|اسم دوغ، حرف بحرف|الرجوع للموقع","es":"Laboratorio de idiomas|Idiomas del sitio|Ediciones traducidas||Lecturas divertidas|Palabras y escrituras|Es una gata llamada Dog.|Una gata, una frase. Cambia de idioma, de escritura o de código y fíjate en lo que cambia.|Prueba otra lectura|Leer la portada|Comparar traducciones|Jugar con Daniel y Dog|Tres nombres o signos de animales|El nombre de Dog, letra por letra|Volver al sitio","fr":"Laboratoire de langues|Langues du site|Éditions traduites||Lectures ludiques|Mots et écritures|C’est une chatte qui s’appelle Dog.|Une chatte, une phrase. Changez de langue, d’écriture ou de code et voyez ce que devient la phrase.|Essayer une autre lecture|Lire la page d’accueil|Comparer les traductions|Jouer avec Daniel et Dog|Trois noms ou signes d’animaux|Le nom de Dog, lettre par lettre|Retour au site","it":"Laboratorio linguistico|Lingue del sito|Edizioni tradotte||Letture per gioco|Parole e scritture|È una gatta di nome Dog.|Una gatta, una frase. Cambia lingua, sistema di scrittura o codice e guarda cosa succede alla frase.|Prova un’altra lettura|Leggi la pagina iniziale|Confronta le traduzioni|Gioca con Daniel e Dog|Tre nomi o segni di animali|Il nome di Dog, lettera per lettera|Torna al sito","pt":"Laboratório de idiomas|Idiomas do site|Edições traduzidas||Leituras divertidas|Palavras e escritas|Ela é uma gata chamada Dog.|Uma gata, uma frase. Troque o idioma, a escrita ou o código e veja o que acontece com a frase.|Experimente outra leitura|Ler a página inicial|Comparar traduções|Brincar com Daniel e Dog|Três nomes ou sinais de animais|O nome de Dog, letra por letra|Voltar ao site","cs":"Jazyková laboratoř|Jazyky webu|Přeložené verze||Hravé čtení|Slova a písma|Je to kočka jménem Dog.|Jedna kočka, jedna věta. Změňte jazyk, písmo nebo kód a sledujte, co se s větou stane.|Zkusit jinou verzi|Číst úvodní stránku|Porovnat překlady|Hrát si s Danielem a Dog|Tři názvy nebo znaky zvířat|Jméno Dog po písmenech|Zpět na web","hi":"भाषा प्रयोगशाला|साइट की भाषाएँ|अनूदित संस्करण||मज़ेदार रूप|शब्द और लिपियाँ|ये बिल्ली है। नाम है डॉग।|देखिए, एक ही वाक्य अलग-अलग भाषाओं, लिपियों और कोड में कैसे बदलता है।|दूसरा रूप आज़माएँ|मुखपृष्ठ पढ़ें|अनुवादों की तुलना करें|डैनियल और डॉग के साथ खेलें|जानवरों के तीन नाम या संकेत|Dog का नाम, अक्षर दर अक्षर|साइट पर वापस जाएँ","ur":"زبانوں کی تجربہ گاہ|ویب سائٹ کی زبانیں|ترجمہ شدہ نسخے||دلچسپ انداز|الفاظ اور رسم الخط|یہ بلی ہے۔ نام ہے ڈاگ۔|دیکھیے کہ ایک ہی جملہ مختلف زبانوں، رسم الخط اور کوڈ میں کیسے بدلتا ہے۔|کوئی اور انداز آزمائیں|مرکزی صفحہ پڑھیں|تراجم کا موازنہ کریں|ڈینیئل اور ڈاگ کے ساتھ کھیلیں|جانوروں کے تین نام یا نشان|Dog کا نام، حرف بہ حرف|سائٹ پر واپس جائیں","ru":"Языковая лаборатория|Языки сайта|Переводы||Языковые игры|Слова и письменность|Это кошка по имени Дог.|Одна фраза отправляется в путешествие по языкам, письменностям и кодам. Посмотрите, что с ней станет.|Выбрать другой вариант|Читать главную страницу|Сравнить переводы|Поиграть с Даниэлем и Дог|Три названия или знака животных|Имя Dog по буквам|Вернуться на сайт","tr":"Dil laboratuvarı|Site dilleri|Çeviriler||Eğlenceli okumalar|Sözcükler ve yazılar|O, Dog adında bir kedi.|Aynı cümle başka bir dilde, yazıda ya da kodda nasıl görünür? Bir dene.|Başka bir seçenek dene|Ana sayfayı oku|Çevirileri karşılaştır|Daniel ve Dog ile oyna|Üç hayvan adı veya işareti|Dog’un adı, harf harf|Siteye dön","zh-Hans":"语言实验室|网站语言|翻译版||趣味读法|词语与文字|她是一只名叫 Dog 的猫。|一句话，换种语言、换套文字，甚至换成一串代码，看看它会变成什么样。|换一种读法|阅读首页|对照译文|与 Daniel 和 Dog 一起玩|三个动物名称或符号|逐字母写出 Dog 的名字|返回网站","zh-Hant":"語言實驗室|網站語言|翻譯版||趣味讀法|詞彙與文字|她是一隻名叫 Dog 的貓。|同一句話，換個語言、換套文字，甚至換成一串代碼，會變成什麼樣子？|換個讀法|閱讀首頁|對照譯文|和 Daniel 與 Dog 一起玩|三個動物名稱或符號|逐個字母寫出 Dog 的名字|回到網站","ja":"ことばの実験室|サイトの言語|翻訳版||ことば遊び|単語と文字|ドッグという名前の猫です。|同じひと言を、別の言葉や文字で書いたら？ 符号に変えたら？ 試してみましょう。|別の読み方を試す|ホームを読む|訳を比べる|ダニエルとドッグと遊ぶ|動物の名前や記号を三つ|Dog の名前を一文字ずつ|サイトに戻る","ko":"언어 실험실|사이트 언어|번역판||말놀이|낱말과 문자|이름이 도그인 고양이예요.|같은 문장도 다른 언어나 문자로 쓰면 어떻게 달라질까요? 부호로도 바꿔 보세요.|다른 방식으로 읽기|홈페이지 읽기|번역 비교|다니엘과 도그와 놀기|동물 이름 또는 기호 세 가지|Dog의 이름을 한 글자씩|사이트로 돌아가기","de":"Sprachlabor|Seitensprachen|Übersetzungen||Sprachspiele|Wörter und Schriften|Sie ist eine Katze namens Dog.|Ein Satz, viele Sprachen, Schriften und Codes. Was bleibt von Dog übrig?|Andere Fassung ausprobieren|Zur Startseite|Übersetzungen vergleichen|Mit Daniel und Dog spielen|Drei Tiernamen oder Zeichen|Dogs Name, Buchstabe für Buchstabe|Zurück zur Website","fa":"آزمایشگاه زبان|زبان‌های سایت|ترجمه‌ها||بازی با واژه‌ها|واژه‌ها و خط‌ها|او گربه‌ای به نام داگ است.|یک جمله را از زبانی به زبان دیگر ببرید و ببینید با خط‌ها و رمزهای مختلف چه شکلی می‌شود.|خوانش دیگری را امتحان کنید|خواندن صفحهٔ اصلی|مقایسهٔ ترجمه‌ها|بازی با دانیل و داگ|سه نام یا نشان جانوران|نام داگ، حرف به حرف|بازگشت به سایت","la":"Officina linguarum|Linguae situs|Versiones||Ludi verborum|Vocabula et litterae|Feles est. Nomen ei est Dog.|Una feles, una sententia. Aliam linguam, alias litteras, etiam signa Morsiana tempta.|Aliam versionem tempta|Paginam primam lege|Versiones compara|Lude cum Daniele et Dog|Tria animalium nomina vel signa|Nomen Dog litteratim|Ad situm redi","eo":"Lingva laboratorio|Retejaj lingvoj|Tradukoj||Lingvaj ludoj|Vortoj kaj skriboj|Ŝi estas kato nomata Dog.|Unu kato, unu frazo. Provu alian lingvon, alian skribon aŭ eĉ Morsan kodon.|Provu alian legmanieron|Legu la ĉefpaĝon|Komparu tradukojn|Ludu kun Daniel kaj Dog|Tri bestonomoj aŭ signoj|La nomo Dog, literon post litero|Reen al la retejo","tok":"tomo pi nasin toki|toki lipu|ante toki||musi toki|nimi en sitelen|ona li soweli suwi li jo e nimi To.|soweli wan. toki wan. o lukin e ona lon toki ante anu lon sitelen ante.|o lukin e toki ante|o lukin e lipu open|o lukin sama e toki|o musi lon poka pi jan Tanije en soweli To|nimi soweli anu sitelen|sitelen pi nimi To|o tawa lipu open"},entries=[["zh-Hans","简体中文","她是一只名叫 Dog 的猫。"],["zh-Hant","繁體中文","她是一隻名叫 Dog 的貓。"],["ja","日本語","ドッグという名前の猫です。"],["ko","한국어","이름이 도그인 고양이예요."],["de","Deutsch","Sie ist eine Katze namens Dog."],["tr","Türkçe","O, Dog adında bir kedi."],["fa","فارسی","او گربه‌ای به نام داگ است."],["la","Latina","Fēlēs est. Nōmen eī est Dog."],["egy","Ancient Egyptian","𓃠"],["eo","Esperanto","Ŝi estas kato nomata Dog."],["tok","Toki Pona","ona li soweli suwi li jo e nimi To."],["wak","Wakandan","DOG"],["tlh","Klingon","vIghro'"],["sjn","Neo-Sindarin","muig"],["aure","Aurebesh","DOG"],["hvy","High Valyrian","kēli"],["meow","Meow (Native)","Mrrp? Meow. Meeeow!"],["pirate","Pirate English","Aye, she be a cat. Captain Dog to ye."],["bard","Shakespearean English","A cat she is, though Dog be her name."],["non","Old Norse","ketta"],["binary","Binary",""],["morse","Morse code",""],["emoji","Emoji","🐈 🏷️ 🐕"],["lol","LOLcat","I iz cat. Mai name iz Dog."]];
const translatedNav={"zh-Hans":["catnamed.dog 首页","主导航","语言","猫咪 Dog 正看着镜头。","她叫 Dog。 | catnamed.dog","跳到正文","首页","关于","认识 Dog","家谱","维特鲁威猫 Dog","Dog 的房间","服装工作室","Dog 在想什么","淘气的数学","阅读本页的语言"],"zh-Hant":["catnamed.dog 首頁","主選單","語言","貓咪 Dog 正看著鏡頭。","她叫 Dog。 | catnamed.dog","跳到正文","首頁","關於","認識 Dog","家族樹","維特魯威貓 Dog","Dog 的房間","服裝工作室","Dog 在想什麼","淘氣的數學","閱讀本頁的語言"],"ja":["catnamed.dog ホーム","メインメニュー","言語","カメラをまっすぐ見つめる猫の Dog。","この子の名前は Dog です。 | catnamed.dog","本文へ","ホーム","このサイトについて","Dog を紹介します","家系図","ウィトルウィウスの猫 Dog","Dog の部屋","アトリエ","Dog の頭の中","いたずらの数学","このページの表示言語"],"ko":["catnamed.dog 홈","주 메뉴","언어","카메라를 똑바로 바라보는 고양이 Dog.","이 아이의 이름은 Dog예요. | catnamed.dog","본문으로 건너뛰기","홈","소개","Dog를 소개합니다","가계도","비트루비우스 고양이 Dog","Dog의 방","아틀리에","Dog의 머릿속","장난의 수학","이 페이지의 언어"],"de":["Startseite von catnamed.dog","Hauptnavigation","Sprache","Dog schaut direkt in die Kamera.","Sie heißt Dog. | catnamed.dog","Zum Inhalt","Startseite","Über uns","Das ist Dog","Stammbaum","Die vitruvianische Katze","Dogs Zimmer","Atelier","Was in Dogs Kopf vorgeht","Die Mathematik des Unfugs","Diese Seite lesen auf"],"tr":["catnamed.dog ana sayfası","Ana menü","Dil","Kameraya bakan kedi Dog.","Onun adı Dog. | catnamed.dog","İçeriğe geç","Ana sayfa","Hakkımızda","Dog’la tanış","Soy ağacı","Vitruvius’un kedisi Dog","Dog’un odası","Atölye","Dog’un aklından geçenler","Yaramazlığın matematiği","Bu sayfanın dili"],"fa":["صفحهٔ اصلی catnamed.dog","منوی اصلی","زبان","داگ، گربه‌ای که مستقیم به دوربین نگاه می‌کند.","اسم او داگ است. | catnamed.dog","رفتن به محتوا","خانه","دربارهٔ ما","با داگ آشنا شوید","شجره‌نامه","داگ، گربهٔ ویترویوسی","اتاق داگ","آتلیه","در ذهن داگ","ریاضی شیطنت","زبان این صفحه"],"eo":["Ĉefpaĝo de catnamed.dog","Ĉefa menuo","Lingvo","Dog, la kato, rigardas rekte en la fotilon.","Ŝia nomo estas Dog. | catnamed.dog","Iru al la enhavo","Ĉefpaĝo","Pri ni","Konatiĝu kun Dog","Genealogia arbo","La Vitruvia kato","La ĉambro de Dog","Ateliero","En la kapo de Dog","La matematiko de petolaĵoj","Legu ĉi tiun paĝon en"],"la":["Pagina prima catnamed.dog","Index praecipuus","Lingua","Feles Dog recta in lentem spectat.","Nomen ei est Dog. | catnamed.dog","Ad res ipsas","Initium","De nobis","Cognosce Dog","Stemma","Dog Vitruviana","Cubiculum felis Dog","Officina","Quid cogitat Dog?","Mathematica iocorum","Lege hanc paginam lingua"],"tok":["lipu open pi catnamed.dog","nasin lipu","toki","soweli To li lukin tawa ilo sitelen.","nimi ona li soweli To. | catnamed.dog","o tawa lipu suli","lipu open","mi mute","o kama sona e soweli To","kulupu mama","sitelen sijelo pi soweli To","tomo pi soweli To","tomo len","pilin pi soweli To","nanpa musi","o lukin e lipu ni kepeken toki"]},animalNames={"en":"Cat|Dog|Fish","ar":"قطوة|كلب|سمكة","es":"Gata|Perro|Pez","fr":"Chat|Chien|Poisson","it":"Gatto|Cane|Pesce","pt":"Gato|Cão|Peixe","cs":"Kočka|Pes|Ryba","hi":"बिल्ली|कुत्ता|मछली","ur":"بلی|کتا|مچھلی","ru":"Кошка|Собака|Рыба","tr":"Kedi|Köpek|Balık","zh-Hans":"猫|狗|鱼","zh-Hant":"貓|狗|魚","ja":"猫|犬|魚","ko":"고양이|개|물고기","de":"Katze|Hund|Fisch","fa":"گربه|سگ|ماهی","la":"Feles|Canis|Piscis","eo":"Kato|Hundo|Fiŝo","tok":"soweli meli|soweli|kala"};

// Letter studies drawn on a 16 x 16 grid. The source text stays selectable.
// Alphabet references: omniglot.com/conscripts/{aurekbesh,wakandan}.htm
const glyph={
 wak:['M2 1V9H14V1M8 6V15','M3 1V15M9 15V1H14','M2 15V8H14V15M8 1V12','M2 1H14V15H2M7 7L9 9','M2 1H14L2 15H14Z','M8 1A6 7 0 1 0 8.1 1M8 8h.1','M2 1L14 5L2 8L14 11L2 15','M8 1a2 2 0 1 0 .1 0M8 5a5 5 0 1 0 .1 0M8 10h.1','M2 1L14 15M2 15L14 1','M8 1a2 2 0 1 0 .1 0M8 5V10M2 15Q8 5 14 15','M6 1L15 8L6 15M2 4L11 11M2 12L11 5','M2 1H14V15H2M2 5H10V11H2','M3 15V1L14 5L3 8L14 12Z','M1 7L6 1V15M10 15V1L15 7','M2 1V6H14V1M2 15V10H14V15','M3 15V1H14M8 7L10 9','M2 1Q2 8 8 8T14 1M2 15Q2 8 8 8T14 15M8 1V15','M2 1Q8 14 14 1M8 2V15','M11 1Q0 8 11 15M10 8h.1','M3 15L8 1L14 15M1 1L6 7','M3 1Q18 15 8 15Q-2 15 13 1','M2 1V15H14V1M6 1V11H10V1','M2 6L7 1H14V15M7 1V15','M2 1V15M2 10L14 6V15','M2 1L10 8L2 15M2 8H15','M14 1V15M2 2L14 8L2 14Z'],
 aure:['M1 1V5H9L15 1M1 15V11H9L15 15','M1 5L4 2H12L15 5M1 11L4 14H12L15 11M5 8H11','M3 1V10M8 5V11M13 6V15','M2 2H14L3 15M3 8H9','M1 2L7 15L14 2V15','M4 2H15L10 6H2V14H15M9 1V14','M1 1V14H8L15 2H6V5','M1 2H15M4 8H12M1 14H15','M3 6L9 1V15','M2 8L11 6L15 1L10 14H2','M1 2H14V14H1','M2 8L14 15V1','M14 1H9L3 15H14','M3 1Q0 6 4 15L9 1L15 15','M2 14L5 2H11L14 14Z','M4 1Q-1 6 4 14H13V1','M9 14H2V2H14V6','M2 2H14L5 15','M2 1L14 15V1M1 10L7 14','M8 1V14M1 8L6 14H10L15 8','M2 1V14H14V2H10L7 7','M1 1L8 8L15 1M8 8V15','M1 2H15V14H1Z','M8 2L14 14H2Z','M1 2L7 14H9L15 2H8L10 6','M2 8L7 3H14V14H2V12']
};
function letterLine(node,id,s){
 const ns='http://www.w3.org/2000/svg';
 const line=el('span',null,'letter-line');line.dir='ltr';line.setAttribute('aria-hidden','true');
 for(const token of s.split(/\s+/)){
  const word=el('span',null,'letter-word');
  for(const c of token.toUpperCase()){
   const path=glyph[id][c.charCodeAt(0)-65];
   if(!path){word.append(c);continue}
   const svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
   svg.setAttribute('viewBox','-1 -1 18 18');p.setAttribute('d',path);svg.append(p);word.append(svg);
  }
  line.append(word);
 }
 node.append(line);
}
const gloss={
 egy:['𓃠','𓃡','𓆛'], non:['ketta','hundr','fiskr'], tlh:["vIghro'","qovIj","ghotI'"],sjn:['muig','hû','lim'],hvy:['kēli','jaos','klios']
};
function showStudy(node,id){
 if(glyph[id]){node.textContent='Dog';letterLine(node,id,'Dog');return}
 node.replaceChildren();
 for(const [i,word] of gloss[id].entries()){
  const unit=el('span',null,'reading-unit'),meaning=el('small',(animalNames[locale]||animalNames.en).split('|')[i]);
  meaning.lang=locale;unit.append(meaning,el('bdi',word));node.append(unit);
 }
}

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
const staticHome=root.hasAttribute('data-edition-home');
const reading=staticHome?root.dataset.reading:url.searchParams.get('reading');
const local=url.searchParams.get('lang');
const locale=annex?(Object.hasOwn(words,local)?local:'en'):root.lang.split('-')[0];
const copy=(words[locale]||words.en).split('|');
const split=id=>['egy','non','tlh','sjn','hvy','aure','wak'].includes(id)?5:['meow','emoji','pirate','morse','binary','lol','bard'].includes(id)?4:2;
const find=id=>entries.find(e=>e[0]===id);
const labLink=(l,id)=>labURL+'?lang='+encodeURIComponent(l)+(id?'&sample='+encodeURIComponent(id):'');
const boxNav={"zh-hans":["玩一玩","和 Dog 一起画画","和 Dog 一起搭建"],"zh-hant":["玩一玩","和 Dog 一起畫畫","和 Dog 一起搭建"],"ja":["遊ぶ","ドッグとお絵かき","ドッグと世界づくり"],"ko":["놀기","도그와 그림 그리기","도그와 세계 만들기"],"de":["Spielen","Male mit Dog","Baue mit Dog"],"tr":["Oyunlar","Dog ile boya","Dog ile inşa et"],"fa":["بازی","با داگ رنگ کن","با داگ بساز"],"la":["Ludi","Pinge cum fele Dog","Aedifica cum fele Dog"],"eo":["Ludoj","Pentru kun Dog","Konstruu kun Dog"],"tok":["musi","o kule lon poka pi soweli To","o pali lon poka pi soweli To"]};
const visit=(base,id)=>{
 const x=new URL(base,location.href);
 const game=x.origin===site&&x.pathname.match(/^\/(?:[a-z-]+\/)?(paint-with-dog|build-with-dog)\/$/);
 if(game&&boxNav[id.toLowerCase()]){
  x.pathname='/'+id.toLowerCase()+'/'+game[1]+'/';
  x.searchParams.delete('reading');
 }else if(x.origin===site&&x.pathname.endsWith('/whats-in-a-name/')&&Object.hasOwn(words,id)){
  x.pathname='/'+(id==='en'?'':id.toLowerCase()+'/')+'whats-in-a-name/';
  x.searchParams.delete('reading');
 }else if(x.origin===site&&x.pathname==='/'&&Object.hasOwn(translatedNav,id)){
  x.pathname='/'+id.toLowerCase()+'/';x.searchParams.delete('reading');
 }else x.searchParams.set('reading',id);
 return x.href;
};
function link(text,href,cls){const a=el('a',text,cls);a.href=href;return a}
const fieldText={
 "en": [
  "She’s a cat. I gave her a box. She added a sail.",
  "“You’re on the night shift.”",
  "Dog reaches for the moon from a cardboard boat. A teddy bear keeps watch.",
  "Tap Daniel for a hello. Pet Dog. She’ll let you know when your appointment is over.",
  "Use the three dots to pause, mute or hide them.",
  "Reading",
  "Section",
  "Review",
  "Find",
  "Previous",
  "Next",
  "All",
  "AI-assisted",
  "Machine draft",
  "Unchanged",
  "Missing",
  "Compare the English text with ten working translations. Check names, formulas and dialect examples carefully. Dog certainly will.",
  "No matches",
  "English"
 ],
 "ar": [
  "إيه، دوغ قطوة. عطيتها كرتون فاضي. رجعت لقيتها مركّبة له شراع.",
  "«دانيال، عليك مناوبة الليل.»",
  "دوغ تمدّ كفّها للقمر من قارب كرتون، والدبدوب يراقب.",
  "اضغط على دانيال يسلّم عليك. امسح على دوغ وشف كم مسحة تسمح لك. هي اللي تقرّر.",
  "من الثلاث نقاط تقدر توقف الحركة أو تكتم الصوت أو تخفيهم.",
  "القراءة",
  "القسم",
  "المراجعة",
  "بحث",
  "السابق",
  "التالي",
  "الكل",
  "بمساعدة الذكاء الاصطناعي",
  "مسودة آلية",
  "بدون تغيير",
  "ناقص",
  "قارن النص الإنجليزي بعشر ترجمات تجريبية. انتبه للأسماء والمعادلات وأمثلة اللهجات. دوغ تدقّق في التفاصيل.",
  "ما لقينا نتيجة",
  "الإنجليزية"
 ],
 "es": [
  "Es una gata. Yo le di una caja. Ella le puso una vela.",
  "«Te toca la guardia de noche».",
  "Dog intenta tocar la luna desde un barco de cartón. Un osito hace guardia.",
  "Toca a Daniel para oír un saludo. Puedes acariciar a Dog. Ella decide cuántas veces.",
  "Usa los tres puntos para pausar, silenciar u ocultarlos.",
  "Lectura",
  "Sección",
  "Revisión",
  "Buscar",
  "Anterior",
  "Siguiente",
  "Todo",
  "Con ayuda de IA",
  "Borrador automático",
  "Sin cambios",
  "Falta",
  "Compara cada frase en inglés con sus diez traducciones provisionales. Los nombres, las fórmulas y los ejemplos lingüísticos conservan su forma original.",
  "Sin resultados",
  "Inglés"
 ],
 "fr": [
  "C’est une chatte. Je lui ai donné un carton. Elle en a fait un voilier.",
  "« À toi le quart de nuit. »",
  "Sur un bateau en carton, Dog tend la patte vers la lune. Un ourson monte la garde.",
  "Touchez Daniel pour entendre un bonjour. Vous pouvez caresser Dog. C’est elle qui décide quand ça suffit.",
  "Les trois points permettent de les mettre en pause, de couper le son ou de les masquer.",
  "Lecture",
  "Section",
  "Révision",
  "Rechercher",
  "Précédent",
  "Suivant",
  "Tout",
  "Avec IA",
  "Traduction automatique",
  "Identique",
  "Manquant",
  "Comparez chaque phrase anglaise à ses dix traductions provisoires. Les noms, les formules et les exemples linguistiques gardent leur forme d’origine.",
  "Aucun résultat",
  "Anglais"
 ],
 "it": [
  "È una gatta. Io le ho dato una scatola. Lei ci ha montato una vela.",
  "«Stasera fai tu la guardia.»",
  "Dog cerca di toccare la luna da una barca di cartone. Un orsetto fa la guardia.",
  "Tocca Daniel per sentire un saluto. Puoi accarezzare Dog. Quante volte lo decide lei.",
  "Usa i tre puntini per mettere in pausa, togliere l’audio o nasconderli.",
  "Lettura",
  "Sezione",
  "Revisione",
  "Cerca",
  "Indietro",
  "Avanti",
  "Tutto",
  "Con IA",
  "Bozza automatica",
  "Invariato",
  "Mancante",
  "Confronta ogni frase inglese con le dieci traduzioni provvisorie. Nomi, formule ed esempi linguistici mantengono la forma originale.",
  "Nessun risultato",
  "Inglese"
 ],
 "cs": [
  "Je to kočka. Já jí dal krabici. Ona na ni napnula plachtu.",
  "„Ty máš noční hlídku.“",
  "Dog natahuje tlapku z papírové lodi k měsíci. Medvídek drží hlídku.",
  "Klepněte na Daniela a uslyšíte pozdrav. Dog si můžete pohladit. Kolikrát, o tom rozhoduje ona.",
  "Tři tečky umožňují pozastavit pohyb, vypnout zvuk nebo obě postavičky skrýt.",
  "Čtení",
  "Oddíl",
  "Kontrola",
  "Hledat",
  "Předchozí",
  "Další",
  "Vše",
  "S pomocí AI",
  "Strojový překlad",
  "Beze změny",
  "Chybí",
  "Porovnejte každou anglickou větu s deseti návrhy překladu. Jména, vzorce a jazykové ukázky zůstávají v původním znění.",
  "Bez výsledků",
  "Angličtina"
 ],
 "hi": [
  "हाँ, बिल्ली है। मैंने उसे एक डिब्बा दिया। उसने उस पर पाल तान दिया।",
  "“आज रात पहरा आप देंगे।”",
  "डॉग गत्ते की नाव से चाँद की ओर पंजा बढ़ाती है। एक टेडी बियर पहरा देता है।",
  "डैनियल पर टैप कीजिए और उनका नमस्ते सुनिए। डॉग को सहलाइए। कब रुकना है, वो ख़ुद बता देगी।",
  "तीन बिंदुओं से आप हरकत रोक सकते हैं, आवाज़ बंद कर सकते हैं या दोनों को छिपा सकते हैं।",
  "पाठ",
  "खंड",
  "समीक्षा",
  "खोजें",
  "पिछला",
  "अगला",
  "सभी",
  "एआई की मदद से",
  "मशीनी मसौदा",
  "अपरिवर्तित",
  "अनुपलब्ध",
  "मूल अंग्रेज़ी वाक्यों की तुलना दस भाषाओं में उनके शुरुआती अनुवादों से करें। नाम, सूत्र और भाषाओं के उदाहरण मूल रूप में रखे गए हैं।",
  "कोई नतीजा नहीं",
  "अंग्रेज़ी"
 ],
 "ur": [
  "جی ہاں، بلی ہے۔ میں نے اسے ایک ڈبا دیا۔ اس نے اس پر بادبان تان لیا۔",
  "«آج رات پہرہ آپ دیں گے۔»",
  "ڈاگ گتے کی کشتی سے چاند کی طرف پنجہ بڑھاتی ہے۔ کھلونا ریچھ پہرہ دے رہا ہے۔",
  "سلام سننے کے لیے ڈینیئل پر ٹیپ کریں۔ ڈاگ کو سہلائیں۔ کب رکنا ہے، وہ خود بتا دے گی۔",
  "تین نقطوں سے حرکت روکیں، آواز بند کریں یا دونوں کو چھپائیں۔",
  "پڑھائی",
  "حصہ",
  "جائزہ",
  "تلاش",
  "پچھلا",
  "اگلا",
  "سب",
  "مصنوعی ذہانت کی مدد سے",
  "مشینی مسودہ",
  "بغیر تبدیلی",
  "غائب",
  "اصل انگریزی متن کا دس زبانوں میں ترجمے کے مسودوں سے موازنہ کریں۔ نام، فارمولے اور لسانی مثالیں اپنی اصل صورت میں ہیں۔",
  "کوئی نتیجہ نہیں",
  "انگریزی"
 ],
 "ru": [
  "Она кошка. Я дал ей коробку. Она тут же подняла парус.",
  "«Ночная вахта за тобой».",
  "Дог тянется лапой к луне из картонной лодки. Плюшевый мишка стоит на вахте.",
  "Нажмите на Даниэля, чтобы услышать приветствие. Погладьте Дог. Когда хватит, она решит сама.",
  "В меню с тремя точками можно остановить движение, выключить звук или спрятать обоих.",
  "Чтение",
  "Раздел",
  "Проверка",
  "Поиск",
  "Назад",
  "Вперёд",
  "Все",
  "С помощью ИИ",
  "Машинный перевод",
  "Без изменений",
  "Нет перевода",
  "Сравните английские тексты с десятью черновыми переводами. Имена, формулы и языковые примеры оставлены в оригинале.",
  "Ничего не найдено",
  "Английский"
 ],
 "pt": [
  "Ela é uma gata. Dei uma caixa de papelão para a Dog. Ela pôs uma vela e saiu navegando.",
  "“O turno da noite é seu.”",
  "Dog estica a pata em direção à lua em um barco de papelão. Um ursinho fica de vigia.",
  "Toque no Daniel para ouvir um olá. Pode fazer carinho na Dog. Quem decide quando chega é ela.",
  "Use os três pontos para pausar, silenciar ou esconder os dois.",
  "Leitura",
  "Seção",
  "Revisão",
  "Buscar",
  "Anterior",
  "Próximo",
  "Tudo",
  "Com ajuda de IA",
  "Rascunho automático",
  "Sem alteração",
  "Faltando",
  "Compare cada frase em inglês com dez traduções preliminares. Nomes, fórmulas e exemplos de uso da língua mantêm a forma original.",
  "Nenhum resultado",
  "Inglês"
 ],
 "zh-Hans": [
  "她是只猫。我给她一个纸箱，她转头就给纸箱装了面帆。",
  "“今晚的夜班就交给你了。”",
  "Dog 在纸箱船上伸爪去够月亮。小熊在放哨。",
  "点一下 Daniel，听他打个招呼。再摸摸 Dog。能摸几下，得看她的意思。",
  "点三个圆点可暂停、静音或隐藏他们。",
  "读法",
  "章节",
  "审校",
  "查找",
  "上一页",
  "下一页",
  "全部",
  "AI 辅助",
  "机器初译",
  "未改动",
  "缺失",
  "把英文原文和十种语言的译稿放在一起看。人名、公式和语言示例保留原样。",
  "没有匹配项",
  "英语"
 ],
 "zh-Hant": [
  "她是隻貓。我給她一個紙箱，她轉頭就替它裝了面帆。",
  "「今晚就交給你守夜了。」",
  "Dog 在紙箱船上伸爪去搆月亮。小熊在站崗。",
  "點一下 Daniel，聽他打聲招呼。再摸摸 Dog。能摸幾下，得看她的意思。",
  "點三個圓點可暫停、靜音或隱藏他們。",
  "讀法",
  "章節",
  "校對",
  "搜尋",
  "上一頁",
  "下一頁",
  "全部",
  "AI 輔助",
  "機器初譯",
  "未變更",
  "缺少",
  "把英文原文和十種語言的譯稿放在一起比對。人名、公式和語言範例保留原樣。",
  "找不到符合的項目",
  "英語"
 ],
 "ja": [
  "ドッグは猫です。僕が段ボール箱をあげたら、さっそく帆を立てました。",
  "「じゃ、今夜の見張りは任せたわよ」",
  "段ボールの船から月に手を伸ばすドッグ。クマのぬいぐるみが見張りをしています。",
  "ダニエルをタップすると、挨拶が聞こえます。ドッグもなでてみてください。何回までかは、本人次第です。",
  "三つの点から動きや音を止めたり、二人を隠したりできます。",
  "読み方",
  "セクション",
  "確認",
  "検索",
  "前へ",
  "次へ",
  "すべて",
  "AI 補助",
  "機械翻訳",
  "変更なし",
  "未翻訳",
  "英語の原文と、10言語の翻訳案を並べて読めます。固有名詞、数式、言葉の用例は原文のままです。",
  "一致する項目なし",
  "英語"
 ],
 "ko": [
  "도그는 고양이예요. 제가 종이 상자를 하나 줬더니 거기다 돛을 달았어요.",
  "“그럼 오늘 밤은 네가 망봐.”",
  "도그가 종이 상자 배에서 달을 향해 앞발을 뻗어요. 곰 인형이 망을 봐요.",
  "다니엘을 눌러 인사를 들어 보세요. 도그도 쓰다듬어 보세요. 몇 번까지 허락할지는 도그 마음이에요.",
  "점 세 개를 눌러 움직임이나 소리를 멈추거나 둘 다 숨기세요.",
  "읽기",
  "섹션",
  "검토",
  "검색",
  "이전",
  "다음",
  "전체",
  "AI 지원",
  "기계 번역 초안",
  "변경 없음",
  "누락",
  "영어 원문과 10개 언어로 번역한 초안을 나란히 비교해 보세요. 이름, 수식, 언어 예문은 원문 그대로예요.",
  "검색 결과 없음",
  "영어"
 ],
 "de": [
  "Sie ist eine Katze. Ich gab ihr einen Karton. Sie hisste die Segel.",
  "„Du hast heute Nacht Wache.“",
  "Dog streckt die Pfote aus einem Pappboot zum Mond. Ein Teddybär hält Wache.",
  "Tippe auf Daniel, um einen Gruß zu hören. Streichle Dog. Wie oft? Das entscheidet sie.",
  "Über die drei Punkte kannst du die beiden anhalten, stummschalten oder ausblenden.",
  "Lesart",
  "Abschnitt",
  "Prüfung",
  "Suchen",
  "Zurück",
  "Weiter",
  "Alle",
  "Mit KI",
  "Maschinenübersetzung",
  "Unverändert",
  "Fehlt",
  "Vergleiche die englischen Texte mit zehn Übersetzungsentwürfen. Namen, Formeln und Sprachbeispiele bleiben im Original.",
  "Keine Treffer",
  "Englisch"
 ],
 "tr": [
  "O bir kedi. Ben ona bir kutu verdim, o da kutuya yelken taktı.",
  "“Gece nöbeti sende.”",
  "Dog karton tekneden aya uzanıyor. Oyuncak ayı nöbet tutuyor.",
  "Daniel’e dokun, sana selam versin. Dog’u okşa. Ne zaman yeter diyeceğine o karar verir.",
  "Üç noktadan hareketi durdurabilir, sesi kapatabilir veya ikisini gizleyebilirsin.",
  "Okuma",
  "Bölüm",
  "İnceleme",
  "Ara",
  "Önceki",
  "Sonraki",
  "Tümü",
  "Yapay zekâ destekli",
  "Makine taslağı",
  "Değişmedi",
  "Eksik",
  "İngilizce metinleri on taslak çeviriyle karşılaştır. Adlar, formüller ve dil örnekleri özgün biçimleriyle kalır.",
  "Sonuç yok",
  "İngilizce"
 ],
 "fa": [
  "داگ گربه است. من یک جعبه به او دادم، او هم برایش بادبان درست کرد.",
  "«امشب نگهبانی با توست.»",
  "داگ از قایق مقوایی پنجه‌اش را به سوی ماه دراز می‌کند. خرس عروسکی نگهبانی می‌دهد.",
  "روی دنیل بزنید تا سلام کند. داگ را هم نوازش کنید. اینکه چقدر کافی است با خودش.",
  "از منوی سه‌نقطه می‌توانید حرکت را متوقف کنید، صدا را ببندید یا هر دو را پنهان کنید.",
  "خوانش",
  "بخش",
  "بازبینی",
  "جست‌وجو",
  "قبلی",
  "بعدی",
  "همه",
  "با کمک هوش مصنوعی",
  "پیش‌نویس ماشینی",
  "بدون تغییر",
  "ناقص",
  "متن‌های انگلیسی را با ده پیش‌نویس ترجمه مقایسه کنید. نام‌ها، فرمول‌ها و نمونه‌های زبانی به همان شکل اصلی می‌مانند.",
  "نتیجه‌ای پیدا نشد",
  "انگلیسی"
 ],
 "eo": [
  "Ŝi estas kato. Mi donis al ŝi skatolon. Ŝi aldonis velon.",
  "«Ĉi-nokte vi deĵoros, Daniel.»",
  "Dog etendas piedon al la luno el kartona boato. Ludurso gardas.",
  "Tuŝu Daniel por aŭdi saluton. Karesu Dog. Ŝi sciigos vin, kiam la vizito finiĝos.",
  "Per la tri punktoj vi povas paŭzigi, silentigi aŭ kaŝi ilin.",
  "Legaĵo",
  "Sekcio",
  "Kontrolo",
  "Serĉi",
  "Antaŭa",
  "Sekva",
  "Ĉiuj",
  "Kun helpo de AI",
  "Maŝina malneto",
  "Senŝanĝa",
  "Mankas",
  "Komparu la anglan tekston kun dek provizoraj tradukoj. Atentu la nomojn, formulojn kaj dialektajn ekzemplojn. Dog jam kontrolas ilin.",
  "Neniu rezulto",
  "Angla"
 ],
 "la": [
  "Feles est. Capsam ei dedi. Illa velum addidit.",
  "«Daniel, tua est vigilia nocturna.»",
  "Dog e navicula chartacea ad lunam pedem tendit. Ursulus vigilat.",
  "Danielem tange ut te salutet. Felem Dog demulce. Ipsa dicet quando satis sit.",
  "Tribus punctis motum sistere, sonum tollere aut ambos celare potes.",
  "Lectio",
  "Pars",
  "Recognitio",
  "Quaere",
  "Retro",
  "Porro",
  "Omnia",
  "Arte adiuta",
  "Versio machinalis",
  "Immutata",
  "Deest",
  "Verba Anglica cum decem versionibus adhuc emendandis confer. Nomina, formulas et exempla sermonum diligenter inspice. Dog quoque inspicit.",
  "Nihil inventum",
  "Anglice"
 ],
 "tok": [
  "ona li soweli suwi. mi pana e poki tawa ona. ona li pana e len kon.",
  "“jan Tanije o, mi lape. sina o awen lukin.”",
  "soweli To li lon tomo tawa telo pi lipu kiwen li wile luka e mun. soweli musi li awen lukin.",
  "o luka e jan Tanije la ona li toki tawa sina. o luka suwi e soweli To. ona li wile pini la ona li toki.",
  "o luka e sike lili tu wan la sina ken pini e tawa e kalama e lukin.",
  "toki",
  "kipisi",
  "lukin",
  "o alasa",
  "monsi",
  "sinpin",
  "ale",
  "ilo sona li pona e ni",
  "ilo li ante",
  "sama",
  "ala",
  "o lukin e toki Inli e toki ante luka luka. o lukin pona e nimi e nasin nanpa e nasin toki. soweli To li lukin kin.",
  "ijo ala",
  "toki Inli"
 ]
};
const editionId=annex?locale:find(reading)&&Object.hasOwn(words,reading)?reading:locale;
const labelsForPage=fieldText[editionId]||fieldText.en;
const isEdition=Object.hasOwn(translatedNav,editionId);
const special=/^\/(language-lab|companions|translations)\//;
const homeFor=id=>site+'/'+(id==='en'?'':id.toLowerCase()+'/');
const rtl=id=>['ar','fa','ur'].includes(id);
function setLanguage(id){
 if(root.lang!==id)root.lang=id;
 root.dir=rtl(id)?'rtl':'ltr';
}
function updateAnnex(){
 if(!annex)return;
 setLanguage(locale);
 const a=labelsForPage;
 const body=document.querySelector('main');
 const intro=document.querySelector('body>header,body>.lab-window>header');
 const human=document.getElementById('human');
 if(!labRoot){
  const title=human?copy[11]:copy[10];
  document.title=title+' | catnamed.dog';
  const h=(human?body:intro)?.querySelector('h1')||document.querySelector('h1');
  if(h)h.textContent=title;
  const parent=h?.parentElement;
  const small=parent?.querySelector('small');
  if(small)small.textContent='catnamed.dog / '+copy[0];
  const back=parent?.querySelector('a[href="/"]');
  if(back){back.textContent=copy[14];back.href=homeFor(locale)}
  if(human){
   const paragraphs=body.querySelectorAll('p');
   paragraphs[0].textContent=a[3];paragraphs[1].textContent=a[4];
   for(const [id,key] of [['human','paw-dan'],['cat','paw-dog']]){
    const actor=document.getElementById(key);
    const link=document.getElementById(id);
    const label=()=>link.setAttribute('aria-label',actor.getAttribute('aria-label'));
    label();new MutationObserver(label).observe(actor,{attributeFilter:['aria-label']});
   }
  }else if(document.getElementById('filter')){
   parent.querySelector('p').textContent=a[16];
   const field=k=>document.getElementById(k);
   for(const [i,k] of ['lang','section','filter','search'].entries()){
    field(k).closest('label').firstChild.textContent=a[5+i]+' ';
   }
   field('prev').textContent=a[9];field('next').textContent=a[10];
   field('section').options[0].textContent=a[11];
   [...field('filter').options].forEach((o,i)=>o.textContent=a[11+i]);
   const footer=document.querySelector('footer');
   if(footer&&locale!=='en'){
    const source=el('details'),summary=el('summary',a[18]+' · NLLB-200');
    const original=el('p',footer.textContent);original.lang='en';original.dir='ltr';
    source.append(summary,original);footer.replaceChildren(source);
   }
   const status={'AI-assisted':a[12],draft:a[13],literal:a[14],'needs translation':a[15],'playful rendering':copy[4],edited:a[7]};
   window.cndDesk={status,empty:a[17],missing:a[15]};
   if(!location.hash&&isEdition)field('lang').value=locale;
   field('lang').dispatchEvent(new Event('input'));
  }
 }
}
// Keep locale and activity independent. Only the three first-party hosts take locale routes.
function sameActivity(id){
 const u=new URL(location.href);u.searchParams.set('lang',id);
 const sample=document.getElementById('study-choice')?.value;
 if(sample)u.searchParams.set('sample',sample);
 const readingChoice=document.getElementById('lang')?.value;
 if(readingChoice&&u.pathname==='/translations/')u.hash=readingChoice;
 return u.href;
}
function preserve(a,base,id){
 const source=new URL(base,location.href);
 const current=new URL(location.href);
 const params=new URLSearchParams(source.search);
 const nativeState=document.querySelector('.locale-options a[lang^="en"]');
 if(nativeState){
  const link=new URL(nativeState.href);
  for(const key of ['scene','compare','en','ar','tokens','context']){
    if(link.searchParams.has(key))params.set(key,link.searchParams.get(key));else params.delete(key);
  }
 }
 params.delete('reading');
 if(id)params.set('reading',id);
 source.search=params.toString();
 if(current.hash)source.hash=current.hash;
 if(a.href!==source.href)a.href=source.href;
}
function routePage(){
 const active=annex?locale:reading;
 if(!isEdition&&!annex)return;
 const labels=boxNav[active?.toLowerCase()];
 if(labels)for(const menu of document.querySelectorAll('nav .box-menu')){
  menu.querySelectorAll('summary,a').forEach((node,i)=>node.textContent=labels[i]);
 }
 const hosts=['catnamed.dog','room.catnamed.dog','studio.catnamed.dog'];
 function fix(a){
  const raw=a.getAttribute('href');
  if(!raw||raw.startsWith('#')||a.closest('.dog-options,.cnd-language-picker,.locale-picker,.reading-note,.study-actions,.lab-destination'))return;
  const u=new URL(a.href,location.href);
  if(!hosts.includes(u.hostname)||!u.pathname.endsWith('/')||u.protocol!=='https:')return;
  if(special.test(u.pathname))u.searchParams.set('lang',active);
  else if(isEdition){
   if(u.origin===site&&u.pathname==='/'+active.toLowerCase()+'/')return;
   const updated=visit(u,active);if(a.href!==updated)a.href=updated;return;
  }
  if(a.href!==u.href)a.href=u.href;
 }
 const repair=node=>{
  if(node.nodeType!==1)return;
  if(node.matches('a[href]'))fix(node);
  node.querySelectorAll('a[href]').forEach(fix);
 };
 repair(document.body);
 new MutationObserver(rs=>{
  for(const r of rs)if(r.type==='attributes')fix(r.target);else r.addedNodes.forEach(repair);
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
}

if(annex){
 const holder=document.getElementById('cnd-extra-nav');
 const navLang=Object.hasOwn(window.dogHeaders,locale)?locale:'en';
 holder.innerHTML=window.dogHeaders[navLang];
 if(Object.hasOwn(translatedNav,locale)){
  const texts=translatedNav[locale],nav=holder.querySelector('nav');
  const menu=holder.querySelector('.cnd-language-picker');
  menu.lang=locale;menu.dir=locale==='fa'?'rtl':'ltr';
  menu.querySelector('ul').setAttribute('aria-label',texts[2]);
  nav.setAttribute('aria-label',texts[1]);
  for(const x of nav.querySelectorAll('a,summary')){
   const i=['Home','About','Meet Dog','Family Tree','Vitruvian Dog','Dog’s Room','Atelier','Inside Dog’s Head','The math of mischief'].indexOf(x.textContent.trim());
   if(i>=0)x.textContent=texts[i+6];
  }
  holder.querySelector('.cnd-wordmark').setAttribute('aria-label',texts[0]);
  for(const a of holder.querySelectorAll('a:not(.cnd-language-picker a)'))a.href=visit(a.href,locale);
 }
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
  for(const n of [1,2,4,5]){
   const group=el('optgroup');group.label=copy[n];
   for(const [id,name] of options.filter(x=>(native.includes(x)?1:split(x[0]))===n))group.append(new Option(name,id));
   select.append(group);
  }
  const render=()=>{
   const [id,name,sample]=options.find(o=>o[0]===select.value);
   const kind=native.some(n=>n[0]===id)?1:split(id);
   output.dir='auto';output.lang=kind===4||glyph[id]?'en':id;
   if(kind===5)showStudy(output,id);else output.textContent=sample||play(id,'She is a cat named Dog.');
   note.textContent=kind===5?(['wak','aure'].includes(id)?copy[13]:copy[12]):copy[kind];
   jump.hidden=false;
   jump.href=kind===1?site+'/'+(id==='en'?'':id+'/'):visit(site+'/',id);
   desk.href=site+'/translations/?lang='+locale+([1,5].includes(kind)?'':'#'+id);
   pair.href=site+'/companions/?lang='+locale;
   if(kind===5)jump.hidden=true;
  };
  const chosen=url.searchParams.get('sample');
  select.value=options.some(o=>o[0]===chosen)?chosen:locale;
  select.onchange=()=>{render();url.searchParams.set('sample',select.value);history.replaceState(null,'',url)};
  const listen=el('button',document.getElementById('paw-dan')?.getAttribute('aria-label')||copy[11],'study-go listen');
  listen.type='button';
  const spoken=el('bdi',null,'study-greeting');spoken.dir='auto';
  const syncListen=()=>{
   listen.hidden=!Object.hasOwn(words,select.value);
   listen.textContent=document.getElementById('paw-dan')?.getAttribute('aria-label')||copy[11];
   spoken.textContent='';
  };
  listen.onclick=()=>{listen.dispatchEvent(new CustomEvent('cnd-hello',{bubbles:true,detail:{id:select.value}}))};
  select.addEventListener('change',syncListen);
  const actions=el('div',null,'study-actions');actions.append(listen,spoken,jump,desk,pair);
  sheet.append(source,choose,select,output,note,actions);labRoot.replaceChildren(intro,sheet);render();syncListen();
 }
}
function install(header){
 const nav=header.querySelector('nav'),picker=header.querySelector('.cnd-language-picker,.locale-picker');
 if(!nav||!picker||nav.querySelector('.lab-destination'))return;
 const menu=picker.querySelector('ul,.locale-options');
 menu.querySelectorAll('[data-edition-link]').forEach(li=>li.remove());
 nav.querySelector('[data-lab-entry]')?.remove();
 const native=[...menu.querySelectorAll('a[hreflang],a[data-page-lang]')];
 if(!native.length)return;
 const base=native.find(a=>a.lang.startsWith('en'))?.href||location.href;
 const ui=annex?locale:(find(reading)&&Object.hasOwn(words,reading)?reading:(picker.lang||root.lang).split('-')[0]),labels=(words[ui]||words.en).split('|');
 const dest=link(labels[0],labLink(ui,find(reading)?reading:labRoot?document.getElementById('study-choice')?.value:null),'cnd-link lab-destination');
 dest.lang=ui;if(labRoot)dest.setAttribute('aria-current','page');nav.append(dest);
 menu.classList.add('dog-options');
 function row(a){
  if(menu.tagName==='UL'){const li=el('li');li.append(a);return li}return a;
 }
 const refreshLinks=()=>{
  for(const a of native){
   if(annex)a.href=sameActivity(a.lang.split('-')[0]);
   else preserve(a,a.href,null);
  }
  for(const a of menu.querySelectorAll('a[data-reading]')){
   const id=a.dataset.reading;
   if(split(id)!==2)continue;
   if(annex)a.href=sameActivity(id);
   else preserve(a,visit(base,id),new URL(visit(base,id)).searchParams.get('reading'));
  }
 };
 picker.addEventListener('toggle',refreshLinks);
 picker.addEventListener('focusin',refreshLinks);
 addEventListener('hashchange',refreshLinks);
 document.addEventListener('change',()=>queueMicrotask(refreshLinks));
 const label=n=>{const title=el('span',labels[n],'dog-option-group');const wrap=row(title);wrap.classList.add('dog-group-row');return wrap};
 menu.prepend(label(1));
 for(const n of [2,4,5]){
  menu.append(label(n));
  for(const [id,name] of entries.filter(e=>split(e[0])===n)){
   const href=n>2?labLink(ui,id):annex?sameActivity(id):visit(base,id);
   const a=link(name,href,'dog-option');a.dataset.reading=id;a.dir='auto';
   if(n<4)a.lang=id;
   if((reading===id&&!labRoot)||(annex&&locale===id)){
    native.forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');
    const summary=picker.querySelector('summary'),nameNode=summary.querySelector('bdi,span');
    if(nameNode){nameNode.textContent=name;nameNode.lang=id}
    summary.setAttribute('aria-label',labels[1]+' · '+name);
   }
   menu.append(row(a));
  }
 }
 refreshLinks();
 picker.addEventListener('keydown',e=>{if(e.key==='Escape'){picker.open=false;picker.querySelector('summary').focus()}});
 picker.addEventListener('toggle',()=>{if(picker.open)menu.scrollTop=0});
 document.addEventListener('pointerdown',e=>{if(picker.open&&!picker.contains(e.target))picker.open=false});
 if(reading&&location.hostname==='studio.catnamed.dog')for(const a of native){const fresh=a.cloneNode(true);fresh.removeAttribute('data-lang');a.replaceWith(fresh)}
}
document.querySelectorAll('.cnd-header,header.mast').forEach(install);
updateAnnex();
routePage();
if(labRoot){const listen=labRoot.querySelector('.listen');const dan=document.getElementById('paw-dan');if(dan&&listen)new MutationObserver(()=>{listen.textContent=dan.getAttribute('aria-label')}).observe(dan,{attributeFilter:['aria-label']})}
function refitCompanions(){
 if(document.getElementById('paw-stage'))window.dispatchEvent(new Event('scroll'));
}
if(annex||reading){
 requestAnimationFrame(refitCompanions);
 style.addEventListener('load',refitCompanions);
}

if(!staticHome&&!annex&&find(reading)&&locale==='en'){
 const [id,title]=find(reading),kind=split(id);
 const notice=el('div',null,'reading-note');
 const original=new URL(location.href);original.searchParams.delete('reading');
 const back=link('English',original.href);
 const badges={"tr":"Yapay zekâ destekli çeviri","de":"KI-gestützte Übersetzung","ja":"AIを活用した翻訳","ko":"AI를 활용한 번역","fa":"ترجمه با کمک هوش مصنوعی","eo":"Traduko helpe de AI","zh-Hans":"AI 辅助翻译","zh-Hant":"AI 輔助翻譯","la":"Versio ope intellegentiae artificialis facta","tok":"ilo sona li ante e toki ni"};
 const status=el('span',title+' · '+(badges[id]||(kind===5?(glyph[id]?'Letter study':'Vocabulary study'):'Playful reading')));
 if(kind===2)status.lang=id;
 notice.append(status,back);
 if(kind===5){
  const sample=el('div',null,'reading-gloss');
  if(glyph[id]){
   const h=document.querySelector('main h1,h1');
   const sampleText=h?.innerText.trim().replace(/\s+/g,' ')||document.title.split('|')[0].trim();
   sample.append(el('span',sampleText));letterLine(sample,id,sampleText);
  }else showStudy(sample,id);
  notice.append(sample);
 }
 const header=[...document.querySelectorAll('.cnd-header,header.mast')].find(x=>x.getClientRects().length);
 if(header)header.after(notice);
 const stars=new Set(['catnamed.dog','room.catnamed.dog','studio.catnamed.dog']);
 for(const a of document.querySelectorAll('a[href]')){
  if(kind===2||a===back||a.closest('details.cnd-language-picker,details.locale-picker,.lab-destination,.reading-note')||a.getAttribute('href').startsWith('#'))continue;
  const target=new URL(a.href,location.href);
  if(stars.has(target.hostname)&&target.pathname.endsWith('/')&&!/^\/(language-lab|translations|companions)\//.test(target.pathname))a.href=visit(target,id);
 }
 if(location.hostname==='studio.catnamed.dog')back.addEventListener('click',e=>{
  const base=document.querySelector('.cnd-language-picker a[lang^="en"]');
  if(base&&!e.ctrlKey&&!e.metaKey){e.preventDefault();base.click()}
 });
 function start(data){
  const table=new Map();
  if(data)setLanguage(id);
  if(data)data.src.forEach((s,i)=>{const text=data.dict[id][i];if(text)table.set(s,text)});
  if(data){
   const canonical=document.querySelector('link[rel=canonical]');
   if(canonical)canonical.href=visit(canonical.href,id);
   for(const region of document.querySelectorAll('main,.cnd-header nav,header.mast nav,footer'))region.lang=id;
   const top=document.querySelector('.cnd-language-picker,.locale-picker');
   if(top){
    const summary=top.querySelector('summary');
    summary?.setAttribute('aria-label',table.get('Language')+' · '+title);
    if(summary?.firstChild?.nodeType===3&&summary.firstChild.data.includes('Page language'))summary.firstChild.data=table.get('Page language')+' · ';
   }
  }
  const additions=[["140 pieces ready. Choose a portrait angle, then try an item.","Silky, moderately long; pointed with or without white","A plural address suits Dog’s imaginary staff. يا زين sounds admiring; the accusation makes it pointed.","وش له asks why. The line is a Qasimi/Najdi-style rendering, not a marker exclusive to Qasim or a phonetic transcription."],{"zh-Hans":["140 件单品已就绪。选择肖像角度，再试穿一件。","丝滑、中长，重点色，可有或没有白斑","用复数称呼 Dog 想象中的工作人员很合适。يا زين 听起来像赞美，配上指责就带了讽刺。","وش له 是问原因。这句话模仿卡西姆和内志的说法，并非当地独有的标记或音标。"],"zh-Hant":["140 件單品已備妥。請選擇肖像角度，然後試穿。","絲滑、中長，重點色，可有或沒有白斑","複數稱呼很適合 Dog 想像中的員工。يا زين 聽來像讚美，配上指責就帶了諷刺。","وش له 是問原因。這句話模仿卡西姆與內志的說法，並非當地獨有的標記或音標。"],"ja":["アイテムは140点。顔の向きを選んで、試着してみましょう。","絹のような中長毛。ポイントカラーで、白い斑の有無はさまざま","Dogの想像上のスタッフには複数形で呼びかけます。يا زين は褒め言葉に聞こえますが、非難と合わせると皮肉になります。","وش له は理由を尋ねます。カスィームやナジュド風の表現例で、カスィーム特有の特徴でも発音記号でもありません。"],"ko":["아이템 140개가 준비됐어요. 얼굴 방향을 고른 뒤 하나씩 입혀 보세요.","비단처럼 부드러운 중장모, 흰 무늬가 있거나 없는 포인트 무늬","도그의 상상 속 직원들에게는 복수형이 어울려요. يا زين 은 칭찬처럼 들리지만 비난과 함께 쓰면 빈정거리는 말이 돼요.","وش له 는 이유를 물어요. 카심과 나지드식 표현의 예로, 카심만의 특징이나 발음 표기는 아니에요."],"de":["140 Teile stehen bereit. Wähle die Blickrichtung und probiere ein Teil an.","Seidig, mittellang, mit dunklen Abzeichen und optionalen weißen Flecken","Der Plural passt zu Dogs imaginärem Personal. يا زين klingt wie ein Lob, wird aber durch den Vorwurf zur Spitze.","وش له fragt nach dem Grund. Das Beispiel orientiert sich an Qasim und Nadschd. Es ist weder eine Lautschrift noch ein eindeutiges Merkmal für Qasim."],"tr":["140 parça hazır. Bir portre açısı seçip bir parçayı dene.","İpeksi, orta uzunlukta, beyaz lekeli veya lekesiz koyu uçlu tüyler","Dog’un hayali çalışanlarına çoğul hitap yakışıyor. يا زين övgü gibi duyulsa da suçlamayla birleşince iğneleyici oluyor.","وش له nedenini sorar. Bu, Kasım ve Necid ağızlarını örnekleyen bir söyleyiş. Yalnızca Kasım’a özgü bir işaret ya da sesçil yazım değil."],"fa":["۱۴۰ مورد آماده است. زاویهٔ چهره را انتخاب کنید و یک مورد را امتحان کنید.","ابریشمی و نیمه‌بلند، با انتهای تیره، با یا بدون لکه‌های سفید","برای کارکنان خیالی داگ خطاب جمع مناسب است. يا زين شبیه تحسین است، اما کنار گلایه کنایه‌آمیز می‌شود.","وش له یعنی چرا. این جمله نمونه‌ای از سبک گفتار قصیم و نجد است و ویژگی انحصاری قصیم یا آوانویسی نیست."],"eo":["140 eroj pretas. Elektu la angulon de la portreto kaj provu eron.","Silkeca, mezlonga, kun malhelaj ekstremaĵoj kaj eventuale blankaj makuloj","Dog imagas tutan personaron, do taŭgas pluralo. يا زين sonas laŭde, sed la akuzo faras ĝin pika.","وش له demandas kial. La ekzemplo sekvas la stilon de Kasimo kaj Naĝdo. Ĝi estas nek apartaĵo nur de Kasimo nek fonetika transskribo."],"la":["140 res paratae sunt. Elige quo vultus spectet, deinde unam proba.","Pili sericei, modice longi, extremis obscuris, cum albo vel sine eo","Dog multos sibi ministros fingit, ideo plurali utitur. يا زين laudem sonat, sed cum crimine mordet.","وش له causam quaerit. Exemplum more regionum Qasim et Najd scriptum est. Nec proprium est solius Qasim nec sonos ad litteram reddit."],"tok":["ijo 140 li awen. o pana e nasin lukin. o kepeken ijo wan.","linja li suwi li suli lili. open ona li pimeja. walo li ken lon.","soweli To li toki tawa jan pali mute pi insa lawa ona. يا زين li sama toki pona. toki ike poka li ante e ona.","وش له li toki e ni: tan seme? ni li nasin toki pi ma Kasimi pi ma Nasi. ma ante kin li ken toki sama. ni li sitelen pi kalama ale ala."]}];
   if(data){
    additions[0].forEach((key,i)=>table.set(key,additions[1][id][i]));
    const qasimiNote={
     "de": "Qasimi ist eine der Mundarten des Nadschd. Die Menschen in Qassim sprechen einige Konsonanten unterschiedlich aus. Studien belegen sowohl lokale Affrikaten als auch weiter verbreitete Verschlusslaute. An der Schreibweise وش allein lässt sich die Aussprache nicht erkennen.",
     "tr": "Kasım ağzı, Necid ağızlarından biridir. Araştırmalara göre Kasım’da bazı ünsüzlerin söylenişi değişir. Yerel kapantılı sürtünmeli sesler de daha yaygın olan patlamalı sesler de duyulur. Birinin nasıl söyleyeceğini yalnızca وش yazısına bakarak anlayamayız.",
     "zh-Hans": "卡西姆方言只是内志阿拉伯语的一个分支。研究发现，说卡西姆方言的人对一些辅音有不同的读法，有人读成当地的塞擦音，有人读成较常见的塞音。只看写下来的 وش，无法判断说话的人会怎么读。",
     "zh-Hant": "卡西姆方言只是內志阿拉伯語的一個分支。研究發現，說卡西姆方言的人對某些子音有不同的讀法，有人唸成當地的塞擦音，有人唸成較常見的塞音。只看寫下來的 وش，無法判斷說話的人會怎麼唸。",
     "ko": "카심 방언은 나지드 지역의 여러 방언 중 하나예요. 연구에 따르면 카심 방언 화자들은 일부 자음을 지역 특유의 파찰음으로 발음하기도 하고 더 널리 쓰이는 파열음으로 발음하기도 해요. وش라는 글자만 봐서는 어떤 소리를 낼지 알 수 없어요.",
     "ja": "カスィーム方言はナジュド地方の方言の一つです。研究によると、一部の子音は話し手によって、地元特有の破擦音にも、より広く使われる破裂音にもなります。وش という表記だけでは、実際にどう発音するかは分かりません。",
     "fa": "گویش قصیم یکی از گویش‌های نجد است. پژوهش‌ها نشان می‌دهد که گویشوران قصیم بعضی همخوان‌ها را گاهی به صورت انسایشی محلی و گاهی به صورت انسدادی رایج‌تر تلفظ می‌کنند. از روی شکل نوشتاری «وش» به تنهایی نمی‌توان فهمید گوینده کدام صدا را به کار می‌برد.",
     "eo": "La dialekto de Kasimo estas unu el la dialektoj de Naĝdo. Esploroj montras, ke por kelkaj konsonantoj parolantoj en Kasimo uzas jen lokajn afrikatojn, jen pli disvastigitajn plozivojn. La skriba formo وش sola ne malkaŝas la prononcon.",
     "la": "Sermo regionis Qasim unus est ex variis sermonibus regionis Najd. Ut investigatores docuerunt, incolae regionis Qasim quasdam consonantes modo ut affricatas loci proprias, modo ut occlusivas latius usitatas pronuntiant. Ex sola scriptura وش intellegi nequit quo sono quis usurus sit.",
     "tok": "toki ma Kasimi li toki wan tan kulupu toki pi ma Nasi. jan sona li kute e ni: jan pi ma Kasimi li kalama e sitelen sama kepeken nasin ante. jan li ken kepeken kalama pi ma ona taso anu kalama pi ma mute. sina lukin e sitelen وش taso la sina ken ala sona e kalama."
};
    table.set("Qasimi is a Najdi variety, not a synonym for all Najdi speech. Research documents variation in how Qasimi speakers pronounce particular consonants, including local affricates and more widely used stops. A written line with وش can’t tell you which sound a speaker will use.",qasimiNote[id]);
    const roomLabels=['Cat tree: Dog climbs to the top','Her red playpen: nap time inside','Blanket on the sofa: kneading time','Laptop: she takes over the keyboard','TV: watch the singer with her','Her blue cube house: she claims the roof','Dining chair: she races up it'];
    const localizedRoom={"zh-Hans":"爬猫树|在红色围栏里打盹|在沙发毯子上踩奶|占领笔记本电脑键盘|一起看电视里的歌手|爬上蓝色小屋的屋顶|跳上餐椅","zh-Hant":"爬貓樹|在紅色圍欄裡打盹|在沙發毯子上踩奶|佔領筆記電腦鍵盤|一起看電視上的歌手|爬上藍色小屋的屋頂|跳上餐椅","ja":"キャットタワーに登る|赤いサークルで昼寝|ソファの毛布をふみふみ|ノートパソコンのキーボードを占領|テレビの歌手を一緒に見る|青いハウスの屋根に乗る|食卓の椅子に飛び乗る","ko":"캣타워 오르기|빨간 울타리 안에서 낮잠 자기|소파 담요에 꾹꾹이 하기|노트북 키보드 차지하기|텔레비전에서 가수 함께 보기|파란 집 지붕 오르기|식탁 의자로 뛰어오르기","de":"Den Kratzbaum erklimmen|Im roten Laufstall schlafen|Die Sofadecke kneten|Die Laptoptastatur besetzen|Der Sängerin im Fernsehen zusehen|Auf das blaue Häuschen klettern|Auf den Esszimmerstuhl springen","tr":"Kedi ağacına tırman|Kırmızı oyun parkında uyu|Koltuk örtüsünü yoğur|Dizüstü bilgisayarın klavyesine yerleş|Televizyondaki şarkıcıyı izle|Mavi evin çatısına çık|Yemek sandalyesine atla","fa":"بالا رفتن از درخت گربه|چرت زدن در محوطهٔ قرمز|ورز دادن پتوی مبل|نشستن روی صفحه‌کلید لپ‌تاپ|تماشای خواننده در تلویزیون|رفتن روی سقف خانهٔ آبی|پریدن روی صندلی غذاخوری","eo":"Grimpi la katarbon|Dormi en la ruĝa ludejo|Knedi la kovrilon sur la sofo|Okupi la tekokomputilan klavaron|Spekti la kantiston en televido|Grimpi sur la bluan dometon|Salti sur la manĝoseĝon","la":"Arborem ascende|In saepto rubro dormi|Stragulum in lecto preme|Claves computatri occupa|Cantantem in televisione specta|Tectum caeruleum ascende|In sellam sali","tok":"o tawa sewi kasi|o lape lon tomo loje|o noka e len supa|o lon ilo sitelen|o lukin e jan kalama|o lon sewi tomo laso|o tawa sewi supa moku"};
    roomLabels.forEach((key,i)=>table.set(key,localizedRoom[id].split('|')[i]));
    table.set("Poke Dog's tail",table.get('Poke Dog’s tail'));
    back.lang='en';back.dir='ltr';
    const meta=document.querySelector('meta[name=description]');
    if(meta&&table.has(meta.content))meta.content=table.get(meta.content);
   }
  const playful=kind===4,code=id==='binary'||id==='morse';
  const exclude='script,style,pre code,template,textarea,[contenteditable],input,.dog-options,.cnd-lang,.locale-picker,.reading-note,.lab-destination,.cnd-wordmark,#paw-stage,#paw-error,.token-list,svg,[translate=no],#nav-ar,.card .quote[lang],.arabic-intro,.field-story';
  const done=new WeakMap(),clean=s=>s.replace(/\s+/g,' ').trim();
  function translated(s){
   if(table.has(s))return table.get(s);
   const t=x=>table.get(x)||x;
   let m=s.match(/^(Over|Within) budget: (\d+) \/ 64$/);
   if(m)return t(m[1]+' budget: {total} / 64').replace('{total}',m[2]);
   m=s.match(/^(\d+) tokens · encoding order$/);
   if(m)return t('{count} tokens · encoding order').replace('{count}',m[1]);
   m=s.match(/^Showing (.+) in English, Saudi Arabic, and (.+?)(, with tokens)?\.$/);
   if(m)return t('Showing {scene} in English, Saudi Arabic, and {language}'+(m[3]||'')+'.').replace('{scene}',()=>t(m[1])).replace('{language}',()=>t(m[2]));
   if(/^(Steps|Weights|Answer|Prompt|Draws|Free|Chance|Loss|History|Reply reserve|Note) · /.test(s))return s.split(' · ').map(t).join(' · ');
   if(/^Show (Clothes|Jewelry|Accessories|Makeup)$/.test(s))return t('Show')+' · '+t(s.slice(5));
   if(s.endsWith(' …')&&table.has(s.slice(0,-2)))return t(s.slice(0,-2))+' …';
   return '';
  }
  const convert=s=>translated(s)||(playful&&/[A-Za-z]/.test(s)&&s!=='Dog'&&s!=='Dog.'&&!/^https?:/.test(s)?play(id,s):'');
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
   if(!playful&&parent.childElementCount===0&&!parent.closest('[lang]:not([lang^=en]):not([lang="'+id+'"])')){parent.lang=id;if(id==='fa'&&!parent.hasAttribute('dir'))parent.dir='rtl'}
   if(code)parent.classList.add('reading-code');
   if(playful&&!parent.title)parent.title=s;
  }
  const attrs=['aria-label','aria-description','aria-valuetext','title','alt','placeholder','data-label-resume','data-label-pause'];
  function translateAttributes(e){
   if(playful||e.closest('#paw-stage,#paw-error,.reading-note,.dog-options,.locale-picker,#nav-ar,svg,[translate=no]'))return;
   for(const k of attrs){
    const val=e.getAttribute(k);if(!val)continue;
    const value=translated(clean(val));
    if(value&&value!==val)e.setAttribute(k,value);
   }
  }
  function scan(el){
   if(el.nodeType===3){translate(el);return}
   if(el.nodeType!==1)return;
   if(!playful){translateAttributes(el);el.querySelectorAll(attrs.map(a=>'['+a+']').join(',')).forEach(translateAttributes)}
   if(el.closest(exclude))return;
   const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   while(w.nextNode())translate(w.currentNode);
  }
  if(!playful){
   const h=document.getElementById('hero-title');
   if(h&&table.has('Her name is Dog.')){h.textContent=table.get('Her name is Dog.');h.lang=id}
   if(table.has(document.title))document.title=table.get(document.title);
   if(id==='fa'){const main=document.querySelector('main');if(main)main.dir='rtl'}
  }
  scan(document.body);root.dataset.reading=id;requestAnimationFrame(refitCompanions);
  new MutationObserver(records=>{
   for(const r of records){if(r.type==='characterData')translate(r.target);else if(r.type==='attributes')translateAttributes(r.target);else r.addedNodes.forEach(scan)}
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:!playful,...(playful?{}:{attributeFilter:attrs})});
 }
 if(kind===5)return;
 if(kind===4)start(null);
 else{
  const script=el('script');script.src='/locale/readings-v1.js?v=voices3';
  script.onload=()=>start(window.cndReadingData);
  script.onerror=()=>{status.textContent='Preview unavailable · English'};
  document.head.append(script);
 }
}
})();