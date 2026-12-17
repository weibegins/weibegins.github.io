const root = document.documentElement;
const header = document.querySelector('header');
const menu = document.getElementById('menu');
const theme = document.getElementById('theme');
const links = [...document.querySelectorAll('nav a')];
const pages = links.map(link => document.querySelector(link.hash));

function showTheme() {
  const night = root.dataset.theme === 'night';
  theme.querySelector('use').setAttribute('href', night ? '#sun' : '#moon');
  theme.setAttribute('aria-label', night ? '切换至日间模式' : '切换至夜间模式');
}
showTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
  showTheme();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

function openMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}
menu.addEventListener('click', () => openMenu(!header.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) openMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    openMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) openMenu(false);
});

function updateNav() {
  header.classList.toggle('fixed', scrollY > 20);
  const atEnd = scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 3;
  const selected = links.findIndex(link => link.hash === location.hash);
  const index = atEnd
    ? (selected >= 2 ? selected : pages.length - 1)
    : pages.reduce((current, page, i) =>
      page.getBoundingClientRect().top < header.offsetHeight + 55 ? i : current, 0);
  links.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
updateNav();
addEventListener('scroll', updateNav, {passive: true});
addEventListener('resize', updateNav);
addEventListener('hashchange', updateNav);

const notice = document.getElementById('notice');
let resetNotice;
document.querySelectorAll('.contacts button').forEach(button => {
  button.addEventListener('click', async () => {
    const link = button.previousElementSibling;
    try {
      await navigator.clipboard.writeText(link.textContent);
      notice.textContent = button.getAttribute('aria-label').slice(2) + '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notice.textContent = '已选中，请手动复制';
    }
    clearTimeout(resetNotice);
    resetNotice = setTimeout(() => { notice.textContent = ''; }, 2200);
  });
});
