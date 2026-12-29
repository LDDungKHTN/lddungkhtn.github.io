/* Cấu hình & thuật toán rút câu hỏi ÔN TẬP CUỐI KÌ 1
 * Dùng chung cho cả trò chơi lẫn chế độ Ôn tập & luyện tập.
 *
 * Thứ tự ưu tiên cấu hình:
 *   1. Tiếng Anh Tiểu học (en1–en5)
 *   2. Toán Tiểu học (to1–to5)
 *   3. Các môn Tiểu học còn lại (tv1–tv5, xh2–xh3, kh4–kh5, th5)
 *   4. Tiếng Anh THCS (en6–en9)
 *   5. Toán THCS (to6–to9)
 *   6. Các môn THCS còn lại (KHTN 6–9, Ngữ văn 6–9, Sử–Địa 6–9, GDCD 6–9, Tin học 6–9, Công nghệ 6–9, HĐTN 6–9)
 *
 * Quy ước tỉ lệ:
 *   - earlyRatio = 0.2 -> 20% câu hỏi thuộc phần đầu đến giữa HK1, 80% thuộc phần giữa đến cuối HK1.
 *   - Hỗ trợ cả 1 khoảng liên tục (min/max, earlyMin/earlyMax)
 *     lẫn nhiều khoảng tách rời (ranges/earlyRanges, dùng cho môn tích hợp Lịch sử – Địa lí 6–9).
 */
(function () {
  'use strict';

  var CONFIG = {
    /* =====================================================================
     * 1. TIẾNG ANH TIỂU HỌC (Global Success 1–5)
     * ===================================================================== */
    en1: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–8 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 8)',
      min: 1,
      max: 8,
      earlyMin: 1,
      earlyMax: 4,
      earlyRatio: 0.2
    },
    en2: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–8 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 8)',
      min: 1,
      max: 8,
      earlyMin: 1,
      earlyMax: 4,
      earlyRatio: 0.2
    },
    en3: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–10 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 10)',
      min: 1,
      max: 10,
      earlyMin: 1,
      earlyMax: 5,
      earlyRatio: 0.2
    },
    en4: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–10 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 10)',
      min: 1,
      max: 10,
      earlyMin: 1,
      earlyMax: 5,
      earlyRatio: 0.2
    },
    en5: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–10 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 10)',
      min: 1,
      max: 10,
      earlyMin: 1,
      earlyMax: 5,
      earlyRatio: 0.2
    },

    /* =====================================================================
     * 2. TOÁN TIỂU HỌC (Kết nối tri thức 1–5)
     * ===================================================================== */
    to1: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–5: Bài 1–20 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 5, Bài 1 – 20)',
      min: 1,
      max: 20,
      earlyMin: 1,
      earlyMax: 9,
      earlyRatio: 0.2
    },
    to2: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–7: Bài 1–36 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 7, Bài 1 – 36)',
      min: 1,
      max: 36,
      earlyMin: 1,
      earlyMax: 18,
      earlyRatio: 0.2
    },
    to3: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–7: Bài 1–44 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 7, Bài 1 – 44)',
      min: 1,
      max: 44,
      earlyMin: 1,
      earlyMax: 22,
      earlyRatio: 0.2
    },
    to4: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–7: Bài 1–37 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 7, Bài 1 – 37)',
      min: 1,
      max: 37,
      earlyMin: 1,
      earlyMax: 21,
      earlyRatio: 0.2
    },
    to5: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–6: Bài 1–35 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 6, Bài 1 – 35)',
      min: 1,
      max: 35,
      earlyMin: 1,
      earlyMax: 18,
      earlyRatio: 0.2
    },

    /* =====================================================================
     * 3. CÁC MÔN TIỂU HỌC CÒN LẠI (Tiếng Việt, TN&XH, Khoa học, Tin học 5)
     * ===================================================================== */
    tv1: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–83 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Tập 1, Bài 1 – 83)',
      min: 1,
      max: 83,
      earlyMin: 1,
      earlyMax: 40,
      earlyRatio: 0.2
    },
    tv2: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–16 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Tập 1, Bài 1 – 16)',
      min: 1,
      max: 16,
      earlyMin: 1,
      earlyMax: 8,
      earlyRatio: 0.2
    },
    tv3: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–16 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Tập 1, Bài 1 – 16)',
      min: 1,
      max: 16,
      earlyMin: 1,
      earlyMax: 8,
      earlyRatio: 0.2
    },
    tv4: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–16 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Tập 1, Bài 1 – 16)',
      min: 1,
      max: 16,
      earlyMin: 1,
      earlyMax: 8,
      earlyRatio: 0.2
    },
    tv5: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–16 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Tập 1, Bài 1 – 16)',
      min: 1,
      max: 16,
      earlyMin: 1,
      earlyMax: 8,
      earlyRatio: 0.2
    },
    xh2: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–3: Bài 1–15 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 3, Bài 1 – 15)',
      min: 1,
      max: 15,
      earlyMin: 1,
      earlyMax: 8,
      earlyRatio: 0.2
    },
    xh3: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–3: Bài 1–12 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 3, Bài 1 – 12)',
      min: 1,
      max: 12,
      earlyMin: 1,
      earlyMax: 6,
      earlyRatio: 0.2
    },
    kh4: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–3: Bài 1–18 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 3, Bài 1 – 18)',
      min: 1,
      max: 18,
      earlyMin: 1,
      earlyMax: 7,
      earlyRatio: 0.2
    },
    kh5: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–3: Bài 1–17 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 3, Bài 1 – 17)',
      min: 1,
      max: 17,
      earlyMin: 1,
      earlyMax: 6,
      earlyRatio: 0.2
    },
    th5: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–9 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 9)',
      min: 1,
      max: 9,
      earlyMin: 1,
      earlyMax: 4,
      earlyRatio: 0.2
    },

    /* =====================================================================
     * 4. TIẾNG ANH THCS (Global Success 6–9)
     * ===================================================================== */
    en6: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–6 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 6)',
      min: 1,
      max: 6,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },
    en7: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–6 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 6)',
      min: 1,
      max: 6,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },
    en8: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–6 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 6)',
      min: 1,
      max: 6,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },
    en9: {
      option: '🎯 Ôn tập cuối kì 1 (Units 1–6 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Units 1 – 6)',
      min: 1,
      max: 6,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },

    /* =====================================================================
     * 5. TOÁN THCS (Kết nối tri thức 6–9)
     * ===================================================================== */
    to6: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I–V: Bài 1–22 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – V, Bài 1 – 22)',
      min: 1,
      max: 22,
      earlyMin: 1,
      earlyMax: 12,
      earlyRatio: 0.2
    },
    to7: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I–V: Bài 1–19 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – V, Bài 1 – 19)',
      min: 1,
      max: 19,
      earlyMin: 1,
      earlyMax: 9,
      earlyRatio: 0.2
    },
    to8: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I–V: Bài 1–20 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – V, Bài 1 – 20)',
      min: 1,
      max: 20,
      earlyMin: 1,
      earlyMax: 9,
      earlyRatio: 0.2
    },
    to9: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I–V: Bài 1–17 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – V, Bài 1 – 17)',
      min: 1,
      max: 17,
      earlyMin: 1,
      earlyMax: 8,
      earlyRatio: 0.2
    },

    /* =====================================================================
     * 6. CÁC MÔN THCS CÒN LẠI
     * ===================================================================== */
    // --- Khoa học tự nhiên (6–9) ---
    // KHTN 6: khớp với gói HK1 (Bài 1–28); đầu–giữa HK1: Ch. I–IV (Bài 1–17)
    6: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I → Bài 28 Vi khuẩn · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Bài 1 – 28)',
      min: 1,
      max: 28,
      earlyMin: 1,
      earlyMax: 17,
      earlyRatio: 0.2
    },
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
    // KHTN 8: khớp với gói HK1 (Bài 1–20); đầu–giữa HK1: Mở đầu + Ch. I–II (Bài 1–12)
    8: {
      option: '🎯 Ôn tập cuối kì 1 (Mở đầu → Bài 20 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Bài 1 – 20)',
      min: 1,
      max: 20,
      earlyMin: 1,
      earlyMax: 12,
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
    },

    // --- Ngữ văn (6–9) ---
    nv6: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–5 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 5)',
      min: 1,
      max: 5,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    },
    nv7: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–5 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 5)',
      min: 1,
      max: 5,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    },
    nv8: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–5 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 5)',
      min: 1,
      max: 5,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    },
    nv9: {
      option: '🎯 Ôn tập cuối kì 1 (Tập 1: Bài 1–5 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 5)',
      min: 1,
      max: 5,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    },

    // --- Lịch sử & Địa lí (6–9): dùng ranges tách riêng phần Sử HK1 và Địa HK1 ---
    ls6: {
      option: '🎯 Ôn tập cuối kì 1 (Sử Ch.1–3 & Địa Mở đầu–Ch.2 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Sử Bài 1–10 & Địa Mở đầu, Bài 1–9)',
      ranges: [[1, 10], [21, 30]],
      earlyRanges: [[1, 6], [21, 26]],
      earlyRatio: 0.2
    },
    ls7: {
      option: '🎯 Ôn tập cuối kì 1 (Sử Ch.1–4 & Địa Ch.1–2 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Sử Bài 1–10 & Địa Bài 1–8)',
      ranges: [[1, 10], [19, 26]],
      earlyRanges: [[1, 5], [19, 22]],
      earlyRatio: 0.2
    },
    ls8: {
      option: '🎯 Ôn tập cuối kì 1 (Sử Ch.1–3 & Địa Ch.1–2 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Sử Bài 1–9 & Địa Bài 1–8)',
      ranges: [[1, 9], [20, 27]],
      earlyRanges: [[1, 4], [20, 22]],
      earlyRatio: 0.2
    },
    ls9: {
      option: '🎯 Ôn tập cuối kì 1 (Sử Ch.1–3 & Địa Ch.1–2 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Sử Bài 1–12 & Địa Bài 1–11)',
      ranges: [[1, 12], [22, 32]],
      earlyRanges: [[1, 6], [22, 25]],
      earlyRatio: 0.2
    },

    // --- Giáo dục công dân (6–9) ---
    gd6: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–6 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 6)',
      min: 1,
      max: 6,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },
    gd7: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–5 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 5)',
      min: 1,
      max: 5,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },
    gd8: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–5 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 5)',
      min: 1,
      max: 5,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },
    gd9: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–5 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 5)',
      min: 1,
      max: 5,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },

    // --- Tin học THCS (6–9) ---
    th6: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–9 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 9)',
      min: 1,
      max: 9,
      earlyMin: 1,
      earlyMax: 5,
      earlyRatio: 0.2
    },
    th7: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–8 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 8)',
      min: 1,
      max: 8,
      earlyMin: 1,
      earlyMax: 4,
      earlyRatio: 0.2
    },
    th8: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–7 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 7)',
      min: 1,
      max: 7,
      earlyMin: 1,
      earlyMax: 4,
      earlyRatio: 0.2
    },
    th9: {
      option: '🎯 Ôn tập cuối kì 1 (Học kì I: Bài 1–8 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Học kì I, Bài 1 – 8)',
      min: 1,
      max: 8,
      earlyMin: 1,
      earlyMax: 4,
      earlyRatio: 0.2
    },

    // --- Công nghệ (6–9) ---
    cn6: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I–II: Bài 1–6 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – II, Bài 1 – 6)',
      min: 1,
      max: 6,
      earlyMin: 1,
      earlyMax: 3,
      earlyRatio: 0.2
    },
    cn7: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I–II: Bài 1–8 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – II, Bài 1 – 8)',
      min: 1,
      max: 8,
      earlyMin: 1,
      earlyMax: 4,
      earlyRatio: 0.2
    },
    cn8: {
      option: '🎯 Ôn tập cuối kì 1 (Ch. I–II: Bài 1–10 · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chương I – II, Bài 1 – 10)',
      min: 1,
      max: 10,
      earlyMin: 1,
      earlyMax: 5,
      earlyRatio: 0.2
    },
    cn9: {
      option: '🎯 Ôn tập cuối kì 1 (Bài 1–3 Định hướng nghề nghiệp · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Bài 1 – 3)',
      min: 1,
      max: 3,
      earlyMin: 1,
      earlyMax: 1,
      earlyRatio: 0.2
    },

    // --- Hoạt động trải nghiệm, hướng nghiệp (6–9) ---
    tn6: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–4: Bản thân & nhà trường · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 4)',
      min: 1,
      max: 4,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    },
    tn7: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–4: Bản thân & nhà trường · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 4)',
      min: 1,
      max: 4,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    },
    tn8: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–4: Bản thân & nhà trường · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 4)',
      min: 1,
      max: 4,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    },
    tn9: {
      option: '🎯 Ôn tập cuối kì 1 (CĐ 1–4: Bản thân & nhà trường · 20% đầu–giữa HK1)',
      label: 'Ôn tập cuối kì 1 (Chủ đề 1 – 4)',
      min: 1,
      max: 4,
      earlyMin: 1,
      earlyMax: 2,
      earlyRatio: 0.2
    }
  };

  function inRanges(b, ranges, min, max) {
    if (ranges && ranges.length) {
      for (var i = 0; i < ranges.length; i++) {
        if (b >= ranges[i][0] && b <= ranges[i][1]) return true;
      }
      return false;
    }
    return b >= min && b <= max;
  }

  function get(g) {
    if (g == null) return null;
    return CONFIG[g] || CONFIG[String(g)] || null;
  }

  function match(g, q) {
    var cfg = get(g);
    if (!cfg || !q) return false;
    return inRanges(q.b, cfg.ranges, cfg.min, cfg.max);
  }

  function count(g, cnt) {
    var cfg = get(g);
    if (!cfg || !cnt) return 0;
    var n = 0;
    if (cfg.ranges && cfg.ranges.length) {
      for (var i = 0; i < cfg.ranges.length; i++) {
        for (var b = cfg.ranges[i][0]; b <= cfg.ranges[i][1]; b++) n += cnt[b] || 0;
      }
      return n;
    }
    for (var cb = cfg.min; cb <= cfg.max; cb++) n += cnt[cb] || 0;
    return n;
  }

  function isEarly(g, q) {
    var cfg = get(g);
    if (!cfg || !q) return false;
    return inRanges(q.b, cfg.earlyRanges, cfg.earlyMin, cfg.earlyMax);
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
    match: match,
    count: count,
    isEarly: isEarly,
    weight: weight,
    sample: sample
  };
})();
