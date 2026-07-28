/* Данные каталога. В реальном проекте — с сервера/CMS. */

const CATEGORIES = [
  { slug:'crosses',   title:'Кресты',                icon:'icon-cross',     desc:'Литые и штампованные, с эмалью и позолотой' },
  { slug:'rings',     title:'Кольца',                 icon:'icon-ring',      desc:'Венчальные, именные, с камнями' },
  { slug:'medallions',title:'Образки',                icon:'icon-medallion', desc:'Именные иконы небесных покровителей' },
  { slug:'ladanki',   title:'Ладанки, мощевики',      icon:'icon-medallion', desc:'Для хранения святынь' },
  { slug:'chains',    title:'Цепи, браслеты, гайтаны',icon:'icon-chain',     desc:'Плетения ручной и машинной вязки' },
  { slug:'spoons',    title:'Ложки, ионизаторы',      icon:'icon-spoon',     desc:'Крестильные и подарочные наборы' },
  { slug:'earrings',  title:'Серьги православные',    icon:'icon-earring',   desc:'С каноническими образами' },
  { slug:'secular',   title:'Светский ассортимент',   icon:'icon-bracelet',  desc:'Кольца, серьги, гарнитуры, подвески' },
];

const PRODUCTS = [
  { id:1,  cat:'crosses',    name:'Крест «Голгофский» литой',        price:2450, old:null, icon:'icon-cross',     spec:'Серебро 925°, чернение', weight:'4,2 г', new:true },
  { id:2,  cat:'crosses',    name:'Крест с распятием, позолота',     price:3980, old:4600,  icon:'icon-cross',     spec:'Серебро 925°, позолота', weight:'5,6 г', new:false },
  { id:3,  cat:'crosses',    name:'Крест штампованный «Скорбящий»',  price:1290, old:null, icon:'icon-cross',     spec:'Серебро 925°', weight:'2,1 г', new:false },
  { id:4,  cat:'crosses',    name:'Крест с фианитами литой',         price:5200, old:null, icon:'icon-cross',     spec:'Серебро 925°, фианит', weight:'6,8 г', new:true },
  { id:5,  cat:'crosses',    name:'Крест нательный детский',         price:990,  old:null, icon:'icon-cross',     spec:'Серебро 925°', weight:'1,4 г', new:false },
  { id:6,  cat:'crosses',    name:'Крест «Родительский» с эмалью',   price:3450, old:null, icon:'icon-cross',     spec:'Серебро 925°, эмаль', weight:'4,9 г', new:false },

  { id:7,  cat:'rings',      name:'Кольцо венчальное классическое',  price:2870, old:null, icon:'icon-ring',      spec:'Серебро 925°', weight:'3,4 г', new:false },
  { id:8,  cat:'rings',      name:'Кольцо «Спаси и сохрани»',        price:1650, old:1990,  icon:'icon-ring',      spec:'Серебро 925°, чернение', weight:'2,8 г', new:false },
  { id:9,  cat:'rings',      name:'Кольцо с позолотой и молитвой',   price:2340, old:null, icon:'icon-ring',      spec:'Серебро 925°, позолота', weight:'3,1 г', new:true },
  { id:10, cat:'rings',      name:'Кольцо штампованное узкое',       price:890,  old:null, icon:'icon-ring',      spec:'Серебро 925°', weight:'1,6 г', new:false },

  { id:11, cat:'medallions', name:'Образок Николая Чудотворца',      price:2150, old:null, icon:'icon-medallion', spec:'Серебро 925°, литьё', weight:'3,9 г', new:false },
  { id:12, cat:'medallions', name:'Образок Матроны Московской',      price:2150, old:null, icon:'icon-medallion', spec:'Серебро 925°, литьё', weight:'3,7 г', new:true },
  { id:13, cat:'medallions', name:'Образок с камнем «Ангел-хранитель»', price:3100, old:null, icon:'icon-medallion', spec:'Серебро 925°, фианит', weight:'4,4 г', new:false },
  { id:14, cat:'medallions', name:'Образок мусульманский «Аят аль-Курси»', price:1980, old:null, icon:'icon-medallion', spec:'Серебро 925°', weight:'3,2 г', new:false },

  { id:15, cat:'ladanki',    name:'Ладанка «Покров Богородицы»',     price:2760, old:null, icon:'icon-medallion', spec:'Серебро 925°', weight:'5,1 г', new:false },
  { id:16, cat:'ladanki',    name:'Мощевик с гранёным стеклом',      price:4300, old:null, icon:'icon-medallion', spec:'Серебро 925°, стекло', weight:'6,0 г', new:true },

  { id:17, cat:'chains',     name:'Цепь «Якорное плетение» 50 см',   price:3650, old:null, icon:'icon-chain',     spec:'Серебро 925°', weight:'8,4 г', new:false },
  { id:18, cat:'chains',     name:'Гайтан плетёный чёрный',          price:1150, old:null, icon:'icon-chain',     spec:'Серебро 925°, текстиль', weight:'2,0 г', new:false },
  { id:19, cat:'chains',     name:'Браслет «Бисмарк» 19 см',         price:4980, old:5600,  icon:'icon-chain',     spec:'Серебро 925°', weight:'11,2 г', new:false },
  { id:20, cat:'chains',     name:'Цепь «Панцирное плетение» 55 см', price:4200, old:null, icon:'icon-chain',     spec:'Серебро 925°', weight:'9,6 г', new:true },

  { id:21, cat:'spoons',     name:'Ложка крестильная именная',       price:2900, old:null, icon:'icon-spoon',     spec:'Серебро 925°, гравировка', weight:'12 г', new:false },
  { id:22, cat:'spoons',     name:'Ионизатор серебряный для воды',   price:1740, old:null, icon:'icon-spoon',     spec:'Серебро 925°', weight:'9 г', new:false },
  { id:23, cat:'spoons',     name:'Набор крестильный «Ложка и крест»', price:4650, old:5100, icon:'icon-spoon',     spec:'Серебро 925°', weight:'15 г', new:true },

  { id:24, cat:'earrings',   name:'Серьги с образом Богородицы',     price:2480, old:null, icon:'icon-earring',   spec:'Серебро 925°', weight:'3,0 г', new:false },
  { id:25, cat:'earrings',   name:'Серьги-гвоздики «Крест малый»',   price:1390, old:null, icon:'icon-earring',   spec:'Серебро 925°', weight:'1,8 г', new:false },
  { id:26, cat:'earrings',   name:'Серьги с позолотой и фианитом',   price:2960, old:null, icon:'icon-earring',   spec:'Серебро 925°, позолота', weight:'2,6 г', new:true },

  { id:27, cat:'secular',    name:'Гарнитур «Лунный камень»',        price:6200, old:7100,  icon:'icon-bracelet',  spec:'Серебро 925°, лунный камень', weight:'14 г', new:false },
  { id:28, cat:'secular',    name:'Кольцо витое светское',           price:1580, old:null, icon:'icon-ring',      spec:'Серебро 925°', weight:'2,3 г', new:false },
  { id:29, cat:'secular',    name:'Подвеска «Капля» с цирконием',    price:2340, old:null, icon:'icon-medallion', spec:'Серебро 925°, цирконий', weight:'2,9 г', new:true },
  { id:30, cat:'secular',    name:'Брошь «Виноградная лоза»',        price:3480, old:null, icon:'icon-bracelet',  spec:'Серебро 925°', weight:'7,5 г', new:false },
];

function formatPrice(v){
  return new Intl.NumberFormat('ru-RU').format(v) + ' ₽';
}

function categoryTitle(slug){
  const c = CATEGORIES.find(c => c.slug === slug);
  return c ? c.title : '';
}
