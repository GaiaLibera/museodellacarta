const menuToggle = document.querySelector('.menu-toggle');
const drawerClose = document.querySelector('.drawer-arrow-close');
const drawerNav = document.getElementById('main-nav');
const drawerLinks = drawerNav.querySelectorAll('a');

function openDrawer() {
  drawerNav.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  drawerNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
  const isOpen = drawerNav.classList.contains('open');
  if (isOpen) {
    closeDrawer();
  } else {
    openDrawer();
  }
});

drawerClose.addEventListener('click', closeDrawer);

drawerLinks.forEach((link) => {
  link.addEventListener('click', closeDrawer);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawerNav.classList.contains('open')) {
    closeDrawer();
  }
});