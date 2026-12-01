/* =====================================================================
   РОБОТИ НА МАПІ — редагувати тут
   ---------------------------------------------------------------------
   id   — номер роботи. QR під роботою веде на адресу сайту + #w<id>
          (наприклад https://.../#w3)
   lat, lng — координати місця (як у Google Maps: правою кнопкою по місцю,
          клік по числах — скопіюються «50.45678, 30.51234»). Сайт сам знаходить
          місце на мапі; зміна кадру мапи цього не ламає.
          (Можна й x, y у відсотках від картинки — але координати надійніші.)
   t    — назва (uk / en)
   d    — короткий опис (uk / en)
   ok   — true: висить; false: зникла (показується пунктирним кружком)
   img  — номер картинки з масиву IMG нижче (0 — перша), -1 — без картинки
   IAR  — пропорції (ширина/висота) кожної картинки; від них залежить розмір фігурки на мапі
   ===================================================================== */
/* IMG — маленькі іконки для мапи; IMGL — великі файли для сторінки роботи (одна й та сама позиція = одна робота) */
var IMG=[
 "assets/icon/w01.webp",
 "assets/icon/w02.webp",
 "assets/icon/w03.webp",
 "assets/icon/w04.webp",
 "assets/icon/w05.webp",
 "assets/icon/w06.webp",
 "assets/icon/w07.webp",
 "assets/icon/w08.webp",
 "assets/icon/w09.webp",
 "assets/icon/w10.webp",
 "assets/icon/w11.webp",
 "assets/icon/w12.webp",
 "assets/icon/w13.webp",
 "assets/icon/w14.webp",
 "assets/icon/w15.webp",
 "assets/icon/w16.webp",
 "assets/icon/w17.webp",
 "assets/icon/w18.webp",
 "assets/icon/w19.webp",
 "assets/icon/w20.webp",
 "assets/icon/w21.webp",
 "assets/icon/w22.webp",
 "assets/icon/w23.webp",
 "assets/icon/w24.webp",
 "assets/icon/w25.webp",
 "assets/icon/w26.webp",
 "assets/icon/w27.webp",
 "assets/icon/w28.webp",
 "assets/icon/w29.webp",
 "assets/icon/w30.webp",
 "assets/icon/w31.webp",
 "assets/icon/w32.webp",
 "assets/icon/w33.webp",
 "assets/icon/w34.webp",
 "assets/icon/w35.webp",
 "assets/icon/w36.webp"
];
var IMGL=[
 "assets/big/w01.webp",
 "assets/big/w02.webp",
 "assets/big/w03.webp",
 "assets/big/w04.webp",
 "assets/big/w05.webp",
 "assets/big/w06.webp",
 "assets/big/w07.webp",
 "assets/big/w08.webp",
 "assets/big/w09.webp",
 "assets/big/w10.webp",
 "assets/big/w11.webp",
 "assets/big/w12.webp",
 "assets/big/w13.webp",
 "assets/big/w14.webp",
 "assets/big/w15.webp",
 "assets/big/w16.webp",
 "assets/big/w17.webp",
 "assets/big/w18.webp",
 "assets/big/w19.webp",
 "assets/big/w20.webp",
 "assets/big/w21.webp",
 "assets/big/w22.webp",
 "assets/big/w23.webp",
 "assets/big/w24.webp",
 "assets/big/w25.webp",
 "assets/big/w26.webp",
 "assets/big/w27.webp",
 "assets/big/w28.webp",
 "assets/big/w29.webp",
 "assets/big/w30.webp",
 "assets/big/w31.webp",
 "assets/big/w32.webp",
 "assets/big/w33.webp",
 "assets/big/w34.webp",
 "assets/big/w35.webp",
 "assets/big/w36.webp"
];
/* ISZ — множник розміру фігурки на мапі (індекс = номер картинки). 0.6 = на 40% менше */
var ISZ={12:0.6,13:0.6};
var IAR=[0.739,0.58,1.023,0.329,4.291,4.906,4.692,4.274,4.7,3.266,1.866,3.259,4.532,4.532,3.565,1.031,1.433,4.311,1.734,1.0,0.976,1.171,1.173,1.001,1.171,1.0,1.171,1.0,1.0,1.171,1.877,4.296,4.301,3.32,3.477,0.271];

var W=[
 {id:1,lat:50.46619,lng:30.51797,t:{uk:"Чорний кінь",en:"Black Horse"},d:{uk:"",en:""},ok:true,img:0},
 {id:2,lat:50.45378,lng:30.51058,t:{uk:"Перехожий",en:"The Passer-by"},d:{uk:"Місто вміщає в себе крайню еклектичність, закономірними мешканцями якої є різні особи. Але таращитись непристойно.",en:"The city holds extreme eclecticism, and all kinds of people are its natural residents. But staring is rude."},ok:true,img:1},
 {id:3,lat:50.45411,lng:30.51281,t:{uk:"Голуб миру",en:"Dove of Peace"},d:{uk:"",en:""},ok:true,img:2},
 {id:4,lat:50.45228,lng:30.51047,t:{uk:"Опора",en:"Support"},d:{uk:"Іноді майбутньому доводиться тримати теперішнє",en:"Sometimes the future has to hold up the present"},ok:true,img:3},
 {id:6,lat:50.46833,lng:30.51511,t:{uk:"Зірка, що летить",en:"A Flying Star"},d:{uk:"Позаземні свідчення земних радощів і катастроф. Зорі як свідки надій, чорні діри — руйнувань. Безособові сили, які важко осягнути.",en:"Extraterrestrial witnesses of earthly joys and catastrophes. Stars as witnesses of hopes, black holes of destruction. Impersonal forces that are hard to grasp."},ok:true,img:5},
 {id:7,lat:50.45222,lng:30.51101,t:{uk:"Зірка, що летить",en:"A Flying Star"},d:{uk:"Позаземні свідчення земних радощів і катастроф. Зорі як свідки надій, чорні діри — руйнувань. Безособові сили, які важко осягнути.",en:"Extraterrestrial witnesses of earthly joys and catastrophes. Stars as witnesses of hopes, black holes of destruction. Impersonal forces that are hard to grasp."},ok:true,img:6},
 {id:9,lat:50.46603,lng:30.51794,t:{uk:"Чорна діра, що падає",en:"A Falling Black Hole"},d:{uk:"Позаземні свідчення земних радощів і катастроф. Зорі як свідки надій, чорні діри — руйнувань. Безособові сили, які важко осягнути.\n\nЩе п’ять років тому було страшно уявити, що сюжет фільму про апокаліпсис — астероїд, який падає на Землю, — може стати реальністю. А тепер це здається майже романтичним сценарієм і точно не найгіршою долею для людства.",en:"Extraterrestrial witnesses of earthly joys and catastrophes. Stars as witnesses of hopes, black holes of destruction. Impersonal forces that are hard to grasp.\n\nJust five years ago it was frightening to imagine that the plot of a disaster film, an asteroid falling on Earth, could become reality. Now it seems almost a romantic scenario and certainly not the worst fate for humanity."},ok:true,img:8},
 {id:11,lat:50.45131,lng:30.51258,t:{uk:"Люк. Умови та положення",en:"Manhole. Terms and Conditions"},d:{uk:"",en:""},ok:true,img:10},
 {id:12,lat:50.45378,lng:30.51070,t:{uk:"Окуляри",en:"Glasses"},d:{uk:"",en:""},ok:true,img:11},
 {id:13,lat:50.45594,lng:30.51097,t:{uk:"Пластир",en:"Band-Aid"},d:{uk:"Наївні намагання залатати, зберегти, вилікувати",en:"Naive attempts to patch up, to preserve, to heal"},ok:true,img:12},
 {id:14,lat:50.46594,lng:30.51781,t:{uk:"Пластир",en:"Band-Aid"},d:{uk:"Наївні намагання залатати, зберегти, вилікувати",en:"Naive attempts to patch up, to preserve, to heal"},ok:true,img:13},
 {id:16,lat:50.45422,lng:30.51061,t:{uk:"Птах",en:"Bird"},d:{uk:"",en:""},ok:true,img:15},
 {id:17,lat:50.45125,lng:30.51331,t:{uk:"Рука з квітами",en:"Hand with Flowers"},d:{uk:"",en:""},ok:true,img:16},
 {id:18,lat:50.45461,lng:30.50917,t:{uk:"Суспільний договір",en:"The Social Contract"},d:{uk:"",en:""},ok:true,img:17},
 {id:19,lat:50.45586,lng:30.50994,t:{uk:"Спокійне нудне життя",en:"A Calm, Boring Life"},d:{uk:"",en:""},ok:true,img:18},
 {id:20,lat:50.45361,lng:30.51044,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:19},
 {id:21,lat:50.45447,lng:30.50975,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:20},
 {id:22,lat:50.45447,lng:30.50987,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:21},
 {id:23,lat:50.45544,lng:30.51394,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:22},
 {id:24,lat:50.45544,lng:30.51406,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:23},
 {id:25,lat:50.45283,lng:30.51152,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:24},
 {id:26,lat:50.45283,lng:30.51164,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:25},
 {id:27,lat:50.45253,lng:30.51002,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:26},
 {id:28,lat:50.45253,lng:30.51014,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:27},
 {id:29,lat:50.45489,lng:30.51361,t:{uk:"Пластир",en:"Band-Aid"},d:{uk:"Наївні намагання залатати, зберегти, вилікувати",en:"Naive attempts to patch up, to preserve, to heal"},ok:true,img:12},
 {id:30,lat:50.46619,lng:30.51550,t:{uk:"Пластир",en:"Band-Aid"},d:{uk:"Наївні намагання залатати, зберегти, вилікувати",en:"Naive attempts to patch up, to preserve, to heal"},ok:true,img:12},
 {id:31,lat:50.45209,lng:30.51122,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:28},
 {id:32,lat:50.45361,lng:30.51056,t:{uk:"Знак",en:"Sign"},d:{uk:"Знаки вони можуть попереджати, застерігати, дозволяти або підсвічувати. З такими намірами вони й виростають у місті, серед тисяч інших вказівок, за якими люди щодня співіснують. До знаків є довіра. Їм достатньо з’явитися в певному місці, щоб здавалося, ніби вони мають право щось сказати.\n\nЧастина альтернативних знаків має власний сюжет. У них можна вичитати послідовність дій або обставин, за яких подій або їх відсутності народився саме цей образ. Іноді за попередженням вгадується ціла історія того, що колись уже відбулося або може відбутися. Знак дає координати, або підважує сам себе.\n\nІнші знаки принципово ненаративні. Але вони чомусь існують, чинячи спротив будь-яким вказівкам.",en:"Signs can warn, caution, permit or highlight. With such intentions they grow in the city among thousands of other directions that people live alongside every day. Signs are trusted. It is enough for them to appear in a certain place for it to seem they have the right to say something.\n\nSome of the alternative signs have a story of their own. You can read in them a sequence of actions or circumstances in which the events, or their absence, gave birth to this very image. Sometimes a warning hints at a whole story of something that has already happened or might happen. The sign gives coordinates, or undermines itself.\n\nOther signs are fundamentally non-narrative. But for some reason they exist, resisting any directions."},ok:true,img:29},
 {id:33,lat:50.45325,lng:30.50917,t:{uk:"Піджак без голови",en:"Jacket Without a Head"},d:{uk:"",en:""},ok:true,img:30},
 {id:5,lat:50.4524934,lng:30.5112936,t:{uk:"Зірка, що летить",en:"A Flying Star"},d:{uk:"Позаземні свідчення земних радощів і катастроф. Зорі як свідки надій, чорні діри — руйнувань. Безособові сили, які важко осягнути.",en:"Extraterrestrial witnesses of earthly joys and catastrophes. Stars as witnesses of hopes, black holes of destruction. Impersonal forces that are hard to grasp."},ok:false,st:{uk:"Вкрадено",en:"Stolen"},img:31},
 {id:8,lat:50.4545926,lng:30.5134324,t:{uk:"Комета, що падає",en:"A Falling Comet"},d:{uk:"Позаземні свідчення земних радощів і катастроф. Зорі як свідки надій, чорні діри — руйнувань. Безособові сили, які важко осягнути.\n\nЩе п’ять років тому було страшно уявити, що сюжет фільму про апокаліпсис — астероїд, який падає на Землю, — може стати реальністю. А тепер це здається майже романтичним сценарієм і точно не найгіршою долею для людства.",en:"Extraterrestrial witnesses of earthly joys and catastrophes. Stars as witnesses of hopes, black holes of destruction. Impersonal forces that are hard to grasp.\n\nJust five years ago it was frightening to imagine that the plot of a disaster film, an asteroid falling on Earth, could become reality. Now it seems almost a romantic scenario and certainly not the worst fate for humanity."},ok:true,hide:true,img:32},
 {id:10,lat:50.4542716,lng:30.5111887,t:{uk:"Чорна діра, що падає",en:"A Falling Black Hole"},d:{uk:"Позаземні свідчення земних радощів і катастроф. Зорі як свідки надій, чорні діри — руйнувань. Безособові сили, які важко осягнути.\n\nЩе п’ять років тому було страшно уявити, що сюжет фільму про апокаліпсис — астероїд, який падає на Землю, — може стати реальністю. А тепер це здається майже романтичним сценарієм і точно не найгіршою долею для людства.",en:"Extraterrestrial witnesses of earthly joys and catastrophes. Stars as witnesses of hopes, black holes of destruction. Impersonal forces that are hard to grasp.\n\nJust five years ago it was frightening to imagine that the plot of a disaster film, an asteroid falling on Earth, could become reality. Now it seems almost a romantic scenario and certainly not the worst fate for humanity."},ok:true,img:33},
 {id:15,t:{uk:"Покрова",en:"Pokrova (The Protective Veil)"},d:{uk:"Козаки вірили, що вона їх захищає",en:"Cossacks believed it protected them"},ok:null,img:34},
 {id:34,t:{uk:"Небо в рані",en:"Sky in a Wound"},d:{uk:"",en:""},ok:null,img:35}
];
