// 七脈輪自我探索 — 示意稿 v0.1（題庫草案，需公司審核）

const CHAKRAS = [
  { key: 'root', name: '海底輪', latin: 'Muladhara', color: '#B5543F', id: 84601, gist: '安全感・踏實',
    focus: '把注意力放回身體與當下。' },
  { key: 'sacral', name: '生殖輪', latin: 'Svadhisthana', color: '#D08A45', id: 84600, gist: '感受・享受',
    focus: '允許自己感受，也允許自己休息。' },
  { key: 'solar', name: '太陽輪', latin: 'Manipura', color: '#C9A227', id: 84593, gist: '意志・界線',
    focus: '練習說出你要什麼、不要什麼。' },
  { key: 'heart', name: '心輪', latin: 'Anahata', color: '#5F8F6A', id: 84592, gist: '連結・同理',
    focus: '先對自己溫和，才有餘裕對別人溫和。' },
  { key: 'throat', name: '喉輪', latin: 'Visuddha', color: '#4A7C8C', id: 84588, gist: '表達・真誠',
    focus: '把一句真話說出口，不必一次說完。' },
  { key: 'third', name: '眉心輪', latin: 'Ajna', color: '#4B5C8A', id: 84580, gist: '洞察・直覺',
    focus: '分辨「事實」與「我的解讀」。' },
  { key: 'crown', name: '頂輪', latin: 'Sahasrara', color: '#7B5E8C', id: 84578, gist: '意義・視野',
    focus: '留一點時間給沒有目的的事。' },
];

const QUESTIONS = [
  // 海底輪（安全感・踏實）
  ['root', '最近我對「明天要做什麼」感到踏實。'],
  ['root', '我能把注意力放在眼前正在做的事上。'],
  ['root', '我覺得自己的身體是穩的、站得住的。'],
  ['root', '面對變動時，我通常能找到讓自己安定下來的方法。'],
  // 生殖輪（感受・享受）
  ['sacral', '我允許自己享受生活裡的小事。'],
  ['sacral', '我能察覺身體的疲倦或舒適。'],
  ['sacral', '我對新事物仍保有好奇。'],
  ['sacral', '我能自在地表達情緒，不需要一直壓抑。'],
  // 太陽輪（意志・界線）
  ['solar', '我能說出自己真正想要什麼。'],
  ['solar', '我能拒絕不合理的要求。'],
  ['solar', '我做的事，多半是我自己選的。'],
  ['solar', '遇到阻礙時，我會調整方法再試一次。'],
  // 心輪（連結・同理）
  ['heart', '我能感受到對他人的善意。'],
  ['heart', '我願意讓別人靠近我。'],
  ['heart', '我能原諒自己犯的錯。'],
  ['heart', '我身邊有可以說話的人。'],
  // 喉輪（表達・真誠）
  ['throat', '我能把心裡的想法說清楚。'],
  ['throat', '我說的話和我做的事一致。'],
  ['throat', '我需要幫助時，會開口。'],
  ['throat', '我能聽見別人的意思，不急著反駁。'],
  // 眉心輪（洞察・直覺）
  ['third', '我常能察覺自己情緒的變化。'],
  ['third', '我能分辨「事實」與「我的解讀」。'],
  ['third', '我做決定時，會參考直覺。'],
  ['third', '我能想像事情不同的可能。'],
  // 頂輪（意義・視野）
  ['crown', '我對生活仍有好奇與提問。'],
  ['crown', '我能感受到自己屬於某個更大的東西（社群、自然或信念）。'],
  ['crown', '我能接受有些問題沒有答案。'],
  ['crown', '我願意為長遠的事，做眼前的取捨。'],
];

const SCALE = ['非常不符合', '不太符合', '普通', '還算符合', '非常符合'];
const SHOP_BASE = 'https://www.ifher31.com/zh_tw/FrontendPrivateEcProduct/ProductDetail/id/';

let idx = 0;
const answers = new Array(QUESTIONS.length).fill(0);

function showQuestion() {
  const [ck, text] = QUESTIONS[idx];
  const ch = CHAKRAS.find(c => c.key === ck);
  document.getElementById('quizStep').textContent = `第 ${idx + 1} 題 / ${QUESTIONS.length}`;
  document.getElementById('quizBar').style.width = ((idx + 1) / QUESTIONS.length * 100) + '%';
  document.getElementById('quizChakra').textContent = ch.name + ' ・ ' + ch.gist;
  document.getElementById('quizChakra').style.color = ch.color;
  document.getElementById('quizQ').textContent = text;

  const box = document.getElementById('quizOptions');
  box.innerHTML = SCALE.map((label, i) => {
    const val = i + 1;
    const on = answers[idx] === val ? ' is-on' : '';
    return `<button type="button" class="opt${on}" role="radio" aria-checked="${answers[idx] === val}" data-v="${val}">
      <span class="dot"></span>${label}</button>`;
  }).join('');

  box.querySelectorAll('.opt').forEach(b => {
    b.addEventListener('click', () => {
      answers[idx] = Number(b.dataset.v);
      box.querySelectorAll('.opt').forEach(x => {
        x.classList.remove('is-on');
        x.setAttribute('aria-checked', 'false');
      });
      b.classList.add('is-on');
      b.setAttribute('aria-checked', 'true');
      document.getElementById('nextBtn').disabled = false;
    });
  });

  document.getElementById('prevBtn').disabled = idx === 0;
  document.getElementById('nextBtn').textContent = idx === QUESTIONS.length - 1 ? '看結果' : '下一題';
  document.getElementById('nextBtn').disabled = !answers[idx];
}

function score() {
  const sums = {}, counts = {};
  CHAKRAS.forEach(c => { sums[c.key] = 0; counts[c.key] = 0; });
  QUESTIONS.forEach(([ck], i) => { sums[ck] += answers[i]; counts[ck] += 1; });
  return CHAKRAS.map(c => {
    const raw = sums[c.key];
    const min = counts[c.key];
    const max = min * 5;
    const pct = Math.round((raw - min) / (max - min) * 100);
    return { ...c, raw, pct };
  });
}

function radarHTML(scores) {
  const size = 320, cx = size / 2, cy = size / 2, R = 118;
  const n = scores.length;
  const pt = (i, r) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  let rings = '';
  [0.25, 0.5, 0.75, 1].forEach(f => {
    const pts = scores.map((_, i) => pt(i, R * f).join(',')).join(' ');
    rings += `<polygon points="${pts}" fill="none" stroke="rgba(38,75,61,.12)" stroke-width="1"/>`;
  });
  let axes = '', labels = '';
  scores.forEach((c, i) => {
    const [x, y] = pt(i, R);
    axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(38,75,61,.14)"/>`;
    const [lx, ly] = pt(i, R + 26);
    labels += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle"
      font-size="12" fill="#4E5F56" font-family="Noto Sans TC">${c.name}</text>`;
  });
  const poly = scores.map((c, i) => pt(i, R * Math.max(c.pct, 6) / 100).join(',')).join(' ');
  const dots = scores.map((c, i) => {
    const [x, y] = pt(i, R * Math.max(c.pct, 6) / 100);
    return `<circle cx="${x}" cy="${y}" r="4" fill="${c.color}"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" height="auto" role="img"
    aria-label="七脈輪分數雷達圖">${rings}${axes}
    <polygon points="${poly}" fill="rgba(38,75,61,.14)" stroke="#264B3D" stroke-width="1.6"/>
    ${dots}${labels}</svg>`;
}

function renderResult() {
  const s = score();
  const sorted = [...s].sort((a, b) => a.pct - b.pct);
  const low = sorted[0], low2 = sorted[1];

  document.getElementById('resultTitle').textContent =
    `優先關注：${low.name}（${low.pct}）與 ${low2.name}（${low2.pct}）`;
  document.getElementById('radarWrap').innerHTML = radarHTML(s);

  document.getElementById('focusName').textContent = low.name + ' ・ ' + low.gist;
  document.getElementById('focusSub').textContent =
    `分數 ${low.pct} / 100，是七輪中相對較低的一個。這代表此刻可以多分一點注意力給它，不代表你「不好」。`;
  document.getElementById('focusTips').innerHTML =
    `<li><span>可以試</span>${low.focus}</li>` +
    `<li><span>也看看</span>${low2.name}：${low2.focus}</li>`;
  const p = document.getElementById('focusProduct');
  p.textContent = `${low.name}能量複方精油 10ml`;
  p.href = SHOP_BASE + low.id + '/corporation/tc53933';

  document.getElementById('chakraScores').innerHTML = s.map(c => `
    <li>
      <span class="cs-name">${c.name}</span>
      <span class="cs-bar"><i style="width:${c.pct}%;background:${c.color}"></i></span>
      <span class="cs-val">${c.pct}</span>
    </li>`).join('');

  document.getElementById('quiz').hidden = true;
  document.getElementById('result').hidden = false;
  document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('chakraLegend').innerHTML = CHAKRAS.map(c => `
    <span class="legend-item"><i style="background:${c.color}"></i>${c.name}<em>${c.gist}</em></span>`).join('');

  document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('intro').hidden = true;
    document.getElementById('quiz').hidden = false;
    showQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('prevBtn').addEventListener('click', () => {
    if (idx > 0) { idx -= 1; showQuestion(); }
  });

  document.getElementById('nextBtn').addEventListener('click', () => {
    if (!answers[idx]) return;
    if (idx === QUESTIONS.length - 1) { renderResult(); return; }
    idx += 1; showQuestion();
  });

  document.getElementById('againBtn').addEventListener('click', () => {
    idx = 0; answers.fill(0);
    document.getElementById('result').hidden = true;
    document.getElementById('quiz').hidden = true;
    document.getElementById('intro').hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 示範用：?demo=1 帶入一組示範答案直接看結果；?demo=quiz 停在第一題
  const demo = new URLSearchParams(location.search).get('demo');
  if (demo === 'quiz') {
    document.getElementById('intro').hidden = true;
    document.getElementById('quiz').hidden = false;
    showQuestion();
  } else if (demo) {
    const preset = [2, 3, 2, 3, 4, 4, 3, 4, 3, 3, 3, 4, 4, 5, 4, 4, 3, 3, 2, 3, 4, 4, 4, 3, 3, 4, 3, 4];
    preset.forEach((v, i) => { answers[i] = v; });
    document.getElementById('intro').hidden = true;
    renderResult();
  }
});
