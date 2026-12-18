document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      mobileMenu.classList.toggle('hidden');
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (mobileMenu) { mobileMenu.classList.add('hidden'); mobileMenu.classList.remove('open'); }
      }
    });
  });
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('active'));
  }
});
function openOrderModal(productName) {
  const modal = document.getElementById('order-modal');
  const textarea = document.getElementById('order-message');
  if (!modal || !textarea) return;
  const msg = productName
    ? `Bonjour Pixy MDG ! 🌸\nJe souhaite commander : ${productName}\nMerci !`
    : `Bonjour Pixy MDG ! 🌸\nJe souhaite passer une commande (article ou photo jointe).\nMerci !`;
  textarea.value = msg;
  modal.classList.add('open');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}
function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}
function copyOrderMessage() {
  const textarea = document.getElementById('order-message');
  if (!textarea) return;
  textarea.select();
  textarea.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(textarea.value).then(() => {
    const btn = document.getElementById('copy-btn');
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> Copié !';
      if (typeof lucide !== 'undefined') lucide.createIcons();
      setTimeout(() => { btn.innerHTML = original; if (typeof lucide !== 'undefined') lucide.createIcons(); }, 2000);
    }
  }).catch(() => alert('Copiez le message manuellement.'));
}
document.addEventListener('click', (e) => {
  const modal = document.getElementById('order-modal');
  if (modal && e.target === modal) closeOrderModal();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOrderModal(); });
