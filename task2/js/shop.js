/* Каталог: фильтр по категории/коллекции, поиск, сортировка */
const params = new URLSearchParams(location.search); // параметры из адреса страницы
const cat = params.get('cat') || ''; // категория (?cat=rings)
const filter = params.get('filter') || ''; // фильтр (?filter=new или best)
const col = params.get('col') || ''; // коллекция (?col=fairmined)

const grid = document.querySelector('[data-grid]'); // сетка товаров
const countEl = document.querySelector('[data-count]'); // надпись с количеством
const searchEl = document.querySelector('[data-search]'); // поле поиска
const sortEl = document.querySelector('[data-sort]'); // список сортировки

let title = 'Shop all'; // заголовок по умолчанию
if (CATEGORIES[cat]) title = CATEGORIES[cat]; // заголовок по категории
if (CATEGORIES[filter]) title = CATEGORIES[filter]; // заголовок по фильтру
if (COLLECTIONS[col]) title = COLLECTIONS[col]; // заголовок по коллекции
document.querySelector('[data-shop-title]').textContent = title; // пишем заголовок страницы
document.querySelector('[data-shop-crumb]').textContent = title; // и в хлебные крошки
document.title = title + ' — MYEL'; // и во вкладку браузера

const activeChip = cat || filter || (col ? null : ''); // какой фильтр-кнопку подсветить
document.querySelectorAll('[data-chip]').forEach(function (a) { // все кнопки-фильтры
  a.classList.toggle('is-active', a.dataset.chip === activeChip); // подсвечиваем активную
}); // конец перебора

function render() { // выводит товары по фильтрам
  const q = searchEl.value.trim().toLowerCase(); // поисковый запрос маленькими буквами
  let list = PRODUCTS.filter(function (p) { // отбираем подходящие товары
    if (cat && p.cat !== cat) return false; // не та категория
    if (filter === 'new' && !p.isNew) return false; // не новинка
    if (filter === 'best' && !p.isBest) return false; // не бестселлер
    if (col && p.col.indexOf(col) === -1) return false; // не из этой коллекции
    if (q && p.name.toLowerCase().indexOf(q) === -1) return false; // не подходит под поиск
    return true; // товар подходит
  }); // конец фильтра
  if (sortEl.value === 'asc') list.sort(function (a, b) { return a.price - b.price; }); // сначала дешёвые
  if (sortEl.value === 'desc') list.sort(function (a, b) { return b.price - a.price; }); // сначала дорогие
  if (sortEl.value === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); }); // по алфавиту

  countEl.textContent = list.length + (list.length === 1 ? ' product' : ' products'); // пишем количество
  grid.innerHTML = list.length // если что-то нашлось
    ? list.map(productCard).join('') // выводим карточки
    : '<p class="empty">Nothing found. <a href="shop.html">See all products</a></p>'; // иначе сообщение
} // конец функции render

searchEl.addEventListener('input', render); // при вводе в поиск — перерисовываем
sortEl.addEventListener('change', render); // при смене сортировки — перерисовываем
render(); // первый вывод товаров
