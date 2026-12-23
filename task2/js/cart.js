/* Корзина и оформление заказа */
const box = document.querySelector('[data-cart]'); // блок, куда выводится корзина
const checkout = document.querySelector('[data-checkout]'); // блок оформления заказа
const form = document.querySelector('[data-order]'); // форма заказа
const errorEl = document.querySelector('[data-order-error]'); // место для ошибок

function shippingCost(sub) { // считает стоимость доставки
  const type = form.delivery.value; // выбранный способ доставки
  if (type === 'pickup') return 0; // самовывоз бесплатно
  if (type === 'express') return 25; // экспресс — 25$
  return sub >= 150 ? 0 : 12; // обычная: бесплатно от 150$, иначе 12$
} // конец функции shippingCost

function renderCart() { // выводит содержимое корзины
  const items = Cart.get(); // товары в корзине
  if (!items.length) { // если корзина пуста
    box.innerHTML = '<p class="empty">Your cart is empty. <a href="shop.html"><u>Continue shopping</u></a></p>'; // сообщение
    checkout.hidden = true; // прячем оформление
    return; // выходим
  } // конец условия
  const sub = Cart.subtotal(); // сумма товаров
  const ship = shippingCost(sub); // стоимость доставки
  const rows = items.map(function (i, n) { // строки таблицы
    const p = findProduct(i.id); // товар
    if (!p) return ''; // если товара нет — пропускаем
    return '<tr>' + // начало строки
      '<td><div class="cart-item"><img src="img/' + p.img + '" width="80" height="80" alt="' + p.name + '"><div><a href="product.html?id=' + p.id + '">' + p.name + '</a><small>' + i.options + '</small></div></div></td>' + // фото, название, опции
      '<td>' + money(p.price) + '</td>' + // цена
      '<td><div class="qty"><button type="button" data-dec="' + n + '" aria-label="Decrease">−</button><span>' + i.qty + '</span><button type="button" data-inc="' + n + '" aria-label="Increase">+</button></div></td>' + // кнопки − количество +
      '<td>' + money(p.price * i.qty) + '</td>' + // сумма по строке
      '<td><button class="cart-remove" type="button" data-del="' + n + '">Remove</button></td>' + // удалить
      '</tr>'; // конец строки
  }).join(''); // склеиваем строки
  box.innerHTML = // выводим таблицу и итог
    '<table class="cart-table"><thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th><th><span class="visually-hidden">Remove</span></th></tr></thead><tbody>' + rows + '</tbody></table>' + // таблица
    '<div class="cart-summary">' + // блок итогов
    '<p><span>Subtotal</span><span>' + money(sub) + '</span></p>' + // сумма товаров
    '<p><span>Shipping</span><span>' + (ship ? money(ship) : 'Free') + '</span></p>' + // доставка
    '<p class="total"><span>Total</span><span>' + money(sub + ship) + '</span></p>' + // итого
    (sub < 150 ? '<p><small>Add ' + money(150 - sub) + ' more for free shipping.</small></p>' : '') + // сколько не хватает до бесплатной доставки
    '</div>'; // конец блока итогов
  checkout.hidden = false; // показываем оформление
} // конец функции renderCart

box.addEventListener('click', function (e) { // клики по кнопкам в корзине
  const items = Cart.get(); // текущая корзина
  const t = e.target.closest('button'); // нажатая кнопка
  if (!t) return; // кликнули не по кнопке
  if (t.dataset.inc) items[t.dataset.inc].qty = Math.min(items[t.dataset.inc].qty + 1, 10); // «+»: увеличиваем (до 10)
  if (t.dataset.dec) { // «−»
    items[t.dataset.dec].qty -= 1; // уменьшаем
    if (items[t.dataset.dec].qty < 1) items.splice(t.dataset.dec, 1); // если стало 0 — удаляем строку
  } // конец условия
  if (t.dataset.del) items.splice(t.dataset.del, 1); // «Remove»: удаляем строку
  Cart.set(items); // сохраняем
  renderCart(); // перерисовываем
}); // конец обработчика

form.addEventListener('change', function (e) { // изменение полей формы
  if (e.target.name === 'delivery') renderCart(); // сменили доставку — пересчитываем итог
}); // конец обработчика

/* если пользователь вошёл — подставим имя и почту */
const me = load('myel-user', null); // вошедший пользователь
if (me) { // если он есть
  form.name.value = me.name; // подставляем имя
  form.email.value = me.email; // подставляем e-mail
} // конец условия

form.addEventListener('submit', function (e) { // оформление заказа
  e.preventDefault(); // не перезагружаем страницу
  const errors = []; // список ошибок
  form.querySelectorAll('.input').forEach(function (inp) { inp.classList.remove('is-invalid'); }); // снимаем красные рамки
  function bad(field, text) { form[field].classList.add('is-invalid'); errors.push(text); } // отмечает поле с ошибкой

  if (form.name.value.trim().length < 2) bad('name', 'Enter your name.'); // проверка имени
  if (!EMAIL_RE.test(form.email.value.trim())) bad('email', 'Enter a valid email.'); // проверка e-mail
  if (form.phone.value.replace(/\D/g, '').length < 10) bad('phone', 'Enter a phone number (10+ digits).'); // проверка телефона
  if (form.delivery.value !== 'pickup') { // для доставки нужен адрес
    if (!form.city.value.trim()) bad('city', 'Enter your city.'); // проверка города
    if (form.address.value.trim().length < 5) bad('address', 'Enter your address.'); // проверка адреса
  } // конец условия
  if (errors.length) { errorEl.textContent = errors.join(' '); return; } // есть ошибки — показываем и выходим

  const sub = Cart.subtotal(); // сумма товаров
  const order = { // данные заказа
    number: 'MY-' + Date.now().toString().slice(-6), // номер заказа
    date: new Date().toLocaleDateString('en-CA'), // дата
    email: form.email.value.trim(), // e-mail покупателя
    items: Cart.get(), // товары
    total: sub + shippingCost(sub) // итоговая сумма
  }; // конец объекта заказа
  const orders = load('myel-orders', []); // история заказов
  orders.unshift(order); // добавляем новый заказ в начало
  save('myel-orders', orders); // сохраняем историю
  Cart.set([]); // очищаем корзину

  checkout.hidden = true; // прячем форму оформления
  box.innerHTML = '<p class="form__ok">Thank you, ' + form.name.value.trim() + '! Your order ' + order.number + // сообщение об успешном заказе
    ' for ' + money(order.total) + ' has been placed. A confirmation was sent to ' + order.email + '.</p>' + // сумма и почта
    '<p><br><a href="shop.html"><u>Continue shopping</u></a></p>'; // ссылка в каталог
  form.reset(); // очищаем форму
}); // конец обработчика

renderCart(); // выводим корзину при загрузке
