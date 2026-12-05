/* ==========================================================================
   GAIN – The Commerce Institute | Shared Navigation, Auth Header & UX Controller
   Handles:
   1. Accessible mobile drawer (toggle, Escape, outside click, link click, resize)
   2. Dynamic header auth/cart state (Guest: Login & Sign Up; Student: My Learning; Admin: Admin Portal)
   3. Smooth anchor scrolling with sticky-header clearance
   4. Hover/focus prefetching of sibling pages over HTTP(S)
   5. Route handling for /login, /register, and unbuilt legal prototype routes
   ========================================================================== */

(function (global) {
  'use strict';

  var DESKTOP_BREAKPOINT = 1024;
  var HEADER_OFFSET = 84;
  var AUTH_STORAGE_KEY = 'gaintci_auth_v1';
  var CART_STORAGE_KEY = 'gaintci_cart_v1';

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
      if (event.target.closest('a, button')) {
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
     2. Shared Header Auth & Cart Sync
     ------------------------------------------------------------------------ */
  function readJson(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function getRelativeReturnUrl() {
    var path = global.location.pathname || '';
    var search = global.location.search || '';
    var match = path.match(/\/Pages\/([^/]+\/[^/]+)$/i);
    if (match && match[1]) {
      return '../' + match[1] + search;
    }
    return '../Home/homepage.html';
  }

  function cartSvgMarkup(cls) {
    return (
      '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="9" cy="20" r="1.5"/>' +
        '<circle cx="18" cy="20" r="1.5"/>' +
        '<path d="M2.5 3.5h2.5l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h9.8a1.5 1.5 0 0 0 1.45-1.15L21.5 7.5H6"/>' +
      '</svg>'
    );
  }

  function performLogout() {
    if (global.GainStore && typeof global.GainStore.logout === 'function') {
      global.GainStore.logout();
    } else {
      try {
        global.localStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({ isLoggedIn: false, role: 'guest', mobileVerified: false })
        );
      } catch (e) {
        // Ignore
      }
    }
    var path = global.location.pathname || '';
    if (/\/Pages\/(Student|Admin)\//i.test(path)) {
      global.location.href = '../Auth/login.html';
    } else {
      syncHeader();
    }
  }

  function syncHeader() {
    var auth = readJson(AUTH_STORAGE_KEY, { isLoggedIn: false, role: 'guest' });
    var cart = readJson(CART_STORAGE_KEY, []);
    var cartCount = Array.isArray(cart) ? cart.length : 0;

    var isSignedIn =
      Boolean(auth && auth.isLoggedIn) &&
      !auth.sessionExpired &&
      auth.accountStatus !== 'disabled';
    var isAdmin = isSignedIn && auth.role === 'admin' && auth.mfaVerified === true;

    var path = global.location.pathname || '';
    var isPublicCourseOrCart = /\/Pages\/(Courses|Cart)\//i.test(path);
    var redirectSuffix = isPublicCourseOrCart
      ? '?redirect=' + encodeURIComponent(getRelativeReturnUrl())
      : '';

    var desktopActions = document.querySelector('.site-header .desktop-actions');
    var mobileActions = document.querySelector('.site-header .mobile-drawer-actions');
    var isCartPage = /\/Pages\/Cart\//i.test(path);
    var cartActiveClass = isCartPage ? ' btn-cart-icon--active' : '';

    if (desktopActions && !desktopActions.hasAttribute('data-static-header')) {
      var cartBtn =
        '<a href="../Cart/cart.html" class="btn-cart-icon' + cartActiveClass + '" aria-label="View Cart" title="Cart">' +
          cartSvgMarkup('') +
          '<span class="cart-count-badge' + (cartCount === 0 ? ' is-hidden' : '') + '" data-cart-badge>' + cartCount + '</span>' +
        '</a>';

      if (isAdmin) {
        desktopActions.innerHTML =
          '<a href="../Admin/dashboard.html" class="btn btn-header btn-header-soft">Admin Portal</a>' +
          '<button type="button" class="btn btn-header btn-header-outline" data-nav-logout>Logout</button>';
      } else if (isSignedIn) {
        var unverifiedDot = auth.mobileVerified
          ? ''
          : '<span class="nav-verify-dot" title="Mobile verification required" aria-hidden="true"></span>';
        desktopActions.innerHTML =
          cartBtn +
          '<a href="../Student/dashboard.html" class="btn btn-header btn-header-soft">' +
            '<span>My Learning</span>' +
            unverifiedDot +
          '</a>' +
          '<button type="button" class="btn btn-header btn-header-outline" data-nav-logout>Logout</button>';
      } else {
        desktopActions.innerHTML =
          cartBtn +
          '<a href="../Auth/login.html' + redirectSuffix + '" class="btn btn-header btn-header-outline">Login</a>' +
          '<a href="../Auth/signup.html' + redirectSuffix + '" class="btn btn-header btn-header-solid">Sign Up</a>';
      }
    }

    if (mobileActions && !mobileActions.hasAttribute('data-static-header')) {
      var mobileCart =
        '<a href="../Cart/cart.html" class="btn btn-md btn-header-soft" aria-label="View Cart">' +
          cartSvgMarkup('cart-svg') +
          '<span>Cart</span>' +
          '<span class="cart-count-inline' + (cartCount === 0 ? ' is-hidden' : '') + '" data-cart-badge>' + cartCount + '</span>' +
        '</a>';

      if (isAdmin) {
        mobileActions.innerHTML =
          '<a href="../Admin/dashboard.html" class="btn btn-md btn-header-soft">Admin Portal</a>' +
          '<button type="button" class="btn btn-md btn-header-outline" data-nav-logout>Logout</button>';
      } else if (isSignedIn) {
        mobileActions.innerHTML =
          mobileCart +
          '<a href="../Student/dashboard.html" class="btn btn-md btn-header-solid">My Learning</a>' +
          '<button type="button" class="btn btn-md btn-header-outline" data-nav-logout>Logout</button>';
      } else {
        mobileActions.innerHTML =
          mobileCart +
          '<a href="../Auth/login.html' + redirectSuffix + '" class="btn btn-md btn-header-outline">Login</a>' +
          '<a href="../Auth/signup.html' + redirectSuffix + '" class="btn btn-md btn-header-solid mobile-get-started">Sign Up</a>';
      }
    }

    document.querySelectorAll('[data-nav-logout]').forEach(function (btn) {
      btn.addEventListener('click', performLogout);
    });
  }

  /* ------------------------------------------------------------------------
     3. Hover / Focus Page Prefetching (HTTP/HTTPS only)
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
     4. Prototype Route Notice Toast & Auth/Hash Link Handling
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

    if (href === '/register') {
      event.preventDefault();
      global.location.href = '../Auth/signup.html';
      return;
    }

    if (href === '/login') {
      event.preventDefault();
      global.location.href = '../Auth/login.html';
      return;
    }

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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncHeader);
  } else {
    syncHeader();
  }

  global.GainNav = {
    syncHeader: syncHeader,
    logout: performLogout
  };
})(window);
