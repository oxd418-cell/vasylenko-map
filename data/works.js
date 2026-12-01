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
 "assets/icon/w31.webp"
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
 "assets/big/w31.webp"
];
/* ISZ — множник розміру фігурки на мапі (індекс = номер картинки). 0.6 = на 40% менше */
var ISZ={12:0.6,13:0.6};
var IAR=[0.739,0.58,1.023,0.329,4.291,4.906,4.692,4.274,4.7,3.266,1.866,3.259,4.532,4.532,3.565,1.031,1.433,4.311,1.734,1.0,0.976,1.171,1.173,1.001,1.171,1.0,1.171,1.0,1.0,1.171,1.877];

var W=[
 {id:1,lat:50.46619,lng:30.51797,t:{uk:"Робота 1",en:"Work 1"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:0},
 {id:2,lat:50.45378,lng:30.51058,t:{uk:"Робота 2",en:"Work 2"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:1},
 {id:3,lat:50.45411,lng:30.51281,t:{uk:"Робота 3",en:"Work 3"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:2},
 {id:4,lat:50.45228,lng:30.51047,t:{uk:"Робота 4",en:"Work 4"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:3},
 {id:6,lat:50.46833,lng:30.51511,t:{uk:"Робота 6",en:"Work 6"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:5},
 {id:7,lat:50.45222,lng:30.51101,t:{uk:"Робота 7",en:"Work 7"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:6},
 {id:9,lat:50.46603,lng:30.51794,t:{uk:"Робота 9",en:"Work 9"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:8},
 {id:11,lat:50.45131,lng:30.51258,t:{uk:"Робота 11",en:"Work 11"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:10},
 {id:12,lat:50.45378,lng:30.51070,t:{uk:"Робота 12",en:"Work 12"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:11},
 {id:13,lat:50.45594,lng:30.51097,t:{uk:"Робота 13",en:"Work 13"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:12},
 {id:14,lat:50.46594,lng:30.51781,t:{uk:"Робота 14",en:"Work 14"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:13},
 {id:16,lat:50.45422,lng:30.51061,t:{uk:"Робота 16",en:"Work 16"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:15},
 {id:17,lat:50.45125,lng:30.51331,t:{uk:"Робота 17",en:"Work 17"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:16},
 {id:18,lat:50.45461,lng:30.50917,t:{uk:"Робота 18",en:"Work 18"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:17},
 {id:19,lat:50.45586,lng:30.50994,t:{uk:"Робота 19",en:"Work 19"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:18},
 {id:20,lat:50.45361,lng:30.51044,t:{uk:"Робота 20",en:"Work 20"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:19},
 {id:21,lat:50.45447,lng:30.50975,t:{uk:"Робота 21",en:"Work 21"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:20},
 {id:22,lat:50.45447,lng:30.50987,t:{uk:"Робота 22",en:"Work 22"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:21},
 {id:23,lat:50.45544,lng:30.51394,t:{uk:"Робота 23",en:"Work 23"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:22},
 {id:24,lat:50.45544,lng:30.51406,t:{uk:"Робота 24",en:"Work 24"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:23},
 {id:25,lat:50.45283,lng:30.51152,t:{uk:"Робота 25",en:"Work 25"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:24},
 {id:26,lat:50.45283,lng:30.51164,t:{uk:"Робота 26",en:"Work 26"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:25},
 {id:27,lat:50.45253,lng:30.51002,t:{uk:"Робота 27",en:"Work 27"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:26},
 {id:28,lat:50.45253,lng:30.51014,t:{uk:"Робота 28",en:"Work 28"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:27},
 {id:29,lat:50.45489,lng:30.51361,t:{uk:"Робота 29",en:"Work 29"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:12},
 {id:30,lat:50.46619,lng:30.51550,t:{uk:"Робота 30",en:"Work 30"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:12},
 {id:31,lat:50.45209,lng:30.51122,t:{uk:"Робота 31",en:"Work 31"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:28},
 {id:32,lat:50.45361,lng:30.51056,t:{uk:"Робота 32",en:"Work 32"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:29},
 {id:33,lat:50.45325,lng:30.50917,t:{uk:"Робота 33",en:"Work 33"},d:{uk:"Тут буде коротка фраза про цю роботу. Це тестовий текст.",en:"A short line about this work will go here. This is placeholder text."},ok:true,img:30}
];
