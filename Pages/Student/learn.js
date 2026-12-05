/* ==========================================================================
   GAIN – The Commerce Institute | Protected Chapter Access Controller
   Enforces 6-step authorization flow & hierarchy rules before rendering content
   ========================================================================== */

(function () {
  'use strict';

  var store = window.GainStore;
  if (!store) return;

  var params = new URLSearchParams(window.location.search);
  var progSlug = params.get('programme');
  var subSlug = params.get('subject');
  var modId = params.get('module');
  var chapterId = params.get('chapter');

  var hierarchy = store.findChapterHierarchy(progSlug, subSlug, modId, chapterId);
  var titleEl = document.getElementById('learn-title');
  var subtitleEl = document.getElementById('learn-subtitle');
  var subjectCrumbEl = document.getElementById('learn-subject-crumb');
  var chapterCrumbEl = document.getElementById('learn-chapter-crumb');
  var gateEl = document.getElementById('learn-gate-container');
  var authorizedEl = document.getElementById('learn-authorized-view');

  if (!hierarchy) {
    if (titleEl) titleEl.textContent = 'Content not found';
    if (gateEl) {
      gateEl.classList.remove('is-hidden');
      gateEl.innerHTML =
        '<div class="locked-gate-card">' +
          '<h2 class="auth-title">Content not found or unpublished</h2>' +
          '<p class="auth-subtitle">The requested chapter could not be found or is not available.</p>' +
          '<div><a href="../Courses/courses.html" class="btn btn-primary btn-md-pad">Back to Courses</a></div>' +
        '</div>';
    }
    return;
  }

  var prog = hierarchy.programme;
  var sub = hierarchy.subject;
  var mod = hierarchy.module;
  var chapter = hierarchy.chapter;

  var subjectUrl =
    '../Courses/subject.html?programme=' +
    encodeURIComponent(prog.slug) +
    '&subject=' +
    encodeURIComponent(sub.slug);
  var currentReturnUrl =
    '../Student/learn.html?programme=' +
    encodeURIComponent(prog.slug) +
    '&subject=' +
    encodeURIComponent(sub.slug) +
    '&module=' +
    encodeURIComponent(mod.id) +
    '&chapter=' +
    encodeURIComponent(chapter.id);

  document.title = chapter.title + ' | GAIN';
  if (subjectCrumbEl) {
    subjectCrumbEl.textContent = sub.title;
    subjectCrumbEl.setAttribute('href', subjectUrl);
  }
  if (chapterCrumbEl) chapterCrumbEl.textContent = chapter.title;
  if (titleEl) titleEl.textContent = chapter.title;
  if (subtitleEl) {
    subtitleEl.textContent = prog.title + ' \u2022 ' + sub.title + ' \u2022 Module ' + mod.number + ': ' + mod.title;
  }

  var auth = store.getAuthState();
  var isFreePreview = chapter.isFreePreview === true;

  // Step 1: Guest -> Redirect to Login preserving exact chapter destination (unless free preview)
  if (!auth.isLoggedIn && !isFreePreview) {
    window.location.href = store.buildAuthUrl('login.html', currentReturnUrl);
    return;
  }

  // Step 2: Session Expired or Account Disabled
  if (auth.isLoggedIn && (auth.sessionExpired || auth.accountStatus === 'disabled')) {
    if (gateEl) {
      gateEl.classList.remove('is-hidden');
      gateEl.innerHTML =
        '<div class="locked-gate-card" role="alert">' +
          '<div class="locked-icon-circle locked-icon-circle--warn" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>' +
          '</div>' +
          '<h2 class="auth-title">' + (auth.accountStatus === 'disabled' ? 'Account restricted' : 'Session expired') + '</h2>' +
          '<p class="auth-subtitle">' +
            (auth.accountStatus === 'disabled'
              ? 'Your account is currently disabled or restricted. Please contact GAIN support.'
              : 'Your session has expired. Please sign in again to continue.') +
          '</p>' +
          '<div><a href="../Auth/login.html?reason=session_expired&redirect=' + encodeURIComponent(currentReturnUrl) + '" class="btn btn-primary btn-md-pad">Sign In Again</a></div>' +
        '</div>';
    }
    return;
  }

  // Step 3: Mobile Unverified (required for paid protected content)
  if (!isFreePreview && !auth.mobileVerified) {
    if (gateEl) {
      gateEl.classList.remove('is-hidden');
      gateEl.innerHTML =
        '<div class="locked-gate-card">' +
          '<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">' +
            '<div class="locked-icon-circle locked-icon-circle--warn" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>' +
            '</div>' +
            '<span class="status-badge status-badge--verification_required">Mobile Verification Required</span>' +
          '</div>' +
          '<h2 class="auth-title">Verify your mobile number to continue</h2>' +
          '<p class="auth-subtitle">Mobile verification is required before accessing protected paid chapters or checkout. Your chapter selection will be preserved.</p>' +
          '<div style="display:flex; flex-wrap:wrap; gap:10px;">' +
            '<a href="../Auth/mobile-verify.html?redirect=' + encodeURIComponent(currentReturnUrl) + '" class="btn btn-primary btn-md-pad">Verify Mobile</a>' +
            '<a href="' + subjectUrl + '" class="btn btn-secondary btn-md-pad">Back to Subject</a>' +
          '</div>' +
        '</div>';
    }
    return;
  }

  // Step 4: Entitlement Check (Never expose private video/PDF before entitlement succeeds)
  var entitled = isFreePreview || store.isItemOwned(chapter.id, sub.id, mod.id);

  if (!entitled) {
    var chPrice = store.formatInrFromPaise(chapter.pricePaise || 24900);
    var modPrice = store.formatInrFromPaise(mod.pricePaise);
    var subPrice = store.formatInrFromPaise(sub.completePricePaise);

    if (gateEl) {
      gateEl.classList.remove('is-hidden');
      gateEl.innerHTML =
        '<div class="locked-gate-card">' +
          '<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">' +
            '<div class="locked-icon-circle" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
            '</div>' +
            '<span class="status-badge status-badge--not_verified">Locked Chapter</span>' +
          '</div>' +
          '<h2 class="auth-title">This Chapter is not included in your current purchases.</h2>' +
          '<p class="auth-subtitle">' +
            '<strong>' + store.escapeHtml(chapter.title) + '</strong>' +
            (chapter.notesSummary ? ' &mdash; ' + store.escapeHtml(chapter.notesSummary) : '') +
          '</p>' +

          '<div class="unlock-options-list">' +
            '<div class="unlock-option-row">' +
              '<div><strong>Unlock this Chapter only</strong><span class="cart-item-sub">Grants access only to this chapter</span></div>' +
              '<button type="button" class="btn btn-secondary btn-md-pad" data-buy-item="chapter">' + store.escapeHtml(chPrice) + ' &bull; Buy Chapter</button>' +
            '</div>' +
            '<div class="unlock-option-row">' +
              '<div><strong>Unlock Module ' + mod.number + ': ' + store.escapeHtml(mod.title) + '</strong><span class="cart-item-sub">Includes all chapters in this module</span></div>' +
              '<button type="button" class="btn btn-secondary btn-md-pad" data-buy-item="module">' + store.escapeHtml(modPrice) + ' &bull; Buy Module</button>' +
            '</div>' +
            '<div class="unlock-option-row">' +
              '<div><strong>Unlock Complete Subject: ' + store.escapeHtml(sub.title) + '</strong><span class="cart-item-sub">Includes all modules &amp; chapters</span></div>' +
              '<button type="button" class="btn btn-primary btn-md-pad" data-buy-item="subject">' + store.escapeHtml(subPrice) + ' &bull; Buy Subject</button>' +
            '</div>' +
          '</div>' +

          '<div style="padding-top:6px;">' +
            '<a href="' + subjectUrl + '" class="auth-inline-link">&larr; Return to ' + store.escapeHtml(sub.title) + '</a>' +
          '</div>' +
        '</div>';

      gateEl.querySelectorAll('[data-buy-item]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var kind = btn.getAttribute('data-buy-item');
          var itemObj = null;
          if (kind === 'chapter') {
            itemObj = {
              itemId: chapter.id,
              type: 'chapter',
              subjectId: sub.id,
              moduleId: mod.id,
              programmeSlug: prog.slug,
              programmeTitle: prog.title,
              subjectSlug: sub.slug,
              subjectTitle: sub.title,
              label: sub.title + ' \u2014 ' + chapter.title,
              pricePaise: chapter.pricePaise || 24900
            };
          } else if (kind === 'module') {
            itemObj = {
              itemId: mod.id,
              type: 'module',
              subjectId: sub.id,
              programmeSlug: prog.slug,
              programmeTitle: prog.title,
              subjectSlug: sub.slug,
              subjectTitle: sub.title,
              label: sub.title + ' \u2014 Module ' + mod.number + ': ' + mod.title,
              pricePaise: mod.pricePaise
            };
          } else {
            itemObj = {
              itemId: sub.id,
              type: 'subject',
              subjectId: sub.id,
              programmeSlug: prog.slug,
              programmeTitle: prog.title,
              subjectSlug: sub.slug,
              subjectTitle: sub.title,
              label: sub.title,
              pricePaise: sub.completePricePaise
            };
          }
          store.addItemsToCart([itemObj]);
          window.location.href = '../Cart/cart.html';
        });
      });
    }
    return;
  }

  // Step 5: Authorized Learning Content View
  if (authorizedEl) authorizedEl.classList.remove('is-hidden');

  var badgeEl = document.getElementById('learn-access-badge');
  var durationEl = document.getElementById('learn-duration-label');
  var playerTitleEl = document.getElementById('learn-player-title');
  var playerNotesEl = document.getElementById('learn-player-notes');
  var pdfBtn = document.getElementById('learn-pdf-btn');
  var sidebarTreeEl = document.getElementById('learn-sidebar-tree');

  if (badgeEl) badgeEl.textContent = isFreePreview && !store.isItemOwned(chapter.id, sub.id, mod.id) ? 'Free Preview' : 'Entitled Access';
  if (durationEl && chapter.duration) durationEl.textContent = 'Duration: ' + chapter.duration;
  if (playerTitleEl) playerTitleEl.textContent = chapter.title;
  if (playerNotesEl) {
    playerNotesEl.textContent =
      chapter.notesSummary || 'Authorized video playback and study materials.';
  }
  if (pdfBtn) {
    pdfBtn.addEventListener('click', function () {
      pdfBtn.textContent = 'Signed PDF URL Verified (Demo)';
      pdfBtn.disabled = true;
    });
  }

  if (sidebarTreeEl) {
    sidebarTreeEl.innerHTML = (sub.modules || [])
      .map(function (m) {
        var rows = (m.lessons || [])
          .map(function (ch) {
            var unlocked = ch.isFreePreview === true || store.isItemOwned(ch.id, sub.id, m.id);
            var isCurrent = ch.id === chapter.id;
            var href =
              'learn.html?programme=' +
              encodeURIComponent(prog.slug) +
              '&subject=' +
              encodeURIComponent(sub.slug) +
              '&module=' +
              encodeURIComponent(m.id) +
              '&chapter=' +
              encodeURIComponent(ch.id);

            return (
              '<a href="' + href + '" class="sidebar-chapter-link' + (isCurrent ? ' is-active' : '') + '">' +
                '<span>' + store.escapeHtml(ch.title) + '</span>' +
                '<span class="' + (unlocked ? 'lesson-tag-preview' : 'lesson-tag-locked') + '">' +
                  (unlocked ? 'Unlocked' : 'Locked') +
                '</span>' +
              '</a>'
            );
          })
          .join('');

        return (
          '<div class="sidebar-module-group">' +
            '<div class="sidebar-module-title">Module ' + m.number + ': ' + store.escapeHtml(m.title) + '</div>' +
            '<div class="sidebar-chapter-list">' + rows + '</div>' +
          '</div>'
        );
      })
      .join('');
  }
})();
