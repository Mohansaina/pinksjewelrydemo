// ============================================
// FOOTER — Premium Brand Footer
// ============================================

export function renderFooter() {
  const footer = document.getElementById('site-footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand__logo">Pinks<span>jewel</span></div>
          <p class="footer-brand__desc">
            Nature's architecture, refined by hand. Every piece is meticulously handcrafted 
            by our team of 8 master artisans in our dedicated ateliers, using ethically 
            cultivated lab-grown diamonds and responsibly sourced materials.
          </p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram"><i class="ph ph-instagram-logo"></i></a>
            <a href="#" aria-label="Pinterest"><i class="ph ph-pinterest-logo"></i></a>
            <a href="#" aria-label="Facebook"><i class="ph ph-facebook-logo"></i></a>
            <a href="#" aria-label="TikTok"><i class="ph ph-tiktok-logo"></i></a>
          </div>
        </div>
        
        <div class="footer-col">
          <h4 class="footer-col__title">Shop</h4>
          <div class="footer-col__links">
            <a href="#/catalog" class="footer-col__link">All Collections</a>
            <a href="#/catalog?collection=raw-organic" class="footer-col__link">Raw & Organic</a>
            <a href="#/catalog?collection=refined-minimalist" class="footer-col__link">Refined Minimalist</a>
            <a href="#/catalog?category=ring" class="footer-col__link">Rings</a>
            <a href="#/catalog?category=earring" class="footer-col__link">Earrings</a>
            <a href="#/catalog?category=pendant" class="footer-col__link">Pendants & Necklaces</a>
          </div>
        </div>
        
        <div class="footer-col">
          <h4 class="footer-col__title">Company</h4>
          <div class="footer-col__links">
            <a href="#/about" class="footer-col__link">Our Story</a>
            <a href="#/bespoke" class="footer-col__link">Custom Design</a>
            <a class="footer-col__link">Shipping & Returns</a>
            <a class="footer-col__link">Warranty</a>
            <a class="footer-col__link">Privacy Policy</a>
          </div>
        </div>
        
        <div class="footer-col">
          <h4 class="footer-col__title">Stay Connected</h4>
          <p class="footer-brand__desc" style="max-width:100%;margin-bottom:var(--sp-4);">
            Be the first to discover new collections, artisan stories, and exclusive offers.
          </p>
          <div class="footer-newsletter">
            <input type="email" placeholder="your@email.com" aria-label="Email for newsletter" />
            <button type="button">Join</button>
          </div>
          <p style="font-size:var(--fs-xs);color:rgba(253,251,247,0.4);margin-top:var(--sp-4);">
            <i class="ph ph-envelope-simple" style="margin-right:4px;"></i>
            contact.pinksjewels@gmail.com
          </p>
        </div>
      </div>
      
      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} Pinksjewel. All rights reserved. Handcrafted with ♥ in India.</span>
        <span style="display:flex;align-items:center;gap:var(--sp-3);">
          <i class="ph ph-shield-check"></i> Secure Checkout
          <i class="ph ph-package"></i> Express Shipping
        </span>
      </div>
    </div>
  `;
}
