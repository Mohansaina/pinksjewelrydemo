// ============================================
// CHECKOUT PAGE — Premium Checkout
// ============================================
import { getState, getCartSubtotal } from '../store.js';
import { formatPrice } from '../utils/currency.js';
import { renderHeader } from '../components/Header.js';
import { showToast } from '../components/Toast.js';

export default function CheckoutPage(container) {
  renderHeader();
  const state = getState();
  const { cart, currency } = state;

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="min-height:60vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:var(--header-height);text-align:center;">
        <h1 style="font-family:var(--font-display);font-size:var(--fs-h2);margin-bottom:var(--sp-4);">Your cart is empty</h1>
        <p style="color:var(--text-secondary);margin-bottom:var(--sp-6);">Add some pieces to your cart before checking out.</p>
        <a href="#/catalog" class="btn btn-primary btn-lg">Browse Collections</a>
      </div>`;
    return;
  }

  const subtotal = getCartSubtotal();
  const shipping = 0; // Free express shipping

  container.innerHTML = `
    <div class="checkout-section">
      <div class="container">
        <div style="padding:var(--sp-6) 0 var(--sp-4);">
          <p class="section-eyebrow">Checkout</p>
          <h1 class="section-title">Complete Your Order</h1>
        </div>
        
        <div class="checkout-layout">
          <!-- Form -->
          <div class="checkout-form">
            <div class="checkout-form__section">
              <h3 class="checkout-form__title">Contact Information</h3>
              <div class="checkout-form__grid">
                <div class="input-group" style="grid-column:1/-1;">
                  <label class="input-label">Email Address *</label>
                  <input type="email" class="input-field" id="checkout-email" placeholder="your@email.com" required />
                </div>
                <div class="input-group">
                  <label class="input-label">First Name *</label>
                  <input type="text" class="input-field" id="checkout-fname" placeholder="First name" required />
                </div>
                <div class="input-group">
                  <label class="input-label">Last Name *</label>
                  <input type="text" class="input-field" id="checkout-lname" placeholder="Last name" required />
                </div>
                <div class="input-group" style="grid-column:1/-1;">
                  <div style="display:flex;align-items:center;gap:var(--sp-2);">
                    <label class="input-label">Phone Number *</label>
                    <div class="tooltip-wrapper">
                      <span class="tooltip-icon">?</span>
                      <div class="tooltip-content">Required by international customs and express carriers to guarantee secure hand-to-hand delivery.</div>
                    </div>
                  </div>
                  <input type="tel" class="input-field" id="checkout-phone" placeholder="+1 (555) 000-0000" required />
                  <span class="input-helper" style="color:var(--accent-gold-dark);">
                    <i class="ph ph-info" style="font-size:12px;"></i>
                    Mandatory — required by international carriers for express delivery
                  </span>
                </div>
              </div>
            </div>

            <div class="checkout-form__section">
              <h3 class="checkout-form__title">Shipping Address</h3>
              <div class="checkout-form__grid">
                <div class="input-group" style="grid-column:1/-1;">
                  <label class="input-label">Address Line 1 *</label>
                  <input type="text" class="input-field" id="checkout-addr1" placeholder="Street address" required />
                </div>
                <div class="input-group" style="grid-column:1/-1;">
                  <label class="input-label">Address Line 2</label>
                  <input type="text" class="input-field" id="checkout-addr2" placeholder="Apartment, suite, etc. (optional)" />
                </div>
                <div class="input-group">
                  <label class="input-label">City *</label>
                  <input type="text" class="input-field" id="checkout-city" placeholder="City" required />
                </div>
                <div class="input-group">
                  <label class="input-label">State / Province</label>
                  <input type="text" class="input-field" id="checkout-state" placeholder="State" />
                </div>
                <div class="input-group">
                  <label class="input-label">ZIP / Postal Code *</label>
                  <input type="text" class="input-field" id="checkout-zip" placeholder="ZIP code" required />
                </div>
                <div class="input-group">
                  <label class="input-label">Country *</label>
                  <select class="select-field" id="checkout-country">
                    <option value="">Select country...</option>
                    <option value="US" selected>United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                    <option value="IN">India</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="IT">Italy</option>
                    <option value="ES">Spain</option>
                    <option value="JP">Japan</option>
                    <option value="AE">United Arab Emirates</option>
                    <option value="SG">Singapore</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div style="padding-top:var(--sp-4);">
              <button class="btn btn-gold btn-full btn-lg" id="place-order-btn" style="padding:var(--sp-5);">
                <i class="ph ph-lock-simple" style="margin-right:var(--sp-2);"></i>
                Place Order — ${formatPrice(subtotal, currency)}
              </button>
              <p style="text-align:center;font-size:var(--fs-xs);color:var(--text-muted);margin-top:var(--sp-4);line-height:var(--lh-relaxed);">
                By placing your order, you agree to our terms and conditions. 
                Handmade-to-order items require 2–3 weeks crafting time before dispatch.
              </p>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="checkout-summary">
            <h3 class="checkout-summary__title">Order Summary</h3>
            ${cart.map(item => `
              <div class="checkout-summary__item">
                <img class="checkout-summary__item-img" src="${item.image || '/images/product-solitaire-ring.png'}" alt="${item.name}" />
                <div style="flex:1;">
                  <div class="checkout-summary__item-name">${item.name} × ${item.qty}</div>
                  <div class="checkout-summary__item-opts">${item.optionsSummary || ''}</div>
                </div>
                <div class="checkout-summary__item-price">${formatPrice(item.price * item.qty, currency)}</div>
              </div>
            `).join('')}
            <div class="checkout-summary__totals">
              <div class="checkout-summary__row">
                <span>Subtotal</span>
                <span>${formatPrice(subtotal, currency)}</span>
              </div>
              <div class="checkout-summary__row">
                <span>Express Shipping</span>
                <span style="color:var(--accent-forest);font-weight:var(--fw-semibold);">Complimentary</span>
              </div>
              <div class="checkout-summary__row checkout-summary__row--total">
                <span>Total</span>
                <span>${formatPrice(subtotal + shipping, currency)}</span>
              </div>
            </div>
            <div style="margin-top:var(--sp-5);padding:var(--sp-4);background:rgba(28,45,36,0.05);border-radius:var(--radius-md);font-size:var(--fs-xs);color:var(--text-secondary);line-height:var(--lh-relaxed);">
              <p><i class="ph ph-clock" style="color:var(--accent-forest);"></i> <strong>Lead Time:</strong> 2–3 weeks handcrafted production</p>
              <p style="margin-top:4px;"><i class="ph ph-package" style="color:var(--accent-forest);"></i> <strong>Shipping:</strong> Tracked international express</p>
              <p style="margin-top:4px;"><i class="ph ph-shield-check" style="color:var(--accent-forest);"></i> <strong>Warranty:</strong> 1-year structural coverage</p>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  // Place Order
  document.getElementById('place-order-btn')?.addEventListener('click', () => {
    const email = document.getElementById('checkout-email')?.value;
    const fname = document.getElementById('checkout-fname')?.value;
    const phone = document.getElementById('checkout-phone')?.value;
    const addr = document.getElementById('checkout-addr1')?.value;
    const city = document.getElementById('checkout-city')?.value;
    const zip = document.getElementById('checkout-zip')?.value;
    const country = document.getElementById('checkout-country')?.value;

    if (!email || !fname || !phone || !addr || !city || !zip || !country) {
      showToast('Please fill in all required fields', 'ph-warning');
      // Highlight empty required fields
      container.querySelectorAll('.input-field[required], .select-field').forEach(field => {
        if (!field.value) field.classList.add('input-field--error');
      });
      return;
    }

    // Show success modal (in production, this would integrate with Stripe)
    container.innerHTML = `
      <div style="min-height:80vh;display:flex;align-items:center;justify-content:center;padding-top:var(--header-height);">
        <div style="text-align:center;max-width:500px;padding:var(--sp-6);animation:scaleInBounce 0.5s var(--ease-spring);">
          <div style="font-size:4rem;color:var(--accent-gold);margin-bottom:var(--sp-5);">
            <i class="ph ph-check-circle"></i>
          </div>
          <h1 style="font-family:var(--font-display);font-size:var(--fs-h2);margin-bottom:var(--sp-4);">Order Confirmed</h1>
          <p style="color:var(--text-secondary);line-height:var(--lh-relaxed);margin-bottom:var(--sp-3);">
            Thank you, <strong>${fname}</strong>! Your order has been received.
          </p>
          <p style="color:var(--text-secondary);line-height:var(--lh-relaxed);margin-bottom:var(--sp-6);">
            Our artisans will begin handcrafting your piece(s) immediately. 
            You'll receive a confirmation email at <strong>${email}</strong> with tracking details.
          </p>
          <div style="background:var(--bg-secondary);border-radius:var(--radius-md);padding:var(--sp-5);margin-bottom:var(--sp-6);text-align:left;">
            <p style="font-size:var(--fs-small);color:var(--text-muted);margin-bottom:var(--sp-2);">Estimated Timeline</p>
            <p style="font-weight:var(--fw-semibold);">Crafting: 2–3 weeks → Express Shipping → Delivery</p>
          </div>
          <a href="#/" class="btn btn-primary btn-lg">Return Home</a>
        </div>
      </div>`;
    
    // Clear cart
    import('../store.js').then(mod => mod.setState({ cart: [] }));
  });

  return () => {};
}
