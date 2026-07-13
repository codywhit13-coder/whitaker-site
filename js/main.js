/* ============================================================
   Whitaker Auto Body & Towing â€” main.js
   ============================================================ */
(function () {
  'use strict';

  /* â”€â”€ Mobile nav toggle â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  /* ── Active nav link ────────────────────────────────────────── */
  // Highlight the nav link for the current page. Works with clean URLs
  // (Cloudflare serves "/towing") and ".html" URLs alike.
  function pageKey(p) {
    var seg = (p || '').split('?')[0].split('#')[0].replace(/\/+$/, '').split('/').pop();
    seg = seg.replace(/\.html$/i, '');
    return seg === '' ? 'index' : seg.toLowerCase();
  }
  var currentKey = pageKey(window.location.pathname);
  document.querySelectorAll('.nav-link[href], .nav-dropdown-item[href]').forEach(function (link) {
    if (pageKey(link.getAttribute('href')) === currentKey) {
      link.classList.add('active');
      var dd = link.closest ? link.closest('.nav-dropdown') : null;
      if (dd) { var t = dd.querySelector('.nav-dropdown-toggle'); if (t) t.classList.add('active'); }
    }
  });
  var servicePages = ['mechanical', 'autobody', 'scrap', 'parts', 'towing'];
  if (servicePages.indexOf(currentKey) !== -1) {
    var dropdownBtn = document.querySelector('.nav-dropdown-toggle');
    if (dropdownBtn) dropdownBtn.classList.add('active');
  }

  var toggle = document.getElementById('nav-toggle');
  var menu   = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* â”€â”€ Dropdown toggle â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  var dropdownToggles = document.querySelectorAll('.nav-dropdown-toggle');
  dropdownToggles.forEach(function (btn) {
    var dropdown = btn.closest('.nav-dropdown');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = dropdown.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      dropdownToggles.forEach(function (other) {
        if (other !== btn) {
          var otherDrop = other.closest('.nav-dropdown');
          otherDrop.classList.remove('open');
          other.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-dropdown')) {
      document.querySelectorAll('.nav-dropdown').forEach(function (d) {
        d.classList.remove('open');
        var t = d.querySelector('.nav-dropdown-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* â”€â”€ Scroll shadow â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  var nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* â”€â”€ Active nav link â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

  /* â”€â”€ Lightbox â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  if (document.querySelector('.gallery')) {
    var lightbox  = document.getElementById('lightbox');
    var lbImg     = document.getElementById('lightbox-img');
    var lbClose   = document.getElementById('lightbox-close');
    var lbPrev    = document.getElementById('lightbox-prev');
    var lbNext    = document.getElementById('lightbox-next');
    var items     = Array.from(document.querySelectorAll('.gallery-item img'));
    var current   = 0;

    function openLightbox(index) {
      current = index;
      lbImg.src = items[current].src;
      lbImg.alt = items[current].alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    function showPrev() {
      current = (current - 1 + items.length) % items.length;
      lbImg.src = items[current].src;
      lbImg.alt = items[current].alt;
    }
    function showNext() {
      current = (current + 1) % items.length;
      lbImg.src = items[current].src;
      lbImg.alt = items[current].alt;
    }

    document.querySelectorAll('.gallery-item').forEach(function (item, i) {
      item.addEventListener('click', function () { openLightbox(i); });
    });
    if (lbClose)   lbClose.addEventListener('click', closeLightbox);
    if (lbPrev)    lbPrev.addEventListener('click', showPrev);
    if (lbNext)    lbNext.addEventListener('click', showNext);
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')      closeLightbox();
      if (e.key === 'ArrowLeft')   showPrev();
      if (e.key === 'ArrowRight')  showNext();
    });
  }

  /* â”€â”€ Form validation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

}());