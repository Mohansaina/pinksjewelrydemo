// ============================================
// HOMEPAGE — The Artisanal Narrative
// ============================================
import { getState } from '../store.js';
import { formatPrice } from '../utils/currency.js';
import { observeReveal } from '../utils/intersection.js';
import { getFeaturedProducts } from '../data/products.js';
import { getStartingPrice } from '../data/pricing-matrix.js';
import { renderHeader } from '../components/Header.js';

// Product image mapping
const PRODUCT_IMAGES = {
  'twig-solitaire-ring': '/images/product-twig-ring.png',
  'black-diamond-branch-ring': '/images/product-black-ring.png',
  'classic-solitaire-engagement': '/images/product-solitaire-ring.png',
  'hidden-halo-ring': '/images/product-solitaire-ring.png',
  'martini-diamond-studs': '/images/product-martini-studs.png',
  'forest-floor-ring': '/images/product-twig-ring.png',
  'moss-agate-nature-ring': '/images/product-twig-ring.png',
  'cushion-engagement-ring': '/images/product-solitaire-ring.png',
};

function getProductImage(product) {
  return PRODUCT_IMAGES[product.slug] || '/images/product-solitaire-ring.png';
}

const TESTIMONIALS = [
  {
    quote: "The craftsmanship is absolutely breathtaking. My twig ring looks like it was plucked from an enchanted forest. Every detail is perfect.",
    author: "Sarah M.",
    detail: "Enchanted Twig Solitaire — Custom Rose Gold",
    stars: 5,
  },
  {
    quote: "I sent them a sketch of my grandmother's ring and they recreated it with lab diamonds. I cried when I opened the box. Pure artistry.",
    author: "Jessica L.",
    detail: "Custom Bespoke Commission",
    stars: 5,
  },
  {
    quote: "The hidden halo ring exceeded every expectation. The surprise sparkle from the side is magical. My fiancée hasn't stopped staring at it.",
    author: "David R.",
    detail: "Whisper Halo Ring — 18K White Gold, 1.5CT",
    stars: 5,
  },
  {
    quote: "Incredibly responsive team. They helped me choose the perfect stone over video call. The quality rivals pieces at 5x the price.",
    author: "Priya K.",
    detail: "Martini Diamond Studs — 14K Yellow Gold",
    stars: 5,
  },
  {
    quote: "From ordering to receiving my custom eternity band in India took exactly 3 weeks. Stunning packaging, even better ring. 10/10.",
    author: "Aisha T.",
    detail: "Infinite Pavé Eternity Band — Platinum",
    stars: 5,
  },
];

export default function HomePage(container) {
  const state = getState();
  const featured = getFeaturedProducts();
  const currency = state.currency;

  container.innerHTML = `
    <!-- HERO -->
    <section class="hero" id="hero-section">
      <img class="hero__bg" src="/images/hero.png" alt="Luxury diamond jewelry macro photography" />
      <div class="hero__overlay"></div>
      <div class="hero__content">
        <p class="hero__eyebrow">Handcrafted Luxury Since 2021</p>
        <h1 class="hero__title">Nature's Architecture,<br/>Refined by Hand</h1>
        <p class="hero__subtitle">Ethically cultivated lab diamonds, meticulously handcrafted by master artisans into wearable works of art.</p>
        <a href="#/catalog" class="hero__cta">Explore Collections <i class="ph ph-arrow-right"></i></a>
      </div>
      <div class="hero__scroll-indicator">
        <span>Scroll</span>
        <i class="ph ph-caret-down"></i>
      </div>
    </section>

    <!-- VALUE PROPOSITION MARQUEE -->
    <section class="marquee-section">
      <div class="marquee-track">
        ${Array(2).fill(`
          <div class="marquee-item">
            <i class="ph ph-diamond marquee-item__icon"></i>
            <span>Ethically Cultivated Lab Diamonds</span>
          </div>
          <div class="marquee-item__divider"></div>
          <div class="marquee-item">
            <i class="ph ph-hand marquee-item__icon"></i>
            <span>Handmade by 8 Master Artisans</span>
          </div>
          <div class="marquee-item__divider"></div>
          <div class="marquee-item">
            <i class="ph ph-airplane-tilt marquee-item__icon"></i>
            <span>Global Express Delivery</span>
          </div>
          <div class="marquee-item__divider"></div>
          <div class="marquee-item">
            <i class="ph ph-certificate marquee-item__icon"></i>
            <span>IGI Certified Above 1CT</span>
          </div>
          <div class="marquee-item__divider"></div>
          <div class="marquee-item">
            <i class="ph ph-leaf marquee-item__icon"></i>
            <span>Sustainable & Conflict-Free</span>
          </div>
          <div class="marquee-item__divider"></div>
        `).join('')}
      </div>
    </section>

    <!-- DUAL COLLECTION SPLIT -->
    <section class="collections-split" id="collections-section">
      <a href="#/catalog?collection=raw-organic" class="collection-panel collection-panel--raw">
        <img class="collection-panel__bg" src="/images/collection-raw.png" alt="Raw & Organic Collection" />
        <div class="collection-panel__overlay"></div>
        <div class="collection-panel__content anim-reveal">
          <p class="collection-panel__eyebrow">Collection I</p>
          <h2 class="collection-panel__title">The Raw &<br/>Organic Line</h2>
          <p class="collection-panel__desc">Tree branch rings, twig settings, raw uncut diamonds, and alternative bridal. Gothic-boho elegance rooted in nature's untamed beauty.</p>
          <span class="collection-panel__link">Discover <i class="ph ph-arrow-right"></i></span>
        </div>
      </a>
      <a href="#/catalog?collection=refined-minimalist" class="collection-panel collection-panel--refined">
        <img class="collection-panel__bg" src="/images/collection-refined.png" alt="Refined Minimalist Collection" />
        <div class="collection-panel__overlay"></div>
        <div class="collection-panel__content anim-reveal delay-2">
          <p class="collection-panel__eyebrow">Collection II</p>
          <h2 class="collection-panel__title">The Refined<br/>Minimalist Line</h2>
          <p class="collection-panel__desc">Clean solitaire engagement rings, hidden-halo designs, martini studs, and gallery-set pendants. Pure, timeless brilliance.</p>
          <span class="collection-panel__link">Discover <i class="ph ph-arrow-right"></i></span>
        </div>
      </a>
    </section>

    <!-- SIGNATURE PIECES -->
    <section class="signature-section section" id="signature-section">
      <div class="container">
        <div class="text-center anim-reveal" style="margin-bottom:var(--sp-7);">
          <p class="section-eyebrow">Curated Selection</p>
          <h2 class="section-title">Signature Pieces</h2>
        </div>
        <div class="signature-scroll">
          ${featured.map(p => `
            <a href="#/product/${p.slug}" class="signature-card anim-reveal-scale">
              <img class="signature-card__image" src="${getProductImage(p)}" alt="${p.name}" />
              <h3 class="signature-card__name">${p.name}</h3>
              <p class="signature-card__price">
                <span style="font-size:var(--fs-xs);color:var(--text-muted);">From </span>
                ${formatPrice(getStartingPrice(p.basePrice), currency)}
              </p>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- CRAFTSMANSHIP -->
    <section class="craftsmanship-section section" id="craftsmanship-section">
      <div class="container">
        <div class="grid-asymmetric">
          <div class="anim-reveal-left">
            <img class="craftsmanship-image" src="/images/craftsmanship.png" alt="Master artisan handcrafting jewelry" />
          </div>
          <div class="craftsmanship-content anim-reveal-right">
            <p class="section-eyebrow">Our Craft</p>
            <h2 class="section-title" style="margin-bottom:var(--sp-5);">Handmade by<br/>Master Artisans</h2>
            <p class="craftsmanship-text">
              Every Pinksjewel piece is born in our dedicated ateliers in India, where a team 
              of 8 master artisans brings decades of inherited craftsmanship to each creation. 
              From the initial wax carving to the final polish, every step is performed by hand — 
              no mass production, no shortcuts, no compromise.
            </p>
            <p class="craftsmanship-text">
              Our lab-grown diamonds are ethically cultivated with zero mining impact, graded to 
              premium E-F Color and VS1-VS2 Clarity specifications. Stones at or above 1.00 carat 
              ship with an independently certified IGI Lab Report.
            </p>
            <div class="craftsmanship-stats">
              <div class="stat-item">
                <div class="stat-item__number" data-count="8">8</div>
                <div class="stat-item__label">Master Artisans</div>
              </div>
              <div class="stat-item">
                <div class="stat-item__number" data-count="2500">2,500+</div>
                <div class="stat-item__label">Pieces Crafted</div>
              </div>
              <div class="stat-item">
                <div class="stat-item__number" data-count="45">45+</div>
                <div class="stat-item__label">Countries Served</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="testimonials-section section" id="testimonials-section">
      <div class="container-narrow">
        <div class="text-center anim-reveal" style="margin-bottom:var(--sp-6);">
          <p class="section-eyebrow" style="color:var(--accent-gold);">Customer Stories</p>
          <h2 class="section-title" style="color:var(--text-inverse);">Voices of Trust</h2>
        </div>
        <div class="testimonial-slider" id="testimonial-slider">
          <div class="testimonial-track" id="testimonial-track">
            ${TESTIMONIALS.map(t => `
              <div class="testimonial-card">
                <div class="testimonial-card__stars stars">
                  ${Array(t.stars).fill('<i class="ph-bold ph-star"></i>').join('')}
                </div>
                <p class="testimonial-card__quote">"${t.quote}"</p>
                <p class="testimonial-card__author">${t.author}</p>
                <p class="testimonial-card__detail">${t.detail}</p>
              </div>
            `).join('')}
          </div>
          <div class="testimonial-dots" id="testimonial-dots">
            ${TESTIMONIALS.map((_, i) => `
              <div class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section" style="background:var(--bg-secondary);">
      <div class="container text-center">
        <div class="anim-reveal" style="max-width:600px;margin:0 auto;">
          <p class="section-eyebrow">Begin Your Story</p>
          <h2 class="section-title" style="margin-bottom:var(--sp-4);">Create Something<br/>Uniquely Yours</h2>
          <p class="section-subtitle" style="margin:0 auto var(--sp-6);">
            Have a vision? Our artisans will bring it to life. From custom engagement rings 
            to heirloom recreations, we make the extraordinary.
          </p>
          <div style="display:flex;gap:var(--sp-4);justify-content:center;flex-wrap:wrap;">
            <a href="#/bespoke" class="btn btn-primary btn-lg">Start Custom Design</a>
            <a href="#/catalog" class="btn btn-outline btn-lg">Browse Collections</a>
          </div>
        </div>
      </div>
    </section>
  `;

  // Re-render header for transparent mode
  renderHeader();

  // ── Testimonial Slider ──
  let currentSlide = 0;
  const track = document.getElementById('testimonial-track');
  const dots = document.querySelectorAll('.testimonial-dot');

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
  });

  // Auto-advance
  let autoPlay = setInterval(() => {
    goToSlide((currentSlide + 1) % TESTIMONIALS.length);
  }, 5000);

  const slider = document.getElementById('testimonial-slider');
  slider?.addEventListener('mouseenter', () => clearInterval(autoPlay));
  slider?.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => {
      goToSlide((currentSlide + 1) % TESTIMONIALS.length);
    }, 5000);
  });

  // ── Scroll Reveal ──
  const disconnectReveal = observeReveal(container);

  // Return cleanup
  return () => {
    clearInterval(autoPlay);
    disconnectReveal();
  };
}
