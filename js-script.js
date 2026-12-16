const menu = document.querySelector('#toggle');
const nav = document.querySelector('#nav');
const narrow = window.matchMedia('(max-width: 860px)');
function showMenu(visible) {
  menu.setAttribute('aria-expanded', String(visible));
  nav.hidden = narrow.matches && !visible;
}
function setLayout() {
  menu.hidden = !narrow.matches;
  showMenu(false);
}
setLayout();
narrow.addEventListener('change', setLayout);
menu.addEventListener('click', () => showMenu(nav.hidden));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && narrow.matches && !nav.hidden) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.masthead')) showMenu(false);
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('.masthead')) showMenu(false);
});
