// ============================================
// MAIN — Application Entry Point
// ============================================
import { addRoute, initRouter } from './router.js';
import { renderHeader } from './components/Header.js';
import { renderFooter } from './components/Footer.js';
import { initCartDrawer } from './components/CartDrawer.js';

// ── Register Routes ──
addRoute('/', async (container) => {
  const { default: HomePage } = await import('./pages/HomePage.js');
  return HomePage(container);
});

addRoute('/catalog', async (container) => {
  const { default: CatalogPage } = await import('./pages/CatalogPage.js');
  return CatalogPage(container);
});

addRoute('/product/:id', async (container, params) => {
  const { default: ProductPage } = await import('./pages/ProductPage.js');
  return ProductPage(container, params);
});

addRoute('/bespoke', async (container) => {
  const { default: BespokePage } = await import('./pages/BespokePage.js');
  return BespokePage(container);
});

addRoute('/checkout', async (container) => {
  const { default: CheckoutPage } = await import('./pages/CheckoutPage.js');
  return CheckoutPage(container);
});

addRoute('/about', async (container) => {
  const { renderHeader } = await import('./components/Header.js');
  renderHeader();
  container.innerHTML = `
    <div style="padding-top:var(--header-height);">
      <section style="background:var(--bg-secondary);padding:var(--sp-11) 0 var(--sp-8);text-align:center;">
        <div class="container">
          <p class="section-eyebrow">Our Story</p>
          <h1 style="font-family:var(--font-display);font-size:var(--fs-h1);font-weight:var(--fw-light);font-style:italic;margin-bottom:var(--sp-4);">The Art of<br/>Handmade Luxury</h1>
          <p style="color:var(--text-secondary);max-width:600px;margin:0 auto;line-height:var(--lh-relaxed);">
            Born from a passion for ethical craftsmanship and nature-inspired design, Pinksjewel 
            bridges the gap between ancient artisanal traditions and modern luxury.
          </p>
        </div>
      </section>
      
      <section class="section">
        <div class="container">
          <div class="grid-asymmetric">
            <div>
              <img src="/images/craftsmanship.png" alt="Artisan workshop" style="width:100%;border-radius:var(--radius-md);object-fit:cover;min-height:400px;" />
            </div>
            <div style="display:flex;flex-direction:column;justify-content:center;">
              <p class="section-eyebrow">The Ateliers</p>
              <h2 class="section-title" style="margin-bottom:var(--sp-5);">8 Master Artisans.<br/>One Singular Vision.</h2>
              <p style="color:var(--text-secondary);line-height:var(--lh-relaxed);margin-bottom:var(--sp-4);">
                Every Pinksjewel piece is born in our dedicated ateliers in India, where a team 
                of 8 master artisans combines decades of inherited craftsmanship with modern 
                precision techniques. From the initial wax carving to the final polish, every 
                step is performed by hand.
              </p>
              <p style="color:var(--text-secondary);line-height:var(--lh-relaxed);margin-bottom:var(--sp-4);">
                We believe luxury should be ethical. Our lab-grown diamonds deliver the same 
                fire, brilliance, and hardness as mined diamonds — graded to premium E-F Color 
                and VS1-VS2 Clarity — with zero mining impact on the planet.
              </p>
              <p style="color:var(--text-secondary);line-height:var(--lh-relaxed);">
                Standard orders require a 2–3 week crafting lead time because we refuse to rush 
                perfection. Each piece passes through multiple quality checkpoints before being 
                shipped via tracked international express delivery worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="background:var(--bg-onyx);color:var(--text-inverse);">
        <div class="container text-center">
          <p class="section-eyebrow" style="color:var(--accent-gold);">Our Values</p>
          <h2 class="section-title" style="color:var(--text-inverse);margin-bottom:var(--sp-8);">What We Stand For</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:var(--sp-7);">
            <div>
              <div style="font-size:2.5rem;color:var(--accent-gold);margin-bottom:var(--sp-4);"><i class="ph ph-leaf"></i></div>
              <h3 style="font-family:var(--font-display);font-size:var(--fs-h4);margin-bottom:var(--sp-3);">Ethical Sourcing</h3>
              <p style="color:rgba(253,251,247,0.6);font-size:var(--fs-small);line-height:var(--lh-relaxed);">
                Lab-grown diamonds with zero mining impact. Recycled precious metals. Conflict-free, always.
              </p>
            </div>
            <div>
              <div style="font-size:2.5rem;color:var(--accent-gold);margin-bottom:var(--sp-4);"><i class="ph ph-hand"></i></div>
              <h3 style="font-family:var(--font-display);font-size:var(--fs-h4);margin-bottom:var(--sp-3);">Artisan Craftsmanship</h3>
              <p style="color:rgba(253,251,247,0.6);font-size:var(--fs-small);line-height:var(--lh-relaxed);">
                100% handmade by skilled artisans. No mass production, no shortcuts, no compromise on quality.
              </p>
            </div>
            <div>
              <div style="font-size:2.5rem;color:var(--accent-gold);margin-bottom:var(--sp-4);"><i class="ph ph-certificate"></i></div>
              <h3 style="font-family:var(--font-display);font-size:var(--fs-h4);margin-bottom:var(--sp-3);">Certified Quality</h3>
              <p style="color:rgba(253,251,247,0.6);font-size:var(--fs-small);line-height:var(--lh-relaxed);">
                E-F Color, VS1-VS2 Clarity grading. IGI Lab Reports for stones ≥1.00 CT. 1-year structural warranty.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="section text-center" style="background:var(--bg-secondary);">
        <div class="container">
          <p class="section-eyebrow">Get in Touch</p>
          <h2 class="section-title" style="margin-bottom:var(--sp-4);">Let's Create Together</h2>
          <p style="color:var(--text-secondary);max-width:500px;margin:0 auto var(--sp-6);line-height:var(--lh-relaxed);">
            Have a question or a custom design in mind? Our team is here to help bring your vision to life.
          </p>
          <p style="font-size:var(--fs-body);margin-bottom:var(--sp-6);">
            <i class="ph ph-envelope-simple" style="color:var(--accent-gold);margin-right:var(--sp-2);"></i>
            <a href="mailto:contact.pinksjewels@gmail.com" style="color:var(--text-primary);font-weight:var(--fw-medium);">contact.pinksjewels@gmail.com</a>
          </p>
          <a href="#/bespoke" class="btn btn-primary btn-lg">Start Custom Design</a>
        </div>
      </section>
    </div>`;
});

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initCartDrawer();
  initRouter();
});
