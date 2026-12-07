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
