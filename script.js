/* Только переключение экранов: Главная / Каталог / Карта / Профиль */
document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const target = document.getElementById(el.dataset.nav);
    if (!target) return;

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    target.classList.add('active');
    window.scrollTo(0, 0);
  });
});
