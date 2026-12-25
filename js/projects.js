import { load, save, el, $ } from './storage.js';
let projects = [],
  query = '',
  limit = 4,
  onlyFavorites = false,
  timer;
let favorites = load('favorites', []);
const filters = {
  category: 'all',
  technology: 'all',
  sortBy: 'default',
  ...load('filters', {}),
};
const names = { landing: 'Лендинг', shop: 'Магазин', app: 'Приложение' };

function card(p) {
  const node = el('article', '', 'project-card project-' + p.category);
  const art = el('div', '', 'project-art');
  const image = el('img');
  image.src = p.image;
  image.alt = p.title;
  image.addEventListener('error', () => image.classList.add('hidden'));
  art.append(
    el('span', String(p.id).padStart(2, '0'), 'art-big'),
    image,
    el('span', names[p.category], 'project-badge'),
  );
  const tags = el('div', '', 'project-tags');
  tags.append(...p.technologies.map((t) => el('span', t)));
  const footer = el('div', '', 'project-footer');
  footer.append(
    el(
      'span',
      '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating),
      'project-rating',
    ),
    el('span', p.year, 'project-year'),
  );
  const body = el('div', '', 'project-body');
  body.append(
    el('h3', p.title),
    el('p', p.description, 'project-description'),
    tags,
    footer,
  );
  const liked = favorites.includes(p.id);
  const heart = el('button', liked ? '♥' : '♡', 'heart');
  heart.type = 'button';
  heart.setAttribute('aria-pressed', String(liked));
  heart.setAttribute('aria-label', 'Избранное');
  heart.addEventListener('click', () => {
    favorites = liked
      ? favorites.filter((id) => id !== p.id)
      : [...favorites, p.id];
    save('favorites', favorites);
    render();
  });
  node.append(art, body, heart);
  return node;
}

function render() {
  const text = query.trim().toLowerCase();
  const list = projects.filter(
    (p) =>
      [p.title, p.description, ...p.technologies].some((v) =>
        v.toLowerCase().includes(text),
      ) &&
      (filters.category === 'all' || p.category === filters.category) &&
      (filters.technology === 'all' ||
        p.technologies.includes(filters.technology)) &&
      (!onlyFavorites || favorites.includes(p.id)),
  );
  const sorters = {
    'title-asc': (a, b) => a.title.localeCompare(b.title),
    'title-desc': (a, b) => b.title.localeCompare(a.title),
    rating: (a, b) => b.rating - a.rating,
    year: (a, b) => b.year - a.year,
  };
  if (sorters[filters.sortBy]) list.sort(sorters[filters.sortBy]);
  $('#projects-list').replaceChildren(...list.slice(0, limit).map(card));
  $('#count').textContent =
    `Найдено: ${list.length} из ${projects.length} | Показано: ${Math.min(limit, list.length)}`;
  $('#empty-state').classList.toggle('hidden', list.length > 0);
  $('#show-more').classList.toggle('hidden', limit >= list.length);
  $('#fav-count').textContent = favorites.length;
}

export function setProjects(data) {
  projects = data;
  render();
}

export function initProjects() {
  const buttons = document.querySelectorAll('.category');
  const mark = () =>
    buttons.forEach((b) =>
      b.classList.toggle('active', b.dataset.category === filters.category),
    );
  const change = () => {
    limit = 4;
    save('filters', filters);
    render();
  };
  mark();
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      filters.category = b.dataset.category;
      mark();
      change();
    }),
  );
  for (const [id, key] of [
    ['#tech', 'technology'],
    ['#sort', 'sortBy'],
  ]) {
    $(id).value = filters[key];
    $(id).addEventListener('change', (e) => {
      filters[key] = e.target.value;
      change();
    });
  }
  const search = $('#project-search');
  search.addEventListener('input', () => {
    query = search.value;
    limit = 4;
    clearTimeout(timer);
    timer = setTimeout(render, 300); // Debounce
  });
  $('#search-clear').addEventListener('click', () => {
    clearTimeout(timer);
    search.value = query = '';
    limit = 4;
    render();
  });
  $('#show-more').addEventListener('click', () => {
    limit += 4;
    render();
  });
  $('#fav-filter').addEventListener('click', (e) => {
    onlyFavorites = !onlyFavorites;
    e.currentTarget.setAttribute('aria-pressed', String(onlyFavorites));
    limit = 4;
    render();
  });
}
