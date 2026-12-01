// 知識庫：列表 / 文章詳情（?a=slug）
function listHTML() {
  return `
  <div class="journal-grid">
    ${ARTICLES.map((a, i) => `
      <a class="post-card-link" href="journal.html?a=${a.slug}">
        <article class="post-card">
          <div class="thumb thumb-post"><span class="thumb-num">0${i + 1}</span></div>
          <div class="card-body">
            <p class="tag">${a.cat}</p>
            <h3>${a.title}</h3>
            <p class="desc">${a.lead}</p>
            <p class="meta">${a.date} ・ 閱讀約 4 分鐘</p>
          </div>
        </article>
      </a>`).join('')}
  </div>`;
}

function articleHTML(a) {
  const blocks = a.body.map(b => {
    if (b.h) return `<h2>${b.h}</h2>`;
    if (b.p) return `<p>${b.p}</p>`;
    if (b.ul) return `<ul>${b.ul.map(li => `<li>${li}</li>`).join('')}</ul>`;
    if (b.note) return `<p class="article-note">${b.note}</p>`;
    return '';
  }).join('');
  return `
  <article class="article">
    <p class="article-back"><a href="journal.html">← 回知識庫</a></p>
    <p class="tag">${a.cat}</p>
    <h1>${a.title}</h1>
    <p class="article-meta">${a.date} ・ 閱讀約 4 分鐘</p>
    <p class="article-lead">${a.lead}</p>
    ${blocks}
    <div class="article-cta">
      <a class="btn btn-solid" href="products.html">看對應商品</a>
      <a class="btn btn-ghost" href="numerology.html">算我的生命靈數</a>
    </div>
  </article>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const slug = new URLSearchParams(location.search).get('a');
  const root = document.getElementById('journalRoot');
  const a = slug ? ARTICLES.find(x => x.slug === slug) : null;
  if (a) {
    document.title = a.title + '｜花草植萃 FLOWER 4SKIN';
    const hero = document.querySelector('.shop-hero');
    if (hero) hero.hidden = true;
    root.innerHTML = articleHTML(a);
  } else {
    root.innerHTML = listHTML();
  }
});
