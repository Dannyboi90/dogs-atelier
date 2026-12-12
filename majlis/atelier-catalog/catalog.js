'use strict';
const catalog={
cape:[
['Midnight velvet','مخمل نصّ الليل','cloth',0],
['Garnet silk','حرير رمّاني','cloth',1],
['Ivory dinner jacket','جاكيت عاجي','cloth',2],
['Sapphire quilt','رداء ياقوت مبطّن','cloth',3],
['Rose brocade','بروكار وردي','cloth',4],
['Emerald mantle','رداء زمردي','cloth',5],
['Charcoal waistcoat','صديري فحمي','front',0],
['Apricot organza','أورغانزا مشمشي','front',1],
['Mauve tuxedo','تاكسيدو موف','front',2],
['Copper damask','داماسك نحاسي','front',3]],
pearls:[
['Pearl constellation','طوق لولو ونجمة','jewel',0],
['Emerald medallion','قلادة زمرد','jewel',1],
['Ice sapphire strand','طوق ياقوت جليدي','jewel',2],
['Garnet crescent','هلال رمّاني','jewel',3],
['Amber droplets','قطرات كهرمان','jewel',4],
['Rose-gold opals','أوبال على ذهب وردي','jewel',5],
['Lapis arc','قوس لازورد','jewel2',0],
['Silver moonstones','أحجار قمر وفضّة','jewel2',1],
['Sunburst amber','كهرمان بشكل شمس','jewel2',2],
['Rose quartz and seed pearls','كوارتز وردي ولولو ناعم','jewel2',3]],
tiara:[
['Midnight sapphire tiara','تاج ياقوت نصّ الليل','acc',0,'head'],
['Ivory satin bow','فيونكة ساتان عاجي','acc',1,'neck'],
['Seed-pearl comb','مشط لولو ناعم','acc',2,'head'],
['Indigo velvet fascinator','زينة مخمل نيلية','acc',3,'head'],
['Lapis crescent','هلال لازورد','acc',4,'head'],
['Ruby silk bow','فيونكة حرير ياقوتي','acc',5,'neck'],
['Plum silk bow tie','ربطة حرير برقوقي','acc2',0,'neck'],
['Gold filigree star','نجمة ذهب مشغول','acc2',1,'head'],
['Forest velvet bow','فيونكة مخمل أخضر','acc2',2,'head'],
['Amethyst moon comb','مشط هلال وجمشت','acc2',3,'head']],
kohl:[
['Gold dust','ذرّات ذهب','beauty',0],
['Violet smoke','لمعة بنفسجي مدخّنة','beauty',1],
['Midnight kohl','كحل نصّ الليل','beauty',2],
['Rose copper','نحاس وردي','beauty',3],
['Turquoise gleam','لمعة فيروز','beauty',4],
['Pearl glints','بريق لولو','beauty',5],
['Copper veil','كحل نحاسي ناعم','beauty2',0],
['Plum shimmer','لمعة برقوقية','beauty2',1],
['Ice-blue sheen','لمعة أزرق جليدي','beauty2',2],
['Warm umber smoke','كحل بني دافي','beauty2',3]]
};
const sheets={cloth:[3,2],profile:[3,2],front:[2,2],side:[2,2],jewel:[3,2],jewel2:[2,2],acc:[3,2],acc2:[2,2],beauty:[3,2],beauty2:[2,2]};
const catalogSizes={cape:[1,.99,.97,.97,.96,1,.94,.74,.91,.98],pearls:[1,.92,.97,.99,.91,1,.91,.94,.90,1],tiara:[1,.92,.89,1,.82,.91,1,.91,.94,.88],kohl:[1,1.02,1,1,.91,.99,1,1.05,1.04,1]};

// Shared by both independent fittings.
catalog.tiara.push(...[["Diamond lattice","تاج الألماس","salon",0,"head"],
["Ruby sovereign","تاج الياقوت الأحمر","salon",1,"head"],
["Pearl coronet","تاج اللولو","salon",2,"head"],
["Sapphire sunrise","شروق الياقوت","salon",3,"head"],
["Amethyst court","تاج الجمشت","salon",4,"head"],
["Ivory camellia","كاميليا عاجية","salon",5,"clip"],
["Taif rose","ورد الطايف","salon",6,"clip"],
["Indigo orchid","أوركيد نيلي","salon",7,"clip"],
["Golden daisy","أقحوان ذهبي","salon",8,"clip"],
["Coral peony","فاوانيا مرجانية","salon",9,"clip"],
["Gilded butterfly","فراشة مذهّبة","salon",10,"pin"],
["Blue dragonfly","يعسوب أزرق","salon",11,"pin"],
["Crystal snowflake","ندفة كريستال","salon",12,"pin"],
["Date palm","نخلة ذهبية","salon",13,"pin"],
["Ruby heart","قلب ياقوت","salon",14,"pin"],
["Midnight satin","ربطة ساتان نيلية","salon",15,"neck"],
["Highland check","ربطة كاروهات","salon",16,"neck"],
["Honey silk","ربطة حرير عسلي","salon",17,"neck"],
["Black velvet","ربطة مخمل أسود","salon",18,"neck"],
["Morning sky","ربطة سماوية","salon",19,"neck"],
["Sun medallion","وسام الشمس","salon",20,"pin"],
["Silver crescent","هلال فضي","salon",21,"pin"],
["Shell and pearl","صدفة ولؤلؤة","salon",22,"pin"],
["Golden quill","ريشة ذهبية","salon",23,"pin"],
["Enamel peacock","طاووس بالمينا","salon",24,"pin"]]);
catalogSizes.tiara.push(...Array.from({length:25},(_,i)=>[1,.47,.39,.85,.41][Math.floor(i/5)]));

// The second collection uses the same category indexes for both models.
const silkWidths=[.94,.90,.94,.93,.92,.78,.76,.73,.78,.74,.87,.89,.84,.81,.87,.91,.91,.94,.89,.90,.83,.79,.85,.90,.82];
const pigments=[["Honey","عسلي","#ae550f","#ffdf84"],["Mulberry","توتي","#811048","#ff9fc8"],["Lagoon","فيروزي","#005976","#66fff1"],["Iris violet","بنفسجي سوسني","#482585","#cbacff"],["Moonlit","فضي","#35496b","#effbff"]];
const finishes=[["wing","جناح"],["halo","هالة"],["stardust","غبار نجوم"],["double liner","كحل مزدوج"],["petals","بتلات"]];
const seasonNames=[["Ruby ermine","رداء ياقوتي بحاشية القاقم"],
["First snow","أول ثلج"],
["Night sky","سما الليل"],
["Peacock velvet","مخمل الطاووس"],
["Lilac garden","حديقة الليلك"],
["Sailor collar","ياقة البحّار"],
["Highland scarf","وشاح كاروهات أحمر"],
["Saffron knit","كنزة زعفرانية"],
["Blush lace","دانتيل وردي"],
["Lagoon silk","حرير فيروزي"],
["Parade red","سترة الاستعراض"],
["The admiral","سترة الأميرال"],
["Pastry chef","زيّ الحلواني"],
["Olive tweed","صديري زيتوني"],
["Black-tie suit","سهرة بالأسود"],
["Cherry blossom kimono","كيمونو زهر الكرز"],
["Indigo wave kimono","كيمونو الموج النيلي"],
["Ivory bisht","بشت عاجي"],
["Scarlet dragons","تنانين قرمزية"],
["Silver clouds","سحب فضية"],
["Bronze scales","حراشف برونزية"],
["Rainbow tulle","تول قوس قزح"],
["Moon suit","بدلة فضائية"],
["Countess at midnight","كونتيسة نصّ الليل"],
["Honeybee knit","كنزة نحلة"],
["Ruby heart drops","قطرات قلب الياقوت"],
["Pear-cut emerald","زمرد بقطع الإجاصة"],
["Sapphire cascade","شلال ياقوت أزرق"],
["Royal amethyst","جمشت ملكي"],
["Canary diamond","ألماس أصفر"],
["Butterfly flight","رفرفة فراشة"],
["Pearl tide","محارة ولولو"],
["Coral bloom","زهرة مرجانية"],
["Peacock fan","ريش الطاووس"],
["Oasis pendant","نخلة الواحة"],
["Moon and star","هلال ونجمة"],
["Morning rays","شعاع الصبح"],
["North star","نجم الشمال"],
["Onyx eclipse","كسوف العقيق الأسود"],
["Turquoise orbit","مدار الفيروز"],
["Blush ribbon","شريطة وردية"],
["Pearl waterfall","شلال اللولو"],
["Lavender cameo","نقش الخزامى"],
["Tahitian pearl drops","قطرات لولو تاهيتي"],
["Golden tassel","شُرّابة ذهبية"],
["Damask rose","وردة جورية"],
["Jade leaf","ورقة يشم"],
["Winter crystal","كريستال الشتاء"],
["Amber bee","نحلة كهرمان"],
["Signed with a paw","بصمة كفّ دوغ"]];
for(let n=0;n<25;n++){
 catalog.cape.push([...seasonNames[n],'couture',n]);
 catalogSizes.cape.push(silkWidths[n]);
 catalog.pearls.push([...seasonNames[25+n],'pendants',n]);
 catalogSizes.pearls.push([.89,.86,.92,.88,.85][n%5]);
 const hue=pigments[n%5],finish=finishes[Math.floor(n/5)];
 catalog.kohl.push([hue[0]+' '+finish[0],finish[1]+' · '+hue[1],'pigment',n]);
 catalogSizes.kohl.push(1);
}
