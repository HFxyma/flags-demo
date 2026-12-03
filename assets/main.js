// FLAGs デモ — ヘッダーの表示（参考サイトの .js-show と同じ動き）と「要確認」注記の表示切替
(function () {
  // トップページ（body.is-top）：メインビジュアルを過ぎたらヘッダーを出す（参考サイトの .js-show と同じ動き）
  var inner = document.querySelector('.header_inner');
  var mv = document.querySelector('.top-mv');
  if (document.body.classList.contains('is-top') && inner && mv) {
    var onScroll = function () {
      var bottom = mv.getBoundingClientRect().bottom;
      inner.classList.toggle('js-show', bottom <= 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  } else if (inner) {
    // 下層ページ：ヘッダーを最初から出す（参考サイトの project.js と同じ）
    inner.classList.add('js-show');
  }

  var KEY = 'flags-demo-hide-notes';
  var btn = document.querySelector('[data-toggle-notes]');
  function apply(hide) {
    document.body.classList.toggle('hide-notes', hide);
    if (btn) btn.textContent = hide ? (btn.dataset.show || '注記を表示') : (btn.dataset.hide || '注記を隠す');
  }
  var hidden = false;
  try { hidden = localStorage.getItem(KEY) === '1'; } catch (e) {}
  apply(hidden);
  if (btn) {
    btn.addEventListener('click', function () {
      hidden = !hidden;
      apply(hidden);
      try { localStorage.setItem(KEY, hidden ? '1' : '0'); } catch (e) {}
    });
  }
})();
