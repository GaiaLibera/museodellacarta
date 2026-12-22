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

/* Marquee mobile della Home (.event-row) */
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

/* Marquee sfalsato per le righe di Mostre (solo se eccedono lo schermo) */
(() => {
  const items = Array.from(document.querySelectorAll('.exhibition-item'));
  if (!items.length) return;

  const delays = ['0s', '-8s', '-16s', '-4s', '-12s', '-20s'];
  let resizeTimer = null;

  function syncItem(item, index) {
    const viewport = item.querySelector('.exhibition-viewport');
    const marquee = item.querySelector('.exhibition-marquee');
    const group = item.querySelector('.exhibition-group');
    if (!viewport || !marquee || !group) return;

    item.style.setProperty('--marquee-delay', delays[index % delays.length]);

    item.classList.remove('is-marquee');
    marquee.style.animation = 'none';
    marquee.querySelectorAll('.is-clone').forEach((el) => el.remove());
    void marquee.offsetWidth;

    const viewportWidth = viewport.getBoundingClientRect().width;
    const groupWidth = group.getBoundingClientRect().width;

    if (viewportWidth > 0 && groupWidth > viewportWidth + 2) {
      const clone = group.cloneNode(true);
      clone.classList.add('is-clone');
      clone.setAttribute('aria-hidden', 'true');
      marquee.appendChild(clone);

      item.classList.add('is-marquee');
      marquee.style.animation = '';
    }
  }

  function syncAll() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        items.forEach((item, index) => syncItem(item, index));
      });
    });
  }

  syncAll();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAll);
  }
  window.addEventListener('load', syncAll, { passive: true });
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(syncAll, 120);
  }, { passive: true });

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(syncAll);
    items.forEach((item) => {
      const viewport = item.querySelector('.exhibition-viewport');
      if (viewport) ro.observe(viewport);
    });
  }
})();

/* Carica altre mostre passate (mostre.html) */
(() => {
  const loadMoreBtn = document.getElementById('load-more-exhibitions');
  const pastList = document.getElementById('past-exhibitions-list');
  if (!loadMoreBtn || !pastList) return;

  const extraPastExhibitions = [
    { title: 'MANUS CHORO', date: '00 MES 0000', href: 'mostra-dettaglio.html?slug=manus-choro-2018' },
    { title: 'MANUS CHORO', date: '00 MES 0000', href: 'mostra-dettaglio.html?slug=manus-choro-2017' },
    { title: 'MANUS CHORO', date: '00 MES 0000', href: 'mostra-dettaglio.html?slug=manus-choro-2016' }
  ];

  let loaded = false;

  loadMoreBtn.addEventListener('click', () => {
    if (loaded) return;

    const fragment = document.createDocumentFragment();
    extraPastExhibitions.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'past-row';

      const a = document.createElement('a');
      a.href = item.href;

      const strong = document.createElement('strong');
      strong.textContent = item.title;

      const span = document.createElement('span');
      span.textContent = `/ ${item.date}`;

      a.append(strong, span);
      li.appendChild(a);
      fragment.appendChild(li);
    });

    pastList.appendChild(fragment);
    loaded = true;
    loadMoreBtn.textContent = 'TUTTE LE MOSTRE CARICATE';
    loadMoreBtn.disabled = true;
  });
})();

/* Header: trasparente sull'hero, bianco con bordo nero dopo lo scroll o su pagine interne */
(() => {
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  if (!header) return;

  const updateHeader = () => {
    if (!hero) {
      header.classList.add('is-solid');
      return;
    }

    const heroBottom = hero.getBoundingClientRect().bottom;
    header.classList.toggle('is-scrolled', heroBottom <= header.offsetHeight);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader, { passive: true });
})();