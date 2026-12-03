/* Mã bản quyền Đấu trường Tri thức.
   - Chưa có mã: mỗi lần chơi một trò chỉ trả lời được FREE câu, sau đó hiện bảng yêu cầu nhập mã.
   - Mã kiểm tra qua Google Apps Script (danh sách mã nằm trong Google Trang tính của thầy):
     mỗi mã chỉ kích hoạt 1 lần, gắn với 1 thiết bị; đã kích hoạt thì máy khác không dùng lại được.
   - Kích hoạt xong lưu trong bộ nhớ trình duyệt (localStorage) — xoá dữ liệu trang web sẽ mất bản quyền. */
(function(){
var CFG={
 api:'https://script.google.com/macros/s/AKfycbz3gwb5xRRLce0S7sMgtsCCe2Y27VIqCWscKyJnReCfGIftrkmcpFS-EnIDM1L47BoK/exec',   /* máy chủ mã (Google Apps Script) */
 free:2,
 price:[['1 mã',60000],['2 mã',100000]],
 bank:'BIDV – Ngân hàng TMCP Đầu tư và Phát triển Việt Nam',acc:'8821672343',owner:'LE DINH DUNG',qr:'qr-ungho.png',
 phone:'0944248402',                       /* số điện thoại / Zalo */
 email:'led8512@gmail.com',
 messenger:'https://m.me/le.dung.35513',   /* mở thẳng khung chat Messenger */
 facebook:'https://www.facebook.com/le.dung.35513'
};
var KL='dtk_lic',KD='dtk_dev',seen={},used=0,blocked=false,shown=false;
function load(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function money(n){return n.toLocaleString('vi-VN')+' đ'}
/* Mã thiết bị: tạo ngẫu nhiên một lần, lưu trong trình duyệt */
function dev(){
 var d=load(KD);
 if(!d||!/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(d)){
  var c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='',r=new Uint8Array(12);
  try{crypto.getRandomValues(r)}catch(e){for(var i=0;i<12;i++)r[i]=Math.random()*256}
  for(i=0;i<12;i++){s+=c.charAt(r[i]%c.length);if(i==3||i==7)s+='-'}
  d=s;save(KD,d);
 }
 return d;
}
function lic(){var L=load(KL);return L&&L.c&&L.d===dev()?L:null}
/* Công tắc an toàn: chưa điền địa chỉ máy chủ mã thì KHÔNG chặn ai (để các lần cập nhật khác không vô tình khoá trang).
   Muốn xem thử trên máy mình: localStorage.dtk_lic_test = 1 */
function on(){return !!CFG.api||load('dtk_lic_test')===1}
function has(){return !on()||!!lic()}
/* Chuẩn hoá mã người dùng gõ: bỏ khoảng trắng, chữ hoa, tự thêm dấu gạch */
function norm(s){s=String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(s.indexOf('DTK')===0)s=s.slice(3);s=s.slice(0,8);return s.length==8?'DTK-'+s.slice(0,4)+'-'+s.slice(4):''}
function call(p){
 if(!CFG.api)return Promise.reject(new Error('Hệ thống mã chưa được cài đặt.'));
 var q=Object.keys(p).map(function(k){return k+'='+encodeURIComponent(p[k])}).join('&');
 return fetch(CFG.api+'?'+q,{method:'GET',cache:'no-store'}).then(function(r){return r.json()});
}

/* ---------- Đếm câu chơi thử ---------- */
function reset(){seen={};used=0;blocked=false}
/* Gọi khi người chơi trả lời một câu. Trả false nếu phải dừng (đã hết lượt thử). */
function use(q){
 if(has())return true;
 if(blocked){wall();return false}
 var k=(q&&(q.q||q.id))||('x'+Math.random());
 if(seen[k])return true;
 seen[k]=1;used++;
 if(used>=CFG.free){blocked=true;setTimeout(function(){if(!has())wall()},2600)}
 return true;
}

/* ---------- Bảng thông báo ---------- */
var CSS=''
+'.lic-ov{position:fixed;inset:0;z-index:99999;background:rgba(4,8,30,.82);backdrop-filter:blur(3px);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:16px}'
+'.lic{position:relative;width:min(760px,100%);margin:auto;background:linear-gradient(#17206b,#0d1447);color:#fff;border:2px solid #8EA2FF;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,.6);padding:20px 22px;font-size:16px;line-height:1.45}'
+'.lic h2{margin:0 0 4px;font-size:clamp(20px,3vw,28px);color:#FFD23F}.lic .sub{margin:0 0 14px;color:#DCE3FF}'
+'.lic-x{position:absolute;right:10px;top:10px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:18px;cursor:pointer}'
+'.lic-in{display:flex;gap:8px;flex-wrap:wrap}.lic-in input{flex:1;min-width:200px;font:inherit;font-size:20px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:10px 12px;border-radius:12px;border:2px solid #8EA2FF;background:#fff;color:#14204a}'
+'.lic-in button,.lic .b{font:inherit;font-weight:800;border:0;border-radius:12px;padding:10px 16px;cursor:pointer;background:#FFD23F;color:#1b1b3a}'
+'.lic-msg{min-height:22px;margin:6px 0 0;font-weight:700}.lic-msg.ok{color:#7DFFB0}.lic-msg.bad{color:#FFB3A8}'
+'.lic-grid{display:grid;grid-template-columns:200px 1fr;gap:16px;margin-top:14px;align-items:start}'
+'@media(max-width:600px){.lic-grid{grid-template-columns:1fr}.lic-qr{max-width:220px;margin:0 auto}}'
+'.lic-qr{background:#fff;border-radius:14px;padding:8px;text-align:center;color:#14204a;font-size:13px;font-weight:700}.lic-qr img{display:block;width:100%;height:auto}'
+'.lic-box{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:10px 12px;margin-bottom:10px}'
+'.lic-box h3{margin:0 0 6px;font-size:17px;color:#9FE7FF}'
+'.lic-price{display:flex;gap:8px;flex-wrap:wrap}.lic-price span{flex:1;min-width:120px;text-align:center;background:#fff;color:#14204a;border-radius:12px;padding:6px 8px;font-weight:800}.lic-price span b{display:block;font-size:22px;color:#C0392B}'
+'.lic-row{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}.lic-row b{font-size:18px;letter-spacing:.5px}'
+'.lic-cp{font:inherit;font-size:13px;font-weight:700;border:1px solid #9FE7FF;background:transparent;color:#9FE7FF;border-radius:8px;padding:2px 8px;cursor:pointer}'
+'.lic-sms{font-family:Consolas,monospace;font-size:18px;font-weight:800;background:#fff;color:#14204a;border-radius:8px;padding:4px 10px;display:inline-block;margin:2px 0}'
+'.lic-ct{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}'
+'.lic-ct a,.lic-ct span{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.1);border-radius:10px;padding:8px 10px;color:#fff;text-decoration:none;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.lic-ct a:hover{background:rgba(255,255,255,.2)}'
+'.lic-ct i{font-style:normal;font-size:22px}'
+'.lic-warn{background:rgba(255,80,80,.16);border:2px solid #FF8A80;border-radius:14px;padding:10px 12px;margin-top:4px}'
+'.lic-warn b{color:#FFD23F}.lic-warn ul{margin:4px 0 0 18px;padding:0}'
+'.lic-dev{margin-top:10px;font-size:13px;color:#B9C3F5;text-align:center}'
+'.lic-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 0 10px;padding:8px 12px;border-radius:12px;background:rgba(255,210,63,.12);border:1px solid rgba(255,210,63,.5);font-weight:700}'
+'.lic-bar.on{background:rgba(46,204,113,.14);border-color:rgba(46,204,113,.6)}'
+'.lic-bar button{font:inherit;font-weight:800;border:0;border-radius:10px;padding:6px 12px;background:#FFD23F;color:#1b1b3a;cursor:pointer}';
function css(){if(document.getElementById('licCss'))return;var s=document.createElement('style');s.id='licCss';s.textContent=CSS;document.head.appendChild(s)}
function contactHTML(){
 var a='';
 if(CFG.phone){var z=CFG.phone.replace(/\D/g,'');a+='<a href="https://zalo.me/'+z+'" target="_blank" rel="noopener"><i>💬</i>Zalo: '+esc(CFG.phone)+'</a><a href="tel:'+z+'"><i>📞</i>Gọi: '+esc(CFG.phone)+'</a>'}
 else a+='<span><i>💬</i>Zalo: (đang cập nhật)</span><span><i>📞</i>Điện thoại: (đang cập nhật)</span>';
 a+=CFG.email?'<a href="mailto:'+esc(CFG.email)+'?subject='+encodeURIComponent('Mua mã bản quyền Đấu trường Tri thức')+'"><i>✉️</i>'+esc(CFG.email)+'</a>':'';
 a+=CFG.messenger?'<a href="'+esc(CFG.messenger)+'" target="_blank" rel="noopener"><i>💙</i>Nhắn Messenger</a>':'<span><i>💙</i>Messenger: (đang cập nhật)</span>';
 if(CFG.facebook)a+='<a href="'+esc(CFG.facebook)+'" target="_blank" rel="noopener"><i>📘</i>Facebook: Lê Dũng</a>';
 return a;
}
function wall(opt){
 opt=opt||{};
 if(shown)return;shown=true;css();
 try{if(window.DTKAPI&&DTKAPI.stopAll&&!opt.manual)DTKAPI.stopAll()}catch(e){}
 if(window.SND&&SND.bedOff)SND.bedOff();
 var o=document.createElement('div');o.className='lic-ov';o.id='licWall';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','licT');
 o.innerHTML='<div class="lic">'
  +'<button class="lic-x" data-lic="close" aria-label="Đóng">✕</button>'
  +'<h2 id="licT">🔒 Cần mã bản quyền để chơi tiếp</h2>'
  +'<p class="sub">'+(opt.manual?'Nhập mã bản quyền để dùng đầy đủ tất cả trò chơi và câu hỏi.':'Bạn đã dùng hết <b>'+CFG.free+' câu chơi thử</b> của trò chơi này. Nhập mã bản quyền để mở khoá toàn bộ trò chơi và câu hỏi.')+'</p>'
  +'<div class="lic-in"><input id="licCode" placeholder="DTK-XXXX-XXXX" maxlength="16" autocomplete="off" spellcheck="false" aria-label="Mã bản quyền"><button data-lic="act">🔓 Kích hoạt</button></div>'
  +'<p class="lic-msg" id="licMsg" role="status"></p>'
  +'<div class="lic-grid"><div class="lic-qr"><img src="'+esc(CFG.qr)+'" alt="Mã QR chuyển khoản BIDV '+esc(CFG.acc)+'">Quét mã bằng ứng dụng ngân hàng</div><div>'
  +'<div class="lic-box"><h3>💰 Giá mã bản quyền</h3><div class="lic-price">'+CFG.price.map(function(p){return '<span>'+p[0]+'<b>'+money(p[1])+'</b></span>'}).join('')+'</div></div>'
  +'<div class="lic-box"><h3>🏦 Chuyển khoản</h3>'
  +'<div class="lic-row"><span>Số tài khoản: <b id="licAcc">'+esc(CFG.acc)+'</b></span><button class="lic-cp" data-lic="copy" data-v="'+esc(CFG.acc)+'">Sao chép</button></div>'
  +'<div>Chủ tài khoản: <b>'+esc(CFG.owner)+'</b></div><div>'+esc(CFG.bank)+'</div></div>'
  +'</div></div>'
  +'<div class="lic-box"><h3>📝 Cách mua mã</h3>'
  +'<div>Ghi <b>nội dung chuyển khoản</b> (hoặc soạn tin nhắn gửi qua Zalo, Messenger, email) theo mẫu:</div>'
  +'<div class="lic-sms">TEN_SDT_SO LUONG MA</div>'
  +'<div>Ví dụ: <span class="lic-sms">NGUYEN VAN A 09XXXX 2</span> &nbsp;(tên Nguyễn Văn A, số điện thoại 09XXXX, mua 2 mã)</div>'
  +'<div style="margin-top:4px">Sau khi nhận được tiền, thầy sẽ gửi mã qua số điện thoại / Zalo của bạn.</div></div>'
  +'<div class="lic-box"><h3>📇 Liên hệ</h3><div class="lic-ct">'+contactHTML()+'</div></div>'
  +'<div class="lic-warn">⚠️ <b>Lưu ý quan trọng</b><ul>'
  +'<li>Mỗi mã chỉ <b>kích hoạt được 1 lần</b>, trên <b>1 thiết bị</b> (1 máy tính hoặc 1 điện thoại). Kích hoạt xong mã hết hiệu lực, không dùng lại cho máy khác.</li>'
  +'<li><b>Không xoá dữ liệu trang web</b> (lịch sử duyệt web, cookie, dữ liệu trang) và không dùng chế độ ẩn danh, vì sẽ mất bản quyền đã kích hoạt.</li>'
  +'<li>Nên kích hoạt trên đúng máy, đúng trình duyệt thường dùng để dạy học.</li></ul></div>'
  +'<p class="lic-dev">Mã thiết bị của bạn: <b>'+dev()+'</b> (gửi kèm khi cần hỗ trợ)</p>'
  +'<div style="text-align:center;margin-top:6px"><button class="b" data-lic="close" style="background:rgba(255,255,255,.15);color:#fff">'+(opt.manual?'Đóng':'Để sau – về sảnh chờ')+'</button></div>'
  +'</div>';
 o.__manual=!!opt.manual;
 document.body.appendChild(o);
 var inp=o.querySelector('#licCode');
 inp.addEventListener('keydown',function(e){if(e.key=='Enter')activate()});
 setTimeout(function(){try{inp.focus()}catch(e){}},50);
}
function close(){
 var o=document.getElementById('licWall');if(!o)return;var manual=o.__manual;o.remove();shown=false;
 if(!manual&&window.DTKAPI&&DTKAPI.menu){try{DTKAPI.menu()}catch(e){}}
 else if(window.DTKAPI&&DTKAPI.menu&&document.querySelector('.lic-bar')){try{DTKAPI.menu()}catch(e){}}
}
function msg(t,c){var m=document.getElementById('licMsg');if(m){m.className='lic-msg '+(c||'');m.textContent=t}}
function activate(){
 var inp=document.getElementById('licCode');if(!inp)return;
 var c=norm(inp.value);if(!c){msg('Mã gồm 8 kí tự, dạng DTK-XXXX-XXXX. Bạn kiểm tra lại nhé.','bad');return}
 inp.value=c;msg('⏳ Đang kiểm tra mã…');
 var btn=document.querySelector('[data-lic="act"]');if(btn)btn.disabled=true;
 call({a:'act',code:c,dev:dev(),ua:(navigator.userAgent||'').slice(0,120)}).then(function(r){
  if(btn)btn.disabled=false;
  if(r&&r.ok){save(KL,{c:c,d:dev(),t:Date.now(),k:Date.now()});reset();msg('✅ Kích hoạt thành công! Cảm ơn bạn đã sử dụng Đấu trường Tri thức.','ok');
   if(window.SND&&SND.win)SND.win();setTimeout(close,1800)}
  else msg('❌ '+((r&&r.msg)||'Mã không hợp lệ.'),'bad');
 }).catch(function(e){if(btn)btn.disabled=false;msg('❌ '+(e&&e.message&&/cài đặt/.test(e.message)?e.message:'Không kết nối được máy chủ mã. Bạn kiểm tra mạng Internet rồi thử lại.'),'bad')});
}
/* Thanh trạng thái bản quyền ở sảnh chờ */
function bar(){
 if(!on())return '';
 var L=lic();
 return L?'<div class="lic-bar on">🔓 Đã kích hoạt bản quyền · mã '+esc(L.c)+'</div>'
  :'<div class="lic-bar">🔑 Bản chơi thử: mỗi trò chơi trả lời được '+CFG.free+' câu.<button data-lic="open">Nhập mã bản quyền</button></div>';
}
/* Thỉnh thoảng hỏi lại máy chủ: mã bị thu hồi thì gỡ bản quyền trên máy này */
function recheck(){
 var L=lic();if(!L||!CFG.api||!navigator.onLine)return;
 if(Date.now()-(L.k||0)<3*864e5)return;
 call({a:'chk',code:L.c,dev:L.d}).then(function(r){if(!r)return;if(r.ok){L.k=Date.now();save(KL,L)}else if(r.revoked){try{localStorage.removeItem(KL)}catch(e){}}}).catch(function(){});
}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('[data-lic]');if(!b)return;
 var a=b.getAttribute('data-lic');
 if(a=='close'){e.preventDefault();close()}
 else if(a=='act'){e.preventDefault();activate()}
 else if(a=='open'){e.preventDefault();wall({manual:true})}
 else if(a=='copy'){e.preventDefault();var v=b.getAttribute('data-v');try{navigator.clipboard.writeText(v);b.textContent='✅ Đã chép'}catch(x){prompt('Sao chép:',v)}}
});
document.addEventListener('keydown',function(e){if(e.key=='Escape'&&document.getElementById('licWall'))close()});
setTimeout(recheck,4000);
window.DTKLIC={has:has,use:use,reset:reset,wall:wall,bar:bar,dev:dev,CFG:CFG};
})();
