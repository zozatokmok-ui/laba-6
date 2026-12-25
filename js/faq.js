export function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  const set = (item, open) => {
    item.classList.toggle('active', open);
    const button = item.querySelector('button');
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? '−' : '+';
  };
  items.forEach((item) => {
    set(item, false);
    item.querySelector('button').addEventListener('click', () => {
      const open = !item.classList.contains('active');
      items.forEach((other) => set(other, other === item && open));
    });
  });
}
