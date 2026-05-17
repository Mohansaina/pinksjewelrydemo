// ============================================
// HEADER — Luxury Sticky Navigation
// ============================================
import { getState, setState, subscribe, toggleCart, getCartCount } from '../store.js';
import { getCurrencies } from '../utils/currency.js';
import { navigate } from '../router.js';

export function renderHeader() {
  const header = document.getElementById('site-header');
  const state = getState();
  const currencies = getCurrencies();

  header.className = 'site-header';
  header.innerHTML = `
    <div class="header-inner">
      <a href="#/" class="header-logo" id="header-logo">Pinks<span>jewel</span></a>
      
      <nav class="header-nav" id="header-nav">
        <a href="#/" class="header-nav__link">Home</a>
        <a href="#/catalog" class="header-nav__link">Collections</a>
        <a href="#/bespoke" class="header-nav__link">Bespoke</a>
        <a href="#/about" class="header-nav__link">Our Story</a>
      </nav>
      
      <div class="header-actions">
        <div class="currency-dropdown" id="currency-dropdown">
          <button class="header-actions__btn" id="currency-btn" aria-label="Select currency">
            <span style="font-size:var(--fs-xs);font-weight:var(--fw-semibold);letter-spacing:var(--ls-wide);">${state.currency}</span>
          </button>
          <div class="currency-dropdown__menu" id="currency-menu" style="display:none;">
            ${currencies.map(c => `
              <div class="currency-dropdown__item ${c.code === state.currency ? 'active' : ''}" data-currency="${c.code}">
                <span>${c.symbol}</span> ${c.code}
              </div>
            `).join('')}
          </div>
        </div>
        
        <button class="header-actions__btn" id="cart-btn" aria-label="Open cart">
          <i class="ph ph-tote"></i>
          ${getCartCount() > 0 ? `<span class="cart-count" id="cart-count">${getCartCount()}</span>` : ''}
        </button>
        
        <button class="mobile-menu-btn header-actions__btn" id="mobile-menu-btn" aria-label="Menu">
          <i class="ph ph-list"></i>
        </button>
      </div>
    </div>
  `;

  // ── Events ──
  const currencyBtn = document.getElementById('currency-btn');
  const currencyMenu = document.getElementById('currency-menu');
  const cartBtn = document.getElementById('cart-btn');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');

  currencyBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currencyMenu.style.display = currencyMenu.style.display === 'none' ? 'block' : 'none';
  });

  currencyMenu.addEventListener('click', (e) => {
    const item = e.target.closest('.currency-dropdown__item');
    if (item) {
      setState({ currency: item.dataset.currency });
      currencyMenu.style.display = 'none';
      renderHeader();
    }
  });

  document.addEventListener('click', () => {
    currencyMenu.style.display = 'none';
  });

  cartBtn.addEventListener('click', () => toggleCart(true));

  mobileMenuBtn.addEventListener('click', () => {
    showMobileMenu();
  });

  // ── Scroll behavior ──
  const isHome = window.location.hash === '#/' || window.location.hash === '' || window.location.hash === '#';
  if (isHome) {
    header.classList.add('transparent');
  }

  const handleScroll = () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
      header.classList.remove('transparent');
    } else if (isHome) {
      header.classList.remove('scrolled');
      header.classList.add('transparent');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Subscribe to cart changes
  subscribe('cart', () => {
    const countEl = document.getElementById('cart-count');
    const count = getCartCount();
    if (countEl) {
      countEl.textContent = count;
      countEl.style.display = count > 0 ? 'flex' : 'none';
    } else if (count > 0) {
      const btn = document.getElementById('cart-btn');
      if (btn) {
        const span = document.createElement('span');
        span.className = 'cart-count';
        span.id = 'cart-count';
        span.textContent = count;
        btn.appendChild(span);
      }
    }
  });
}

function showMobileMenu() {
  const existing = document.querySelector('.mobile-menu');
  if (existing) { existing.remove(); return; }

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.innerHTML = `
    <button class="mobile-menu__close" id="mobile-menu-close"><i class="ph ph-x"></i></button>
    <nav class="mobile-menu__nav">
      <a href="#/" class="mobile-menu__link">Home</a>
      <a href="#/catalog" class="mobile-menu__link">Collections</a>
      <a href="#/bespoke" class="mobile-menu__link">Bespoke</a>
      <a href="#/about" class="mobile-menu__link">Our Story</a>
    </nav>
  `;
  document.body.appendChild(menu);

  menu.querySelector('#mobile-menu-close').addEventListener('click', () => menu.remove());
  menu.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', () => menu.remove());
  });
}
