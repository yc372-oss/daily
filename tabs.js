/* 四個頁面共用的切換列：記一筆（舊版記帳）、記帳本（新版）、待辦、看板。金鑰在同網域 localStorage，不放進網址。 */
(function () {
  var T = [['app.html', '記一筆', '🧾'], ['ledger.html', '記帳本', '📒'], ['todo.html', '待辦', '✅'], ['board.html', '看板', '🗂️']];
  var here = (location.pathname.split('/').pop() || 'index.html');
  if (here === 'index.html') here = 'app.html';
  function css(doc) {
    if (doc.getElementById('dtab-css')) return;
    var s = doc.createElement('style'); s.id = 'dtab-css';
    s.textContent = '.dtab{display:flex;gap:6px;justify-content:center;flex-wrap:nowrap;margin:0 0 10px;font-family:-apple-system,"PingFang TC","Noto Sans TC",sans-serif}' +
      '.dtab a{flex:1 1 0;max-width:120px;display:flex;align-items:center;justify-content:center;gap:3px;height:30px;border-radius:999px;background:rgba(255,255,255,.75);color:#3c4a4f;text-decoration:none;font-size:13px;font-weight:700;white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,.08)}' +
      '.dtab a.on{background:#2C5F6E;color:#fff}' +
      '.dtab.inhead{margin:0 0 6px}' +
      '@media (prefers-color-scheme:dark){.dtab:not(.inhead) a{background:#2a3438;color:#dfe7ea}.dtab:not(.inhead) a.on{background:#5fa3b5;color:#fff}}';
    (doc.head || doc.documentElement).appendChild(s);
  }
  function mount(target, inHead) {
    var doc = target.ownerDocument || document;
    if (doc.getElementById('dtab')) return;
    css(doc);
    var n = doc.createElement('nav'); n.id = 'dtab'; n.className = 'dtab' + (inHead ? ' inhead' : ''); n.setAttribute('aria-label', '切換頁面');
    T.forEach(function (t) {
      var a = doc.createElement('a'); a.href = t[0]; a.textContent = t[2] + ' ' + t[1];
      if (t[0] === here) { a.className = 'on'; a.setAttribute('aria-current', 'page'); }
      n.appendChild(a);
    });
    target.insertBefore(n, target.firstChild);
  }
  window.DailyTabs = {mount: mount};
})();
