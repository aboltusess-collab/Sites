/* ===== JS-ЭЛЕМЕНТ 1: мобильное меню ===== */
function setupMenu(btnId, navId) {
  const btn = document.getElementById(btnId);
  const nav = document.getElementById(navId);
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? '✕' : '☰';
  });
}
setupMenu('menuBtn', 'topnav');
setupMenu('menuBtn2', 'topnav2');
setupMenu('menuBtn3', 'topnav3');

/* ===== Переключение экранов ===== */
document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const target = document.getElementById(el.dataset.nav);
    if (!target) return;

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    target.classList.add('active');

    document.querySelectorAll('.topnav').forEach(n => n.classList.remove('open'));
    document.querySelectorAll('.menu-btn').forEach(b => {
      b.textContent = '☰';
      b.setAttribute('aria-expanded', 'false');
    });

    window.scrollTo(0, 0);
  });
});

/* ===== JS-ЭЛЕМЕНТ 2: вкладки в каталоге ===== */
const tabs = document.querySelectorAll('#infoTabs .tab');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    panels.forEach(p => p.classList.remove('active'));
    document.querySelector(`.tab-panel[data-panel="${tab.dataset.tab}"]`)?.classList.add('active');
  });
});

/* ===== Вкладки профиля ===== */
const ptabs = document.querySelectorAll('.ptab');
const pcontents = document.querySelectorAll('.ptab-content');

ptabs.forEach(tab => {
  tab.addEventListener('click', () => {
    ptabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    pcontents.forEach(c => c.classList.remove('active'));
    document.querySelector(`.ptab-content[data-pcontent="${tab.dataset.ptab}"]`)?.classList.add('active');
  });
});
