/* ==========================================================================
   GAIN – The Commerce Institute | About Page Interactions
   Shared navigation, mobile drawer, and smooth anchor scrolling are handled
   by ../shared/navigation.js
   ========================================================================== */

(function () {
  'use strict';

  /* Educator Portrait Loader with Format Fallback & Clean Monogram Placeholder */
  var portraitImg = document.getElementById('educator-portrait-img');
  var portraitFallback = document.getElementById('educator-portrait-fallback');

  if (portraitImg && portraitFallback) {
    var candidates = [
      '../../Assets/Educator/sreedevi-siddarth.jpg',
      '../../Assets/Educator/sreedevi-siddarth.jpeg',
      '../../Assets/Educator/sreedevi-siddarth.png',
      '../../Assets/Educator/sreedevi-siddarth.webp'
    ];
    var candidateIndex = 0;

    function tryNextOrFallback() {
      candidateIndex += 1;
      if (candidateIndex < candidates.length) {
        portraitImg.src = candidates[candidateIndex];
        return;
      }
      portraitImg.classList.add('is-hidden');
      portraitFallback.classList.remove('is-hidden');
    }

    portraitImg.addEventListener('error', tryNextOrFallback);

    if (portraitImg.complete && portraitImg.naturalWidth === 0) {
      tryNextOrFallback();
    }
  }
})();
