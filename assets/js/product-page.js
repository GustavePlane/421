document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.js-product-view');
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id')) || PRODUCTS[0].id;
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  document.title = product.name + ' — 925 Проба';

  document.querySelector('.js-crumb-cat').textContent = categoryTitle(product.cat);
  document.querySelector('.js-crumb-cat').href = 'catalog.html?cat=' + product.cat;
  document.querySelector('.js-crumb-name').textContent = product.name;

  document.querySelector('.js-product-cat').textContent = categoryTitle(product.cat);
  document.querySelector('.js-product-title').textContent = product.name;
  document.querySelector('.js-product-price').textContent = formatPrice(product.price);
  document.querySelectorAll('.js-product-icon use').forEach(u => u.setAttribute('href', `assets/img/icons.svg#${product.icon}`));

  const oldPriceEl = document.querySelector('.js-product-old-price');
  if (product.old){
    oldPriceEl.textContent = formatPrice(product.old);
    oldPriceEl.style.display = '';
  } else {
    oldPriceEl.style.display = 'none';
  }

  const specRows = {
    '.js-spec-material': product.spec,
    '.js-spec-weight': product.weight,
    '.js-spec-cat': categoryTitle(product.cat),
    '.js-spec-article': 'ПРБ-' + String(product.id).padStart(4, '0'),
  };
  Object.entries(specRows).forEach(([sel, val]) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = val;
  });

  document.querySelector('.js-product-desc').textContent =
    `${product.name} выполнен(а) вручную из серебра 925 пробы в нашей мастерской. Каждое изделие проходит именное клеймение и контроль пробы перед отправкой. Материал: ${product.spec.toLowerCase()}. Вес: ${product.weight}.`;

  // похожие товары
  const related = PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 4);
  const relatedGrid = document.querySelector('.js-related-grid');
  if (relatedGrid){
    relatedGrid.innerHTML = related.map(p => `
      <article class="prod-card reveal is-visible">
        <a href="product.html?id=${p.id}" class="prod-card__media">
          <svg class="icon"><use href="assets/img/icons.svg#${p.icon}"></use></svg>
        </a>
        <div class="prod-card__body">
          <span class="prod-card__cat">${categoryTitle(p.cat)}</span>
          <a href="product.html?id=${p.id}"><h3 class="prod-card__name">${p.name}</h3></a>
          <span class="prod-card__spec">${p.spec} · ${p.weight}</span>
          <div class="prod-card__row">
            <span class="prod-card__price">${formatPrice(p.price)}</span>
            <button class="prod-card__add js-add-to-cart" aria-label="В корзину" type="button">
              <svg class="icon"><use href="assets/img/icons.svg#icon-bag"></use></svg>
            </button>
          </div>
        </div>
      </article>`).join('');
    relatedGrid.querySelectorAll('.js-add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.js-cart-count').forEach(el => {
          el.textContent = (parseInt(el.textContent || '0') || 0) + 1;
          el.classList.add('is-visible');
        });
      });
    });
  }
});
