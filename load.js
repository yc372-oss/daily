/* 載入頁：畫面和資料都在 Google Apps Script（記帳系統），這裡只負責把畫面拿來顯示。
   網址 # 後面的 k 是金鑰，只留在這支手機／電腦上，不會送到 GitHub。 */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbydQaY5WjpighIQq6AybwzmHvhS0sniYqnCxVNXxJ7eif1na1t7eYro398mivRPUH0v/exec';
  var page = document.currentScript.getAttribute('data-page');
  var m = location.hash.match(/k=([A-Za-z0-9_-]+)/);
  if (m) localStorage.setItem('k', m[1]);
  var k = m ? m[1] : localStorage.getItem('k');
  if (!k) { document.getElementById('s').textContent = '請從試算表「記帳」選單裡的連結或 QR Code 開啟一次。'; return; }
  if (!m) history.replaceState(null, '', location.pathname + '#k=' + k);
  var key = 'page_' + page, cached = localStorage.getItem(key), shown = false;
  function show(html) { shown = true; var go = function () { document.open(); document.write(html.split('@@K@@').join(k)); document.close(); setTimeout(function () { if (window.DailyTabs) window.DailyTabs.mount(document.body); }, 0); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); }
  var got = fetch(API + '?action=page&p=' + page).then(function (r) {
    if (!r.ok) throw new Error('錯誤 ' + r.status);
    return r.text();
  }).then(function (h) {
    if (h.indexOf('<html') < 0) throw new Error('畫面內容不正確');
    try { localStorage.setItem(key, h); } catch (e) {}
    return h;
  });
  if (cached) show(cached);
  got.then(function (h) { if (!shown) show(h); }, function (e) {
    if (!shown) document.getElementById('s').textContent = '載入失敗，請確認網路後重新整理（' + e.message + '）';
  });
})();
