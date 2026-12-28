/* Giao diện Chúc mừng năm mới 2027 (standalone, không cần sửa app.js hay app.css)
 * Cách gắn vào index.html gốc trên GitHub:
 *   1) Trong <head>:  <link rel="stylesheet" href="ny2027.css">
 *   2) Trước </body>: <script src="ny2027.js"></script>
 */
(function () {
  'use strict';

  var KEY = 'dtk_theme';
  var MUSIC_KEY = 'dtk_ny_music';
  var MUSIC_SRC = 'happy-new-year.mp3'; // Đặt tệp MP3 cùng thư mục với index.html
  var SCREENS = { level: 1, grade: 1, home: 1, menu: 1 };
  var fwRAF = 0, fwTimer = 0, fwResize = null, pending = false;
  var audio = null, audioErr = false, musicBtn = null, unlockBound = false, wantPlay = false;

  function readMusicOn() {
    try {
      var v = localStorage.getItem(MUSIC_KEY);
      return v == null ? true : v !== '0' && v !== 'false';
    } catch (e) {
      return true;
    }
  }

  function saveMusicOn(on) {
    try { localStorage.setItem(MUSIC_KEY, on ? '1' : '0'); } catch (e) {}
  }

  function getAudio() {
    if (audio) return audio;
    if (typeof Audio !== 'function') return null;
    try {
      audio = new Audio(MUSIC_SRC);
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = 0.35;
      audio.addEventListener('error', function () {
        audioErr = true;
        updateMusicBtn();
      });
      audio.addEventListener('play', updateMusicBtn);
      audio.addEventListener('pause', updateMusicBtn);
    } catch (e) {
      audio = null;
    }
    return audio;
  }

  function updateMusicBtn() {
    if (!musicBtn) return;
    var on = readMusicOn();
    if (audioErr) {
      musicBtn.className = 'ny-music miss';
      musicBtn.textContent = '🎵 Thiếu tệp happy-new-year.mp3';
      musicBtn.setAttribute('aria-pressed', 'false');
      musicBtn.title = 'Tải tệp happy-new-year.mp3 của bạn vào cùng thư mục với index.html để phát nhạc nền Năm mới.';
      return;
    }
    var playing = !!(audio && !audio.paused);
    musicBtn.className = 'ny-music' + (on ? '' : ' off');
    musicBtn.textContent = !on ? '🔇 Nhạc Năm mới: TẮT' : (playing ? '🎵 Nhạc Năm mới: BẬT' : '🎵 Chạm bật nhạc Năm mới');
    musicBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    musicBtn.title = 'Bật / tắt nhạc nền khi ở màn hình chủ & sảnh chờ (tự tắt khi vào chơi)';
  }

  function tryPlay() {
    if (!wantPlay || !readMusicOn() || document.hidden || audioErr) return;
    var a = getAudio();
    if (!a) return;
    var p;
    try { p = a.play(); } catch (e) { return; }
    if (p && typeof p.then === 'function') {
      p.then(updateMusicBtn).catch(function () {
        updateMusicBtn();
      });
    } else {
      updateMusicBtn();
    }
  }

  function pauseMusic() {
    wantPlay = false;
    if (audio && !audio.paused) {
      try { audio.pause(); } catch (e) {}
    }
    updateMusicBtn();
  }

  function ensureUnlock() {
    if (unlockBound) return;
    unlockBound = true;
    var unlock = function (e) {
      if (e && e.target && e.target.closest && e.target.closest('.ny-music')) return;
      if (wantPlay && readMusicOn() && !audioErr && audio && audio.paused) tryPlay();
      else if (wantPlay && readMusicOn() && !audioErr && !audio) tryPlay();
    };
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (audio && !audio.paused) try { audio.pause(); } catch (e) {}
      } else if (wantPlay && readMusicOn()) {
        tryPlay();
      }
    });
  }

  function syncMusic(on) {
    if (on) {
      if (!musicBtn) {
        musicBtn = document.createElement('button');
        musicBtn.type = 'button';
        musicBtn.className = 'ny-music';
        musicBtn.addEventListener('click', function () {
          if (audioErr) {
            // Cho phép thử tải lại nếu người dùng vừa thêm tệp
            audioErr = false;
            audio = null;
          }
          var next = !readMusicOn();
          saveMusicOn(next);
          if (next) { wantPlay = true; tryPlay(); }
          else { if (audio && !audio.paused) try { audio.pause(); } catch (e) {} }
          updateMusicBtn();
        });
        document.body.appendChild(musicBtn);
      }
      wantPlay = true;
      ensureUnlock();
      updateMusicBtn();
      if (readMusicOn()) tryPlay();
    } else {
      pauseMusic();
      if (musicBtn) { musicBtn.remove(); musicBtn = null; }
    }
  }

  function readTheme() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw == null) return 'ny2027';
      try {
        var parsed = JSON.parse(raw);
        return parsed == null ? 'ny2027' : String(parsed);
      } catch (e) {
        return String(raw);
      }
    } catch (e) {
      return 'ny2027';
    }
  }

  function saveTheme(v) {
    try {
      localStorage.setItem(KEY, JSON.stringify(v));
    } catch (e) {}
  }

  function isSlow() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function createBanner(compact) {
    var d = document.createElement('div');
    d.className = 'ny-banner' + (compact ? ' ny-compact' : '');
    d.setAttribute('data-ny-plugin', '1');
    d.setAttribute('role', 'banner');
    d.setAttribute('aria-label', 'Chúc mừng năm mới 2027');
    d.innerHTML =
      '<div class="ny-spark ny-s1" aria-hidden="true">✦</div>' +
      '<div class="ny-spark ny-s2" aria-hidden="true">✧</div>' +
      '<div class="ny-spark ny-s3" aria-hidden="true">✦</div>' +
      '<div class="ny-corner ny-l" aria-hidden="true">🏮</div>' +
      '<div class="ny-corner ny-r" aria-hidden="true">🏮</div>' +
      '<div class="ny-kicker">✨ CHÚC MỪNG NĂM MỚI ✨</div>' +
      '<div class="ny-headline"><span class="ny-text">HAPPY NEW YEAR</span><span class="ny-year">2027</span></div>' +
      '<p class="ny-sub">Học vui mỗi ngày · Thi giỏi tỏa sáng · Vươn tới đỉnh cao!</p>';
    return d;
  }

  function removeBanner() {
    var nodes = document.querySelectorAll('.ny-banner[data-ny-plugin="1"]');
    for (var i = 0; i < nodes.length; i++) nodes[i].remove();
  }

  function clearXmas() {
    document.body.classList.remove('th-xmas');
    ['snow', 'xlights', 'sleigh'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });
  }

  function fwStop() {
    if (fwRAF) { cancelAnimationFrame(fwRAF); fwRAF = 0; }
    if (fwTimer) { clearTimeout(fwTimer); fwTimer = 0; }
    if (fwResize) { window.removeEventListener('resize', fwResize); fwResize = null; }
    var cv = document.getElementById('nyfw'); if (cv) cv.remove();
    var lg = document.getElementById('nylights'); if (lg) lg.remove();
  }

  function fwStart(slow) {
    if (document.getElementById('nyfw')) return;
    var lg = document.createElement('div');
    lg.id = 'nylights';
    lg.setAttribute('aria-hidden', 'true');
    document.body.appendChild(lg);

    var cv = document.createElement('canvas');
    cv.id = 'nyfw';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);

    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var W = 0, H = 0, dpr = 1;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.max(1, Math.floor(W * dpr));
      cv.height = Math.max(1, Math.floor(H * dpr));
      cv.style.width = W + 'px';
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    fwResize = resize;
    window.addEventListener('resize', fwResize);

    var pals = [
      ['#FFF6C2', '#FFD24C', '#FF9F1C'],
      ['#FFE0E6', '#FF5D73', '#FF2E63'],
      ['#D6FCFF', '#3EF0FF', '#00A8FF'],
      ['#FFD9F5', '#FF6BD6', '#C24CFF'],
      ['#DCFFE9', '#4BFF9A', '#12C48B']
    ];
    var rockets = [], parts = [];

    function spawnBurst(x, y, pal, big) {
      var count = slow ? (big ? 28 : 18) : (big ? 58 : 38);
      var ring = Math.random() < 0.35;
      for (var i = 0; i < count; i++) {
        if (parts.length > 420) break;
        var ang = ring
          ? (Math.PI * 2 * i / count) + (Math.random() - 0.5) * 0.08
          : Math.random() * Math.PI * 2;
        var spd = ring
          ? (big ? 3.6 : 2.7) * (0.85 + Math.random() * 0.25)
          : (1.2 + Math.random() * (big ? 4.4 : 3.2));
        parts.push({
          x: x, y: y, px: x, py: y,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          c: pal[i % pal.length],
          life: 1,
          decay: (slow ? 0.008 : 0.011) + Math.random() * 0.012,
          r: big ? 2.4 + Math.random() * 1.4 : 1.7 + Math.random() * 1.2,
          tw: Math.random() < 0.35
        });
      }
      if (big && !slow) {
        var p2 = pals[(Math.random() * pals.length) | 0];
        for (var j = 0; j < 18; j++) {
          if (parts.length > 420) break;
          var a2 = Math.PI * 2 * j / 18, s2 = 1.4 + Math.random() * 0.6;
          parts.push({
            x: x, y: y, px: x, py: y,
            vx: Math.cos(a2) * s2, vy: Math.sin(a2) * s2,
            c: p2[0], life: 1, decay: 0.016, r: 1.8, tw: true
          });
        }
      }
    }

    function launch(tx, ty) {
      if (rockets.length > 4 || document.hidden) return;
      var sx = W * (0.12 + Math.random() * 0.76);
      var ex = tx != null ? tx : W * (0.1 + Math.random() * 0.8);
      var ey = ty != null ? ty : H * (0.1 + Math.random() * 0.38);
      var dur = slow ? 68 : 44 + Math.random() * 18;
      rockets.push({
        x: sx, y: H + 8, px: sx, py: H + 8,
        vx: (ex - sx) / dur, vy: (ey - H - 8) / dur,
        ty: ey, t: 0, dur: dur,
        pal: pals[(Math.random() * pals.length) | 0],
        big: Math.random() < 0.4
      });
    }

    function schedule() {
      if (!document.body.classList.contains('th-ny2027') || !cv.isConnected) return;
      launch();
      if (!slow && Math.random() < 0.35) {
        setTimeout(function () { if (cv.isConnected && document.body.classList.contains('th-ny2027')) launch(); }, 260);
      }
      var delay = slow ? (2400 + Math.random() * 1400) : (750 + Math.random() * 950);
      fwTimer = setTimeout(schedule, delay);
    }

    // Bắn ngay 2 chùm pháo hoa khi mở màn hình chủ / sảnh chờ
    spawnBurst(W * 0.24, H * 0.24, pals[0], true);
    spawnBurst(W * 0.76, H * 0.2, pals[1], true);
    launch(W * 0.5, H * 0.18);
    fwTimer = setTimeout(schedule, slow ? 1800 : 900);

    function tick() {
      if (!document.body.classList.contains('th-ny2027') || !cv.isConnected) {
        fwStop();
        return;
      }
      ctx.clearRect(0, 0, W, H);
      var i, r, p;
      for (i = rockets.length - 1; i >= 0; i--) {
        r = rockets[i]; r.px = r.x; r.py = r.y;
        r.x += r.vx; r.y += r.vy; r.t++;
        ctx.strokeStyle = r.pal[0]; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.moveTo(r.px, r.py); ctx.lineTo(r.x, r.y); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2); ctx.fill();
        if (r.t >= r.dur || r.y <= r.ty) {
          spawnBurst(r.x, r.y, r.pal, r.big);
          rockets.splice(i, 1);
        }
      }
      for (i = parts.length - 1; i >= 0; i--) {
        p = parts[i]; p.px = p.x; p.py = p.y;
        p.vx *= 0.982; p.vy *= 0.982; p.vy += slow ? 0.025 : 0.042;
        p.x += p.vx; p.y += p.vy; p.life -= p.decay;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        var a = p.tw && Math.random() < 0.25 ? p.life * 0.4 : p.life;
        ctx.globalAlpha = Math.max(0, a);
        ctx.strokeStyle = p.c; ctx.lineWidth = p.r;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.75, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      fwRAF = requestAnimationFrame(tick);
    }
    fwRAF = requestAnimationFrame(tick);
  }

  function ensureThemeChip(active) {
    var bars = document.querySelectorAll('.themebar');
    for (var i = 0; i < bars.length; i++) {
      var bar = bars[i];
      var btn = bar.querySelector('[data-ny-toggle="1"], [data-act="theme"][data-v="ny2027"]');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.setAttribute('data-ny-toggle', '1');
        btn.textContent = '🎆 Năm mới 2027';
        var label = bar.querySelector('span');
        if (label && label.nextSibling) bar.insertBefore(btn, label.nextSibling);
        else bar.insertBefore(btn, bar.firstChild);
      }
      if (btn.getAttribute('data-ny-toggle') === '1') {
        btn.classList.toggle('on', active);
        if (active) {
          var others = bar.querySelectorAll('[data-act="theme"]');
          for (var j = 0; j < others.length; j++) others[j].classList.remove('on');
        }
      }
    }
  }

  function sync() {
    pending = false;
    var body = document.body;
    var app = document.getElementById('app');
    if (!body || !app) return;

    var scr = body.getAttribute('data-scr') || '';
    var on = readTheme() === 'ny2027' && !!SCREENS[scr];

    ensureThemeChip(readTheme() === 'ny2027');

    if (on) {
      clearXmas();
      body.classList.add('th-ny2027');
      if (!app.querySelector('.ny-banner')) {
        var compact = scr === 'menu';
        var banner = createBanner(compact);
        var barTop = compact ? app.querySelector('.bar-top') : null;
        if (barTop && barTop.parentNode === app) {
          app.insertBefore(banner, barTop.nextSibling);
        } else {
          app.insertBefore(banner, app.firstChild);
        }
      }
      fwStart(isSlow());
    } else {
      body.classList.remove('th-ny2027');
      removeBanner();
      fwStop();
    }
    syncMusic(on);
  }

  function scheduleSync() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(sync);
  }

  // Xử lý bấm chọn giao diện trong .themebar gốc của app.js
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-ny-toggle="1"], [data-act="theme"]') : null;
    if (!t) return;
    if (t.getAttribute('data-ny-toggle') === '1') {
      e.preventDefault();
      e.stopPropagation();
      saveTheme('ny2027');
      scheduleSync();
    } else {
      var v = t.getAttribute('data-v');
      if (v === 'ny2027') saveTheme('ny2027');
      setTimeout(scheduleSync, 0);
    }
  }, true);

  function init() {
    sync();
    var app = document.getElementById('app');
    var obs = new MutationObserver(scheduleSync);
    obs.observe(document.body, { attributes: true, attributeFilter: ['data-scr'] });
    if (app) obs.observe(app, { childList: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
