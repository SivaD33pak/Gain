/* ==========================================================================
   GAIN – The Commerce Institute | Course Catalogue Interactions & Data Adapter
   Aligns with Linear P4 (Course Catalogue) & P5 (Public Hierarchy Preview):
   - Displays published, non-archived programmes only
   - Dynamic admin-managed category filtering + title/description search
   - No price filtering or price sorting
   - Programme & Year are organizational (no price); Subject, Module & Chapter
     are purchasable levels with configured INR prices (stored in paise)
   - Public hierarchy explorer exposes Programme -> Year -> Subject -> Module
     with chapter counts only (chapter titles/content remain protected)
   ========================================================================== */

(function () {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInrFromPaise(paise) {
    if (typeof paise !== 'number' || !isFinite(paise) || paise <= 0) {
      return '';
    }
    var rupees = Math.round(paise / 100);
    return '\u20B9' + rupees.toLocaleString('en-IN');
  }

  /* ------------------------------------------------------------------------
     1. Preview Data Adapter (Supabase Schema Shape)
     In production (Next.js + Supabase), replace these datasets with queries
     against categories, programmes, years, subjects, modules & purchasable_items.
     ------------------------------------------------------------------------ */
  var ADMIN_CATEGORIES = [
    { id: 'cat-higher-secondary', name: '+1 & +2 Commerce', slug: 'higher-secondary-commerce' },
    { id: 'cat-bcom-fyugp', name: 'B.Com (FYUGP)', slug: 'bcom-fyugp' },
    { id: 'cat-bba', name: 'BBA Commerce', slug: 'bba-commerce' },
    { id: 'cat-tax-law', name: 'Taxation & Law', slug: 'taxation-and-law' },
    { id: 'cat-unused-draft', name: 'Archived Draft Category', slug: 'archived-draft' }
  ];

  var PROGRAMME_RECORDS = [
    {
      id: 'prog-bcom-fyugp',
      slug: 'bcom-kerala-university-fyugp',
      title: 'B.Com (Kerala University FYUGP)',
      short_description:
        'Semester-wise undergraduate commerce programme covering Financial Accounting, Corporate Law, and Income Tax with structured recorded lessons.',
      thumbnail_url:
        'https://lh3.googleusercontent.com/aida/ALJJyrC_xqaS0nHyBn9pHUpwFfP0Cmy-9I8i4Dl69AnHwHF6EKnnOAzCrGLew9h9d1kjlE-ZtwGMUOvpYEeVbSOG9UihIv1KbjBc2y9RPFBxc-Roxw_Tw3ummwVvoHk7Y8X1h4j2pQuhC38G1F--KTLqhIQVxO_PduZB0xKuPSwtHqLolBevGjZcl4Pd1IUbLj4zMfESPhCy-OxiAc6keoQpPOkddoofBsf9zEPakFCqjai6VXSMHGW0EkV2nO4',
      thumbnail_alt: 'Commerce textbooks and calculator on a study desk',
      category_ids: ['cat-bcom-fyugp', 'cat-tax-law'],
      is_published: true,
      is_archived: false,
      display_order: 1,
      years: [
        {
          id: 'yr-bcom-1',
          title: 'Year 1 (Semesters 1 & 2)',
          subjects: [
            {
              id: 'sub-fin-acc',
              title: 'Financial Accounting Fundamentals',
              classification: 'compulsory',
              price_paise: 249900,
              modules: [
                { id: 'mod-fa-1', title: 'Accounting Principles & Double-Entry System', price_paise: 99900, chapter_count: 5, min_chapter_price_paise: 29900 },
                { id: 'mod-fa-2', title: 'Trial Balance, Depreciation & Final Accounts', price_paise: 129900, chapter_count: 6, min_chapter_price_paise: 29900 }
              ]
            },
            {
              id: 'sub-corp-law',
              title: 'Corporate & Business Law',
              classification: 'compulsory',
              price_paise: 199900,
              modules: [
                { id: 'mod-cl-1', title: 'Indian Contract Act Essentials', price_paise: 89900, chapter_count: 4, min_chapter_price_paise: 24900 },
                { id: 'mod-cl-2', title: 'Company Formation & Statutory Frameworks', price_paise: 109900, chapter_count: 5, min_chapter_price_paise: 24900 }
              ]
            }
          ]
        },
        {
          id: 'yr-bcom-2',
          title: 'Year 2 (Semesters 3 & 4)',
          subjects: [
            {
              id: 'sub-income-tax',
              title: 'Fundamentals of Income Tax',
              classification: 'elective',
              price_paise: 299900,
              modules: [
                { id: 'mod-it-1', title: 'Residential Status & Heads of Income', price_paise: 149900, chapter_count: 6, min_chapter_price_paise: 34900 },
                { id: 'mod-it-2', title: 'Deductions & Tax Computation Practice', price_paise: 149900, chapter_count: 5, min_chapter_price_paise: 34900 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-plus-one-commerce',
      slug: 'plus-one-commerce-foundation',
      title: '+1 Commerce Foundation (State & CBSE)',
      short_description:
        'Class from the base for Higher Secondary first-year students: journal entries, ledgers, BRS, and financial statements explained step by step.',
      thumbnail_url:
        'https://lh3.googleusercontent.com/aida/ALJJyrDiwP398xkyetqx80zoVWmFQPhcs-Ffm3AJGd6c3iKsE8Ndpsu6_BsW5tWFDGOJ0aBmGQpYOcIHDzXm-9FMl3VLKyd5cRcwaK6iTb3b8gBmaRamnCIO64G4V44m7Fp0QRBlr1rgvinYJVCkcjaBjtGiux548V0snImKIiXDKYuTPiGCIObfgPnghRUE05M3CFX_JZD0QsL-WBIybdNBVTzLHXO0qwf5T44yb3B79BVcuuf39H2XeEw4x30GTtqOPA',
      thumbnail_alt: 'Laptop with study notes on a commerce desk',
      category_ids: ['cat-higher-secondary'],
      is_published: true,
      is_archived: false,
      display_order: 2,
      years: [
        {
          id: 'yr-plus1',
          title: 'Class 11 (+1 Commerce)',
          subjects: [
            {
              id: 'sub-p1-acc',
              title: 'Accountancy — Part I & II',
              classification: 'compulsory',
              price_paise: 199900,
              modules: [
                { id: 'mod-p1-1', title: 'Accounting Equation & Journal Entries', price_paise: 79900, chapter_count: 5, min_chapter_price_paise: 19900 },
                { id: 'mod-p1-2', title: 'Ledger, Cash Book & Bank Reconciliation', price_paise: 99900, chapter_count: 6, min_chapter_price_paise: 19900 }
              ]
            },
            {
              id: 'sub-p1-bs',
              title: 'Business Studies Core Concepts',
              classification: 'compulsory',
              price_paise: 149900,
              modules: [
                { id: 'mod-p1-bs-1', title: 'Forms of Business Organisation', price_paise: 74900, chapter_count: 4, min_chapter_price_paise: 19900 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-plus-two-commerce',
      slug: 'plus-two-commerce-board-prep',
      title: '+2 Commerce Board & Exam Preparation',
      short_description:
        'Focused recorded modules covering Partnership Accounts, Company Accounts, Ratio Analysis, and previous-year question walkthroughs.',
      thumbnail_url:
        'https://lh3.googleusercontent.com/aida/ALJJyrDtPVR4C9dIL8RI7NjwklQA3LEyRiuKWdJ1wvLLzFjlX7dnbw1DRh5DVsAf0b1o1ErkST3RyZfgo9bg_aARdlzNtlv_hupprPeE-SpyFjK36yJyF6-3d3qRmek47JbLQkESV0UTPOBsBQh5bSjb0sceWBSeRkec9Ukm0iyU9BfX5Yz1eA7c9hxFTmMHcOuhJb85GCkrmS-pBy78KxfnkHfHQrHl3wr0tuZilHsNtOhZhrGSOn9S0zeTm2R-N5Q',
      thumbnail_alt: 'Open business law textbook on a sunlit desk',
      category_ids: ['cat-higher-secondary'],
      is_published: true,
      is_archived: false,
      display_order: 3,
      years: [
        {
          id: 'yr-plus2',
          title: 'Class 12 (+2 Commerce)',
          subjects: [
            {
              id: 'sub-p2-acc',
              title: 'Partnership & Company Accounting',
              classification: 'compulsory',
              price_paise: 229900,
              modules: [
                { id: 'mod-p2-1', title: 'Partnership Admission, Retirement & Dissolution', price_paise: 119900, chapter_count: 5, min_chapter_price_paise: 24900 },
                { id: 'mod-p2-2', title: 'Share Capital, Debentures & Cash Flow', price_paise: 119900, chapter_count: 5, min_chapter_price_paise: 24900 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-bba-calicut-mg',
      slug: 'bba-commerce-calicut-mg-university',
      title: 'BBA Management & Accounting (Calicut & MG)',
      short_description:
        'Structured BBA core papers on Cost Accounting, Management Accounting, and Business Regulations tailored for university semester exams.',
      thumbnail_url:
        'https://lh3.googleusercontent.com/aida/ALJJyrDtPVR4C9dIL8RI7NjwklQA3LEyRiuKWdJ1wvLLzFjlX7dnbw1DRh5DVsAf0b1o1ErkST3RyZfgo9bg_aARdlzNtlv_hupprPeE-SpyFjK36yJyF6-3d3qRmek47JbLQkESV0UTPOBsBQh5bSjb0sceWBSeRkec9Ukm0iyU9BfX5Yz1eA7c9hxFTmMHcOuhJb85GCkrmS-pBy78KxfnkHfHQrHl3wr0tuZilHsNtOhZhrGSOn9S0zeTm2R-N5Q',
      thumbnail_alt: 'Business management and law study books',
      category_ids: ['cat-bba', 'cat-tax-law'],
      is_published: true,
      is_archived: false,
      display_order: 4,
      years: [
        {
          id: 'yr-bba-1',
          title: 'Year 1 & Year 2 Core Papers',
          subjects: [
            {
              id: 'sub-bba-cost',
              title: 'Cost & Management Accounting',
              classification: 'compulsory',
              price_paise: 219900,
              modules: [
                { id: 'mod-bba-1', title: 'Cost Sheet, Material & Labour Control', price_paise: 109900, chapter_count: 4, min_chapter_price_paise: 29900 },
                { id: 'mod-bba-2', title: 'Standard Costing & Marginal Costing', price_paise: 119900, chapter_count: 5, min_chapter_price_paise: 29900 }
              ]
            },
            {
              id: 'sub-bba-reg',
              title: 'Business Regulatory Framework',
              classification: 'elective',
              price_paise: 179900,
              modules: [
                { id: 'mod-bba-reg-1', title: 'Sale of Goods & Consumer Protection', price_paise: 89900, chapter_count: 4, min_chapter_price_paise: 24900 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-unpublished-draft',
      slug: 'unpublished-ca-foundation-draft',
      title: 'Unpublished Draft Programme (Must Not Appear)',
      short_description: 'Internal draft excluded by P4 published-only visibility rule.',
      thumbnail_url: '',
      thumbnail_alt: '',
      category_ids: ['cat-unused-draft'],
      is_published: false,
      is_archived: false,
      display_order: 99,
      years: []
    }
  ];

  /* ------------------------------------------------------------------------
     2. DOM References & State
     ------------------------------------------------------------------------ */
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

  var modalBackdrop = document.getElementById('hierarchy-modal-backdrop');
  var modalDialog = document.getElementById('hierarchy-dialog');
  var modalCategory = document.getElementById('hierarchy-dialog-category');
  var modalTitle = document.getElementById('hierarchy-dialog-title');
  var modalDesc = document.getElementById('hierarchy-dialog-desc');
  var modalTree = document.getElementById('hierarchy-tree-container');
  var modalCta = document.getElementById('hierarchy-dialog-cta');
  var modalCloseBtn = document.getElementById('hierarchy-dialog-close');
  var modalDoneBtn = document.getElementById('hierarchy-dialog-done');

  var activeState = 'ready';
  var activeCategoryId = 'all';
  var searchQuery = '';
  var lastFocusedTrigger = null;

  function getPublishedProgrammes() {
    return PROGRAMME_RECORDS
      .filter(function (prog) {
        return prog.is_published === true && prog.is_archived !== true;
      })
      .sort(function (a, b) {
        return (a.display_order || 0) - (b.display_order || 0);
      });
  }

  function getAvailableCategories(publishedProgrammes) {
    var activeCatMap = {};
    publishedProgrammes.forEach(function (prog) {
      (prog.category_ids || []).forEach(function (catId) {
        activeCatMap[catId] = true;
      });
    });

    return ADMIN_CATEGORIES.filter(function (cat) {
      return Boolean(activeCatMap[cat.id]);
    });
  }

  function getCategoryNames(categoryIds) {
    var lookup = {};
    ADMIN_CATEGORIES.forEach(function (c) {
      lookup[c.id] = c.name;
    });
    return (categoryIds || [])
      .map(function (id) { return lookup[id]; })
      .filter(Boolean);
  }

  function computeProgrammeStats(programme) {
    var years = programme.years || [];
    var subjectCount = 0;
    var moduleCount = 0;
    var chapterCount = 0;
    var minPurchasablePaise = Infinity;

    years.forEach(function (year) {
      var subjects = year.subjects || [];
      subjectCount += subjects.length;
      subjects.forEach(function (sub) {
        if (typeof sub.price_paise === 'number' && sub.price_paise > 0) {
          minPurchasablePaise = Math.min(minPurchasablePaise, sub.price_paise);
        }
        var modules = sub.modules || [];
        moduleCount += modules.length;
        modules.forEach(function (mod) {
          if (typeof mod.price_paise === 'number' && mod.price_paise > 0) {
            minPurchasablePaise = Math.min(minPurchasablePaise, mod.price_paise);
          }
          if (typeof mod.min_chapter_price_paise === 'number' && mod.min_chapter_price_paise > 0) {
            minPurchasablePaise = Math.min(minPurchasablePaise, mod.min_chapter_price_paise);
          }
          chapterCount += mod.chapter_count || 0;
        });
      });
    });

    return {
      yearCount: years.length,
      subjectCount: subjectCount,
      moduleCount: moduleCount,
      chapterCount: chapterCount,
      startingItemPrice: isFinite(minPurchasablePaise) ? formatInrFromPaise(minPurchasablePaise) : ''
    };
  }

  /* ------------------------------------------------------------------------
     3. Category Pills & Search Controls
     ------------------------------------------------------------------------ */
  function renderCategoryPills(categories) {
    if (!categoryListEl) return;

    var pillsMarkup =
      '<button type="button" class="category-pill" data-category-id="all" aria-pressed="' +
      (activeCategoryId === 'all' ? 'true' : 'false') +
      '">All Programmes</button>';

    categories.forEach(function (cat) {
      var isPressed = activeCategoryId === cat.id ? 'true' : 'false';
      pillsMarkup +=
        '<button type="button" class="category-pill" data-category-id="' +
        escapeHtml(cat.id) +
        '" aria-pressed="' +
        isPressed +
        '">' +
        escapeHtml(cat.name) +
        '</button>';
    });

    categoryListEl.innerHTML = pillsMarkup;
  }

  function updateToolbarControls() {
    var hasSearch = searchQuery.trim().length > 0;
    var hasCategory = activeCategoryId !== 'all';

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('is-hidden', !hasSearch);
    }
    if (clearAllBtn) {
      clearAllBtn.classList.toggle('is-hidden', !(hasSearch || hasCategory));
    }
  }

  /* ------------------------------------------------------------------------
     4. Card Rendering & Thumbnail Fallback
     ------------------------------------------------------------------------ */
  function renderProgrammeCard(programme) {
    var categories = getCategoryNames(programme.category_ids);
    var primaryCategory = categories[0] || 'Commerce Programme';
    var stats = computeProgrammeStats(programme);

    var pricingSummary = stats.startingItemPrice
      ? 'Purchasable by <strong>Subject, Module, or Chapter</strong> (items starting from <strong>' +
        escapeHtml(stats.startingItemPrice) +
        '</strong>).'
      : 'Browse Subjects, Modules, and Chapters inside this programme.';

    return (
      '<article class="programme-card" data-programme-id="' + escapeHtml(programme.id) + '">' +
        '<div class="course-thumb-wrap">' +
          '<img src="' + escapeHtml(programme.thumbnail_url) + '" alt="' + escapeHtml(programme.thumbnail_alt || programme.title) + '" class="course-thumb" loading="lazy">' +
          '<div class="course-thumb-fallback is-hidden">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>' +
            '</svg>' +
            '<span>Programme Preview</span>' +
          '</div>' +
        '</div>' +

        '<div class="programme-meta-row">' +
          '<span class="programme-category-tag">' + escapeHtml(primaryCategory) + '</span>' +
          '<span class="programme-org-tag">Organizational Programme</span>' +
        '</div>' +

        '<h3 class="course-title">' + escapeHtml(programme.title) + '</h3>' +
        '<p class="course-desc">' + escapeHtml(programme.short_description || '') + '</p>' +

        '<div class="programme-structure-bar" aria-label="Curriculum summary">' +
          '<span class="structure-chip">' + escapeHtml(String(stats.yearCount)) + ' ' + (stats.yearCount === 1 ? 'Year' : 'Years') + '</span>' +
          '<span class="structure-chip">' + escapeHtml(String(stats.subjectCount)) + ' ' + (stats.subjectCount === 1 ? 'Subject' : 'Subjects') + '</span>' +
          '<span class="structure-chip">' + escapeHtml(String(stats.moduleCount)) + ' ' + (stats.moduleCount === 1 ? 'Module' : 'Modules') + '</span>' +
          '<span class="structure-chip">' + escapeHtml(String(stats.chapterCount)) + ' Chapters</span>' +
        '</div>' +

        '<div class="programme-pricing-note">' + pricingSummary + '</div>' +

        '<div class="programme-actions">' +
          '<button type="button" class="btn-structure" data-open-structure="' + escapeHtml(programme.id) + '">' +
            'Explore Structure' +
          '</button>' +
          '<a href="/courses/' + encodeURIComponent(programme.slug) + '" class="programme-details-link">' +
            '<span>View Details</span>' +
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
    var images = gridEl.querySelectorAll('.course-thumb');
    images.forEach(function (img) {
      var fallbackEl = img.nextElementSibling;
      if (!fallbackEl) return;

      function showFallback() {
        img.classList.add('is-hidden');
        fallbackEl.classList.remove('is-hidden');
      }

      if (!img.getAttribute('src') || (img.complete && img.naturalWidth === 0)) {
        showFallback();
        return;
      }
      img.addEventListener('error', showFallback);
    });
  }

  /* ------------------------------------------------------------------------
     5. Filtering & Catalogue State Rendering
     ------------------------------------------------------------------------ */
  function filterProgrammes(publishedProgrammes) {
    var query = searchQuery.trim().toLowerCase();

    return publishedProgrammes.filter(function (prog) {
      var matchesCategory =
        activeCategoryId === 'all' ||
        (prog.category_ids || []).indexOf(activeCategoryId) !== -1;

      if (!matchesCategory) return false;
      if (!query) return true;

      var titleMatch = (prog.title || '').toLowerCase().indexOf(query) !== -1;
      var descMatch = (prog.short_description || '').toLowerCase().indexOf(query) !== -1;
      return titleMatch || descMatch;
    });
  }

  function renderCatalogue() {
    if (!gridEl || !loadingEl || !emptyEl || !errorEl) return;

    var published = getPublishedProgrammes();
    var categories = getAvailableCategories(published);
    renderCategoryPills(categories);
    updateToolbarControls();

    gridEl.classList.add('is-hidden');
    loadingEl.classList.add('is-hidden');
    emptyEl.classList.add('is-hidden');
    errorEl.classList.add('is-hidden');

    if (activeState === 'loading') {
      loadingEl.classList.remove('is-hidden');
      if (resultSummaryEl) resultSummaryEl.textContent = 'Loading published programmes\u2026';
      return;
    }

    if (activeState === 'error') {
      errorEl.classList.remove('is-hidden');
      if (resultSummaryEl) resultSummaryEl.textContent = 'Could not load programmes.';
      return;
    }

    var filtered = activeState === 'empty' ? [] : filterProgrammes(published);

    if (filtered.length === 0) {
      var isFilterActive = searchQuery.trim().length > 0 || activeCategoryId !== 'all';
      if (emptyTitleEl && emptyCopyEl && emptyResetBtn) {
        if (published.length === 0 || activeState === 'empty') {
          emptyTitleEl.textContent = 'No published programmes available yet';
          emptyCopyEl.textContent =
            'New commerce programmes are being prepared. Please check back shortly or contact our support team.';
          emptyResetBtn.classList.toggle('is-hidden', !isFilterActive);
        } else {
          emptyTitleEl.textContent = 'No matching programmes found';
          emptyCopyEl.textContent =
            'No published programmes matched your search or selected category. Clear your filters to view all ' +
            published.length +
            ' programmes.';
          emptyResetBtn.classList.remove('is-hidden');
        }
      }
      emptyEl.classList.remove('is-hidden');
      if (resultSummaryEl) resultSummaryEl.textContent = '0 programmes shown';
      return;
    }

    gridEl.innerHTML = filtered.map(renderProgrammeCard).join('');
    attachThumbnailFallbacks();
    gridEl.classList.remove('is-hidden');

    if (resultSummaryEl) {
      resultSummaryEl.textContent =
        'Showing ' +
        filtered.length +
        ' of ' +
        published.length +
        ' published ' +
        (published.length === 1 ? 'programme' : 'programmes');
    }
  }

  function resetFilters() {
    searchQuery = '';
    activeCategoryId = 'all';
    if (searchInput) searchInput.value = '';
    renderCatalogue();
  }

  window.setCatalogueState = function (state) {
    activeState = state;
    renderCatalogue();
  };

  /* ------------------------------------------------------------------------
     6. Academic Hierarchy Explorer Modal (Programme -> Year -> Subject -> Module)
     ------------------------------------------------------------------------ */
  function buildHierarchyMarkup(programme) {
    var years = programme.years || [];
    if (years.length === 0) {
      return '<p class="hierarchy-dialog-desc">Academic structure for this programme will be published soon.</p>';
    }

    return years
      .map(function (year, yIdx) {
        var yearExpanded = yIdx === 0 ? 'true' : 'false';
        var yearBodyClass = yIdx === 0 ? 'year-content' : 'year-content is-hidden';
        var subjects = year.subjects || [];

        var subjectsMarkup = subjects
          .map(function (sub, sIdx) {
            var subExpanded = yIdx === 0 && sIdx === 0 ? 'true' : 'false';
            var modListClass = yIdx === 0 && sIdx === 0 ? 'module-list' : 'module-list is-hidden';
            var subPrice = formatInrFromPaise(sub.price_paise);
            var classBadge =
              sub.classification === 'elective'
                ? '<span class="badge-elective">Elective</span>'
                : '<span class="badge-compulsory">Compulsory</span>';
            var modules = sub.modules || [];

            var modulesMarkup = modules
              .map(function (mod) {
                var modPrice = formatInrFromPaise(mod.price_paise);
                var chMin = formatInrFromPaise(mod.min_chapter_price_paise);
                var chNote =
                  mod.chapter_count +
                  ' ' +
                  (mod.chapter_count === 1 ? 'Chapter' : 'Chapters') +
                  (chMin ? ' \u2022 Chapters purchasable from ' + chMin : '') +
                  ' (chapter details protected until enrolled)';

                return (
                  '<div class="module-row">' +
                    '<div class="module-info">' +
                      '<span class="module-title">' + escapeHtml(mod.title) + '</span>' +
                      '<span class="module-chapter-meta">' + escapeHtml(chNote) + '</span>' +
                    '</div>' +
                    '<div class="item-price-action">' +
                      (modPrice ? '<span class="item-price">' + escapeHtml(modPrice) + '</span>' : '') +
                      '<a href="/courses/' + encodeURIComponent(programme.slug) + '?module=' + encodeURIComponent(mod.id) + '" class="item-link">Select Module</a>' +
                    '</div>' +
                  '</div>'
                );
              })
              .join('');

            return (
              '<div class="subject-block">' +
                '<div class="subject-header-row">' +
                  '<button type="button" class="subject-toggle-btn" data-toggle-target="sub-' + escapeHtml(sub.id) + '" aria-expanded="' + subExpanded + '" aria-controls="sub-' + escapeHtml(sub.id) + '">' +
                    '<svg class="chevron-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 7 5 5 5-5"/></svg>' +
                    '<span>' + escapeHtml(sub.title) + '</span>' +
                  '</button>' +
                  '<div class="subject-badges">' +
                    classBadge +
                    '<div class="item-price-action">' +
                      (subPrice ? '<span class="item-price">' + escapeHtml(subPrice) + '</span>' : '') +
                      '<a href="/courses/' + encodeURIComponent(programme.slug) + '?subject=' + encodeURIComponent(sub.id) + '" class="item-link">Select Subject</a>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div id="sub-' + escapeHtml(sub.id) + '" class="' + modListClass + '">' +
                  modulesMarkup +
                '</div>' +
              '</div>'
            );
          })
          .join('');

        return (
          '<section class="year-block">' +
            '<button type="button" class="year-toggle-btn" data-toggle-target="yr-' + escapeHtml(year.id) + '" aria-expanded="' + yearExpanded + '" aria-controls="yr-' + escapeHtml(year.id) + '">' +
              '<span>' + escapeHtml(year.title) + '</span>' +
              '<span class="year-toggle-meta">' +
                '<span class="org-pill">Organizational Year</span>' +
                '<svg class="chevron-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 7 5 5 5-5"/></svg>' +
              '</span>' +
            '</button>' +
            '<div id="yr-' + escapeHtml(year.id) + '" class="' + yearBodyClass + '">' +
              subjectsMarkup +
            '</div>' +
          '</section>'
        );
      })
      .join('');
  }

  function openHierarchyModal(programmeId, triggerEl) {
    if (!modalBackdrop || !modalDialog) return;
    var programme = getPublishedProgrammes().find(function (p) {
      return p.id === programmeId;
    });
    if (!programme) return;

    lastFocusedTrigger = triggerEl || null;
    var cats = getCategoryNames(programme.category_ids);

    if (modalCategory) {
      modalCategory.textContent = (cats.join(' \u2022 ') || 'PROGRAMME') + ' \u2022 ORGANIZATIONAL STRUCTURE';
    }
    if (modalTitle) modalTitle.textContent = programme.title;
    if (modalDesc) modalDesc.textContent = programme.short_description || '';
    if (modalTree) modalTree.innerHTML = buildHierarchyMarkup(programme);
    if (modalCta) {
      modalCta.setAttribute('href', '/courses/' + encodeURIComponent(programme.slug));
    }

    modalBackdrop.classList.remove('is-hidden');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    } else {
      modalDialog.focus();
    }
  }

  function closeHierarchyModal() {
    if (!modalBackdrop || modalBackdrop.classList.contains('is-hidden')) return;
    modalBackdrop.classList.add('is-hidden');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
    lastFocusedTrigger = null;
  }

  /* ------------------------------------------------------------------------
     7. Event Listeners
     ------------------------------------------------------------------------ */
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value || '';
      activeState = 'ready';
      renderCatalogue();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', function () {
      searchQuery = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      renderCatalogue();
    });
  }

  if (categoryListEl) {
    categoryListEl.addEventListener('click', function (event) {
      var pill = event.target.closest ? event.target.closest('[data-category-id]') : null;
      if (!pill) return;
      var chosenId = pill.getAttribute('data-category-id');
      activeCategoryId = chosenId === activeCategoryId && chosenId !== 'all' ? 'all' : chosenId;
      activeState = 'ready';
      renderCatalogue();
    });
  }

  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', resetFilters);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', resetFilters);
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', function () {
      activeState = 'loading';
      renderCatalogue();
      setTimeout(function () {
        activeState = 'ready';
        renderCatalogue();
      }, 300);
    });
  }

  if (gridEl) {
    gridEl.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('[data-open-structure]') : null;
      if (!btn) return;
      openHierarchyModal(btn.getAttribute('data-open-structure'), btn);
    });
  }

  if (modalTree) {
    modalTree.addEventListener('click', function (event) {
      var toggle = event.target.closest ? event.target.closest('[data-toggle-target]') : null;
      if (!toggle) return;
      var targetId = toggle.getAttribute('data-toggle-target');
      var targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;
      var isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isExpanded));
      targetEl.classList.toggle('is-hidden', isExpanded);
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeHierarchyModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeHierarchyModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeHierarchyModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.classList.contains('is-hidden')) {
      closeHierarchyModal();
    }
  });

  renderCatalogue();
})();
