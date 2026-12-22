'use strict';

(function initMoltSite() {
  // Handle missing screenshots gracefully until user drops them into /assets/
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

