// ============================================
// PRODUCT PAGE — High-Converting PDP
// ============================================
import { getState, addToCart } from '../store.js';
import { formatPrice } from '../utils/currency.js';
import { observeReveal } from '../utils/intersection.js';
import { calculatePrice } from '../data/pricing-matrix.js';
import { getProductBySlug } from '../data/products.js';
import { METALS, GOLD_COLORS, STONES, SHAPES, RING_SIZES, EARRING_CLOSURES, CARAT_WEIGHTS_RING, CARAT_WEIGHTS_EARRING } from '../data/options.js';
import { showToast } from '../components/Toast.js';
import { renderHeader } from '../components/Header.js';

const IMG_MAP = {
  'twig-solitaire-ring': '/images/product-twig-ring.png',
  'black-diamond-branch-ring': '/images/product-black-ring.png',
  'raw-diamond-vine-pendant': '/images/product-bezel-pendant.png',
  'organic-bark-band': '/images/product-twig-ring.png',
  'raw-cluster-studs': '/images/product-martini-studs.png',
  'moss-agate-nature-ring': '/images/product-twig-ring.png',
  'serpent-wrap-ring': '/images/product-black-ring.png',
  'raw-twig-hoops': '/images/product-martini-studs.png',
  'classic-solitaire-engagement': '/images/product-solitaire-ring.png',
  'hidden-halo-ring': '/images/product-solitaire-ring.png',
  'martini-diamond-studs': '/images/product-martini-studs.png',
  'bezel-solitaire-pendant': '/images/product-bezel-pendant.png',
  'three-stone-ring': '/images/product-solitaire-ring.png',
  'pave-eternity-band': '/images/product-solitaire-ring.png',
  'emerald-drop-earrings': '/images/product-martini-studs.png',
  'minimalist-bar-necklace': '/images/product-bezel-pendant.png',
  'cushion-engagement-ring': '/images/product-solitaire-ring.png',
  'oval-halo-ring': '/images/product-solitaire-ring.png',
  'pearl-diamond-studs': '/images/product-martini-studs.png',
};

export default function ProductPage(container, params) {
  const product = getProductBySlug(params.id);
  if (!product) {
    container.innerHTML = `<div style="min-height:60vh;display:flex;align-items:center;justify-content:center;padding-top:var(--header-height);"><h1 style="font-family:var(--font-display);font-size:var(--fs-h2);">Product not found</h1></div>`;
    return;
  }

  renderHeader();
  const currency = getState().currency;
  const mainImg = IMG_MAP[product.slug] || '/images/product-solitaire-ring.png';

  // Defaults
  let selectedMetal = product.availableMetals[0];
  let selectedGoldColor = product.availableGoldColors?.[0] || null;
  let selectedStone = product.availableStones[0];
  let selectedShape = product.availableShapes[0];
  const caratOptions = product.category === 'earring' ? CARAT_WEIGHTS_EARRING : CARAT_WEIGHTS_RING;
  let selectedCarat = caratOptions[0].value;
  let selectedSize = product.sizingType === 'ring' ? RING_SIZES[12] : null; // US 6
  let selectedClosure = product.sizingType === 'earring' ? EARRING_CLOSURES[0] : null;
  let qty = 1;
  let uploadedFiles = [];

  function getPrice() {
    return calculatePrice(product.basePrice, selectedMetal, selectedStone, selectedCarat);
  }

  function render() {
    const priceResult = getPrice();
    const metalObj = METALS.find(m => m.id === selectedMetal);
    const stoneObj = STONES.find(s => s.id === selectedStone);
    const shapeObj = SHAPES.find(s => s.id === selectedShape);
    const collLabel = product.collection === 'raw-organic' ? 'Raw & Organic' : 'Refined Minimalist';

    container.innerHTML = `
    <div class="pdp-section">
      <div class="container">
        <div class="pdp-breadcrumb">
          <a href="#/">Home</a> <span class="pdp-breadcrumb__sep">/</span>
          <a href="#/catalog">Collections</a> <span class="pdp-breadcrumb__sep">/</span>
          <span style="color:var(--text-primary);">${product.name}</span>
        </div>
        <div class="split-view">
          <!-- Gallery -->
          <div class="split-view__sticky">
            <div class="pdp-gallery">
              <div class="pdp-gallery__thumbs">
                <img class="pdp-gallery__thumb active" src="${mainImg}" alt="${product.name}" />
                <img class="pdp-gallery__thumb" src="/images/craftsmanship.png" alt="Craftsmanship detail" />
                <img class="pdp-gallery__thumb" src="${product.collection === 'raw-organic' ? '/images/collection-raw.png' : '/images/collection-refined.png'}" alt="Collection" />
              </div>
              <div class="pdp-gallery__main">
                <img id="pdp-main-image" src="${mainImg}" alt="${product.name}" />
              </div>
            </div>
          </div>

          <!-- Info & Configurator -->
          <div class="pdp-info">
            <p class="pdp-info__collection">${collLabel}</p>
            <h1 class="pdp-info__name">${product.name}</h1>
            <p class="pdp-info__tagline">${product.tagline}</p>
            <div class="pdp-info__price" id="pdp-price">
              ${priceResult.isQuoteOnly
                ? '<span>Contact for Price</span>'
                : `<span>${formatPrice(priceResult.price, currency)}</span>`}
              <span class="pdp-info__price-note">${priceResult.isQuoteOnly ? '' : 'Configured price'}</span>
            </div>
            <p style="font-size:var(--fs-body);color:var(--text-secondary);line-height:var(--lh-relaxed);margin-bottom:var(--sp-6);">
              ${product.description}
            </p>

            <!-- Metal -->
            <div class="config-section">
              <div class="config-section__label">
                Metal <span class="config-section__selected">— ${metalObj?.name}</span>
              </div>
              <div class="config-swatches">
                ${product.availableMetals.map(m => {
                  const mo = METALS.find(x => x.id === m);
                  return `<button class="config-swatch ${m === selectedMetal ? 'active' : ''} ${mo?.requestOnly ? 'disabled' : ''}" data-config="metal" data-value="${m}">${mo?.shortName || mo?.name}${mo?.requestOnly ? ' ✦' : ''}</button>`;
                }).join('')}
              </div>
            </div>

            <!-- Gold Color -->
            ${selectedMetal.includes('gold') ? `
            <div class="config-section">
              <div class="config-section__label">Gold Color <span class="config-section__selected">— ${GOLD_COLORS.find(g => g.id === selectedGoldColor)?.name || ''}</span></div>
              <div class="swatch-group">
                ${GOLD_COLORS.map(g => `
                  <div class="swatch ${g.swatch} ${g.id === selectedGoldColor ? 'active' : ''}" data-config="goldColor" data-value="${g.id}" title="${g.name}"></div>
                `).join('')}
              </div>
            </div>` : ''}

            <!-- Stone -->
            <div class="config-section">
              <div class="config-section__label">Stone <span class="config-section__selected">— ${stoneObj?.name}</span></div>
              <div class="config-swatches">
                ${product.availableStones.map(s => {
                  const so = STONES.find(x => x.id === s);
                  return `<button class="config-swatch ${s === selectedStone ? 'active' : ''}" data-config="stone" data-value="${s}">${so?.name}</button>`;
                }).join('')}
              </div>
            </div>

            <!-- Shape -->
            <div class="config-section">
              <div class="config-section__label">Cut / Shape <span class="config-section__selected">— ${shapeObj?.name}</span></div>
              <div class="config-swatches">
                ${product.availableShapes.map(s => {
                  const so = SHAPES.find(x => x.id === s);
                  return `<button class="config-swatch ${s === selectedShape ? 'active' : ''}" data-config="shape" data-value="${s}">${so?.name}</button>`;
                }).join('')}
              </div>
            </div>

            <!-- Carat -->
            <div class="config-section">
              <div class="config-section__label">Carat Weight</div>
              <select class="select-field" id="carat-select">
                ${caratOptions.map(c => `<option value="${c.value}" ${c.value === selectedCarat ? 'selected' : ''}>${c.name}</option>`).join('')}
              </select>
            </div>

            <!-- Size / Closure -->
            ${product.sizingType === 'ring' ? `
            <div class="config-section">
              <div class="config-section__label">Ring Size (US)</div>
              <select class="select-field" id="size-select">
                ${RING_SIZES.map(s => `<option value="${s.id}" ${s.id === selectedSize?.id ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>` : product.sizingType === 'earring' ? `
            <div class="config-section">
              <div class="config-section__label">Earring Closure</div>
              <select class="select-field" id="closure-select">
                ${EARRING_CLOSURES.map(c => `<option value="${c.id}" ${c.id === selectedClosure?.id ? 'selected' : ''}>${c.name}</option>`).join('')}
              </select>
            </div>` : ''}

            <!-- Memorabilia Upload -->
            ${product.supportsMemorabiliaUpload ? `
            <div class="config-section">
              <div class="config-section__label" style="margin-bottom:var(--sp-4);">Personalize with Memorabilia</div>
              <div class="file-upload" id="file-upload-zone">
                <input type="file" id="file-input" accept=".png,.jpg,.jpeg,.pdf" multiple style="display:none;" />
                <div class="file-upload__icon"><i class="ph ph-upload-simple"></i></div>
                <p class="file-upload__title">Drag & Drop or Click to Upload</p>
                <p class="file-upload__desc">Upload a photo of real handwriting, a loved one's fingerprint, or a custom sketch. Our artisans will engrave it identically into your piece.<br/><span style="color:var(--text-muted);">PNG, JPG, PDF — Max 5MB</span></p>
                <div class="file-upload__previews" id="file-previews"></div>
              </div>
            </div>` : ''}

            <!-- Engraving -->
            ${product.supportsEngraving ? `
            <div class="config-section">
              <div class="input-group">
                <label class="input-label">Custom Engraving (Optional)</label>
                <input type="text" class="input-field" id="engraving-input" placeholder="e.g., Forever Yours, A.M. + J.K." maxlength="30" />
                <span class="input-helper">Up to 30 characters</span>
              </div>
            </div>` : ''}

            <!-- Quantity & Add to Cart -->
            <div style="display:flex;gap:var(--sp-4);align-items:center;margin-bottom:var(--sp-5);">
              <div class="cart-item__qty" style="border:1px solid var(--border-subtle);border-radius:var(--radius-sm);">
                <button id="qty-dec" style="width:40px;height:40px;">−</button>
                <span id="qty-display" style="min-width:30px;text-align:center;">${qty}</span>
                <button id="qty-inc" style="width:40px;height:40px;">+</button>
              </div>
            </div>
            <button class="pdp-add-to-cart" id="add-to-cart-btn">
              ${priceResult.isQuoteOnly ? 'Request Custom Quote' : 'Add to Cart'}
            </button>

            <!-- Trust Accordions -->
            <div class="accordion" id="trust-accordions">
              <div class="accordion-item">
                <button class="accordion-trigger" data-accordion="0">
                  <span>Materials & Stone Specifications</span>
                  <i class="ph ph-plus accordion-trigger__icon"></i>
                </button>
                <div class="accordion-content"><div class="accordion-content__inner">
                  <p><strong>Diamond Quality:</strong> E-F Color, VS1-VS2 Clarity (Premium Lab-Grown)</p>
                  <p style="margin-top:8px;"><strong>IGI Certification:</strong> Any center stone at or above 1.00 CT includes a certified IGI (International Gemological Institute) Lab Report.</p>
                  <p style="margin-top:8px;"><strong>Metals:</strong> 925 Sterling Silver, 14K/18K Solid Gold (Rose, Yellow, White), Platinum available upon custom request.</p>
                  <p style="margin-top:8px;"><strong>Craftsmanship:</strong> 100% handmade by master artisans. No mass production.</p>
                </div></div>
              </div>
              <div class="accordion-item">
                <button class="accordion-trigger" data-accordion="1">
                  <span>Shipping & Lead Times</span>
                  <i class="ph ph-plus accordion-trigger__icon"></i>
                </button>
                <div class="accordion-content"><div class="accordion-content__inner">
                  <p><strong>Production:</strong> Handmade to order in our India ateliers. Leaves facility in 2–3 weeks (10–12 business days).</p>
                  <p style="margin-top:8px;"><strong>Shipping:</strong> 100% tracked international express shipping worldwide.</p>
                  <p style="margin-top:8px;"><strong>Phone Number:</strong> Required at checkout per international carrier delivery guidelines.</p>
                </div></div>
              </div>
              <div class="accordion-item">
                <button class="accordion-trigger" data-accordion="2">
                  <span>Warranty & Returns</span>
                  <i class="ph ph-plus accordion-trigger__icon"></i>
                </button>
                <div class="accordion-content"><div class="accordion-content__inner">
                  <p><strong>Warranty:</strong> 1-year structural warranty covering manufacturing defects.</p>
                  <p style="margin-top:8px;"><strong>Returns:</strong> 30-day return window from delivery date.</p>
                  <p style="margin-top:12px;color:var(--error);font-weight:500;">⚠ Important: Custom-engraved pieces, eternity bands, and sale items are completely non-refundable due to their bespoke nature.</p>
                </div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;

    bindEvents();
    observeReveal(container);
  }

  function bindEvents() {
    // Config swatches
    container.querySelectorAll('.config-swatch:not(.disabled)').forEach(btn => {
      btn.addEventListener('click', () => {
        const config = btn.dataset.config;
        const value = btn.dataset.value;
        if (config === 'metal') { selectedMetal = value; if (!value.includes('gold')) selectedGoldColor = null; else if (!selectedGoldColor) selectedGoldColor = GOLD_COLORS[0].id; }
        if (config === 'stone') selectedStone = value;
        if (config === 'shape') selectedShape = value;
        render();
      });
    });

    // Gold color swatches
    container.querySelectorAll('.swatch[data-config="goldColor"]').forEach(sw => {
      sw.addEventListener('click', () => { selectedGoldColor = sw.dataset.value; render(); });
    });

    // Carat select
    document.getElementById('carat-select')?.addEventListener('change', (e) => { selectedCarat = parseFloat(e.target.value); render(); });

    // Size select
    document.getElementById('size-select')?.addEventListener('change', (e) => { selectedSize = RING_SIZES.find(s => s.id === e.target.value); });

    // Closure select
    document.getElementById('closure-select')?.addEventListener('change', (e) => { selectedClosure = EARRING_CLOSURES.find(c => c.id === e.target.value); });

    // Quantity
    document.getElementById('qty-dec')?.addEventListener('click', () => { if (qty > 1) { qty--; document.getElementById('qty-display').textContent = qty; } });
    document.getElementById('qty-inc')?.addEventListener('click', () => { qty++; document.getElementById('qty-display').textContent = qty; });

    // Thumbnail click
    container.querySelectorAll('.pdp-gallery__thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        container.querySelectorAll('.pdp-gallery__thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        document.getElementById('pdp-main-image').src = thumb.src;
      });
    });

    // File upload
    const uploadZone = document.getElementById('file-upload-zone');
    const fileInput = document.getElementById('file-input');
    if (uploadZone && fileInput) {
      uploadZone.addEventListener('click', () => fileInput.click());
      uploadZone.addEventListener('dragover', (e) => { e.preventDefault(); uploadZone.classList.add('dragover'); });
      uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
      uploadZone.addEventListener('drop', (e) => { e.preventDefault(); uploadZone.classList.remove('dragover'); handleFiles(e.dataTransfer.files); });
      fileInput.addEventListener('change', () => handleFiles(fileInput.files));
    }

    // Accordions
    container.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const content = item.querySelector('.accordion-content');
        const isActive = item.classList.contains('active');
        container.querySelectorAll('.accordion-item').forEach(ai => { ai.classList.remove('active'); ai.querySelector('.accordion-content').style.maxHeight = '0'; });
        if (!isActive) { item.classList.add('active'); content.style.maxHeight = content.scrollHeight + 'px'; }
      });
    });

    // Add to cart
    document.getElementById('add-to-cart-btn')?.addEventListener('click', () => {
      const priceResult = getPrice();
      if (priceResult.isQuoteOnly) {
        window.location.hash = '/bespoke';
        return;
      }
      const metalObj = METALS.find(m => m.id === selectedMetal);
      const stoneObj = STONES.find(s => s.id === selectedStone);
      const opts = [metalObj?.name, selectedGoldColor ? GOLD_COLORS.find(g => g.id === selectedGoldColor)?.name : '', stoneObj?.name, selectedCarat + (product.category === 'earring' ? ' CTW' : ' CT')].filter(Boolean).join(' · ');
      addToCart({
        productId: product.id,
        name: product.name,
        price: priceResult.price,
        image: IMG_MAP[product.slug] || '/images/product-solitaire-ring.png',
        metal: selectedMetal,
        goldColor: selectedGoldColor,
        stone: selectedStone,
        shape: selectedShape,
        carat: selectedCarat,
        size: selectedSize?.name || selectedClosure?.name || '',
        engraving: document.getElementById('engraving-input')?.value || '',
        optionsSummary: opts,
        qty,
      });
      showToast(`${product.name} added to cart`);
      import('../store.js').then(mod => mod.toggleCart(true));
    });
  }

  function handleFiles(files) {
    const previews = document.getElementById('file-previews');
    Array.from(files).forEach(file => {
      if (!['image/png', 'image/jpeg', 'application/pdf'].includes(file.type)) return;
      if (file.size > 5 * 1024 * 1024) return;
      uploadedFiles.push(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const div = document.createElement('div');
        div.className = 'file-preview';
        if (file.type === 'application/pdf') {
          div.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:var(--bg-secondary);font-size:var(--fs-xs);color:var(--text-muted);">PDF</div><div class="file-preview__remove">&times;</div>`;
        } else {
          div.innerHTML = `<img src="${e.target.result}" alt="${file.name}" /><div class="file-preview__remove">&times;</div>`;
        }
        div.querySelector('.file-preview__remove').addEventListener('click', (ev) => { ev.stopPropagation(); div.remove(); uploadedFiles = uploadedFiles.filter(f => f !== file); });
        previews.appendChild(div);
      };
      reader.readAsDataURL(file);
    });
  }

  render();
  return () => {};
}
