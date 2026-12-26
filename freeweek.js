/* MIỄN PHÍ 3 NGÀY (GIỜ VIỆT NAM UTC+7) – Tiện ích bổ sung cho Đấu trường Tri thức.
   Không cần sửa app.js, license.js hay bất kỳ tệp trò chơi cũ nào.
   Cách gắn: tải freeweek.js lên thư mục gốc cùng index.html, sau đó thêm 1 dòng ngay SAU license.js (trước </body>):
   <script src="freeweek.js?v=2"></script>
   - Tự động mở toàn bộ tính năng từ 00:00 ngày 26/12/2026 đến hết 23:59 ngày 28/12/2026 (giờ Việt Nam).
   - Người dùng đã có mã kích hoạt trước đó vẫn giữ nguyên bản quyền.
   - Hết thời hạn, chương trình tự động trả quyền kiểm tra về mã kích hoạt gốc (không cần thao tác gỡ bỏ). */
(function () {
  'use strict';

  /* ===== CẤU HÌNH THỜI GIAN (GIỜ VIỆT NAM UTC+7) ===== */
  var START_ISO = '2026-12-26T00:00:00+07:00';
  var END_ISO = '2026-12-28T23:59:59+07:00';
  var END_LABEL = '28/12/2026';

  var START_MS = Date.parse(START_ISO);
  var END_MS = Date.parse(END_ISO) + 999;

  /* ===== ĐỒNG BỘ GIỜ THỰC TỪ MÁY CHỦ (TRÁNH CHỈNH LÙI NGÀY TRÊN MÁY) ===== */
  var clockOffset = 0;
  var lastSyncAt = 0;

  function nowMs() {
    return Date.now() + clockOffset;
  }

  function isFreeWindow() {
    var t = nowMs();
    return isFinite(START_MS) && isFinite(END_MS) && t >= START_MS && t <= END_MS;
  }

  var origLic = null;
  var wrappedLic = null;
  var barTimer = 0;

  function hasOriginalLicense() {
    if (!origLic || typeof origLic.has !== 'function') return false;
    try {
      return !!origLic.has();
    } catch (e) {
      return false;
    }
  }

  function origBarHTML() {
    if (!origLic || typeof origLic.bar !== 'function') return '';
    try {
      return String(origLic.bar() || '');
    } catch (e) {
      return '';
    }
  }

  function injectStyle() {
    if (document.getElementById('dtk-fw-style')) return;
    var css = [
      '.dtk-fw-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;',
      'margin:0 0 12px;padding:11px 16px;border-radius:14px;',
      'background:linear-gradient(90deg,rgba(6,78,59,.92),rgba(15,23,42,.94) 68%,rgba(120,53,15,.85));',
      'border:1.5px solid rgba(52,211,153,.6);box-shadow:0 6px 18px rgba(0,0,0,.28);color:#ecfdf5}',
      '.dtk-fw-main{display:flex;align-items:center;gap:10px;min-width:0;flex:1}',
      '.dtk-fw-ico{font-size:1.35rem;line-height:1;flex-shrink:0}',
      '.dtk-fw-txt{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.dtk-fw-txt b{font-size:.98rem;font-weight:800;color:#6ee7b7;letter-spacing:.01em}',
      '.dtk-fw-txt span{font-size:.82rem;color:#e2e8f0;line-height:1.35}',
      '.dtk-fw-cd{font-variant-numeric:tabular-nums;font-size:.8rem;font-weight:800;color:#fde68a;',
      'background:rgba(2,6,23,.55);border:1px solid rgba(251,191,36,.5);border-radius:8px;padding:4px 10px;white-space:nowrap}'
    ].join('');
    var el = document.createElement('style');
    el.id = 'dtk-fw-style';
    el.textContent = css;
    (document.head || document.documentElement).appendChild(el);
  }

  function formatCountdown() {
    var left = Math.max(0, END_MS - nowMs());
    if (left <= 0) return 'Đã kết thúc';
    var totalMin = Math.floor(left / 60000);
    var days = Math.floor(totalMin / 1440);
    var hours = Math.floor((totalMin % 1440) / 60);
    var mins = totalMin % 60;
    if (days > 0) return 'Còn ' + days + ' ngày ' + hours + ' giờ';
    if (hours > 0) return 'Còn ' + hours + ' giờ ' + mins + ' phút';
    return 'Còn ' + Math.max(1, mins) + ' phút';
  }

  function freeBarHTML() {
    injectStyle();
    return '<div id="dtk-freeweek-bar" class="dtk-fw-bar" role="status">' +
      '<div class="dtk-fw-main">' +
        '<span class="dtk-fw-ico" aria-hidden="true">🎁</span>' +
        '<div class="dtk-fw-txt">' +
          '<b>Mở miễn phí toàn bộ chức năng trong 3 ngày!</b>' +
          '<span>Sử dụng không giới hạn tất cả trò chơi đến hết 23:59 ngày ' + END_LABEL + ' (giờ Việt Nam).</span>' +
        '</div>' +
      '</div>' +
      '<span class="dtk-fw-cd" id="dtk-fw-cd">' + formatCountdown() + '</span>' +
    '</div>';
  }

  function refreshBannerDOM() {
    var el = document.getElementById('dtk-freeweek-bar');
    if (!el) return;
    if (!isFreeWindow() || hasOriginalLicense()) {
      var fallback = origBarHTML();
      if (fallback) {
        el.outerHTML = fallback;
      } else {
        el.remove();
      }
      return;
    }
    var cd = document.getElementById('dtk-fw-cd');
    if (cd) cd.textContent = formatCountdown();
  }

  function startBarTimer() {
    if (barTimer) return;
    barTimer = setInterval(refreshBannerDOM, 30000);
  }

  function syncServerTime() {
    if (typeof fetch !== 'function') return;
    var now = Date.now();
    if (lastSyncAt && now - lastSyncAt < 30000) return;
    lastSyncAt = now;
    try {
      var url = (location.pathname || '/') + (location.search || '');
      fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (res) {
        var hdr = res && res.headers ? res.headers.get('Date') : '';
        if (!hdr) return;
        var serverMs = Date.parse(hdr);
        if (isFinite(serverMs) && serverMs > 0) {
          clockOffset = serverMs - Date.now();
          refreshBannerDOM();
        }
      }).catch(function () {});
    } catch (e) {}
  }

  function buildWrapper(base) {
    var w = {};
    if (base && typeof base === 'object') {
      Object.keys(base).forEach(function (k) {
        w[k] = base[k];
      });
    }

    w.has = function () {
      if (isFreeWindow()) return true;
      return hasOriginalLicense();
    };

    w.use = function () {
      if (isFreeWindow()) return true;
      if (origLic && typeof origLic.use === 'function') {
        return origLic.use.apply(origLic, arguments);
      }
      return true;
    };

    w.reset = function () {
      if (origLic && typeof origLic.reset === 'function') {
        return origLic.reset.apply(origLic, arguments);
      }
    };

    w.wall = function () {
      if (isFreeWindow()) return false;
      if (origLic && typeof origLic.wall === 'function') {
        return origLic.wall.apply(origLic, arguments);
      }
      return false;
    };

    w.bar = function () {
      if (hasOriginalLicense()) return origBarHTML();
      if (isFreeWindow()) {
        startBarTimer();
        return freeBarHTML();
      }
      return origBarHTML();
    };

    w.__freeWeek = {
      start: START_ISO,
      end: END_ISO,
      active: isFreeWindow,
      now: function () { return new Date(nowMs()); }
    };

    return w;
  }

  function installHook() {
    var current = window.DTKLIC;
    if (current && current.__freeWeek) return;
    origLic = current || null;
    wrappedLic = buildWrapper(origLic);

    if (origLic) {
      window.DTKLIC = wrappedLic;
      return;
    }

    /* Nếu freeweek.js vô tình nạp TRƯỚC tệp mã kích hoạt, tự động bắt và bọc khi window.DTKLIC được gán */
    try {
      Object.defineProperty(window, 'DTKLIC', {
        configurable: true,
        enumerable: true,
        get: function () { return wrappedLic; },
        set: function (val) {
          if (val && val.__freeWeek) {
            wrappedLic = val;
            return;
          }
          origLic = val || null;
          wrappedLic = buildWrapper(origLic);
          refreshBannerDOM();
        }
      });
    } catch (e) {
      window.DTKLIC = wrappedLic;
    }
  }

  installHook();
  syncServerTime();
  startBarTimer();

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      syncServerTime();
      refreshBannerDOM();
    }
  });
})();
