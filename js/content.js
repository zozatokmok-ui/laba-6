import { loadJSON } from './api.js';
import { $ } from './storage.js';
import { setProjects } from './projects.js';
import { setServices } from './services.js';
import { setReviews } from './reviews.js';
let loading = false;
const boxes = [
  '#services-list',
  '#projects-list',
  '#review-card',
  '.review-controls',
  '#show-more',
  '#count',
];
const retries = document.querySelectorAll('.retry');

function showState(state, message = '') {
  const texts = {
    loading: 'Загрузка...',
    error: 'Ошибка: ' + message,
    success: '',
  };
  document.querySelectorAll('.content-status').forEach((p) => {
    p.textContent = texts[state];
    p.hidden = state === 'success';
  });
  retries.forEach((b) => (b.hidden = state !== 'error'));
  boxes.forEach((s) => ($(s).hidden = state !== 'success'));
}

export async function reload() {
  if (loading) return;
  loading = true;
  retries.forEach((b) => (b.disabled = true));
  try {
    showState('loading');
    const data = await Promise.all(
      ['projects.json', 'services.json', 'reviews.json'].map(loadJSON),
    );
    const [projects, services, reviews] = data;
    setProjects(projects);
    setServices(services);
    setReviews(reviews);
    showState('success');
    document.querySelectorAll('.content-status').forEach((p, i) => {
      // порядок на странице: услуги, проекты, отзывы
      const empty = [services, projects, reviews][i].length === 0;
      p.textContent = empty ? 'Пока здесь пусто' : '';
      p.hidden = !empty;
    });
    if (!reviews.length)
      $('#review-card').hidden = $('.review-controls').hidden = true;
  } catch (err) {
    showState('error', err.message);
  } finally {
    loading = false;
    retries.forEach((b) => (b.disabled = false));
  }
}
retries.forEach((b) => b.addEventListener('click', reload));
