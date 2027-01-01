/* ===== ĐẠI CHIẾN GODZILLA (godzilla.js) =====
 * Trò chơi hỏi – đáp hành động 2D phong cách pixel-art 16-bit.
 * - Chơi đơn: trả lời đúng nhân vật bắn địch 1 phát (15 phát thắng); sai địch (Godzilla/King Kong) tiến 1 bước (3 bước địch tung đòn tất sát -> thua).
 * - Đối kháng: 2 đội chơi song song, mỗi đội chọn 1 trong 4 nhân vật (Godzilla, King Kong, Xe tăng, Trực thăng) ở sân đấu dọc giữa màn hình.
 *   Đúng bắn trúng đối thủ (10 phát trước thắng); sai bắn trật!
 * - Điều khiển: Chạm / chuột, bàn phím, hoặc động tác qua camera (DTKSACK.gcam) như Vượt cầu sinh tồn.
 */
(function () {
  'use strict';

  var CHARS = [
    { id: 'godzilla', name: 'Godzilla', img: 'hinh/godzilla/godzilla.png', attack: 'laser', desc: 'Phun tia laser xanh', face: 'right' },
    { id: 'kong', name: 'King Kong', img: 'hinh/godzilla/kong.png', attack: 'rock', desc: 'Đập đất chấn động', face: 'left' },
    { id: 'tank', name: 'Xe tăng', img: 'hinh/godzilla/tank.png', attack: 'shell', desc: 'Bắn pháo hạng nặng', face: 'right' },
    { id: 'heli', name: 'Trực thăng', img: 'hinh/godzilla/heli.png', attack: 'missile', desc: 'Phóng tên lửa đôi', face: 'right' }
  ];
  var BOSS_IDS = ['godzilla', 'kong'];
  var SOLO_TARGET = 15;
  var SOLO_MAX_STEPS = 3;
  var VS_TARGET = 10;
  var GEST_NAME = { L: '↩️ Quay trái', R: '↪️ Quay phải', C: '👏 Vỗ tay', D: '👐 Tay lên vai (mở rộng)' };
  var GEST_ORDER = ['L', 'R', 'C', 'D'];
  var LETTERS = ['A', 'B', 'C', 'D'];
  var VS_KEYS_P1 = ['Q', 'W', 'E', 'R'];
  var VS_KEYS_P2 = ['U', 'I', 'O', 'P'];
  var HOLD_MS = 950;
  /* BOT: [độ chính xác, thời gian chờ tối thiểu (s), tối đa (s)] */
  var BOTS = [null, [0.5, 8, 13], [0.7, 6, 10], [0.9, 4, 8], [1.0, 4.5, 5.5]];
  var BOT_LABELS = ['👤 Không dùng BOT', '🤖 BOT Đạt', '🤖 BOT Khá', '🤖 BOT Giỏi', '🤖 BOT Xuất sắc'];
  var BOT_SHORT = ['', 'BOT Đạt', 'BOT Khá', 'BOT Giỏi', 'BOT Xuất sắc'];

  var PREF = {
    c0: load('dtk_gz_c0', 'tank'),
    c1: load('dtk_gz_c1', 'godzilla'),
    boss: load('dtk_gz_boss', 'random'),
    bot: Math.max(0, Math.min(4, +load('dtk_gz_bot', '0') || 0)),
    cam: load('dtk_gz_cam', '0') === '1',
    muted: load('dtk_gz_mute', '0') === '1'
  };

  function botSelHTML() {
    return '<select id="gzbot" class="btn ghost sm" aria-label="Đối thủ BOT">'
      + BOT_LABELS.map(function (n, i) {
          return '<option value="' + i + '"' + (i === PREF.bot ? ' selected' : '') + '>' + n + '</option>';
        }).join('') + '</select>';
  }

  document.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'gzbot') return;
    var val = Math.max(0, Math.min(4, +e.target.value || 0));
    PREF.bot = val;
    save('dtk_gz_bot', val);
    var A = api(), st = A.st || {};
    if (!G) {
      if (A.menu) A.menu();
      return;
    }
    if (st.mode === 'vs' && val === 0 && (!st.sel || st.sel.length !== 2)) {
      stop();
      if (A.menu) A.menu();
      return;
    }
    start();
  });

  var G = null;
  var actx = null;
  var masterSfx = null;
  var masterBgm = null;
  var noiseBuf = null;
  var bgmTimer = 0;
  var bgmStep = 0;

  function load(k, d) {
    try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; }
  }
  function save(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) {}
  }
  function api() { return window.DTKAPI || {}; }
  function esc(s) { return api().esc ? api().esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function charOf(id) {
    for (var i = 0; i < CHARS.length; i++) if (CHARS[i].id === id) return CHARS[i];
    return CHARS[0];
  }
  function shuf(a) {
    if (api().shuf) return api().shuf(a);
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  /* ---------- Âm thanh hành động Web Audio (SFX + Nhạc nền 16-bit) ---------- */
  function audioOn() {
    try { if (window.SND && typeof window.SND.isOn === 'function') return !!window.SND.isOn(); } catch (e) {}
    return !PREF.muted;
  }
  function updateSndBtn() {
    var b = document.getElementById('gzSndBtn');
    if (!b) return;
    var on = audioOn();
    b.textContent = on ? '🔊' : '🔇';
    b.title = on ? 'Tắt âm thanh' : 'Bật âm thanh';
    b.setAttribute('aria-pressed', on ? 'false' : 'true');
  }
  function ensureNodes(ctx) {
    if (!masterSfx) {
      masterSfx = ctx.createGain();
      masterSfx.gain.value = 0.85;
      masterSfx.connect(ctx.destination);
    }
    if (!masterBgm) {
      masterBgm = ctx.createGain();
      masterBgm.gain.value = 0.16;
      masterBgm.connect(ctx.destination);
    }
    if (!noiseBuf) {
      var len = Math.floor(ctx.sampleRate * 1.6);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      var ch = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    }
  }
  function getCtx(force) {
    if (!force && !audioOn()) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!actx) actx = new AC();
      if (actx.state === 'suspended' && actx.resume) actx.resume();
      ensureNodes(actx);
      return actx;
    } catch (e) { return null; }
  }
  function unlockAudio() {
    var ctx = getCtx(true);
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
      var b = ctx.createBuffer(1, 1, ctx.sampleRate);
      var s = ctx.createBufferSource();
      s.buffer = b;
      s.connect(ctx.destination);
      s.start(0);
    } catch (e) {}
  }
  function playTone(ctx, dest, type, f0, f1, t, dur, vol, slide) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.setValueAtTime(Math.max(20, f0), t);
    if (f1 != null && f1 !== f0) {
      if (slide === 'lin') o.frequency.linearRampToValueAtTime(Math.max(20, f1), t + dur);
      else o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.015, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
    return o;
  }
  function playNoise(ctx, dest, fType, freq0, freq1, q, t, dur, vol) {
    if (!noiseBuf) return null;
    var n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    n.buffer = noiseBuf;
    f.type = fType || 'lowpass';
    f.frequency.setValueAtTime(Math.max(30, freq0), t);
    if (freq1 != null && freq1 !== freq0) {
      f.frequency.exponentialRampToValueAtTime(Math.max(30, freq1), t + dur);
    }
    if (q) f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.012, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f); f.connect(g); g.connect(dest);
    n.start(t, Math.random() * 0.3, dur + 0.03);
    n.stop(t + dur + 0.04);
    return n;
  }
  function sfx(kind, arg) {
    var ctx = getCtx(); if (!ctx) return;
    var dest = masterSfx || ctx.destination;
    var now = ctx.currentTime;
    try {
      if (kind === 'select') {
        playTone(ctx, dest, 'square', 520, 740, now, 0.075, 0.08);
        playTone(ctx, dest, 'triangle', 780, 980, now + 0.04, 0.07, 0.07);
      } else if (kind === 'start') {
        [146.8, 220, 293.7].forEach(function (fr, i) {
          playTone(ctx, dest, 'sawtooth', fr, fr * 1.01, now + i * 0.03, 0.42, 0.07);
        });
        playTone(ctx, dest, 'triangle', 440, 587.3, now + 0.14, 0.34, 0.12);
        playNoise(ctx, dest, 'lowpass', 600, 120, 1.2, now, 0.42, 0.12);
      } else if (kind === 'correct') {
        playTone(ctx, dest, 'triangle', 587.3, 587.3, now, 0.09, 0.11);
        playTone(ctx, dest, 'triangle', 880, 880, now + 0.065, 0.15, 0.12);
        playTone(ctx, dest, 'sine', 1174.7, 1174.7, now + 0.12, 0.18, 0.09);
      } else if (kind === 'wrong') {
        playTone(ctx, dest, 'sawtooth', 195, 165, now, 0.16, 0.09);
        playTone(ctx, dest, 'square', 142, 112, now + 0.09, 0.22, 0.08);
      } else if (kind === 'laser') {
        // Atomic dorsal charge + pulsing blue beam + sub rumble
        playTone(ctx, dest, 'sine', 180, 980, now, 0.14, 0.11);
        playTone(ctx, dest, 'sawtooth', 760, 155, now + 0.09, 0.44, 0.12);
        playTone(ctx, dest, 'square', 380, 92, now + 0.1, 0.42, 0.08);
        playNoise(ctx, dest, 'bandpass', 2400, 620, 2.2, now + 0.08, 0.4, 0.11);
        playTone(ctx, dest, 'triangle', 88, 36, now + 0.08, 0.42, 0.16);
      } else if (kind === 'shell') {
        // Heavy tank cannon blast + metallic tail
        playTone(ctx, dest, 'triangle', 170, 38, now, 0.28, 0.28);
        playNoise(ctx, dest, 'lowpass', 950, 180, 0.8, now, 0.3, 0.26);
        playTone(ctx, dest, 'square', 920, 260, now + 0.03, 0.08, 0.05);
      } else if (kind === 'missile') {
        // Twin whistling rocket launch
        [0, 0.095].forEach(function (dl) {
          playNoise(ctx, dest, 'bandpass', 720, 2200, 2.0, now + dl, 0.26, 0.16);
          playTone(ctx, dest, 'sine', 420, 1180, now + dl, 0.16, 0.06);
          playTone(ctx, dest, 'sine', 1100, 380, now + dl + 0.12, 0.18, 0.045);
        });
      } else if (kind === 'rock') {
        // Seismic slam + crumbling debris
        playTone(ctx, dest, 'triangle', 135, 30, now, 0.42, 0.32);
        playNoise(ctx, dest, 'lowpass', 520, 90, 0.9, now, 0.46, 0.28);
        playNoise(ctx, dest, 'bandpass', 1400, 420, 1.4, now + 0.06, 0.35, 0.14);
      } else if (kind === 'boom' || kind === 'megaBoom') {
        var mega = kind === 'megaBoom';
        var dur = mega ? 0.95 : 0.52;
        playTone(ctx, dest, 'sine', mega ? 110 : 130, mega ? 22 : 28, now, dur * 0.85, mega ? 0.36 : 0.26);
        playNoise(ctx, dest, 'lowpass', mega ? 760 : 620, 75, 0.7, now, dur, mega ? 0.34 : 0.24);
        playNoise(ctx, dest, 'bandpass', mega ? 1900 : 1500, 260, 1.2, now + 0.02, dur * 0.75, mega ? 0.18 : 0.12);
        if (mega) {
          playTone(ctx, dest, 'sawtooth', 78, 24, now + 0.05, 0.75, 0.13);
        }
      } else if (kind === 'roar') {
        // Godzilla atomic screech-roar (FM sawtooth + resonant noise)
        var r = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        r.type = 'sawtooth';
        r.frequency.setValueAtTime(190, now);
        r.frequency.exponentialRampToValueAtTime(420, now + 0.18);
        r.frequency.exponentialRampToValueAtTime(115, now + 0.78);
        r.frequency.exponentialRampToValueAtTime(68, now + 1.05);
        lfo.type = 'square'; lfo.frequency.setValueAtTime(28, now); lfo.frequency.linearRampToValueAtTime(16, now + 0.95);
        lg.gain.setValueAtTime(38, now); lg.gain.exponentialRampToValueAtTime(10, now + 1.0);
        f.type = 'bandpass'; f.Q.value = 2.6;
        f.frequency.setValueAtTime(520, now); f.frequency.exponentialRampToValueAtTime(1180, now + 0.22); f.frequency.exponentialRampToValueAtTime(280, now + 1.05);
        g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.22, now + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, now + 1.08);
        lfo.connect(lg); lg.connect(r.frequency);
        r.connect(f); f.connect(g); g.connect(dest);
        lfo.start(now); r.start(now); lfo.stop(now + 1.1); r.stop(now + 1.1);
        playNoise(ctx, dest, 'bandpass', 950, 260, 1.8, now + 0.04, 0.98, 0.14);
        playTone(ctx, dest, 'triangle', 74, 42, now, 0.95, 0.18);
      } else if (kind === 'kongRoar') {
        // King Kong double chest-thump + deep grunt
        [0, 0.16].forEach(function (dl) {
          playTone(ctx, dest, 'triangle', 98, 36, now + dl, 0.14, 0.3);
          playNoise(ctx, dest, 'lowpass', 240, 80, 1.0, now + dl, 0.13, 0.18);
        });
        playTone(ctx, dest, 'sawtooth', 125, 195, now + 0.26, 0.18, 0.14);
        playTone(ctx, dest, 'sawtooth', 195, 72, now + 0.42, 0.48, 0.16);
        playNoise(ctx, dest, 'bandpass', 480, 210, 2.2, now + 0.26, 0.62, 0.16);
      } else if (kind === 'step') {
        var lvl = Math.min(3, Math.max(1, +arg || 1));
        var baseF = 105 - lvl * 13;
        playTone(ctx, dest, 'triangle', baseF, 26, now, 0.38, 0.26 + lvl * 0.05);
        playNoise(ctx, dest, 'lowpass', 360 + lvl * 40, 65, 0.9, now, 0.34, 0.16 + lvl * 0.04);
      } else if (kind === 'alarm') {
        // Danger siren when 1 step away from losing
        [0, 0.22].forEach(function (dl) {
          playTone(ctx, dest, 'square', 660, 880, now + dl, 0.1, 0.08, 'lin');
          playTone(ctx, dest, 'square', 880, 520, now + dl + 0.1, 0.11, 0.07, 'lin');
        });
      } else if (kind === 'miss') {
        playNoise(ctx, dest, 'bandpass', 1400, 420, 2.4, now, 0.2, 0.12);
        playTone(ctx, dest, 'sine', 420, 130, now, 0.24, 0.11);
        playTone(ctx, dest, 'sawtooth', 180, 118, now + 0.06, 0.2, 0.065);
      } else if (kind === 'hold') {
        var pct = Math.max(0, Math.min(100, +arg || 0));
        playTone(ctx, dest, 'sine', 440 + pct * 4.2, 460 + pct * 4.6, now, 0.055, 0.045);
      } else if (kind === 'win') {
        [523.3, 659.3, 784, 1046.5].forEach(function (fr, idx) {
          var t = now + idx * 0.1;
          playTone(ctx, dest, 'triangle', fr, fr, t, idx === 3 ? 0.56 : 0.2, 0.14);
          playTone(ctx, dest, 'square', fr * 0.5, fr * 0.5, t, idx === 3 ? 0.52 : 0.16, 0.045);
        });
        playTone(ctx, dest, 'triangle', 1318.5, 1318.5, now + 0.42, 0.46, 0.1);
        playTone(ctx, dest, 'triangle', 1568, 1568, now + 0.5, 0.52, 0.09);
      } else if (kind === 'lose') {
        [311.1, 277.2, 233.1, 146.8].forEach(function (fr, idx) {
          var t = now + idx * 0.16;
          playTone(ctx, dest, 'sawtooth', fr, fr * 0.96, t, idx === 3 ? 0.65 : 0.22, 0.08);
          playTone(ctx, dest, 'triangle', fr * 0.5, fr * 0.48, t, idx === 3 ? 0.7 : 0.22, 0.12);
        });
      }
    } catch (e) {}
  }

  /* ---------- Nhạc nền chiến đấu 16-bit (procedural, tự tắt/mở theo nút loa) ---------- */
  var BGM_BASS = [73.42, 73.42, 77.78, 73.42, 87.31, 82.41, 73.42, 65.41, 73.42, 73.42, 98.0, 92.5, 87.31, 82.41, 77.78, 65.41];
  var BGM_LEAD = [293.7, 0, 0, 311.1, 0, 293.7, 0, 0, 349.2, 0, 329.6, 0, 311.1, 0, 261.6, 0];
  function bgmTick() {
    if (!G || G.over) { bgmStop(); return; }
    if (!audioOn()) {
      if (masterBgm && actx) masterBgm.gain.setTargetAtTime(0, actx.currentTime, 0.04);
      return;
    }
    var ctx = getCtx(); if (!ctx || !masterBgm) return;
    var danger = !G.vs && G.sides && G.sides[0] && G.sides[0].steps >= 2;
    masterBgm.gain.setTargetAtTime(danger ? 0.22 : 0.16, ctx.currentTime, 0.08);
    var now = ctx.currentTime;
    var i = bgmStep % 16;
    var bassFr = BGM_BASS[i] * (danger ? 1.06 : 1);
    playTone(ctx, masterBgm, 'sawtooth', bassFr, bassFr * 0.99, now, 0.16, 0.28);
    playTone(ctx, masterBgm, 'triangle', bassFr * 0.5, bassFr * 0.5, now, 0.17, 0.26);
    if (i % 4 === 0 || (danger && i % 4 === 2)) {
      playTone(ctx, masterBgm, 'sine', 120, 42, now, 0.12, 0.34);
    }
    if (i % 4 === 2) {
      playNoise(ctx, masterBgm, 'highpass', 1800, 1200, 0.9, now, 0.08, 0.18);
    } else if (danger || i % 2 === 1) {
      playNoise(ctx, masterBgm, 'highpass', 5200, 4800, 1.0, now, 0.035, danger ? 0.1 : 0.06);
    }
    var lead = BGM_LEAD[i];
    if (lead) {
      playTone(ctx, masterBgm, 'square', lead * (danger ? 1.06 : 1), lead * (danger ? 1.06 : 1), now, 0.11, danger ? 0.11 : 0.07);
    }
    bgmStep++;
  }
  function bgmStart() {
    bgmStop();
    bgmStep = 0;
    if (!G || G.over) return;
    bgmTimer = setInterval(bgmTick, 218);
  }
  function bgmStop() {
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = 0; }
  }

  /* ---------- Lựa chọn trong Sảnh chờ ---------- */
  function lobbyHTML(mode) {
    var isVs = mode === 'vs';
    var bot = PREF.bot;
    var useBot = bot > 0;
    var split = isVs || useBot;
    var heroDesc = useBot
      ? ('Đấu với ' + BOT_SHORT[bot] + ': bắn trúng 10 phát trước để chiến thắng!')
      : (isVs ? 'Đối kháng 2 đội: bắn trúng 10 phát trước để chiến thắng!' : 'Chơi đơn: bắn trúng 15 phát để hạ gục quái vật · Sai 3 lần sẽ bị tấn công!');
    var h = '<section class="panel"><h3>🦖 Đại chiến Godzilla · Chọn nhân vật & điều khiển</h3>'
      + '<div class="gz-hero-card"><img src="hinh/godzilla/bg.jpg" alt="Bối cảnh thành phố Đại chiến Godzilla" referrerpolicy="no-referrer">'
      + '<div class="gz-hero-cap"><div><b>ĐẠI CHIẾN GODZILLA</b><br><span>' + heroDesc + '</span></div></div></div>'
      + '<h3>Đối thủ BOT (AI)</h3><div class="chips">'
      + BOT_LABELS.map(function (lbl, i) {
          return '<button type="button" class="chip' + (bot === i ? ' on' : '') + '" data-act="gzbot" data-v="' + i + '">' + lbl + '</button>';
        }).join('') + '</div>'
      + (useBot ? '<p class="muted small">Đang bật <b>' + BOT_SHORT[bot] + '</b>: chỉ cần chọn <b>1 thí sinh</b> để thi đấu đối kháng trực tiếp với BOT (10 phát thắng).</p>' : '')
      + (useBot && isVs && (!api().st || !api().st.sel || api().st.sel.length < 2)
        ? '<p style="margin:6px 0 0"><button type="button" class="btn primary sm" data-act="gzreplay">▶ Đấu ngay với ' + BOT_SHORT[bot] + '</button></p>'
        : '')
      + '<h3>' + (split ? (useBot ? 'Nhân vật của bạn (bên trái / phía dưới)' : 'Nhân vật Đội 1 (bên trái / phía dưới)') : 'Chọn nhân vật của bạn') + '</h3>'
      + '<div class="gz-picks">' + CHARS.map(function (c) {
        return '<button type="button" class="gz-pick' + (PREF.c0 === c.id ? ' on' : '') + '" data-act="gzc0" data-v="' + c.id + '">'
          + '<img src="' + c.img + '" alt="' + esc(c.name) + '"><b>' + esc(c.name) + '</b><small>' + esc(c.desc) + '</small></button>';
      }).join('') + '</div>';

    if (split) {
      h += '<h3>' + (useBot ? 'Nhân vật của BOT (bên phải / phía trên)' : 'Nhân vật Đội 2 (bên phải / phía trên)') + '</h3>'
        + '<div class="gz-picks">' + CHARS.map(function (c) {
          return '<button type="button" class="gz-pick' + (PREF.c1 === c.id ? ' on' : '') + '" data-act="gzc1" data-v="' + c.id + '">'
            + '<img src="' + c.img + '" alt="' + esc(c.name) + '"><b>' + esc(c.name) + '</b><small>' + esc(c.desc) + '</small></button>';
        }).join('') + '</div>';
    } else {
      h += '<h3>Đối thủ (Quái vật)</h3><div class="chips">'
        + [['random', '🎲 Ngẫu nhiên'], ['godzilla', '🦖 Godzilla (Laser)'], ['kong', '🦍 King Kong (Đập đất)']].map(function (b) {
          return '<button type="button" class="chip' + (PREF.boss === b[0] ? ' on' : '') + '" data-act="gzboss" data-v="' + b[0] + '">' + b[1] + '</button>';
        }).join('') + '</div>';
    }

    h += '<h3>Cách trả lời</h3><div class="modes two">'
      + '<button type="button" class="mode' + (PREF.cam ? '' : ' on') + '" data-act="gzcam" data-v="0"><b>👆 Chạm / Chuột / Phím</b><small>' + (useBot ? 'Chạm đáp án hoặc nhấn phím Q, W, E, R / 1, 2, 3, 4. BOT tự trả lời theo độ khó.' : (isVs ? 'Chạm trực tiếp đáp án. Phím nhanh: Đội 1 (Q, W, E, R) · Đội 2 (U, I, O, P).' : 'Chạm đáp án hoặc nhấn phím 1, 2, 3, 4 (hoặc A, B, C, D).')) + '</small></button>'
      + '<button type="button" class="mode' + (PREF.cam ? ' on' : '') + '" data-act="gzcam" data-v="1"><b>📷 Động tác qua camera</b><small>Giữ động tác 1 giây giống Vượt cầu: A quay trái · B quay phải · C vỗ tay trên cao · D mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên). Đúng/Sai: trái = Đúng, phải = Sai.</small></button></div>';

    if (PREF.cam) {
      var face = (api().skFace ? api().skFace() : 'user');
      h += '<h3>Camera</h3><div class="chips">'
        + '<button type="button" class="chip' + (face === 'user' ? ' on' : '') + '" data-act="skface" data-v="user">🤳 Camera trước</button>'
        + '<button type="button" class="chip' + (face === 'environment' ? ' on' : '') + '" data-act="skface" data-v="environment">📷 Camera sau</button></div>'
        + '<p class="muted small">Đứng cách camera khoảng 2 m, thấy rõ từ đầu đến hông. ' + (useBot ? 'Chỉ cần 1 người đứng trước camera để đấu với BOT.' : (isVs ? 'Đội 1 đứng nửa trái, Đội 2 đứng nửa phải khung hình.' : '')) + ' Vẫn có thể chạm màn hình hoặc bấm phím song song.</p>';
    }
    return h + '</section>';
  }

  /* ---------- Chuẩn bị câu hỏi ---------- */
  function buildDeck() {
    var A = api();
    var pool = (A.pool ? A.pool() : []).filter(function (q) { return q && (q.t === 'mc' || q.t === 'tf'); });
    return pool;
  }
  function makeOpts(q) {
    if (q.t === 'tf') {
      return [
        { t: 'Đúng', ok: q.a === true || q.a === 1 || q.a === 'Đúng' },
        { t: 'Sai', ok: q.a === false || q.a === 0 || q.a === 'Sai' }
      ];
    }
    var raw = (q.o || []).slice(0, 4).map(function (txt, idx) {
      return { t: txt, ok: idx === q.a };
    });
    return shuf(raw);
  }
  function drawQuestion(deckObj) {
    if (!deckObj.queue.length) {
      deckObj.queue = shuf(deckObj.all.slice());
    }
    var q = deckObj.queue.shift();
    return { q: q, o: makeOpts(q), ans: null };
  }

  /* ---------- Render Fighter img (có hướng nhìn đúng theo vai trò) ---------- */
  function fighterFlip(char, wantDir) {
    // wantDir: 'right', 'left'
    if (wantDir === 'right') return char.face === 'left';
    if (wantDir === 'left') return char.face === 'right';
    return false;
  }

  /* ---------- Khởi tạo trận ---------- */
  function start() {
    var A = api(), st = A.st || {};
    var r = A.roster ? A.roster() : [];
    var isVs = st.mode === 'vs';
    var bot = PREF.bot;
    var split = isVs || bot > 0;
    if (bot > 0 && (!st.sel || st.sel.length < 1)) {
      if (window.DTKALERT) window.DTKALERT('Đấu với BOT: hãy chọn ít nhất 1 thí sinh.');
      return;
    }
    if (!bot && isVs && (!st.sel || st.sel.length !== 2)) {
      if (window.DTKALERT) window.DTKALERT('Đối kháng: hãy chọn đúng 2 thí sinh.');
      return;
    }
    if (!split && (!st.sel || st.sel.length < 1)) {
      if (window.DTKALERT) window.DTKALERT('Hãy chọn thí sinh trước khi bắt đầu.');
      return;
    }
    var deck = buildDeck();
    if (deck.length < 4) {
      if (window.DTKALERT) window.DTKALERT('Phạm vi này chưa đủ câu hỏi trắc nghiệm. Hãy chọn phạm vi rộng hơn.');
      return;
    }
    stop();

    var hasCamLib = !!(PREF.cam && window.DTKSACK && DTKSACK.gcam && DTKSACK.gcam.body);
    var p0 = r[st.sel[0]] || { n: 'Đội 1', e: 'h1' };
    var p1 = bot > 0 ? { n: BOT_SHORT[bot], e: '🤖', isBot: true } : (isVs ? (r[st.sel[1]] || { n: 'Đội 2', e: 'h2' }) : null);
    var c0 = charOf(PREF.c0);
    var c1 = split ? charOf(PREF.c1) : charOf(PREF.boss === 'random' ? BOSS_IDS[Math.floor(Math.random() * 2)] : PREF.boss);

    var dAll = shuf(deck.slice());
    var half = Math.max(1, dAll.length >> 1);
    G = {
      vs: split,
      bot: bot,
      cam: hasCamLib,
      over: false,
      PL: split ? [p0, p1] : [p0],
      C: [c0, c1],
      sides: split ? [
        { k: 0, hits: 0, lock: false, bot: false, botTimer: 0, deck: { all: dAll.slice(0, half), queue: dAll.slice(0, half) }, cur: null, hold: { g: null, t0: 0 } },
        { k: 1, hits: 0, lock: false, bot: bot > 0, botTimer: 0, deck: { all: dAll.slice(half), queue: dAll.slice(half) }, cur: null, hold: { g: null, t0: 0 } }
      ] : [
        { k: 0, hits: 0, steps: 0, lock: false, bot: false, botTimer: 0, deck: { all: dAll, queue: dAll.slice() }, cur: null, hold: { g: null, t0: 0 } }
      ],
      timers: [],
      pipRaf: 0,
      bds: null
    };

    A.setScreen('play');
    document.body.setAttribute('data-game', 'godzilla');
    document.documentElement.style.setProperty('--vh', window.innerHeight + 'px');

    var app = document.getElementById('app');
    if (split) renderVS(app); else renderSolo(app);

    G.sides.forEach(function (sd) { nextQ(sd); });
    document.addEventListener('keydown', onKey);
    unlockAudio();
    updateSndBtn();
    sfx('start');
    later(function () {
      var roarChar = split ? (c1.id === 'kong' || c0.id === 'kong' ? 'kong' : 'godzilla') : c1.id;
      if (roarChar === 'kong') sfx('kongRoar');
      else sfx('roar');
    }, 260);
    bgmStart();
    if (G.cam) startCamera();
  }

  function later(fn, ms) {
    if (!G) return;
    var id = setTimeout(function () { if (G && !G.over) fn(); }, ms);
    G.timers.push(id);
    return id;
  }

  /* ---------- RENDER SOLO ---------- */
  function renderSolo(app) {
    var c0 = G.C[0], boss = G.C[1], p0 = G.PL[0];
    var f0 = fighterFlip(c0, 'right');
    var fb = fighterFlip(boss, 'left');
    app.innerHTML = '<div class="gz-root" id="gzRoot">'
      + '<div class="gz-hud">'
      + '<button type="button" class="btn ghost sm" data-act="quit" aria-label="Thoát">✕</button>'
      + '<button type="button" class="btn ghost sm" data-act="gzsnd" id="gzSndBtn" aria-label="Bật/tắt âm thanh">🔊</button>'
      + botSelHTML()
      + '<span class="gname">🦖 Đại chiến Godzilla</span>'
      + '<span class="gz-stat p1" id="gzHitStat">Trúng: 0/' + SOLO_TARGET + '</span>'
      + '<span class="gz-stat warn" id="gzStepStat">Nguy hiểm: 0/' + SOLO_MAX_STEPS + '</span>'
      + '<span class="gz-spacer"></span>'
      + '<span class="gz-stat">' + esc(p0.n) + ' · ' + esc(c0.name) + ' vs ' + esc(boss.name) + '</span>'
      + '</div>'
      + '<div class="gz-solo' + (G.cam ? '' : ' no-cam') + '" id="gzWrap">'
      + '<div class="gz-solo-main">'
      + '<div class="gz-arena" id="gzArena">'
      + '<div class="gz-bars">'
      + '<div class="gz-hpbox"><span class="gz-hplbl" id="gzP0Lbl">🔵 ' + esc(c0.name) + ' · ' + esc(p0.n) + '</span>'
      + '<div class="gz-steps" id="gzSteps">' + [1, 2, 3].map(function (i) { return '<span class="gz-step" data-i="' + i + '"></span>'; }).join('') + '</div></div>'
      + '<div class="gz-hpbox right"><span class="gz-hplbl" id="gzBossLbl">🔥 ' + esc(boss.name) + ' · HP ' + SOLO_TARGET + '/' + SOLO_TARGET + '</span>'
      + '<div class="gz-hptrack"><div class="gz-hpfill boss" id="gzBossHp" style="width:100%"></div></div></div>'
      + '</div>'
      + '<div class="gz-fighter left idle-bob' + (c0.id === 'heli' ? ' heli' : '') + (f0 ? ' flip' : '') + '" id="gzF0"><img src="' + c0.img + '" alt="' + esc(c0.name) + '"></div>'
      + '<div class="gz-fighter right idle-bob' + (fb ? ' flip' : '') + '" id="gzF1"><img src="' + boss.img + '" alt="' + esc(boss.name) + '"></div>'
      + '<div class="gz-fx" id="gzFx"></div>'
      + '</div>'
      + '<div class="gz-qbox" id="gzQ0"></div>'
      + '</div>'
      + '<div class="gz-solo-foot">'
      + (G.cam ? '<div class="gz-cam-slot solo" id="gzCam0"><div class="gc-box"><div class="gz-vp"><video playsinline muted autoplay></video><canvas></canvas></div><span class="gc-ges" id="gzGes0"></span><span class="gz-cam-lbl">📷 ' + esc(p0.n) + '</span><button type="button" class="gc-flip" data-act="gzflip" aria-label="Đổi camera">🔄</button><div class="gc-msg"></div></div></div>' : '')
      + '<div class="gz-exp" id="gzExp0"><div class="gz-exp-hd">Giải thích</div><div class="gz-exp-bd">Trả lời đúng để ' + esc(c0.name) + ' bắn trúng ' + esc(boss.name) + '. Nếu trả lời sai, địch sẽ tiến gần 1 bước!</div></div>'
      + '</div>'
      + '</div>'
      + (G.cam ? '<div class="gc-box sq-cam gz-cam-src" id="gzCamSrc" aria-hidden="true"><video class="gc-bg" playsinline muted autoplay></video><video class="gc-sharp" playsinline muted autoplay aria-hidden="true"></video><canvas></canvas><span class="gc-ges"></span><div class="gc-msg"></div></div>' : '')
      + '</div>';
  }

  /* ---------- RENDER VS (đúng wireframe: 2 cột + Sân đấu dọc ở giữa) ---------- */
  function renderVS(app) {
    var c0 = G.C[0], c1 = G.C[1], p0 = G.PL[0], p1 = G.PL[1];
    var f0 = fighterFlip(c0, 'right');
    var f1 = fighterFlip(c1, 'left');
    app.innerHTML = '<div class="gz-root" id="gzRoot">'
      + '<div class="gz-hud">'
      + '<button type="button" class="btn ghost sm" data-act="quit" aria-label="Thoát">✕</button>'
      + '<button type="button" class="btn ghost sm" data-act="gzsnd" id="gzSndBtn" aria-label="Bật/tắt âm thanh">🔊</button>'
      + botSelHTML()
      + '<span class="gname">🦖 Đại chiến Godzilla · ' + (G.bot ? 'Đấu BOT' : 'Đối kháng') + '</span>'
      + '<span class="gz-stat p1" id="gzS0">🔵 ' + esc(p0.n) + ': 0/' + VS_TARGET + '</span>'
      + '<span class="gz-stat p2" id="gzS1">' + (G.bot ? '🤖 ' : '🔴 ') + esc(p1.n) + ': 0/' + VS_TARGET + '</span>'
      + '<span class="gz-spacer"></span>'
      + '<span class="gz-stat">' + (G.cam ? (G.bot ? 'Camera 1 người' : 'Camera động tác') : (G.bot ? 'Phím: QWER / 1234' : 'Phím: QWER · UIOP')) + '</span>'
      + '</div>'
      + '<div class="gz-vs' + (G.cam ? '' : ' no-cam') + '" id="gzWrap">'
      // Cột trái: Đội 1
      + '<div class="gz-vs-col p1">'
      + '<div class="gz-vs-main"><div class="gz-qbox" id="gzQ0"></div></div>'
      + '<div class="gz-vs-foot">'
      + (G.cam ? '<div class="gz-cam-slot p1" id="gzCam0"><div class="gc-box"><div class="gz-vp"><video playsinline muted autoplay></video><canvas></canvas></div><span class="gc-ges" id="gzGes0"></span><span class="gz-cam-lbl">🔵 ' + esc(p0.n) + '</span>' + (G.bot ? '<button type="button" class="gc-flip" data-act="gzflip" aria-label="Đổi camera">🔄</button>' : '') + '<div class="gc-msg"></div></div></div>' : '')
      + '<div class="gz-exp" id="gzExp0"><div class="gz-exp-hd">Giải thích · ' + (G.bot ? esc(p0.n) : 'Đội 1') + '</div><div class="gz-exp-bd">Trả lời đúng để bắn trúng đối thủ (' + VS_TARGET + ' phát thắng). Sai sẽ bắn trượt!</div></div>'
      + '</div></div>'
      // Cột giữa: Sân đấu dọc (Đội 2/BOT trên, Đội 1 dưới)
      + '<div class="gz-arena vs-lane" id="gzArena">'
      + '<div class="gz-lane-div" aria-hidden="true"></div>'
      + '<div class="gz-vs-slot top">'
      + '<span class="gz-vs-tag" id="gzTag1">' + (G.bot ? '🤖 ' : '🔴 ') + esc(c1.name) + ' · ' + esc(p1.n) + '</span>'
      + '<div class="gz-vs-hp"><div class="gz-hpfill boss" id="gzHp1" style="width:100%"></div></div>'
      + '<div class="gz-fighter vs-unit idle-bob' + (f1 ? ' flip' : '') + '" id="gzF1"><img src="' + c1.img + '" alt="' + esc(c1.name) + '"></div>'
      + '</div>'
      + '<div class="gz-vs-slot bot">'
      + '<div class="gz-fighter vs-unit idle-bob' + (f0 ? ' flip' : '') + '" id="gzF0"><img src="' + c0.img + '" alt="' + esc(c0.name) + '"></div>'
      + '<div class="gz-vs-hp"><div class="gz-hpfill player" id="gzHp0" style="width:100%"></div></div>'
      + '<span class="gz-vs-tag" id="gzTag0">🔵 ' + esc(c0.name) + ' · ' + esc(p0.n) + '</span>'
      + '</div>'
      + '<div class="gz-fx" id="gzFx"></div>'
      + '</div>'
      // Cột phải: Đội 2 hoặc BOT
      + '<div class="gz-vs-col p2">'
      + '<div class="gz-vs-main"><div class="gz-qbox" id="gzQ1"></div></div>'
      + '<div class="gz-vs-foot">'
      + '<div class="gz-exp" id="gzExp1"><div class="gz-exp-hd">' + (G.bot ? '🤖 ' + esc(p1.n) : 'Giải thích · Đội 2') + '</div><div class="gz-exp-bd">' + (G.bot ? 'BOT tự suy nghĩ và trả lời theo độ khó ' + esc(p1.n) + '. Bắn trúng ' + VS_TARGET + ' phát trước để thắng!' : 'Trả lời đúng để bắn trúng đối thủ (' + VS_TARGET + ' phát thắng). Sai sẽ bắn trượt!') + '</div></div>'
      + (G.cam && !G.bot ? '<div class="gz-cam-slot p2" id="gzCam1"><div class="gc-box"><div class="gz-vp"><video playsinline muted autoplay></video><canvas></canvas></div><span class="gc-ges" id="gzGes1"></span><span class="gz-cam-lbl">🔴 ' + esc(p1.n) + '</span><div class="gc-msg"></div></div></div>' : '')
      + '</div></div>'
      + '</div>'
      + (G.cam ? '<div class="gc-box sq-cam gz-cam-src" id="gzCamSrc" aria-hidden="true"><video class="gc-bg" playsinline muted autoplay></video><video class="gc-sharp" playsinline muted autoplay aria-hidden="true"></video><canvas></canvas><span class="gc-ges"></span><div class="gc-msg"></div></div>' : '')
      + '</div>';
  }

  function clearBotTimer(sd) {
    if (sd && sd.botTimer) {
      clearTimeout(sd.botTimer);
      sd.botTimer = 0;
    }
  }

  function scheduleBot(sd) {
    if (!G || G.over || !sd || !sd.bot || !sd.cur) return;
    clearBotTimer(sd);
    var cfg = BOTS[G.bot] || BOTS[2];
    var me = G, curRef = sd.cur;
    var delay = Math.round((cfg[1] + Math.random() * (cfg[2] - cfg[1])) * 1000);
    sd.botTimer = setTimeout(function () {
      sd.botTimer = 0;
      if (G !== me || me.over || sd.lock || sd.cur !== curRef) return;
      var opts = curRef.o || [];
      if (!opts.length) return;
      var okIdx = -1, wrongIdxs = [];
      for (var i = 0; i < opts.length; i++) {
        if (opts[i].ok) okIdx = i;
        else wrongIdxs.push(i);
      }
      var wantOk = Math.random() < cfg[0];
      var pickIdx = (wantOk || !wrongIdxs.length)
        ? (okIdx >= 0 ? okIdx : 0)
        : wrongIdxs[Math.floor(Math.random() * wrongIdxs.length)];
      answer(sd.k, pickIdx, true);
    }, delay);
    G.timers.push(sd.botTimer);
  }

  /* ---------- Hiển thị câu hỏi ---------- */
  function nextQ(sd) {
    if (!G || G.over) return;
    clearBotTimer(sd);
    sd.cur = drawQuestion(sd.deck);
    sd.lock = false;
    sd.hold = { g: null, t0: 0 };
    var box = document.getElementById('gzQ' + sd.k);
    if (!box) return;
    var q = sd.cur.q, opts = sd.cur.o;
    var keys = G.vs ? (sd.k === 0 ? VS_KEYS_P1 : VS_KEYS_P2) : LETTERS;
    var stars = '';
    for (var s = 1; s <= 4; s++) stars += s <= (q.l || 1) ? '★' : '☆';
    var imgHTML = q.img ? '<img class="gz-qfig" src="' + esc(q.img) + '" alt="Hình minh hoạ" referrerpolicy="no-referrer">' : '';
    var showCamHint = G.cam && !sd.bot;
    box.innerHTML = '<div class="gz-qmeta"><span>' + esc(q.c || 'Câu hỏi') + '</span><span class="sep">·</span><span>' + stars + '</span>'
      + (sd.bot ? '<span class="sep">·</span><span>🤖 ' + esc(BOT_SHORT[G.bot]) + ' đang suy nghĩ…</span>' : (showCamHint ? '<span class="sep">·</span><span>Giữ động tác 1 giây</span>' : '')) + '</div>'
      + '<p class="gz-qtext">' + esc(q.q) + '</p>'
      + imgHTML
      + '<div class="gz-opts">' + opts.map(function (o, i) {
        return '<button type="button" class="gz-opt"' + (sd.bot ? ' disabled aria-disabled="true"' : ' data-act="gzans" data-s="' + sd.k + '" data-v="' + i + '"') + ' id="gzOpt' + sd.k + '_' + i + '">'
          + '<span class="key">' + keys[i] + '</span>'
          + '<span class="lbl">' + esc(o.t) + '</span>'
          + (showCamHint ? '<span class="gbadge">' + GEST_NAME[GEST_ORDER[i]].split(' ')[0] + '</span>' : '')
          + '</button>';
      }).join('') + '</div>';
    if (!G.vs && sd.k === 0 && api().sayAuto) {
      var qv = q.t === 'mc' ? Object.assign({}, q, { o: opts.map(function (x) { return x.t; }) }) : q;
      api().sayAuto(qv);
    }
    if (sd.bot) scheduleBot(sd);
  }

  /* ---------- Xử lý trả lời ---------- */
  function answer(k, idx, fromBot) {
    if (!G || G.over) return;
    var sd = G.sides[k];
    if (!sd || (sd.bot && !fromBot) || sd.lock || !sd.cur || idx < 0 || idx >= sd.cur.o.length) return;
    if (!fromBot) unlockAudio();
    clearBotTimer(sd);
    sd.lock = true;
    sd.hold = { g: null, t0: 0 };
    var chosen = sd.cur.o[idx];
    var isOk = !!chosen.ok;
    var q = sd.cur.q;

    // Tô màu nút đáp án
    sd.cur.o.forEach(function (o, i) {
      var btn = document.getElementById('gzOpt' + k + '_' + i);
      if (!btn) return;
      btn.disabled = true;
      btn.classList.remove('hold');
      btn.style.removeProperty('--hp');
      if (o.ok) btn.classList.add('ok');
      else if (i === idx && !isOk) btn.classList.add('bad');
      else btn.classList.add('dim');
    });

    // Hiển thị giải thích nếu có
    var exp = document.getElementById('gzExp' + k);
    if (exp) {
      var hd = exp.querySelector('.gz-exp-hd'), bd = exp.querySelector('.gz-exp-bd');
      var rightTxt = '';
      for (var ri = 0; ri < sd.cur.o.length; ri++) if (sd.cur.o[ri].ok) rightTxt = sd.cur.o[ri].t;
      if (hd) {
        hd.className = 'gz-exp-hd ' + (isOk ? 'ok' : 'bad');
        hd.textContent = sd.bot
          ? (isOk ? '🤖 BOT trả lời đúng · Bắn trúng!' : '🤖 BOT trả lời sai · Bắn trượt!')
          : (isOk ? 'Chính xác · Bắn trúng!' : (G.vs ? 'Chưa đúng · Bắn trượt!' : 'Chưa đúng · Địch tiến 1 bước!'));
      }
      if (bd) bd.textContent = (isOk ? '' : 'Đáp án đúng: ' + rightTxt + '. ') + (q.e || (isOk ? 'Tiếp tục phát huy!' : 'Cố gắng ở câu tiếp theo!'));
    }

    if (G.vs) handleVSResult(sd, isOk);
    else handleSoloResult(sd, isOk);
  }

  function handleSoloResult(sd, ok) {
    var boss = G.C[1], hero = G.C[0];
    if (ok) {
      sd.hits++;
      fireAttack('solo', 0, true, hero);
      updateSoloHUD();
      if (sd.hits >= SOLO_TARGET) {
        later(function () { finish(true, 0); }, 950);
        return;
      }
      later(function () { nextQ(sd); }, 1050);
    } else {
      sd.steps++;
      sfx('wrong');
      sfx('step', sd.steps);
      if (sd.steps === 2) {
        later(function () { sfx('alarm'); }, 240);
      } else if (sd.steps === 1) {
        later(function () { sfx(boss.id === 'kong' ? 'kongRoar' : 'roar'); }, 140);
      }
      var bossEl = document.getElementById('gzF1');
      if (bossEl) {
        bossEl.classList.remove('step-1', 'step-2', 'step-3');
        bossEl.classList.add('step-' + Math.min(3, sd.steps));
      }
      popupAt('gzF1', 'TIẾN ' + sd.steps + '/' + SOLO_MAX_STEPS + '!', 'bad');
      updateSoloHUD();
      if (sd.steps >= SOLO_MAX_STEPS) {
        later(function () {
          bossFatalAttack(boss);
          later(function () { finish(false, 1); }, 950);
        }, 420);
        return;
      }
      later(function () { nextQ(sd); }, 1350);
    }
  }

  function handleVSResult(sd, ok) {
    var k = sd.k, hero = G.C[k];
    if (ok) {
      sd.hits++;
      fireAttack('vs', k, true, hero);
      updateVSHUD();
      if (sd.hits >= VS_TARGET) {
        later(function () { finish(true, k); }, 950);
        return;
      }
      later(function () { nextQ(sd); }, 950);
    } else {
      fireAttack('vs', k, false, hero);
      later(function () { nextQ(sd); }, 1150);
    }
  }

  function updateSoloHUD() {
    var sd = G.sides[0];
    var hStat = document.getElementById('gzHitStat');
    if (hStat) hStat.textContent = 'Trúng: ' + sd.hits + '/' + SOLO_TARGET;
    var sStat = document.getElementById('gzStepStat');
    if (sStat) {
      sStat.textContent = 'Nguy hiểm: ' + sd.steps + '/' + SOLO_MAX_STEPS;
      sStat.className = 'gz-stat ' + (sd.steps >= 2 ? 'danger' : 'warn');
    }
    var rem = Math.max(0, SOLO_TARGET - sd.hits);
    var hpBar = document.getElementById('gzBossHp');
    if (hpBar) hpBar.style.width = (rem / SOLO_TARGET * 100) + '%';
    var bossLbl = document.getElementById('gzBossLbl');
    if (bossLbl) bossLbl.textContent = '🔥 ' + G.C[1].name + ' · HP ' + rem + '/' + SOLO_TARGET;
    var stepEls = document.querySelectorAll('#gzSteps .gz-step');
    stepEls.forEach(function (el, idx) { el.classList.toggle('on', idx < sd.steps); });
  }

  function updateVSHUD() {
    var h0 = G.sides[0].hits, h1 = G.sides[1].hits;
    var s0 = document.getElementById('gzS0'), s1 = document.getElementById('gzS1');
    if (s0) s0.textContent = '🔵 ' + G.PL[0].n + ': ' + h0 + '/' + VS_TARGET;
    if (s1) s1.textContent = (G.bot ? '🤖 ' : '🔴 ') + G.PL[1].n + ': ' + h1 + '/' + VS_TARGET;
    var b0 = document.getElementById('gzHp0'), b1 = document.getElementById('gzHp1');
    if (b0) b0.style.width = (Math.max(0, VS_TARGET - h1) / VS_TARGET * 100) + '%';
    if (b1) b1.style.width = (Math.max(0, VS_TARGET - h0) / VS_TARGET * 100) + '%';
  }

  /* ---------- HIỆU ỨNG CHIẾN ĐẤU (giống video!) ---------- */
  function centerOf(el, rel) {
    var r = el.getBoundingClientRect(), rr = rel.getBoundingClientRect();
    return { x: r.left - rr.left + r.width / 2, y: r.top - rr.top + r.height / 2, w: r.width, h: r.height };
  }
  function shake(big) {
    var root = document.getElementById('gzRoot'); if (!root) return;
    root.classList.remove('shake', 'big-shake');
    void root.offsetWidth;
    root.classList.add(big ? 'big-shake' : 'shake');
    setTimeout(function () { if (root) root.classList.remove('shake', 'big-shake'); }, big ? 700 : 400);
  }
  function boom(x, y, cls) {
    var fx = document.getElementById('gzFx'); if (!fx) return;
    var b = document.createElement('div'); b.className = 'gz-boom' + (cls ? ' ' + cls : '');
    b.style.left = x + 'px'; b.style.top = y + 'px'; fx.appendChild(b);
    var rg = document.createElement('div'); rg.className = 'gz-ring' + (cls && cls.indexOf('cyan') >= 0 ? ' cyan' : '');
    rg.style.left = x + 'px'; rg.style.top = y + 'px'; fx.appendChild(rg);
    setTimeout(function () { b.remove(); rg.remove(); }, 950);
  }
  function popupAt(elId, text, cls) {
    var fx = document.getElementById('gzFx'), el = document.getElementById(elId);
    if (!fx || !el) return;
    var p = centerOf(el, fx);
    var d = document.createElement('div'); d.className = 'gz-pop ' + cls;
    d.textContent = text; d.style.left = p.x + 'px'; d.style.top = (p.y - p.h * 0.25) + 'px';
    fx.appendChild(d);
    setTimeout(function () { d.remove(); }, 850);
  }

  function fireAttack(mode, attackerIdx, isHit, ch) {
    var fx = document.getElementById('gzFx');
    var aEl = document.getElementById('gzF' + attackerIdx);
    var tEl = document.getElementById('gzF' + (1 - attackerIdx));
    if (!fx || !aEl || !tEl) return;
    var ap = centerOf(aEl, fx), tp = centerOf(tEl, fx);
    var tx = tp.x, ty = tp.y;
    if (!isHit) {
      // Bắn trật ra ngoài rìa
      tx += (Math.random() < 0.5 ? -1 : 1) * Math.max(46, fx.clientWidth * 0.28);
      ty += (Math.random() - 0.5) * 36;
    }

    if (isHit) {
      sfx('correct');
      sfx(ch.attack);
    } else {
      sfx('miss');
    }

    // Phản lực giật lùi
    var recCls = mode === 'vs' ? (attackerIdx === 0 ? 'recoil-d' : 'recoil-u') : 'recoil-l';
    aEl.classList.remove('recoil-l', 'recoil-r', 'recoil-u', 'recoil-d');
    void aEl.offsetWidth;
    aEl.classList.add(recCls);

    if (ch.attack === 'laser') {
      // Tia laser Atomic xanh (Godzilla)
      var dx = tx - ap.x, dy = ty - ap.y;
      var len = Math.hypot(dx, dy);
      var ang = Math.atan2(dy, dx) * 180 / Math.PI;
      var beam = document.createElement('div');
      beam.className = 'gz-beam';
      beam.style.left = ap.x + 'px';
      beam.style.top = (ap.y - 10) + 'px';
      beam.style.width = len + 'px';
      beam.style.transform = 'rotate(' + ang + 'deg)';
      fx.appendChild(beam);
      setTimeout(function () { beam.remove(); }, 600);
      setTimeout(function () {
        boom(tx, ty, 'cyan');
        if (isHit) hitReaction(tEl, 'TRÚNG -1!', 'cyan');
        else popupAt('gzF' + attackerIdx, 'BẮN TRƯỢT!', 'miss');
      }, 150);
    } else {
      // Đạn pháo / Tên lửa / Đá chấn động
      var count = ch.attack === 'missile' ? 2 : 1;
      for (var i = 0; i < count; i++) {
        (function (idx) {
          var pr = document.createElement('div');
          pr.className = 'gz-proj ' + ch.attack + (isHit ? '' : ' miss-badge');
          var oy = count === 2 ? (idx === 0 ? -12 : 12) : 0;
          var ox = count === 2 && mode === 'vs' ? (idx === 0 ? -14 : 14) : 0;
          pr.style.left = (ap.x + ox) + 'px';
          pr.style.top = (ap.y + oy) + 'px';
          var ang = Math.atan2(ty - ap.y, tx - ap.x) * 180 / Math.PI;
          pr.style.transform = 'translate(-50%,-50%) rotate(' + ang + 'deg)';
          fx.appendChild(pr);
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              pr.style.transform = 'translate(' + (tx - ap.x - ox) + 'px,' + (ty - ap.y - oy) + 'px) translate(-50%,-50%) rotate(' + ang + 'deg)';
            });
          });
          setTimeout(function () {
            pr.remove();
            if (idx === 0) {
              boom(tx, ty, '');
              if (isHit) hitReaction(tEl, 'TRÚNG -1!', '');
              else popupAt('gzF' + attackerIdx, 'BẮN TRƯỢT!', 'miss');
            } else {
              boom(tx + 12, ty - 10, '');
            }
          }, 340);
        })(i);
      }
    }
  }

  function hitReaction(tEl, msg, cls) {
    sfx('boom');
    shake(false);
    tEl.classList.add('hit');
    setTimeout(function () { tEl.classList.remove('hit'); }, 220);
    var fx = document.getElementById('gzFx');
    if (fx) {
      var p = centerOf(tEl, fx);
      var d = document.createElement('div'); d.className = 'gz-pop ok';
      d.textContent = msg; d.style.left = p.x + 'px'; d.style.top = (p.y - p.h * 0.3) + 'px';
      fx.appendChild(d);
      setTimeout(function () { d.remove(); }, 820);
    }
  }

  function bossFatalAttack(boss) {
    var fx = document.getElementById('gzFx'), bEl = document.getElementById('gzF1'), pEl = document.getElementById('gzF0');
    if (!fx || !bEl || !pEl) return;
    bEl.classList.add('boss-atk');
    var bp = centerOf(bEl, fx), pp = centerOf(pEl, fx);
    shake(true);
    if (boss.id === 'godzilla') {
      sfx('roar');
      later(function () { sfx('laser'); }, 120);
      var dx = pp.x - bp.x, dy = pp.y - bp.y;
      var beam = document.createElement('div');
      beam.className = 'gz-beam boss-beam';
      beam.style.left = bp.x + 'px'; beam.style.top = (bp.y - 15) + 'px';
      beam.style.width = Math.hypot(dx, dy) + 'px';
      beam.style.transform = 'rotate(' + (Math.atan2(dy, dx) * 180 / Math.PI) + 'deg)';
      fx.appendChild(beam);
      setTimeout(function () { boom(pp.x, pp.y, 'mega cyan'); sfx('megaBoom'); pEl.classList.add('dead'); }, 220);
      setTimeout(function () { beam.remove(); }, 900);
    } else {
      // King Kong đạp/đấm xuống đất nổ tung
      sfx('kongRoar');
      later(function () { sfx('rock'); }, 180);
      setTimeout(function () {
        sfx('megaBoom');
        boom(pp.x, pp.y + 10, 'mega');
        boom(pp.x - 45, pp.y + 20, '');
        boom(pp.x + 45, pp.y + 20, '');
        pEl.classList.add('dead');
      }, 280);
    }
  }

  /* ---------- Kết thúc ván ---------- */
  function finish(playerWon, winnerIdx) {
    if (!G || G.over) return;
    G.over = true;
    G.sides.forEach(clearBotTimer);
    bgmStop();
    stopCamOnly();
    var humanWon = G.vs ? (G.bot ? winnerIdx === 0 : true) : !!playerWon;
    sfx('megaBoom');
    setTimeout(function () { sfx(humanWon ? 'win' : 'lose'); }, 180);

    var loserIdx = G.vs ? (1 - winnerIdx) : (playerWon ? 1 : 0);
    var loserEl = document.getElementById('gzF' + loserIdx);
    if (loserEl) loserEl.classList.add('dead');
    var fx = document.getElementById('gzFx');
    if (fx && loserEl) {
      var lp = centerOf(loserEl, fx);
      boom(lp.x, lp.y, 'mega');
    }
    if (humanWon && api().confetti) api().confetti();

    var A = api();
    var title, sub, imgSrc;
    if (G.vs && G.bot) {
      var wpB = G.PL[winnerIdx], wcB = G.C[winnerIdx];
      if (winnerIdx === 0) {
        title = '🏆 ' + wpB.n + ' chiến thắng ' + G.PL[1].n + '!';
        sub = wcB.name + ' của bạn đã hạ gục ' + G.PL[1].n + ' (' + G.C[1].name + ') · ' + G.sides[0].hits + ' – ' + G.sides[1].hits + '!';
      } else {
        title = '🤖 ' + wpB.n + ' chiến thắng!';
        sub = wpB.n + ' (' + wcB.name + ') bắn trúng ' + VS_TARGET + ' phát trước bạn (' + G.sides[1].hits + ' – ' + G.sides[0].hits + '). Thử lại nhé!';
      }
      imgSrc = wcB.img;
      if (A.award && G.PL[0] && !G.PL[0].isBot) A.award(G.PL[0], winnerIdx === 0 ? 120 : 40, G.sides[0].hits, winnerIdx === 0 ? ['godzilla'] : []);
    } else if (G.vs) {
      var wp = G.PL[winnerIdx], wc = G.C[winnerIdx];
      title = '🏆 ' + wp.n + ' chiến thắng!';
      sub = wc.name + ' bắn trúng ' + VS_TARGET + ' phát trước đối thủ.';
      imgSrc = wc.img;
      if (A.award) A.award(G.PL[0], winnerIdx === 0 ? 120 : 40, G.sides[0].hits, winnerIdx === 0 ? ['godzilla'] : []);
    } else if (playerWon) {
      title = '🏆 Chiến thắng!';
      sub = G.C[0].name + ' đã hạ gục ' + G.C[1].name + ' sau ' + SOLO_TARGET + ' phát trúng.';
      imgSrc = G.C[0].img;
      if (A.award) A.award(G.PL[0], 150, G.sides[0].hits, ['godzilla']);
    } else {
      title = '💥 Thất bại!';
      sub = G.C[1].name + ' đã tiến đủ 3 bước và hạ gục ' + G.C[0].name + ' bằng ' + (G.C[1].id === 'godzilla' ? 'tia laser Atomic' : 'cú đạp chấn động') + '.';
      imgSrc = G.C[1].img;
    }

    var root = document.getElementById('gzRoot');
    if (root) {
      var ov = document.createElement('div');
      ov.className = 'gz-end';
      ov.innerHTML = '<div class="gz-end-card">'
        + '<h2>' + esc(title) + '</h2>'
        + '<img class="gz-end-img" src="' + imgSrc + '" alt="">'
        + '<p>' + esc(sub) + '</p>'
        + '<div class="gz-end-btns">'
        + '<button type="button" class="btn primary" data-act="gzreplay">↻ Chơi lại</button>'
        + '<button type="button" class="btn ghost" data-act="quit">Về sảnh chờ</button>'
        + '</div></div>';
      document.body.appendChild(ov);
    }
  }

  /* ---------- Bàn phím ---------- */
  function onKey(e) {
    if (!G || G.over) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    unlockAudio();
    var k = String(e.key || '').toUpperCase();
    if (!G.vs) {
      var idx = ['1', '2', '3', '4'].indexOf(k);
      if (idx < 0) idx = LETTERS.indexOf(k);
      if (idx >= 0) { e.preventDefault(); answer(0, idx); }
    } else {
      var i1 = VS_KEYS_P1.indexOf(k);
      if (i1 < 0) i1 = ['1', '2', '3', '4'].indexOf(k);
      if (i1 >= 0) { e.preventDefault(); answer(0, i1); return; }
      if (!G.bot) {
        var i2 = VS_KEYS_P2.indexOf(k);
        if (i2 < 0) i2 = ['7', '8', '9', '0'].indexOf(k);
        if (i2 >= 0) { e.preventDefault(); answer(1, i2); }
      }
    }
  }

  /* ---------- Camera động tác giống Vượt cầu sinh tồn ---------- */
  function startCamera() {
    var me = G;
    if (!me || !window.DTKSACK || !DTKSACK.gcam || !DTKSACK.gcam.body) return;
    var src = document.getElementById('gzCamSrc');
    if (!src) return;
    if (window.DTKPATCH_GCAM) window.DTKPATCH_GCAM();
    var twoCam = !!(me.vs && !me.bot);
    me.bds = twoCam ? [DTKSACK.gcam.body(), DTKSACK.gcam.body()] : [DTKSACK.gcam.body()];
    var cf = function (lm, ar, now, k) {
      var b = me.bds[twoCam ? k : 0];
      return b && b.classify ? b.classify(lm, ar, now) : null;
    };
    me.pipRaf = requestAnimationFrame(pipLoop);
    DTKSACK.gcam.start(src, function (gOrGs, now) {
      if (G !== me || me.over) return;
      if (twoCam) {
        onGesture(0, gOrGs[0], now);
        onGesture(1, gOrGs[1], now);
      } else {
        onGesture(0, Array.isArray(gOrGs) ? gOrGs[0] : gOrGs, now);
      }
    }, cf, twoCam ? { two: true } : undefined).then(function (ok) {
      if (G !== me || ok) return;
      me.cam = false;
      stopCamOnly();
      var wrap = document.getElementById('gzWrap');
      if (wrap) wrap.classList.add('no-cam');
      ['gzCam0', 'gzCam1', 'gzCamSrc'].forEach(function (id) { var el = document.getElementById(id); if (el) el.remove(); });
    });
  }

  function pipLoop() {
    var me = G; if (!me || me.over || !me.cam) return;
    var src = document.getElementById('gzCamSrc'); if (!src) return;
    var srcVid = src.querySelector('video.gc-bg') || src.querySelector('video');
    if (srcVid && !srcVid.srcObject) {
      var alt = src.querySelectorAll('video');
      for (var vi = 0; vi < alt.length; vi++) if (alt[vi].srcObject) { srcVid = alt[vi]; break; }
    }
    var stream = srcVid && srcVid.srcObject ? srcVid.srcObject : null;
    var ov = src.querySelector('canvas'), mirror = src.classList.contains('mirror');
    var ow = ov ? ov.width : 0, oh = ov ? ov.height : 0;
    var count = (me.vs && !me.bot) ? 2 : 1;
    for (var k = 0; k < count; k++) {
      var slot = document.getElementById('gzCam' + k); if (!slot) continue;
      slot.classList.toggle('mirror', mirror);
      var pv = slot.querySelector('video');
      if (pv && stream && pv.srcObject !== stream) {
        pv.srcObject = stream;
        var pr = pv.play(); if (pr && pr.catch) pr.catch(function () {});
      }
      var cv = slot.querySelector('canvas');
      if (cv && ow > 0 && oh > 0) {
        if (cv.width !== ow || cv.height !== oh) { cv.width = ow; cv.height = oh; }
        var cx = cv.getContext('2d');
        if (cx) { cx.clearRect(0, 0, ow, oh); cx.drawImage(ov, 0, 0, ow, oh); }
      }
    }
    me.pipRaf = requestAnimationFrame(pipLoop);
  }

  function onGesture(k, g, now) {
    var sd = G && G.sides[k]; if (!sd || sd.bot || sd.lock || !sd.cur) return;
    var ge = document.getElementById('gzGes' + k);
    if (ge) ge.textContent = g ? (GEST_NAME[g] || '') : '';
    var idx = g ? GEST_ORDER.indexOf(g) : -1;
    if (idx < 0 || idx >= sd.cur.o.length) {
      clearHold(sd);
      return;
    }
    if (sd.hold.g !== g) {
      clearHold(sd);
      sd.hold = { g: g, t0: now, tickAt: now };
      sfx('hold', 0);
    }
    var pct = Math.min(100, Math.round((now - sd.hold.t0) / HOLD_MS * 100));
    if (now - (sd.hold.tickAt || 0) >= 260 && pct < 100) {
      sd.hold.tickAt = now;
      sfx('hold', pct);
    }
    var btn = document.getElementById('gzOpt' + k + '_' + idx);
    if (btn) { btn.classList.add('hold'); btn.style.setProperty('--hp', pct + '%'); }
    if (now - sd.hold.t0 >= HOLD_MS) {
      clearHold(sd);
      answer(k, idx);
    }
  }
  function clearHold(sd) {
    sd.hold = { g: null, t0: 0 };
    if (!sd.cur) return;
    sd.cur.o.forEach(function (_, i) {
      var btn = document.getElementById('gzOpt' + sd.k + '_' + i);
      if (btn) { btn.classList.remove('hold'); btn.style.removeProperty('--hp'); }
    });
  }

  function stopCamOnly() {
    if (G && G.pipRaf) { cancelAnimationFrame(G.pipRaf); G.pipRaf = 0; }
    ['gzCam0', 'gzCam1'].forEach(function (id) {
      var el = document.getElementById(id); if (!el) return;
      var v = el.querySelector('video'); if (v) v.srcObject = null;
    });
    if (window.DTKSACK && DTKSACK.gcam && DTKSACK.gcam.stop) {
      try { DTKSACK.gcam.stop(); } catch (e) {}
    }
  }

  function stop() {
    bgmStop();
    document.removeEventListener('keydown', onKey);
    document.querySelectorAll('.gz-end').forEach(function (el) { el.remove(); });
    if (G) {
      G.over = true;
      if (G.sides) G.sides.forEach(clearBotTimer);
      G.timers.forEach(clearTimeout);
      stopCamOnly();
    }
    G = null;
  }

  /* ---------- Xử lý sự kiện click ---------- */
  function click(a, v, b) {
    var A = api();
    if (a === 'gzc0') { unlockAudio(); sfx('select'); PREF.c0 = v; save('dtk_gz_c0', v); if (A.menu) A.menu(); return true; }
    if (a === 'gzc1') { unlockAudio(); sfx('select'); PREF.c1 = v; save('dtk_gz_c1', v); if (A.menu) A.menu(); return true; }
    if (a === 'gzboss') { unlockAudio(); sfx('select'); PREF.boss = v; save('dtk_gz_boss', v); if (A.menu) A.menu(); return true; }
    if (a === 'gzbot') {
      unlockAudio(); sfx('select');
      PREF.bot = Math.max(0, Math.min(4, +v || 0));
      save('dtk_gz_bot', PREF.bot);
      if (PREF.bot > 0 && A.st && A.st.mode === 'vs') A.st.mode = 'solo';
      if (A.menu) A.menu();
      return true;
    }
    if (a === 'gzcam') { unlockAudio(); sfx('select'); PREF.cam = v === '1'; save('dtk_gz_cam', PREF.cam ? '1' : '0'); if (A.menu) A.menu(); return true; }
    if (a === 'gzsnd') {
      if (window.SND && typeof window.SND.toggle === 'function') {
        window.SND.toggle();
      } else {
        PREF.muted = !PREF.muted;
        save('dtk_gz_mute', PREF.muted ? '1' : '0');
      }
      updateSndBtn();
      if (audioOn()) {
        unlockAudio();
        sfx('select');
      } else if (masterBgm && actx) {
        masterBgm.gain.setTargetAtTime(0, actx.currentTime, 0.03);
      }
      return true;
    }
    if (a === 'gzans') { unlockAudio(); answer(+(b.getAttribute('data-s') || 0), +v); return true; }
    if (a === 'gzreplay') { unlockAudio(); start(); return true; }
    if (a === 'gzflip') {
      unlockAudio(); sfx('select');
      if (A.setSkFace && A.skFace) A.setSkFace(A.skFace() === 'user' ? 'environment' : 'user');
      stopCamOnly();
      if (G && G.cam) startCamera();
      return true;
    }
    return false;
  }

  window.DTKGODZILLA = {
    CHARS: CHARS,
    lobbyHTML: lobbyHTML,
    start: start,
    stop: stop,
    click: click
  };
})();
