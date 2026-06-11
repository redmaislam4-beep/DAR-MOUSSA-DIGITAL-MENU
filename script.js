/* ============================================================
   DAR MOUSSA — script.js
   Accordion interactivity + header scroll + mobile nav
   ============================================================ */

(function () {
  'use strict';

  /* ── Accordion ─────────────────────────────────────────── */
  const accordion = document.getElementById('menu-accordion');

  if (accordion) {
    const items = accordion.querySelectorAll('.accordion-item');

    items.forEach(function (item) {
      const header = item.querySelector('.accordion-header');
      const body   = item.querySelector('.accordion-body');
      if (!header || !body) return;

      /* Wrap inner content for smooth grid-row animation */
      const inner = document.createElement('div');
      inner.style.overflow = 'hidden';
      while (body.firstChild) inner.appendChild(body.firstChild);
      body.appendChild(inner);

      header.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');

        /* Close all others first */
        items.forEach(function (other) {
          if (other !== item && other.classList.contains('open')) closeItem(other);
        });

        isOpen ? closeItem(item) : openItem(item);
      });
    });

    function openItem(item) {
      item.classList.add('open');
      item.querySelector('.accordion-header').setAttribute('aria-expanded', 'true');
    }
    function closeItem(item) {
      item.classList.remove('open');
      item.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
    }
  }

  /* ── Smooth scroll ──────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      closeMobileNav();
      const headerH = document.querySelector('.site-header')
        ? document.querySelector('.site-header').offsetHeight : 72;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - headerH - 8, behavior: 'smooth' });
    });
  });

  /* ── Header scroll effect ───────────────────────────────── */
  const header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile hamburger ───────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    if (!hamburger || !mobileNav) return;
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) { closeMobileNav(); }
      else { hamburger.classList.add('open'); mobileNav.classList.add('open'); hamburger.setAttribute('aria-expanded', 'true'); }
    });
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) closeMobileNav();
    });
  }

  /* ── Fade-in on scroll (IntersectionObserver) ───────────── */
  if ('IntersectionObserver' in window) {
    const style = document.createElement('style');
    style.textContent = `
      .accordion-item { opacity:0; transform:translateY(16px); transition:opacity .5s ease,transform .5s ease,border-color .28s ease,box-shadow .28s ease; }
      .accordion-item.visible { opacity:1; transform:translateY(0); }
      .hours-card { opacity:0; transform:translateY(12px); transition:opacity .5s ease,transform .5s ease,border-color .28s ease,box-shadow .28s ease; }
      .hours-card.visible { opacity:1; transform:translateY(0); }
    `;
    document.head.appendChild(style);

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.accordion-item, .hours-card').forEach(function (el, i) {
      el.style.transitionDelay = (i * 60) + 'ms';
      observer.observe(el);
    });
  }

})();
