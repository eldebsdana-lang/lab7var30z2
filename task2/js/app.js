/* Общий код для всех страниц: корзина, меню, язык, карусели, подписка */

/* ---------- Хранилище ---------- */
function load(key, fallback) { // читает данные из localStorage
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } // если данных нет или ошибка — значение по умолчанию
} // конец функции load
function save(key, value) { // сохраняет данные в localStorage
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* приватный режим: просто не сохраняем */ } // переводим в JSON и записываем
} // конец функции save

/* ---------- Корзина ---------- */
const Cart = { // объект для работы с корзиной
  get: function () { return load('myel-cart', []); }, // получить список товаров корзины
  set: function (items) { save('myel-cart', items); updateCartCount(); }, // сохранить корзину и обновить счётчик в шапке
  add: function (id, qty, options) { // добавить товар в корзину
    const items = Cart.get(); // текущее содержимое корзины
    const key = id + '|' + (options || ''); // ключ: товар + выбранные опции
    const row = items.find(function (i) { return i.key === key; }); // ищем такую же позицию
    if (row) row.qty = Math.min(row.qty + qty, 10); // если есть — увеличиваем количество (максимум 10)
    else items.push({ key: key, id: id, qty: qty, options: options || '' }); // иначе добавляем новую строку
    Cart.set(items); // сохраняем корзину
  }, // конец метода add
  count: function () { // сколько всего штук в корзине
    return Cart.get().reduce(function (s, i) { return s + i.qty; }, 0); // складываем количества
  }, // конец метода count
  subtotal: function () { // сумма корзины без доставки
    return Cart.get().reduce(function (s, i) { // проходим по всем строкам
      const p = findProduct(i.id); // находим товар
      return s + (p ? p.price * i.qty : 0); // прибавляем цену × количество
    }, 0); // начинаем с нуля
  } // конец метода subtotal
}; // конец объекта Cart

function updateCartCount() { // обновляет цифру корзины в шапке
  document.querySelectorAll('[data-cart-count]').forEach(function (el) { // все счётчики на странице
    el.textContent = Cart.count(); // пишем количество товаров
  }); // конец перебора
} // конец функции updateCartCount

/* ---------- Сообщение внизу экрана ---------- */
let toastTimer; // таймер скрытия сообщения
function toast(text) { // показывает всплывающее сообщение
  const el = document.querySelector('[data-toast]'); // блок сообщения
  if (!el) return; // если блока нет — выходим
  el.textContent = text; // вставляем текст
  el.classList.add('is-visible'); // показываем
  clearTimeout(toastTimer); // сбрасываем прошлый таймер
  toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2500); // прячем через 2.5 секунды
} // конец функции toast

/* ---------- Выпадающее меню и бургер ---------- */
document.querySelectorAll('.dropdown__toggle').forEach(function (btn) { // кнопки выпадающих меню
  btn.addEventListener('click', function (e) { // по клику
    e.stopPropagation(); // чтобы клик не закрыл меню сразу же
    const box = btn.closest('.dropdown'); // контейнер меню
    const open = box.classList.toggle('is-open'); // открываем или закрываем
    btn.setAttribute('aria-expanded', open); // сообщаем состояние экранным читалкам
  }); // конец обработчика
}); // конец перебора кнопок
document.addEventListener('click', function (e) { // клик в любом месте страницы
  document.querySelectorAll('.dropdown.is-open').forEach(function (d) { // открытые меню
    if (!d.contains(e.target)) { // если кликнули вне меню
      d.classList.remove('is-open'); // закрываем его
      d.querySelector('.dropdown__toggle').setAttribute('aria-expanded', 'false'); // и обновляем атрибут
    } // конец условия
  }); // конец перебора
}); // конец обработчика

const burger = document.querySelector('[data-burger]'); // кнопка-бургер
if (burger) { // если она есть на странице
  burger.addEventListener('click', function () { // по клику
    const header = document.querySelector('.header'); // шапка
    const open = header.classList.toggle('is-open'); // открываем или закрываем меню
    burger.setAttribute('aria-expanded', open); // состояние для читалок
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); // меняем подпись кнопки
    burger.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-bars'); // меняем иконку: крестик или полоски
  }); // конец обработчика
} // конец условия

/* ---------- Переключатель Fr | En ---------- */
function applyLang(lang) { // переключает язык страницы
  document.documentElement.lang = lang; // меняем атрибут lang у <html>
  document.querySelectorAll('[data-fr]').forEach(function (el) { // все элементы с французским переводом
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML; // один раз запоминаем английский текст
    el.innerHTML = lang === 'fr' ? el.dataset.fr : el.dataset.en; // подставляем нужный текст
  }); // конец перебора
  document.querySelectorAll('[data-lang]').forEach(function (b) { // кнопки Fr и En
    b.classList.toggle('is-active', b.dataset.lang === lang); // выделяем активный язык
    b.setAttribute('aria-pressed', b.dataset.lang === lang); // состояние для читалок
  }); // конец перебора
  save('myel-lang', lang); // запоминаем выбор
} // конец функции applyLang
document.querySelectorAll('[data-lang]').forEach(function (b) { // каждая кнопка языка
  b.addEventListener('click', function () { applyLang(b.dataset.lang); }); // по клику меняем язык
}); // конец перебора
if (load('myel-lang', 'en') === 'fr') applyLang('fr'); // если раньше выбрали французский — включаем его

/* ---------- Вход: показываем имя в шапке ---------- */
const user = load('myel-user', null); // вошедший пользователь
if (user) { // если пользователь вошёл
  document.querySelectorAll('[data-auth-label]').forEach(function (a) { // ссылки «Login»
    a.removeAttribute('data-fr'); // чтобы перевод не затёр имя
    a.textContent = user.name.split(' ')[0]; // показываем имя вместо «Login»
  }); // конец перебора
} // конец условия

/* ---------- Карусели со стрелками и точками ---------- */
document.querySelectorAll('[data-carousel]').forEach(function (box) { // каждая карусель на странице
  const track = box.querySelector('[data-track]'); // лента с карточками
  const prev = box.querySelector('[data-prev]'); // стрелка «назад»
  const next = box.querySelector('[data-next]'); // стрелка «вперёд»
  const dotsBox = box.querySelector('[data-dots]'); // контейнер точек (может не быть)
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0; // промежуток между карточками (24px)

  function pageWidth() { return track.clientWidth + gap; } // ширина одной «страницы» прокрутки
  function pages() { return Math.max(1, Math.ceil((track.scrollWidth - 5) / pageWidth())); } // сколько всего страниц

  function update() { // обновляет стрелки и точки
    const max = track.scrollWidth - track.clientWidth - 2; // максимальная прокрутка
    prev.disabled = track.scrollLeft <= 2; // в начале — стрелка «назад» неактивна
    next.disabled = track.scrollLeft >= max; // в конце — стрелка «вперёд» неактивна
    if (dotsBox) { // если есть точки
      const current = track.scrollLeft >= max ? pages() - 1 : Math.round(track.scrollLeft / pageWidth()); // номер текущей страницы
      dotsBox.querySelectorAll('button').forEach(function (d, i) { d.classList.toggle('is-active', i === current); }); // закрашиваем текущую точку
    } // конец условия
  } // конец функции update

  function buildDots() { // создаёт точки по количеству страниц
    if (!dotsBox) { update(); return; } // точек нет — только обновляем стрелки
    dotsBox.innerHTML = ''; // очищаем старые точки
    for (let i = 0; i < pages(); i++) { // для каждой страницы
      const d = document.createElement('button'); // создаём кнопку-точку
      d.type = 'button'; // обычная кнопка, не отправка формы
      d.setAttribute('aria-label', 'Slide ' + (i + 1)); // подпись для читалок
      d.addEventListener('click', function () { track.scrollTo({ left: i * pageWidth() }); }); // по клику листаем к странице
      dotsBox.appendChild(d); // добавляем точку на страницу
    } // конец цикла
    update(); // сразу обновляем состояние
  } // конец функции buildDots

  prev.addEventListener('click', function () { track.scrollBy({ left: -pageWidth() }); }); // стрелка назад: листаем влево
  next.addEventListener('click', function () { track.scrollBy({ left: pageWidth() }); }); // стрелка вперёд: листаем вправо
  track.addEventListener('scroll', update, { passive: true }); // при прокрутке обновляем стрелки и точки
  window.addEventListener('resize', buildDots); // при изменении окна пересчитываем точки
  buildDots(); // строим точки при загрузке
}); // конец перебора каруселей

/* ---------- Подписка на рассылку ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // шаблон проверки e-mail
document.querySelectorAll('[data-subscribe]').forEach(function (form) { // формы подписки
  const msg = form.parentElement.querySelector('[data-subscribe-msg]'); // место для сообщения
  form.addEventListener('submit', function (e) { // при отправке формы
    e.preventDefault(); // не перезагружаем страницу
    const email = form.email.value.trim(); // введённый e-mail без пробелов
    if (!EMAIL_RE.test(email)) { // если e-mail неверный
      msg.textContent = 'Please enter a valid email.'; // показываем ошибку
      return; // и прекращаем
    } // конец условия
    const list = load('myel-subscribers', []); // список подписчиков
    if (list.indexOf(email) === -1) list.push(email); // добавляем, если ещё нет
    save('myel-subscribers', list); // сохраняем
    msg.textContent = 'Thank you! Your promo code: MYEL10'; // благодарим и даём промокод
    form.reset(); // очищаем поле
  }); // конец обработчика
}); // конец перебора форм

/* ---------- Карточка товара для сеток ---------- */
function productCard(p) { // возвращает HTML карточки товара
  return '<article class="product">' + // начало карточки
    '<h3 class="product__name"><a href="product.html?id=' + p.id + '">' + p.name + '</a></h3>' + // название-ссылка
    '<a class="product__img" href="product.html?id=' + p.id + '" tabindex="-1"><img src="img/' + p.img + '" width="' + p.w + '" height="' + p.h + '" alt="' + p.name + '" loading="lazy"></a>' + // фото-ссылка
    '<div class="product__foot"><span class="product__price">' + money(p.price) + '</span><a class="product__more" href="product.html?id=' + p.id + '">Shop now</a></div>' + // цена и «Shop now»
    '<button class="product__add" type="button" data-add="' + p.id + '">Quick add</button>' + // кнопка быстрого добавления
    '</article>'; // конец карточки
} // конец функции productCard

document.addEventListener('click', function (e) { // клик по кнопке «Quick add»
  const btn = e.target.closest('[data-add]'); // ищем кнопку
  if (!btn) return; // кликнули не по ней — выходим
  const p = findProduct(btn.dataset.add); // находим товар
  let opt = ''; // опции по умолчанию
  if (p.metals) opt = p.metals[0]; // первый металл из списка
  if (p.sizes === true) opt += (opt ? ', ' : '') + 'size 6'; // для колец размер 6
  if (p.sizes === 'clothes') opt = 'size M'; // для одежды размер M
  Cart.add(p.id, 1, opt); // кладём 1 штуку в корзину
  toast(p.name + ' added to cart'); // показываем сообщение
}); // конец обработчика

updateCartCount(); // при загрузке показываем количество в корзине
