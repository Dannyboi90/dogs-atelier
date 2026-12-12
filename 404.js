(()=>{
'use strict';
const copy={
 en:{lang:'en-US',dir:'ltr',title:'Page not found | catnamed.dog',skip:'Skip to content',heading:'This page wandered off.',eyebrow:'Page not found',body:'Dog is probably sitting on it. The address may be mistyped, or the page may have moved.',home:'Back to the homepage',path:'/'},
 ar:{lang:'ar-SA',dir:'rtl',title:'الصفحة ما لقيناها | catnamed.dog',skip:'تخطّ إلى المحتوى',heading:'هالصفحة سرحت.',eyebrow:'الصفحة ما لقيناها',body:'الظاهر دوغ قعدت فوقها. يمكن العنوان به غلطة، ويمكن الصفحة راحت لمكانٍ ثاني.',home:'ارجعوا للرئيسية',path:'/ar/'},
 cs:{lang:'cs-CZ',dir:'ltr',title:'Stránka nenalezena | catnamed.dog',skip:'Přeskočit na obsah',heading:'Tahle stránka se zatoulala.',eyebrow:'Stránka nenalezena',body:'Dog na ní nejspíš sedí. Možná je v adrese překlep, nebo se stránka přestěhovala.',home:'Zpět na úvodní stránku',path:'/cs/'},
 es:{lang:'es-ES',dir:'ltr',title:'Página no encontrada | catnamed.dog',skip:'Saltar al contenido',heading:'Esta página se ha escapado.',eyebrow:'Página no encontrada',body:'Seguramente Dog está sentada encima. Puede que la dirección esté mal escrita o que la página se haya mudado.',home:'Volver al inicio',path:'/es/'},
 fr:{lang:'fr-FR',dir:'ltr',title:'Page introuvable | catnamed.dog',skip:'Aller au contenu',heading:'Cette page a filé.',eyebrow:'Page introuvable',body:'Dog est probablement assise dessus. Il y a peut-être une erreur dans l’adresse, ou la page a déménagé.',home:'Revenir à l’accueil',path:'/fr/'},
 hi:{lang:'hi-IN',dir:'ltr',title:'पन्ना नहीं मिला | catnamed.dog',skip:'सीधे सामग्री पर जाएँ',heading:'यह पन्ना कहीं चला गया।',eyebrow:'पन्ना नहीं मिला',body:'डॉग शायद उसी पर बैठी है। पता ग़लत लिखा गया हो सकता है, या पन्ने की जगह बदल गई होगी।',home:'मुख्य पन्ने पर लौटें',path:'/hi/'},
 it:{lang:'it-IT',dir:'ltr',title:'Pagina non trovata | catnamed.dog',skip:'Vai al contenuto',heading:'Questa pagina se n’è andata in giro.',eyebrow:'Pagina non trovata',body:'Probabilmente Dog ci si è seduta sopra. L’indirizzo potrebbe essere sbagliato o la pagina potrebbe essersi trasferita.',home:'Torna alla pagina iniziale',path:'/it/'},
 pt:{lang:'pt-BR',dir:'ltr',title:'Página não encontrada | catnamed.dog',skip:'Ir para o conteúdo',heading:'Esta página saiu por aí.',eyebrow:'Página não encontrada',body:'A Dog provavelmente está sentada em cima dela. O endereço pode estar errado ou a página pode ter mudado de lugar.',home:'Voltar para o início',path:'/pt/'},
 ru:{lang:'ru-RU',dir:'ltr',title:'Страница не найдена | catnamed.dog',skip:'Перейти к содержимому',heading:'Эта страница куда-то ушла.',eyebrow:'Страница не найдена',body:'Наверное, Дог на ней сидит. Или в адресе опечатка, или страница переехала.',home:'Вернуться на главную',path:'/ru/'},
 ur:{lang:'ur-PK',dir:'rtl',title:'صفحہ نہیں ملا | catnamed.dog',skip:'اصل مواد پر جائیں',heading:'یہ صفحہ کہیں نکل گیا ہے۔',eyebrow:'صفحہ نہیں ملا',body:'غالباً ڈاگ اسی پر بیٹھی ہے۔ شاید پتا غلط لکھا گیا ہو، یا صفحہ کسی اور جگہ منتقل ہو گیا ہو۔',home:'ابتدائی صفحے پر واپس جائیں',path:'/ur/'}
};
const segment=location.pathname.split('/').filter(Boolean)[0],text=copy[segment]||copy.en;
document.documentElement.lang=text.lang;document.documentElement.dir=text.dir;document.title=text.title;
document.querySelector('meta[name="description"]').content=text.body;
document.querySelector('.cnd-skip').textContent=text.skip;
document.getElementById('not-found-title').textContent=text.heading;
document.getElementById('not-found-eyebrow').textContent=text.eyebrow;
document.getElementById('not-found-description').textContent=text.body;
document.getElementById('not-found-home').textContent=text.home;
document.getElementById('not-found-home').href=text.path;
})();
