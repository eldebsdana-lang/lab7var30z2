/* Данные магазина: товары, категории и коллекции */
const PRODUCTS = [ // массив всех товаров магазина
  { id: 'stein-necklace', name: 'Stein Necklace in Silver with Aquamarine', price: 310, cat: 'necklaces', col: ['stack'], img: 'stein-necklace.jpg', w: 420, h: 440, isNew: true, metals: ['Recycled silver'], // колье Stein
    desc: 'A fine recycled silver chain with a sculpted pendant holding a traceable aquamarine. Light enough to wear every day.' }, // описание колье
  { id: 'tooth-jewel', name: 'Custom-made Tooth Jewel in Gold', price: 685, cat: 'earrings', col: ['fairmined'], img: 'f-tooth-jewel.jpg', w: 387, h: 524, isNew: true, metals: ['Fairmined yellow gold'], // украшение на зуб (из карусели макета)
    desc: 'A tiny gold jewel made to measure in our Montreal workshop and applied by a certified specialist.' }, // описание украшения
  { id: 'vela-stud', name: 'Vela Stud in Yellow Gold', price: 145, cat: 'earrings', col: ['fairmined'], img: 'vela-stud.jpg', w: 420, h: 440, isNew: true, metals: ['Fairmined yellow gold', 'Recycled silver'], // серьга Vela
    desc: 'A small folded stud, inspired by a sail in the wind. Sold individually so you can mix and match.' }, // описание серьги
  { id: 'origines-pendant', name: 'Origines Pendant in Yellow Gold with Ethical Birthstone', price: 280, cat: 'necklaces', col: ['stack', 'fairmined'], img: 'f-origines.png', w: 347, h: 451, isNew: true, isBest: true, metals: ['Fairmined yellow gold'], // кулон Origines
    desc: 'A delicate pendant set with the birthstone of your choice, on an adjustable 16–18" gold chain.' }, // описание кулона
  { id: 'galatee-pendant', name: 'Round Galatée Pendant in Silver with Amethyst', price: 280, cat: 'necklaces', col: ['stack'], img: 'f-galatee.jpg', w: 463, h: 602, isNew: true, metals: ['Recycled silver'], // кулон Galatée (из карусели макета)
    desc: 'A round silver medallion with a cabochon amethyst, on a fine 18" chain.' }, // описание кулона
  { id: 'stein-ring', name: 'Stein Ring in Silver with an Aquamarine', price: 370, cat: 'rings', col: ['stack'], img: 'f-stein-ring.jpg', w: 463, h: 602, isNew: true, sizes: true, metals: ['Recycled silver'], // кольцо Stein (из карусели макета)
    desc: 'The ring version of our Stein necklace: a sculpted silver band holding a small aquamarine.' }, // описание кольца
  { id: 'tennis-bracelet', name: 'Tennis Bracelet in 18K Yellow Gold with Sapphires', price: 8000, cat: 'bracelets', col: ['fairmined'], img: 'f-tennis.jpg', w: 463, h: 602, isNew: true, metals: ['Fairmined yellow gold'], // теннисный браслет (из карусели макета)
    desc: 'A line of ethically sourced sapphires set in 18K Fairmined gold. Made to order in six weeks.' }, // описание браслета
  { id: 'sapling-ring', name: 'Sapling Ring with Green Sapphire', price: 890, cat: 'rings', col: ['fairmined'], img: 'hero-rings.jpg', w: 480, h: 624, isNew: true, sizes: true, metals: ['Fairmined yellow gold', 'Fairmined white gold'], // кольцо Sapling
    desc: 'An oval green sapphire held by four claws on a thin band. Each stone is cut and selected by hand.' }, // описание кольца
  { id: 'halo-ring', name: 'Halo Ring in Fairmined White Gold with Sapphire', price: 1450, cat: 'rings', col: ['fairmined'], img: 'ring-halo.jpg', w: 640, h: 600, isBest: true, sizes: true, metals: ['Fairmined white gold', 'Fairmined yellow gold'], // кольцо Halo
    desc: 'A blue Montana sapphire surrounded by a halo of ethical diamonds. Our most loved engagement ring.' }, // описание кольца
  { id: 'signet-ring', name: 'Modern Signet Ring in Yellow Gold', price: 420, cat: 'rings', col: ['signet'], img: 'hero-signet.jpg', w: 480, h: 624, isBest: true, sizes: true, metals: ['Fairmined yellow gold', 'Recycled silver'], // перстень-печатка
    desc: 'A classic signet with a soft oval top. Can be engraved with your initials in our workshop.' }, // описание печатки
  { id: 'stack-necklace', name: 'Stack Necklace Set in Yellow Gold', price: 460, cat: 'necklaces', col: ['stack'], img: 'hero-necklaces.jpg', w: 480, h: 624, metals: ['Fairmined yellow gold'], // набор цепочек
    desc: 'Three fine chains of different lengths, with a small green stone pendant. Made to be layered.' }, // описание набора
  { id: 'duo-rings', name: 'Fine Stacking Rings Duo', price: 230, cat: 'rings', col: ['stack'], img: 'cat-rings.jpg', w: 421, h: 547, sizes: true, metals: ['Fairmined yellow gold', 'Recycled silver'], // два тонких кольца
    desc: 'Two thin twisted bands to wear together or apart. Simple, light and always elegant.' }, // описание колец
  { id: 'perle-bracelet', name: 'Perle Bracelet with Freshwater Pearls', price: 265, cat: 'bracelets', col: [], img: 'cat-bracelets.jpg', w: 421, h: 542, isBest: true, metals: ['Fairmined yellow gold'], // браслет с жемчугом
    desc: 'A double chain bracelet with pink and grey freshwater pearls. Adjustable from 6" to 7".' }, // описание браслета
  { id: 'lune-hoops', name: 'Lune Hoops in Yellow Gold', price: 240, cat: 'earrings', col: [], img: 'cat-earrings.jpg', w: 421, h: 547, isBest: true, metals: ['Fairmined yellow gold', 'Recycled silver'], // серьги-кольца
    desc: 'Chunky hollow hoops with a hidden hinge. Light to wear from morning to night.' }, // описание серёг
  { id: 'gem-collection', name: 'Gemstone Solitaire in Fairmined Gold', price: 980, cat: 'rings', col: ['fairmined'], img: 'fairmined.jpg', w: 720, h: 935, sizes: true, metals: ['Fairmined yellow gold', 'Fairmined white gold'], // кольцо-солитер
    desc: 'Choose your stone: sapphire, tourmaline or diamond. Each solitaire is made to order in four weeks.' }, // описание солитера
  { id: 'bonne-mine', name: 'Bonne Mine t-shirt', price: 45, cat: 'apparel', col: ['bonne-mine'], img: 'bonne-mine-tshirt.jpg', w: 650, h: 620, sizes: 'clothes', // футболка Bonne Mine
    desc: 'Organic cotton t-shirt with our hand-drawn gold bar. All profits support the fundraising campaign for responsible mining.' }, // описание футболки
  { id: 'marrakech', name: 'Marrakech Flair book', price: 125, cat: 'books', col: ['books'], img: 'book-marrakech.jpg', w: 410, h: 510, // книга Assouline
    desc: 'A travel book by Assouline with hundreds of photographs of Marrakech. Selected for our Montreal store.' } // описание книги
]; // конец массива товаров

const CATEGORIES = { // названия категорий для заголовков каталога
  necklaces: 'Necklaces', rings: 'Rings', earrings: 'Earrings', bracelets: 'Bracelets', // украшения
  books: 'Books', apparel: 'Apparel', best: 'Best Sellers', new: 'New Arrivals' // книги, одежда и фильтры
}; // конец объекта категорий

const COLLECTIONS = { // названия коллекций
  fairmined: 'Fairmined Gold', stack: 'Stack the Necklaces', signet: 'Modern Signets', // коллекции украшений
  'bonne-mine': 'Bonne Mine', books: 'One-of-a-kind Books' // футболка и книги
}; // конец объекта коллекций

function findProduct(id) { // ищет товар по его id
  return PRODUCTS.find(function (p) { return p.id === id; }); // возвращает первый товар с таким id
} // конец функции findProduct

function money(n) { // форматирует цену: 1450 -> "$1,450 CAD"
  return '$' + n.toLocaleString('en-CA') + ' CAD'; // добавляем знак доллара и валюту
} // конец функции money
