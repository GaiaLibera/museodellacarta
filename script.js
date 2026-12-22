const menuToggle = document.querySelector('.menu-toggle');
const drawerClose = document.querySelector('.drawer-arrow-close');
const drawerNav = document.getElementById('main-nav');
const drawerLinks = drawerNav ? drawerNav.querySelectorAll('a') : [];

function openDrawer() {
  if (!drawerNav || !menuToggle) return;
  drawerNav.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  if (!drawerNav || !menuToggle) return;
  drawerNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

if (menuToggle && drawerNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = drawerNav.classList.contains('open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  // Chiude l'offcanvas cliccando sulla metà sinistra (area trasparente fuori dal pannello)
  drawerNav.addEventListener('click', (event) => {
    if (event.target === drawerNav) {
      closeDrawer();
    }
  });
}

if (drawerClose) {
  drawerClose.addEventListener('click', closeDrawer);
}

drawerLinks.forEach((link) => {
  link.addEventListener('click', closeDrawer);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawerNav && drawerNav.classList.contains('open')) {
    closeDrawer();
  }
});

(() => {
  const mq = window.matchMedia('(max-width: 860px)');
  const targets = document.querySelectorAll('.event-row:not(.archive-row)');
  const delays = ['0s', '-9s', '-17s', '-5s', '-13s', '-21s'];

  function setupMarquees() {
    targets.forEach((row, index) => {
      if (row.dataset.marqueeReady === 'true') return;

      const track = document.createElement('div');
      track.className = 'marquee-track';
      track.dataset.marqueeIndex = String(index);
      track.style.setProperty('--marquee-delay', delays[index % delays.length]);

      const groupA = document.createElement('div');
      groupA.className = 'marquee-group';

      const arrow = row.querySelector('.row-arrow, svg');
      const nodesToMove = Array.from(row.childNodes).filter((node) => node !== arrow);

      nodesToMove.forEach((node) => groupA.appendChild(node));

      const groupB = groupA.cloneNode(true);
      groupB.setAttribute('aria-hidden', 'true');

      track.append(groupA, groupB);
      row.prepend(track);
      row.dataset.marqueeReady = 'true';
    });
  }

  function syncState() {
    if (mq.matches) {
      setupMarquees();
    }
    document.querySelectorAll('.marquee-track').forEach((track) => {
      track.style.animationPlayState = mq.matches ? 'running' : 'paused';
    });
  }

  syncState();
  mq.addEventListener('change', syncState);
})();






(() => {
  const header = document.querySelector(".site-header");
  const hero = document.querySelector(".hero");
  if (!header) return;

  const updateHeader = () => {
    if (!hero) {
      header.classList.add("is-solid");
      return;
    }

    const heroBottom = hero.getBoundingClientRect().bottom;
    header.classList.toggle("is-scrolled", heroBottom <= header.offsetHeight);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader, { passive: true });
})();