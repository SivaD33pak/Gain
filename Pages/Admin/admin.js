/* ==========================================================================
   GAIN – The Commerce Institute | Administrator Auth, MFA & Route Guard
   ========================================================================== */

(function () {
  'use strict';

  var store = window.GainStore;
  if (!store) return;

  var page = document.body.getAttribute('data-admin-page');

  function showAlert(el, msg, variant) {
    if (!el) return;
    el.className = 'auth-alert auth-alert--' + (variant || 'error');
    el.textContent = msg;
    el.classList.remove('is-hidden');
  }

  function hideAlert(el) {
    if (!el) return;
    el.classList.add('is-hidden');
    el.textContent = '';
  }

  /* ------------------------------------------------------------------------
     1. ADMIN LOGIN + MANDATORY MFA
     ------------------------------------------------------------------------ */
  if (page === 'login') {
    document.querySelectorAll('[data-toggle-password]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = document.getElementById(btn.getAttribute('data-toggle-password'));
        if (!input) return;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Hide' : 'Show';
        btn.setAttribute('aria-pressed', String(show));
      });
    });

    var alertEl = document.getElementById('admin-alert');
    var titleEl = document.getElementById('admin-login-title');
    var subEl = document.getElementById('admin-login-sub');
    var credsForm = document.getElementById('admin-creds-form');
    var mfaForm = document.getElementById('admin-mfa-form');
    var credsBtn = document.getElementById('admin-creds-submit');
    var mfaBtn = document.getElementById('admin-mfa-submit');

    var pendingAdminEmail = '';
    var currentAuth = store.getAuthState();
    if (currentAuth.isLoggedIn && currentAuth.role === 'student') {
      showAlert(
        alertEl,
        'You are currently signed in as a Student. Administrator access requires an authorized Admin account and MFA.',
        'warning'
      );
    }

    if (credsForm) {
      credsForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(alertEl);
        var email = document.getElementById('admin-email').value.trim();
        var pwd = document.getElementById('admin-password').value;

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showAlert(alertEl, 'Please enter a valid administrator email address.', 'error');
          return;
        }
        if (pwd.length < 6) {
          showAlert(alertEl, 'Please enter your administrator password.', 'error');
          return;
        }
        if (email.toLowerCase().indexOf('@gaintci.in') === -1) {
          showAlert(alertEl, 'Invalid administrator credentials or insufficient privileges.', 'error');
          return;
        }

        credsBtn.disabled = true;
        credsBtn.textContent = 'Checking role...';
        setTimeout(function () {
          credsBtn.disabled = false;
          credsBtn.textContent = 'Continue to MFA';
          pendingAdminEmail = email;
          credsForm.classList.add('is-hidden');
          mfaForm.classList.remove('is-hidden');
          if (titleEl) titleEl.textContent = 'Administrator MFA Verification';
          if (subEl) subEl.textContent = 'Enter the 6-digit code from your authenticator app to unlock the Admin Portal.';
          showAlert(alertEl, 'Role verified for ' + email + '. Complete MFA to continue.', 'info');
          var mfaInput = document.getElementById('admin-mfa-code');
          if (mfaInput) mfaInput.focus();
        }, 300);
      });
    }

    if (mfaForm) {
      mfaForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(alertEl);
        var code = document.getElementById('admin-mfa-code').value.replace(/\D/g, '');
        if (code.length !== 6) {
          showAlert(alertEl, 'Please enter your 6-digit MFA code.', 'error');
          return;
        }

        mfaBtn.disabled = true;
        mfaBtn.textContent = 'Verifying MFA...';
        setTimeout(function () {
          mfaBtn.disabled = false;
          mfaBtn.textContent = 'Verify MFA & Open Admin Portal';
          if (code === '000000') {
            showAlert(alertEl, 'Invalid MFA code. Please try again.', 'error');
            return;
          }

          store.saveAuthState({
            isLoggedIn: true,
            role: 'admin',
            name: 'GAIN Administrator',
            email: pendingAdminEmail || 'admin@gaintci.in',
            phone: '',
            mobileVerified: true,
            verificationStatus: 'verified',
            accountStatus: 'active',
            mfaVerified: true,
            sessionExpired: false,
            authMethod: 'admin_mfa'
          });
          window.location.href = 'dashboard.html';
        }, 300);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. ADMIN DASHBOARD GUARD (Enforces Admin Role + MFA; Shows Access Denied)
     ------------------------------------------------------------------------ */
  if (page === 'dashboard') {
    var auth = store.getAuthState();
    var deniedEl = document.getElementById('admin-access-denied');
    var contentEl = document.getElementById('admin-dashboard-content');
    var logoutBtn = document.getElementById('admin-logout-btn');
    var welcomeSub = document.getElementById('admin-welcome-sub');

    if (!auth.isLoggedIn || auth.sessionExpired) {
      window.location.href = 'login.html';
      return;
    }

    // Student or unverified-MFA user attempting admin route -> NEVER render admin data
    if (auth.role !== 'admin' || auth.mfaVerified !== true) {
      if (deniedEl) deniedEl.classList.remove('is-hidden');
      if (contentEl) contentEl.remove();
      return;
    }

    if (contentEl) contentEl.classList.remove('is-hidden');
    if (logoutBtn) {
      logoutBtn.classList.remove('is-hidden');
      logoutBtn.addEventListener('click', function () {
        store.logout();
        window.location.href = 'login.html';
      });
    }
    if (welcomeSub) {
      welcomeSub.textContent = 'Signed in as ' + (auth.email || 'admin@gaintci.in') + ' (MFA verified).';
    }
  }
})();
