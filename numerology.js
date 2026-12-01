// 生命靈數計算器 — 示意稿 v0.1
// 規則依《品牌官網重建規格書 v1.1》第七章與《v2.0》第六節；上線前須由品牌確認。

const SHOP = 'https://www.ifher31.com/zh_tw/FrontendPrivateEcProduct/ProductDetail/id/';

const NUMBERS = {
  1: { name: '開創數', color: '紅', good: '自信、獨立、積極，習慣先站出來。', lesson: '練習把事情交給別人一起做。', id: 84755 },
  2: { name: '協調數', color: '橙', good: '溫和、善於合作，能讓氣氛緩下來。', lesson: '把心裡的話說出口。', id: 84756 },
  3: { name: '創意數', color: '黃', good: '反應快、好奇、學東西很快。', lesson: '把開始的事做完。', id: 84757 },
  4: { name: '執著數', color: '綠', good: '務實、有計畫，說到做到。', lesson: '在不確定裡也能安心。', id: 84758 },
  5: { name: '自由數', color: '藍', good: '愛自由、包容力強，適應力好。', lesson: '在規範與自由之間找到平衡。', id: 84759 },
  6: { name: '開懷數', color: '靛', good: '有愛心、感受力強，樂於照顧人。', lesson: '也把自己放進照顧名單。', id: 84763 },
  7: { name: '真理數', color: '紫', good: '善分析、專注，喜歡把事情想清楚。', lesson: '接受答案有時不完美。', id: 84772 },
  8: { name: '理財數', color: '粉紅', good: '務實、有企圖心，對數字敏銳。', lesson: '不讓成就定義自己。', id: 84773 },
  9: { name: '智慧數', color: '金', good: '有智慧、求知慾強，願意服務。', lesson: '把理想落成明天就能做的一步。', id: 84774 },
};

// 12 條連線（8 條三數線＋4 條兩數線）
const LINES = [
  { code: '123', name: '藝術完美線', id: 84778, gist: '對美的事物敏銳，喜歡協調與秩序。' },
  { code: '147', name: '物質充裕線', id: 84779, gist: '務實、懂得把資源用在刀口上。' },
  { code: '159', name: '工作事業線', id: 84793, gist: '在工作裡找到節奏，越做越穩。' },
  { code: '258', name: '熱情公關線', id: 84791, gist: '活潑、容易與人打成一片。' },
  { code: '357', name: '最佳人緣線', id: 84780, gist: '容易被人喜歡，也願意傾聽。' },
  { code: '369', name: '聰明伶俐線', id: 84792, gist: '表達清楚，適合教與說。' },
  { code: '456', name: '完美組織線', id: 84781, gist: '條理分明，能把混亂整理成流程。' },
  { code: '789', name: '權勢高峰線', id: 84785, gist: '有企圖心，容易得到貴人相助。' },
  { code: '24', name: '靈巧變通線', id: 84789, gist: '反應快，見機行事。' },
  { code: '48', name: '工作模範線', id: 84787, gist: '四平八穩，是會把事情做完的人。' },
  { code: '26', name: '公平公正線', id: 84790, gist: '熱心、在意公平，願意替人出聲。' },
  { code: '68', name: '親切誠實線', id: 84788, gist: '親和力強，人際往來自然。' },
];

const MASTERS = { 11: 2, 22: 4, 33: 6 };

function digitsOf(dateStr) {
  return dateStr.replaceAll('-', '').split('').map(Number);
}

function reduceWithMasters(dateStr) {
  const ds = digitsOf(dateStr);
  const total = ds.reduce((a, b) => a + b, 0);
  const masters = [];
  let n = total;
  while (n > 9) {
    if (MASTERS[n]) masters.push(n);
    n = String(n).split('').reduce((a, c) => a + Number(c), 0);
  }
  if (MASTERS[total]) masters.push(total);
  return { main: n, total, masters: [...new Set(masters)] };
}

function countsOf(dateStr) {
  const c = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  digitsOf(dateStr).forEach(d => { if (d > 0) c[d] += 1; });
  return c;
}

function analyse(dateStr) {
  const { main, total, masters } = reduceWithMasters(dateStr);
  const counts = countsOf(dateStr);
  const formed = LINES.filter(l => l.code.split('').every(d => counts[d] > 0));
  const near = LINES.filter(l => {
    if (l.code.length !== 3) return false;
    const missing = l.code.split('').filter(d => counts[d] === 0);
    return missing.length === 1;
  }).map(l => ({ ...l, missing: l.code.split('').filter(d => counts[d] === 0)[0] }));
  return { main, total, masters, counts, formed, near, digits: digitsOf(dateStr) };
}

function money(n) { return 'NT$ ' + n.toLocaleString('en-US'); }

function render(r) {
  const num = NUMBERS[r.main];
  document.getElementById('resultTitle').textContent =
    `你是 ${r.main} 號 ・ ${num.name}` + (r.masters.length ? `（${r.masters.join('／')} 為階段數，對應 ${MASTERS[r.masters[0]]} 號）` : '');
  document.getElementById('mainNum').textContent = r.main;
  document.getElementById('mainName').textContent = num.name;
  document.getElementById('mainTraits').innerHTML =
    `<li><span>優點</span>${num.good}</li><li><span>課題</span>${num.lesson}</li>` +
    `<li><span>對應色</span>${num.color}</li>`;
  const p = document.getElementById('mainProduct');
  p.textContent = `生命靈數 ${r.main} 號－${num.name} 能量複方精油 10ml`;
  p.href = SHOP + num.id + '/corporation/tc53933';

  // 九宮格
  document.querySelectorAll('#grid9 span').forEach(el => {
    const n = el.dataset.n;
    const c = r.counts[n];
    el.textContent = n;
    el.classList.toggle('has', c > 0);
    el.dataset.count = c;
  });
  const present = Object.values(r.counts).filter(v => v > 0).length;
  document.getElementById('gridNote').textContent =
    `生日中共出現 ${r.digits.length} 個數字（0 不計），涵蓋 ${present} 種數字；出現次數以右下角小字標示。`;

  // 連線
  document.getElementById('lineCount').textContent = r.formed.length;
  const list = document.getElementById('lineList');
  list.innerHTML = r.formed.length
    ? r.formed.map(l => `<li><b>${l.code}</b> ${l.name}<span>${l.gist}</span></li>`).join('')
    : '<li class="empty">這次沒有形成完整連線——這很常見，不代表不好。</li>';

  const nearBlock = document.getElementById('nearBlock');
  if (r.near.length) {
    nearBlock.hidden = false;
    document.getElementById('nearList').innerHTML =
      r.near.map(l => `<li><b>${l.code}</b> ${l.name}：差一個 <em>${l.missing}</em></li>`).join('');
  } else {
    nearBlock.hidden = true;
  }

  // 商品卡
  const cards = [];
  cards.push({ id: num.id, title: `生命靈數 ${r.main} 號`, sub: num.name, tag: '主數' });
  r.formed.slice(0, 3).forEach(l => cards.push({ id: l.id, title: l.code, sub: l.name, tag: '連線' }));
  document.getElementById('shopCards').innerHTML = cards.map(c => `
    <article class="product-card">
      <a class="prod-media" href="${SHOP}${c.id}/corporation/tc53933" target="_blank" rel="noopener">
        <span class="prod-ph">${c.title}</span>
      </a>
      <div class="card-body">
        <h3>${c.tag} ・ ${c.title}</h3>
        <p class="latin">${c.sub}</p>
        <p class="spec">10ml ・ 複方精油</p>
        <a class="link-more" href="${SHOP}${c.id}/corporation/tc53933" target="_blank" rel="noopener">前往商城 →</a>
      </div>
    </article>`).join('');

  document.getElementById('result').hidden = false;
  document.getElementById('numeShop').hidden = false;
  document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function shareImage(r) {
  const num = NUMBERS[r.main];
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');

  g.fillStyle = '#F7F4EC'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#264B3D'; g.fillRect(0, 0, W, 12);

  g.fillStyle = '#264B3D';
  g.font = '600 30px "Noto Serif TC", serif';
  g.fillText('花草植萃 FLOWER 4SKIN', 80, 120);

  g.fillStyle = '#B79B67';
  g.font = '400 22px "Noto Sans TC", sans-serif';
  g.fillText('生命靈數探索', 80, 165);

  g.fillStyle = '#264B3D';
  g.font = '600 200px "Noto Serif TC", serif';
  g.fillText(String(r.main), 80, 400);

  g.font = '600 54px "Noto Serif TC", serif';
  g.fillText(num.name, 320, 330);

  g.fillStyle = '#4E5F56';
  g.font = '400 28px "Noto Sans TC", sans-serif';
  wrap(g, num.good, 320, 390, 640, 44);

  g.fillStyle = '#264B3D';
  g.font = '600 28px "Noto Sans TC", sans-serif';
  g.fillText(`成立的連線：${r.formed.length} 條`, 80, 560);
  g.font = '400 26px "Noto Sans TC", sans-serif';
  g.fillStyle = '#4E5F56';
  const lines = r.formed.length ? r.formed.map(l => `${l.code} ${l.name}`).join('　') : '尚無完整連線';
  wrap(g, lines, 80, 610, 920, 42);

  g.strokeStyle = 'rgba(38,75,61,.2)'; g.beginPath(); g.moveTo(80, 1120); g.lineTo(1000, 1120); g.stroke();
  g.fillStyle = '#7E8C84'; g.font = '400 22px "Noto Sans TC", sans-serif';
  wrap(g, '結果為文化與生活風格參考，不構成醫療建議。精油除薰香外請稀釋使用。', 80, 1170, 920, 36);
  g.fillStyle = '#264B3D'; g.font = '500 24px "Noto Sans TC", sans-serif';
  g.fillText('flower4skin.com', 80, 1280);

  c.toBlob(b => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = `flower4skin-生命靈數-${r.main}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }, 'image/png');
}

function wrap(ctx, text, x, y, maxW, lh) {
  let line = '';
  for (const ch of text) {
    if (ctx.measureText(line + ch).width > maxW) { ctx.fillText(line, x, y); line = ch; y += lh; }
    else line += ch;
  }
  if (line) ctx.fillText(line, x, y);
}

function run(dateStr) {
  const r = analyse(dateStr);
  render(r);
  return r;
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('numeForm');
  const input = document.getElementById('birth');
  const msg = document.getElementById('formMsg');
  let current = null;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { msg.textContent = '請選擇完整的西元生日。'; return; }
    const y = Number(v.slice(0, 4));
    if (y < 1900 || y > 2026) { msg.textContent = '年份請填 1900–2026。'; return; }
    msg.textContent = '';
    current = run(v);
  });

  document.getElementById('againBtn').addEventListener('click', () => {
    document.getElementById('result').hidden = true;
    document.getElementById('numeShop').hidden = true;
    input.value = '';
    input.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('shareBtn').addEventListener('click', () => { if (current) shareImage(current); });

  // 示範用：?b=1990-05-12
  const q = new URLSearchParams(location.search).get('b');
  if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) { input.value = q; current = run(q); }
});
