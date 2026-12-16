const form = document.querySelector('#trip-search-form');
const message = document.querySelector('#search-message');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const scrollTopButton = document.querySelector('.scroll-top-button');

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

