import { requestJSON } from './api.js';
import { el, $ } from './storage.js';
const base = 'https://jsonplaceholder.typicode.com';
let posts = [],
  users = [],
  limit = 6,
  loading = false;

function status(text) {
  $('#blog-status').textContent = text;
  $('#blog-status').hidden = !text;
}

async function loadComments(id, box, button) {
  button.disabled = true; // защита от повторного запроса
  box.replaceChildren(el('p', 'Загрузка комментариев...'));
  try {
    const comments = await requestJSON(`${base}/posts/${id}/comments`);
    box.replaceChildren(
      ...(comments.length
        ? comments.map((c) => {
            const d = el('div', '', 'comment');
            d.append(el('strong', c.name), el('p', c.body));
            return d;
          })
        : [el('p', 'Комментариев нет')]),
    );
    button.hidden = true;
  } catch (err) {
    box.replaceChildren(el('p', 'Ошибка: ' + err.message));
    button.textContent = 'Повторить';
    button.disabled = false;
  }
}

function card(post) {
  const node = el('article', '', 'blog-card');
  const box = el('div');
  const button = el('button', 'Читать подробнее', 'blog-read');
  button.type = 'button';
  button.addEventListener('click', () => loadComments(post.id, box, button));
  const author = users.find((u) => u.id === post.userId);
  node.append(
    el('h3', post.title),
    el('p', post.body),
    el('small', author?.name ?? 'Неизвестный автор'),
    button,
    box,
  );
  return node;
}

function filtered() {
  const query = $('#blog-search').value.trim().toLowerCase();
  const author = $('#blog-author').value;
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(query) &&
      (author === 'all' || p.userId === Number(author)),
  );
}

function render() {
  const list = filtered();
  $('#blog-list').replaceChildren(...list.slice(0, limit).map(card));
  $('#blog-more').hidden = limit >= list.length;
  status(list.length ? '' : 'Ничего не найдено');
}

export async function loadBlog() {
  if (loading) return;
  loading = true;
  status('Загрузка...');
  $('#blog-retry').hidden = true;
  $('#blog-list').replaceChildren();
  $('#blog-more').hidden = true;
  try {
    [posts, users] = await Promise.all([
      requestJSON(base + '/posts'),
      requestJSON(base + '/users'),
    ]);
    $('#blog-author').replaceChildren(
      new Option('Все авторы', 'all'),
      ...users.map((u) => new Option(u.name, u.id)),
    );
    render();
  } catch (err) {
    status('Ошибка: ' + err.message);
    $('#blog-retry').hidden = false;
  } finally {
    loading = false;
  }
}

export function initBlog() {
  const reset = () => {
    limit = 6;
    render();
  };
  $('#blog-search').addEventListener('input', reset);
  $('#blog-author').addEventListener('change', reset);
  $('#blog-more').addEventListener('click', () => {
    const list = filtered();
    $('#blog-list').append(...list.slice(limit, limit + 6).map(card));
    limit += 6;
    $('#blog-more').hidden = limit >= list.length;
  });
  $('#blog-retry').addEventListener('click', loadBlog);
}
