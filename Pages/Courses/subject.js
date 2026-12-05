/* ==========================================================================
   GAIN – The Commerce Institute | Screen 3: Subject Details & Purchase Page
   Route: subject.html?programme=[programme-slug]&subject=[subject-slug]
   ========================================================================== */

(function () {
  'use strict';

  var store = window.GainStore;
  if (!store) return;

  var params = new URLSearchParams(window.location.search);
  var progSlug = params.get('programme');
  var subSlug = params.get('subject');

  var published = store.getPublishedProgrammes();
  var programme = progSlug ? store.getProgrammeBySlug(progSlug) : published[0] || null;
  var found = null;
  if (programme) {
    if (subSlug) {
      found = store.getSubjectInProgramme(programme, subSlug);
    } else if (programme.years && programme.years[0] && programme.years[0].subjects) {
      found = { year: programme.years[0], subject: programme.years[0].subjects[0] };
    }
  }

  var breadcrumbProgLink = document.getElementById('breadcrumb-programme-link');
  var breadcrumbSubEl = document.getElementById('breadcrumb-subject');
  var subjectHeadingEl = document.getElementById('subject-heading');
  var subjectSubtitleEl = document.getElementById('subject-subtitle');
  var subjectMetaRowEl = document.getElementById('subject-meta-row');

  var notFoundEl = document.getElementById('subject-not-found');
  var loadingEl = document.getElementById('subject-loading');
  var contentEl = document.getElementById('subject-content');

  var previewSectionEl = document.getElementById('free-preview-section');
  var previewLessonNameEl = document.getElementById('preview-lesson-name');
  var previewFrameEl = document.getElementById('preview-player-frame');

  var completeCardEl = document.getElementById('complete-subject-card');
  var completeNoteEl = document.getElementById('complete-subject-note');
  var completePriceEl = document.getElementById('complete-subject-price');
  var toggleCompleteBtn = document.getElementById('toggle-complete-btn');

  var accordionEl = document.getElementById('module-accordion');
  var curriculumInstructionEl = document.getElementById('curriculum-instruction');

  var summaryListEl = document.getElementById('summary-selection-list');
  var summaryTotalEl = document.getElementById('summary-total-price');
  var summaryHelperEl = document.getElementById('summary-helper-text');
  var continueBtn = document.getElementById('continue-to-cart-btn');

  var mobileBarEl = document.getElementById('mobile-purchase-bar');
  var mobileCountEl = document.getElementById('mobile-bar-count');
  var mobileTotalEl = document.getElementById('mobile-bar-total');
  var mobileContinueBtn = document.getElementById('mobile-continue-btn');

  if (!programme || !found || !found.subject) {
    document.title = 'Subject Not Found | GAIN – The Commerce Institute';
    if (subjectHeadingEl) subjectHeadingEl.textContent = 'Subject unavailable';
    if (notFoundEl) notFoundEl.classList.remove('is-hidden');
    return;
  }

  var year = found.year;
  var subject = found.subject;
  var modules = subject.modules || [];

  var viewState = 'ready'; // 'ready' | 'loading' | 'owned'
  var selectComplete = false;
  var selectedModuleIds = {};
  var expandedModules = {};
  if (modules[0]) expandedModules[modules[0].id] = true; // First module expanded by default

  // Find explicitly approved free preview lesson (only first approved preview)
  function getApprovedPreviewLesson() {
    for (var i = 0; i < modules.length; i += 1) {
      var lessons = modules[i].lessons || [];
      for (var j = 0; j < lessons.length; j += 1) {
        if (lessons[j].isFreePreview === true) {
          return { module: modules[i], lesson: lessons[j] };
        }
      }
    }
    return null;
  }

  var previewData = getApprovedPreviewLesson();
  var activePreviewStarted = false;

  function isSubjectOwned() {
    return viewState === 'owned' || store.isItemOwned(subject.id, subject.id);
  }

  function renderHeader() {
    document.title = subject.title + ' — ' + programme.title + ' | GAIN';
    if (breadcrumbProgLink) {
      breadcrumbProgLink.textContent = programme.title;
      breadcrumbProgLink.setAttribute('href', 'programme.html?programme=' + encodeURIComponent(programme.slug));
    }
    if (breadcrumbSubEl) breadcrumbSubEl.textContent = subject.title;
    if (subjectHeadingEl) subjectHeadingEl.textContent = subject.title;
    if (subjectSubtitleEl) {
      subjectSubtitleEl.textContent =
        programme.title +
        (year && year.label ? ' \u00B7 ' + year.label : '') +
        (subject.description ? ' \u2014 ' + subject.description : '');
    }

    if (subjectMetaRowEl) {
      var parts = [];
      if (subject.teacherName) {
        parts.push('<span>Educator: <strong>' + store.escapeHtml(subject.teacherName) + '</strong></span>');
      }
      parts.push('<span>Modules: <strong>' + modules.length + '</strong></span>');
      parts.push(
        '<span>Complete Subject: <strong>' +
          store.escapeHtml(store.formatInrFromPaise(subject.completePricePaise)) +
          '</strong></span>'
      );
      if (isSubjectOwned()) {
        parts.push('<span class="owned-pill">Owned &bull; Access Unlocked</span>');
      }
      subjectMetaRowEl.innerHTML = parts.join('');
    }
  }

  function renderPreviewPlayer() {
    if (!previewSectionEl || !previewFrameEl) return;
    if (!previewData) {
      previewSectionEl.classList.add('is-hidden');
      return;
    }

    previewSectionEl.classList.remove('is-hidden');
    if (previewLessonNameEl) {
      previewLessonNameEl.textContent =
        previewData.lesson.title +
        (previewData.lesson.duration ? ' \u00B7 ' + previewData.lesson.duration : '');
    }

    if (previewData.lesson.youtubeId) {
      previewFrameEl.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' +
        encodeURIComponent(previewData.lesson.youtubeId) +
        '?rel=0" title="' +
        store.escapeHtml(previewData.lesson.title) +
        '" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
      return;
    }

    if (activePreviewStarted) {
      previewFrameEl.innerHTML =
        '<div class="preview-ready-card">' +
          '<span class="preview-badge">Playing Free Preview</span>' +
          '<p class="preview-player-title">' + store.escapeHtml(previewData.lesson.title) + '</p>' +
          '<p class="preview-player-note">Demo preview active (' +
          store.escapeHtml(previewData.lesson.duration || 'Sample') +
          '). In production, this embeds the admin-approved public YouTube preview video without autoplay.</p>' +
        '</div>';
      return;
    }

    previewFrameEl.innerHTML =
      '<div class="preview-ready-card">' +
        '<button id="start-preview-btn" type="button" class="preview-play-btn" aria-label="Play free preview lesson">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' +
        '</button>' +
        '<p class="preview-player-title">' + store.escapeHtml(previewData.lesson.title) + '</p>' +
        '<p class="preview-player-note">Preview of the teaching style and lesson content &bull; Click to watch free preview</p>' +
      '</div>';

    var startBtn = document.getElementById('start-preview-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        activePreviewStarted = true;
        renderPreviewPlayer();
      });
    }
  }

  function renderCompleteOption() {
    var owned = isSubjectOwned();
    if (completePriceEl) {
      completePriceEl.textContent = store.formatInrFromPaise(subject.completePricePaise);
    }
    if (completeNoteEl) {
      completeNoteEl.textContent =
        'Includes all ' + modules.length + ' ' + (modules.length === 1 ? 'module' : 'modules') + ' and lessons';
    }

    if (!completeCardEl || !toggleCompleteBtn) return;

    if (owned) {
      completeCardEl.classList.add('is-selected');
      toggleCompleteBtn.textContent = 'Continue Learning';
      toggleCompleteBtn.className = 'btn btn-primary btn-md-pad';
      return;
    }

    completeCardEl.classList.toggle('is-selected', selectComplete);
    toggleCompleteBtn.textContent = selectComplete ? 'Selected (Complete Subject)' : 'Buy Complete Subject';
    toggleCompleteBtn.setAttribute('aria-pressed', String(selectComplete));
  }

  function renderModuleAccordion() {
    if (!accordionEl) return;
    var ownedSubject = isSubjectOwned();

    if (curriculumInstructionEl) {
      curriculumInstructionEl.textContent = ownedSubject
        ? 'You own this subject. All modules and lessons are unlocked.'
        : 'Select modules to purchase individually, or choose the complete subject.';
    }

    accordionEl.innerHTML = modules
      .map(function (mod) {
        var lessons = mod.lessons || [];
        var lessonCountText = lessons.length + ' ' + (lessons.length === 1 ? 'lesson' : 'lessons');
        var isExpanded = Boolean(expandedModules[mod.id]);
        var modOwned = ownedSubject || store.isItemOwned(mod.id, subject.id);
        var isSelected = !ownedSubject && !selectComplete && Boolean(selectedModuleIds[mod.id]);

        var lessonsMarkup = lessons
          .map(function (les) {
            var chapterHref =
              '../Student/learn.html?programme=' +
              encodeURIComponent(programme.slug) +
              '&subject=' +
              encodeURIComponent(subject.slug) +
              '&module=' +
              encodeURIComponent(mod.id) +
              '&chapter=' +
              encodeURIComponent(les.id);
            var unlocked = modOwned || store.isItemOwned(les.id, subject.id, mod.id) || les.isFreePreview === true;
            var statusIcon = unlocked
              ? '<svg class="lesson-status-icon lesson-status-icon--preview" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
              : '<svg class="lesson-status-icon lesson-status-icon--locked" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

            var statusControl = '';
            if (modOwned || store.isItemOwned(les.id, subject.id, mod.id)) {
              statusControl =
                '<span class="lesson-tag-preview">Unlocked</span>' +
                '<a href="' + chapterHref + '" class="lesson-preview-btn">Open</a>';
            } else if (les.isFreePreview) {
              statusControl =
                '<span class="lesson-tag-preview">Free preview</span>' +
                '<button type="button" class="lesson-preview-btn" data-play-preview="true">Watch</button>';
            } else {
              statusControl =
                '<span class="lesson-tag-locked">Locked</span>' +
                '<a href="' + chapterHref + '" class="lesson-preview-btn">Open Chapter</a>';
            }

            return (
              '<li class="lesson-row">' +
                '<div class="lesson-left">' +
                  statusIcon +
                  '<a href="' + chapterHref + '" class="lesson-title" style="text-decoration:none;">' + store.escapeHtml(les.title) + '</a>' +
                '</div>' +
                '<div class="lesson-right">' +
                  (les.duration ? '<span class="lesson-duration">' + store.escapeHtml(les.duration) + '</span>' : '') +
                  statusControl +
                '</div>' +
              '</li>'
            );
          })
          .join('');

        var selectControl = modOwned
          ? '<span class="owned-pill">Owned</span>'
          : '<input type="checkbox" class="module-checkbox" data-select-module="' +
            store.escapeHtml(mod.id) +
            '" aria-label="Select Module ' +
            mod.number +
            ': ' +
            store.escapeHtml(mod.title) +
            '" ' +
            (isSelected ? 'checked' : '') +
            '>';

        return (
          '<article class="module-item' + (isSelected ? ' is-selected' : '') + '">' +
            '<div class="module-row-header">' +
              '<div class="module-select-wrap">' +
                selectControl +
                '<div class="module-title-block">' +
                  '<span class="module-title-text">Module ' + mod.number + ' &mdash; ' + store.escapeHtml(mod.title) + '</span>' +
                  '<span class="module-meta-text">' + store.escapeHtml(lessonCountText) + '</span>' +
                '</div>' +
              '</div>' +

              '<div class="module-right-controls">' +
                '<span class="module-price">' + store.escapeHtml(store.formatInrFromPaise(mod.pricePaise)) + '</span>' +
                '<button type="button" class="module-expand-btn" data-toggle-module="' +
                  store.escapeHtml(mod.id) +
                  '" aria-expanded="' +
                  String(isExpanded) +
                  '" aria-controls="lessons-' +
                  store.escapeHtml(mod.id) +
                  '">' +
                  '<span>' + (isExpanded ? 'Hide' : 'Lessons') + '</span>' +
                  '<svg class="chevron-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 7 5 5 5-5"/></svg>' +
                '</button>' +
              '</div>' +
            '</div>' +

            '<div id="lessons-' + store.escapeHtml(mod.id) + '" class="module-lessons' + (isExpanded ? '' : ' is-hidden') + '">' +
              '<ul class="lesson-list">' + lessonsMarkup + '</ul>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function getSelectedPurchaseItems() {
    var ownedSubject = isSubjectOwned();
    if (ownedSubject) return [];

    if (selectComplete) {
      return [
        {
          itemId: subject.id,
          type: 'subject',
          subjectId: subject.id,
          programmeSlug: programme.slug,
          programmeTitle: programme.title,
          subjectSlug: subject.slug,
          subjectTitle: subject.title,
          label: subject.title,
          pricePaise: subject.completePricePaise
        }
      ];
    }

    var list = [];
    modules.forEach(function (mod) {
      if (selectedModuleIds[mod.id] && !store.isItemOwned(mod.id, subject.id)) {
        list.push({
          itemId: mod.id,
          type: 'module',
          subjectId: subject.id,
          programmeSlug: programme.slug,
          programmeTitle: programme.title,
          subjectSlug: subject.slug,
          subjectTitle: subject.title,
          label: subject.title + ' \u2014 Module ' + mod.number + ': ' + mod.title,
          pricePaise: mod.pricePaise
        });
      }
    });
    return list;
  }

  function renderSummary() {
    var ownedSubject = isSubjectOwned();
    var selected = getSelectedPurchaseItems();
    var totalPaise = selected.reduce(function (sum, item) {
      return sum + (item.pricePaise || 0);
    }, 0);

    if (ownedSubject) {
      if (summaryListEl) {
        summaryListEl.innerHTML =
          '<div class="summary-item"><span class="summary-item-name">' +
          store.escapeHtml(subject.title) +
          ' (Complete Subject)</span><span class="summary-item-price">Owned</span></div>';
      }
      if (summaryTotalEl) summaryTotalEl.textContent = 'Unlocked';
      if (summaryHelperEl) summaryHelperEl.textContent = 'You already own this subject. Open your lessons anytime.';
      if (continueBtn) {
        continueBtn.textContent = 'Continue Learning';
        continueBtn.disabled = false;
      }
      if (mobileBarEl) mobileBarEl.classList.remove('is-hidden');
      if (mobileCountEl) mobileCountEl.textContent = 'Already owned';
      if (mobileTotalEl) mobileTotalEl.textContent = 'Unlocked';
      if (mobileContinueBtn) {
        mobileContinueBtn.textContent = 'Continue Learning';
        mobileContinueBtn.disabled = false;
      }
      return;
    }

    if (summaryListEl) {
      if (selected.length === 0) {
        summaryListEl.innerHTML = '<p>No items selected yet.</p>';
      } else {
        summaryListEl.innerHTML = selected
          .map(function (item) {
            return (
              '<div class="summary-item">' +
                '<span class="summary-item-name">' + store.escapeHtml(item.label) + '</span>' +
                '<span class="summary-item-price">' + store.escapeHtml(store.formatInrFromPaise(item.pricePaise)) + '</span>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    var formattedTotal = store.formatInrFromPaise(totalPaise);
    if (summaryTotalEl) summaryTotalEl.textContent = formattedTotal;

    var countText =
      selected.length === 0
        ? '0 items selected'
        : selected.length + ' ' + (selected.length === 1 ? 'item' : 'items') + ' selected';

    if (summaryHelperEl) {
      summaryHelperEl.textContent =
        selected.length === 0
          ? 'Select the complete subject or one or more modules to continue.'
          : selectComplete
            ? 'Complete subject includes all ' + modules.length + ' modules.'
            : countText + '. You can add more modules or switch to the complete subject anytime.';
    }

    if (continueBtn) {
      continueBtn.textContent = 'Continue to Cart';
      continueBtn.disabled = selected.length === 0;
    }

    if (mobileBarEl) mobileBarEl.classList.remove('is-hidden');
    if (mobileCountEl) mobileCountEl.textContent = countText;
    if (mobileTotalEl) mobileTotalEl.textContent = formattedTotal;
    if (mobileContinueBtn) {
      mobileContinueBtn.textContent = 'Continue to Cart';
      mobileContinueBtn.disabled = selected.length === 0;
    }
  }

  function renderAll() {
    if (loadingEl) loadingEl.classList.toggle('is-hidden', viewState !== 'loading');
    if (contentEl) contentEl.classList.toggle('is-hidden', viewState === 'loading');
    if (mobileBarEl && viewState === 'loading') mobileBarEl.classList.add('is-hidden');

    if (viewState === 'loading') return;

    renderHeader();
    renderPreviewPlayer();
    renderCompleteOption();
    renderModuleAccordion();
    renderSummary();
  }

  function handleContinueToCart() {
    if (isSubjectOwned()) {
      var firstMod = modules[0];
      var firstCh = firstMod && firstMod.lessons && firstMod.lessons[0];
      window.location.href =
        '../Student/learn.html?programme=' +
        encodeURIComponent(programme.slug) +
        '&subject=' +
        encodeURIComponent(subject.slug) +
        (firstMod ? '&module=' + encodeURIComponent(firstMod.id) : '') +
        (firstCh ? '&chapter=' + encodeURIComponent(firstCh.id) : '');
      return;
    }
    var selected = getSelectedPurchaseItems();
    if (selected.length === 0) return;
    store.addItemsToCart(selected);
    window.location.href = '../Cart/cart.html';
  }

  if (toggleCompleteBtn) {
    toggleCompleteBtn.addEventListener('click', function () {
      if (isSubjectOwned()) {
        handleContinueToCart();
        return;
      }
      selectComplete = !selectComplete;
      if (selectComplete) {
        selectedModuleIds = {};
      }
      renderCompleteOption();
      renderModuleAccordion();
      renderSummary();
    });
  }

  if (accordionEl) {
    accordionEl.addEventListener('change', function (event) {
      var checkbox = event.target.closest ? event.target.closest('[data-select-module]') : null;
      if (!checkbox) return;
      var modId = checkbox.getAttribute('data-select-module');
      if (checkbox.checked) {
        selectComplete = false;
        selectedModuleIds[modId] = true;
      } else {
        delete selectedModuleIds[modId];
      }
      renderCompleteOption();
      renderModuleAccordion();
      renderSummary();
    });

    accordionEl.addEventListener('click', function (event) {
      var expandBtn = event.target.closest ? event.target.closest('[data-toggle-module]') : null;
      if (expandBtn) {
        var modId = expandBtn.getAttribute('data-toggle-module');
        expandedModules[modId] = !expandedModules[modId];
        renderModuleAccordion();
        return;
      }

      var previewBtn = event.target.closest ? event.target.closest('[data-play-preview]') : null;
      if (previewBtn && previewSectionEl) {
        activePreviewStarted = true;
        renderPreviewPlayer();
        previewSectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  if (continueBtn) continueBtn.addEventListener('click', handleContinueToCart);
  if (mobileContinueBtn) mobileContinueBtn.addEventListener('click', handleContinueToCart);

  window.setSubjectState = function (nextState) {
    viewState = nextState;
    renderAll();
  };

  renderAll();
})();
