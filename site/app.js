'use strict';

(function initMoltSite() {
  // Microsoft Clarity custom event tracking for download buttons
  const downloadLinks = document.querySelectorAll('a[data-track-download]');
  downloadLinks.forEach((link) => {
    link.addEventListener('click', () => {
      try {
        if (typeof window.clarity === 'function') {
          const source = link.getAttribute('data-track-download') || 'unknown';
          window.clarity('set', 'download_source', source);
          window.clarity('event', 'download_click');
        }
      } catch (_) {
        // Never block navigation on analytics errors
      }
    });
  });

  // Lightbox for screenshots
  const images = document.querySelectorAll('img[data-lightbox]');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  images.forEach((img) => {
    img.addEventListener('error', () => {
      const frame = img.closest('.shot-frame');
      if (!frame) return;
      img.style.display = 'none';
      const placeholder = frame.querySelector('.shot-placeholder');
      if (placeholder) placeholder.style.display = 'block';
    });

    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || img.style.display === 'none') return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.remove('hidden');
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', () => {
      lightbox.classList.add('hidden');
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') lightbox.classList.add('hidden');
    });
  }
})();
