// ============================================
// TOAST — Non-intrusive Notification
// ============================================

let toastTimer = null;

export function showToast(message, icon = 'ph-check-circle') {
  const root = document.getElementById('toast-root');
  clearTimeout(toastTimer);
  
  root.innerHTML = `
    <div class="toast">
      <span class="toast__icon"><i class="ph ${icon}"></i></span>
      <span>${message}</span>
    </div>
  `;
  
  toastTimer = setTimeout(() => {
    const toast = root.querySelector('.toast');
    if (toast) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      toast.style.transition = 'all 300ms ease';
      setTimeout(() => { root.innerHTML = ''; }, 300);
    }
  }, 3000);
}
