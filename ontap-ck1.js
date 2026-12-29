/* Cấu hình & thuật toán rút câu hỏi ÔN TẬP CUỐI KÌ 1
 * Dùng chung cho cả trò chơi lẫn chế độ Ôn tập & luyện tập.
 * Để thêm môn/lớp mới sau này, chỉ cần bổ sung khoá lớp vào đối tượng CONFIG bên dưới.
 */
(function () {
  'use strict';

  var CONFIG = {
    // KHTN 7 (Kết nối tri thức): từ Chương I (Bài 2) đến Chương V Ánh sáng (Bài 17)
    // Đầu HK1 đến giữa HK1: Chương I – II (Bài 2–7) chiếm 20%; Chương III – V (Bài 8–17) chiếm 80%.
    7: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I → Ch. V Ánh sáng · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – V Ánh sáng)',
      min: 2,
      max: 17,
      earlyMin: 2,
      earlyMax: 7,
      earlyRatio: 0.2
    },
    // KHTN 9 (Kết nối tri thức): từ bài Mở đầu (Bài 1) đến Bài 23 Alkane
    // Đầu HK1 đến giữa HK1: Mở đầu + Chương I – II (Bài 1–10) chiếm 20%; Bài 11–23 chiếm 80%.
    9: {
      option: '🎯 Ôn tập cuối kì 1 (Mở đầu → Bài 23 Alkane · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Mở đầu – Bài 23 Alkane)',
      min: 1,
      max: 23,
      earlyMin: 1,
      earlyMax: 10,
      earlyRatio: 0.2
    }
  };

  function get(g) {
    if (g == null) return null;
    return CONFIG[g] || CONFIG[String(g)] || null;
  }

  function isEarly(g, q) {
    var cfg = get(g);
    if (!cfg || !q) return false;
    return q.b >= cfg.earlyMin && q.b <= cfg.earlyMax;
  }

  function split(g, list) {
    var early = [], late = [];
    for (var i = 0; i < list.length; i++) {
      (isEarly(g, list[i]) ? early : late).push(list[i]);
    }
    return { early: early, late: late };
  }

  function order(list, freshFn) {
    if (typeof freshFn === 'function') return freshFn(list);
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Trộn xen kẽ để giữ tỉ lệ đều kể cả khi trò chơi chỉ cắt đầu danh sách
  function interleave(early, late, ratio) {
    var out = [], ei = 0, li = 0;
    var total = early.length + late.length;
    for (var k = 0; k < total; k++) {
      var wantEarly = (ei / (k + 1)) < ratio;
      if ((wantEarly && ei < early.length) || li >= late.length) {
        out.push(early[ei++]);
      } else {
        out.push(late[li++]);
      }
    }
    return out;
  }

  /* Tạo pool câu hỏi không trùng lặp với tỉ lệ đầu–giữa HK1 đúng theo earlyRatio (mặc định 20%)
   * Dùng cho gamePool() để các trò ngoài (sack, rescue, space, fruit, gold, duel16…) tự động hưởng đúng tỉ lệ.
   */
  function weight(g, list, freshFn) {
    var cfg = get(g);
    if (!cfg || !list || !list.length) return list || [];
    var buckets = split(g, list);
    var early = order(buckets.early, freshFn);
    var late = order(buckets.late, freshFn);
    if (!early.length || !late.length) return early.concat(late);

    var r = cfg.earlyRatio;
    var needEarly = Math.round(late.length * r / (1 - r));
    if (needEarly < 1 && early.length > 0) needEarly = 1;
    if (needEarly <= early.length) {
      early = early.slice(0, needEarly);
    } else {
      // Nếu phần đầu–giữa ít hơn mức 20%, giữ nguyên early và co late để đảm bảo đúng tỉ lệ
      var maxLate = Math.round(early.length * (1 - r) / r);
      late = late.slice(0, Math.min(late.length, maxLate));
    }
    return interleave(early, late, r);
  }

  /* Rút chính xác n câu hỏi theo đúng tỉ lệ earlyRatio (mặc định 20% đầu–giữa HK1, 80% phần sau)
   * Ví dụ n = 10 -> 2 câu đầu–giữa + 8 câu cuối HK1; n = 20 -> 4 câu + 16 câu.
   */
  function sample(g, list, n, freshFn) {
    var cfg = get(g);
    if (!cfg || !list || !list.length || !n) return order(list || [], freshFn).slice(0, n || 0);
    if (n >= list.length) return order(list, freshFn);

    var buckets = split(g, list);
    var early = order(buckets.early, freshFn);
    var late = order(buckets.late, freshFn);
    if (!early.length) return late.slice(0, n);
    if (!late.length) return early.slice(0, n);

    var r = cfg.earlyRatio;
    var nEarly = Math.round(n * r);
    if (r > 0 && nEarly === 0 && n >= 3) nEarly = 1;
    if (nEarly > early.length) nEarly = early.length;
    var nLate = n - nEarly;
    if (nLate > late.length) {
      nLate = late.length;
      nEarly = Math.min(early.length, n - nLate);
    }
    return interleave(early.slice(0, nEarly), late.slice(0, nLate), nEarly / (nEarly + nLate));
  }

  window.DTK_CK1 = {
    CONFIG: CONFIG,
    get: get,
    isEarly: isEarly,
    weight: weight,
    sample: sample
  };
})();
