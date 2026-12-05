/* ==========================================================================
   GAIN – The Commerce Institute | Shared Navigation & UX Controller
   Handles:
   1. Accessible mobile drawer (toggle, Escape, outside click, link click, resize)
   2. Smooth anchor scrolling with sticky-header clearance
   3. Hover/focus prefetching of sibling pages over HTTP(S)
   4. Graceful fallback toast for unbuilt prototype routes (/cart, /register, etc.)
   ========================================================================== */

(function () {
  'use strict';

  var DESKTOP_BREAKPOINT = 1024;
  var HEADER_OFFSET = 84;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var siteHeader = document.querySelector('.site-header');
  var toggleBtn = document.getElementById('mobile-menu-toggle');
  var drawer = document.getElementById('mobile-nav-drawer');
  var openIcon = document.getElementById('icon-menu-open');
  var closeIcon = document.getElementById('icon-menu-close');

  function setDrawerState(open) {
    if (!toggleBtn || !drawer) return;
    drawer.classList.toggle('is-hidden', !open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (openIcon && closeIcon) {
      openIcon.classList.toggle('is-hidden', open);
      closeIcon.classList.toggle('is-hidden', !open);
    }
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', function () {
      var isClosed = drawer.classList.contains('is-hidden');
      setDrawerState(isClosed);
    });

    drawer.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setDrawerState(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.classList.contains('is-hidden')) {
        setDrawerState(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        siteHeader &&
        !drawer.classList.contains('is-hidden') &&
        !siteHeader.contains(event.target)
      ) {
        setDrawerState(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= DESKTOP_BREAKPOINT && !drawer.classList.contains('is-hidden')) {
        setDrawerState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Hover / Focus Page Prefetching (HTTP/HTTPS only)
     ------------------------------------------------------------------------ */
  var prefetched = {};

  function prefetchUrl(href) {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      return;
    }
    if (!href || href.charAt(0) === '#' || href.charAt(0) === '/' || prefetched[href]) {
      return;
    }
    if (/^(mailto:|tel:|https?:)/i.test(href)) {
      return;
    }
    prefetched[href] = true;
    var link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = href;
    document.head.appendChild(link);
  }

  document.addEventListener(
    'pointerenter',
    function (event) {
      var anchor = event.target.closest ? event.target.closest('a[href]') : null;
      if (anchor) prefetchUrl(anchor.getAttribute('href'));
    },
    true
  );

  document.addEventListener(
    'focusin',
    function (event) {
      var anchor = event.target.closest ? event.target.closest('a[href]') : null;
      if (anchor) prefetchUrl(anchor.getAttribute('href'));
    },
    true
  );

  /* ------------------------------------------------------------------------
     3. Prototype Route Notice Toast (for upcoming pages not yet created)
     ------------------------------------------------------------------------ */
  var toastEl = null;
  var toastTimer = null;

  function showRouteToast(routeLabel, targetHref) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'nav-toast is-hidden';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }

    var textSpan = document.createElement('span');
    textSpan.textContent =
      'The "' + routeLabel + '" page (' + targetHref + ') is scheduled for the next build step.';

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'nav-toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.textContent = '\u00D7';
    closeBtn.addEventListener('click', function () {
      toastEl.classList.add('is-hidden');
    });

    toastEl.innerHTML = '';
    toastEl.appendChild(textSpan);
    toastEl.appendChild(closeBtn);
    toastEl.classList.remove('is-hidden');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toastEl) toastEl.classList.add('is-hidden');
    }, 4200);
  }

  document.addEventListener('click', function (event) {
    var anchor = event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor) return;

    var href = anchor.getAttribute('href');
    if (!href) return;

    /* Smooth scroll for same-page hash links with sticky header offset */
    if (href.charAt(0) === '#' && href.length > 1) {
      var target = document.getElementById(href.slice(1));
      if (target) {
        event.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth'
        });
        if (history.replaceState) {
          history.replaceState(null, '', href);
        }
      }
      return;
    }

    /* Prevent 404 dead-ends for unbuilt root-relative routes in static prototype mode */
    if (href.charAt(0) === '/' && href.indexOf('//') !== 0) {
      event.preventDefault();
      var titleEl = anchor.querySelector('.course-title');
      var rawLabel =
        anchor.getAttribute('aria-label') ||
        (titleEl ? titleEl.textContent : anchor.textContent) ||
        href;
      var label = rawLabel.replace(/\s+/g, ' ').trim();
      showRouteToast(label, href);
    }
  });
})();
