document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Год в футере ---------- */
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- Шапка при скролле ---------- */
  const header = document.querySelector('.header');
  if (header){
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive:true });
  }

  /* ---------- Мобильное меню ---------- */
  const burger = document.querySelector('.burger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileClose = document.querySelector('.mobile-nav__close');
  if (burger && mobileNav){
    burger.addEventListener('click', () => mobileNav.classList.add('is-open'));
    mobileClose && mobileClose.addEventListener('click', () => mobileNav.classList.remove('is-open'));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('is-open')));
  }

  /* ---------- Активный пункт меню ---------- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('is-active');
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold:.15, rootMargin:'0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Счётчики (about) ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length){
    const countIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const isDecimal = target % 1 !== 0;
        const dur = 1600;
        const start = performance.now();
        function tick(now){
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countIo.unobserve(el);
      });
    }, { threshold:.6 });
    counters.forEach(el => countIo.observe(el));
  }

  /* ---------- Корзина (демо, в памяти) ---------- */
  const cartCountEls = document.querySelectorAll('.js-cart-count');
  let cartCount = 0;
  function bumpCart(){
    cartCount++;
    cartCountEls.forEach(el => {
      el.textContent = cartCount;
      el.classList.add('is-visible');
      el.parentElement.animate(
        [{ transform:'scale(1)' }, { transform:'scale(1.35)' }, { transform:'scale(1)' }],
        { duration:420, easing:'cubic-bezier(.2,1.6,.4,1)' }
      );
    });
    showToast('Товар добавлен в корзину');
  }
  document.querySelectorAll('.js-add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => { e.preventDefault(); bumpCart(); });
  });

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(message){
    let toast = document.querySelector('.toast');
    if (!toast){
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = '<svg class="icon"><use href="assets/img/icons.svg#icon-check"></use></svg><span></span>';
      document.body.appendChild(toast);
    }
    toast.querySelector('span').textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ---------- Wishlist bump ---------- */
  document.querySelectorAll('.prod-card__wish').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.animate([{ transform:'scale(1)' }, { transform:'scale(1.3)' }, { transform:'scale(1)' }], { duration:380 });
    });
  });

  /* ---------- Табы (product.html) ---------- */
  const tabButtons = document.querySelectorAll('.tabs__nav button');
  if (tabButtons.length){
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tabs__nav button').forEach(b => b.classList.remove('is-active'));
        document.querySelectorAll('.tabs__panel').forEach(p => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.querySelector(`[data-panel="${target}"]`).classList.add('is-active');
      });
    });
  }

  /* ---------- Qty stepper ---------- */
  document.querySelectorAll('.qty').forEach(qty => {
    const input = qty.querySelector('input');
    qty.querySelector('[data-step="down"]').addEventListener('click', () => {
      input.value = Math.max(1, parseInt(input.value || 1) - 1);
    });
    qty.querySelector('[data-step="up"]').addEventListener('click', () => {
      input.value = parseInt(input.value || 1) + 1;
    });
  });

  /* ---------- Форма контактов (демо) ---------- */
  const contactForm = document.querySelector('.js-contact-form');
  if (contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Сообщение отправлено. Мы ответим в течение дня.');
      contactForm.reset();
    });
  }

});
