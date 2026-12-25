import { $ } from './storage.js';
export function initTheme() {
  const button = $('.theme-toggle');
  const apply = (dark) => {
    document.body.classList.toggle('dark', dark);
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-pressed', String(dark));
  };
  apply(localStorage.getItem('theme') === 'dark');
  button.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark');
    apply(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });
  const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
  sessionStorage.setItem('visits', String(visits));
  $('#visits').textContent = visits;
}
