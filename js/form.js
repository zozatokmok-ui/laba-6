import { $ } from './storage.js';
const rules = {
  name: (v) =>
    !v
      ? 'Введите имя'
      : v.length < 2 || v.length > 50 || !/^\p{L}+(?:[ -]\p{L}+)*$/u.test(v)
        ? 'От 2 до 50 букв, можно пробел и дефис'
        : '',
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Введите корректный email',
  phone: (v) =>
    /^\+996\d{9}$/.test(v.replace(/[\s()-]/g, ''))
      ? ''
      : 'Формат: +996 и девять цифр',
  service: (v) => (v ? '' : 'Выберите услугу'),
  message: (v) =>
    v.length < 10 || v.length > 500 ? 'От 10 до 500 символов' : '',
  agreement: (v, field) => (field.checked ? '' : 'Необходимо согласие'),
};
const send = (success) =>
  new Promise((resolve, reject) =>
    setTimeout(
      () =>
        success
          ? resolve('Заявка принята!')
          : reject(new Error('Ошибка отправки. Попробуйте ещё раз.')),
      2000,
    ),
  );

export function initForm() {
  const form = $('#contact-form');
  const message = $('#contact-message');
  const phone = $('#contact-phone');
  const count = () =>
    ($('#message-counter').textContent = message.value.length + ' / 500');
  const check = (key) => {
    const field = $('#contact-' + key);
    const error = rules[key](field.value.trim(), field);
    $(`#${key}-error`).textContent = error;
    field.classList.toggle('invalid', !!error);
    field.setAttribute('aria-invalid', String(!!error));
    return !error;
  };
  Object.keys(rules).forEach((key) =>
    $('#contact-' + key).addEventListener('change', () => check(key)),
  );
  message.value = localStorage.getItem('draft') ?? '';
  count();
  message.addEventListener('input', () => {
    count();
    localStorage.setItem('draft', message.value);
  });
  phone.addEventListener('input', () => {
    let d = phone.value.replace(/\D/g, '');
    if (phone.value.startsWith('+996') || (d.length > 9 && d.startsWith('996')))
      d = d.slice(3);
    d = d.slice(0, 9);
    phone.value = !d
      ? ''
      : '+996 (' +
        d.slice(0, 3) +
        (d.length > 3 ? ') ' + d.slice(3, 6) : '') +
        (d.length > 6 ? '-' + d.slice(6) : '');
  });
  $('#services-list').addEventListener('click', (e) => {
    const button = e.target.closest('.service-order');
    if (!button) return;
    $('#contact-service').value = button.dataset.service;
    form.scrollIntoView({ behavior: 'smooth' });
  });
  const state = (type, text) => {
    const box = $('#form-status');
    box.className = type;
    box.hidden = false;
    box.querySelector('.spinner').hidden = type !== 'loading';
    $('#status-text').textContent = text;
  };
  let sending = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    if (!Object.keys(rules).map(check).every(Boolean))
      return state('error', 'Проверьте поля формы');
    sending = true;
    $('#send-btn').disabled = true;
    state('loading', 'Отправляем...');
    try {
      const result = await send(Math.random() > 0.3);
      form.reset();
      localStorage.removeItem('draft');
      count();
      state('success', result);
    } catch (err) {
      state('error', err.message);
    } finally {
      sending = false;
      $('#send-btn').disabled = false;
    }
  });
}
