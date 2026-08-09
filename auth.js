/* Local browser database for accounts and favourite products. */
const dbKey = 'sportzone-users';
const sessionKey = 'sportzone-session';
const readUsers = () => JSON.parse(localStorage.getItem(dbKey) || '[]');
const saveUsers = users => localStorage.setItem(dbKey, JSON.stringify(users));
const currentUser = () => JSON.parse(localStorage.getItem(sessionKey) || 'null');
const setUser = user => user ? localStorage.setItem(sessionKey, JSON.stringify(user)) : localStorage.removeItem(sessionKey);

function userRecord() { const user = currentUser(); return user ? readUsers().find(item => item.email === user.email) : null; }
function favourites() { return userRecord()?.favourites || []; }
function updateHeader() {
  const user = currentUser();
  document.querySelectorAll('.header-icons a').forEach((link, index) => {
    if (link.classList.contains('cart-link')) return;
    link.classList.toggle('is-active', index === 0 && !!user);
    link.title = index === 0 ? (user ? `Профіль: ${user.name}` : 'Увійти або зареєструватися') : 'Обране';
  });
  document.querySelectorAll('[data-favorite]').forEach(button => {
    const active = favourites().includes(Number(button.dataset.favorite));
    button.classList.toggle('is-favourite', active);
    button.textContent = active ? '♥' : '♡';
  });
}

function closeModal() { document.querySelector('.account-modal')?.remove(); }
function openAuth(mode = 'login') {
  closeModal();
  const register = mode === 'register';
  const modal = document.createElement('div');
  modal.className = 'account-modal';
  modal.innerHTML = `<div class="account-modal__box"><button class="modal-close" aria-label="Закрити">×</button><h2>${register ? 'Створити акаунт' : 'Вхід в акаунт'}</h2><p>${register ? 'Реєстрація займе лише хвилину.' : 'Увійдіть, щоб зберігати обране.'}</p><form class="auth-form"><label>${register ? 'Ім’я' : 'E-mail'}<input name="${register ? 'name' : 'email'}" ${register ? 'required minlength="2"' : 'type="email" required'}></label>${register ? '<label>E-mail<input type="email" name="email" required></label>' : ''}<label>Пароль<input type="password" name="password" required minlength="4"></label><button class="button" type="submit">${register ? 'Зареєструватися' : 'Увійти'}</button></form><button class="auth-switch">${register ? 'Уже маєте акаунт? Увійти' : 'Немає акаунта? Зареєструватися'}</button><p class="auth-error"></p></div>`;
  document.body.append(modal);
  modal.querySelector('.modal-close').onclick = closeModal;
  modal.querySelector('.auth-switch').onclick = () => openAuth(register ? 'login' : 'register');
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  modal.querySelector('.auth-form').onsubmit = event => {
    event.preventDefault(); const form = new FormData(event.currentTarget); const email = String(form.get('email') || '').trim().toLowerCase(); const password = String(form.get('password')); const error = modal.querySelector('.auth-error'); let users = readUsers();
    if (register) { const name = String(form.get('name')).trim(); if (users.some(item => item.email === email)) { error.textContent = 'Цей e-mail уже зареєстрований.'; return; } const record = {name, email, password, favourites: []}; users.push(record); saveUsers(users); setUser({name, email}); }
    else { const record = users.find(item => item.email === email && item.password === password); if (!record) { error.textContent = 'Невірний e-mail або пароль.'; return; } setUser({name: record.name, email: record.email}); }
    closeModal(); updateHeader(); openProfile();
  };
}

function openProfile() {
  const user = currentUser(); if (!user) return openAuth(); closeModal();
  const modal = document.createElement('div'); modal.className = 'account-modal';
  modal.innerHTML = `<div class="account-modal__box profile-box"><button class="modal-close" aria-label="Закрити">×</button><span class="profile-avatar">${user.name.charAt(0).toUpperCase()}</span><h2>${user.name}</h2><p>${user.email}</p><p>В обраному: <b>${favourites().length}</b> товарів</p><button class="button profile-favourites">Переглянути обране</button><button class="auth-switch logout">Вийти з акаунта</button></div>`;
  document.body.append(modal); modal.querySelector('.modal-close').onclick = closeModal; modal.querySelector('.profile-favourites').onclick = openFavourites; modal.querySelector('.logout').onclick = () => { setUser(null); closeModal(); updateHeader(); };
}

function openFavourites() {
  const user = currentUser(); if (!user) return openAuth(); closeModal(); const ids = favourites(); const all = window.SPORT_PRODUCTS || [];
  const items = all.filter(item => ids.includes(item.id)); const modal = document.createElement('div'); modal.className = 'account-modal';
  modal.innerHTML = `<div class="account-modal__box favourites-box"><button class="modal-close" aria-label="Закрити">×</button><h2>Обране</h2>${items.length ? `<div class="favourites-list">${items.map(item => `<a href="product.html?id=${item.id}"><img src="${item.image}" alt=""><span><b>${item.brand}</b>${item.name}</span><strong>${new Intl.NumberFormat('uk-UA').format(item.price)} ₴</strong></a>`).join('')}</div>` : '<p>Ви ще не додали жодного товару в обране.</p>'}</div>`;
  document.body.append(modal); modal.querySelector('.modal-close').onclick = closeModal;
}

document.addEventListener('click', event => {
  const favourite = event.target.closest('[data-favorite]');
  if (favourite) { const user = currentUser(); if (!user) return openAuth(); const id = Number(favourite.dataset.favorite); const users = readUsers(); const record = users.find(item => item.email === user.email); record.favourites = record.favourites || []; record.favourites = record.favourites.includes(id) ? record.favourites.filter(item => item !== id) : [...record.favourites, id]; saveUsers(users); updateHeader(); return; }
  const icon = event.target.closest('.header-icons a'); if (!icon || icon.classList.contains('cart-link')) return; event.preventDefault(); const icons = [...icon.parentElement.querySelectorAll('a:not(.cart-link)')]; if (icon === icons[0]) openProfile(); else openFavourites();
});
setTimeout(updateHeader, 0);
