const form = document.querySelector('#trip-search-form');
const message = document.querySelector('#search-message');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const scrollTopButton = document.querySelector('.scroll-top-button');
const reservationButton = document.querySelector('#reservation-button');
const signupButton = document.querySelector('#signup-button');
const loginButton = document.querySelector('#login-button');
const logoutButton = document.querySelector('#logout-button');
const adminButton = document.querySelector('#admin-button');
const adminLogoutButton = document.querySelector('#admin-logout-button');

function updateHeader(user) {
  const loggedIn = Boolean(user);
  if (signupButton) signupButton.hidden = loggedIn;
  if (loginButton) loginButton.hidden = loggedIn;
  if (logoutButton) logoutButton.hidden = !loggedIn;
  if (adminButton) adminButton.hidden = loggedIn;
}

import('./auth.js').then(({ watchAuth, logoutUser }) => {
  watchAuth((user) => updateHeader(user));
  logoutButton?.addEventListener('click', async (event) => {
    event.preventDefault();
    await logoutUser();
  });
});

reservationButton?.addEventListener('click', async (event) => {
  event.preventDefault();
  const { auth } = await import('../firebase/firebase-init.js');
  if (!auth?.currentUser) {
    alert('로그인후 예약하시오');
    window.location.href = 'html/login.html';
    return;
  }
  window.location.href = 'html/reservation.html';
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const destination = document.querySelector('#destination')?.value;
  const date = document.querySelector('#travel-date')?.value;
  const people = document.querySelector('#traveler-count')?.value;

  if (!destination) {
    message.textContent = '여행지를 먼저 선택해 주세요.';
    document.querySelector('#destination')?.focus();
    return;
  }

  const params = new URLSearchParams({ destination, date: date || '', people });
  message.textContent = `${destination} 여행상품을 찾아보고 있습니다.`;
  window.setTimeout(() => {
    window.location.href = `html/trips.html?${params.toString()}`;
  }, 500);
});

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => nav?.classList.remove('open'));
});

window.addEventListener('scroll', () => {
  scrollTopButton?.classList.toggle('visible', window.scrollY > 40);
});

scrollTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

