import { $ } from './storage.js';
let reviews = [],
  index = 0,
  timer = null;
function render() {
  const r = reviews[index];
  if (!r) return;
  $('#review-text').textContent = r.text;
  $('#review-author').textContent = r.author;
  $('.review-avatar').textContent = r.author[0];
  $('.review-stars').textContent =
    '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
  $('.review-stars').setAttribute('aria-label', `Рейтинг: ${r.rating} из 5`);
  $('#review-counter').textContent = `${index + 1} / ${reviews.length}`;
}
function move(step) {
  if (!reviews.length) return;
  index = (index + step + reviews.length) % reviews.length;
  render();
}
function stop() {
  clearInterval(timer);
  timer = null;
}
function start() {
  if (timer === null && reviews.length)
    timer = setInterval(() => move(1), 5000);
}
export function setReviews(data) {
  stop();
  reviews = data;
  index = 0;
  render();
  start();
}
export function initReviews() {
  $('#prev-review').addEventListener('click', () => move(-1));
  $('#next-review').addEventListener('click', () => move(1));
  $('#reviews .container').addEventListener('mouseenter', stop);
  $('#reviews .container').addEventListener('mouseleave', start);
}
