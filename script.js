/* ===== Данные ===== */
const places = [
  { id: 'factory', title: 'Заброшенный промышленный корпус', location: 'США', category: 'Промышленность', desc: 'Заброшенное двухэтажное здание с выбитыми окнами, граффити и следами разрушения. Когда-то здесь кипела жизнь, а теперь объект постепенно возвращается природе.', image: 'images/factory.jpg' },
  { id: 'ruins', title: 'Руины древнего храма', location: 'Камбоджа', category: 'История', desc: 'Каменные колонны и стены, укрытые мхом и джунглями.', image: 'images/ruins.jpg' },
  { id: 'fog-field', title: 'Туманное поле', location: 'Европа', category: 'Природа', desc: 'Бескрайнее поле в густом тумане.', image: 'images/fog-field.jpg' },
  { id: 'church', title: 'Заброшенная церковь', location: 'Россия', category: 'Религия', desc: 'Церковь с куполом в окружении голых деревьев и тумана.', image: 'images/church.jpg' },
  { id: 'ruin-sunset', title: 'Руины на закате', location: 'США', category: 'Промышленность', desc: 'Разрушенное здание на фоне закатного неба.', image: 'images/ruin-sunset.jpg' },
  { id: 'brick-house', title: 'Заброшенный кирпичный домик', location: 'Великобритания', category: 'Архитектура', desc: 'Кирпичный домик с мхом на крыше, спрятанный в зарослях.', image: 'images/brick-house.jpg' }
];

const FAV_KEY = 'thelast_favs';
const USER_KEY = 'thelast_user';

function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } }
function setFavs(ids) { localStorage.setItem(FAV_KEY, JSON.stringify(ids)); }

function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || { name: 'Пользователь', email: 'polzavoteli1@gmail.com' };
  } catch {
    return { name: 'Пользователь', email: 'polzavoteli1@gmail.com' };
  }
}
function setUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  updateUserUI();
}

let favs = getFavs();
let currentPlace = places[0];

/* ===== Элементы ===== */
const grid = document.getElementById('catalogGrid');
const mainImage = document.getElementById('mainImage');
const mainTitle = document.getElementById('mainTitle');
const mainLocation = document.getElementById('mainLocation');
const mainCategory = document.getElementById('mainCategory');
const mainDesc = document.getElementById('mainDesc');
const mainHeart = document.getElementById('mainHeart');
const favGrid = document.getElementById('favGrid');
const favEmpty = document.getElementById('favEmpty');
const favCount = document.getElementById('favCount');

/* ===== Тост ===== */
let toastTimer = null;
function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

/* ===== Пользователь ===== */
function updateUserUI() {
  const user = getUser();
  document.querySelectorAll('#profileName, #miniName').forEach(el => el && (el.textContent = user.name));
  document.querySelectorAll('#profileEmail, #miniEmail').forEach(el => el && (el.textContent = user.email));
  const inputName = document.getElementById('inputName');
  const inputEmail = document.getElementById('inputEmail');
  if (inputName) inputName.value = user.name;
  if (inputEmail) inputEmail.value = user.email;
}

/* ===== Каталог ===== */
function renderCatalog() {
  grid.innerHTML = '';
  places.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<img src="${p.image}" alt="${p.title}">`;
    card.addEventListener('click', () => setMain(p));
    grid.appendChild(card);
  });
}

function setMain(p) {
  currentPlace = p;
  mainImage.src = p.image;
  mainImage.alt = p.title;
  mainTitle.textContent = p.title;
  mainLocation.textContent = p.location;
  mainCategory.textContent = p.category;
  mainDesc.textContent = p.desc;
  updateHeart();
}

function updateHeart() {
  const on = favs.includes(currentPlace.id);
  mainHeart.classList.toggle('fav', on);
  mainHeart.textContent = on ? '♥' : '♡';
}

function toggleFav(id) {
  if (favs.includes(id)) favs = favs.filter(x => x !== id);
  else favs.push(id);
  setFavs(favs);
  updateFavCount();
}

function updateFavCount() {
  if (favCount) favCount.textContent = favs.length;
}

mainHeart?.addEventListener('click', () => {
  const wasFav = favs.includes(currentPlace.id);
  toggleFav(currentPlace.id);
  updateHeart();
  renderFavs();
  showToast(wasFav ? 'Удалено из избранного' : 'Добавлено в избранное');
});

/* ===== Карта Leaflet ===== */
const mapEl = document.getElementById('map');
let map;
let marker;

if (mapEl && window.L) {
  map = L.map('map', {
    center: [56.5, 60.6],
    zoom: 6,
    zoomControl: false
  });

  L.tileLayer('https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5uha_1_9af24e377e22742b5e427e2d', {
    maxZoom: 20,
    attribution: '© OpenStreetMap contributors © CARTO'
  }).addTo(map);

  marker = L.marker([56.8389, 60.6057]).addTo(map);
  marker.bindPopup('<b>Заброшенная церковь</b><br>Россия');
}

/* ===== Данные мест для карты ===== */
const mapPlaces = {
  church: { name: 'Церковь', coords: [56.8389, 60.6057] },
  factory: { name: 'Завод', coords: [55.7558, 37.6173] },
  ruins: { name: 'Руины', coords: [13.4125, 103.8667] },
  manor: { name: 'Усадьба', coords: [59.9343, 30.3351] },
  'brick-house': { name: 'Кирпичный домик', coords: [51.5074, -0.1278] }
};

/* ===== Открытие/закрытие карточки ===== */
const mapCard = document.getElementById('mapCard');
document.getElementById('mapMenuBtn')?.addEventListener('click', () => {
  mapCard.classList.toggle('open');
});
document.getElementById('mapCloseBtn')?.addEventListener('click', () => {
  mapCard.classList.remove('open');
});

/* ===== Выбор места из списка ===== */
document.querySelectorAll('.map-list-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.place;
    const place = mapPlaces[key];
    if (!place || !map) return;

    document.querySelectorAll('.map-list-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const nameEl = document.getElementById('mapPlaceName');
    if (nameEl) nameEl.textContent = place.name;

    map.setView(place.coords, 10);
    if (marker) {
      marker.setLatLng(place.coords);
      marker.bindPopup(`<b>${place.name}</b>`).openPopup();
    }
  });
});

/* ===== Избранное в профиле ===== */
function renderFavs() {
  if (!favGrid) return;
  favGrid.innerHTML = '';
  const items = places.filter(p => favs.includes(p.id));
  favEmpty.style.display = items.length ? 'none' : 'block';
  updateFavCount();

  items.forEach(p => {
    const card = document.createElement('div');
    card.className = 'fav-card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <button class="fav-heart" title="Убрать">♥</button>
    `;
    card.querySelector('.fav-heart').addEventListener('click', () => {
      toggleFav(p.id);
      renderFavs();
      updateHeart();
      showToast('Удалено из избранного');
    });
    favGrid.appendChild(card);
  });
}

/* ===== Переключение экранов ===== */
function showScreen(id) {
  const target = document.getElementById(id);
  if (!target) return;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  target.classList.add('active');
  window.scrollTo(0, 0);

  if (id === 'map' && map) {
    setTimeout(() => map.invalidateSize(), 50);
  }
}

document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    showScreen(el.dataset.nav);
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

/* ===== Сохранение данных ===== */
document.getElementById('saveData')?.addEventListener('click', () => {
  const name = document.getElementById('inputName')?.value.trim() || 'Пользователь';
  const email = document.getElementById('inputEmail')?.value.trim() || 'polzavoteli1@gmail.com';
  setUser({ name, email });
  showToast('Данные сохранены');
});

/* ===== Модалка выхода ===== */
const modal = document.getElementById('logoutModal');
document.getElementById('openLogout')?.addEventListener('click', () => modal.classList.add('open'));
document.getElementById('cancelLogout')?.addEventListener('click', () => modal.classList.remove('open'));
document.getElementById('confirmLogout')?.addEventListener('click', () => {
  modal.classList.remove('open');
  showScreen('auth');
  document.getElementById('authWelcome')?.classList.remove('hidden');
  document.getElementById('loginForm')?.classList.add('hidden');
  document.getElementById('registerForm')?.classList.add('hidden');
});

/* ===== Авторизация ===== */
document.querySelectorAll('[data-auth]').forEach(btn => {
  btn.addEventListener('click', () => {
    const welcome = document.getElementById('authWelcome');
    const login = document.getElementById('loginForm');
    const register = document.getElementById('registerForm');
    if (!welcome || !login || !register) return;
    welcome.classList.add('hidden');
    if (btn.dataset.auth === 'login') {
      login.classList.remove('hidden');
      register.classList.add('hidden');
    } else {
      register.classList.remove('hidden');
      login.classList.add('hidden');
    }
  });
});

document.getElementById('loginSubmit')?.addEventListener('click', () => {
  const name = document.getElementById('loginName')?.value.trim();
  if (name) setUser({ name, email: getUser().email });
  showScreen('home');
  showToast('Вы вошли в аккаунт');
});

document.getElementById('regSubmit')?.addEventListener('click', () => {
  const name = document.getElementById('regName')?.value.trim() || 'Пользователь';
  const email = document.getElementById('regEmail')?.value.trim() || 'polzavoteli1@gmail.com';
  const pass = document.getElementById('regPass')?.value;
  const pass2 = document.getElementById('regPass2')?.value;

  if (pass && pass2 && pass !== pass2) {
    showToast('Пароли не совпадают');
    return;
  }

  setUser({ name, email });
  showScreen('home');
  showToast('Регистрация успешна');
});

/* ===== Старт ===== */
updateUserUI();
renderCatalog();
setMain(currentPlace);
renderFavs();
updateHeart();
updateFavCount();
