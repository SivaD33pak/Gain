/* ==========================================================================
   GAIN – The Commerce Institute | Homepage Interactions & Data Adapter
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

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  var toggleBtn = document.getElementById('mobile-menu-toggle');
  var drawer = document.getElementById('mobile-nav-drawer');
  var openIcon = document.getElementById('icon-menu-open');
  var closeIcon = document.getElementById('icon-menu-close');

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', function () {
      var isOpen = !drawer.classList.contains('is-hidden');
      drawer.classList.toggle('is-hidden');
      toggleBtn.setAttribute('aria-expanded', String(!isOpen));

      if (openIcon && closeIcon) {
        openIcon.classList.toggle('is-hidden', !isOpen);
        closeIcon.classList.toggle('is-hidden', isOpen);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Featured Courses Data Loader (Supabase / Platform Schema Adapter)
     ------------------------------------------------------------------------
     In production (Next.js + Supabase), replace this preview dataset with:
       supabase
         .from('courses')
         .select('id, slug, title, short_description, thumbnail_url, price, is_published, is_featured, display_order')
         .eq('is_published', true)
         .eq('is_featured', true)
         .order('display_order', { ascending: true });
     ------------------------------------------------------------------------ */
  var FEATURED_COURSE_RECORDS = [
    {
      id: 'course-1',
      slug: 'financial-accounting-fundamentals',
      title: 'Financial Accounting Fundamentals',
      short_description:
        'Build strong fundamentals in double-entry bookkeeping, trial balances, and final accounts with recorded lessons and notes.',
      thumbnail_url:
        'https://lh3.googleusercontent.com/aida/ALJJyrC_xqaS0nHyBn9pHUpwFfP0Cmy-9I8i4Dl69AnHwHF6EKnnOAzCrGLew9h9d1kjlE-ZtwGMUOvpYEeVbSOG9UihIv1KbjBc2y9RPFBxc-Roxw_Tw3ummwVvoHk7Y8X1h4j2pQuhC38G1F--KTLqhIQVxO_PduZB0xKuPSwtHqLolBevGjZcl4Pd1IUbLj4zMfESPhCy-OxiAc6keoQpPOkddoofBsf9zEPakFCqjai6VXSMHGW0EkV2nO4',
      thumbnail_alt: 'Commerce textbooks and calculator on a study desk',
      price: '₹2,499',
      is_published: true,
      is_archived: false,
      is_featured: true,
      display_order: 1
    },
    {
      id: 'course-2',
      slug: 'corporate-and-business-law',
      title: 'Corporate & Business Law',
      short_description:
        'Structured, module-by-module recorded lectures covering company law, contracts, and statutory frameworks.',
      thumbnail_url:
        'https://lh3.googleusercontent.com/aida/ALJJyrDtPVR4C9dIL8RI7NjwklQA3LEyRiuKWdJ1wvLLzFjlX7dnbw1DRh5DVsAf0b1o1ErkST3RyZfgo9bg_aARdlzNtlv_hupprPeE-SpyFjK36yJyF6-3d3qRmek47JbLQkESV0UTPOBsBQh5bSjb0sceWBSeRkec9Ukm0iyU9BfX5Yz1eA7c9hxFTmMHcOuhJb85GCkrmS-pBy78KxfnkHfHQrHl3wr0tuZilHsNtOhZhrGSOn9S0zeTm2R-N5Q',
      thumbnail_alt: 'Open business law textbook on a sunlit desk',
      price: '₹1,999',
      is_published: true,
      is_archived: false,
      is_featured: true,
      display_order: 2
    },
    {
      id: 'course-3',
      slug: 'fundamentals-of-income-tax',
      title: 'Fundamentals of Income Tax',
      short_description:
        'Step-by-step tax computation from the base, covering all five heads of income with exam-oriented practice materials.',
      thumbnail_url:
        'https://lh3.googleusercontent.com/aida/ALJJyrDiwP398xkyetqx80zoVWmFQPhcs-Ffm3AJGd6c3iKsE8Ndpsu6_BsW5tWFDGOJ0aBmGQpYOcIHDzXm-9FMl3VLKyd5cRcwaK6iTb3b8gBmaRamnCIO64G4V44m7Fp0QRBlr1rgvinYJVCkcjaBjtGiux548V0snImKIiXDKYuTPiGCIObfgPnghRUE05M3CFX_JZD0QsL-WBIybdNBVTzLHXO0qwf5T44yb3B79BVcuuf39H2XeEw4x30GTtqOPA',
      thumbnail_alt: 'Laptop with study notes on a commerce desk',
      price: '₹2,999',
      is_published: true,
      is_archived: false,
      is_featured: true,
      display_order: 3
    }
  ];

  var gridEl = document.getElementById('featured-courses-grid');
  var loadingEl = document.getElementById('featured-courses-loading');
  var emptyEl = document.getElementById('featured-courses-empty');
  var errorEl = document.getElementById('featured-courses-error');
  var retryBtn = document.getElementById('retry-courses-btn');

  function renderCourseCard(course) {
    var priceMarkup = course.price
      ? '<span class="course-price">' + escapeHtml(course.price) + '</span>'
      : '<span></span>';

    return (
      '<a href="/courses/' + encodeURIComponent(course.slug) + '" class="course-card">' +
        '<div class="course-thumb-wrap">' +
          '<img src="' + escapeHtml(course.thumbnail_url) + '" alt="' + escapeHtml(course.thumbnail_alt || course.title) + '" class="course-thumb">' +
          '<div class="course-thumb-fallback is-hidden">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>' +
            '</svg>' +
            '<span>Course Preview</span>' +
          '</div>' +
        '</div>' +
        '<h3 class="course-title">' + escapeHtml(course.title) + '</h3>' +
        '<p class="course-desc">' + escapeHtml(course.short_description) + '</p>' +
        '<div class="course-footer">' +
          priceMarkup +
          '<span class="course-cta">' +
            '<span>View Course</span>' +
            '<svg class="btn-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M4 10h12M11 5l5 5-5 5"/>' +
            '</svg>' +
          '</span>' +
        '</div>' +
      '</a>'
    );
  }

  function attachImageFallback(img, fallbackEl) {
    if (!img || !fallbackEl) return;
    function showFallback() {
      img.classList.add('is-hidden');
      fallbackEl.classList.remove('is-hidden');
    }
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
      return;
    }
    img.addEventListener('error', showFallback);
  }

  function attachThumbnailFallbacks() {
    if (!gridEl) return;
    var images = gridEl.querySelectorAll('.course-thumb');
    images.forEach(function (img) {
      attachImageFallback(img, img.nextElementSibling);
    });
  }

  function setCoursesState(state, records) {
    if (!gridEl || !loadingEl || !emptyEl || !errorEl) return;

    gridEl.classList.add('is-hidden');
    loadingEl.classList.add('is-hidden');
    emptyEl.classList.add('is-hidden');
    errorEl.classList.add('is-hidden');

    if (state === 'loading') {
      loadingEl.classList.remove('is-hidden');
      return;
    }

    if (state === 'error') {
      errorEl.classList.remove('is-hidden');
      return;
    }

    var visibleCourses = (records || [])
      .filter(function (c) {
        return c.is_published && !c.is_archived && c.is_featured;
      })
      .sort(function (a, b) {
        return (a.display_order || 0) - (b.display_order || 0);
      });

    if (state === 'empty' || visibleCourses.length === 0) {
      emptyEl.classList.remove('is-hidden');
      return;
    }

    gridEl.innerHTML = visibleCourses.map(renderCourseCard).join('');
    attachThumbnailFallbacks();
    gridEl.classList.remove('is-hidden');
  }

  window.setCoursesState = function (state) {
    setCoursesState(state, FEATURED_COURSE_RECORDS);
  };

  if (retryBtn) {
    retryBtn.addEventListener('click', function () {
      setCoursesState('loading');
      setTimeout(function () {
        setCoursesState('ready', FEATURED_COURSE_RECORDS);
      }, 300);
    });
  }

  setCoursesState('ready', FEATURED_COURSE_RECORDS);

  /* ------------------------------------------------------------------------
     3. Public Sample Lesson Embed Config (YouTube — Public Video Only)
     ------------------------------------------------------------------------ */
  var APPROVED_SAMPLE_LESSON = {
    youtubeId: '', // Add approved public YouTube video ID (e.g. 'abc123XYZ')
    title: 'Introduction to Accounting Principles & Standards — Class from the Base',
    subject: 'Financial Accounting (B.Com / +1 Foundation)',
    educator: 'Sreedevi Siddarth (CA Inter)'
  };

  var videoWrapper = document.getElementById('sample-video-wrapper');
  var lessonTitleEl = document.getElementById('sample-lesson-title');
  var lessonMetaEl = document.getElementById('sample-lesson-meta');

  if (lessonTitleEl) {
    lessonTitleEl.textContent = APPROVED_SAMPLE_LESSON.title;
  }

  if (lessonMetaEl) {
    lessonMetaEl.textContent =
      APPROVED_SAMPLE_LESSON.subject + ' \u2022 Educator: ' + APPROVED_SAMPLE_LESSON.educator;
  }

  if (videoWrapper) {
    if (APPROVED_SAMPLE_LESSON.youtubeId) {
      videoWrapper.innerHTML =
        '<iframe ' +
          'src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(APPROVED_SAMPLE_LESSON.youtubeId) + '?rel=0" ' +
          'title="' + escapeHtml(APPROVED_SAMPLE_LESSON.title) + '" ' +
          'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
          'allowfullscreen loading="lazy">' +
        '</iframe>';
    } else {
      videoWrapper.innerHTML =
        '<div class="video-placeholder">' +
          '<div class="video-play-circle" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' +
          '</div>' +
          '<span class="video-kicker">Public YouTube Embed Ready</span>' +
          '<p class="video-placeholder-title">' + escapeHtml(APPROVED_SAMPLE_LESSON.title) + '</p>' +
          '<p class="video-placeholder-hint">Configure <code>APPROVED_SAMPLE_LESSON.youtubeId</code> in <code>script.js</code> with the approved public YouTube video ID.</p>' +
        '</div>';
    }
  }

  /* ------------------------------------------------------------------------
     4. Instagram Reels / Video Stories Grid (9:16 Staggered Cards)
     ------------------------------------------------------------------------
     Set either:
       - embedUrl: 'https://www.instagram.com/reel/<REEL_ID>/embed/'
       - videoUrl: 'assets/reels/reel-1.mp4' (with optional posterUrl)
     Leave both empty to render the placeholder card cleanly until ready.
     ------------------------------------------------------------------------ */
  var INSTAGRAM_REELS = [
    {
      id: 'reel-1',
      title: 'Accounting Basics',
      subtitle: 'Golden rules & journal entries simplified in 60 seconds.',
      tag: 'Reel 01 • +1 / B.Com',
      overlayText: 'Accounting ഇനി എളുപ്പം!',
      embedUrl: '',
      videoUrl: '',
      posterUrl: '',
      offsetClass: 'reel-card--offset-1'
    },
    {
      id: 'reel-2',
      title: 'Financial Accounting',
      subtitle: 'Step-by-step problem solving for university exams.',
      tag: 'Reel 02 • FYUGP',
      overlayText: 'Final Accounts Tips',
      embedUrl: '',
      videoUrl: '',
      posterUrl: '',
      offsetClass: 'reel-card--offset-2'
    },
    {
      id: 'reel-3',
      title: 'Income Tax Prep',
      subtitle: 'How to approach all 5 heads of income from the base.',
      tag: 'Reel 03 • Sem 5',
      overlayText: 'നിങ്ങൾക്ക് ടാക്സ് പഠിക്കാനോ?',
      embedUrl: '',
      videoUrl: '',
      posterUrl: '',
      offsetClass: 'reel-card--offset-3'
    },
    {
      id: 'reel-4',
      title: 'Corporate Law',
      subtitle: 'Key provisions & exam-oriented answer writing.',
      tag: 'Reel 04 • B.Com / BBA',
      overlayText: 'Quick Revision Reel',
      embedUrl: '',
      videoUrl: '',
      posterUrl: '',
      offsetClass: 'reel-card--offset-4'
    },
    {
      id: 'reel-5',
      title: 'Student Stories',
      subtitle: 'How structured lessons help build lasting clarity.',
      tag: 'Reel 05 • @gain.tci',
      overlayText: 'GAIN Learning Experience',
      embedUrl: '',
      videoUrl: '',
      posterUrl: '',
      offsetClass: 'reel-card--offset-5'
    }
  ];

  var reelsGridEl = document.getElementById('instagram-reels-grid');

  function renderReelMedia(reel) {
    if (reel.embedUrl) {
      return (
        '<iframe src="' + escapeHtml(reel.embedUrl) + '" ' +
        'title="' + escapeHtml(reel.title) + '" ' +
        'loading="lazy" allowtransparency="true" allowfullscreen></iframe>'
      );
    }

    if (reel.videoUrl) {
      var posterAttr = reel.posterUrl ? ' poster="' + escapeHtml(reel.posterUrl) + '"' : '';
      return (
        '<video controls playsinline preload="metadata"' + posterAttr + '>' +
          '<source src="' + escapeHtml(reel.videoUrl) + '" type="video/mp4">' +
        '</video>'
      );
    }

    return (
      '<div class="reel-placeholder">' +
        '<span class="reel-top-badge">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>' +
          '<span>' + escapeHtml(reel.tag) + '</span>' +
        '</span>' +
        '<button type="button" class="reel-play-btn" aria-label="Instagram Reel placeholder: ' + escapeHtml(reel.title) + '" title="Add embedUrl or videoUrl in script.js">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' +
        '</button>' +
        '<span class="reel-overlay-caption">' + escapeHtml(reel.overlayText) + '</span>' +
      '</div>'
    );
  }

  if (reelsGridEl) {
    reelsGridEl.innerHTML = INSTAGRAM_REELS.map(function (reel) {
      return (
        '<article class="reel-card ' + escapeHtml(reel.offsetClass || '') + '">' +
          '<div class="reel-media-frame">' + renderReelMedia(reel) + '</div>' +
          '<div class="reel-card-body">' +
            '<h3 class="reel-card-title">' + escapeHtml(reel.title) + '</h3>' +
            '<p class="reel-card-sub">' + escapeHtml(reel.subtitle) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------------------
     5. Conditional Testimonials (Render ONLY when approved feedback exists)
     ------------------------------------------------------------------------ */
  var APPROVED_TESTIMONIALS = []; // Example item: { quote: '...', author: '...', course: '...' }
  var voicesSection = document.getElementById('student-voices');
  var testimonialSlot = document.getElementById('approved-testimonial-slot');

  if (voicesSection && testimonialSlot && APPROVED_TESTIMONIALS.length > 0) {
    var first = APPROVED_TESTIMONIALS[0];
    testimonialSlot.innerHTML =
      '<span class="quote-mark" aria-hidden="true">&ldquo;</span>' +
      '<div>' +
        '<blockquote class="quote-text">&ldquo;' + escapeHtml(first.quote) + '&rdquo;</blockquote>' +
        (first.author
          ? '<p class="quote-author">&mdash; ' + escapeHtml(first.author) + (first.course ? ' (' + escapeHtml(first.course) + ')' : '') + '</p>'
          : '') +
      '</div>';
    voicesSection.classList.remove('is-hidden');
  }

  /* ------------------------------------------------------------------------
     6. Get In Touch / Enquiry Form Validation & Submission Feedback
     ------------------------------------------------------------------------ */
  var enquiryForm = document.getElementById('enquiry-form');
  var enquiryStatus = document.getElementById('enquiry-status');

  if (enquiryForm && enquiryStatus) {
    enquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameInput = document.getElementById('enquiry-name');
      var emailInput = document.getElementById('enquiry-email');
      var messageInput = document.getElementById('enquiry-message');

      var fullName = nameInput ? nameInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      var message = messageInput ? messageInput.value.trim() : '';

      enquiryStatus.classList.remove('is-hidden', 'form-status--error', 'form-status--success');

      if (!fullName || !email || !message) {
        enquiryStatus.textContent = 'Please fill in your full name, email address, and message.';
        enquiryStatus.classList.add('form-status--error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        enquiryStatus.textContent = 'Please enter a valid email address.';
        enquiryStatus.classList.add('form-status--error');
        return;
      }

      enquiryStatus.textContent =
        'Thank you, ' + fullName + '! Your enquiry has been received. Our team will respond to ' + email + ' shortly.';
      enquiryStatus.classList.add('form-status--success');
      enquiryForm.reset();
    });
  }
})();
