// ========================================
// メインJavaScript
// ========================================

// ハンバーガーメニューの開閉
// document.addEventListener → ページ読み込み完了後に実行
document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.getElementById('hamburger');
  var navList = document.getElementById('nav-list');

  if (hamburger && navList) {
    hamburger.addEventListener('click', function () {
      // 'open'クラスをトグル（あれば外す、なければ付ける）
      navList.classList.toggle('open');
    });

    // メニューリンクをクリックしたら閉じる
    var links = navList.querySelectorAll('a');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('open');
      });
    });
  }

  // フォーム送信時のデモ処理
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // デフォルトの送信を止める
      alert('お問い合わせありがとうございます。（デモ）');
    });
  }
});
