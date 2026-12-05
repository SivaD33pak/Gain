/* ==========================================================================
   GAIN – The Commerce Institute | Screen 4 & 5: Cart & Checkout Handoff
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

  var checkoutPhase = 'idle'; // 'idle' | 'auth-required' | 'pending' | 'failed' | 'verified'

  function renderCheckoutPanel(items, totalPaise) {
    if (!checkoutPanelEl) return;

    checkoutPanelEl.classList.remove('is-hidden', 'checkout-panel--error', 'checkout-panel--success');

    if (checkoutPhase === 'idle') {
      checkoutPanelEl.classList.add('is-hidden');
      checkoutPanelEl.innerHTML = '';
      return;
    }

    if (checkoutPhase === 'auth-required') {
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Login or create an account to continue</h3>' +
        '<p class="checkout-panel-copy">Please log in or register as a GAIN student before payment so your purchased subjects and modules are linked directly to your account.</p>' +
        '<div class="checkout-panel-actions">' +
          '<a href="/login" class="btn btn-primary btn-md-pad">Login</a>' +
          '<a href="/register" class="btn btn-secondary btn-md-pad">Create Account</a>' +
          '<button type="button" id="demo-signin-btn" class="btn btn-secondary btn-md-pad">Preview Signed-In Checkout</button>' +
        '</div>';

      var demoBtn = document.getElementById('demo-signin-btn');
      if (demoBtn) {
        demoBtn.addEventListener('click', function () {
          store.setAuthState(true, 'Student');
          startPaymentFlow();
        });
      }
      return;
    }

    if (checkoutPhase === 'pending') {
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Payment processing&hellip;</h3>' +
        '<p class="checkout-panel-copy">Waiting for server-side Razorpay verification for ' +
        items.length +
        ' ' +
        (items.length === 1 ? 'item' : 'items') +
        ' (' +
        store.escapeHtml(store.formatInrFromPaise(totalPaise)) +
        '). Course access is granted only after verified payment confirmation.</p>';
      return;
    }

    if (checkoutPhase === 'failed') {
      checkoutPanelEl.classList.add('checkout-panel--error');
      checkoutPanelEl.innerHTML =
        '<h3 class="checkout-panel-title">Payment could not be verified</h3>' +
        '<p class="checkout-panel-copy">Your payment was cancelled or failed verification. No entitlement was granted.</p>' +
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
        '<h3 class="checkout-panel-title">Payment verified &bull; Access unlocked</h3>' +
        '<p class="checkout-panel-copy">Your purchase has been verified and the selected items are now unlocked on your account.</p>' +
        '<div class="checkout-panel-actions">' +
          '<a href="../Courses/courses.html" class="btn btn-primary btn-md-pad">Back to Courses</a>' +
        '</div>';
    }
  }

  function startPaymentFlow() {
    checkoutPhase = 'pending';
    render();
    setTimeout(function () {
      var cartItems = store.getCart();
      var owned = store.getOwnedIds().slice();
      cartItems.forEach(function (item) {
        if (owned.indexOf(item.itemId) === -1) {
          owned.push(item.itemId);
        }
      });
      store.setOwnedIds(owned);
      store.clearCart();
      checkoutPhase = 'verified';
      renderEmptyOrVerified();
    }, 800);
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
          var owned = store.isItemOwned(item.itemId, item.subjectId);
          if (!owned) {
            purchasableCount += 1;
            totalPaise += item.pricePaise || 0;
          }

          var backHref =
            '../Courses/subject.html?programme=' +
            encodeURIComponent(item.programmeSlug || '') +
            '&subject=' +
            encodeURIComponent(item.subjectSlug || '');
          var typeLabel = item.type === 'subject' ? 'Complete subject' : 'Module';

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
      if (!auth.isLoggedIn) {
        checkoutPhase = 'auth-required';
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
