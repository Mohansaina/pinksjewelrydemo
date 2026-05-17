// ============================================
// BESPOKE PAGE — Custom Design Portal
// ============================================
import { renderHeader } from '../components/Header.js';
import { METALS, GOLD_COLORS, STONES, BUDGET_TIERS } from '../data/options.js';
import { showToast } from '../components/Toast.js';

export default function BespokePage(container) {
  renderHeader();
  let step = 1;
  let formData = { name: '', email: '', phone: '', budget: '', metal: '', stone: '', goldColor: '', story: '', files: [] };
  let submitted = false;

  function render() {
    if (submitted) {
      container.innerHTML = `
        <div style="padding-top:var(--header-height);">
          <div class="bespoke-success">
            <div class="bespoke-success__icon"><i class="ph ph-check-circle"></i></div>
            <h2 class="bespoke-success__title">Your Vision Has Been Received</h2>
            <p style="color:var(--text-secondary);max-width:500px;margin:0 auto var(--sp-6);line-height:var(--lh-relaxed);">
              Our design team will review your submission and respond within 24-48 hours to 
              <strong>${formData.email}</strong>. We can't wait to bring your dream piece to life.
            </p>
            <a href="#/" class="btn btn-primary btn-lg">Return Home</a>
          </div>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div style="padding-top:var(--header-height);">
        <section class="bespoke-hero">
          <div class="container">
            <p class="section-eyebrow">Bespoke Commissions</p>
            <h1 class="bespoke-hero__title">Create Something<br/>Uniquely Yours</h1>
            <p class="bespoke-hero__desc">
              Share your vision with our master artisans. From engagement rings to heirloom 
              recreations, we'll handcraft a one-of-a-kind piece that tells your story.
            </p>
          </div>
        </section>

        <div class="bespoke-wizard">
          <div class="wizard-progress">
            ${[1,2,3].map((s, i) => `
              <div class="wizard-step-indicator ${step > s ? 'completed' : step === s ? 'active' : ''}">${step > s ? '✓' : s}</div>
              ${i < 2 ? `<div class="wizard-step-line ${step > s ? 'completed' : ''}"></div>` : ''}
            `).join('')}
          </div>

          <div class="wizard-panel" id="wizard-panel">
            ${step === 1 ? renderStep1() : step === 2 ? renderStep2() : renderStep3()}
          </div>

          <div class="wizard-actions">
            ${step > 1 ? `<button class="btn btn-outline" id="wizard-back">Back</button>` : '<div></div>'}
            ${step < 3
              ? `<button class="btn btn-primary" id="wizard-next">Continue</button>`
              : `<button class="btn btn-gold btn-lg" id="wizard-submit">Submit Design Request</button>`}
          </div>
        </div>
      </div>`;

    bindEvents();
  }

  function renderStep1() {
    return `
      <h3 class="wizard-panel__title">Contact Information</h3>
      <div class="wizard-form-grid">
        <div class="input-group">
          <label class="input-label">Full Name *</label>
          <input type="text" class="input-field" id="bespoke-name" value="${formData.name}" placeholder="Your full name" required />
        </div>
        <div class="input-group">
          <label class="input-label">Email Address *</label>
          <input type="email" class="input-field" id="bespoke-email" value="${formData.email}" placeholder="your@email.com" required />
        </div>
        <div class="input-group" style="grid-column:1/-1;">
          <label class="input-label">Phone Number *</label>
          <input type="tel" class="input-field" id="bespoke-phone" value="${formData.phone}" placeholder="+1 (555) 000-0000" required />
          <span class="input-helper">Required for design consultations and shipping coordination.</span>
        </div>
      </div>`;
  }

  function renderStep2() {
    return `
      <h3 class="wizard-panel__title">Design Preferences</h3>
      <div class="wizard-form-grid">
        <div class="input-group">
          <label class="input-label">Budget Range</label>
          <select class="select-field" id="bespoke-budget">
            <option value="">Select range...</option>
            ${BUDGET_TIERS.map(b => `<option value="${b.id}" ${formData.budget === b.id ? 'selected' : ''}>${b.name}</option>`).join('')}
          </select>
        </div>
        <div class="input-group">
          <label class="input-label">Preferred Metal</label>
          <select class="select-field" id="bespoke-metal">
            <option value="">Select metal...</option>
            ${METALS.map(m => `<option value="${m.id}" ${formData.metal === m.id ? 'selected' : ''}>${m.name}</option>`).join('')}
          </select>
        </div>
        <div class="input-group">
          <label class="input-label">Preferred Stone</label>
          <select class="select-field" id="bespoke-stone">
            <option value="">Select stone...</option>
            ${STONES.map(s => `<option value="${s.id}" ${formData.stone === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
          </select>
        </div>
        <div class="input-group">
          <label class="input-label">Gold Color (if applicable)</label>
          <select class="select-field" id="bespoke-gold-color">
            <option value="">Select color...</option>
            ${GOLD_COLORS.map(g => `<option value="${g.id}" ${formData.goldColor === g.id ? 'selected' : ''}>${g.name}</option>`).join('')}
          </select>
        </div>
      </div>`;
  }

  function renderStep3() {
    return `
      <h3 class="wizard-panel__title">Your Inspiration & Story</h3>
      <div class="input-group" style="margin-bottom:var(--sp-5);">
        <label class="input-label">Tell Us Your Vision *</label>
        <textarea class="textarea-field" id="bespoke-story" placeholder="Describe your dream piece. Include any symbolism, story, or special meaning you'd like incorporated. The more detail, the better we can bring your vision to life." style="min-height:160px;">${formData.story}</textarea>
      </div>
      <div class="config-section">
        <div class="config-section__label" style="margin-bottom:var(--sp-3);">Reference Images (Optional)</div>
        <div class="file-upload" id="bespoke-upload-zone">
          <input type="file" id="bespoke-file-input" accept=".png,.jpg,.jpeg,.pdf" multiple style="display:none;" />
          <div class="file-upload__icon"><i class="ph ph-images"></i></div>
          <p class="file-upload__title">Upload Inspiration Photos</p>
          <p class="file-upload__desc">Sketches, reference images, Pinterest screenshots — anything that communicates your vision.<br/><span style="color:var(--text-muted);">PNG, JPG, PDF — Max 5MB each</span></p>
          <div class="file-upload__previews" id="bespoke-file-previews"></div>
        </div>
      </div>`;
  }

  function saveStepData() {
    if (step === 1) {
      formData.name = document.getElementById('bespoke-name')?.value || '';
      formData.email = document.getElementById('bespoke-email')?.value || '';
      formData.phone = document.getElementById('bespoke-phone')?.value || '';
    } else if (step === 2) {
      formData.budget = document.getElementById('bespoke-budget')?.value || '';
      formData.metal = document.getElementById('bespoke-metal')?.value || '';
      formData.stone = document.getElementById('bespoke-stone')?.value || '';
      formData.goldColor = document.getElementById('bespoke-gold-color')?.value || '';
    } else if (step === 3) {
      formData.story = document.getElementById('bespoke-story')?.value || '';
    }
  }

  function validateStep() {
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.phone) {
        showToast('Please fill in all required fields', 'ph-warning');
        return false;
      }
    }
    if (step === 3 && !formData.story) {
      showToast('Please describe your vision', 'ph-warning');
      return false;
    }
    return true;
  }

  function bindEvents() {
    document.getElementById('wizard-next')?.addEventListener('click', () => {
      saveStepData();
      if (!validateStep()) return;
      step++;
      render();
    });

    document.getElementById('wizard-back')?.addEventListener('click', () => {
      saveStepData();
      step--;
      render();
    });

    document.getElementById('wizard-submit')?.addEventListener('click', () => {
      saveStepData();
      if (!validateStep()) return;
      // Build mailto
      const subject = encodeURIComponent('Bespoke Design Request — Pinksjewel');
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nBudget: ${formData.budget}\nMetal: ${formData.metal}\nStone: ${formData.stone}\nGold Color: ${formData.goldColor}\n\nVision:\n${formData.story}`
      );
      window.open(`mailto:contact.pinksjewels@gmail.com?subject=${subject}&body=${body}`, '_blank');
      submitted = true;
      render();
    });

    // File upload
    const uploadZone = document.getElementById('bespoke-upload-zone');
    const fileInput = document.getElementById('bespoke-file-input');
    if (uploadZone && fileInput) {
      uploadZone.addEventListener('click', () => fileInput.click());
      uploadZone.addEventListener('dragover', (e) => { e.preventDefault(); uploadZone.classList.add('dragover'); });
      uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
      uploadZone.addEventListener('drop', (e) => {
        e.preventDefault(); uploadZone.classList.remove('dragover');
        handleBespokeFiles(e.dataTransfer.files);
      });
      fileInput.addEventListener('change', () => handleBespokeFiles(fileInput.files));
    }
  }

  function handleBespokeFiles(files) {
    const previews = document.getElementById('bespoke-file-previews');
    Array.from(files).forEach(file => {
      if (file.size > 5 * 1024 * 1024) return;
      formData.files.push(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const div = document.createElement('div');
        div.className = 'file-preview';
        div.innerHTML = file.type === 'application/pdf'
          ? `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:var(--bg-secondary);font-size:var(--fs-xs);">PDF</div><div class="file-preview__remove">&times;</div>`
          : `<img src="${e.target.result}" alt="${file.name}" /><div class="file-preview__remove">&times;</div>`;
        div.querySelector('.file-preview__remove').addEventListener('click', (ev) => { ev.stopPropagation(); div.remove(); });
        previews.appendChild(div);
      };
      reader.readAsDataURL(file);
    });
  }

  render();
  return () => {};
}
