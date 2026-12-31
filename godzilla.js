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

  var PREF = {
    c0: load('dtk_gz_c0', 'tank'),
    c1: load('dtk_gz_c1', 'godzilla'),
    boss: load('dtk_gz_boss', 'random'),
    cam: load('dtk_gz_cam', '0') === '1'
  };

  var G = null;
  var actx = null;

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

  /* ---------- Âm thanh hành động Web Audio ---------- */
  function audioOn() {
    try { if (window.SND && typeof SND.isOn === 'function') return SND.isOn(); } catch (e) {}
    return true;
  }
  function getCtx() {
    if (!audioOn()) return null;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (e) { return null; }
  }
  function sfx(kind) {
    var ctx = getCtx(); if (!ctx) return;
    var now = ctx.currentTime;
    try {
      if (kind === 'laser') {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(680, now); o.frequency.exponentialRampToValueAtTime(140, now + 0.42);
        g.gain.setValueAtTime(0.14, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.46);
      } else if (kind === 'shell' || kind === 'missile' || kind === 'boom') {
        var dur = kind === 'boom' ? 0.55 : 0.28;
        var buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 1.8);
        var n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
        n.buffer = buf; f.type = 'lowpass'; f.frequency.setValueAtTime(kind === 'missile' ? 1200 : 480, now);
        gn.gain.setValueAtTime(kind === 'boom' ? 0.28 : 0.2, now); gn.gain.exponentialRampToValueAtTime(0.001, now + dur);
        n.connect(f); f.connect(gn); gn.connect(ctx.destination); n.start(now);
      } else if (kind === 'rock' || kind === 'step') {
        var ob = ctx.createOscillator(), gb = ctx.createGain();
        ob.type = 'triangle'; ob.frequency.setValueAtTime(kind === 'step' ? 95 : 150, now); ob.frequency.exponentialRampToValueAtTime(34, now + 0.34);
        gb.gain.setValueAtTime(0.28, now); gb.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        ob.connect(gb); gb.connect(ctx.destination); ob.start(now); ob.stop(now + 0.38);
      } else if (kind === 'miss') {
        var om = ctx.createOscillator(), gm = ctx.createGain();
        om.type = 'sine'; om.frequency.setValueAtTime(360, now); om.frequency.exponentialRampToValueAtTime(120, now + 0.22);
        gm.gain.setValueAtTime(0.11, now); gm.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        om.connect(gm); gm.connect(ctx.destination); om.start(now); om.stop(now + 0.25);
      } else if (kind === 'win') {
        [523, 659, 784, 1046].forEach(function (fr, idx) {
          var ow = ctx.createOscillator(), gw = ctx.createGain();
          ow.type = 'triangle'; ow.frequency.value = fr;
          gw.gain.setValueAtTime(0.12, now + idx * 0.11); gw.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.26);
          ow.connect(gw); gw.connect(ctx.destination); ow.start(now + idx * 0.11); ow.stop(now + idx * 0.11 + 0.28);
        });
      }
    } catch (e) {}
  }

  /* ---------- Lựa chọn trong Sảnh chờ ---------- */
  function lobbyHTML(mode) {
    var isVs = mode === 'vs';
    var h = '<section class="panel"><h3>🦖 Đại chiến Godzilla · Chọn nhân vật & điều khiển</h3>'
      + '<div class="gz-hero-card"><img src="hinh/godzilla/bg.jpg" alt="Bối cảnh thành phố Đại chiến Godzilla" referrerpolicy="no-referrer">'
      + '<div class="gz-hero-cap"><div><b>ĐẠI CHIẾN GODZILLA</b><br><span>' + (isVs ? 'Đối kháng 2 đội: bắn trúng 10 phát trước để chiến thắng!' : 'Chơi đơn: bắn trúng 15 phát để hạ gục quái vật · Sai 3 lần sẽ bị tấn công!') + '</span></div></div></div>'
      + '<h3>' + (isVs ? 'Nhân vật Đội 1 (bên trái / phía dưới)' : 'Chọn nhân vật của bạn') + '</h3>'
      + '<div class="gz-picks">' + CHARS.map(function (c) {
        return '<button type="button" class="gz-pick' + (PREF.c0 === c.id ? ' on' : '') + '" data-act="gzc0" data-v="' + c.id + '">'
          + '<img src="' + c.img + '" alt="' + esc(c.name) + '"><b>' + esc(c.name) + '</b><small>' + esc(c.desc) + '</small></button>';
      }).join('') + '</div>';

    if (isVs) {
      h += '<h3>Nhân vật Đội 2 (bên phải / phía trên)</h3>'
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
      + '<button type="button" class="mode' + (PREF.cam ? '' : ' on') + '" data-act="gzcam" data-v="0"><b>👆 Chạm / Chuột / Phím</b><small>' + (isVs ? 'Chạm trực tiếp đáp án. Phím nhanh: Đội 1 (Q, W, E, R) · Đội 2 (U, I, O, P).' : 'Chạm đáp án hoặc nhấn phím 1, 2, 3, 4 (hoặc A, B, C, D).') + '</small></button>'
      + '<button type="button" class="mode' + (PREF.cam ? ' on' : '') + '" data-act="gzcam" data-v="1"><b>📷 Động tác qua camera</b><small>Giữ động tác 1 giây giống Vượt cầu: A quay trái · B quay phải · C vỗ tay trên cao · D mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên). Đúng/Sai: trái = Đúng, phải = Sai.</small></button></div>';

    if (PREF.cam) {
      var face = (api().skFace ? api().skFace() : 'user');
      h += '<h3>Camera</h3><div class="chips">'
        + '<button type="button" class="chip' + (face === 'user' ? ' on' : '') + '" data-act="skface" data-v="user">🤳 Camera trước</button>'
        + '<button type="button" class="chip' + (face === 'environment' ? ' on' : '') + '" data-act="skface" data-v="environment">📷 Camera sau</button></div>'
        + '<p class="muted small">Đứng cách camera khoảng 2 m, thấy rõ từ đầu đến hông. ' + (isVs ? 'Đội 1 đứng nửa trái, Đội 2 đứng nửa phải khung hình.' : '') + ' Vẫn có thể chạm màn hình hoặc bấm phím song song.</p>';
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
    if (isVs && (!st.sel || st.sel.length !== 2)) {
      if (window.DTKALERT) window.DTKALERT('Đối kháng: hãy chọn đúng 2 thí sinh.');
      return;
    }
    if (!isVs && (!st.sel || st.sel.length < 1)) {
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
    var p1 = isVs ? (r[st.sel[1]] || { n: 'Đội 2', e: 'h2' }) : null;
    var c0 = charOf(PREF.c0);
    var c1 = isVs ? charOf(PREF.c1) : charOf(PREF.boss === 'random' ? BOSS_IDS[Math.floor(Math.random() * 2)] : PREF.boss);

    var dAll = shuf(deck.slice());
    var half = Math.max(1, dAll.length >> 1);
    G = {
      vs: isVs,
      cam: hasCamLib,
      over: false,
      PL: isVs ? [p0, p1] : [p0],
      C: [c0, c1],
      sides: isVs ? [
        { k: 0, hits: 0, lock: false, deck: { all: dAll.slice(0, half), queue: dAll.slice(0, half) }, cur: null, hold: { g: null, t0: 0 } },
        { k: 1, hits: 0, lock: false, deck: { all: dAll.slice(half), queue: dAll.slice(half) }, cur: null, hold: { g: null, t0: 0 } }
      ] : [
        { k: 0, hits: 0, steps: 0, lock: false, deck: { all: dAll, queue: dAll.slice() }, cur: null, hold: { g: null, t0: 0 } }
      ],
      timers: [],
      pipRaf: 0,
      bds: null
    };

    A.setScreen('play');
    document.body.setAttribute('data-game', 'godzilla');
    document.documentElement.style.setProperty('--vh', window.innerHeight + 'px');

    var app = document.getElementById('app');
    if (isVs) renderVS(app); else renderSolo(app);

    G.sides.forEach(function (sd) { nextQ(sd); });
    document.addEventListener('keydown', onKey);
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
      + '<span class="gname">🦖 Đại chiến Godzilla · Đối kháng</span>'
      + '<span class="gz-stat p1" id="gzS0">🔵 ' + esc(p0.n) + ': 0/' + VS_TARGET + '</span>'
      + '<span class="gz-stat p2" id="gzS1">🔴 ' + esc(p1.n) + ': 0/' + VS_TARGET + '</span>'
      + '<span class="gz-spacer"></span>'
      + '<span class="gz-stat">' + (G.cam ? 'Camera động tác' : 'Phím: QWER · UIOP') + '</span>'
      + '</div>'
      + '<div class="gz-vs' + (G.cam ? '' : ' no-cam') + '" id="gzWrap">'
      // Cột trái: Đội 1
      + '<div class="gz-vs-col p1">'
      + '<div class="gz-vs-main"><div class="gz-qbox" id="gzQ0"></div></div>'
      + '<div class="gz-vs-foot">'
      + (G.cam ? '<div class="gz-cam-slot p1" id="gzCam0"><div class="gc-box"><div class="gz-vp"><video playsinline muted autoplay></video><canvas></canvas></div><span class="gc-ges" id="gzGes0"></span><span class="gz-cam-lbl">🔵 ' + esc(p0.n) + '</span><div class="gc-msg"></div></div></div>' : '')
      + '<div class="gz-exp" id="gzExp0"><div class="gz-exp-hd">Giải thích · Đội 1</div><div class="gz-exp-bd">Trả lời đúng để bắn trúng đối thủ (' + VS_TARGET + ' phát thắng). Sai sẽ bắn trượt!</div></div>'
      + '</div></div>'
      // Cột giữa: Sân đấu dọc (Đội 2 trên, Đội 1 dưới)
      + '<div class="gz-arena vs-lane" id="gzArena">'
      + '<div class="gz-lane-div" aria-hidden="true"></div>'
      + '<div class="gz-vs-slot top">'
      + '<span class="gz-vs-tag" id="gzTag1">🔴 ' + esc(c1.name) + ' · ' + esc(p1.n) + '</span>'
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
      // Cột phải: Đội 2
      + '<div class="gz-vs-col p2">'
      + '<div class="gz-vs-main"><div class="gz-qbox" id="gzQ1"></div></div>'
      + '<div class="gz-vs-foot">'
      + '<div class="gz-exp" id="gzExp1"><div class="gz-exp-hd">Giải thích · Đội 2</div><div class="gz-exp-bd">Trả lời đúng để bắn trúng đối thủ (' + VS_TARGET + ' phát thắng). Sai sẽ bắn trượt!</div></div>'
      + (G.cam ? '<div class="gz-cam-slot p2" id="gzCam1"><div class="gc-box"><div class="gz-vp"><video playsinline muted autoplay></video><canvas></canvas></div><span class="gc-ges" id="gzGes1"></span><span class="gz-cam-lbl">🔴 ' + esc(p1.n) + '</span><div class="gc-msg"></div></div></div>' : '')
      + '</div></div>'
      + '</div>'
      + (G.cam ? '<div class="gc-box sq-cam gz-cam-src" id="gzCamSrc" aria-hidden="true"><video class="gc-bg" playsinline muted autoplay></video><video class="gc-sharp" playsinline muted autoplay aria-hidden="true"></video><canvas></canvas><span class="gc-ges"></span><div class="gc-msg"></div></div>' : '')
      + '</div>';
  }

  /* ---------- Hiển thị câu hỏi ---------- */
  function nextQ(sd) {
    if (!G || G.over) return;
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
    box.innerHTML = '<div class="gz-qmeta"><span>' + esc(q.c || 'Câu hỏi') + '</span><span class="sep">·</span><span>' + stars + '</span>'
      + (G.cam ? '<span class="sep">·</span><span>Giữ động tác 1 giây</span>' : '') + '</div>'
      + '<p class="gz-qtext">' + esc(q.q) + '</p>'
      + imgHTML
      + '<div class="gz-opts">' + opts.map(function (o, i) {
        return '<button type="button" class="gz-opt" data-act="gzans" data-s="' + sd.k + '" data-v="' + i + '" id="gzOpt' + sd.k + '_' + i + '">'
          + '<span class="key">' + keys[i] + '</span>'
          + '<span class="lbl">' + esc(o.t) + '</span>'
          + (G.cam ? '<span class="gbadge">' + GEST_NAME[GEST_ORDER[i]].split(' ')[0] + '</span>' : '')
          + '</button>';
      }).join('') + '</div>';
    if (!G.vs && sd.k === 0 && api().sayAuto) {
      var qv = q.t === 'mc' ? Object.assign({}, q, { o: opts.map(function (x) { return x.t; }) }) : q;
      api().sayAuto(qv);
    }
  }

  /* ---------- Xử lý trả lời ---------- */
  function answer(k, idx) {
    if (!G || G.over) return;
    var sd = G.sides[k];
    if (!sd || sd.lock || !sd.cur || idx < 0 || idx >= sd.cur.o.length) return;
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
      if (hd) { hd.className = 'gz-exp-hd ' + (isOk ? 'ok' : 'bad'); hd.textContent = isOk ? 'Chính xác · Bắn trúng!' : (G.vs ? 'Chưa đúng · Bắn trượt!' : 'Chưa đúng · Địch tiến 1 bước!'); }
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
      sfx('step');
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
    if (s1) s1.textContent = '🔴 ' + G.PL[1].n + ': ' + h1 + '/' + VS_TARGET;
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

    sfx(isHit ? ch.attack : 'miss');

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
      sfx('laser');
      var dx = pp.x - bp.x, dy = pp.y - bp.y;
      var beam = document.createElement('div');
      beam.className = 'gz-beam boss-beam';
      beam.style.left = bp.x + 'px'; beam.style.top = (bp.y - 15) + 'px';
      beam.style.width = Math.hypot(dx, dy) + 'px';
      beam.style.transform = 'rotate(' + (Math.atan2(dy, dx) * 180 / Math.PI) + 'deg)';
      fx.appendChild(beam);
      setTimeout(function () { boom(pp.x, pp.y, 'mega cyan'); sfx('boom'); pEl.classList.add('dead'); }, 220);
      setTimeout(function () { beam.remove(); }, 900);
    } else {
      // King Kong đạp/đấm xuống đất nổ tung
      sfx('rock');
      setTimeout(function () {
        sfx('boom');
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
    stopCamOnly();
    sfx(playerWon ? 'win' : 'boom');

    var loserEl = document.getElementById('gzF' + (playerWon ? (G.vs ? 1 - winnerIdx : 1) : 0));
    if (loserEl) loserEl.classList.add('dead');
    var fx = document.getElementById('gzFx');
    if (fx && loserEl) {
      var lp = centerOf(loserEl, fx);
      boom(lp.x, lp.y, 'mega');
    }
    if (playerWon && api().confetti) api().confetti();

    var A = api();
    var title, sub, imgSrc;
    if (G.vs) {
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
    var k = String(e.key || '').toUpperCase();
    if (!G.vs) {
      var idx = ['1', '2', '3', '4'].indexOf(k);
      if (idx < 0) idx = LETTERS.indexOf(k);
      if (idx >= 0) { e.preventDefault(); answer(0, idx); }
    } else {
      var i1 = VS_KEYS_P1.indexOf(k);
      if (i1 < 0) i1 = ['1', '2', '3', '4'].indexOf(k);
      if (i1 >= 0) { e.preventDefault(); answer(0, i1); return; }
      var i2 = VS_KEYS_P2.indexOf(k);
      if (i2 < 0) i2 = ['7', '8', '9', '0'].indexOf(k);
      if (i2 >= 0) { e.preventDefault(); answer(1, i2); }
    }
  }

  /* ---------- Camera động tác giống Vượt cầu sinh tồn ---------- */
  function startCamera() {
    var me = G;
    if (!me || !window.DTKSACK || !DTKSACK.gcam || !DTKSACK.gcam.body) return;
    var src = document.getElementById('gzCamSrc');
    if (!src) return;
    if (window.DTKPATCH_GCAM) window.DTKPATCH_GCAM();
    me.bds = me.vs ? [DTKSACK.gcam.body(), DTKSACK.gcam.body()] : [DTKSACK.gcam.body()];
    var cf = function (lm, ar, now, k) {
      var b = me.bds[me.vs ? k : 0];
      return b && b.classify ? b.classify(lm, ar, now) : null;
    };
    me.pipRaf = requestAnimationFrame(pipLoop);
    DTKSACK.gcam.start(src, function (gOrGs, now) {
      if (G !== me || me.over) return;
      if (me.vs) {
        onGesture(0, gOrGs[0], now);
        onGesture(1, gOrGs[1], now);
      } else {
        onGesture(0, Array.isArray(gOrGs) ? gOrGs[0] : gOrGs, now);
      }
    }, cf, me.vs ? { two: true } : undefined).then(function (ok) {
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
    var count = me.vs ? 2 : 1;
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
    var sd = G && G.sides[k]; if (!sd || sd.lock || !sd.cur) return;
    var ge = document.getElementById('gzGes' + k);
    if (ge) ge.textContent = g ? (GEST_NAME[g] || '') : '';
    var idx = g ? GEST_ORDER.indexOf(g) : -1;
    if (idx < 0 || idx >= sd.cur.o.length) {
      clearHold(sd);
      return;
    }
    if (sd.hold.g !== g) {
      clearHold(sd);
      sd.hold = { g: g, t0: now };
    }
    var pct = Math.min(100, Math.round((now - sd.hold.t0) / HOLD_MS * 100));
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
    document.removeEventListener('keydown', onKey);
    document.querySelectorAll('.gz-end').forEach(function (el) { el.remove(); });
    if (G) {
      G.over = true;
      G.timers.forEach(clearTimeout);
      stopCamOnly();
    }
    G = null;
  }

  /* ---------- Xử lý sự kiện click ---------- */
  function click(a, v, b) {
    var A = api();
    if (a === 'gzc0') { PREF.c0 = v; save('dtk_gz_c0', v); if (A.menu) A.menu(); return true; }
    if (a === 'gzc1') { PREF.c1 = v; save('dtk_gz_c1', v); if (A.menu) A.menu(); return true; }
    if (a === 'gzboss') { PREF.boss = v; save('dtk_gz_boss', v); if (A.menu) A.menu(); return true; }
    if (a === 'gzcam') { PREF.cam = v === '1'; save('dtk_gz_cam', PREF.cam ? '1' : '0'); if (A.menu) A.menu(); return true; }
    if (a === 'gzans') { answer(+(b.getAttribute('data-s') || 0), +v); return true; }
    if (a === 'gzreplay') { start(); return true; }
    if (a === 'gzflip') {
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
