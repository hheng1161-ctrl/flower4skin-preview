// 花草植萃 v0.1 示意稿 — 最小互動
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '收合選單' : '開啟選單');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 對外連結統一另開視窗（示意稿保險）
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    a.setAttribute('rel', 'noopener noreferrer');
  });
})();
