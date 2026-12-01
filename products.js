// 精油商城頁 — 分類篩選與卡片渲染
const SHOP_BASE = 'https://www.ifher31.com/zh_tw/FrontendPrivateEcProduct/ProductDetail/id/';

function cardHTML(p) {
  const price = p.price ? 'NT$ ' + p.price.toLocaleString('en-US') : '價格見商城';
  return `
  <article class="product-card" data-cat="${p.cat}">
    <a class="prod-media" href="${SHOP_BASE}${p.id}/corporation/tc53933" target="_blank" rel="noopener">
      <img src="${p.img}" alt="${p.name} ${p.qty}" loading="lazy">
    </a>
    <div class="card-body">
      <p class="tag tag-sm">${p.cat}</p>
      <h3>${p.name}</h3>
      <p class="spec">${p.qty}</p>
      <p class="price">${price}</p>
      <a class="link-more" href="${SHOP_BASE}${p.id}/corporation/tc53933" target="_blank" rel="noopener">前往商城 →</a>
    </div>
  </article>`;
}

function renderProducts(cat) {
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat || (p.set && cat === '套組'));
  document.getElementById('productGrid').innerHTML = list.map(cardHTML).join('');
  document.getElementById('shopCount').textContent =
    cat === 'all' ? `共 ${list.length} 項商品` : `${cat}：${list.length} 項`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('countAll').textContent = PRODUCTS.length;
  renderProducts('all');
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProducts(btn.dataset.cat);
    });
  });
});
