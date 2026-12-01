// 芳香學院 — 課程列表（資料為草案，費用與日期一律待公布）
const COURSES = [
  {
    cat: '入門',
    title: '精油基礎：從標示看懂一瓶油',
    lead: '四小時打好底：學名、產地、萃取部位、稀釋比例。',
    forWho: '第一次接觸精油、想買得安心的人',
    outline: ['四項標示怎麼讀', '常見植物油與精油的分別', '稀釋濃度與安全用法', '三支入門單方的氣味練習'],
    form: '實體 ・ 台中沙鹿',
    hours: '4 小時',
    kit: '含教材（三支 10ml 單方）',
  },
  {
    cat: '應用',
    title: '居家芳香應用：空間、身體與情緒',
    lead: '把精油用進日常：擴香、按摩油、沐浴與外出。',
    forWho: '已有一兩瓶精油、想學會好好用的人',
    outline: ['擴香濃度的拿捏', '按摩油的調配比例', '換季與旅行時的用法', '保存與安全注意事項'],
    form: '實體 ・ 台中沙鹿',
    hours: '3 小時',
    kit: '含教材（基底油與空瓶）',
  },
  {
    cat: '靈數脈輪',
    title: '用數字與七輪認識自己的狀態',
    lead: '把占卜語彙翻譯成日常練習：怎麼選香、怎麼記錄。',
    forWho: '對生命靈數、脈輪有興趣的人',
    outline: ['生命靈數的計算與九宮格', '12 條連線怎麼讀', '七脈輪與氣味的對應', '為自己調一支當週用油'],
    form: '實體或線上',
    hours: '3 小時',
    kit: '含卡牌講義',
  },
  {
    cat: '體驗',
    title: '專利芳療桌遊：團體體驗場',
    lead: '用遊戲認識香氣與情緒，適合社區、企業與樂齡團體。',
    forWho: '6–20 人的團體、企業員工活動',
    outline: ['桌遊規則與分組', '香氣配對與討論', '團體分享與收束'],
    form: '到場舉辦或門市包場',
    hours: '2 小時',
    kit: '含桌遊教具（專利 M631508）',
  },
  {
    cat: '進修',
    title: '芳療講師培訓：把知識講給別人聽',
    lead: '給想開課、帶活動的人：教案設計與示範教學。',
    forWho: '已有基礎、想成為講師或內部講者',
    outline: ['成人學習的特性', '教案與教具設計', '示範教學與回饋', '課程安全與免責'],
    form: '實體 ・ 需先修入門',
    hours: '12 小時（分三堂）',
    kit: '含講師手冊',
  },
];

function courseHTML(c) {
  return `
  <article class="course-row" data-cat="${c.cat}">
    <div class="course-row-main">
      <p class="tag">${c.cat}</p>
      <h2>${c.title}</h2>
      <p class="desc">${c.lead}</p>
      <p class="course-meta">${c.form} ・ ${c.hours} ・ ${c.kit}</p>
      <details class="course-detail">
        <summary>看課綱與適合對象</summary>
        <p class="course-for"><strong>適合誰：</strong>${c.forWho}</p>
        <ul class="course-outline">${c.outline.map(o => `<li>${o}</li>`).join('')}</ul>
      </details>
    </div>
    <div class="course-row-side">
      <p class="course-status">課程籌備中</p>
      <p class="course-price">費用待公布</p>
      <p class="course-date">開課日期待公布</p>
      <a class="btn btn-ghost" href="https://line.me/R/ti/p/@ifher31" target="_blank" rel="noopener">登記通知</a>
    </div>
  </article>`;
}

function renderCourses(cat) {
  const list = cat === 'all' ? COURSES : COURSES.filter(c => c.cat === cat);
  document.getElementById('courseList').innerHTML =
    list.length ? list.map(courseHTML).join('') : '<p class="empty-note">這個分類還在規劃中。</p>';
}

document.addEventListener('DOMContentLoaded', () => {
  renderCourses('all');
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCourses(btn.dataset.cat);
    });
  });
});
