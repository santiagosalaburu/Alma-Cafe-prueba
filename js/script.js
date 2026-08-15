(() => {
  const business = window.BUSINESS || {};

  // ---------------------------------------------------------------
  // CTAs centralizados: todo botón/link marcado con data-cta toma su
  // URL desde config.js. Cambiar el número de WhatsApp o el usuario
  // de Instagram en config.js actualiza todos los botones a la vez.
  // ---------------------------------------------------------------
  const ctaMap = {
    whatsapp: business.whatsappUrl,
    instagram: business.instagramUrl,
    maps: business.mapsUrl,
  };
  document.querySelectorAll('[data-cta]').forEach((el) => {
    const url = ctaMap[el.dataset.cta];
    if (url) el.href = url;
  });

  // Textos de contacto/ubicación repetidos (ubicación + footer)
  const fieldMap = {
    address: business.address,
    phone: business.phoneDisplay,
    'instagram-handle': business.instagramHandle,
  };
  document.querySelectorAll('[data-field]').forEach((el) => {
    const value = fieldMap[el.dataset.field];
    if (value) el.textContent = value;
  });
  document.querySelectorAll('[data-field="hours"]').forEach((el) => {
    if (business.hoursHtml) el.innerHTML = business.hoursHtml;
  });

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  // Header sólido al hacer scroll
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menú mobile
  const closeMenu = () => {
    mobileNav.classList.remove('is-open');
    header.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
  };
  const openMenu = () => {
    mobileNav.classList.add('is-open');
    header.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  // Cualquier link del menú mobile (secciones o CTA) cierra el panel al tocarlo
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // Animaciones de aparición al hacer scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Año dinámico en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Link activo en la navegación según la sección visible
  const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"], .nav-mobile a[href^="#"]');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    };
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // ---------------------------------------------------------------
  // Filtro de menú por categoría
  // ---------------------------------------------------------------
  const menuFilters = document.querySelectorAll('.menu-filter');
  const menuCategories = document.querySelectorAll('.menu-category');

  menuFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-active')) return;

      menuFilters.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
        b.tabIndex = -1;
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      btn.tabIndex = 0;

      const filter = btn.dataset.filter;
      menuCategories.forEach((cat) => {
        const show = filter === 'todos' || cat.dataset.category === filter;
        cat.classList.toggle('is-hidden', !show);
      });
    });

    // Navegación de tabs con flechas de teclado (patrón estándar ARIA tablist)
    btn.addEventListener('keydown', (e) => {
      const list = Array.from(menuFilters);
      const i = list.indexOf(btn);
      let next = null;
      if (e.key === 'ArrowRight') next = list[(i + 1) % list.length];
      if (e.key === 'ArrowLeft') next = list[(i - 1 + list.length) % list.length];
      if (next) {
        e.preventDefault();
        next.focus();
        next.click();
      }
    });
  });

  // ---------------------------------------------------------------
  // Atajos "Ver en el menú" desde las tarjetas de especialidades:
  // activan el filtro correspondiente y bajan directo a esa categoría
  // ---------------------------------------------------------------
  document.querySelectorAll('[data-goto-filter]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const filterBtn = document.querySelector(`.menu-filter[data-filter="${link.dataset.gotoFilter}"]`);
      if (filterBtn) filterBtn.click();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ---------------------------------------------------------------
  // Lightbox de galería
  // ---------------------------------------------------------------
  const triggers = Array.from(document.querySelectorAll('.gallery-trigger'));
  const lightbox = document.getElementById('lightbox');

  if (triggers.length && lightbox) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    let currentIndex = 0;
    let lastFocused = null;

    const show = (index) => {
      currentIndex = (index + triggers.length) % triggers.length;
      const trigger = triggers[currentIndex];
      lightboxImg.src = trigger.dataset.full;
      lightboxImg.alt = trigger.dataset.alt || '';
      lightboxCaption.textContent = trigger.dataset.caption || '';
    };

    const openLightbox = (index) => {
      lastFocused = document.activeElement;
      show(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => lightbox.classList.add('is-open'));
      closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      // Timeout fijo en vez de "transitionend": sigue funcionando aunque el
      // usuario cierre el modal antes de que termine de abrirse, o con
      // prefers-reduced-motion, donde una transición podría no dispararse.
      window.setTimeout(() => {
        lightbox.hidden = true;
        lightboxImg.src = '';
      }, 300);
      if (lastFocused) lastFocused.focus();
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => openLightbox(index));
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => show(currentIndex - 1));
    nextBtn.addEventListener('click', () => show(currentIndex + 1));

    // Cerrar tocando el fondo (no la imagen ni los controles)
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeLightbox(); return; }
      if (e.key === 'ArrowRight') { show(currentIndex + 1); return; }
      if (e.key === 'ArrowLeft') { show(currentIndex - 1); return; }

      // Foco atrapado dentro del modal mientras está abierto
      if (e.key === 'Tab') {
        const focusable = [prevBtn, nextBtn, closeBtn];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
})();
