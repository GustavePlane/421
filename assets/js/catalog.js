document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.js-product-grid');
  if (!grid) return;

  const countEl = document.querySelector('.js-toolbar-count');
  const filterButtons = document.querySelectorAll('.js-filter-cat');
  const sortSelect = document.querySelector('.js-sort');
  const priceMin = document.querySelector('.js-price-min');
  const priceMax = document.querySelector('.js-price-max');
  const priceApply = document.querySelector('.js-price-apply');
  const clearBtn = document.querySelector('.js-filter-clear');

  const params = new URLSearchParams(location.search);
  let state = {
    cat: params.get('cat') || 'all',
    sort: 'default',
    min: null,
    max: null,
  };

  function cardTemplate(p){
    const badge = p.new ? '<span class="prod-card__badge">Новинка</span>' : (p.old ? '<span class="prod-card__badge" style="background:var(--gold)">Скидка</span>' : '');
    const oldPrice = p.old ? `<small>${formatPrice(p.old)}</small>` : '';
    return `
      <article class="prod-card reveal">
        <a href="product.html?id=${p.id}" class="prod-card__media">
          ${badge}
          <button class="prod-card__wish" aria-label="В избранное" type="button">
            <svg class="icon"><use href="assets/img/icons.svg#icon-check"></use></svg>
          </button>
          <svg class="icon"><use href="assets/img/icons.svg#${p.icon}"></use></svg>
        </a>
        <div class="prod-card__body">
          <span class="prod-card__cat">${categoryTitle(p.cat)}</span>
          <a href="product.html?id=${p.id}"><h3 class="prod-card__name">${p.name}</h3></a>
          <span class="prod-card__spec">${p.spec} · ${p.weight}</span>
          <div class="prod-card__row">
            <span class="prod-card__price">${oldPrice}${formatPrice(p.price)}</span>
            <button class="prod-card__add js-add-to-cart" aria-label="В корзину" type="button">
              <svg class="icon"><use href="assets/img/icons.svg#icon-bag"></use></svg>
            </button>
          </div>
        </div>
      </article>`;
  }

  function render(){
    let list = PRODUCTS.filter(p => state.cat === 'all' || p.cat === state.cat);
    if (state.min != null) list = list.filter(p => p.price >= state.min);
    if (state.max != null) list = list.filter(p => p.price <= state.max);

    if (state.sort === 'price-asc') list = [...list].sort((a,b) => a.price - b.price);
    if (state.sort === 'price-desc') list = [...list].sort((a,b) => b.price - a.price);
    if (state.sort === 'new') list = [...list].sort((a,b) => (b.new === true) - (a.new === true));

    grid.style.opacity = 0;
    setTimeout(() => {
      grid.innerHTML = list.length ? list.map(cardTemplate).join('') : '<div class="empty-state">По заданным условиям товаров не найдено. Попробуйте изменить фильтр.</div>';
      grid.style.opacity = 1;
      countEl && (countEl.textContent = `Показано ${list.length} из ${PRODUCTS.length} товаров`);
      // повторно инициализируем анимации/кнопки для новых карточек
      requestAnimationFrame(() => {
        grid.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
      });
      grid.querySelectorAll('.js-add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          document.querySelectorAll('.js-cart-count').forEach(el => {
            el.textContent = (parseInt(el.textContent || '0') || 0) + 1;
            el.classList.add('is-visible');
          });
          const evt = new CustomEvent('cart:add');
          document.dispatchEvent(evt);
        });
      });
      grid.querySelectorAll('.prod-card__wish').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          btn.animate([{ transform:'scale(1)' }, { transform:'scale(1.3)' }, { transform:'scale(1)' }], { duration:380 });
        });
      });
    }, 160);
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.cat = btn.dataset.cat;
      render();
    });
  });

  sortSelect && sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    render();
  });

  priceApply && priceApply.addEventListener('click', () => {
    state.min = priceMin.value ? parseFloat(priceMin.value) : null;
    state.max = priceMax.value ? parseFloat(priceMax.value) : null;
    render();
  });

  clearBtn && clearBtn.addEventListener('click', () => {
    state = { cat:'all', sort:'default', min:null, max:null };
    filterButtons.forEach(b => b.classList.toggle('is-active', b.dataset.cat === 'all'));
    if (sortSelect) sortSelect.value = 'default';
    if (priceMin) priceMin.value = '';
    if (priceMax) priceMax.value = '';
    render();
  });

  // применяем активную категорию из URL
  filterButtons.forEach(b => b.classList.toggle('is-active', b.dataset.cat === state.cat));

  render();

  document.addEventListener('cart:add', () => {
    const toast = document.querySelector('.toast') || (() => {
      const t = document.createElement('div');
      t.className = 'toast';
      t.innerHTML = '<svg class="icon"><use href="assets/img/icons.svg#icon-check"></use></svg><span></span>';
      document.body.appendChild(t);
      return t;
    })();
    toast.querySelector('span').textContent = 'Товар добавлен в корзину';
    toast.classList.add('is-visible');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  });
});
