/* ==========================================================================
   GAIN – The Commerce Institute | Student Dashboard & My Learning Controller
   ========================================================================== */

(function () {
  'use strict';

  var store = window.GainStore;
  if (!store) return;

  var auth = store.getAuthState();
  if (!auth.isLoggedIn) {
    window.location.href = store.buildAuthUrl('login.html', '../Student/dashboard.html');
    return;
  }

  var sessionGateEl = document.getElementById('student-session-gate');
  var gateTitleEl = document.getElementById('session-gate-title');
  var gateCopyEl = document.getElementById('session-gate-copy');
  var bodyEl = document.getElementById('student-dashboard-body');

  if (auth.sessionExpired || auth.accountStatus === 'disabled') {
    if (sessionGateEl) sessionGateEl.classList.remove('is-hidden');
    if (auth.accountStatus === 'disabled') {
      if (gateTitleEl) gateTitleEl.textContent = 'Account restricted';
      if (gateCopyEl) gateCopyEl.textContent = 'Your account has been disabled or restricted. Please contact GAIN support.';
    }
    return;
  }

  if (bodyEl) bodyEl.classList.remove('is-hidden');

  var greetingEl = document.getElementById('student-greeting');
  var headerBadgeEl = document.getElementById('header-verify-badge');
  var verifyBannerEl = document.getElementById('mobile-verify-banner');
  var emptyEl = document.getElementById('purchased-empty');
  var gridEl = document.getElementById('purchased-grid');

  var profileBadgeEl = document.getElementById('profile-verify-badge');
  var profileNameEl = document.getElementById('profile-name');
  var profileEmailEl = document.getElementById('profile-email');
  var profilePhoneEl = document.getElementById('profile-phone');
  var profileVerifyCta = document.getElementById('profile-verify-cta');
  var logoutBtn = document.getElementById('profile-logout-btn');

  var tabs = document.querySelectorAll('[data-student-tab]');
  var learningPanel = document.getElementById('tab-panel-learning');
  var accountPanel = document.getElementById('tab-panel-account');

  function applyBadge(el, isVerified, status) {
    if (!el) return;
    var s = isVerified ? 'verified' : (status || 'verification_required');
    var labels = {
      not_verified: 'Mobile: Not verified',
      verification_required: 'Mobile: Verification required',
      in_progress: 'Mobile: Verification in progress',
      verified: 'Mobile: Verified',
      failed: 'Mobile: Verification failed'
    };
    el.className = 'status-badge status-badge--' + s;
    el.textContent = labels[s] || 'Mobile: Not verified';
  }

  function renderProfileAndBanner() {
    auth = store.getAuthState();
    if (greetingEl) {
      greetingEl.textContent = 'Welcome, ' + (auth.name || 'Student');
    }
    applyBadge(headerBadgeEl, auth.mobileVerified, auth.verificationStatus);
    applyBadge(profileBadgeEl, auth.mobileVerified, auth.verificationStatus);

    if (verifyBannerEl) {
      verifyBannerEl.classList.toggle('is-hidden', Boolean(auth.mobileVerified));
    }
    if (profileNameEl) profileNameEl.textContent = auth.name || 'Student';
    if (profileEmailEl) profileEmailEl.textContent = auth.email || 'Signed in via mobile OTP';
    if (profilePhoneEl) profilePhoneEl.textContent = auth.phone || 'Not added yet';
    if (profileVerifyCta) {
      profileVerifyCta.textContent = auth.mobileVerified ? 'Update Mobile Number' : 'Verify Mobile Number';
    }
  }

  function renderMyLearning() {
    var ownedIds = store.getOwnedIds();
    var cards = [];

    ownedIds.forEach(function (id) {
      var found = store.findItemById(id);
      if (!found) return;

      var typeLabel = '';
      var title = '';
      var meta = '';
      var learnHref = '';
      var detailsHref =
        '../Courses/subject.html?programme=' +
        encodeURIComponent(found.programme.slug) +
        '&subject=' +
        encodeURIComponent(found.subject.slug);

      if (found.type === 'subject') {
        var firstMod = found.subject.modules[0];
        var firstCh = firstMod && firstMod.lessons[0];
        typeLabel = 'Complete Subject';
        title = found.subject.title;
        meta = found.programme.title + ' \u2022 All modules and chapters unlocked';
        learnHref =
          'learn.html?programme=' +
          encodeURIComponent(found.programme.slug) +
          '&subject=' +
          encodeURIComponent(found.subject.slug) +
          (firstMod ? '&module=' + encodeURIComponent(firstMod.id) : '') +
          (firstCh ? '&chapter=' + encodeURIComponent(firstCh.id) : '');
      } else if (found.type === 'module') {
        var ch = found.module.lessons[0];
        typeLabel = 'Module';
        title = found.subject.title + ' \u2014 Module ' + found.module.number + ': ' + found.module.title;
        meta = found.programme.title + ' \u2022 All chapters in this module unlocked';
        learnHref =
          'learn.html?programme=' +
          encodeURIComponent(found.programme.slug) +
          '&subject=' +
          encodeURIComponent(found.subject.slug) +
          '&module=' +
          encodeURIComponent(found.module.id) +
          (ch ? '&chapter=' + encodeURIComponent(ch.id) : '');
      } else if (found.type === 'chapter') {
        typeLabel = 'Chapter';
        title = found.chapter.title;
        meta = found.subject.title + ' \u2022 Module ' + found.module.number + ' (Single chapter access)';
        learnHref =
          'learn.html?programme=' +
          encodeURIComponent(found.programme.slug) +
          '&subject=' +
          encodeURIComponent(found.subject.slug) +
          '&module=' +
          encodeURIComponent(found.module.id) +
          '&chapter=' +
          encodeURIComponent(found.chapter.id);
      }

      cards.push(
        '<article class="learning-card">' +
          '<div class="learning-card-top">' +
            '<span class="learning-type-badge">' + store.escapeHtml(typeLabel) + '</span>' +
            '<span class="status-badge status-badge--verified">Unlocked</span>' +
          '</div>' +
          '<h2 class="learning-card-title">' + store.escapeHtml(title) + '</h2>' +
          '<p class="learning-card-meta">' + store.escapeHtml(meta) + '</p>' +
          '<div class="learning-card-footer">' +
            '<a href="' + detailsHref + '" class="auth-inline-link">View Curriculum</a>' +
            '<a href="' + learnHref + '" class="btn btn-primary btn-md-pad">Continue Learning</a>' +
          '</div>' +
        '</article>'
      );
    });

    if (cards.length === 0) {
      if (emptyEl) emptyEl.classList.remove('is-hidden');
      if (gridEl) gridEl.innerHTML = '';
      return;
    }

    if (emptyEl) emptyEl.classList.add('is-hidden');
    if (gridEl) gridEl.innerHTML = cards.join('');
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-student-tab');
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', String(t === tab));
      });
      if (learningPanel) learningPanel.classList.toggle('is-hidden', target !== 'learning');
      if (accountPanel) accountPanel.classList.toggle('is-hidden', target !== 'account');
    });
  });

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      store.logout();
      window.location.href = '../Auth/login.html';
    });
  }

  document.querySelectorAll('[data-demo-student]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var act = btn.getAttribute('data-demo-student');
      var cur = store.getAuthState();
      if (act === 'toggle-mobile') {
        var nextVerified = !cur.mobileVerified;
        store.saveAuthState(Object.assign({}, cur, {
          mobileVerified: nextVerified,
          verificationStatus: nextVerified ? 'verified' : 'verification_required',
          phone: nextVerified ? (cur.phone || '+91 9876543210') : cur.phone
        }));
        renderProfileAndBanner();
      } else if (act === 'grant-module') {
        store.grantEntitlements(['mod-p1-acc-1']);
        renderMyLearning();
      } else if (act === 'grant-chapter') {
        store.grantEntitlements(['les-p1-acc-1-2']);
        renderMyLearning();
      } else if (act === 'clear-owned') {
        store.setOwnedIds([]);
        renderMyLearning();
      } else if (act === 'expire-session') {
        store.saveAuthState(Object.assign({}, cur, { sessionExpired: true }));
        window.location.reload();
      }
    });
  });

  renderProfileAndBanner();
  renderMyLearning();
})();
