/* Страница товара: берём id из адреса ?id=... */
const pid = new URLSearchParams(location.search).get('id'); // id товара из адреса
const product = findProduct(pid) || PRODUCTS[0]; // находим товар (или первый, если id неверный)

document.title = product.name + ' — MYEL'; // название во вкладке
document.querySelector('[data-p-crumb]').textContent = product.name; // название в хлебных крошках
document.querySelector('[data-p-name]').textContent = product.name; // заголовок товара
document.querySelector('[data-p-price]').textContent = money(product.price); // цена
document.querySelector('[data-p-desc]').textContent = product.desc; // описание

const img = document.querySelector('[data-p-img]'); // картинка товара
img.src = 'img/' + product.img; // путь к фото
img.width = product.w; // ширина фото
img.height = product.h; // высота фото
img.alt = product.name; // альтернативный текст

const metalWrap = document.querySelector('[data-p-metal-wrap]'); // блок выбора металла
const metalSel = document.querySelector('[data-p-metal]'); // список металлов
if (product.metals) { // если у товара есть металлы
  metalSel.innerHTML = product.metals.map(function (m) { return '<option>' + m + '</option>'; }).join(''); // заполняем список
} else { // иначе
  metalWrap.hidden = true; // прячем выбор металла
} // конец условия

const sizeWrap = document.querySelector('[data-p-size-wrap]'); // блок выбора размера
const sizeSel = document.querySelector('[data-p-size]'); // список размеров
let sizes = []; // размеры товара
if (product.sizes === true) sizes = ['5', '5.5', '6', '6.5', '7', '7.5', '8']; // размеры колец
if (product.sizes === 'clothes') sizes = ['XS', 'S', 'M', 'L', 'XL']; // размеры одежды
if (sizes.length) { // если размеры есть
  sizeSel.innerHTML = sizes.map(function (s) { return '<option>' + s + '</option>'; }).join(''); // заполняем список
  sizeSel.value = product.sizes === true ? '6' : 'M'; // размер по умолчанию
} else { // иначе
  sizeWrap.hidden = true; // прячем выбор размера
} // конец условия

document.querySelector('[data-p-form]').addEventListener('submit', function (e) { // кнопка «Add to cart»
  e.preventDefault(); // не перезагружаем страницу
  const qty = Math.min(Math.max(parseInt(this.qty.value, 10) || 1, 1), 10); // количество от 1 до 10
  const opts = []; // выбранные опции
  if (product.metals) opts.push(metalSel.value); // металл
  if (sizes.length) opts.push('size ' + sizeSel.value); // размер
  Cart.add(product.id, qty, opts.join(', ')); // добавляем в корзину
  toast(product.name + ' added to cart'); // показываем сообщение
}); // конец обработчика

/* похожие товары: та же категория, потом остальные */
const related = PRODUCTS.filter(function (p) { return p.id !== product.id && p.cat === product.cat; }) // товары той же категории
  .concat(PRODUCTS.filter(function (p) { return p.id !== product.id && p.cat !== product.cat; })) // затем остальные
  .slice(0, 4); // берём первые четыре
document.querySelector('[data-related]').innerHTML = related.map(productCard).join(''); // выводим их карточками
