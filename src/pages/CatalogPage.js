// ============================================
// CATALOG PAGE — Product Listing & Filters
// ============================================
import { getState, setState, subscribe } from '../store.js';
import { formatPrice } from '../utils/currency.js';
import { observeReveal } from '../utils/intersection.js';
import { getStartingPrice } from '../data/pricing-matrix.js';
import products, { filterProducts, sortProducts } from '../data/products.js';
import { METALS, STONES, SHAPES } from '../data/options.js';
import { renderHeader } from '../components/Header.js';

const PRODUCT_IMAGES = {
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

const CATEGORIES = [
  { id: 'ring', name: 'Rings' },
  { id: 'earring', name: 'Earrings' },
  { id: 'pendant', name: 'Pendants' },
  { id: 'necklace', name: 'Necklaces' },
];

const COLLECTIONS = [
  { id: 'raw-organic', name: 'Raw & Organic' },
  { id: 'refined-minimalist', name: 'Refined Minimalist' },
];

export default function CatalogPage(container) {
  const state = getState();
  renderHeader();

  function getFiltered() {
    const f = getState().activeFilters;
    let result = filterProducts(f);
    result = sortProducts(result, getState().sort);
    return result;
  }

  function render() {
    const filtered = getFiltered();
    const currency = getState().currency;
    const filters = getState().activeFilters;

    const activeFilterPills = [];
    Object.entries(filters).forEach(([key, vals]) => {
      vals.forEach(v => {
        const label = findFilterLabel(key, v);
        activeFilterPills.push({ key, value: v, label });
      });
    });

    container.innerHTML = `
      <div style="padding-top:var(--header-height);">
        <div class="container">
          <div class="catalog-header">
            <div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:var(--sp-3);">
              <div>
                <p class="section-eyebrow">Collections</p>
                <h1 class="section-title">Our Jewelry</h1>
              </div>
              <span class="catalog-header__count">${filtered.length} piece${filtered.length !== 1 ? 's' : ''}</span>
            </div>
            <div class="catalog-controls">
              <div style="display:flex;align-items:center;gap:var(--sp-3);">
                <button class="btn btn-ghost btn-sm catalog-filter-toggle" id="filter-toggle-btn">
                  <i class="ph ph-faders"></i> Filters
                </button>
                ${activeFilterPills.length > 0 ? `
                  <div class="active-filters">
                    ${activeFilterPills.map(p => `
                      <span class="chip" data-filter-key="${p.key}" data-filter-value="${p.value}">
                        ${p.label} <span class="chip__remove">&times;</span>
                      </span>
                    `).join('')}
                    <span class="filter-clear-all" id="clear-all-filters">Clear all</span>
                  </div>
                ` : ''}
              </div>
              <div class="catalog-sort">
                <span class="catalog-sort__label">Sort by</span>
                <select class="catalog-sort__select" id="sort-select">
                  <option value="featured" ${getState().sort === 'featured' ? 'selected' : ''}>Featured</option>
                  <option value="newest" ${getState().sort === 'newest' ? 'selected' : ''}>Newest</option>
                  <option value="price-low" ${getState().sort === 'price-low' ? 'selected' : ''}>Price: Low → High</option>
                  <option value="price-high" ${getState().sort === 'price-high' ? 'selected' : ''}>Price: High → Low</option>
                </select>
              </div>
            </div>
          </div>
          <div class="catalog-layout">
            <!-- Filter Sidebar -->
            <aside class="filter-sidebar" id="filter-sidebar">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--sp-4);display:none;" class="filter-sidebar__header-mobile">
                <h3 style="font-family:var(--font-display);font-size:var(--fs-h3);">Filters</h3>
                <button id="filter-close-btn" style="font-size:1.25rem;cursor:pointer;"><i class="ph ph-x"></i></button>
              </div>
              ${renderFilterSection('Collection', 'collection', COLLECTIONS, filters.collection)}
              ${renderFilterSection('Category', 'category', CATEGORIES, filters.category)}
              ${renderFilterSection('Metal', 'metal', METALS.filter(m => !m.requestOnly).map(m => ({ id: m.id, name: m.shortName || m.name })), filters.metal)}
              ${renderFilterSection('Stone', 'stone', STONES.slice(0, 6).map(s => ({ id: s.id, name: s.name })), filters.stone)}
              ${renderFilterSection('Shape', 'shape', SHAPES.slice(0, 6).map(s => ({ id: s.id, name: s.name })), filters.shape)}
            </aside>
            <!-- Product Grid -->
            <div class="product-grid" id="product-grid">
              ${filtered.length === 0 ? `
                <div class="no-results">
                  <div class="no-results__icon"><i class="ph ph-magnifying-glass"></i></div>
                  <h3 class="no-results__title">No pieces found</h3>
                  <p class="no-results__text">Try adjusting your filters to discover more.</p>
                </div>
              ` : filtered.map((p, i) => `
                <a href="#/product/${p.slug}" class="product-card anim-reveal delay-${(i % 3) + 1}">
                  <div class="product-card__image-wrap">
                    <img class="product-card__image product-card__image--primary" src="${PRODUCT_IMAGES[p.slug] || '/images/product-solitaire-ring.png'}" alt="${p.name}" />
                    ${p.badge ? `<span class="product-card__badge badge badge-dark">${p.badge}</span>` : ''}
                    <span class="product-card__quick-view">Quick View</span>
                  </div>
                  <div class="product-card__info">
                    <h3 class="product-card__name">${p.name}</h3>
                    <p class="product-card__tagline">${p.tagline}</p>
                    <p class="product-card__price">
                      <span class="product-card__price-from">From </span>
                      ${formatPrice(getStartingPrice(p.basePrice), currency)}
                    </p>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    bindEvents();
    observeReveal(container);
  }

  function renderFilterSection(title, key, options, activeValues) {
    return `
      <div class="filter-section">
        <div class="filter-section__title">${title} <i class="ph ph-caret-down"></i></div>
        <div class="filter-options">
          ${options.map(opt => `
            <label class="filter-option">
              <input type="checkbox" class="checkbox-input filter-checkbox" 
                data-filter-key="${key}" data-filter-value="${opt.id}"
                ${activeValues?.includes(opt.id) ? 'checked' : ''} />
              <span class="filter-option__label">${opt.name}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }

  function findFilterLabel(key, value) {
    const allOpts = { collection: COLLECTIONS, category: CATEGORIES, metal: METALS, stone: STONES, shape: SHAPES };
    const list = allOpts[key] || [];
    const found = list.find(o => o.id === value);
    return found ? (found.shortName || found.name) : value;
  }

  function bindEvents() {
    // Sort
    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      setState({ sort: e.target.value });
      render();
    });

    // Filter checkboxes
    document.querySelectorAll('.filter-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.filterKey;
        const value = cb.dataset.filterValue;
        const filters = { ...getState().activeFilters };
        if (cb.checked) {
          filters[key] = [...(filters[key] || []), value];
        } else {
          filters[key] = (filters[key] || []).filter(v => v !== value);
        }
        setState({ activeFilters: filters });
        render();
      });
    });

    // Active filter pill removal
    document.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.filterKey;
        const value = chip.dataset.filterValue;
        const filters = { ...getState().activeFilters };
        filters[key] = (filters[key] || []).filter(v => v !== value);
        setState({ activeFilters: filters });
        render();
      });
    });

    // Clear all
    document.getElementById('clear-all-filters')?.addEventListener('click', () => {
      setState({ activeFilters: { metal: [], goldColor: [], stone: [], caratTier: [], shape: [], collection: [], category: [] } });
      render();
    });

    // Mobile filter toggle
    document.getElementById('filter-toggle-btn')?.addEventListener('click', () => {
      document.getElementById('filter-sidebar')?.classList.toggle('open');
    });
    document.getElementById('filter-close-btn')?.addEventListener('click', () => {
      document.getElementById('filter-sidebar')?.classList.remove('open');
    });
  }

  render();

  return () => {};
}
