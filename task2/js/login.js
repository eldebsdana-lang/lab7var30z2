/* Вход, регистрация и личный кабинет (учебный: данные в localStorage) */
const formsBox = document.querySelector('[data-auth-forms]'); // блок с формами входа и регистрации
const account = document.querySelector('[data-account]'); // блок личного кабинета
const loginForm = document.querySelector('[data-login]'); // форма входа
const regForm = document.querySelector('[data-register]'); // форма регистрации

/* вкладки */
document.querySelectorAll('[data-tab]').forEach(function (tab) { // кнопки вкладок
  tab.addEventListener('click', function () { // по клику на вкладку
    document.querySelectorAll('[data-tab]').forEach(function (t) { // перебираем все вкладки
      const on = t === tab; // это нажатая вкладка?
      t.classList.toggle('is-active', on); // подсвечиваем её
      t.setAttribute('aria-selected', on); // состояние для читалок
    }); // конец перебора
    loginForm.parentElement.hidden = tab.dataset.tab !== 'login'; // показываем форму входа только на её вкладке
    regForm.parentElement.hidden = tab.dataset.tab !== 'register'; // а регистрацию — на своей
  }); // конец обработчика
}); // конец перебора вкладок

function showAccount() { // показывает кабинет или формы
  const me = load('myel-user', null); // вошедший пользователь
  if (!me) { formsBox.hidden = false; account.hidden = true; return; } // не вошёл — показываем формы
  formsBox.hidden = true; // прячем формы
  account.hidden = false; // показываем кабинет
  document.querySelector('[data-account-hello]').textContent = 'Hello, ' + me.name + ' (' + me.email + ')'; // приветствие
  const orders = load('myel-orders', []).filter(function (o) { return o.email === me.email; }); // заказы этого пользователя
  document.querySelector('[data-orders]').innerHTML = orders.length // если заказы есть
    ? orders.map(function (o) { // выводим каждый заказ
        const names = o.items.map(function (i) { const p = findProduct(i.id); return (p ? p.name : i.id) + ' × ' + i.qty; }).join(', '); // список товаров заказа
        return '<div class="order"><strong>' + o.number + '</strong> — ' + money(o.total) + '<br><small>' + o.date + ' · ' + names + '</small></div>'; // HTML заказа
      }).join('') // склеиваем
    : '<p>No orders yet. <a href="shop.html"><u>Start shopping</u></a></p>'; // заказов нет
} // конец функции showAccount

regForm.addEventListener('submit', function (e) { // регистрация
  e.preventDefault(); // не перезагружаем страницу
  const err = document.querySelector('[data-register-error]'); // место для ошибки
  const name = regForm.name.value.trim(); // имя
  const email = regForm.email.value.trim().toLowerCase(); // e-mail маленькими буквами
  const pass = regForm.password.value; // пароль
  if (name.length < 2) { err.textContent = 'Enter your name.'; return; } // проверка имени
  if (!EMAIL_RE.test(email)) { err.textContent = 'Enter a valid email.'; return; } // проверка e-mail
  if (pass.length < 6) { err.textContent = 'Password must be at least 6 characters.'; return; } // проверка длины пароля
  const users = load('myel-users', []); // зарегистрированные пользователи
  if (users.some(function (u) { return u.email === email; })) { err.textContent = 'This email is already registered.'; return; } // такой e-mail уже есть
  users.push({ name: name, email: email, pass: btoa(unescape(encodeURIComponent(pass))) }); // добавляем пользователя (пароль в base64, учебный пример)
  save('myel-users', users); // сохраняем список
  save('myel-user', { name: name, email: email }); // сразу входим
  location.reload(); // перезагружаем страницу, чтобы показать кабинет
}); // конец обработчика

loginForm.addEventListener('submit', function (e) { // вход
  e.preventDefault(); // не перезагружаем страницу
  const err = document.querySelector('[data-login-error]'); // место для ошибки
  const email = loginForm.email.value.trim().toLowerCase(); // e-mail
  const pass = btoa(unescape(encodeURIComponent(loginForm.password.value))); // пароль в том же виде, что при регистрации
  const u = load('myel-users', []).find(function (x) { return x.email === email && x.pass === pass; }); // ищем пользователя
  if (!u) { err.textContent = 'Wrong email or password. No account yet? Create one.'; return; } // не нашли — ошибка
  save('myel-user', { name: u.name, email: u.email }); // запоминаем вход
  location.reload(); // перезагружаем страницу
}); // конец обработчика

document.querySelector('[data-logout]').addEventListener('click', function () { // кнопка «Выйти»
  try { localStorage.removeItem('myel-user'); } catch (e) { /* хранилище недоступно — ничего не делаем */ } // удаляем вошедшего пользователя
  location.reload(); // перезагружаем страницу
}); // конец обработчика

showAccount(); // при загрузке показываем кабинет или формы
