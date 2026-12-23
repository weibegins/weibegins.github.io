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
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#bars');
  header.classList.toggle('open', open);
}
menu.addEventListener('click', event => {
  const open = !header.classList.contains('open');
  openMenu(open);
  if (open && event.detail === 0) links[0].focus();
});
document.addEventListener('click', event => {
  if (header.classList.contains('open') && !menu.contains(event.target)) openMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    openMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (header.classList.contains('open') && !header.contains(event.target)) openMenu(false);
});
matchMedia('(max-width: 850px)').addEventListener('change', () => openMenu(false));

const filters = document.querySelector('.filters');
const projects = document.querySelectorAll('.project');
filters.hidden = false;
function filterProjects(type) {
  filters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === type));
  });
  projects.forEach(project => {
    project.hidden = type !== 'all' && project.dataset.kind !== type;
  });
  updateNav();
}
filters.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (selected) filterProjects(selected.dataset.filter);
});
// Reveal a filtered-out project before the browser follows its fragment link.
document.querySelectorAll('.highlights a').forEach(link => {
  link.addEventListener('click', () => {
    if (document.querySelector(link.hash).hidden) filterProjects('all');
  });
});

const demo = document.getElementById('ledger-demo');
const demoLink = document.querySelector('[aria-controls="ledger-demo"]');
const video = demo.querySelector('video');
demoLink.addEventListener('click', event => {
  if (!demo.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (!video.src) video.src = demoLink.href;
  demo.showModal();
  video.play().catch(() => { /* Playback can still be started with the video controls. */ });
});
demo.addEventListener('close', () => video.pause());
demo.addEventListener('click', event => {
  if (event.target === demo) demo.close();
});

function updateNav() {
  const atEnd = scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 3;
  const selected = links.findIndex((link, i) =>
    link.hash === location.hash && pages[i].getBoundingClientRect().top >= header.offsetHeight - 1);
  const index = atEnd
    ? (selected >= 0 ? selected : pages.length - 1)
    : pages.reduce((current, page, i) =>
      page.getBoundingClientRect().top < header.offsetHeight + 55 ? i : current, 0);
  links.forEach((link, i) => {
    if (index === i && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    if (index !== i) link.removeAttribute('aria-current');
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
