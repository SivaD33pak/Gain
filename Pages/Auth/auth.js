/* ==========================================================================
   GAIN – The Commerce Institute | Authentication & Recovery Controller
   Handles: Login, Sign Up, OTP Verification, Mobile Verification,
            Forgot Password & Reset Password with redirect preservation
   ========================================================================== */

(function () {
  'use strict';

  var store = window.GainStore;
  if (!store) return;

  var pageType = document.body.getAttribute('data-auth-page');
  var params = new URLSearchParams(window.location.search);
  var redirectTarget = store.sanitizeRedirect(params.get('redirect'), '../Student/dashboard.html');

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

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
  }

  function isValidPhone(val) {
    var digits = String(val || '').replace(/\D/g, '');
    return digits.length === 10 || (digits.length === 12 && digits.indexOf('91') === 0);
  }

  function normalizePhone(val) {
    var digits = String(val || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) {
      digits = digits.slice(2);
    }
    return '+91 ' + digits;
  }

  function wirePasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var inputId = btn.getAttribute('data-toggle-password');
        var input = inputId ? document.getElementById(inputId) : null;
        if (!input) return;
        var nextShow = input.type === 'password';
        input.type = nextShow ? 'text' : 'password';
        btn.textContent = nextShow ? 'Hide' : 'Show';
        btn.setAttribute('aria-pressed', String(nextShow));
      });
    });
  }

  function preserveRedirectOnLinks() {
    if (!params.get('redirect')) return;
    document.querySelectorAll('[data-preserve-redirect]').forEach(function (link) {
      var base = link.getAttribute('href').split('?')[0];
      link.setAttribute('href', base + '?redirect=' + encodeURIComponent(redirectTarget));
    });
  }

  function setButtonLoading(btn, isLoading, defaultLabel, loadingLabel) {
    if (!btn) return;
    btn.disabled = isLoading;
    btn.textContent = isLoading ? loadingLabel : defaultLabel;
  }

  function renderVerificationBadge(badgeEl, status) {
    if (!badgeEl) return;
    var labels = {
      not_verified: 'Not verified',
      verification_required: 'Verification required',
      in_progress: 'Verification in progress',
      verified: 'Verified',
      failed: 'Verification failed'
    };
    badgeEl.className = 'status-badge status-badge--' + (status || 'not_verified');
    badgeEl.textContent = labels[status] || 'Not verified';
  }

  wirePasswordToggles();
  preserveRedirectOnLinks();

  /* ------------------------------------------------------------------------
     1. LOGIN PAGE
     ------------------------------------------------------------------------ */
  if (pageType === 'login') {
    var loginAlert = document.getElementById('login-alert');
    var tabs = document.querySelectorAll('[data-login-tab]');
    var panels = document.querySelectorAll('[data-login-panel]');
    var activeMethod = 'password';

    if (params.get('reason') === 'session_expired') {
      showAlert(loginAlert, 'Your session has expired. Please sign in again to continue.', 'warning');
    } else if (params.get('redirect')) {
      showAlert(loginAlert, 'Please sign in to continue to your requested page.', 'info');
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeMethod = tab.getAttribute('data-login-tab');
        tabs.forEach(function (t) {
          t.setAttribute('aria-selected', String(t === tab));
        });
        panels.forEach(function (p) {
          p.classList.toggle('is-hidden', p.getAttribute('data-login-panel') !== activeMethod);
        });
        hideAlert(loginAlert);
      });
    });

    var pwdForm = document.getElementById('login-password-form');
    if (pwdForm) {
      pwdForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(loginAlert);
        var identifier = document.getElementById('login-identifier').value.trim();
        var password = document.getElementById('login-password').value;
        var submitBtn = document.getElementById('login-password-submit');

        if (!isValidEmail(identifier) && !isValidPhone(identifier)) {
          showAlert(loginAlert, 'Please enter a valid email address or 10-digit mobile number.', 'error');
          return;
        }
        if (!password || password.length < 6) {
          showAlert(loginAlert, 'Password must be at least 6 characters.', 'error');
          return;
        }

        setButtonLoading(submitBtn, true, 'Sign In', 'Signing in...');
        setTimeout(function () {
          setButtonLoading(submitBtn, false, 'Sign In', 'Signing in...');
          if (password === 'wrongpass') {
            showAlert(loginAlert, 'Incorrect email/phone or password. Please try again.', 'error');
            return;
          }
          if (identifier.toLowerCase() === 'disabled@gaintci.in') {
            showAlert(loginAlert, 'This account is currently disabled or restricted. Contact GAIN support.', 'error');
            return;
          }
          if (identifier.toLowerCase() === 'network@gaintci.in') {
            showAlert(loginAlert, 'Network error while contacting authentication service. Please retry.', 'error');
            return;
          }

          var isPhoneLogin = isValidPhone(identifier) && !isValidEmail(identifier);
          var isUnverifiedDemo = identifier.toLowerCase().indexOf('unverified') !== -1;

          store.saveAuthState({
            isLoggedIn: true,
            role: 'student',
            name: isPhoneLogin ? 'Student' : identifier.split('@')[0],
            email: isPhoneLogin ? '' : identifier,
            phone: isPhoneLogin ? normalizePhone(identifier) : '',
            mobileVerified: isPhoneLogin || !isUnverifiedDemo,
            verificationStatus: isPhoneLogin || !isUnverifiedDemo ? 'verified' : 'verification_required',
            accountStatus: 'active',
            sessionExpired: false,
            authMethod: 'password'
          });

          window.location.href = redirectTarget;
        }, 350);
      });
    }

    var emailOtpForm = document.getElementById('login-email-otp-form');
    if (emailOtpForm) {
      emailOtpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(loginAlert);
        var email = document.getElementById('login-otp-email').value.trim();
        var btn = document.getElementById('login-email-otp-submit');
        if (!isValidEmail(email)) {
          showAlert(loginAlert, 'Please enter a valid email address.', 'error');
          return;
        }
        setButtonLoading(btn, true, 'Send Email OTP', 'Sending code...');
        setTimeout(function () {
          store.setPendingOtp({
            flow: 'login',
            channel: 'email',
            destination: email,
            name: email.split('@')[0],
            redirect: redirectTarget
          });
          window.location.href = 'otp.html?redirect=' + encodeURIComponent(redirectTarget);
        }, 300);
      });
    }

    var phoneOtpForm = document.getElementById('login-phone-otp-form');
    if (phoneOtpForm) {
      phoneOtpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(loginAlert);
        var phone = document.getElementById('login-otp-phone').value.trim();
        var btn = document.getElementById('login-phone-otp-submit');
        if (!isValidPhone(phone)) {
          showAlert(loginAlert, 'Please enter a valid 10-digit Indian mobile number.', 'error');
          return;
        }
        setButtonLoading(btn, true, 'Send Phone OTP', 'Sending OTP...');
        setTimeout(function () {
          store.setPendingOtp({
            flow: 'login',
            channel: 'phone',
            destination: normalizePhone(phone),
            name: 'Student',
            redirect: redirectTarget
          });
          window.location.href = 'otp.html?redirect=' + encodeURIComponent(redirectTarget);
        }, 300);
      });
    }

    var googleLoginBtn = document.getElementById('login-google-btn');
    if (googleLoginBtn) {
      googleLoginBtn.addEventListener('click', function () {
        setButtonLoading(googleLoginBtn, true, 'Continue with Google', 'Connecting Google...');
        setTimeout(function () {
          store.saveAuthState({
            isLoggedIn: true,
            role: 'student',
            name: 'Ananya Nair',
            email: 'ananya.nair@gmail.com',
            phone: '',
            mobileVerified: true,
            verificationStatus: 'verified',
            accountStatus: 'active',
            sessionExpired: false,
            authMethod: 'google'
          });
          window.location.href = redirectTarget;
        }, 350);
      });
    }

    // Prototype simulation buttons
    document.querySelectorAll('[data-sim-login]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-sim-login');
        if (mode === 'expired') {
          showAlert(loginAlert, 'Your session has expired. Please sign in again to continue.', 'warning');
        } else if (mode === 'provider-fail') {
          showAlert(loginAlert, 'Authentication provider is temporarily unavailable. Please try again.', 'error');
        } else if (mode === 'disabled') {
          showAlert(loginAlert, 'This account is disabled or restricted. Please contact support.', 'error');
        } else if (mode === 'unverified-student') {
          store.saveAuthState({
            isLoggedIn: true,
            role: 'student',
            name: 'Rahul Menon',
            email: 'rahul.menon@example.com',
            phone: '',
            mobileVerified: false,
            verificationStatus: 'verification_required',
            accountStatus: 'active',
            sessionExpired: false,
            authMethod: 'password'
          });
          window.location.href = redirectTarget;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. SIGN UP PAGE (Always creates Student role; zero role selector)
     ------------------------------------------------------------------------ */
  if (pageType === 'signup') {
    var signupAlert = document.getElementById('signup-alert');
    var sTabs = document.querySelectorAll('[data-signup-tab]');
    var sPanels = document.querySelectorAll('[data-signup-panel]');
    var activeSignup = 'email-password';

    sTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeSignup = tab.getAttribute('data-signup-tab');
        sTabs.forEach(function (t) {
          t.setAttribute('aria-selected', String(t === tab));
        });
        sPanels.forEach(function (p) {
          p.classList.toggle('is-hidden', p.getAttribute('data-signup-panel') !== activeSignup);
        });
        hideAlert(signupAlert);
      });
    });

    function checkTerms() {
      var box = document.getElementById('signup-terms');
      if (box && !box.checked) {
        showAlert(signupAlert, 'Please accept the Terms & Conditions and Privacy Policy to continue.', 'error');
        return false;
      }
      return true;
    }

    var spwdForm = document.getElementById('signup-password-form');
    if (spwdForm) {
      spwdForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(signupAlert);
        if (!checkTerms()) return;

        var name = document.getElementById('signup-name').value.trim();
        var email = document.getElementById('signup-email').value.trim();
        var pwd = document.getElementById('signup-password').value;
        var btn = document.getElementById('signup-password-submit');

        if (name.length < 2) {
          showAlert(signupAlert, 'Please enter your full name.', 'error');
          return;
        }
        if (!isValidEmail(email)) {
          showAlert(signupAlert, 'Please enter a valid email address.', 'error');
          return;
        }
        if (pwd.length < 8) {
          showAlert(signupAlert, 'Password must be at least 8 characters.', 'error');
          return;
        }

        setButtonLoading(btn, true, 'Create Student Account', 'Creating account...');
        setTimeout(function () {
          // Backend assigns Student role; email signup requires mobile verification next
          store.saveAuthState({
            isLoggedIn: true,
            role: 'student',
            name: name,
            email: email,
            phone: '',
            mobileVerified: false,
            verificationStatus: 'verification_required',
            accountStatus: 'active',
            sessionExpired: false,
            authMethod: 'password'
          });
          window.location.href = 'mobile-verify.html?redirect=' + encodeURIComponent(redirectTarget);
        }, 350);
      });
    }

    var semailOtpForm = document.getElementById('signup-email-otp-form');
    if (semailOtpForm) {
      semailOtpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(signupAlert);
        if (!checkTerms()) return;

        var name = document.getElementById('signup-eotp-name').value.trim();
        var email = document.getElementById('signup-eotp-email').value.trim();
        var btn = document.getElementById('signup-eotp-submit');

        if (name.length < 2) {
          showAlert(signupAlert, 'Please enter your full name.', 'error');
          return;
        }
        if (!isValidEmail(email)) {
          showAlert(signupAlert, 'Please enter a valid email address.', 'error');
          return;
        }

        setButtonLoading(btn, true, 'Continue with Email OTP', 'Sending code...');
        setTimeout(function () {
          store.setPendingOtp({
            flow: 'signup',
            channel: 'email',
            destination: email,
            name: name,
            redirect: redirectTarget
          });
          window.location.href = 'otp.html?redirect=' + encodeURIComponent(redirectTarget);
        }, 300);
      });
    }

    var sphoneOtpForm = document.getElementById('signup-phone-otp-form');
    if (sphoneOtpForm) {
      sphoneOtpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(signupAlert);
        if (!checkTerms()) return;

        var name = document.getElementById('signup-potp-name').value.trim();
        var phone = document.getElementById('signup-potp-phone').value.trim();
        var btn = document.getElementById('signup-potp-submit');

        if (name.length < 2) {
          showAlert(signupAlert, 'Please enter your full name.', 'error');
          return;
        }
        if (!isValidPhone(phone)) {
          showAlert(signupAlert, 'Please enter a valid 10-digit Indian mobile number.', 'error');
          return;
        }

        setButtonLoading(btn, true, 'Send Mobile OTP', 'Sending OTP...');
        setTimeout(function () {
          store.setPendingOtp({
            flow: 'signup',
            channel: 'phone',
            destination: normalizePhone(phone),
            name: name,
            redirect: redirectTarget
          });
          window.location.href = 'otp.html?redirect=' + encodeURIComponent(redirectTarget);
        }, 300);
      });
    }

    var googleSignupBtn = document.getElementById('signup-google-btn');
    if (googleSignupBtn) {
      googleSignupBtn.addEventListener('click', function () {
        hideAlert(signupAlert);
        if (!checkTerms()) return;
        setButtonLoading(googleSignupBtn, true, 'Continue with Google', 'Connecting Google...');
        setTimeout(function () {
          // Google signup creates Student account and prompts mobile verification
          store.saveAuthState({
            isLoggedIn: true,
            role: 'student',
            name: 'Meera Krishnan',
            email: 'meera.krishnan@gmail.com',
            phone: '',
            mobileVerified: false,
            verificationStatus: 'verification_required',
            accountStatus: 'active',
            sessionExpired: false,
            authMethod: 'google'
          });
          window.location.href = 'mobile-verify.html?redirect=' + encodeURIComponent(redirectTarget);
        }, 350);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. OTP VERIFICATION PAGE
     ------------------------------------------------------------------------ */
  if (pageType === 'otp') {
    var otpAlert = document.getElementById('otp-alert');
    var destTextEl = document.getElementById('otp-destination-text');
    var changeDestLink = document.getElementById('otp-change-dest');
    var otpForm = document.getElementById('otp-form');
    var otpInput = document.getElementById('otp-code-input');
    var otpSubmitBtn = document.getElementById('otp-submit-btn');
    var resendBtn = document.getElementById('otp-resend-btn');
    var countdownEl = document.getElementById('otp-countdown');

    var pending = store.getPendingOtp() || {
      flow: 'login',
      channel: 'email',
      destination: 'student@example.com',
      name: 'Student',
      redirect: redirectTarget
    };

    if (destTextEl) {
      destTextEl.textContent = store.maskDestination(pending.destination, pending.channel);
    }
    if (changeDestLink) {
      var backFile = pending.flow === 'signup' ? 'signup.html' : 'login.html';
      changeDestLink.setAttribute('href', backFile + '?redirect=' + encodeURIComponent(pending.redirect || redirectTarget));
    }

    var secondsLeft = 30;
    var timerId = null;

    function startCooldown() {
      secondsLeft = 30;
      if (resendBtn) resendBtn.disabled = true;
      if (countdownEl) countdownEl.textContent = 'Resend available in ' + secondsLeft + 's';
      if (timerId) clearInterval(timerId);
      timerId = setInterval(function () {
        secondsLeft -= 1;
        if (secondsLeft <= 0) {
          clearInterval(timerId);
          if (resendBtn) resendBtn.disabled = false;
          if (countdownEl) countdownEl.textContent = 'Didn\u2019t receive the code?';
          return;
        }
        if (countdownEl) countdownEl.textContent = 'Resend available in ' + secondsLeft + 's';
      }, 1000);
    }

    startCooldown();

    if (resendBtn) {
      resendBtn.addEventListener('click', function () {
        showAlert(otpAlert, 'A new verification code has been sent to ' + store.maskDestination(pending.destination, pending.channel) + '.', 'info');
        startCooldown();
      });
    }

    if (otpForm && otpInput) {
      otpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(otpAlert);
        var code = otpInput.value.replace(/\D/g, '');
        if (code.length !== 6) {
          showAlert(otpAlert, 'Please enter the 6-digit verification code.', 'error');
          return;
        }

        setButtonLoading(otpSubmitBtn, true, 'Verify & Continue', 'Verifying...');
        setTimeout(function () {
          setButtonLoading(otpSubmitBtn, false, 'Verify & Continue', 'Verifying...');
          if (code === '000000') {
            showAlert(otpAlert, 'Invalid verification code. Please check and try again.', 'error');
            return;
          }
          if (code === '999999') {
            showAlert(otpAlert, 'This verification code has expired. Please request a new code.', 'error');
            return;
          }

          var isPhone = pending.channel === 'phone';
          var needsMobileStep = pending.flow === 'signup' && !isPhone;

          store.saveAuthState({
            isLoggedIn: true,
            role: 'student',
            name: pending.name || 'Student',
            email: isPhone ? '' : pending.destination,
            phone: isPhone ? pending.destination : '',
            mobileVerified: isPhone || pending.flow === 'login',
            verificationStatus: isPhone || pending.flow === 'login' ? 'verified' : 'verification_required',
            accountStatus: 'active',
            sessionExpired: false,
            authMethod: isPhone ? 'phone_otp' : 'email_otp'
          });
          store.clearPendingOtp();

          var nextUrl = store.sanitizeRedirect(pending.redirect, '../Student/dashboard.html');
          if (needsMobileStep) {
            window.location.href = 'mobile-verify.html?redirect=' + encodeURIComponent(nextUrl);
          } else {
            window.location.href = nextUrl;
          }
        }, 350);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. MOBILE VERIFICATION PAGE
     ------------------------------------------------------------------------ */
  if (pageType === 'mobile-verify') {
    var auth = store.getAuthState();
    if (!auth.isLoggedIn || auth.sessionExpired) {
      window.location.href = 'login.html?redirect=' + encodeURIComponent(store.buildRelativeReturnUrl());
      return;
    }

    var mvAlert = document.getElementById('mv-alert');
    var mvBadge = document.getElementById('mv-status-badge');
    var mvPhoneForm = document.getElementById('mv-phone-form');
    var mvOtpForm = document.getElementById('mv-otp-form');
    var mvPhoneInput = document.getElementById('mv-phone-input');
    var mvOtpInput = document.getElementById('mv-otp-input');
    var mvTargetLabel = document.getElementById('mv-target-phone');
    var mvChangePhoneBtn = document.getElementById('mv-change-phone-btn');
    var mvSkipLink = document.getElementById('mv-skip-link');

    if (mvSkipLink) {
      mvSkipLink.setAttribute('href', '../Student/dashboard.html');
    }

    renderVerificationBadge(
      mvBadge,
      auth.mobileVerified ? 'verified' : (auth.verificationStatus || 'verification_required')
    );

    if (auth.mobileVerified) {
      showAlert(mvAlert, 'Your mobile number (' + (auth.phone || '+91 98765 43210') + ') is already verified.', 'success');
    }

    var candidatePhone = auth.phone || '';

    if (mvPhoneForm && mvPhoneInput) {
      mvPhoneForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(mvAlert);
        var raw = mvPhoneInput.value.trim();
        if (!isValidPhone(raw)) {
          renderVerificationBadge(mvBadge, 'failed');
          showAlert(mvAlert, 'Please enter a valid 10-digit mobile number.', 'error');
          return;
        }
        candidatePhone = normalizePhone(raw);
        var btn = document.getElementById('mv-send-otp-btn');
        setButtonLoading(btn, true, 'Send Verification OTP', 'Sending OTP...');
        renderVerificationBadge(mvBadge, 'in_progress');
        store.saveAuthState(Object.assign({}, store.getAuthState(), {
          phone: candidatePhone,
          verificationStatus: 'in_progress'
        }));

        setTimeout(function () {
          setButtonLoading(btn, false, 'Send Verification OTP', 'Sending OTP...');
          mvPhoneForm.classList.add('is-hidden');
          mvOtpForm.classList.remove('is-hidden');
          if (mvTargetLabel) mvTargetLabel.textContent = store.maskDestination(candidatePhone, 'phone');
          showAlert(mvAlert, 'OTP sent to ' + store.maskDestination(candidatePhone, 'phone') + '. Enter any 6 digits (000000 fails).', 'info');
          if (mvOtpInput) mvOtpInput.focus();
        }, 300);
      });
    }

    if (mvChangePhoneBtn) {
      mvChangePhoneBtn.addEventListener('click', function () {
        mvOtpForm.classList.add('is-hidden');
        mvPhoneForm.classList.remove('is-hidden');
        hideAlert(mvAlert);
      });
    }

    if (mvOtpForm && mvOtpInput) {
      mvOtpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(mvAlert);
        var code = mvOtpInput.value.replace(/\D/g, '');
        if (code.length !== 6) {
          showAlert(mvAlert, 'Please enter the 6-digit OTP.', 'error');
          return;
        }
        var btn = document.getElementById('mv-verify-btn');
        setButtonLoading(btn, true, 'Verify Mobile Number', 'Verifying...');

        setTimeout(function () {
          setButtonLoading(btn, false, 'Verify Mobile Number', 'Verifying...');
          if (code === '000000') {
            renderVerificationBadge(mvBadge, 'failed');
            store.saveAuthState(Object.assign({}, store.getAuthState(), {
              mobileVerified: false,
              verificationStatus: 'failed'
            }));
            showAlert(mvAlert, 'Invalid OTP. Mobile verification failed — please try again.', 'error');
            return;
          }

          renderVerificationBadge(mvBadge, 'verified');
          store.saveAuthState(Object.assign({}, store.getAuthState(), {
            phone: candidatePhone,
            mobileVerified: true,
            verificationStatus: 'verified'
          }));
          showAlert(mvAlert, 'Mobile number verified! Redirecting you to continue...', 'success');

          setTimeout(function () {
            window.location.href = redirectTarget;
          }, 600);
        }, 350);
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. FORGOT PASSWORD PAGE (Neutral message — never reveals registration)
     ------------------------------------------------------------------------ */
  if (pageType === 'forgot-password') {
    var fpForm = document.getElementById('forgot-password-form');
    var fpEmailInput = document.getElementById('forgot-email');
    var fpAlert = document.getElementById('forgot-alert');
    var fpSuccessBox = document.getElementById('forgot-success-box');

    if (fpForm && fpEmailInput) {
      fpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(fpAlert);
        var email = fpEmailInput.value.trim();
        if (!isValidEmail(email)) {
          showAlert(fpAlert, 'Please enter a valid email address.', 'error');
          return;
        }
        var btn = document.getElementById('forgot-submit-btn');
        setButtonLoading(btn, true, 'Send Recovery Link', 'Sending...');
        setTimeout(function () {
          setButtonLoading(btn, false, 'Send Recovery Link', 'Sending...');
          fpForm.classList.add('is-hidden');
          if (fpSuccessBox) fpSuccessBox.classList.remove('is-hidden');
        }, 300);
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. RESET PASSWORD PAGE
     ------------------------------------------------------------------------ */
  if (pageType === 'reset-password') {
    var rpForm = document.getElementById('reset-password-form');
    var rpAlert = document.getElementById('reset-alert');
    var rpSuccessBox = document.getElementById('reset-success-box');

    if (rpForm) {
      rpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlert(rpAlert);
        var p1 = document.getElementById('reset-new-password').value;
        var p2 = document.getElementById('reset-confirm-password').value;

        if (p1.length < 8) {
          showAlert(rpAlert, 'New password must be at least 8 characters.', 'error');
          return;
        }
        if (p1 !== p2) {
          showAlert(rpAlert, 'Passwords do not match. Please re-enter.', 'error');
          return;
        }

        var btn = document.getElementById('reset-submit-btn');
        setButtonLoading(btn, true, 'Update Password', 'Updating...');
        setTimeout(function () {
          setButtonLoading(btn, false, 'Update Password', 'Updating...');
          rpForm.classList.add('is-hidden');
          if (rpSuccessBox) rpSuccessBox.classList.remove('is-hidden');
        }, 300);
      });
    }
  }
})();
