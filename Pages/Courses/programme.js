/* ==========================================================================
   GAIN – The Commerce Institute | Screen 2: Programme & Subject Selection
   Route: programme.html?programme=[programme-slug]
   Purpose: Select year (if multi-year) and subject. No purchase flow here.
   ========================================================================== */

(function () {
  'use strict';

  var store = window.GainStore;
  if (!store) return;

  var params = new URLSearchParams(window.location.search);
  var requestedSlug = params.get('programme');
  var published = store.getPublishedProgrammes();
  var programme = requestedSlug
    ? store.getProgrammeBySlug(requestedSlug)
    : published[0] || null;

  var breadcrumbEl = document.getElementById('breadcrumb-programme');
  var levelBadgeEl = document.getElementById('programme-level-badge');
  var headingEl = document.getElementById('programme-heading');
  var descEl = document.getElementById('programme-desc');

  var yearWrapEl = document.getElementById('year-selector-wrap');
  var yearTabsEl = document.getElementById('year-tabs');
  var notFoundEl = document.getElementById('programme-not-found');
  var subjectsContainerEl = document.getElementById('subjects-container');

  var selectedYearId = 'all';

  if (!programme) {
    document.title = 'Programme Not Found | GAIN – The Commerce Institute';
    if (headingEl) headingEl.textContent = 'Programme unavailable';
    if (notFoundEl) notFoundEl.classList.remove('is-hidden');
    return;
  }

  document.title = programme.title + ' | GAIN – The Commerce Institute';
  if (breadcrumbEl) breadcrumbEl.textContent = programme.title;
  if (headingEl) headingEl.textContent = programme.title;
  if (descEl) {
    descEl.textContent =
      'Explore the subjects available in ' + programme.title + '. Select a subject to preview lessons and view purchase options.';
  }
  if (levelBadgeEl && programme.levelLabel) {
    levelBadgeEl.textContent = programme.levelLabel;
    levelBadgeEl.classList.remove('is-hidden');
  }

  var years = programme.years || [];

  function renderYearTabs() {
    if (!yearWrapEl || !yearTabsEl) return;
    if (years.length <= 1) {
      yearWrapEl.classList.add('is-hidden');
      return;
    }

    yearWrapEl.classList.remove('is-hidden');
    var html =
      '<button type="button" class="year-tab" data-year-id="all" aria-pressed="' +
      (selectedYearId === 'all' ? 'true' : 'false') +
      '">All Years</button>';

    years.forEach(function (yr) {
      html +=
        '<button type="button" class="year-tab" data-year-id="' +
        store.escapeHtml(yr.id) +
        '" aria-pressed="' +
        (selectedYearId === yr.id ? 'true' : 'false') +
        '">' +
        store.escapeHtml(yr.label) +
        '</button>';
    });

    yearTabsEl.innerHTML = html;
  }

  function renderSubjectCard(subject) {
    var modCount = (subject.modules || []).length;
    var modLabel = modCount + ' ' + (modCount === 1 ? 'Module' : 'Modules');
    var subjectHref =
      'subject.html?programme=' +
      encodeURIComponent(programme.slug) +
      '&subject=' +
      encodeURIComponent(subject.slug);

    return (
      '<article class="subject-card">' +
        '<h3 class="subject-card-title">' + store.escapeHtml(subject.title) + '</h3>' +
        (subject.description
          ? '<p class="subject-card-desc">' + store.escapeHtml(subject.description) + '</p>'
          : '<p class="subject-card-desc"></p>') +
        '<div class="subject-card-meta">' +
          (subject.teacherName ? '<span>Educator: ' + store.escapeHtml(subject.teacherName) + '</span>' : '') +
          '<span>' + store.escapeHtml(modLabel) + '</span>' +
        '</div>' +
        '<div class="subject-card-footer">' +
          '<a href="' + subjectHref + '" class="card-action-link">' +
            '<span>View Subject</span>' +
            '<svg class="btn-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M4 10h12M11 5l5 5-5 5"/>' +
            '</svg>' +
          '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderSubjects() {
    if (!subjectsContainerEl) return;
    renderYearTabs();

    var visibleYears =
      selectedYearId === 'all'
        ? years
        : years.filter(function (yr) { return yr.id === selectedYearId; });

    if (visibleYears.length === 0) {
      subjectsContainerEl.innerHTML =
        '<div class="state-box state-box--empty"><p class="state-copy">No subjects published for this selection yet.</p></div>';
      return;
    }

    var showYearHeading = years.length > 1;
    subjectsContainerEl.innerHTML = visibleYears
      .map(function (yr) {
        var cards = (yr.subjects || []).map(renderSubjectCard).join('');
        return (
          '<div class="year-group">' +
            (showYearHeading ? '<h2 class="year-group-heading">' + store.escapeHtml(yr.label) + '</h2>' : '') +
            '<div class="subjects-grid">' + cards + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  if (yearTabsEl) {
    yearTabsEl.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('[data-year-id]') : null;
      if (!btn) return;
      selectedYearId = btn.getAttribute('data-year-id');
      renderSubjects();
    });
  }

  renderSubjects();
})();
