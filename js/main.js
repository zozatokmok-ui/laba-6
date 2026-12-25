import { el, $ } from './storage.js';
import { initTheme } from './theme.js';
import { initFAQ } from './faq.js';
import { initForm } from './form.js';
import { initProjects } from './projects.js';
import { initReviews } from './reviews.js';
import { reload } from './content.js';
import { initBlog, loadBlog } from './blog.js';

function initProfile() {
  const skills = ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'];
  $('#skills-list').replaceChildren(
    ...skills.map((s) => el('span', s, 'skill-tag')),
  );
  $('#skills-count').textContent = skills.length;
  $('#developer-name').textContent = 'Привет! Я Бегайым 👋';
  $('#developer-position').textContent = 'JavaScript Developer';
  $('#developer-city').textContent = 'Город: Токмок';
  $('#developer-email').textContent = 'Email: begaiym@example.com';
  $('#developer-availability').textContent = 'Открыт к новым проектам';
}

initProfile();
initTheme();
initFAQ();
initForm();
initProjects();
initReviews();
initBlog();
Promise.allSettled([reload(), loadBlog()]);
