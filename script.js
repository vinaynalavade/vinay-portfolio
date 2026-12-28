/**
 * Vinay Nalavade — Editorial Multi-Page Portfolio Script (Phase 3)
 * Handles: Theme Toggle, Sticky Header State, Accessible Full-Screen Menu Overlay,
 *          Subtle Scroll Reveal, Case Study Scroll Spy, Copy Email Feedback
 */

(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js-ready');

  /* ========================================================================
     1. THEME TOGGLE
     ======================================================================== */
  const themeBtn = document.getElementById('theme-toggle');

  const sunIcon =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="4.5"></circle><line x1="12" y1="2" x2="12" y2="4.5"></line><line x1="12" y1="19.5" x2="12" y2="22"></line><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"></line><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"></line><line x1="2" y1="12" x2="4.5" y2="12"></line><line x1="19.5" y1="12" x2="22" y2="12"></line><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"></line><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"></line></svg>';

  const moonIcon =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M21 12.8A8.8 8.8 0 1 1 11.2 3a6.9 6.9 0 0 0 9.8 9.8z"></path></svg>';

  function renderThemeBtn(theme) {
    if (!themeBtn) return;
    const isDark = theme === 'dark';
    themeBtn.innerHTML = '<span class="icon">' + (isDark ? sunIcon : moonIcon) + '</span>';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try {
        localStorage.setItem('portfolio_theme', theme);
      } catch (e) {}
    }
    renderThemeBtn(theme);
  }

  renderThemeBtn(root.getAttribute('data-theme') || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  /* ========================================================================
     2. STICKY HEADER SCROLL STATE
     ======================================================================== */
  const header = document.querySelector('.site-header');

  function syncHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 16);
  }

  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  /* ========================================================================
     3. ACCESSIBLE FULL-SCREEN NAVIGATION OVERLAY (ALL VIEWPORTS)
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navOverlay = document.getElementById('nav-overlay');

  function getOverlayFocusables() {
    if (!navOverlay) return [];
    return Array.from(
      navOverlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function openOverlay() {
    if (!menuToggle || !navOverlay) return;
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    navOverlay.classList.add('is-open');
    navOverlay.setAttribute('aria-hidden', 'false');
    if (header) header.classList.add('menu-open');
    document.body.style.overflow = 'hidden';

    const first = getOverlayFocusables()[0];
    if (first) {
      window.setTimeout(function () {
        first.focus();
      }, 80);
    }
  }

  function closeOverlay(returnFocus) {
    if (!menuToggle || !navOverlay) return;
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    navOverlay.classList.remove('is-open');
    navOverlay.setAttribute('aria-hidden', 'true');
    if (header) header.classList.remove('menu-open');
    document.body.style.overflow = '';
    if (returnFocus) menuToggle.focus();
  }

  if (menuToggle && navOverlay) {
    menuToggle.addEventListener('click', function () {
      if (menuToggle.getAttribute('aria-expanded') === 'true') {
        closeOverlay(true);
      } else {
        openOverlay();
      }
    });

    navOverlay.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeOverlay(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!navOverlay.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeOverlay(true);
        return;
      }

      if (e.key === 'Tab') {
        const headerBtns = [document.querySelector('.wordmark'), themeBtn, menuToggle].filter(Boolean);
        const list = headerBtns.concat(getOverlayFocusables());
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];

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

  /* ========================================================================
     4. SUBTLE SCROLL REVEAL (Safety Fallback Included)
     ======================================================================== */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealAll() {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  if (revealEls.length > 0) {
    if (reduced || !('IntersectionObserver' in window)) {
      revealAll();
    } else {
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -4% 0px', threshold: 0.02 }
      );

      revealEls.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
          el.classList.add('is-visible');
        } else {
          observer.observe(el);
        }
      });

      window.setTimeout(revealAll, 1400);
    }
  }

  /* ========================================================================
     5. CASE STUDY INDEX SCROLL SPY (work.html)
     ======================================================================== */
  const spyLinks = document.querySelectorAll('.case-nav-link');
  const spyTargets = document.querySelectorAll('.case-study[id]');

  if (spyLinks.length > 0 && spyTargets.length > 0 && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          spyLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
          });
        });
      },
      { rootMargin: '-18% 0px -62% 0px' }
    );

    spyTargets.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ========================================================================
     6. COPY EMAIL BUTTON (Independent Feedback)
     ======================================================================== */
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    const email = btn.getAttribute('data-copy-email');
    const label = btn.querySelector('[data-copy-label]');
    const original = label ? label.textContent : 'Copy';

    btn.addEventListener('click', function () {
      function showCopied() {
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        btn.setAttribute('aria-label', 'Email address copied to clipboard');
        window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = original;
          btn.setAttribute('aria-label', 'Copy email address');
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(function () {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showCopied();
        } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
