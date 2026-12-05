/* ==========================================================================
   GAIN – The Commerce Institute | Screen 1: Programme Catalogue (/courses)
   ========================================================================== */

(function () {
  'use strict';

  var PAGE_SIZE = 6;

  var store = window.GainStore;
  if (!store) return;

  var searchInput = document.getElementById('catalogue-search-input');
  var clearSearchBtn = document.getElementById('clear-search-btn');
  var categoryListEl = document.getElementById('category-filter-list');
  var clearAllBtn = document.getElementById('clear-all-filters-btn');
  var resultSummaryEl = document.getElementById('catalogue-result-summary');

  var gridEl = document.getElementById('catalogue-grid');
  var loadingEl = document.getElementById('catalogue-loading');
  var emptyEl = document.getElementById('catalogue-empty');
  var emptyTitleEl = document.getElementById('empty-state-title');
  var emptyCopyEl = document.getElementById('empty-state-copy');
  var emptyResetBtn = document.getElementById('empty-reset-btn');
  var errorEl = document.getElementById('catalogue-error');
  var retryBtn = document.getElementById('retry-catalogue-btn');
  var paginationEl = document.getElementById('catalogue-pagination');
  var loadMoreBtn = document.getElementById('load-more-btn');

  var activeState = 'ready';
  var activeCategoryId = 'all';
  var searchQuery = '';
  var visibleLimit = PAGE_SIZE;

  function renderCategoryPills(categories) {
    if (!categoryListEl) return;

    var html =
      '<button type="button" class="category-pill" data-category-id="all" aria-pressed="' +
      (activeCategoryId === 'all' ? 'true' : 'false') +
      '">All</button>';

    categories.forEach(function (cat) {
      var pressed = activeCategoryId === cat.id ? 'true' : 'false';
      html +=
        '<button type="button" class="category-pill" data-category-id="' +
        store.escapeHtml(cat.id) +
        '" aria-pressed="' +
        pressed +
        '">' +
        store.escapeHtml(cat.name) +
        '</button>';
    });

    categoryListEl.innerHTML = html;
  }

  function updateFilterControls() {
    var hasSearch = searchQuery.trim().length > 0;
    var hasCategory = activeCategoryId !== 'all';
    if (clearSearchBtn) clearSearchBtn.classList.toggle('is-hidden', !hasSearch);
    if (clearAllBtn) clearAllBtn.classList.toggle('is-hidden', !(hasSearch || hasCategory));
  }

  function renderProgrammeCard(programme) {
    var subjectCount = store.countProgrammeSubjects(programme);
    var subjectText = subjectCount + ' ' + (subjectCount === 1 ? 'Subject' : 'Subjects');
    var targetHref = 'programme.html?programme=' + encodeURIComponent(programme.slug);

    return (
      '<article class="programme-card">' +
        '<div class="course-thumb-wrap">' +
          '<img src="' + store.escapeHtml(programme.thumbnailUrl) + '" alt="' + store.escapeHtml(programme.thumbnailAlt || programme.title) + '" class="course-thumb" loading="lazy">' +
          '<div class="course-thumb-fallback is-hidden">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>' +
            '</svg>' +
            '<span>Programme</span>' +
          '</div>' +
        '</div>' +

        '<div class="programme-card-meta">' +
          '<span class="level-badge">' + store.escapeHtml(programme.levelLabel) + '</span>' +
          '<span class="subject-count-text">' + store.escapeHtml(subjectText) + '</span>' +
        '</div>' +

        '<h2 class="programme-card-title">' + store.escapeHtml(programme.title) + '</h2>' +
        '<p class="programme-card-desc">' + store.escapeHtml(programme.shortDescription) + '</p>' +

        '<div class="programme-card-footer">' +
          '<a href="' + targetHref + '" class="card-action-link">' +
            '<span>View Programme</span>' +
            '<svg class="btn-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M4 10h12M11 5l5 5-5 5"/>' +
            '</svg>' +
          '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function attachThumbnailFallbacks() {
    if (!gridEl) return;
    gridEl.querySelectorAll('.course-thumb').forEach(function (img) {
      var fallback = img.nextElementSibling;
      if (!fallback) return;

      function showFallback() {
        img.classList.add('is-hidden');
        fallback.classList.remove('is-hidden');
      }

      if (!img.getAttribute('src') || (img.complete && img.naturalWidth === 0)) {
        showFallback();
        return;
      }
      img.addEventListener('error', showFallback);
    });
  }

  function filterProgrammes(published) {
    var query = searchQuery.trim().toLowerCase();
    return published.filter(function (prog) {
      if (activeCategoryId !== 'all' && prog.categoryId !== activeCategoryId) {
        return false;
      }
      if (!query) return true;
      var inTitle = (prog.title || '').toLowerCase().indexOf(query) !== -1;
      var inDesc = (prog.shortDescription || '').toLowerCase().indexOf(query) !== -1;
      return inTitle || inDesc;
    });
  }

  function render() {
    var published = store.getPublishedProgrammes();
    renderCategoryPills(store.getCategoriesForPublished());
    updateFilterControls();

    if (gridEl) gridEl.classList.add('is-hidden');
    if (loadingEl) loadingEl.classList.add('is-hidden');
    if (emptyEl) emptyEl.classList.add('is-hidden');
    if (errorEl) errorEl.classList.add('is-hidden');
    if (paginationEl) paginationEl.classList.add('is-hidden');

    if (activeState === 'loading') {
      if (loadingEl) loadingEl.classList.remove('is-hidden');
      if (resultSummaryEl) resultSummaryEl.textContent = 'Loading programmes\u2026';
      return;
    }

    if (activeState === 'error') {
      if (errorEl) errorEl.classList.remove('is-hidden');
      if (resultSummaryEl) resultSummaryEl.textContent = 'Unable to load programmes';
      return;
    }

    var matches = activeState === 'empty' ? [] : filterProgrammes(published);

    if (matches.length === 0) {
      var filtersActive = searchQuery.trim().length > 0 || activeCategoryId !== 'all';
      if (emptyTitleEl && emptyCopyEl && emptyResetBtn) {
        if (published.length === 0 || activeState === 'empty') {
          emptyTitleEl.textContent = 'No programmes available';
          emptyCopyEl.textContent = 'No published programmes are available right now. Please check back soon.';
          emptyResetBtn.classList.add('is-hidden');
        } else {
          emptyTitleEl.textContent = 'No courses found';
          emptyCopyEl.textContent = 'No courses found. Try a different search or clear your filters.';
          emptyResetBtn.classList.toggle('is-hidden', !filtersActive);
        }
      }
      if (emptyEl) emptyEl.classList.remove('is-hidden');
      if (resultSummaryEl) resultSummaryEl.textContent = '0 programmes';
      return;
    }

    var paged = matches.slice(0, visibleLimit);
    if (gridEl) {
      gridEl.innerHTML = paged.map(renderProgrammeCard).join('');
      attachThumbnailFallbacks();
      gridEl.classList.remove('is-hidden');
    }

    if (paginationEl) {
      paginationEl.classList.toggle('is-hidden', matches.length <= visibleLimit);
    }

    if (resultSummaryEl) {
      resultSummaryEl.textContent =
        matches.length + ' ' + (matches.length === 1 ? 'programme' : 'programmes') + ' available';
    }
  }

  function resetFilters() {
    searchQuery = '';
    activeCategoryId = 'all';
    visibleLimit = PAGE_SIZE;
    if (searchInput) searchInput.value = '';
    render();
  }

  window.setCatalogueState = function (state) {
    activeState = state;
    render();
  };

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value || '';
      visibleLimit = PAGE_SIZE;
      activeState = 'ready';
      render();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', function () {
      searchQuery = '';
      visibleLimit = PAGE_SIZE;
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      render();
    });
  }

  if (categoryListEl) {
    categoryListEl.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('[data-category-id]') : null;
      if (!btn) return;
      var id = btn.getAttribute('data-category-id');
      activeCategoryId = id === activeCategoryId && id !== 'all' ? 'all' : id;
      visibleLimit = PAGE_SIZE;
      activeState = 'ready';
      render();
    });
  }

  if (clearAllBtn) clearAllBtn.addEventListener('click', resetFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetFilters);

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
      visibleLimit += PAGE_SIZE;
      render();
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', function () {
      activeState = 'loading';
      render();
      setTimeout(function () {
        activeState = 'ready';
        render();
      }, 250);
    });
  }

  render();
})();
