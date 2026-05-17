// ============================================
// INTERSECTION — Scroll Reveal Observer
// ============================================

export function observeReveal(root = document) {
  const elements = root.querySelectorAll('.anim-reveal, .anim-reveal-left, .anim-reveal-right, .anim-reveal-scale');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px',
  });
  
  elements.forEach(el => observer.observe(el));
  
  return () => observer.disconnect();
}

export function lazyLoadImages(root = document) {
  const images = root.querySelectorAll('img[data-src]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        if (img.dataset.srcset) img.srcset = img.dataset.srcset;
        img.removeAttribute('data-src');
        img.removeAttribute('data-srcset');
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '200px',
  });
  
  images.forEach(img => observer.observe(img));
  
  return () => observer.disconnect();
}
