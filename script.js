const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
toggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Открыть меню');
}));
const yearEl = document.getElementById('year'); if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const leadForm = document.getElementById('lead-form');
leadForm?.addEventListener('submit', e => {
  e.preventDefault();
  const f = leadForm.elements;
  let ok = true;
  [f.name, f.phone].forEach(el => {
    const bad = !el.value.trim() || (el === f.phone && el.value.replace(/\D/g, '').length < 10);
    el.classList.toggle('invalid', bad);
    if (bad && ok) { el.focus(); ok = false; }
  });
  if (!ok) return;
  const text = ['Здравствуйте! Заявка с сайта itservice365.kz',
    'Имя: ' + f.name.value.trim(),
    'Телефон: ' + f.phone.value.trim(),
    'Услуга: ' + f.service.value,
    f.message.value.trim() ? 'Задача: ' + f.message.value.trim() : ''].filter(Boolean).join('\n');
  if (typeof ym === 'function' && window.YM_ID) ym(window.YM_ID, 'reachGoal', 'lead_form');
  window.open('https://wa.me/77752026030?text=' + encodeURIComponent(text), '_blank', 'noopener');
});

// Просмотр фото поверх страницы
(() => {
  const links = [...document.querySelectorAll('a.lb-link')];
  if (!links.length) return;
  const box = document.createElement('div');
  box.className = 'lb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Просмотр фото');
  box.hidden = true;
  box.innerHTML = '<button class="lb-close" type="button" aria-label="Закрыть">×</button>' +
    '<button class="lb-nav lb-prev" type="button" aria-label="Предыдущее фото">‹</button>' +
    '<figure class="lb-fig"><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-nav lb-next" type="button" aria-label="Следующее фото">›</button>';
  document.body.appendChild(box);
  const img = box.querySelector('img'), cap = box.querySelector('figcaption');
  let cur = 0, lastFocus = null;
  const show = i => {
    cur = (i + links.length) % links.length;
    const a = links[cur], card = a.closest('.ba-case');
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img')?.alt || '';
    const tag = a.closest('figure')?.querySelector('figcaption')?.textContent || '';
    const title = card?.querySelector('h3')?.textContent || '';
    cap.textContent = [title, tag].filter(Boolean).join(' · ');
  };
  const open = i => { lastFocus = document.activeElement; show(i); box.hidden = false; document.body.classList.add('lb-open'); box.querySelector('.lb-close').focus(); };
  const close = () => { box.hidden = true; img.removeAttribute('src'); document.body.classList.remove('lb-open'); lastFocus?.focus(); };
  links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); open(i); }));
  box.addEventListener('click', e => {
    if (e.target.closest('.lb-prev')) return show(cur - 1);
    if (e.target.closest('.lb-next')) return show(cur + 1);
    if (e.target === img) return;
    close();
  });
  document.addEventListener('keydown', e => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
})();

// Кнопка «Вверх»
(() => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'to-top';
  btn.setAttribute('aria-label', 'Наверх');
  btn.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.appendChild(btn);
  const upd = () => btn.classList.toggle('show', window.scrollY > 600);
  window.addEventListener('scroll', upd, { passive: true });
  upd();
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
