/* main.js — behaviour shared by all pages */
(function () {
  'use strict';

  // On refresh, go back to the landing page instead of restoring the scroll position
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var isReload = nav ? nav.type === 'reload' : performance.navigation && performance.navigation.type === 1;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (isReload) {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  // Lucide icons
  if (window.lucide) window.lucide.createIcons();

  // Mobile menu
  var btn = document.getElementById('mobile-menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    // Close the menu after tapping an entry
    menu.querySelectorAll('a, button').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('active'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
})();
