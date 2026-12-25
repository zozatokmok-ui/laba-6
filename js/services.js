import { el, $ } from './storage.js';
export function setServices(services) {
  $('#services-list').replaceChildren(
    ...services.map((s, i) => {
      const card = el('article', '', 'service-card');
      const button = el('button', 'Заказать', 'service-order');
      button.type = 'button';
      button.dataset.service = s.value;
      card.append(
        el('span', s.icon, 'service-icon'),
        el('span', String(i + 1).padStart(2, '0'), 'card-number'),
        el('h3', s.title),
        el('p', s.description),
        el('span', '↗', 'card-arrow'),
        button,
      );
      return card;
    }),
  );
}
