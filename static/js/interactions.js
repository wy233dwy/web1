document.addEventListener('pointermove', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  card.style.setProperty('--mx', x);
  card.style.setProperty('--my', y);
});

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('streak-list');
  if (!list) return;
  list.querySelectorAll('input[type=checkbox][data-key]').forEach(cb => {
    const key = `streak:${cb.dataset.key}`;
    cb.checked = localStorage.getItem(key) === '1';
    cb.addEventListener('change', () => {
      localStorage.setItem(key, cb.checked ? '1' : '0');
    });
  });
});
