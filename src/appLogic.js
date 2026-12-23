(function () {
  'use strict';

  const root = typeof window !== 'undefined' ? window : null;
  if (!root) return;

  const config = root.TRAVEL_JOGJA_CONFIG || {};
  const wa = root.TravelJogjaWhatsApp;
  if (!wa) return;

  const PLACEHOLDER_HINT =
    'Nomor WhatsApp belum diisi. Lengkapi whatsappNumber di src/config.js agar tombol mengarah ke chat bisnis.';

  let toastTimer;
  let toastHideTimer;

  function showToast(message) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toast-message');
    if (!toast || !text) return;

    text.textContent = message;
    root.clearTimeout(toastTimer);
    root.clearTimeout(toastHideTimer);
    toast.classList.remove('hidden');
    root.requestAnimationFrame(() => toast.classList.add('is-visible'));

    toastTimer = root.setTimeout(() => {
      toast.classList.remove('is-visible');
      toastHideTimer = root.setTimeout(() => toast.classList.add('hidden'), 260);
    }, 4500);
  }

  function applyLink(link, message) {
    if (!link) return;
    link.href = wa.buildUrl(message);
    link.dataset.waMessage = message;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  function initBrand() {
    if (!config.brandName) return;
    document.querySelectorAll('[data-brand-name]').forEach((node) => {
      node.textContent = config.brandName;
    });
  }

  function initWhatsApp() {
    const isReady = wa.isConfigured();

    document.querySelectorAll('[data-wa-display]').forEach((node) => {
      node.textContent = wa.getDisplayNumber();
    });

    document.querySelectorAll('a[data-wa-message]').forEach((link) => {
      applyLink(link, link.dataset.waMessage);
    });

    document.addEventListener('click', (event) => {
      const target = event.target;
      const link = target instanceof Element ? target.closest('a[data-wa-message]') : null;
      if (!link || isReady) return;

      event.preventDefault();
      showToast(PLACEHOLDER_HINT);
    });
  }

  function initPlanner() {
    const form = document.getElementById('trip-planner');
    const cta = document.getElementById('planner-cta');
    const packageSelect = document.getElementById('planner-package');
    const date = document.getElementById('planner-date');
    const people = document.getElementById('planner-people');
    if (!form || !cta || !packageSelect || !date || !people) return;

    const today = new Date();
    const pad = (value) => String(value).padStart(2, '0');
    date.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

    function update() {
      const message = wa.buildPlannerMessage({
        package: packageSelect.value,
        date: date.value,
        people: people.value,
      });
      applyLink(cta, message);
    }

    function normalizePeople() {
      const parsed = Number.parseInt(people.value, 10);
      if (!Number.isFinite(parsed) || parsed < 1) people.value = '1';
    }

    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || target.type === 'date') return;

      event.preventDefault();
      normalizePeople();
      update();
      cta.click();
    });
    people.addEventListener('blur', () => {
      normalizePeople();
      update();
    });
    cta.addEventListener('click', update);

    update();
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-icon-open');
    const closeIcon = document.getElementById('menu-icon-close');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      if (openIcon) openIcon.classList.toggle('hidden', open);
      if (closeIcon) closeIcon.classList.toggle('hidden', !open);
    }

    function isOpen() {
      return !menu.classList.contains('hidden');
    }

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!isOpen()) return;
      const target = event.target;
      if (target instanceof Node && !menu.contains(target) && !toggle.contains(target)) {
        setOpen(false);
      }
    });

    root.addEventListener('resize', () => {
      if (root.innerWidth >= 1024) setOpen(false);
    });
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('[data-nav-target]'));
    if (!links.length || !('IntersectionObserver' in root)) return;

    const sections = links
      .map((link) => document.getElementById(link.dataset.navTarget))
      .filter(Boolean);
    const hero = document.getElementById('beranda');

    function setActive(id) {
      links.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navTarget === id);
      });
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));

    if (hero) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) setActive(null);
        },
        { threshold: 0.35 }
      );
      heroObserver.observe(hero);
    }
  }

  function initReveal() {
    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    const reduceMotion =
      typeof root.matchMedia === 'function' &&
      root.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in root)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach((item) => observer.observe(item));
  }

  function initBackToTop() {
    const button = document.getElementById('back-to-top');
    const trigger = document.getElementById('paket-wisata');
    if (!button || !trigger) return;

    let ticking = false;

    function update() {
      ticking = false;
      // Muncul setelah section Paket Wisata mencapai area atas viewport.
      const reachedPackages = trigger.getBoundingClientRect().top <= root.innerHeight * 0.4;
      button.classList.toggle('is-visible', reachedPackages);
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      root.requestAnimationFrame(update);
    }

    root.addEventListener('scroll', requestUpdate, { passive: true });
    root.addEventListener('resize', requestUpdate);
    update();

    button.addEventListener('click', () => {
      const reduceMotion =
        typeof root.matchMedia === 'function' &&
        root.matchMedia('(prefers-reduced-motion: reduce)').matches;

      root.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

      const brandLink = document.querySelector('header a[href="#beranda"]');
      if (brandLink) brandLink.focus({ preventScroll: true });
    });
  }

  function initYear() {
    const year = document.getElementById('current-year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function init() {
    initBrand();
    initWhatsApp();
    initPlanner();
    initMobileMenu();
    initScrollSpy();
    initReveal();
    initBackToTop();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
