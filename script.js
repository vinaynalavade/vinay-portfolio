/**
 * Vinay Nalavade — Editorial Multi-Page Portfolio Script (Phase 7)
 * Lightweight Vanilla JavaScript · Zero Dependencies · Reduced-Motion Safe
 *
 * Includes:
 * 1. Theme Toggle (with subtle icon-swap animation)
 * 2. Unified rAF-throttled Scroll Engine:
 *    - Sticky header scrolled state
 *    - Reading progress hairline bar
 *    - Floating back-to-top visibility
 *    - Scroll-linked hero depth (--hero-p on index.html, desktop only)
 *    - Scroll-linked career story spine (--timeline-p on experience.html)
 * 3. Mobile Horizontal Nav Auto-Center
 * 4. Safe Internal Back Navigation (same-origin history check)
 * 5. Efficient IntersectionObserver for [data-reveal], [data-reveal-group],
 *    [data-curtain], [data-rule] + case-study tabular count-up
 * 6. Experience Timeline Active Milestone Spy
 * 7. Case-Study Scroll Spy + Sliding Index Indicator (work.html)
 * 8. Independent Copy Email Feedback
 * 9. Keyboard Shortcuts Easter Egg (? / T / G+key chords)
 * 10. Clean pagehide teardown & pageshow bfcache restoration
 */

(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js-ready');

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function scrollBehavior() {
    return prefersReducedMotion() ? 'auto' : 'smooth';
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }

  const activeObservers = [];

  /* ========================================================================
     1. THEME TOGGLE & POLITE LIVE ANNOUNCER
     ======================================================================== */
  const themeBtn = document.getElementById('theme-toggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const liveRegion = document.createElement('div');
  liveRegion.className = 'sr-only';
  liveRegion.setAttribute('aria-live', 'polite');
  liveRegion.setAttribute('aria-atomic', 'true');
  document.body.appendChild(liveRegion);

  function announce(msg) {
    liveRegion.textContent = '';
    window.setTimeout(function () {
      liveRegion.textContent = msg;
    }, 30);
  }

  function syncThemeColor(theme) {
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#11110f' : '#f7f6f2');
    }
  }

  const sunIcon =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="4.5"></circle><line x1="12" y1="2" x2="12" y2="4.5"></line><line x1="12" y1="19.5" x2="12" y2="22"></line><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"></line><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"></line><line x1="2" y1="12" x2="4.5" y2="12"></line><line x1="19.5" y1="12" x2="22" y2="12"></line><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"></line><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"></line></svg>';

  const moonIcon =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M21 12.8A8.8 8.8 0 1 1 11.2 3a6.9 6.9 0 0 0 9.8 9.8z"></path></svg>';

  function renderThemeBtn(theme, animate) {
    if (!themeBtn) return;
    const isDark = theme === 'dark';
    const cls = animate && !prefersReducedMotion() ? 'icon icon-swap' : 'icon';
    themeBtn.innerHTML = '<span class="' + cls + '">' + (isDark ? sunIcon : moonIcon) + '</span>';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('title', isDark ? 'Switch to light theme (T)' : 'Switch to dark theme (T)');
  }

  function applyTheme(theme, persist, animate) {
    root.setAttribute('data-theme', theme);
    syncThemeColor(theme);
    if (persist) {
      try {
        localStorage.setItem('portfolio_theme', theme);
      } catch (e) {}
      announce('Switched to ' + theme + ' theme');
    }
    renderThemeBtn(theme, animate);
  }

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next, true, true);
  }

  const startTheme = root.getAttribute('data-theme') || 'light';
  syncThemeColor(startTheme);
  renderThemeBtn(startTheme, false);
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  /* ========================================================================
     2. UNIFIED RAF-THROTTLED SCROLL ENGINE
     ======================================================================== */
  const header = document.querySelector('.site-header');
  const heroSection = document.querySelector('.hero');
  const timelineEl = document.querySelector('.timeline');

  let progressBar = null;
  if (!prefersReducedMotion()) {
    progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressBar);
  }

  const backTopBtn = document.createElement('button');
  backTopBtn.type = 'button';
  backTopBtn.className = 'back-to-top';
  backTopBtn.setAttribute('aria-label', 'Back to top');
  backTopBtn.setAttribute('title', 'Back to top');
  backTopBtn.innerHTML = '<span aria-hidden="true">&#8593;</span>';
  backTopBtn.addEventListener('click', scrollToTop);
  document.body.appendChild(backTopBtn);

  document.querySelectorAll('[data-scroll-top]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      scrollToTop();
    });
  });

  let scrollTicking = false;

  function updateScrollUI() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || 1;
    const docHeight = document.documentElement.scrollHeight - vh;

    if (header) {
      header.classList.toggle('scrolled', y > 16);
    }

    if (progressBar) {
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    const showBackTop = docHeight > 240 && y > Math.min(420, vh * 0.45);
    backTopBtn.classList.toggle('is-visible', showBackTop);

    // Scroll-linked hero depth (desktop pointer widths only, disabled for reduced motion)
    if (heroSection && !prefersReducedMotion() && window.innerWidth > 820) {
      const p = Math.min(1, Math.max(0, y / Math.max(heroSection.offsetHeight, vh * 0.75)));
      heroSection.style.setProperty('--hero-p', p.toFixed(4));
    } else if (heroSection) {
      heroSection.style.setProperty('--hero-p', '0');
    }

    // Continuous scroll-linked career story spine on experience.html
    if (timelineEl) {
      if (prefersReducedMotion()) {
        timelineEl.style.setProperty('--timeline-p', '1');
      } else {
        const rect = timelineEl.getBoundingClientRect();
        const anchor = vh * 0.65;
        const progress = (anchor - rect.top) / Math.max(rect.height, 1);
        const clamped = Math.min(1, Math.max(0, progress));
        timelineEl.style.setProperty('--timeline-p', clamped.toFixed(4));
      }
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  updateScrollUI();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ========================================================================
     3. MOBILE NAV SCROLL EDGE FADE & ACTIVE LINK AUTO-CENTER
     ======================================================================== */
  const navPrimary = document.querySelector('.nav-primary');
  const activeNavLink = navPrimary && navPrimary.querySelector('.nav-link[aria-current="page"]');

  function syncNavFade() {
    if (!navPrimary) return;
    const atEnd =
      navPrimary.scrollWidth <= navPrimary.clientWidth + 2 ||
      navPrimary.scrollLeft + navPrimary.clientWidth >= navPrimary.scrollWidth - 4;
    navPrimary.classList.toggle('is-scroll-end', atEnd);
  }

  if (navPrimary) {
    if (activeNavLink && navPrimary.scrollWidth > navPrimary.clientWidth) {
      const targetLeft =
        activeNavLink.offsetLeft - (navPrimary.clientWidth - activeNavLink.offsetWidth) / 2;
      navPrimary.scrollLeft = Math.max(0, targetLeft);
    }
    syncNavFade();
    navPrimary.addEventListener('scroll', syncNavFade, { passive: true });
    window.addEventListener('resize', syncNavFade, { passive: true });
  }

  /* ========================================================================
     4. SAFE INTERNAL BACK NAVIGATION (Same-Origin History Fallback)
     ======================================================================== */
  document.querySelectorAll('[data-back-link]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      if (window.history.length > 1 && document.referrer) {
        try {
          if (new URL(document.referrer).origin === window.location.origin) {
            e.preventDefault();
            window.history.back();
          }
        } catch (err) {}
      }
    });
  });

  /* ========================================================================
     5. RESTRAINED TABULAR COUNT-UP FOR SINGLE-VALUE CASE METRICS
     ======================================================================== */
  function animateCounter(el) {
    if (el.dataset.counted || prefersReducedMotion()) return;
    const raw = el.textContent.trim();
    const match = raw.match(/^(~?)(\d+)([+%]?)$/);
    if (!match) return;
    el.dataset.counted = 'true';
    const prefix = match[1];
    const target = parseInt(match[2], 10);
    const suffix = match[3];
    const duration = 680;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(eased * target);
      el.textContent = prefix + value + suffix;
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    }

    el.textContent = prefix + '0' + suffix;
    window.requestAnimationFrame(step);
  }

  /* ========================================================================
     6. UNIFIED INTERSECTION OBSERVER (Reveals, Curtains, Hairlines)
     ======================================================================== */
  const revealEls = Array.from(
    document.querySelectorAll('[data-reveal], [data-reveal-group], [data-curtain], [data-rule]')
  );

  function markVisible(el) {
    el.classList.add('is-visible');
    if (el.classList.contains('case-study')) {
      el.querySelectorAll('.outcome-val').forEach(animateCounter);
    }
  }

  function revealAll() {
    revealEls.forEach(markVisible);
  }

  if (revealEls.length > 0) {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealAll();
    } else {
      let remaining = revealEls.length;
      const revealObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            markVisible(entry.target);
            obs.unobserve(entry.target);
            remaining -= 1;
            if (remaining <= 0) obs.disconnect();
          });
        },
        { rootMargin: '0px 0px -5% 0px', threshold: 0.03 }
      );
      activeObservers.push(revealObserver);

      revealEls.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
          markVisible(el);
          remaining -= 1;
        } else {
          revealObserver.observe(el);
        }
      });

      if (remaining <= 0) {
        revealObserver.disconnect();
      } else {
        window.setTimeout(revealAll, 1400);
      }
    }
  }

  /* ========================================================================
     7. EXPERIENCE TIMELINE ACTIVE MILESTONE SPY
     ======================================================================== */
  const timelineEntries = document.querySelectorAll('.timeline-entry');

  if (timelineEntries.length > 0 && 'IntersectionObserver' in window) {
    const timelineSpy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('is-active-role', entry.isIntersecting);
        });
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: 0 }
    );
    activeObservers.push(timelineSpy);
    timelineEntries.forEach(function (entry) {
      timelineSpy.observe(entry);
    });
  }

  /* ========================================================================
     8. CASE-STUDY SCROLL SPY + SLIDING RAIL INDICATOR (work.html)
     ======================================================================== */
  const caseNavList = document.querySelector('.case-nav-list');
  const spyLinks = Array.from(document.querySelectorAll('.case-nav-link'));
  const spyTargets = Array.from(document.querySelectorAll('.case-study[id]'));

  let caseIndicator = null;
  if (caseNavList && spyLinks.length > 0) {
    caseIndicator = document.createElement('span');
    caseIndicator.className = 'case-nav-indicator';
    caseIndicator.setAttribute('aria-hidden', 'true');
    caseNavList.appendChild(caseIndicator);
  }

  function moveCaseIndicator(activeLink) {
    if (!caseIndicator || !activeLink || window.innerWidth <= 960) return;
    caseIndicator.style.transform = 'translateY(' + activeLink.offsetTop + 'px)';
    caseIndicator.style.height = activeLink.offsetHeight + 'px';
    caseIndicator.classList.add('is-ready');
  }

  if (spyLinks.length > 0 && spyTargets.length > 0) {
    spyTargets[0].classList.add('is-active-study');
    const initialActive = spyLinks.find(function (l) {
      return l.classList.contains('is-active');
    }) || spyLinks[0];
    moveCaseIndicator(initialActive);

    window.addEventListener('resize', function () {
      const curr = spyLinks.find(function (l) {
        return l.classList.contains('is-active');
      });
      if (curr) moveCaseIndicator(curr);
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const studySpy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            spyTargets.forEach(function (study) {
              study.classList.toggle('is-active-study', study.getAttribute('id') === id);
            });
            spyLinks.forEach(function (link) {
              const isMatch = link.getAttribute('href') === '#' + id;
              link.classList.toggle('is-active', isMatch);
              if (isMatch) moveCaseIndicator(link);
            });
          });
        },
        { rootMargin: '-18% 0px -60% 0px' }
      );
      activeObservers.push(studySpy);
      spyTargets.forEach(function (section) {
        studySpy.observe(section);
      });
    }
  }

  /* ========================================================================
     9. COPY EMAIL BUTTON
     ======================================================================== */
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    const email = btn.getAttribute('data-copy-email');
    const label = btn.querySelector('[data-copy-label]');
    const original = label ? label.textContent : 'Copy';
    let resetTimer = null;

    btn.addEventListener('click', function () {
      function showCopied() {
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied \u2713';
        btn.setAttribute('aria-label', 'Email address copied to clipboard');
        announce('Email address copied to clipboard');
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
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

  /* ========================================================================
     10. KEYBOARD SHORTCUTS EASTER EGG (? / T / G+key)
     ======================================================================== */
  const shortcutPopover = document.createElement('div');
  shortcutPopover.className = 'shortcut-popover';
  shortcutPopover.id = 'shortcut-popover';
  shortcutPopover.setAttribute('role', 'dialog');
  shortcutPopover.setAttribute('aria-label', 'Keyboard shortcuts');
  shortcutPopover.setAttribute('aria-hidden', 'true');
  shortcutPopover.innerHTML =
    '<div class="shortcut-head">' +
    '  <span>Keyboard shortcuts</span>' +
    '  <button type="button" class="shortcut-close" aria-label="Close shortcuts">Esc</button>' +
    '</div>' +
    '<div class="shortcut-list">' +
    '  <div class="shortcut-row"><span>Home</span><span class="shortcut-key">G H</span></div>' +
    '  <div class="shortcut-row"><span>Experience</span><span class="shortcut-key">G E</span></div>' +
    '  <div class="shortcut-row"><span>Featured Work</span><span class="shortcut-key">G W</span></div>' +
    '  <div class="shortcut-row"><span>Skills</span><span class="shortcut-key">G S</span></div>' +
    '  <div class="shortcut-row"><span>Education</span><span class="shortcut-key">G D</span></div>' +
    '  <div class="shortcut-row"><span>Projects</span><span class="shortcut-key">G P</span></div>' +
    '  <div class="shortcut-row"><span>Contact</span><span class="shortcut-key">G C</span></div>' +
    '  <div class="shortcut-row"><span>Toggle theme</span><span class="shortcut-key">T</span></div>' +
    '</div>';
  document.body.appendChild(shortcutPopover);

  const shortcutClose = shortcutPopover.querySelector('.shortcut-close');
  let lastFocusedBeforeShortcuts = null;

  function setShortcutsOpen(open) {
    const wasOpen = shortcutPopover.classList.contains('is-open');
    shortcutPopover.classList.toggle('is-open', open);
    shortcutPopover.setAttribute('aria-hidden', open ? 'false' : 'true');

    if (open && !wasOpen) {
      lastFocusedBeforeShortcuts = document.activeElement;
      if (shortcutClose) {
        window.setTimeout(function () {
          shortcutClose.focus();
        }, 40);
      }
    } else if (!open && wasOpen && lastFocusedBeforeShortcuts && typeof lastFocusedBeforeShortcuts.focus === 'function') {
      lastFocusedBeforeShortcuts.focus();
      lastFocusedBeforeShortcuts = null;
    }
  }

  if (shortcutClose) {
    shortcutClose.addEventListener('click', function () {
      setShortcutsOpen(false);
    });
  }

  document.querySelectorAll('[data-open-shortcuts]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      setShortcutsOpen(!shortcutPopover.classList.contains('is-open'));
    });
  });

  document.addEventListener('click', function (e) {
    if (!shortcutPopover.classList.contains('is-open')) return;
    if (shortcutPopover.contains(e.target) || e.target.closest('[data-open-shortcuts]')) return;
    setShortcutsOpen(false);
  });

  let gPending = false;
  let gTimer = null;

  const goRoutes = {
    h: 'index.html',
    e: 'experience.html',
    w: 'work.html',
    s: 'skills.html',
    d: 'education.html',
    p: 'projects.html',
    c: document.getElementById('contact') ? '#contact' : 'index.html#contact',
  };

  function isEditableTarget(el) {
    if (!el) return false;
    const tag = el.tagName ? el.tagName.toLowerCase() : '';
    return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
  }

  document.addEventListener('keydown', function (e) {
    if (isEditableTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();

    if (key === 'escape' && shortcutPopover.classList.contains('is-open')) {
      setShortcutsOpen(false);
      return;
    }

    if (e.key === '?') {
      e.preventDefault();
      setShortcutsOpen(!shortcutPopover.classList.contains('is-open'));
      return;
    }

    if (gPending) {
      gPending = false;
      if (gTimer) window.clearTimeout(gTimer);
      if (Object.prototype.hasOwnProperty.call(goRoutes, key)) {
        e.preventDefault();
        setShortcutsOpen(false);
        const dest = goRoutes[key];
        if (dest === '#contact') {
          const contactEl = document.getElementById('contact');
          if (contactEl) contactEl.scrollIntoView({ behavior: scrollBehavior() });
        } else {
          window.location.href = dest;
        }
      }
      return;
    }

    if (key === 'g') {
      gPending = true;
      gTimer = window.setTimeout(function () {
        gPending = false;
      }, 900);
      return;
    }

    if (key === 't') {
      toggleTheme();
    }
  });

  /* ========================================================================
     11. CLEANUP ON PAGEHIDE & BFCACHE RESTORE
     ======================================================================== */
  window.addEventListener('pagehide', function () {
    activeObservers.forEach(function (obs) {
      obs.disconnect();
    });
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    window.removeEventListener('resize', syncNavFade);
    setShortcutsOpen(false);
  });

  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('resize', syncNavFade, { passive: true });
    revealAll();
    updateScrollUI();
    syncNavFade();
  });
})();
