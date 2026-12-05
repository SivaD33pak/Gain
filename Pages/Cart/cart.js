/* ==========================================================================
   GAIN – The Commerce Institute | Screen 4 & 5: Cart, Verification & Checkout
   Enforces:
   - Guest checkout -> redirect to Login preserving Cart destination
   - Mobile-unverified student -> prompt Mobile Verification before checkout
   - Verified student -> Payment Processing -> Entitlement Granted (never on
     redirect alone) or Payment Failed / Entitlement Sync Pending
   ========================================================================== */

(function () {
  'use strict';

  var store = window.GainStore;
  if (!store) return;

  var emptyEl = document.getElementById('cart-empty');
  var layoutEl = document.getElementById('cart-layout');
  var tbodyEl = document.getElementById('cart-table-body');
  var countEl = document.getElementById('cart-summary-count');
  var totalEl = document.getElementById('cart-summary-total');
  var clearBtn = document.getElementById('clear-cart-btn');
  var proceedBtn = document.getElementById('proceed-checkout-btn');
  var checkoutPanelEl = document.getElementById('checkout-status-panel');

  var checkoutPhase = 'idle'; // 'idle' | 'mobile-required' | 'pending' | 'entitlement-pending' | 'failed' | 'verified'

  function renderCheckoutPanel(items, totalPaise) {
    if (!checkoutPanelEl) return;

    checkoutPanelEl.classList.remove('is-hidden', 'checkout-panel--error', 'checkout-panel--success');

    if (checkoutPhase === 'idle') {
      checkoutPanelEl.classList.add('is-hidden');
      checkoutPanelEl.innerHTML = '';
      return;
    }

    if (checkoutPhase === 'mobile-required') {
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Mobile verification required</h3>' +
        '<p class="checkout-panel-copy">Verify your mobile number to continue to checkout. Your selected cart items will be saved and ready when you return.</p>' +
        '<div class="checkout-panel-actions">' +
          '<a href="../Auth/mobile-verify.html?redirect=../Cart/cart.html" class="btn btn-primary btn-md-pad">Verify Mobile</a>' +
        '</div>';
      return;
    }

    if (checkoutPhase === 'pending') {
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Payment processing&hellip;</h3>' +
        '<p class="checkout-panel-copy">Your payment is being verified for ' +
        items.length +
        ' ' +
        (items.length === 1 ? 'item' : 'items') +
        ' (' +
        store.escapeHtml(store.formatInrFromPaise(totalPaise)) +
        '). Access will be available once confirmation is complete.</p>' +
        '<div class="checkout-panel-actions">' +
          '<button type="button" id="sim-fail-btn" class="demo-chip-btn">Simulate Payment Failed</button>' +
          '<button type="button" id="sim-sync-pending-btn" class="demo-chip-btn">Simulate Payment OK / Entitlement Pending</button>' +
        '</div>';

      var failBtn = document.getElementById('sim-fail-btn');
      if (failBtn) {
        failBtn.addEventListener('click', function () {
          checkoutPhase = 'failed';
          render();
        });
      }
      var syncBtn = document.getElementById('sim-sync-pending-btn');
      if (syncBtn) {
        syncBtn.addEventListener('click', function () {
          checkoutPhase = 'entitlement-pending';
          render();
        });
      }
      return;
    }

    if (checkoutPhase === 'entitlement-pending') {
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Payment received &bull; Confirming entitlement</h3>' +
        '<p class="checkout-panel-copy">Your payment succeeded, and our server is completing final entitlement provisioning. Access is never granted from a browser redirect alone &mdash; refresh in a moment or verify status.</p>' +
        '<div class="checkout-panel-actions">' +
          '<button type="button" id="complete-entitlement-btn" class="btn btn-primary btn-md-pad">Refresh Entitlement Status</button>' +
        '</div>';

      var refreshBtn = document.getElementById('complete-entitlement-btn');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', completeVerifiedGrant);
      }
      return;
    }

    if (checkoutPhase === 'failed') {
      checkoutPanelEl.classList.add('checkout-panel--error');
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Payment could not be verified</h3>' +
        '<p class="checkout-panel-copy">Your payment was cancelled or failed verification. No course entitlement was granted.</p>' +
        '<div class="checkout-panel-actions">' +
          '<button type="button" id="retry-payment-btn" class="btn btn-primary btn-md-pad">Retry Checkout</button>' +
        '</div>';

      var retryPayBtn = document.getElementById('retry-payment-btn');
      if (retryPayBtn) {
        retryPayBtn.addEventListener('click', startPaymentFlow);
      }
      return;
    }

    if (checkoutPhase === 'verified') {
      checkoutPanelEl.classList.add('checkout-panel--success');
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Payment verified &bull; Entitlement granted</h3>' +
        '<p class="checkout-panel-copy">Your purchase has been verified server-side and the selected items are now unlocked in My Learning.</p>' +
        '<div class="checkout-panel-actions">' +
          '<a href="../Student/dashboard.html" class="btn btn-primary btn-md-pad">Go to My Learning</a>' +
          '<a href="../Courses/courses.html" class="btn btn-secondary btn-md-pad">Browse Courses</a>' +
        '</div>';
    }
  }

  function completeVerifiedGrant() {
    var cartItems = store.getCart();
    var idsToGrant = cartItems.map(function (item) { return item.itemId; });
    store.grantEntitlements(idsToGrant);
    store.clearCart();
    checkoutPhase = 'verified';
    renderEmptyOrVerified();
  }

  var paymentTimer = null;
  function startPaymentFlow() {
    checkoutPhase = 'pending';
    render();
    if (paymentTimer) clearTimeout(paymentTimer);
    paymentTimer = setTimeout(function () {
      if (checkoutPhase === 'pending') {
        completeVerifiedGrant();
      }
    }, 1400);
  }

  function renderEmptyOrVerified() {
    if (checkoutPhase === 'verified') {
      if (emptyEl) emptyEl.classList.add('is-hidden');
      if (layoutEl) layoutEl.classList.remove('is-hidden');
      if (tbodyEl) tbodyEl.innerHTML = '';
      if (countEl) countEl.textContent = '0';
      if (totalEl) totalEl.textContent = store.formatInrFromPaise(0);
      if (proceedBtn) proceedBtn.disabled = true;
      renderCheckoutPanel([], 0);
      return;
    }
    render();
  }

  function render() {
    var items = store.getCart();
    store.syncCartBadges();

    if (items.length === 0 && checkoutPhase !== 'verified') {
      if (emptyEl) emptyEl.classList.remove('is-hidden');
      if (layoutEl) layoutEl.classList.add('is-hidden');
      return;
    }

    if (emptyEl) emptyEl.classList.add('is-hidden');
    if (layoutEl) layoutEl.classList.remove('is-hidden');

    var purchasableCount = 0;
    var totalPaise = 0;

    if (tbodyEl) {
      tbodyEl.innerHTML = items
        .map(function (item) {
          var owned = store.isItemOwned(item.itemId, item.subjectId, item.moduleId);
          if (!owned) {
            purchasableCount += 1;
            totalPaise += item.pricePaise || 0;
          }

          var backHref =
            '../Courses/subject.html?programme=' +
            encodeURIComponent(item.programmeSlug || '') +
            '&subject=' +
            encodeURIComponent(item.subjectSlug || '');
          var typeLabel =
            item.type === 'subject'
              ? 'Complete subject'
              : item.type === 'chapter'
                ? 'Chapter'
                : 'Module';

          return (
            '<tr>' +
              '<td>' +
                '<a href="' + backHref + '" class="cart-item-link">' + store.escapeHtml(item.label) + '</a>' +
                '<span class="cart-item-sub">' +
                  store.escapeHtml(item.programmeTitle || '') +
                  (owned ? ' \u2022 Already owned (unavailable for repurchase)' : '') +
                '</span>' +
              '</td>' +
              '<td><span class="cart-type-pill">' + store.escapeHtml(typeLabel) + '</span></td>' +
              '<td class="cart-price-cell">' +
                (owned ? 'Owned' : store.escapeHtml(store.formatInrFromPaise(item.pricePaise))) +
              '</td>' +
              '<td>' +
                '<button type="button" class="cart-remove-btn" data-remove-item="' +
                store.escapeHtml(item.itemId) +
                '">Remove</button>' +
              '</td>' +
            '</tr>'
          );
        })
        .join('');
    }

    if (countEl) countEl.textContent = String(purchasableCount);
    if (totalEl) totalEl.textContent = store.formatInrFromPaise(totalPaise);
    if (proceedBtn) proceedBtn.disabled = purchasableCount === 0;

    renderCheckoutPanel(items, totalPaise);
  }

  if (tbodyEl) {
    tbodyEl.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('[data-remove-item]') : null;
      if (!btn) return;
      store.removeCartItem(btn.getAttribute('data-remove-item'));
      checkoutPhase = 'idle';
      render();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      store.clearCart();
      checkoutPhase = 'idle';
      render();
    });
  }

  if (proceedBtn) {
    proceedBtn.addEventListener('click', function () {
      var auth = store.getAuthState();

      if (!auth.isLoggedIn || auth.sessionExpired) {
        var reason = auth.sessionExpired ? 'login.html?reason=session_expired&redirect=' : 'login.html?redirect=';
        window.location.href = '../Auth/' + reason + encodeURIComponent('../Cart/cart.html');
        return;
      }

      if (!auth.mobileVerified) {
        checkoutPhase = 'mobile-required';
        render();
        return;
      }

      startPaymentFlow();
    });
  }

  window.setCartCheckoutState = function (phase) {
    checkoutPhase = phase;
    render();
  };

  render();
})();
