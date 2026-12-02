(function () {
  var C = window.CALENDAR_CONFIG, P = window.PRAYERS, TOTAL = P.length, GOAL = C.goal;
  var K1 = 'tearCal' + C.year, K2 = 'tearCalPray' + C.year, n = 0, pr = {}, busy = false;
  try {
    n = Math.min(TOTAL, Math.max(0, parseInt(localStorage.getItem(K1), 10) || 0));
    pr = JSON.parse(localStorage.getItem(K2)) || {};
  } catch (e) { pr = {}; }
  function save() {
    try { localStorage.setItem(K1, String(n)); localStorage.setItem(K2, JSON.stringify(pr)); } catch (e) {}
  }
  var ORDER = [12,6,18,2,22,8,16,0,24,10,14,4,20,1,23,7,17,3,21,11,13,5,19,9,15];
  var COLORS = ['#ffc2d4','#c9b6f5','#b8e6d4','#ffe3a3','#aed6f6'];
  var svg = document.getElementById('art'), top = document.getElementById('top'), under = document.getElementById('under');
  var count = document.getElementById('count'), rst = document.getElementById('reset');
  var g = '';
  for (var d = 1; d <= TOTAL; d++) {
    var i = ORDER[d - 1], x = (i % 5) * 20, y = Math.floor(i / 5) * 20;
    g += '<g class="tile" id="t' + d + '"><rect x="' + (x + .4) + '" y="' + (y + .4) + '" width="19.2" height="19.2" rx="3" fill="' + COLORS[(i + Math.floor(i / 5)) % 5] + '" stroke="#fff" stroke-width=".8"/><text x="' + (x + 10) + '" y="' + (y + 12.5) + '" text-anchor="middle" font-size="8" font-weight="600" fill="#6b3a4e" font-family="Fredoka,system-ui,sans-serif">' + d + '</text></g>';
  }
  svg.insertAdjacentHTML('beforeend', g);
  // A page for day d can be torn once day d has passed (the last page on its own day).
  // Test tip: add ?testday=10 to the URL to pretend today is 10 December.
  function allowed() {
    var t = new Date(), y = t.getFullYear(), m = t.getMonth(), dd = t.getDate(), q = null;
    try { q = new URLSearchParams(location.search).get('testday'); } catch (e) {}
    if (q) { y = C.year; m = 11; dd = parseInt(q, 10) || 1; }
    if (y < C.year || (y === C.year && m < 11)) return 0;
    if (y > C.year || dd >= TOTAL) return TOTAL;
    return Math.max(0, dd - 1);
  }
  function unlockDay(d) { return d === TOTAL ? TOTAL : d + 1; }
  function wd(d) { return new Date(C.year, 11, d).toLocaleDateString('en-US', { weekday: 'long' }); }
  function head(d) {
    return '<div class="band">DECEMBER ' + C.year + '</div><div class="num">' + d + '</div><div class="wd">' + wd(d) + '</div>';
  }
  function fin() {
    return '<div class="fin" style="display:contents"><div class="band">MERRY CHRISTMAS</div><div class="num">🎅👶</div><div class="wd">25 Dec ' + C.year + '</div><div class="hint">Santa, Mary, Joseph and baby Jesus ✨</div></div>';
  }
  function topHTML(d) {
    var p = P[d - 1], c = Math.min(GOAL, pr[d] || 0), done = c >= GOAL, can = done && d <= allowed();
    var st = !done ? 'Pray ' + (GOAL - c) + ' more time' + (GOAL - c > 1 ? 's' : '') + ' to tear off'
      : (can ? 'Ready to tear off!' : '🔒 opens on ' + unlockDay(d) + ' Dec');
    return head(d) + '<div class="mal" lang="ml">' + p.ml + '</div><div class="en">' + p.en + '</div>' +
      '<div class="acts"><button class="btn pray" data-a="pray"' + (done ? ' disabled' : '') + '>' +
      (done ? '✓ Prayed ' + GOAL + ' times' : '🙏 Pray (' + c + '/' + GOAL + ')') + '</button>' +
      '<div class="stat">' + st + '</div><button class="btn tear" data-a="tear"' + (can ? '' : ' disabled') + '>✂️ Tear off</button></div>';
  }
  function render() {
    for (var d = 1; d <= TOTAL; d++) document.getElementById('t' + d).classList.toggle('gone', d <= n);
    var rdy = 0;
    for (var k = n + 1; k <= allowed(); k++) if ((pr[k] || 0) >= GOAL) rdy++; else break;
    count.textContent = n + ' of ' + TOTAL + ' pieces revealed' + (rdy ? ' · ' + rdy + ' ready to tear' : '');
    if (n >= TOTAL) { top.style.display = 'none'; under.innerHTML = fin(); under.style.transform = 'none'; return; }
    top.style.display = ''; top.classList.remove('tearing'); under.style.transform = '';
    top.innerHTML = topHTML(n + 1);
    under.innerHTML = (n + 1 < TOTAL) ? head(n + 2) : fin();
  }
  top.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled || busy) return;
    var d = n + 1;
    if (b.dataset.a === 'pray') {
      pr[d] = (pr[d] || 0) + 1; save();
      try { if (navigator.vibrate) navigator.vibrate(15); } catch (er) {}
      render();
    } else if (b.dataset.a === 'tear') {
      busy = true; top.classList.add('tearing');
      document.getElementById('t' + d).classList.add('gone');
      setTimeout(function () { n++; save(); render(); busy = false; }, 650);
    }
  });
  var timer;
  rst.addEventListener('click', function () {
    if (rst.dataset.arm) { n = 0; pr = {}; save(); render(); rst.textContent = 'start over'; delete rst.dataset.arm; clearTimeout(timer); return; }
    rst.dataset.arm = 1; rst.textContent = 'tap again to reset';
    timer = setTimeout(function () { rst.textContent = 'start over'; delete rst.dataset.arm; }, 2500);
  });
  render();
  setInterval(function () { if (!busy) render(); }, 60000);
  document.addEventListener('visibilitychange', function () { if (!busy) render(); });
  requestAnimationFrame(function () { requestAnimationFrame(function () { svg.classList.add('anim'); }); });
})();
