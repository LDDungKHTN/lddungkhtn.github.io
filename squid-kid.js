/* Vượt cầu sinh tồn – sân chơi “nhảy đá qua suối”: nhân vật học sinh SVG, động tác nhảy, các bạn cổ vũ trên bờ */
(function(){
 /* Học sinh nam (nhìn nghiêng, quay sang phải): áo trắng, khăn quàng đỏ, quần xanh, giày đen, đeo cặp */
 var SK='#F3C9A3',SKD='#E2AE85',HAIR='#1d1a1f',NAVY='#1e2c5a',NAVYD='#16203f';
 function leg(cls,x,c){
  return '<g class="k-th '+cls+'" style="transform-origin:'+x+'px 100px"><rect x="'+(x-6)+'" y="96" width="12" height="30" rx="5" fill="'+c+'"/>'
   +'<g class="k-sh" style="transform-origin:'+x+'px 124px"><rect x="'+(x-5.5)+'" y="122" width="11" height="26" rx="5" fill="'+c+'"/><rect x="'+(x-7)+'" y="145" width="18" height="9" rx="4.5" fill="#141414"/><rect x="'+(x-7)+'" y="151" width="18" height="3" rx="1.5" fill="#f2f2f2" opacity=".85"/></g></g>';
 }
 function arm(cls,x,c){
  return '<g class="k-arm '+cls+'" style="transform-origin:'+x+'px 58px"><rect x="'+(x-7)+'" y="52" width="14" height="17" rx="6" fill="'+c+'"/><rect x="'+(x-4.5)+'" y="66" width="9" height="24" rx="4.5" fill="'+SK+'"/><circle cx="'+x+'" cy="91" r="5.2" fill="'+SK+'"/></g>';
 }
 window.SQKID=function(){
  return '<svg class="sq-kid" viewBox="0 0 120 160" aria-hidden="true">'
   +leg('k-lb',55,NAVYD)
   +'<g class="k-up">'
   +arm('k-ab',53,'#e9edf2')
   /* cặp sau lưng */
   +'<rect class="k-bag" x="28" y="50" width="22" height="40" rx="8" fill="#26282e"/><rect x="31" y="58" width="16" height="12" rx="4" fill="#3a3d45"/><path d="M48 52 L56 52 L54 90 L47 90 Z" fill="#1b1c20"/>'
   /* áo, thắt lưng */
   +'<rect x="44" y="50" width="32" height="48" rx="11" fill="#fbfcfe"/><path d="M46 60 Q60 66 74 60" stroke="#dfe5ec" stroke-width="1.5" fill="none"/><rect x="44" y="93" width="32" height="6" rx="2" fill="#2a2a2a"/>'
   /* khăn quàng đỏ */
   +'<path d="M54 50 L70 50 L66 57 L58 57 Z" fill="#d61f26"/><path d="M63 55 L70 77 L64 75 L60 57 Z" fill="#e3262d"/><circle cx="62" cy="56" r="3.2" fill="#b3151c"/>'
   /* đầu */
   +'<g class="k-hd"><rect x="56" y="40" width="10" height="12" rx="4" fill="'+SKD+'"/><circle cx="62" cy="29" r="17.5" fill="'+SK+'"/>'
   +'<path d="M44 30 Q42 10 62 9 Q80 9 80 24 Q73 18 66 21 Q60 16 52 22 Q50 30 49 36 Q44 36 44 30 Z" fill="'+HAIR+'"/>'
   +'<ellipse cx="53" cy="31" rx="3.4" ry="4.4" fill="'+SKD+'"/><circle cx="71" cy="29" r="2.6" fill="#231f20"/><circle cx="71.8" cy="28.2" r=".9" fill="#fff"/>'
   +'<path d="M67 22.5 Q71 21 75 22.8" stroke="'+HAIR+'" stroke-width="2" fill="none" stroke-linecap="round"/><path class="k-mouth" d="M70 37 Q73.5 39.5 77 36.5" stroke="#8a3b2f" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="74" cy="34" r="2.6" fill="#f29b8a" opacity=".45"/></g>'
   +'</g>'
   +leg('k-lf',64,NAVY)
   +'<g class="k-up2">'+arm('k-af',66,'#f6f8fb')+'</g>'
   +'</svg>';
 };
 /* Bạn học sinh đứng trên bờ (nhìn chính diện) */
 window.SQMATE=function(girl,k){
  var hair=girl?'<path d="M15 14 Q15 3 25 3 Q35 3 35 14 L36 24 Q33 18 32 13 Q25 9 18 13 Q17 18 14 24 Z" fill="'+HAIR+'"/>':'<path d="M15 14 Q15 3 25 3 Q35 3 35 14 Q30 9 25 10 Q19 9 15 14 Z" fill="'+HAIR+'"/>';
  var low=girl?'<path d="M17 40 L33 40 L36 54 L14 54 Z" fill="'+NAVY+'"/><rect x="18" y="54" width="5" height="12" fill="'+SK+'"/><rect x="27" y="54" width="5" height="12" fill="'+SK+'"/>'
   :'<rect x="17" y="40" width="7" height="26" rx="3" fill="'+NAVY+'"/><rect x="26" y="40" width="7" height="26" rx="3" fill="'+NAVY+'"/>';
  return '<svg class="sq-mate m'+k+'" viewBox="0 0 50 72" aria-hidden="true">'+low
   +'<rect x="16" y="65" width="8" height="5" rx="2.5" fill="#141414"/><rect x="26" y="65" width="8" height="5" rx="2.5" fill="#141414"/>'
   +'<g class="m-al" style="transform-origin:16px 27px"><rect x="11" y="25" width="7" height="17" rx="3.5" fill="#f6f8fb"/><circle cx="14.5" cy="42" r="3" fill="'+SK+'"/></g>'
   +'<g class="m-ar" style="transform-origin:34px 27px"><rect x="32" y="25" width="7" height="17" rx="3.5" fill="#f6f8fb"/><circle cx="35.5" cy="42" r="3" fill="'+SK+'"/></g>'
   +'<rect x="15" y="23" width="20" height="19" rx="6" fill="#fbfcfe"/><path d="M20 23 L30 23 L25 33 Z" fill="#e3262d"/>'
   +'<circle cx="25" cy="14" r="10" fill="'+SK+'"/>'+hair+'<circle cx="21.5" cy="15" r="1.4" fill="#231f20"/><circle cx="28.5" cy="15" r="1.4" fill="#231f20"/><path class="m-mo" d="M22 19 Q25 21.5 28 19" stroke="#8a3b2f" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
   +'</svg>';
 };
 window.SQCROWD=function(){var g=[0,1,0,1,0];return '<div class="sq-crowd" id="sqcrowd" aria-hidden="true">'+g.map(function(x,k){return SQMATE(x,k)}).join('')+'</div>'};
 /* Nhân vật 3D lấy từ video tham khảo: 3 dáng đứng – ngồi thủ thế – bay qua đá (ảnh đã tách nền) */
 var V='?v=1';
 window.SQKID=function(){
  return '<span class="sq-kid3d"><img class="k3 k3-stand" src="nv-stand.webp'+V+'" alt="" draggable="false"><img class="k3 k3-crouch" src="nv-crouch.webp'+V+'" alt="" draggable="false"><img class="k3 k3-leap" src="nv-leap.webp'+V+'" alt="" draggable="false"></span>';
 };
 window.SQCROWD=function(){return '<div class="sq-crowd sq-crowd3d" id="sqcrowd" aria-hidden="true"><img src="nv-crowd.webp'+V+'" alt="" draggable="false"></div>'};
 /* Tải trước ảnh để lúc nhảy không bị nháy */
 ['stand','crouch','leap','crowd'].forEach(function(n){var i=new Image();i.src='nv-'+n+'.webp'+V});
})();
