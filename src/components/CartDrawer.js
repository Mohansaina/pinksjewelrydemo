// ============================================
// CART DRAWER — Slide-out Cart
// ============================================
import { getState, subscribe, toggleCart, removeFromCart, updateCartQty, getCartSubtotal } from '../store.js';
import { formatPrice } from '../utils/currency.js';

let isRendered = false;

export function initCartDrawer() {
  subscribe('cartOpen', (open) => {
    if (open) renderCartDrawer();
    else closeCartDrawer();
  });

  subscribe('cart', () => {
    if (getState().cartOpen) renderCartDrawer();
  });
}

function renderCartDrawer() {
  const root = document.getElementById('cart-drawer-root');
  const state = getState();
  const { cart, currency } = state;
  
  root.innerHTML = `
    <div class="overlay" id="cart-overlay"></div>
    <div class="cart-drawer" id="cart-drawer">
      <div class="cart-drawer__header">
        <h2 class="cart-drawer__title">Your Cart</h2>
        <button class="cart-drawer__close" id="cart-close-btn"><i class="ph ph-x"></i></button>
      </div>
      
      ${cart.length === 0 ? `
        <div class="cart-empty">
          <div class="cart-empty__icon"><i class="ph ph-tote"></i></div>
          <h3 class="cart-empty__title">Your cart is empty</h3>
          <p class="cart-empty__text">Discover our handcrafted collections</p>
          <a href="#/catalog" class="btn btn-primary" id="cart-shop-btn">Shop Now</a>
        </div>
      ` : `
        <div class="cart-drawer__items">
          ${cart.map(item => `
            <div class="cart-item" data-key="${item.key}">
              <img class="cart-item__image" src="${item.image || '/images/product-solitaire-ring.png'}" alt="${item.name}" />
              <div class="cart-item__info">
                <div class="cart-item__name">${item.name}</div>
                <div class="cart-item__options">${item.optionsSummary || ''}</div>
                <div class="cart-item__bottom">
                  <div class="cart-item__qty">
                    <button class="cart-qty-btn" data-key="${item.key}" data-action="dec">−</button>
                    <span>${item.qty}</span>
                    <button class="cart-qty-btn" data-key="${item.key}" data-action="inc">+</button>
                  </div>
                  <div class="cart-item__price">${formatPrice(item.price * item.qty, currency)}</div>
                </div>
                <div class="cart-item__remove" data-key="${item.key}">Remove</div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="cart-drawer__footer">
          <div class="cart-drawer__extras">
            <label class="checkbox-group" style="margin-bottom:var(--sp-3);">
              <input type="checkbox" class="checkbox-input" checked />
              <span class="checkbox-label" style="font-size:var(--fs-small);">Complimentary Sustainable Gift Packaging</span>
            </label>
            <div class="gift-note-toggle" id="gift-note-toggle">
              <i class="ph ph-pencil-simple"></i> Add a Handwritten Gift Note
            </div>
            <div class="gift-note-area" id="gift-note-area" style="display:none;">
              <textarea class="textarea-field" placeholder="Write your heartfelt message here..." style="min-height:80px;font-size:var(--fs-small);"></textarea>
            </div>
          </div>
          <div class="cart-drawer__subtotal">
            <span class="cart-drawer__subtotal-label">Subtotal</span>
            <span class="cart-drawer__subtotal-price">${formatPrice(getCartSubtotal(), currency)}</span>
          </div>
          <a href="#/checkout" class="btn btn-gold btn-full btn-lg" id="cart-checkout-btn">Proceed to Checkout</a>
          <p style="text-align:center;font-size:var(--fs-xs);color:var(--text-muted);margin-top:var(--sp-3);">
            Shipping calculated at checkout
          </p>
        </div>
      `}
    </div>
  `;

  // Events
  document.getElementById('cart-overlay')?.addEventListener('click', () => toggleCart(false));
  document.getElementById('cart-close-btn')?.addEventListener('click', () => toggleCart(false));
  document.getElementById('cart-shop-btn')?.addEventListener('click', () => toggleCart(false));
  document.getElementById('cart-checkout-btn')?.addEventListener('click', () => toggleCart(false));

  document.getElementById('gift-note-toggle')?.addEventListener('click', () => {
    const area = document.getElementById('gift-note-area');
    area.style.display = area.style.display === 'none' ? 'block' : 'none';
  });

  root.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const item = state.cart.find(c => c.key === key);
      if (!item) return;
      const newQty = btn.dataset.action === 'inc' ? item.qty + 1 : item.qty - 1;
      updateCartQty(key, newQty);
    });
  });

  root.querySelectorAll('.cart-item__remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.key));
  });

  document.body.style.overflow = 'hidden';
  isRendered = true;
}

function closeCartDrawer() {
  const root = document.getElementById('cart-drawer-root');
  root.innerHTML = '';
  document.body.style.overflow = '';
  isRendered = false;
}
