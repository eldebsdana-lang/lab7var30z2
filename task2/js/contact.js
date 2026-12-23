/* Форма обратной связи */
const cForm = document.querySelector('[data-contact]'); // форма
const cError = document.querySelector('[data-contact-error]'); // место для ошибок

cForm.addEventListener('submit', function (e) { // при отправке формы
  e.preventDefault(); // не перезагружаем страницу
  const errors = []; // список ошибок
  cForm.querySelectorAll('.input').forEach(function (i) { i.classList.remove('is-invalid'); }); // снимаем красные рамки
  if (cForm.name.value.trim().length < 2) { cForm.name.classList.add('is-invalid'); errors.push('Enter your name.'); } // проверка имени
  if (!EMAIL_RE.test(cForm.email.value.trim())) { cForm.email.classList.add('is-invalid'); errors.push('Enter a valid email.'); } // проверка e-mail
  if (cForm.message.value.trim().length < 10) { cForm.message.classList.add('is-invalid'); errors.push('Message must be at least 10 characters.'); } // проверка сообщения
  if (errors.length) { cError.textContent = errors.join(' '); return; } // есть ошибки — показываем и выходим

  const list = load('myel-messages', []); // сохранённые сообщения
  list.push({ name: cForm.name.value.trim(), email: cForm.email.value.trim(), topic: cForm.topic.value, message: cForm.message.value.trim(), date: new Date().toISOString() }); // добавляем новое
  save('myel-messages', list); // сохраняем
  cError.textContent = ''; // очищаем ошибки
  cForm.outerHTML = '<p class="form__ok">Thank you, ' + cForm.name.value.trim() + '! We will answer within two business days.</p>'; // заменяем форму благодарностью
}); // конец обработчика
