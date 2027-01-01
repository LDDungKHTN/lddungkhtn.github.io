/* ===== PHÒNG CHƠI TRỰC TUYẾN – FIREBASE REALTIME DATABASE (room.js) =====
 * - Hỗ trợ tối đa 30 người chơi cùng lúc từ các máy khác mạng Wi-Fi / 4G / 5G.
 * - Yêu cầu MÃ KÍCH HOẠT RIÊNG (dạng ROOM-XXXX-XXXX-XXXX) để TẠO PHÒNG:
 *     + Hạn dùng 1 năm (365 ngày) tính từ lần kích hoạt đầu tiên.
 *     + Khoá chặt 1 thiết bị / 1 trình duyệt (ràng buộc deviceId qua Transaction trên Firebase).
 *     + Giới hạn tối đa 30 người / phòng.
 * - Người chơi vào bằng link mời (?phong=MÃ), mã QR hoặc mã 5 kí tự KHÔNG cần mã kích hoạt.
 * - Bảo mật: Chủ phòng giữ đáp án (chỉ gửi câu hỏi trước khi công bố), chấm điểm & xếp hạng trực tiếp.
 * - Cách dùng: dán cấu hình Firebase Realtime Database của anh vào FIREBASE_CFG bên dưới.
 */
(function(){
'use strict';
var A=window.DTKAPI;if(!A)return;

/* ===== CẤU HÌNH FIREBASE REALTIME DATABASE (DÁN THÔNG TIN DỰ ÁN CỦA ANH VÀO ĐÂY) ===== */
var FIREBASE_CFG={
  apiKey:'AIzaSyCVUfHsVmoJVp5DJKnjvWwcBh2TKMPV6wY',
  authDomain:'room-online-dttt.firebaseapp.com',
  databaseURL:'https://room-online-dttt-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId:'room-online-dttt'
};

var FB_APP_JS='https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
    FB_DB_JS='https://www.gstatic.com/firebasejs/10.14.1/firebase-database-compat.js',
    QRJS='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',
    MAXP=30,
    KEY_RE=/^ROOM-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/,
    DAY_MS=86400000,
    ROOM_TTL_MS=6*3600*1000,
    LS_KEY='dtk_room_lic',
    LS_DEV='dtk_room_dev',
    LS_PID='dtk_room_pid',
    LS_NAME='dtk_rmname';

var app=document.getElementById('app'),esc=A.esc;
function $(s){return document.querySelector(s)}
function $$(s){return [].slice.call(document.querySelectorAll(s))}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function del(k){try{localStorage.removeItem(k)}catch(e){}}
function snd(f,x){if(A.snd)A.snd(f,x)}
function loadJS(u,test){
  return new Promise(function(res,rej){
    if(test())return res();
    var ex=document.querySelector('script[src="'+u+'"]');
    if(ex){
      var t=0,iv=setInterval(function(){if(test()){clearInterval(iv);res()}else if(++t>120){clearInterval(iv);rej(new Error('lib'))}},100);
      return;
    }
    var s=document.createElement('script');s.src=u;
    s.onload=function(){test()?res():rej(new Error('lib'))};
    s.onerror=function(){rej(new Error('lib'))};
    document.head.appendChild(s);
  });
}
function code5(){var c='ABCDEFGHJKMNPQRSTUVWXYZ23456789',s='';for(var i=0;i<5;i++)s+=c.charAt(Math.floor(Math.random()*c.length));return s}
function link(code){return location.origin+location.pathname+'?phong='+code}
function randId(pfx){
  var hex='';
  try{
    var arr=new Uint8Array(12);
    crypto.getRandomValues(arr);
    for(var i=0;i<arr.length;i++)hex+=('0'+arr[i].toString(16)).slice(-2);
  }catch(e){
    hex=(Math.random().toString(16).slice(2)+Math.random().toString(16).slice(2)+Date.now().toString(16)).slice(0,24);
  }
  return pfx+hex;
}
function myDeviceId(){
  var id='';
  try{id=localStorage.getItem(LS_DEV)||''}catch(e){}
  if(!id||id.length<16){id=randId('dev_');try{localStorage.setItem(LS_DEV,id)}catch(e){}}
  return id;
}
function myPid(){
  var id='';
  try{id=localStorage.getItem(LS_PID)||''}catch(e){}
  if(!id||id.length<12){id=randId('p_');try{localStorage.setItem(LS_PID,id)}catch(e){}}
  return id;
}
function deviceLabel(){
  var ua=String(navigator.userAgent||'');
  var os=/Windows/i.test(ua)?'Windows':/Android/i.test(ua)?'Android':/iPhone|iPad|iPod/i.test(ua)?'iOS':/Mac/i.test(ua)?'macOS':/Linux/i.test(ua)?'Linux':'Thiết bị';
  var br=/Edg\//i.test(ua)?'Edge':/Chrome\//i.test(ua)?'Chrome':/Firefox\//i.test(ua)?'Firefox':/Safari\//i.test(ua)?'Safari':'Trình duyệt';
  return os+' · '+br;
}
function maskKey(k){
  k=String(k||'');
  var p=k.split('-');
  return p.length===4?(p[0]+'-'+p[1]+'-****-'+p[3]):k;
}
function normKey(k){return String(k||'').toUpperCase().replace(/[^A-Z0-9-]/g,'').trim()}
function fmtDate(ms){
  try{var d=new Date(ms);return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear()}catch(e){return ''}
}
function daysLeft(exp){return Math.max(0,Math.ceil((exp-serverNow())/DAY_MS))}

var COL=['c0','c1','c2','c3'],SHAPE=['▲','◆','●','■'];
/* Luật từng trò khi chơi trong phòng (đầy đủ 11 trò của Đấu trường Tri thức) */
var RG={
  mil:{ico:'💰',name:'Ai là triệu phú',types:['mc'],time:30,elim:true,d:'Câu trắc nghiệm từ dễ đến khó. Trả lời sai là bị loại, ai trụ lâu nhất và nhanh nhất thắng.'},
  flash:{ico:'⚡',name:'Nhanh như chớp',types:['tf','mc'],time:12,d:'Đúng/sai và trắc nghiệm. Ai trả lời đúng và nhanh nhất được nhiều điểm nhất.'},
  num:{ico:'🔢',name:'Giải mã con số',types:['num'],time:45,d:'Nhập đáp án là một con số. Đúng và nhanh được nhiều điểm.'},
  squid:{ico:'🌉',name:'Vượt cầu sinh tồn',types:['mc','tf'],time:25,elim:true,slabs:true,d:'Mỗi câu là một tầng đá trên vực sâu. Chọn sai là rơi. Ai leo cao nhất thắng.'},
  sack:{ico:'🦘',name:'Nhảy bao bố (2 đội)',types:['mc','tf'],time:30,team:true,d:'Chia 2 đội Xanh – Đỏ. Mỗi câu, đội có từ một nửa số bạn trả lời đúng được nhảy 1 bước.'},
  rescue:{ico:'🌊',name:'Giải cứu thú cưng',types:['mc','tf'],time:22,maxWrong:3,valves:true,d:'Trả lời đúng để mở van thoát nước, sai quá 3 câu nước ngập phòng là thất bại. Ai mở nhiều van nhất thắng.'},
  fruit:{ico:'🧺',name:'Hứng hoa quả',types:['mc','tf'],time:18,fruit:true,d:'Trả lời đúng để hứng quả ngọt, sai là rơi mất quả. Ai hứng được nhiều quả và nhanh nhất thắng.'},
  gold:{ico:'⛏️',name:'Đào vàng tri thức',types:['mc','tf'],time:25,maxRocks:3,gold:true,d:'Đúng hoá vàng (+1), đúng câu 4 sao hoá kim cương (+2), sai hoá đá (0). Gắp 3 viên đá là kiệt sức.'},
  kungfu:{ico:'🥋',name:'Kungfu tri thức',types:['mc','tf'],time:20,hpMax:10,hpDmg:2,kungfu:true,d:'Mỗi bạn có 10 HP. Đúng giữ máu và ghi điểm, sai bị mất 2 HP. Hết HP sẽ bị hạ gục.'},
  space:{ico:'🚀',name:'Bảo vệ Trái Đất',types:['mc','tf'],time:15,maxWrong:3,space:true,d:'Trả lời đúng để bắn tia laser bảo vệ Trái Đất. Sai quá 3 lần khiên vỡ và Trái Đất bị phá huỷ.'},
  godzilla:{ico:'🦖',name:'Đại chiến Godzilla',types:['mc','tf'],time:20,maxSteps:3,godzilla:true,d:'Trả lời đúng để bắn trúng quái vật. Sai 3 bước quái vật áp sát tấn công và bạn bị hạ.'}
};
function hasKO(g){return !!(g&&(g.elim||g.maxWrong||g.maxRocks||g.hpMax||g.maxSteps))}
function shieldsLeft(p,g){return Math.max(0,(g.maxWrong||3)-(Number(p.wrong)||0))}
function statusTag(p,g){
  if(g.valves)return '🔧 '+p.step+' · '+(p.alive?'💧 '+(p.wrong||0)+'/'+g.maxWrong:'🌊 Ngập');
  if(g.fruit)return '🧺 '+p.ok+' quả';
  if(g.gold)return '🪙 '+p.goldPts+' · '+(p.alive?'🪨 '+(p.rocks||0)+'/'+g.maxRocks:'😵 Kiệt');
  if(g.kungfu)return p.alive?'❤️ '+p.hp+'/'+g.hpMax:'🥊 KO';
  if(g.space)return '🎯 '+p.hits+' · '+(p.alive?'🛡️ '+shieldsLeft(p,g):'💥 Vỡ');
  if(g.godzilla)return '🎯 '+p.hits+' · '+(p.alive?'🦖 '+(p.wrong||0)+'/'+g.maxSteps:'🔥 Hạ');
  return p.score.toLocaleString('vi-VN');
}
function pHudBadge(m,g){
  if(!g)return '';
  if(g.valves)return '<span class="rm-gbadge water">🔧 '+m.step+' van · 💧 '+(m.wrong||0)+'/'+g.maxWrong+'</span>';
  if(g.fruit)return '<span class="rm-gbadge fruit">🧺 '+m.ok+' quả</span>';
  if(g.gold)return '<span class="rm-gbadge gold">🪙 '+m.goldPts+' · 🪨 '+(m.rocks||0)+'/'+g.maxRocks+'</span>';
  if(g.kungfu)return '<span class="rm-gbadge hp">❤️ '+m.hp+'/'+g.hpMax+' HP</span>';
  if(g.space)return '<span class="rm-gbadge space">🎯 '+m.hits+' · 🛡️ '+Math.max(0,g.maxWrong-(m.wrong||0))+'</span>';
  if(g.godzilla)return '<span class="rm-gbadge kaiju">🎯 '+m.hits+' phát · 🦖 '+(m.wrong||0)+'/'+g.maxSteps+'</span>';
  return '';
}

var R=null;             /* trạng thái phòng hiện tại */
var cfg={game:'flash',n:10};
var FB=null;            /* { app, db, ready } */
var serverOffset=0;
var licCache=null;      /* thông tin mã đã xác minh trên phiên này */

function serverNow(){return Date.now()+serverOffset}
function isConfigured(){
  return !!(FIREBASE_CFG&&FIREBASE_CFG.apiKey&&FIREBASE_CFG.databaseURL
    &&String(FIREBASE_CFG.apiKey).indexOf('DAN_API_KEY')<0
    &&String(FIREBASE_CFG.databaseURL).indexOf('TEN_DU_AN')<0);
}
function injectCss(){
  if($('#rmLicCss'))return;
  var s=document.createElement('style');s.id='rmLicCss';
  s.textContent='.rm-lic{margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(46,204,113,.14);border:1.5px solid rgba(46,204,113,.55);font-size:13.5px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}'
    +'.rm-lic b{color:#7DFFB0}'
    +'.rm-lic.warn{background:rgba(241,196,15,.14);border-color:rgba(241,196,15,.6)}.rm-lic.warn b{color:#FFE27A}'
    +'.rm-lic.err{background:rgba(231,76,60,.16);border-color:rgba(231,76,60,.65)}.rm-lic.err b{color:#FFB3A8}'
    +'.rm-keybox{max-width:520px;margin:0 auto}'
    +'.rm-keyin{width:100%;font-family:ui-monospace,Consolas,monospace;letter-spacing:1.2px;text-transform:uppercase;text-align:center;font-weight:700;font-size:17px!important}'
    +'.rm-cap{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;background:rgba(142,162,255,.18);border:1px solid rgba(142,162,255,.45);font-size:13px;font-weight:700}'
    +'.rm-cap.full{background:rgba(231,76,60,.25);border-color:#E74C3C;color:#FFB3A8}'
    +'.rm-err{color:#FFB3A8;font-weight:700;font-size:14px;margin:8px 0 0;min-height:20px}'
    +'.rm-cfgcode{text-align:left;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:10px;font-size:12px;overflow:auto;white-space:pre}'
    +'.rm-gbadge{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);margin:0 auto 8px}'
    +'.rm-gbadge.water{background:rgba(52,152,219,.22);border-color:rgba(93,173,226,.7);color:#B8E8FF}'
    +'.rm-gbadge.fruit{background:rgba(46,204,113,.22);border-color:rgba(125,255,176,.65);color:#C8FFE0}'
    +'.rm-gbadge.gold{background:rgba(241,196,15,.22);border-color:rgba(255,213,79,.75);color:#FFE89E}'
    +'.rm-gbadge.hp{background:rgba(231,76,60,.22);border-color:rgba(255,118,117,.7);color:#FFC4C0}'
    +'.rm-gbadge.space{background:rgba(108,92,231,.26);border-color:rgba(162,155,254,.75);color:#DCD8FF}'
    +'.rm-gbadge.kaiju{background:rgba(230,126,34,.26);border-color:rgba(255,169,77,.75);color:#FFD9B3}'
    +'.rm-gwrap{display:grid;place-items:center}'
    +'.rm-top div i,.rm-top div span,.rm-top div b{z-index:1}'
    +'.rm-top div u{z-index:0}'
    +'.rm-top .rm-tag{font-size:12.5px;white-space:nowrap;opacity:.95}'
    +'.rm-top.water u{background:linear-gradient(90deg,rgba(41,128,185,.35),rgba(72,201,176,.35))!important}'
    +'.rm-top.fruit u{background:linear-gradient(90deg,rgba(39,174,96,.35),rgba(168,224,99,.35))!important}'
    +'.rm-top.gold u{background:linear-gradient(90deg,rgba(243,156,18,.38),rgba(255,224,102,.32))!important}'
    +'.rm-top.hp u{background:linear-gradient(90deg,rgba(192,57,43,.38),rgba(255,118,117,.35))!important}'
    +'.rm-top.space u{background:linear-gradient(90deg,rgba(95,39,205,.42),rgba(72,219,251,.35))!important}'
    +'.rm-top.kaiju u{background:linear-gradient(90deg,rgba(211,84,0,.42),rgba(255,159,67,.35))!important}'
    +'.rm-hpbar{width:100%;max-width:340px;height:12px;border-radius:999px;background:rgba(0,0,0,.38);overflow:hidden;border:1px solid rgba(255,255,255,.25);margin:4px auto 10px}'
    +'.rm-hpbar i{display:block;height:100%;background:linear-gradient(90deg,#E74C3C,#F1C40F,#2ECC71);transition:width .35s}'
    +'.rm-stage{position:relative;height:178px;border-radius:16px;overflow:hidden;margin:0 0 10px;border:1.5px solid rgba(255,255,255,.22);box-shadow:inset 0 0 30px rgba(0,0,0,.35);user-select:none}'
    +'.rm-stage.sm{height:96px;margin:0 auto 10px;max-width:560px;border-radius:14px}'
    +'.rm-stage .st-lbl{position:absolute;left:10px;top:8px;z-index:5;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:800;background:rgba(0,0,0,.48);border:1px solid rgba(255,255,255,.22);color:#fff}'
    +'.rm-stage .st-lbl.r{left:auto;right:10px}'
    +'@keyframes rmBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-8px) rotate(3deg)}}'
    +'@keyframes rmWave{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}'
    +'@keyframes rmBubble{0%{transform:translateY(0) scale(.6);opacity:0}25%{opacity:.8}100%{transform:translateY(-110px) scale(1.1);opacity:0}}'
    +'@keyframes rmSpin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}'
    +'@keyframes rmFall{0%{transform:translateY(-28px) rotate(0);opacity:0}12%{opacity:1}88%{opacity:1}100%{transform:translateY(175px) rotate(25deg);opacity:.1}}'
    +'@keyframes rmSlide{0%,100%{left:16%}50%{left:72%}}'
    +'@keyframes rmSwing{0%,100%{transform:rotate(-32deg)}50%{transform:rotate(32deg)}}'
    +'@keyframes rmPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.12);opacity:1}}'
    +'@keyframes rmLaser{0%,100%{opacity:.2;height:0}40%,65%{opacity:1;height:110px}}'
    +'@keyframes rmBreathe{0%,100%{transform:scale(var(--gz,1)) translateY(0)}50%{transform:scale(calc(var(--gz,1)*1.07)) translateY(-5px)}}'
    +'@keyframes rmShot{0%{left:18%;opacity:0;transform:scale(.6)}20%{opacity:1}80%{opacity:1}100%{left:72%;opacity:0;transform:scale(1.3)}}'
    +'@keyframes rmClash{0%,100%{transform:translate(-50%,-50%) scale(.7);opacity:.3}50%{transform:translate(-50%,-50%) scale(1.3);opacity:1}}'
    +'@keyframes rmTwinkle{0%,100%{opacity:.3}50%{opacity:1}}'
    +'.st-rescue{background:linear-gradient(180deg,#1B3B6F 0%,#2E6BA6 55%,#142850 100%)}'
    +'.st-rescue.danger{background:linear-gradient(180deg,#5C1A1B 0%,#8E2B2B 45%,#1A355E 100%)}'
    +'.st-rescue .rw-water{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(46,204,250,.78),rgba(0,119,182,.92));transition:height .55s ease;z-index:2}'
    +'.st-rescue .rw-wave{position:absolute;top:-14px;left:0;width:200%;height:20px;background:radial-gradient(ellipse at 25% 100%,rgba(144,224,239,.95) 0 38%,transparent 40%),radial-gradient(ellipse at 75% 100%,rgba(46,204,250,.95) 0 38%,transparent 40%);background-size:60px 20px;animation:rmWave 3.2s linear infinite}'
    +'.st-rescue .rw-pets{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(100% - 10px);display:flex;gap:14px;font-size:44px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35));animation:rmBob 2.2s ease-in-out infinite;z-index:3}'
    +'.rm-stage.sm.st-rescue .rw-pets{font-size:30px;gap:8px;bottom:calc(100% - 8px)}'
    +'.st-rescue .rw-valve{position:absolute;right:14px;bottom:14px;font-size:28px;z-index:4;animation:rmSpin 4.5s linear infinite;filter:drop-shadow(0 0 8px rgba(125,255,210,.7))}'
    +'.st-rescue .rw-bub{position:absolute;bottom:6px;width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.55);animation:rmBubble 3.2s ease-in infinite;z-index:3}'
    +'.st-fruit{background:linear-gradient(180deg,#1F5E4B 0%,#3FA34D 60%,#1B4332 100%)}'
    +'.st-fruit .fr-canopy{position:absolute;left:-10px;right:-10px;top:-14px;height:42px;background:radial-gradient(circle at 12% 30%,#2D6A4F 0 28px,transparent 30%),radial-gradient(circle at 35% 20%,#40916C 0 32px,transparent 34%),radial-gradient(circle at 60% 28%,#2D6A4F 0 34px,transparent 36%),radial-gradient(circle at 86% 22%,#40916C 0 32px,transparent 34%);z-index:3}'
    +'.st-fruit .fr-item{position:absolute;top:0;font-size:26px;animation:rmFall 3.4s linear infinite;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.3))}'
    +'.rm-stage.sm.st-fruit .fr-item{font-size:20px}'
    +'.st-fruit .fr-basket{position:absolute;bottom:6px;font-size:46px;z-index:4;animation:rmSlide 4.6s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(0,0,0,.4))}'
    +'.rm-stage.sm.st-fruit .fr-basket{font-size:32px;bottom:2px}'
    +'.st-gold{background:linear-gradient(180deg,#3E2723 0%,#5D4037 32%,#2E1B16 100%)}'
    +'.st-gold .gd-top{position:absolute;left:0;right:0;top:0;height:36px;background:linear-gradient(180deg,#6D4C41,#4E342E);border-bottom:3px solid #2C1B18;z-index:2}'
    +'.st-gold .gd-miner{position:absolute;left:50%;top:4px;transform:translateX(-50%);font-size:26px;z-index:4}'
    +'.st-gold .gd-cable{position:absolute;left:50%;top:32px;width:3px;height:86px;background:#FFE082;transform-origin:top center;animation:rmSwing 3.2s ease-in-out infinite;z-index:3}'
    +'.rm-stage.sm.st-gold .gd-cable{height:50px}'
    +'.st-gold .gd-cable::after{content:"🪝";position:absolute;left:-11px;bottom:-18px;font-size:22px}'
    +'.st-gold .gd-ore{position:absolute;font-size:28px;z-index:2;animation:rmPulse 2.4s ease-in-out infinite}'
    +'.rm-stage.sm.st-gold .gd-ore{font-size:20px}'
    +'.st-kungfu{background:linear-gradient(180deg,#6A1B1A 0%,#D84315 58%,#3E2723 58%,#211310 100%)}'
    +'.st-kungfu .kf-sun{position:absolute;left:50%;top:18%;transform:translateX(-50%);width:96px;height:96px;border-radius:50%;background:radial-gradient(circle,#FFE082,#FF8F00 70%,transparent 72%);opacity:.75}'
    +'.rm-stage.sm.st-kungfu .kf-sun{width:56px;height:56px;top:14%}'
    +'.st-kungfu .kf-f{position:absolute;bottom:22px;font-size:52px;z-index:3;filter:drop-shadow(0 8px 12px rgba(0,0,0,.5));animation:rmBob 1.7s ease-in-out infinite}'
    +'.st-kungfu .kf-f.l{left:18%}.st-kungfu .kf-f.r{right:18%;transform:scaleX(-1);animation-delay:-.8s}'
    +'.rm-stage.sm.st-kungfu .kf-f{font-size:32px;bottom:14px}'
    +'.st-kungfu .kf-clash{position:absolute;left:50%;top:56%;font-size:34px;z-index:4;animation:rmClash 1.6s ease-in-out infinite}'
    +'.st-kungfu .kf-bars{position:absolute;left:12px;right:12px;top:30px;display:flex;gap:14px;z-index:4}'
    +'.st-kungfu .kf-hp{flex:1;height:10px;border-radius:999px;background:rgba(0,0,0,.5);overflow:hidden;border:1px solid rgba(255,255,255,.35)}'
    +'.st-kungfu .kf-hp i{display:block;height:100%;background:linear-gradient(90deg,#FF5252,#FFD740,#69F0AE);transition:width .4s}'
    +'.st-space{background:radial-gradient(circle at 50% 85%,#1A237E 0%,#0B0F2E 58%,#040512 100%)}'
    +'.st-space .sp-star{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;animation:rmTwinkle 2.2s ease-in-out infinite}'
    +'.st-space .sp-earth{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);font-size:66px;z-index:3;filter:drop-shadow(0 0 18px rgba(72,219,251,.6))}'
    +'.rm-stage.sm.st-space .sp-earth{font-size:44px;bottom:-12px}'
    +'.st-space .sp-dome{position:absolute;left:50%;bottom:-22px;transform:translateX(-50%);width:112px;height:102px;border-radius:50%;border:3px solid rgba(72,219,251,.85);background:radial-gradient(circle,rgba(72,219,251,.14),rgba(72,219,251,.02));box-shadow:0 0 22px rgba(72,219,251,.45);z-index:2;animation:rmPulse 2.4s ease-in-out infinite}'
    +'.st-space .sp-dome.warn{border-color:#FF9F43;box-shadow:0 0 22px rgba(255,159,67,.65)}'
    +'.st-space .sp-dome.crit{border-color:#FF5252;box-shadow:0 0 24px rgba(255,82,82,.8)}'
    +'.rm-stage.sm.st-space .sp-dome{width:76px;height:70px;bottom:-18px}'
    +'.st-space .sp-ufo{position:absolute;top:24px;font-size:28px;z-index:3;animation:rmBob 2.6s ease-in-out infinite}'
    +'.st-space .sp-laser{position:absolute;left:50%;bottom:64px;width:4px;transform:translateX(-50%);background:linear-gradient(180deg,#00FFFF,#7C4DFF);box-shadow:0 0 12px #00FFFF;z-index:2;animation:rmLaser 2.1s ease-in-out infinite}'
    +'.st-kaiju{background:linear-gradient(180deg,#1F0A0A 0%,#4A1215 48%,#1B1429 100%)}'
    +'.st-kaiju .kz-city{position:absolute;left:0;right:0;bottom:0;height:42px;background:repeating-linear-gradient(90deg,#0C0914 0 22px,#140F20 22px 28px,#09060E 28px 54px,#191229 54px 66px);clip-path:polygon(0 45%,8% 45%,8% 15%,16% 15%,16% 52%,24% 52%,24% 0,34% 0,34% 40%,44% 40%,44% 20%,52% 20%,52% 55%,62% 55%,62% 8%,72% 8%,72% 45%,82% 45%,82% 24%,92% 24%,92% 50%,100% 50%,100% 100%,0 100%);z-index:2}'
    +'.st-kaiju .kz-boss{position:absolute;right:12%;bottom:24px;font-size:66px;transform-origin:bottom center;z-index:3;filter:drop-shadow(0 0 18px rgba(255,107,53,.65));animation:rmBreathe 2s ease-in-out infinite}'
    +'.rm-stage.sm.st-kaiju .kz-boss{font-size:44px;bottom:14px}'
    +'.st-kaiju .kz-hero{position:absolute;left:12%;bottom:24px;font-size:44px;z-index:3;filter:drop-shadow(0 0 12px rgba(0,229,255,.55))}'
    +'.rm-stage.sm.st-kaiju .kz-hero{font-size:30px;bottom:14px}'
    +'.st-kaiju .kz-shot{position:absolute;bottom:52px;font-size:24px;z-index:4;animation:rmShot 1.7s linear infinite}'
    +'.rm-stage.sm.st-kaiju .kz-shot{bottom:30px;font-size:18px}'
    +'.lb-tabs{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0 12px}'
    +'.lb-tab{padding:8px 14px;border-radius:999px;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-weight:700;cursor:pointer;font-size:14px;transition:.15s}'
    +'.lb-tab.on{background:linear-gradient(135deg,#FFC93C,#FF9F1C);color:#1B1460;border-color:#FFE58A;box-shadow:0 4px 14px rgba(255,201,60,.35)}'
    +'.lb-hero{margin:8px 0 12px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(255,201,60,.16),rgba(108,92,231,.22));border:1.5px solid rgba(255,201,60,.45);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}'
    +'.lb-hero b{color:#FFE27A}'
    +'.lb-hero small{display:block;opacity:.9;font-size:12.5px;margin-top:2px}'
    +'.lb-cd{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:10px;background:rgba(0,0,0,.32);border:1px solid rgba(255,201,60,.4);font-weight:800;font-size:13px;color:#FFE89E;white-space:nowrap}'
    +'.lb-cls{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:10px 0 12px}'
    +'.lb-c{padding:6px 11px;border-radius:10px;border:1.5px solid rgba(255,255,255,.22);background:rgba(255,255,255,.07);color:#fff;font-weight:700;font-size:13px;cursor:pointer}'
    +'.lb-c.on{background:#5C6BFF;border-color:#A5B4FF;color:#fff;box-shadow:0 3px 10px rgba(92,107,255,.4)}'
    +'.lb-mine{margin:10px 0;padding:10px 14px;border-radius:12px;background:rgba(46,204,113,.15);border:1.5px solid rgba(46,204,113,.55);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:14px}'
    +'.lb-mine b{color:#7DFFB0}'
    +'.lb-meta{display:block;font-size:11.5px;opacity:.78;font-weight:400}'
    +'.lb-list .board>div.me-row{background:rgba(255,201,60,.18);border:1.5px solid rgba(255,201,60,.65)}'
    +'.lb-hgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:12px}'
    +'.lb-hcard{padding:12px;border-radius:14px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,201,60,.35);text-align:center;position:relative;overflow:hidden}'
    +'.lb-hcard.me-cls{background:linear-gradient(155deg,rgba(255,201,60,.22),rgba(108,92,231,.25));border-color:#FFC93C;box-shadow:0 6px 18px rgba(255,201,60,.2)}'
    +'.lb-hcard.empty{opacity:.65;border-style:dashed;border-color:rgba(255,255,255,.25)}'
    +'.lb-hcard .hc-cls{display:inline-block;font-size:11.5px;font-weight:800;padding:2px 9px;border-radius:999px;background:rgba(255,201,60,.2);color:#FFE27A;margin-bottom:6px}'
    +'.lb-hcard .hc-av{font-size:34px;line-height:1.1;margin:4px 0}'
    +'.lb-hcard .hc-name{display:block;font-size:15.5px;font-weight:800;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    +'.lb-hcard .hc-xp{display:inline-block;margin-top:4px;font-size:13px;font-weight:800;color:#FFE27A}'
    +'.lb-hcard .hc-sub{display:block;font-size:11.5px;opacity:.75;margin-top:2px}'
    +'.lb-modal{position:fixed;inset:0;z-index:9850;background:rgba(8,4,30,.84);backdrop-filter:blur(6px);display:grid;place-items:center;padding:14px}'
    +'.lb-mbox{max-width:680px;width:100%;max-height:90vh;overflow:auto;background:linear-gradient(160deg,#231A75,#140E4A);border:2px solid #FFC93C;border-radius:22px;padding:20px 18px;box-shadow:0 20px 50px rgba(0,0,0,.6);text-align:center}'
    +'.lb-mbox h2{margin:6px 0 4px;color:#FFE27A;font-size:24px}'
    +'.lb-mbox .lb-hgrid{grid-template-columns:repeat(auto-fill,minmax(165px,1fr))}'
    +'.lb-sel{background:rgba(0,0,0,.35);color:#fff;border:1.5px solid rgba(255,201,60,.45);border-radius:10px;padding:6px 10px;font-weight:700;font-size:14px}';
  document.head.appendChild(s);
}

/* ================= HOẠT CẢNH SINH ĐỘNG CHO 6 TRÒ CHƠI MỚI ================= */
function gameStageHTML(g,ctx,compact){
  var cls='rm-stage'+(compact?' sm':'');
  if(g.valves){
    var w=Math.max(0,Math.min(g.maxWrong,Number(ctx.wrong)||0));
    var pct=Math.min(92,Math.round(22+w*(66/(g.maxWrong||3))));
    var danger=w>=g.maxWrong?' danger':'';
    var mood=w>=g.maxWrong?'😿 🐶':'🐱 🐶';
    return '<div class="'+cls+' st-rescue'+danger+'">'
      +'<span class="st-lbl">🔧 Van mở: '+(Number(ctx.valves)||0)+'</span>'
      +'<span class="st-lbl r">💧 Nước: '+w+'/'+g.maxWrong+'</span>'
      +'<div class="rw-water" style="height:'+pct+'%"><div class="rw-wave"></div><div class="rw-pets">'+mood+'</div>'
      +'<span class="rw-bub" style="left:18%;animation-delay:0s"></span><span class="rw-bub" style="left:46%;animation-delay:1.1s"></span><span class="rw-bub" style="left:72%;animation-delay:2.1s"></span></div>'
      +'<span class="rw-valve" aria-hidden="true">⚙️</span></div>';
  }
  if(g.fruit){
    return '<div class="'+cls+' st-fruit">'
      +'<span class="st-lbl">🧺 Quả đã hứng: '+(Number(ctx.fruits)||0)+'</span>'
      +'<div class="fr-canopy"></div>'
      +'<span class="fr-item" style="left:12%;animation-delay:0s">🍎</span>'
      +'<span class="fr-item" style="left:32%;animation-delay:.9s">🍊</span>'
      +'<span class="fr-item" style="left:52%;animation-delay:1.8s">🍓</span>'
      +'<span class="fr-item" style="left:70%;animation-delay:.4s">🥭</span>'
      +'<span class="fr-item" style="left:85%;animation-delay:1.3s">🍉</span>'
      +'<span class="fr-basket" aria-hidden="true">🧺</span></div>';
  }
  if(g.gold){
    return '<div class="'+cls+' st-gold">'
      +'<span class="st-lbl">🪙 Điểm vàng: '+(Number(ctx.goldPts)||0)+'</span>'
      +'<span class="st-lbl r">🪨 Đá: '+(Number(ctx.rocks)||0)+'/'+g.maxRocks+'</span>'
      +'<div class="gd-top"></div><span class="gd-miner" aria-hidden="true">👷</span><div class="gd-cable"></div>'
      +'<span class="gd-ore" style="left:14%;bottom:18px;animation-delay:0s">🪙</span>'
      +'<span class="gd-ore" style="left:32%;bottom:54px;animation-delay:.7s">💎</span>'
      +'<span class="gd-ore" style="left:66%;bottom:24px;animation-delay:1.2s">🪙</span>'
      +'<span class="gd-ore" style="left:82%;bottom:48px;animation-delay:.4s">🪨</span></div>';
  }
  if(g.kungfu){
    var hpMax=g.hpMax||10,hp=Math.max(0,Math.min(hpMax,ctx.hp!=null?Number(ctx.hp):hpMax));
    var hpPct=Math.round(hp*100/hpMax);
    var oppHp=ctx.oppHp!=null?Math.max(0,Math.min(hpMax,Number(ctx.oppHp))):hpMax;
    return '<div class="'+cls+' st-kungfu">'
      +'<span class="st-lbl">❤️ HP: '+hp+'/'+hpMax+'</span>'
      +'<span class="st-lbl r">🥋 Võ đài Kungfu</span>'
      +'<div class="kf-bars"><div class="kf-hp"><i style="width:'+hpPct+'%"></i></div><div class="kf-hp"><i style="width:'+Math.round(oppHp*100/hpMax)+'%"></i></div></div>'
      +'<div class="kf-sun"></div>'
      +'<span class="kf-f l" aria-hidden="true">🥋</span>'
      +'<span class="kf-clash" aria-hidden="true">💥</span>'
      +'<span class="kf-f r" aria-hidden="true">🥊</span></div>';
  }
  if(g.space){
    var sw=Math.max(0,Number(ctx.wrong)||0),sh=Math.max(0,(g.maxWrong||3)-sw);
    var dCls=sh<=1?' crit':sh===2?' warn':'';
    return '<div class="'+cls+' st-space">'
      +'<span class="st-lbl">🎯 Bắn trúng: '+(Number(ctx.hits)||0)+'</span>'
      +'<span class="st-lbl r">🛡️ Khiên: '+sh+'/'+g.maxWrong+'</span>'
      +'<span class="sp-star" style="left:14%;top:22%"></span><span class="sp-star" style="left:38%;top:14%;animation-delay:.6s"></span><span class="sp-star" style="left:64%;top:28%;animation-delay:1.1s"></span><span class="sp-star" style="left:82%;top:16%;animation-delay:.3s"></span>'
      +'<span class="sp-ufo" style="left:18%">👾</span><span class="sp-ufo" style="right:18%;animation-delay:-1s">☄️</span>'
      +'<div class="sp-laser"></div>'
      +'<div class="sp-dome'+dCls+'"></div>'
      +'<span class="sp-earth" aria-hidden="true">🌍</span></div>';
  }
  if(g.godzilla){
    var stp=Math.max(0,Math.min(g.maxSteps||3,Number(ctx.wrong)||0));
    var gzScale=(0.85+stp*0.18).toFixed(2);
    return '<div class="'+cls+' st-kaiju">'
      +'<span class="st-lbl">🎯 Bắn trúng: '+(Number(ctx.hits)||0)+'</span>'
      +'<span class="st-lbl r">⚠️ Bước địch: '+stp+'/'+g.maxSteps+'</span>'
      +'<div class="kz-city"></div>'
      +'<span class="kz-hero" aria-hidden="true">🤖</span>'
      +'<span class="kz-shot" aria-hidden="true">⚡</span>'
      +'<span class="kz-boss" style="--gz:'+gzScale+'" aria-hidden="true">🦖</span></div>';
  }
  return '';
}

/* ================= KẾT NỐI FIREBASE REALTIME DATABASE ================= */
function initFB(){
  if(FB&&FB.ready)return Promise.resolve(FB.db);
  if(!isConfigured())return Promise.reject(new Error('NOT_CONFIGURED'));
  return loadJS(FB_APP_JS,function(){return !!(window.firebase&&window.firebase.initializeApp)})
    .then(function(){return loadJS(FB_DB_JS,function(){return !!(window.firebase&&window.firebase.database)})})
    .then(function(){
      var fbApp;
      try{
        fbApp=(window.firebase.apps&&window.firebase.apps.length)?window.firebase.app('dtk-room'):null;
      }catch(e){fbApp=null}
      if(!fbApp){
        var exists=window.firebase.apps&&window.firebase.apps.length&&window.firebase.apps.some(function(x){return x.name==='dtk-room'});
        fbApp=exists?window.firebase.app('dtk-room'):window.firebase.initializeApp(FIREBASE_CFG,'dtk-room');
      }
      var db=fbApp.database();
      try{
        db.ref('.info/serverTimeOffset').on('value',function(sn){
          serverOffset=Number(sn.val())||0;
        });
      }catch(e){}
      FB={app:fbApp,db:db,ready:true};
      return db;
    });
}
function fbErrMsg(err){
  var m=String((err&&err.message)||err||'');
  if(m==='NOT_CONFIGURED')return 'Chủ web chưa dán cấu hình FIREBASE_CFG vào tệp room.js.';
  if(/permission_denied|PERMISSION_DENIED/i.test(m))return 'Firebase từ chối quyền truy cập. Kiểm tra lại Security Rules hoặc trạng thái mã kích hoạt.';
  if(m==='lib')return 'Không tải được thư viện Firebase. Kiểm tra kết nối Internet rồi thử lại.';
  return m||'Lỗi kết nối máy chủ phòng chơi.';
}

/* ================= QUẢN LÍ MÃ KÍCH HOẠT TẠO PHÒNG (1 NĂM · 1 THIẾT BỊ/TRÌNH DUYỆT · 30 NGƯỜI) ================= */
function savedKey(){
  var v=load(LS_KEY,null);
  return v&&v.key?v:null;
}
function verifyRoomKey(rawKey,isActivating){
  var key=normKey(rawKey||(savedKey()&&savedKey().key));
  if(!KEY_RE.test(key)){
    return Promise.resolve({ok:false,code:'FORMAT',msg:'Mã kích hoạt không đúng định dạng (ví dụ: ROOM-AB3K-7M2P-9X4Q).'});
  }
  var dev=myDeviceId(),info=deviceLabel();
  return initFB().then(function(db){
    var ref=db.ref('roomKeys/'+key);
    return ref.once('value').then(function(sn){
      if(!sn.exists()){
        if(!isActivating)del(LS_KEY);
        return {ok:false,code:'NOT_FOUND',msg:'Mã kích hoạt không tồn tại. Vui lòng kiểm tra lại.'};
      }
      var d=sn.val()||{};
      if(d.active===false){
        if(!isActivating)del(LS_KEY);
        return {ok:false,code:'REVOKED',msg:'Mã kích hoạt này đã bị khoá hoặc thu hồi.'};
      }
      var now=serverNow();
      var days=Number(d.days)||365;
      var maxP=Math.min(MAXP,Number(d.maxPlayers)||MAXP);
      if(d.deviceId){
        if(d.deviceId!==dev){
          if(!isActivating)del(LS_KEY);
          return {ok:false,code:'DEVICE',msg:'Mã này đã được kích hoạt trên 1 thiết bị / trình duyệt khác'+(d.deviceInfo?' ('+d.deviceInfo+')':'')+'. Mỗi mã chỉ dùng cho 1 thiết bị và 1 trình duyệt.'};
        }
        if(d.expiresAt&&now>=Number(d.expiresAt)){
          return {ok:false,code:'EXPIRED',msg:'Mã kích hoạt đã hết hạn ngày '+fmtDate(Number(d.expiresAt))+'. Hãy liên hệ để gia hạn.'};
        }
        var okObj={key:key,deviceId:dev,deviceInfo:d.deviceInfo||info,activatedAt:Number(d.activatedAt)||now,expiresAt:Number(d.expiresAt)||(now+days*DAY_MS),days:days,maxPlayers:maxP,note:d.note||''};
        save(LS_KEY,okObj);licCache=okObj;
        return {ok:true,lic:okObj};
      }
      /* Chưa kích hoạt: chỉ kích hoạt bằng transaction khi người dùng chủ động bấm Kích hoạt */
      if(!isActivating){
        return {ok:false,code:'UNACTIVATED',msg:'Vui lòng nhập và kích hoạt mã tạo phòng trước.'};
      }
      var txErr=null,claimed=null;
      return ref.transaction(function(cur){
        if(cur===null)return cur;
        if(cur.active===false){txErr='Mã kích hoạt này đã bị khoá hoặc thu hồi.';return;}
        if(cur.deviceId&&cur.deviceId!==dev){txErr='Mã này vừa được kích hoạt trên một thiết bị / trình duyệt khác.';return;}
        var t=serverNow(),dd=Number(cur.days)||365;
        if(cur.deviceId===dev){
          if(cur.expiresAt&&t>=Number(cur.expiresAt)){txErr='Mã kích hoạt đã hết hạn.';return;}
          claimed=cur;return cur;
        }
        var next={
          active:true,
          days:dd,
          maxPlayers:Math.min(MAXP,Number(cur.maxPlayers)||MAXP),
          deviceId:dev,
          deviceInfo:info,
          activatedAt:t,
          expiresAt:t+dd*DAY_MS
        };
        if(cur.note!=null)next.note=cur.note;
        claimed=next;
        return next;
      }).then(function(res){
        if(txErr)return {ok:false,code:'CONFLICT',msg:txErr};
        if(!res.committed||!claimed){
          return {ok:false,code:'CONFLICT',msg:'Không thể kích hoạt mã lúc này (có thể đã được dùng ở máy khác).'};
        }
        var snap=res.snapshot.val()||claimed;
        if(snap.deviceId!==dev){
          return {ok:false,code:'DEVICE',msg:'Mã này đã được kích hoạt trên thiết bị / trình duyệt khác.'};
        }
        var licObj={key:key,deviceId:dev,deviceInfo:snap.deviceInfo||info,activatedAt:Number(snap.activatedAt),expiresAt:Number(snap.expiresAt),days:Number(snap.days)||365,maxPlayers:Math.min(MAXP,Number(snap.maxPlayers)||MAXP),note:snap.note||''};
        save(LS_KEY,licObj);licCache=licObj;
        return {ok:true,lic:licObj,justActivated:true};
      });
    });
  }).catch(function(err){
    return {ok:false,code:'NET',msg:fbErrMsg(err)};
  });
}

function licBadgeHTML(lic){
  if(!lic)return '';
  var d=daysLeft(lic.expiresAt);
  var cls=d<=15?'rm-lic warn':'rm-lic';
  return '<div class="'+cls+'"><div><b>🔑 Mã tạo phòng đang hoạt động:</b> <code>'+esc(maskKey(lic.key))+'</code><br><small>Còn <b>'+d+' ngày</b> (hết hạn '+fmtDate(lic.expiresAt)+') · 1 thiết bị / 1 trình duyệt · Tối đa <b>'+lic.maxPlayers+' người/phòng</b></small></div><button class="btn ghost sm" data-act="rmkey">Đổi mã</button></div>';
}

/* ================= MÀN HÌNH CHƯA CẤU HÌNH FIREBASE ================= */
function showNotConfigured(){
  injectCss();A.setScreen('room');A.header();
  app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="room">◀ Quay lại</button><h2>⚙️ Chưa cấu hình Firebase</h2></div>'
  +'<section class="panel"><p>Tính năng <b>Phòng chơi trực tuyến (30 người khác mạng Wi-Fi)</b> cần dán cấu hình <b>Firebase Realtime Database</b> miễn phí vào đầu tệp <code>room.js</code>.</p>'
  +'<pre class="rm-cfgcode">var FIREBASE_CFG = {\n  apiKey: "...",\n  authDomain: "ten-du-an.firebaseapp.com",\n  databaseURL: "https://ten-du-an-default-rtdb.asia-southeast1.firebasedatabase.app",\n  projectId: "ten-du-an"\n};</pre>'
  +'<p class="muted small">Sau khi dán xong, tải lại <code>room.js</code> lên GitHub và nhấn Ctrl+F5. Anh có thể mở tệp <code>room-admin.html</code> để tạo mã kích hoạt 1 năm và lấy mẫu Firebase Security Rules.</p></section>';
}

/* ================= MÀN KÍCH HOẠT MÃ TẠO PHÒNG ================= */
function showKeyForm(errMsg,prefill){
  injectCss();A.setScreen('room');A.header();
  var g=A.st.g;
  app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="room">◀ Quay lại</button><h2>🔑 Kích hoạt quyền tạo phòng</h2></div>'
  +'<section class="panel rm-keybox">'
  +'<h3>Nhập mã tạo phòng trực tuyến</h3>'
  +'<p class="muted small">Mỗi mã kích hoạt có hạn dùng <b>1 năm (365 ngày)</b>, khoá theo <b>1 thiết bị và 1 trình duyệt</b>, cho phép tối đa <b>'+MAXP+' người chơi khác mạng Wi-Fi / 4G</b> vào cùng một phòng.<br><em>Lưu ý: Học sinh / người chơi chỉ cần bấm link mời hoặc nhập mã 5 kí tự để vào phòng, KHÔNG cần mã kích hoạt.</em></p>'
  +'<div class="row" style="margin-top:10px"><input id="rmkeyin" class="rm-keyin" maxlength="19" placeholder="ROOM-XXXX-XXXX-XXXX" value="'+esc(prefill||'')+'" autocomplete="off" autocapitalize="characters"></div>'
  +'<p class="rm-err" id="rmkeyerr">'+esc(errMsg||'')+'</p>'
  +'<div class="cta"><button class="btn big" data-act="rmkeyact" id="rmkeybtn">✅ Kích hoạt mã</button>'
  +(g?'<button class="btn ghost" data-act="room">Để sau</button>':'')+'</div>'
  +'</section>';
  var inp=$('#rmkeyin');if(inp&&!('ontouchstart' in window))inp.focus();
}
function activateKey(){
  var inp=$('#rmkeyin'),errEl=$('#rmkeyerr'),btn=$('#rmkeybtn');
  var raw=inp?inp.value:'';
  if(errEl)errEl.textContent='';
  if(!KEY_RE.test(normKey(raw))){
    if(errEl)errEl.textContent='Mã có dạng ROOM-XXXX-XXXX-XXXX (12 kí tự sau ROOM-).';
    return;
  }
  if(btn){btn.disabled=true;btn.textContent='⏳ Đang kiểm tra…'}
  verifyRoomKey(raw,true).then(function(res){
    if(btn){btn.disabled=false;btn.textContent='✅ Kích hoạt mã'}
    if(!res.ok){
      if(errEl)errEl.textContent=res.msg;
      snd('sad');
      return;
    }
    snd('win');
    hostSetup();
  });
}
function ensureHostKey(onOk){
  if(!isConfigured())return showNotConfigured();
  var sk=savedKey();
  if(!sk)return showKeyForm('');
  app.innerHTML='<p class="loading">🔐 Đang kiểm tra mã kích hoạt…</p>';
  verifyRoomKey(sk.key,false).then(function(res){
    if(!res.ok)return showKeyForm(res.msg,sk.key);
    onOk(res.lic);
  });
}

/* ================= MÀN CHÍNH CỦA PHÒNG ================= */
function roomHome(){
  injectCss();leave(true);A.stopAll();A.setScreen('room');A.header();
  var g=A.st.g,sk=savedKey();
  var licHtml='';
  if(!isConfigured()){
    licHtml='<div class="rm-lic err"><div><b>⚠️ Chưa cấu hình Firebase:</b> Dán <code>FIREBASE_CFG</code> vào đầu tệp <code>room.js</code> để bật phòng 30 người khác mạng.</div></div>';
  }else if(sk&&sk.expiresAt>Date.now()){
    licHtml=licBadgeHTML(sk);
  }
  app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="'+(g?'home':'grade')+'">◀ Quay lại</button><h2>🌐 Phòng chơi trực tuyến</h2></div>'
  +'<p class="muted">Mỗi bạn dùng điện thoại hoặc máy tính riêng (không cần cùng Wi-Fi / 4G), tối đa <b>'+MAXP+' người/phòng</b>.</p>'
  +licHtml
  +'<div class="rm-two">'
  +'<section class="panel"><h3>🎤 Tạo phòng (dành cho chủ phòng)</h3>'
  +(g?'<p>Cần <b>mã kích hoạt tạo phòng</b> (hạn 1 năm · 1 thiết bị / 1 trình duyệt · tối đa '+MAXP+' người). Chọn trò chơi, phạm vi câu hỏi '+A.glab(g)+', rồi chiếu mã hoặc gửi link cho cả lớp.</p><button class="btn big" data-act="rmnew">Tạo phòng '+A.glab(g)+'</button>'
    :'<p>Hãy chọn môn và lớp trước để lấy câu hỏi.</p><button class="btn" data-act="grade">Chọn lớp</button>')
  +'</section>'
  +'<section class="panel"><h3>🙋 Vào phòng (người chơi)</h3><p>Nhập mã phòng 5 kí tự do chủ phòng đọc, chiếu mã QR hoặc gửi đường link. <b>Không cần mã kích hoạt.</b></p><div class="row"><input id="jcode" maxlength="5" placeholder="Mã phòng" aria-label="Mã phòng" autocomplete="off" autocapitalize="characters"><button class="btn" data-act="rmjoin">Vào phòng</button></div></section>'
  +'</div>';
}

/* ================= CHỦ PHÒNG ================= */
function hostSetup(){
  injectCss();A.stopAll();A.setScreen('room');
  var keep=R&&R.role=='host';
  var lic=licCache||savedKey();
  app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="'+(keep?'rmlobby':'room')+'">◀ Quay lại</button><h2>🎤 '+(keep?'Ván mới – phòng '+R.code:'Tạo phòng '+A.glab(A.st.g))+'</h2></div>'
  +(lic?licBadgeHTML(lic):'')
  +'<section class="panel"><h3>① Trò chơi</h3><div class="games">'+Object.keys(RG).map(function(id){var x=RG[id];return '<button class="game'+(id==cfg.game?' on':'')+'" data-act="rmgame" data-v="'+id+'"><span class="gi">'+x.ico+'</span><b>'+x.name+'</b><small>'+x.d+'</small></button>'}).join('')+'</div></section>'
  +'<section class="panel"><h3>② Phạm vi câu hỏi</h3>'+A.scopeSelect()+'</section>'
  +'<section class="panel"><h3>③ Số câu</h3><div class="chips">'+[5,10,15,20].map(function(n){return '<button class="chip'+(cfg.n==n?' on':'')+'" data-act="rmn" data-v="'+n+'">'+n+' câu</button>'}).join('')+'</div></section>'
  +'<div class="cta sticky"><button class="btn big" data-act="rmopen">'+(keep?'▶ Về phòng chờ với trò này':'🌐 Mở phòng')+'</button></div>';
}
function buildQs(){
  var g=RG[cfg.game],P=A.pool().filter(function(q){return g.types.indexOf(q.t)>=0});
  if(P.length<3)return null;
  var qs=A.unclump(A.fresh(P).slice(0,Math.min(cfg.n,P.length)).sort(function(a,b){return a.l-b.l})).map(A.prep);
  var slabs=qs.map(function(q){
    if(!g.slabs)return null;
    if(q.t=='tf')return[{t:'Đúng',ok:q.a===true},{t:'Sai',ok:q.a===false}];
    var L=Math.max.apply(null,q.o.map(function(o){return o.length})),k=L>45?2:L>26?3:2+Math.floor(Math.random()*3);
    var bad=A.shuf(q.o.filter(function(x,i){return i!=q.a})).slice(0,k-1).map(function(x){return{t:x,ok:false}});
    return A.shuf([{t:q.o[q.a],ok:true}].concat(bad));
  });
  return {qs:qs,slabs:slabs};
}
function openRoom(){
  if(!buildQs())return alert('Phạm vi này chưa đủ câu hỏi cho trò '+RG[cfg.game].name+'. Hãy chọn phạm vi rộng hơn.');
  if(R&&R.role=='host'&&R.db&&R.roomRef){
    R.game=cfg.game;R.phase='lobby';
    R.roomRef.child('meta').update({
      game:R.game,
      gname:RG[R.game].name,
      n:cfg.n,
      phase:'lobby',
      i:-1,
      q:null,
      rev:null,
      top:null,
      win:'',
      updatedAt:serverNow()
    });
    return hostLobby();
  }
  ensureHostKey(function(lic){
    app.innerHTML='<p class="loading">⏳ Đang mở phòng trên máy chủ…</p>';
    initFB().then(function(db){tryOpen(db,lic,0)}).catch(function(err){netErr(fbErrMsg(err))});
  });
}
function tryOpen(db,lic,attempt){
  var code=code5(),ref=db.ref('rooms/'+code),now=serverNow();
  ref.child('meta').once('value').then(function(sn){
    var ex=sn.val();
    if(ex&&ex.phase!=='closed'&&(now-(Number(ex.updatedAt)||0)<ROOM_TTL_MS)){
      if(attempt<5)return tryOpen(db,lic,attempt+1);
      return netErr('Không tạo được mã phòng trống. Vui lòng thử lại.');
    }
    var meta={
      code:code,
      ownerKey:lic.key,
      ownerDev:myDeviceId(),
      grade:A.st.g,
      game:cfg.game,
      gname:RG[cfg.game].name,
      n:cfg.n,
      maxP:Math.min(MAXP,lic.maxPlayers||MAXP),
      phase:'lobby',
      why:'',
      i:-1,
      deadline:0,
      teams:{b:0,r:0},
      stepped:{b:0,r:0},
      win:'',
      createdAt:now,
      updatedAt:now
    };
    return ref.child('meta').set(meta).then(function(){
      /* Dọn dữ liệu cũ nếu mã phòng này từng dùng >6 giờ trước */
      ref.child('players').remove().catch(function(){});
      ref.child('answers').remove().catch(function(){});
      R={
        role:'host',code:code,db:db,roomRef:ref,lic:lic,
        maxP:meta.maxP,players:{},game:cfg.game,grade:A.st.g,
        phase:'lobby',i:-1,auto:true,ans:{},teams:{b:0,r:0}
      };
      bindHostPlayers(ref);
      hostLobby();
    });
  }).catch(function(err){netErr(fbErrMsg(err))});
}
function bindHostPlayers(ref){
  var pRef=ref.child('players');
  R.pRef=pRef;
  pRef.on('value',function(sn){
    if(!R||R.role!='host'||R.pRef!==pRef)return;
    var val=sn.val()||{},prev=R.players||{},next={};
    for(var pid in val){
      var row=val[pid]||{};
      var old=prev[pid]||{};
      next[pid]={
        pid:pid,
        n:row.n||old.n||'Bạn',
        e:row.e||old.e||'🙂',
        team:row.team||old.team||'b',
        on:!!row.on,
        alive:row.alive==null?(old.alive!=null?old.alive:(R.phase=='lobby'||!hasKO(RG[R.game]))):!!row.alive,
        score:Number(row.score!=null?row.score:old.score)||0,
        ok:Number(row.ok!=null?row.ok:old.ok)||0,
        step:Number(row.step!=null?row.step:old.step)||0,
        wrong:Number(row.wrong!=null?row.wrong:old.wrong)||0,
        hp:row.hp!=null?Number(row.hp):(old.hp!=null?Number(old.hp):(RG[R.game].hpMax||10)),
        rocks:Number(row.rocks!=null?row.rocks:old.rocks)||0,
        goldPts:Number(row.goldPts!=null?row.goldPts:old.goldPts)||0,
        hits:Number(row.hits!=null?row.hits:old.hits)||0,
        stk:Number(row.stk!=null?row.stk:old.stk)||0,
        best:Number(row.best!=null?row.best:old.best)||0,
        late:!!row.late,
        elimAt:row.elimAt!=null?row.elimAt:null,
        last:row.last||old.last||null
      };
    }
    R.players=next;
    refreshHost();
  });
}
function netErr(m){
  injectCss();A.setScreen('room');
  app.innerHTML='<section class="panel center"><div class="offic">📡</div><h2>Chưa kết nối được</h2><p>'+esc(m)+'</p><button class="btn" data-act="room">Quay lại</button></section>';
}
function plist(){return Object.keys(R.players).map(function(k){return R.players[k]})}
function onlineList(){return plist().filter(function(p){return p.on})}
function refreshHost(){
  if(!R||R.role!='host')return;
  if(R.phase=='lobby')return hostLobby();
  if(R.phase=='q'){var c=$('#rmcount');if(c)c.innerHTML=countHTML()}
}
function qrSvg(code){try{var q=qrcode(0,'M');q.addData(link(code));q.make();return q.createSvgTag({cellSize:5,margin:2,scalable:true})}catch(e){return ''}}
function hostLobby(){
  A.setScreen('room');R.phase='lobby';
  var g=RG[R.game],ps=onlineList();
  app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="rmclose">✕ Đóng phòng</button><h2>Phòng chờ · '+g.ico+' '+g.name+'</h2></div>'
  +'<div class="rm-lobby"><section class="panel rm-code"><small>Mã phòng</small><div class="rm-big">'+R.code+'</div><div class="rm-qr" id="rmqr"></div>'
  +'<p class="small">Vào <b>'+esc(location.host+location.pathname)+'</b> → nhập mã, hoặc quét mã QR.<br><span class="muted">Khác Wi-Fi / 4G vẫn vào được bình thường.</span></p><button class="btn ghost sm" data-act="rmcopy">📋 Chép đường link mời</button></section>'
  +'<section class="panel"><h3>👥 '+ps.length+'/'+R.maxP+' người đã vào <span class="rm-cap'+(ps.length>=R.maxP?' full':'')+'">'+(ps.length>=R.maxP?'ĐÃ ĐẦY':'Còn '+(R.maxP-ps.length)+' chỗ')+'</span>'+(g.team?' · bấm tên để đổi đội':'')+'</h3>'
  +(g.team?'<div class="rm-teams"><div class="tb"><b>ĐỘI XANH</b>'+chips(ps,'b')+'</div><div class="tr"><b>ĐỘI ĐỎ</b>'+chips(ps,'r')+'</div></div>':'<div class="chips">'+(chips(ps)||'<em class="muted">Đang chờ người chơi vào phòng…</em>')+'</div>')
  +'<p class="muted small">'+A.glab(R.grade)+' · '+esc(A.scopeInfo()?A.scopeInfo().name:'Tất cả các bài')+' · '+cfg.n+' câu</p>'
  +'<div class="cta"><button class="btn big" data-act="rmstart"'+(ps.length<(g.team?2:1)?' disabled':'')+'>▶ Bắt đầu</button><button class="btn ghost" data-act="rmsetup">Đổi trò / phạm vi</button></div></section></div>';
  loadJS(QRJS,function(){return !!window.qrcode}).then(function(){var el=$('#rmqr');if(el&&R&&R.phase=='lobby')el.innerHTML=qrSvg(R.code)}).catch(function(){});
}
function chips(ps,team){
  return ps.filter(function(p){return !team||p.team==team}).map(function(p){
    return '<button class="chip rm-p'+(team?' t'+team:'')+'" data-act="rmteam" data-v="'+esc(p.pid)+'">'+AVH(p.e)+' '+esc(p.n)+'</button>';
  }).join('');
}
function optsOf(i){var q=R.qs[i],s=R.slabs[i];return s?s.map(function(x){return x.t}):q.t=='mc'?q.o:q.t=='tf'?['Đúng','Sai']:null}
function startGame(){
  var b=buildQs();if(!b)return alert('Phạm vi này chưa đủ câu hỏi.');
  R.qs=b.qs;R.slabs=b.slabs;R.game=cfg.game;R.i=-1;R.teams={b:0,r:0};R.phase='start';
  var upd={};
  var g0=RG[cfg.game],hp0=g0.hpMax||10;
  for(var pid in R.players){
    var p=R.players[pid];
    if(!p.on){upd['players/'+pid]=null;delete R.players[pid];continue}
    p.score=0;p.ok=0;p.alive=true;p.step=0;p.wrong=0;p.hp=hp0;p.rocks=0;p.goldPts=0;p.hits=0;p.stk=0;p.best=0;p.late=false;p.elimAt=null;p.last=null;
    upd['players/'+pid+'/score']=0;
    upd['players/'+pid+'/ok']=0;
    upd['players/'+pid+'/alive']=true;
    upd['players/'+pid+'/step']=0;
    upd['players/'+pid+'/wrong']=0;
    upd['players/'+pid+'/hp']=hp0;
    upd['players/'+pid+'/rocks']=0;
    upd['players/'+pid+'/goldPts']=0;
    upd['players/'+pid+'/hits']=0;
    upd['players/'+pid+'/stk']=0;
    upd['players/'+pid+'/best']=0;
    upd['players/'+pid+'/late']=false;
    upd['players/'+pid+'/elimAt']=null;
    upd['players/'+pid+'/last']=null;
  }
  upd['answers']=null;
  upd['meta/game']=R.game;
  upd['meta/gname']=RG[R.game].name;
  upd['meta/n']=R.qs.length;
  upd['meta/phase']='start';
  upd['meta/i']=-1;
  upd['meta/teams']=R.teams;
  upd['meta/stepped']={b:0,r:0};
  upd['meta/win']='';
  upd['meta/q']=null;
  upd['meta/rev']=null;
  upd['meta/top']=null;
  upd['meta/updatedAt']=serverNow();
  R.roomRef.update(upd);
  snd('win');
  setTimeout(nextQ,1200);
  app.innerHTML='<section class="hero center"><h1 class="title sm">Chuẩn bị!</h1><p>'+RG[R.game].ico+' '+RG[R.game].name+' · '+R.qs.length+' câu</p></section>';
}
function unbindAns(){
  if(R&&R.aRef){try{R.aRef.off()}catch(e){}R.aRef=null}
}
function nextQ(){
  if(!R||R.role!='host')return;
  clearInterval(R.tm);clearTimeout(R.at);unbindAns();
  R.i++;
  var g=RG[R.game],alive=plist().filter(function(p){return p.alive});
  if(R.i>=R.qs.length||(hasKO(g)&&!alive.length))return endGame();
  R.phase='q';R.ans={};R.t0=serverNow();R.deadline=R.t0+g.time*1000;
  var q=R.qs[R.i],o=optsOf(R.i);
  /* Tuyệt đối KHÔNG gửi đáp án đúng xuống meta/q */
  var pubQ={
    i:R.i,n:R.qs.length,t:R.slabs[R.i]?'slab':q.t,
    c:q.c||'',l:q.l||1,q:q.q,im:q.im||'',o:o||null,
    en:q.en||0,s:q.s||'',lis:q.lis||0,ro:q.ro||0,
    time:g.time,deadline:R.deadline,game:R.game,teams:R.teams
  };
  R.roomRef.child('meta').update({
    phase:'q',i:R.i,deadline:R.deadline,q:pubQ,rev:null,updatedAt:R.t0
  });
  var aRef=R.roomRef.child('answers/'+R.i);
  R.aRef=aRef;
  var qi=R.i;
  aRef.on('child_added',function(sn){
    if(!R||R.role!='host'||R.phase!='q'||R.i!==qi)return;
    var pid=sn.key,v=sn.val();
    var p=R.players[pid];
    if(!p||!p.alive||R.ans[pid]||!v)return;
    R.ans[pid]={v:v.v,ms:Math.max(0,Math.min(g.time*1000,serverNow()-R.t0))};
    var c=$('#rmcount');if(c)c.innerHTML=countHTML();
    if(expect().every(function(x){return R.ans[x.pid]})){
      clearTimeout(R.at);R.at=setTimeout(reveal,450);
    }
  });
  hostQ();
  R.tm=setInterval(function(){
    var left=Math.max(0,(R.deadline-serverNow())/1000);
    A.setRing(left,g.time);
    if(left>0&&left<=5)snd('beat',left);
    if(left<=0)reveal();
  },150);
}
function expect(){return plist().filter(function(p){return p.on&&p.alive})}
function countHTML(){var e=expect(),a=e.filter(function(p){return R.ans[p.pid]}).length;return '<b>'+a+'</b>/'+e.length+' đã trả lời'}
function hostQ(){
  A.setScreen('play');
  var q=R.qs[R.i],g=RG[R.game],o=optsOf(R.i);
  var qv=o?Object.assign({},q,{o:o,t:R.slabs[R.i]?'mc':q.t,nol:1}):q;
  hostHTML(q,g,o,A.sayB?A.sayB(qv):'');
  if(A.sayAuto)A.sayAuto(qv);
}
function hostHTML(q,g,o,sayH){
  app.innerHTML='<div class="hud"><button class="btn ghost sm" data-act="rmclose" aria-label="Đóng phòng">✕</button><span class="gname">'+g.ico+' '+g.name+'</span><span class="qn">Câu '+(R.i+1)+'/'+R.qs.length+'</span><span class="turn">Phòng '+R.code+'</span><span class="scores" id="rmcount">'+countHTML()+'</span></div>'
  +'<div class="rm-host"><div class="qcard'+A.qClass(q)+'"><div class="qmeta"><span class="pill">'+esc(q.c)+'</span>'+sayH+A.stars(q.l)+'</div>'+A.ring()+'<p class="qtext">'+esc(q.q)+'</p>'+A.qImg(q)+'</div>'
  +(o?'<div class="rm-opts">'+o.map(function(t,j){return '<div class="rm-o '+COL[j%4]+'"><i>'+SHAPE[j%4]+'</i><span>'+esc(t)+'</span></div>'}).join('')+'</div>':'<div class="rm-numnote">🔢 Mỗi bạn nhập đáp án là một con số trên máy của mình.</div>')
  +'<div class="rm-side">'+board()+'</div>'
  +'<div class="cta"><button class="btn ghost" data-act="rmreveal">⏭ Kết thúc câu này</button></div></div>';
  A.setRing(g.time,g.time);
}
function judgeR(i,v){var q=R.qs[i],s=R.slabs[i];if(v==null)return false;if(s){var x=s[+v];return !!(x&&x.ok)}return A.judge(q,v)}
function rank(){
  var g=RG[R.game];
  return plist().sort(function(a,b){
    if(g.slabs||g.valves){if(b.step!=a.step)return b.step-a.step;if(b.alive!==a.alive)return b.alive?1:-1}
    if(g.gold){if(b.goldPts!=a.goldPts)return b.goldPts-a.goldPts}
    if(g.kungfu){if(b.hp!=a.hp)return b.hp-a.hp}
    if(g.space||g.godzilla){if(b.hits!=a.hits)return b.hits-a.hits;if(b.alive!==a.alive)return b.alive?1:-1}
    if(g.fruit){if(b.ok!=a.ok)return b.ok-a.ok}
    return b.score-a.score;
  });
}
function reveal(){
  if(!R||R.phase!='q')return;
  R.phase='rev';clearInterval(R.tm);clearTimeout(R.at);unbindAns();
  var g=RG[R.game],q=R.qs[R.i],T=g.time*1000,cnt={},tm={b:[0,0],r:[0,0]};
  var ps=plist();
  for(var idx=0;idx<ps.length;idx++){
    var p=ps[idx],a=R.ans[p.pid];
    p.last={ok:false,pts:0,ans:!!a,kind:'',ko:false};
    if(!p.alive)continue;
    if(a){var vk=String(a.v).replace(/[.#$\[\]\/]/g,'_');cnt[vk]=(cnt[vk]||0)+1}
    var ok=a?judgeR(R.i,a.v):false,fr=a?Math.max(0,1-a.ms/T):0,pts=0,kind='',ko=false;
    if(ok){
      p.ok++;p.stk++;if(p.stk>p.best)p.best=p.stk;
      if(R.game=='mil')pts=100*(R.i+1)+Math.round(200*fr);
      else if(R.game=='squid'){pts=100+Math.round(100*fr);p.step++}
      else if(R.game=='num')pts=600+Math.round(400*fr);
      else if(g.valves){pts=500+Math.round(300*fr);p.step++;kind='valve'}
      else if(g.fruit){pts=400+Math.round(300*fr)+(q.l>=4?100:0);kind='fruit'}
      else if(g.gold){
        var dia=q.l>=4;
        p.goldPts+=dia?2:1;
        pts=(dia?900:500)+Math.round(300*fr);
        kind=dia?'diamond':'gold';
      }else if(g.kungfu){pts=500+Math.round(300*fr);kind='strike'}
      else if(g.space){pts=500+Math.round(300*fr);p.hits++;kind='laser'}
      else if(g.godzilla){pts=500+Math.round(300*fr);p.hits++;kind='hit'}
      else pts=500+Math.round(500*fr);
    }else{
      p.stk=0;
      if(g.elim&&(p.on||a)){p.alive=false;p.elimAt=R.i;ko=true}
      else if(g.valves&&(p.on||a)){
        p.wrong=(Number(p.wrong)||0)+1;kind='water';
        if(p.wrong>g.maxWrong){p.alive=false;p.elimAt=R.i;ko=true}
      }else if(g.gold&&(p.on||a)){
        p.rocks=(Number(p.rocks)||0)+1;kind='rock';
        if(p.rocks>=g.maxRocks){p.alive=false;p.elimAt=R.i;ko=true}
      }else if(g.kungfu&&(p.on||a)){
        p.hp=Math.max(0,(Number(p.hp)||g.hpMax)-(g.hpDmg||2));kind='dmg';
        if(p.hp<=0){p.alive=false;p.elimAt=R.i;ko=true}
      }else if(g.space&&(p.on||a)){
        p.wrong=(Number(p.wrong)||0)+1;kind='attack';
        if(p.wrong>g.maxWrong){p.alive=false;p.elimAt=R.i;ko=true}
      }else if(g.godzilla&&(p.on||a)){
        p.wrong=(Number(p.wrong)||0)+1;kind='step';
        if(p.wrong>=g.maxSteps){p.alive=false;p.elimAt=R.i;ko=true}
      }else if(g.fruit){kind='miss'}
    }
    p.score+=pts;p.last={ok:ok,pts:pts,ans:!!a,kind:kind,ko:ko};
    if(g.team&&p.on){tm[p.team][0]++;if(ok)tm[p.team][1]++}
  }
  var stepped={b:0,r:0};
  if(g.team)['b','r'].forEach(function(t){if(tm[t][0]&&tm[t][1]*2>=tm[t][0]){R.teams[t]++;stepped[t]=1}});
  var rk=rank(),right=R.slabs[R.i]?R.slabs[R.i].filter(function(x){return x.ok})[0].t:A.ansText(q);
  var upd={};
  rk.forEach(function(p,i){
    p.rank=i+1;
    upd['players/'+p.pid+'/score']=p.score;
    upd['players/'+p.pid+'/ok']=p.ok;
    upd['players/'+p.pid+'/stk']=p.stk;
    upd['players/'+p.pid+'/best']=p.best;
    upd['players/'+p.pid+'/alive']=p.alive;
    upd['players/'+p.pid+'/step']=p.step;
    upd['players/'+p.pid+'/wrong']=p.wrong||0;
    upd['players/'+p.pid+'/hp']=p.hp!=null?p.hp:(g.hpMax||10);
    upd['players/'+p.pid+'/rocks']=p.rocks||0;
    upd['players/'+p.pid+'/goldPts']=p.goldPts||0;
    upd['players/'+p.pid+'/hits']=p.hits||0;
    upd['players/'+p.pid+'/rank']=p.rank;
    upd['players/'+p.pid+'/elimAt']=p.elimAt==null?null:p.elimAt;
    upd['players/'+p.pid+'/last']=p.last;
  });
  upd['meta/phase']='rev';
  upd['meta/teams']=R.teams;
  upd['meta/stepped']=stepped;
  upd['meta/rev']={i:R.i,right:right,e:q.e||'',cnt:cnt,total:rk.length,teams:R.teams,stepped:stepped,last:R.i+1>=R.qs.length};
  upd['meta/updatedAt']=serverNow();
  R.roomRef.update(upd);
  snd('ok');hostRev(cnt,right,stepped);
}
function hostRev(cnt,right,stepped){
  var q=R.qs[R.i],o=optsOf(R.i),g=RG[R.game],tot=0,k;for(k in cnt)tot+=cnt[k];
  var good=function(j){return R.slabs[R.i]?R.slabs[R.i][j].ok:q.t=='mc'?j==q.a:q.t=='tf'?(j==0)==q.a:false};
  var bars=o?o.map(function(t,j){var v=q.t=='tf'&&!R.slabs[R.i]?(j==0?'1':'0'):String(j),c=cnt[v]||0;return '<div class="rm-bar '+COL[j%4]+(good(j)?' good':'')+'"><i>'+SHAPE[j%4]+'</i><span>'+esc(t)+'</span><b>'+c+'</b><u style="width:'+(tot?Math.round(c*100/tot):0)+'%"></u></div>'}).join(''):'';
  app.innerHTML='<div class="hud"><button class="btn ghost sm" data-act="rmclose" aria-label="Đóng phòng">✕</button><span class="gname">'+g.ico+' '+g.name+'</span><span class="qn">Câu '+(R.i+1)+'/'+R.qs.length+'</span><span class="turn">Phòng '+R.code+'</span></div>'
  +'<div class="rm-host"><div class="qcard'+A.qClass(q)+'"><p class="qtext">'+esc(q.q)+'</p>'+A.qImg(q,'sm')+'<p class="rm-right">✔ Đáp án đúng: <b>'+esc(right)+'</b></p>'+(q.e?'<small class="rm-e">'+esc(q.e)+'</small>':'')+'</div>'
  +(bars?'<div class="rm-bars">'+bars+'</div>':'')
  +'<div class="rm-side">'+board(stepped)+'</div>'
  +'<div class="cta"><button class="btn big" data-act="rmnext">'+(R.i+1>=R.qs.length?'🏁 Xem kết quả':'Câu tiếp ▶')+'</button><button class="btn ghost sm" data-act="rmauto">'+(R.auto?'⏸ Dừng tự chuyển':'▶ Tự chuyển câu')+'</button><span class="muted small" id="rmcd"></span></div></div>';
  if(R.auto)autoNext(10);
}
function autoNext(s){
  clearInterval(R.cd);var t=s;
  R.cd=setInterval(function(){
    var el=$('#rmcd');if(!R||R.phase!='rev'||!R.auto||!el){clearInterval(R.cd);return}
    t--;el.textContent='Tự chuyển sau '+t+' giây';
    if(t<=0){clearInterval(R.cd);nextQ()}
  },1000);
}
function board(stepped){
  var g=RG[R.game],rk=rank();
  if(g.team){
    var lane=function(t){
      var mem=rk.filter(function(p){return p.team==t&&p.on}),st='';
      for(var i=1;i<=R.qs.length;i++)st+='<i></i>';
      return '<div class="rm-lane l'+t+'" style="--p:'+R.teams[t]+';--n:'+R.qs.length+'"><div class="rm-steps">'+st+'</div><div class="rm-mv'+(stepped&&stepped[t]?' hop':'')+'">'+(window.DTKSACK&&DTKSACK.face?DTKSACK.face(t,stepped&&stepped[t]?'happy':'idle'):'🦘')+'</div><b>'+(t=='b'?'XANH':'ĐỎ')+' · '+R.teams[t]+' bước</b><small>'+mem.map(function(p){return AVH(p.e)}).join('')+'</small></div>';
    };
    return '<div class="rm-lanes">'+lane('b')+lane('r')+'</div>';
  }
  if(g.slabs){
    return '<div class="rm-towers" style="--n:'+R.qs.length+'">'+rk.slice(0,30).map(function(p){return '<div class="tw'+(p.alive?'':' out')+'"><span style="bottom:calc('+p.step+' / var(--n) * 82%)">'+(p.alive?AVH(p.e,'idle','full'):'💥')+'</span><small>'+esc(p.n)+'</small></div>'}).join('')+'</div>';
  }
  var onRk=rk.filter(function(p){return p.on});
  var showRk=onRk.length?onRk:rk;
  var topP=showRk[0]||{};
  var secP=showRk[1]||topP;
  var stageCtx={
    valves:showRk.reduce(function(s,p){return s+(Number(p.step)||0)},0),
    wrong:showRk.length?Math.max.apply(null,showRk.map(function(p){return Number(p.wrong)||0})):0,
    fruits:showRk.reduce(function(s,p){return s+(Number(p.ok)||0)},0),
    goldPts:showRk.reduce(function(s,p){return s+(Number(p.goldPts)||0)},0),
    rocks:topP.rocks||0,
    hp:topP.hp!=null?topP.hp:(g.hpMax||10),
    oppHp:secP.hp!=null?secP.hp:(g.hpMax||10),
    hits:showRk.reduce(function(s,p){return s+(Number(p.hits)||0)},0)
  };
  var stage=gameStageHTML(g,stageCtx,false);
  var theme=g.valves?'water':g.fruit?'fruit':g.gold?'gold':g.kungfu?'hp':g.space?'space':g.godzilla?'kaiju':'';
  var valOf=function(p){
    return g.valves?p.step:g.fruit?p.ok:g.gold?p.goldPts:g.kungfu?p.hp:(g.space||g.godzilla)?p.hits:p.score;
  };
  var max=Math.max(1,g.kungfu?g.hpMax:(showRk.length?Math.max.apply(null,showRk.map(valOf)):1));
  var koLbl=g.valves?'Đang giải cứu':g.gold?'Còn sức đào':g.kungfu?'Còn đứng vững':g.space?'Trái Đất an toàn':g.godzilla?'Còn chiến đấu':'Còn trụ lại';
  return stage+(hasKO(g)?'<p class="rm-alive">'+koLbl+': <b>'+showRk.filter(function(p){return p.alive}).length+'</b>/'+showRk.length+'</p>':'')
    +'<div class="rm-top'+(theme?' '+theme:'')+'">'+showRk.slice(0,12).map(function(p,i){
      var pct=Math.max(0,Math.min(100,Math.round(valOf(p)*100/max)));
      return '<div class="'+(p.alive?'':'out')+'"><i>'+(i<3?['🥇','🥈','🥉'][i]:i+1)+'</i><span>'+AVH(p.e)+' '+esc(p.n)+'</span><b class="rm-tag">'+statusTag(p,g)+'</b><u style="width:'+pct+'%"></u></div>';
    }).join('')+'</div>';
}
function endGame(){
  R.phase='end';clearInterval(R.tm);clearInterval(R.cd);unbindAns();
  var g=RG[R.game],rk=rank(),win=g.team?(R.teams.b==R.teams.r?'':R.teams.b>R.teams.r?'b':'r'):'';
  var top=rk.slice(0,10).map(function(p){
    return{pid:p.pid,n:p.n,e:p.e,s:p.score,st:p.step,ok:p.ok,hp:p.hp,gp:p.goldPts,ht:p.hits,rk:p.rocks,wr:p.wrong,al:p.alive};
  });
  var upd={
    'meta/phase':'end',
    'meta/win':win,
    'meta/top':top,
    'meta/teams':R.teams,
    'meta/updatedAt':serverNow()
  };
  rk.forEach(function(p,i){upd['players/'+p.pid+'/rank']=i+1});
  R.roomRef.update(upd);
  A.setScreen('result');
  var pod=rk.slice(0,3);
  var subStat=function(p){
    if(g.slabs)return p.step+' tầng · ';
    if(g.valves)return p.step+' van · ';
    if(g.fruit)return p.ok+' quả · ';
    if(g.gold)return p.goldPts+' điểm vàng · ';
    if(g.kungfu)return p.hp+'/'+g.hpMax+' HP · ';
    if(g.space||g.godzilla)return p.hits+' phát trúng · ';
    return '';
  };
  app.innerHTML=A.confetti(30)+'<section class="hero center result"><div class="trophy">🏆</div><h1 class="title sm">'+(g.team?(win?(win=='b'?'ĐỘI XANH':'ĐỘI ĐỎ')+' CHIẾN THẮNG!':'Hai đội hoà nhau!'):'Kết quả phòng '+R.code)+'</h1><p>'+g.ico+' '+g.name+' · '+R.qs.length+' câu</p></section>'
  +'<div class="rm-podium">'+[1,0,2].map(function(i){var p=pod[i];return p?'<div class="pd p'+(i+1)+'"><span>'+AVH(p.e)+'</span><b>'+esc(p.n)+'</b><small>'+subStat(p)+p.score.toLocaleString('vi-VN')+' đ</small><div class="blk">'+(i+1)+'</div></div>':''}).join('')+'</div>'
  +'<div class="board">'+rk.map(function(p,i){return '<div><span>'+(i+1)+'. '+AVH(p.e)+' '+esc(p.n)+(g.team?' <small>'+(p.team=='b'?'Xanh':'Đỏ')+'</small>':'')+' <small>đúng '+p.ok+'/'+R.qs.length+'</small></span><b>'+statusTag(p,g)+'</b></div>'}).join('')+'</div>'
  +'<div class="cta"><button class="btn big" data-act="rmsetup">↻ Ván mới cùng phòng</button><button class="btn ghost" data-act="rmclose">Đóng phòng</button></div>';
  snd('win');
}
function closeRoom(){
  if(R&&R.role=='host'&&R.roomRef){
    try{
      R.roomRef.child('meta').update({phase:'closed',why:'Chủ phòng đã đóng phòng.',updatedAt:serverNow()});
      R.roomRef.child('answers').remove().catch(function(){});
    }catch(e){}
  }
  setTimeout(function(){leave(true)},250);
}

/* ================= NGƯỜI CHƠI (KHÔNG CẦN MÃ KÍCH HOẠT) ================= */
function joinForm(code){
  injectCss();leave(true);A.stopAll();A.setScreen('room');
  code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
  if(code.length!=5){alert('Mã phòng gồm 5 kí tự. Hãy kiểm tra lại.');return}
  var r=A.roster(),last=load(LS_NAME,null)||(r[0]?{n:r[0].n,e:r[0].e}:{n:'',e:A.AV[0]});
  app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="room">◀ Quay lại</button><h2>🙋 Vào phòng '+code+'</h2></div>'
  +'<section class="panel"><h3>Tên của bạn</h3><div class="row"><input id="rmname" maxlength="16" value="'+esc(last.n)+'" placeholder="Họ tên hoặc biệt danh" aria-label="Tên của bạn" autocomplete="off"></div>'
  +'<div class="avs">'+A.AV.map(function(e){return '<button class="av'+(e==last.e?' on':'')+'" data-act="rmav" data-v="'+e+'" aria-label="Chọn '+(window.AVNAME?AVNAME(e):e)+'">'+AVH(e)+'</button>'}).join('')+'</div>'
  +'<div class="cta"><button class="btn big" data-act="rmgo" data-v="'+code+'">Vào phòng ▶</button></div></section>';
  R={role:'join',code:code,e:last.e};
  var i=$('#rmname');if(i&&!i.value&&!('ontouchstart' in window))i.focus();
}
function connect(code,n,e){
  if(!isConfigured())return showNotConfigured();
  save(LS_NAME,{n:n,e:e});
  app.innerHTML='<section class="panel center"><div class="offic">🔌</div><h2>Đang vào phòng '+code+'…</h2><p class="muted">Nếu chờ quá lâu, hãy kiểm tra lại mã phòng hoặc kết nối mạng.</p></section>';
  initFB().then(function(db){
    var ref=db.ref('rooms/'+code),pid=myPid();
    ref.child('meta').once('value').then(function(ms){
      if(!ms.exists())return fail('Không tìm thấy phòng '+code+'. Kiểm tra lại mã phòng.');
      var meta=ms.val()||{};
      if(meta.phase==='closed'||(serverNow()-(Number(meta.updatedAt)||0)>ROOM_TTL_MS)){
        return fail('Phòng '+code+' đã đóng hoặc đã hết thời gian hoạt động.');
      }
      var maxP=Math.min(MAXP,Number(meta.maxP)||MAXP);
      return ref.child('players').once('value').then(function(ps){
        var all=ps.val()||{},existing=all[pid]||null;
        var activeNames={},onlineCnt=0,bCnt=0,rCnt=0;
        for(var k in all){
          var row=all[k]||{};
          if(k!==pid&&row.on){
            onlineCnt++;
            activeNames[String(row.n||'').toLowerCase()]=true;
            if(row.team==='b')bCnt++;else if(row.team==='r')rCnt++;
          }
        }
        if(!existing&&onlineCnt>=maxP){
          return fail('Phòng '+code+' đã đủ tối đa '+maxP+' người chơi.');
        }
        var finalName=n;
        if(!existing||existing.n!==n){
          var base=n,idx=2;
          while(activeNames[finalName.toLowerCase()]){finalName=base.slice(0,13)+' '+idx;idx++}
        }
        var g=RG[meta.game]||RG.flash;
        var pObj=existing?Object.assign({},existing,{n:finalName,e:e,on:true,lastSeen:serverNow()}):{
          n:finalName,e:e,
          team:bCnt<=rCnt?'b':'r',
          on:true,
          alive:meta.phase==='lobby'||!hasKO(g),
          late:meta.phase!=='lobby',
          score:0,ok:0,step:0,wrong:0,hp:g.hpMax||10,rocks:0,goldPts:0,hits:0,stk:0,best:0,rank:onlineCnt+1,
          joinedAt:serverNow(),lastSeen:serverNow()
        };
        return ref.child('players/'+pid).set(pObj).then(function(){
          try{ref.child('players/'+pid).onDisconnect().update({on:false,lastSeen:window.firebase.database.ServerValue.TIMESTAMP})}catch(x){}
          R={
            role:'player',code:code,pid:pid,n:finalName,e:e,
            db:db,roomRef:ref,metaRef:ref.child('meta'),pRef:ref.child('players'),meRef:ref.child('players/'+pid),
            phase:meta.phase==='lobby'?'lobby':'wait',
            game:meta.game,gname:meta.gname,team:pObj.team,score:pObj.score,
            players:[],lastRevI:-1,lastQI:-1,maxP:maxP,meta:meta,me:pObj
          };
          if(meta.grade)A.setG(meta.grade);
          bindPlayerListeners();
          if(meta.phase==='lobby'||meta.phase==='start')pLobby(R.players);
        });
      });
    }).catch(function(err){fail(fbErrMsg(err),true)});
  }).catch(function(err){fail(fbErrMsg(err),true)});
}
function bindPlayerListeners(){
  var me=R;
  me.pRef.on('value',function(sn){
    if(R!==me)return;
    var val=sn.val()||{},arr=[];
    for(var k in val){
      var row=val[k]||{};
      arr.push({pid:k,n:row.n||'Bạn',e:row.e||'🙂',team:row.team||'b',on:!!row.on});
      if(k===me.pid){me.me=row;me.team=row.team||me.team;me.score=Number(row.score)||0}
    }
    me.players=arr;
    if(me.phase==='lobby'||me.phase==='wait')pLobby(arr);
  });
  me.metaRef.on('value',function(sn){
    if(R!==me)return;
    if(!sn.exists()){
      return showClosed('Phòng đã đóng.');
    }
    var m=sn.val()||{};me.meta=m;
    me.game=m.game||me.game;me.gname=m.gname||me.gname;
    if(m.phase==='closed'){showClosed(m.why||'Chủ phòng đã đóng phòng.');return}
    if(m.phase==='lobby'){me.phase='lobby';me.lastQI=-1;me.lastRevI=-1;pLobby(me.players);return}
    if(m.phase==='start'){
      me.phase='start';me.score=0;me.lastQI=-1;me.lastRevI=-1;
      A.setScreen('play');
      app.innerHTML='<section class="hero center"><h1 class="title sm">Chuẩn bị!</h1><p>'+esc(m.gname||'')+' · '+m.n+' câu</p></section>';
      snd('tap');return;
    }
    if(m.phase==='q'&&m.q&&me.lastQI!==m.q.i){
      me.lastQI=m.q.i;
      /* kiểm tra máy này đã trả lời câu này chưa (trường hợp tải lại / rớt mạng vào lại) */
      me.roomRef.child('answers/'+m.q.i+'/'+me.pid).once('value').then(function(an){
        if(R!==me||!me.meta||me.meta.phase!=='q'||me.lastQI!==m.q.i)return;
        var gq=RG[m.q.game||me.game]||RG.flash;
        var mp=me.me||{alive:true,step:0,team:me.team};
        var msg=Object.assign({},m.q,{
          alive:mp.alive!==false,step:Number(mp.step)||0,ok:Number(mp.ok)||0,
          wrong:Number(mp.wrong)||0,hp:mp.hp!=null?Number(mp.hp):(gq.hpMax||10),
          rocks:Number(mp.rocks)||0,goldPts:Number(mp.goldPts)||0,hits:Number(mp.hits)||0,
          team:mp.team||me.team,answered:an.exists()
        });
        pQ(msg);
      });
      return;
    }
    if(m.phase==='rev'&&m.rev&&me.lastRevI!==m.rev.i){
      me.lastRevI=m.rev.i;
      /* chờ một chút để điểm cá nhân trong players/{pid} đồng bộ */
      me.meRef.once('value').then(function(ps){
        if(R!==me)return;
        var gr=RG[m.game||me.game]||RG.flash;
        var mp=ps.val()||me.me||{};me.me=mp;
        var last=mp.last||{ok:false,pts:0,ans:false,kind:'',ko:false};
        pRev({
          i:m.rev.i,ok:!!last.ok,pts:Number(last.pts)||0,ans:!!last.ans,
          kind:last.kind||'',ko:!!last.ko,
          score:Number(mp.score)||0,okCnt:Number(mp.ok)||0,rank:Number(mp.rank)||1,total:Number(m.rev.total)||me.players.length,
          alive:mp.alive!==false,step:Number(mp.step)||0,
          wrong:Number(mp.wrong)||0,hp:mp.hp!=null?Number(mp.hp):(gr.hpMax||10),
          rocks:Number(mp.rocks)||0,goldPts:Number(mp.goldPts)||0,hits:Number(mp.hits)||0,
          right:m.rev.right||'',e:m.rev.e||'',
          teams:m.rev.teams||m.teams||{b:0,r:0},stepped:m.rev.stepped||{},
          team:mp.team||me.team,last:!!m.rev.last
        });
      });
      return;
    }
    if(m.phase==='end'){
      me.meRef.once('value').then(function(ps){
        if(R!==me)return;
        var mp=ps.val()||me.me||{};me.me=mp;
        pEnd({
          rank:Number(mp.rank)||1,
          total:Math.max((m.top||[]).length,me.players.length),
          score:Number(mp.score)||0,
          ok:Number(mp.ok)||0,
          n:Number(m.n)||0,
          step:Number(mp.step)||0,
          wrong:Number(mp.wrong)||0,
          hp:mp.hp!=null?Number(mp.hp):((RG[m.game||me.game]||{}).hpMax||10),
          rocks:Number(mp.rocks)||0,
          goldPts:Number(mp.goldPts)||0,
          hits:Number(mp.hits)||0,
          best:Number(mp.best)||0,
          top:m.top||[],
          win:m.win||'',
          team:mp.team||me.team,
          teams:m.teams||{b:0,r:0},
          game:m.game||me.game
        });
      });
    }
  });
}
function showClosed(why){
  if(!R)return;
  var r=R;R=null;
  clearInterval(r.tm);
  try{if(r.metaRef)r.metaRef.off();if(r.pRef)r.pRef.off()}catch(e){}
  A.setScreen('room');
  app.innerHTML='<section class="panel center"><div class="offic">🚪</div><h2>Phòng đã đóng</h2><p>'+esc(why||'')+'</p><button class="btn" data-act="room">Về phòng chơi</button></section>';
}
function fail(m,retry){
  var r=R;A.setScreen('room');
  app.innerHTML='<section class="panel center"><div class="offic">📡</div><h2>Chưa vào được phòng</h2><p>'+esc(m)+'</p><div class="cta">'+(retry&&r?'<button class="btn" data-act="rmgo" data-v="'+r.code+'" data-n="1">↻ Vào lại</button>':'')+'<button class="btn ghost" data-act="room">Quay lại</button></div></section>';
  if(r){try{if(r.metaRef)r.metaRef.off();if(r.pRef)r.pRef.off()}catch(e){}}
}
function pLobby(ps){
  A.setScreen('room');
  var onPs=(ps||[]).filter(function(p){return p.on});
  app.innerHTML='<section class="hero center"><div class="eyebrow">Phòng '+R.code+' · '+onPs.length+'/'+(R.maxP||MAXP)+' người</div><h1 class="title sm">'+AVH(R.e)+' '+esc(R.n)+'</h1><p>Đã vào phòng! Trò chơi: <b>'+esc(R.gname||'')+'</b>'+(R.game=='sack'?' · Bạn ở <b class="'+(R.team=='b'?'tb':'tr')+'">'+(R.team=='b'?'ĐỘI XANH':'ĐỘI ĐỎ')+'</b>':'')+'</p><p class="muted">'+(R.phase=='wait'?'Trận đang diễn ra, bạn sẽ tham gia từ câu tiếp theo.':'Chờ chủ phòng bắt đầu…')+'</p></section>'
  +'<div class="chips center-chips">'+onPs.map(function(p){return '<span class="chip'+(p.pid==R.pid?' on':'')+'">'+AVH(p.e)+' '+esc(p.n)+'</span>'}).join('')+'</div>'
  +'<div class="cta"><button class="btn ghost sm" data-act="rmleave">Rời phòng</button></div>';
}
function pQ(m){
  R.q=m;R.phase='q';R.sent=!!m.answered;A.setScreen('play');
  var spect=!m.alive,o=m.o,body='';
  if(m.t=='slab'){
    body='<div class="sq-view rm-cliff"><div class="sq-sky"></div><div class="sq-cliff l"></div><div class="sq-cliff r"></div><div class="sq-pit"></div><div class="sq-mist"></div><div class="rm-slabrow sq-row cur" style="--H:110px">'+o.map(function(t,j){return '<button class="stone st'+(j%4)+'" style="--d:-'+(j*0.3)+'s" data-act="rmans" data-v="'+j+'"'+((spect||R.sent)?' disabled':'')+'><span>'+esc(t)+'</span></button>'}).join('')+'</div><div class="rm-me">'+AVH(R.e,'idle','full')+'<small>Tầng '+m.step+'</small></div></div>';
  }else if(m.t=='num'){
    body='<div class="numin"><input id="rmnum" inputmode="decimal" autocomplete="off" placeholder="Nhập một con số" aria-label="Đáp án"'+((spect||R.sent)?' disabled':'')+'><button class="btn" data-act="rmans" data-v="num"'+((spect||R.sent)?' disabled':'')+'>Chốt</button></div>';
  }else{
    var vals=m.t=='tf'?['1','0']:o.map(function(x,j){return String(j)});
    body='<div class="rm-ans'+(o.length==2?' two':'')+'">'+o.map(function(t,j){return '<button class="rm-a '+COL[j%4]+'" data-act="rmans" data-v="'+vals[j]+'"'+((spect||R.sent)?' disabled':'')+'><i>'+SHAPE[j%4]+'</i><span>'+esc(t)+'</span></button>'}).join('')+'</div>';
  }
  var g=RG[m.game||R.game]||RG.flash;
  var badge=pHudBadge(m,g);
  var spectMsg=g.valves?'🌊 Nước đã dâng ngập phòng – đang xem các bạn còn lại cứu hộ.'
    :g.gold?'😵 Thợ mỏ đã kiệt sức vì 3 viên đá – đang xem các bạn khác.'
    :g.kungfu?'🥊 Bạn đã hết HP – đang xem các bạn còn lại thi đấu.'
    :g.space?'💥 Trái Đất đã bị phá huỷ – đang xem các bạn khác bảo vệ.'
    :g.godzilla?'🔥 Quái vật đã hạ gục bạn – đang xem các bạn khác chiến đấu.'
    :'👀 Bạn đã bị loại – đang xem các bạn còn lại thi đấu.';
  var pStage=gameStageHTML(g,{
    valves:m.step,wrong:m.wrong,fruits:m.ok,goldPts:m.goldPts,rocks:m.rocks,hp:m.hp,hits:m.hits
  },true);
  app.innerHTML='<div class="hud"><span class="gname">'+esc(R.gname||'')+'</span><span class="qn">Câu '+(m.i+1)+'/'+m.n+'</span><span class="turn">'+AVH(R.e)+' '+esc(R.n)+'</span><span class="scores"><span class="sc">'+(R.score||0).toLocaleString('vi-VN')+'</span></span></div>'
  +pStage
  +(!pStage&&badge?'<div class="rm-gwrap">'+badge+'</div>':'')
  +(!pStage&&g.kungfu&&!spect?'<div class="rm-hpbar"><i style="width:'+Math.max(0,Math.round(m.hp*100/g.hpMax))+'%"></i></div>':'')
  +(spect?'<p class="rm-spect">'+spectMsg+'</p>':'')
  +'<div class="qcard'+A.qClass({q:m.q,o:o})+'"><div class="qmeta"><span class="pill">'+esc(m.c)+'</span>'+(A.sayB?A.sayB({q:m.q,t:m.t=='slab'?'mc':m.t,o:o,en:m.en,s:m.s,lis:m.lis,ro:m.ro,c:m.c,nol:1}):'')+A.stars(m.l)+'</div>'+A.ring()+'<p class="qtext">'+esc(m.q)+'</p>'+A.qImg(m)+'</div>'+body+'<div id="fb" class="fb" role="status"></div>';
  if(R.sent)pWait();
  clearInterval(R.tm);
  var totalTime=Number(m.time)||15,dl=Number(m.deadline)||(serverNow()+totalTime*1000);
  A.setRing(Math.max(0,(dl-serverNow())/1000),totalTime);
  R.tm=setInterval(function(){
    var left=Math.max(0,(dl-serverNow())/1000);
    A.setRing(left,totalTime);
    if(left>0&&left<=5&&!R.sent&&!spect)snd('beat',left);
    if(left<=0)clearInterval(R.tm);
  },150);
  if(m.t=='slab')fitStones();
}
function fitStones(){$$('.rm-slabrow .stone').forEach(function(b){var s=b.firstChild,fs=parseFloat(getComputedStyle(s).fontSize);while(fs>9&&(s.offsetHeight>b.clientHeight-8||s.scrollWidth>b.clientWidth-10)){fs-=0.5;s.style.fontSize=fs+'px'}})}
function pAnswer(v,btn){
  if(!R||R.role!='player'||R.phase!='q'||R.sent||!R.q||!R.q.alive)return;
  if(v=='num'){var x=$('#rmnum');if(!x||!x.value.trim())return;v=x.value.trim()}
  R.sent=true;R.mine=v;
  R.roomRef.child('answers/'+R.q.i+'/'+R.pid).set({v:String(v),at:serverNow()}).catch(function(){});
  $$('[data-act="rmans"]').forEach(function(b){b.disabled=true;if(b===btn)b.classList.add('picked')});
  snd('tap');pWait();
}
function pWait(){var f=$('#fb');if(f){f.className='fb';f.innerHTML='⏳ Đã chốt đáp án! Chờ các bạn khác…'}}
function pRev(m){
  clearInterval(R.tm);R.score=m.score;R.phase='rev';
  var g=RG[R.game]||RG.flash;
  var fell=!!(m.ko||(!m.ok&&!m.alive&&hasKO(g)&&R.q&&R.q.alive));
  A.setScreen('play');
  if(m.ok)snd('happy');else if(m.ans||fell)snd('sad');
  var sack=R.game=='sack';
  var ico=m.ok?(m.kind=='diamond'?'💎':m.kind=='gold'?'🪙':m.kind=='valve'?'🔧':m.kind=='fruit'?'🍎':m.kind=='strike'?'🥋':m.kind=='laser'?'🚀':m.kind=='hit'?'💥':'✅')
    :fell?(R.game=='squid'?'🪨':g.valves?'🌊':g.gold?'😵':g.kungfu?'🥊':g.space?'💥':g.godzilla?'🦖':'💥')
    :m.kind=='rock'?'🪨':m.ans?'❌':'⏰';
  var title=m.ok?(
      m.kind=='diamond'?'Kim cương! +2 điểm vàng (+'+m.pts+')'
      :m.kind=='gold'?'Đào trúng vàng! +1 (+'+m.pts+')'
      :m.kind=='valve'?'Mở được 1 van nước! +'+m.pts
      :m.kind=='fruit'?'Hứng trúng quả! +'+m.pts
      :m.kind=='strike'?'Tung chiêu trúng! +'+m.pts
      :m.kind=='laser'?'Bắn tia laser trúng! +'+m.pts
      :m.kind=='hit'?'Bắn trúng quái vật! +'+m.pts
      :'Chính xác! +'+m.pts
    ):fell?(
      R.game=='squid'?'Đá sụp, bạn rơi xuống vực!'
      :g.valves?'Nước ngập phòng, giải cứu thất bại!'
      :g.gold?'Gắp 3 viên đá, thợ mỏ kiệt sức!'
      :g.kungfu?'Hết HP, bạn đã bị hạ gục!'
      :g.space?'Trái Đất bị tấn công quá 3 lần!'
      :g.godzilla?'Quái vật áp sát 3 bước và tung đòn!'
      :'Bạn đã bị loại!'
    ):m.kind=='rock'?'Trúng đá rồi! ('+m.rocks+'/'+g.maxRocks+')'
    :m.kind=='water'?'Nước dâng thêm! ('+m.wrong+'/'+g.maxWrong+')'
    :m.kind=='dmg'?'Bị phản đòn -'+g.hpDmg+' HP!'
    :m.kind=='attack'?'Trái Đất bị tấn công! ('+m.wrong+'/'+g.maxWrong+')'
    :m.kind=='step'?'Quái vật tiến 1 bước! ('+m.wrong+'/'+g.maxSteps+')'
    :m.kind=='miss'?'Rơi mất quả rồi!'
    :m.ans?'Chưa đúng!':(R.q&&!R.q.alive?'Đang xem':'Hết giờ!');
  var extra='';
  if(R.game=='squid')extra='<span>Tầng<b>'+m.step+'</b></span>';
  else if(g.valves)extra='<span>Van mở<b>'+m.step+'</b></span><span>Lỗi<b>'+m.wrong+'/'+g.maxWrong+'</b></span>';
  else if(g.fruit)extra='<span>Quả hứng<b>'+m.okCnt+'</b></span>';
  else if(g.gold)extra='<span>Vàng<b>'+m.goldPts+'</b></span><span>Đá<b>'+m.rocks+'/'+g.maxRocks+'</b></span>';
  else if(g.kungfu)extra='<span>HP<b>'+m.hp+'/'+g.hpMax+'</b></span>';
  else if(g.space)extra='<span>Trúng<b>'+m.hits+'</b></span><span>Khiên<b>'+Math.max(0,g.maxWrong-m.wrong)+'</b></span>';
  else if(g.godzilla)extra='<span>Phát bắn<b>'+m.hits+'</b></span><span>Bước địch<b>'+m.wrong+'/'+g.maxSteps+'</b></span>';
  else if(sack)extra='<span class="tb">Xanh<b>'+m.teams.b+'</b></span><span class="tr">Đỏ<b>'+m.teams.r+'</b></span>';
  app.innerHTML='<section class="hero center result rm-rev '+(m.ok?'good':'bad')+'"><div class="trophy">'+ico+'</div>'
  +'<h1 class="title sm">'+title+'</h1>'
  +'<p>Đáp án đúng: <b>'+esc(m.right)+'</b></p>'+(m.e?'<p class="muted small">'+esc(m.e)+'</p>':'')
  +'<div class="rm-stat"><span>Điểm<b>'+m.score.toLocaleString('vi-VN')+'</b></span><span>Hạng<b>'+m.rank+'/'+m.total+'</b></span>'+extra+'</div>'
  +(sack&&m.stepped&&m.stepped[m.team]?'<p>🦘 Đội của bạn được nhảy một bước!</p>':'')
  +'<p class="muted">'+(m.last?'Chờ xem kết quả chung cuộc…':'Chờ câu tiếp theo…')+'</p></section>';
}
function pEnd(m){
  clearInterval(R.tm);R.phase='end';A.setScreen('result');
  var g=RG[m.game||R.game]||RG.flash;
  var won=m.game=='sack'?m.win==m.team:m.rank<=3;
  var res=A.award(R.n,{xp:m.ok*12+(m.rank==1?40:m.rank<=3?20:0),streak:m.best,badges:[]});
  var myLine='Bạn đúng '+m.ok+'/'+m.n+' câu · '+m.score.toLocaleString('vi-VN')+' điểm';
  if(g.valves)myLine='Mở được '+m.step+' van · '+m.score.toLocaleString('vi-VN')+' điểm';
  else if(g.fruit)myLine='Hứng được '+m.ok+'/'+m.n+' quả · '+m.score.toLocaleString('vi-VN')+' điểm';
  else if(g.gold)myLine='Đào được '+m.goldPts+' điểm vàng · '+m.score.toLocaleString('vi-VN')+' điểm';
  else if(g.kungfu)myLine='Còn '+m.hp+'/'+g.hpMax+' HP · '+m.score.toLocaleString('vi-VN')+' điểm';
  else if(g.space||g.godzilla)myLine='Bắn trúng '+m.hits+' phát · '+m.score.toLocaleString('vi-VN')+' điểm';
  var rowRight=function(p){
    if(g.valves)return '🔧 '+(p.st||0)+' van';
    if(g.fruit)return '🧺 '+(p.ok||0)+' quả';
    if(g.gold)return '🪙 '+(p.gp||0)+' đ';
    if(g.kungfu)return '❤️ '+(p.hp!=null?p.hp:g.hpMax)+' HP';
    if(g.space||g.godzilla)return '🎯 '+(p.ht||0)+' phát';
    return (p.s||0).toLocaleString('vi-VN');
  };
  app.innerHTML=(won?A.confetti(26):'')+'<section class="hero center result"><div class="trophy">'+(m.rank==1?'🥇':m.rank==2?'🥈':m.rank==3?'🥉':'🎯')+'</div>'
  +'<h1 class="title sm">'+(m.game=='sack'?(m.win?(m.win==m.team?'Đội bạn chiến thắng!':'Đội bạn thua sát nút!'):'Hai đội hoà!'):'Hạng '+m.rank+'/'+m.total)+'</h1>'
  +'<p>'+myLine+'</p></section>'
  +'<div class="rewards">'+A.rewardHTML(R.n,R.e,res)+'</div>'
  +'<div class="board">'+m.top.map(function(p,i){return '<div class="'+(p.pid==R.pid||p.n==R.n?'first':'')+'"><span>'+(i+1)+'. '+AVH(p.e)+' '+esc(p.n)+'</span><b>'+rowRight(p)+'</b></div>'}).join('')+'</div>'
  +'<p class="muted center">Chờ chủ phòng mở ván mới, hoặc rời phòng.</p><div class="cta"><button class="btn ghost" data-act="rmleave">Rời phòng</button></div>';
  if(won)snd('win');A.celebrate([res]);
  R.phase='lobby';
}

/* ================= RỜI PHÒNG ================= */
function leave(silent){
  if(!R)return;var r=R;R=null;
  clearInterval(r.tm);clearInterval(r.cd);clearTimeout(r.at);
  try{if(r.aRef)r.aRef.off()}catch(e){}
  try{if(r.pRef)r.pRef.off()}catch(e){}
  try{if(r.metaRef)r.metaRef.off()}catch(e){}
  try{
    if(r.role=='host'&&r.roomRef&&!silent){
      r.roomRef.child('meta').update({phase:'closed',why:'Chủ phòng đã đóng phòng.',updatedAt:serverNow()});
    }else if(r.role=='player'&&r.meRef){
      r.meRef.update({on:false,lastSeen:serverNow()});
      try{r.meRef.onDisconnect().cancel()}catch(x){}
    }
  }catch(e){}
}
function active(){return R&&(R.role=='host'||R.role=='player')&&R.phase!='closed'}

/* ================= BẢNG XẾP HẠNG ONLINE THEO THÁNG & VINH DANH TOP 1 ================= */
var VN_OFF=7*3600*1000,
    LB_START_MS=Date.UTC(2027,0,1,0,0,0)-VN_OFF, /* 00:00 ngày 01/01/2027 giờ Việt Nam */
    LS_LB_SNAP='dtk_lb_snap',
    LS_LB_ID='dtk_lb_me',
    LB_CLASSES=[1,2,3,4,5,6,7,8,9],
    LB_MAX_DELTA=250;

var lbState={tab:'month',cls:0,honorMonth:'',cdTimer:0,syncing:false,syncQueued:false,modalChecked:false};

function lbNow(){return window.DTK_LB_NOW!=null?Number(window.DTK_LB_NOW):serverNow()}
function vnParts(ms){
  var d=new Date(ms+VN_OFF);
  return {y:d.getUTCFullYear(),m:d.getUTCMonth()+1,day:d.getUTCDate(),h:d.getUTCHours(),min:d.getUTCMinutes(),sec:d.getUTCSeconds()};
}
function pad2(n){return n<10?'0'+n:String(n)}
function lbMonthKey(ms){
  var p=vnParts(ms==null?lbNow():ms);
  return p.y+'-'+pad2(p.m);
}
function lbPrevMonth(mk){
  var sp=String(mk||lbMonthKey()).split('-'),y=+sp[0]||2027,m=+sp[1]||1;
  m--;if(m<1){m=12;y--}
  return y+'-'+pad2(m);
}
function lbMonthLabel(mk){
  var sp=String(mk||'').split('-');
  return sp.length===2?('Tháng '+sp[1]+'/'+sp[0]):String(mk||'');
}
function lbNextResetMs(ms){
  var p=vnParts(ms==null?lbNow():ms);
  var ny=p.y,nm=p.m+1;if(nm>12){nm=1;ny++}
  return Date.UTC(ny,nm-1,1,0,0,0)-VN_OFF;
}
function lbDoneMonths(ms){
  var now=ms==null?lbNow():ms;
  if(now<LB_START_MS)return [];
  var cur=lbMonthKey(now),out=[],mk=lbPrevMonth(cur);
  while(mk>='2027-01'&&out.length<36){
    out.push(mk);
    mk=lbPrevMonth(mk);
  }
  return out;
}
function fmtCountdown(msLeft){
  if(msLeft<=0)return 'Đang chuyển tháng…';
  var s=Math.floor(msLeft/1000);
  var d=Math.floor(s/86400);s%=86400;
  var h=Math.floor(s/3600);s%=3600;
  var m=Math.floor(s/60);s%=60;
  if(d>0)return d+' ngày '+pad2(h)+'g '+pad2(m)+'p';
  return pad2(h)+':'+pad2(m)+':'+pad2(s);
}
function classNumOf(g){
  if(g==null||g==='')return 0;
  if(A.GR&&A.GR[g]&&A.GR[g].n)return Number(A.GR[g].n)||0;
  var m=String(g).match(/(\d+)/);
  var n=m?Number(m[1]):0;
  return n>=1&&n<=9?n:0;
}
function currentClassNum(){
  var n=classNumOf(A.st&&A.st.g);
  return n>=1&&n<=9?n:8;
}
function hashStr(s){
  s=String(s||'').toLowerCase().trim();
  var h=5381;
  for(var i=0;i<s.length;i++)h=((h<<5)+h)+s.charCodeAt(i)|0;
  return (h>>>0).toString(36);
}
function lbEntryId(name){
  return myPid()+'_'+hashStr(name);
}
function lbAvatarFor(name){
  var r=A.roster?A.roster():[];
  for(var i=0;i<r.length;i++){
    if(r[i]&&r[i].n===name&&r[i].e)return r[i].e;
  }
  var saved=load(LS_NAME,null);
  if(saved&&saved.e)return saved.e;
  return (A.AV&&A.AV[0])||'h1';
}
function lbActiveProfile(){
  var r=A.roster?A.roster():[];
  var nm=(r[0]&&r[0].n)||(load(LS_NAME,{})||{}).n||'';
  var av=(r[0]&&r[0].e)||(load(LS_NAME,{})||{}).e||((A.AV&&A.AV[0])||'h1');
  return {n:String(nm||'').trim(),e:av};
}
function readAllLocalProfs(){
  var out={};
  try{
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);
      if(!k||!/^kh.+_prof$/.test(k))continue;
      var gk=k.slice(2,-5);
      var obj=load(k,null);
      if(obj&&typeof obj==='object')out[k]={g:gk,cls:classNumOf(gk),data:obj};
    }
  }catch(e){}
  return out;
}
function snapshotProfs(mk){
  var all=readAllLocalProfs(),profs={};
  for(var k in all){
    var d=all[k].data,sub={};
    for(var n in d){
      if(d[n]&&typeof d[n]==='object')sub[n]={xp:Number(d[n].xp)||0,n:Number(d[n].n)||0};
    }
    profs[k]=sub;
  }
  var snap={month:mk,profs:profs};
  save(LS_LB_SNAP,snap);
  return snap;
}
function lbSyncPending(){
  var now=lbNow();
  if(now<LB_START_MS){
    /* Trước 01/01/2027: chỉ lưu mốc ban đầu, không ghi XP vào bảng Mùa 1 */
    snapshotProfs('PRE_2027');
    return Promise.resolve({skipped:'NOT_STARTED'});
  }
  var mk=lbMonthKey(now);
  var snap=load(LS_LB_SNAP,null);
  if(!snap||snap.month!==mk||!snap.profs){
    /* Vừa sang tháng mới (hoặc lần đầu dùng): chốt mốc hiện tại để tháng mới bắt đầu công bằng từ 0 */
    snapshotProfs(mk);
    return Promise.resolve({skipped:'RESET_BASELINE',month:mk});
  }
  if(!isConfigured())return Promise.resolve({skipped:'NOT_CONFIGURED'});
  if(lbState.syncing){lbState.syncQueued=true;return Promise.resolve({queued:true})}

  var all=readAllLocalProfs(),deltas=[];
  for(var k in all){
    var cls=all[k].cls;
    if(cls<1||cls>9)continue;
    var curMap=all[k].data,prevMap=snap.profs[k]||{};
    for(var name in curMap){
      var row=curMap[name];
      if(!row||typeof row!=='object')continue;
      var curXp=Number(row.xp)||0,curN=Number(row.n)||0;
      var prev=prevMap[name]||{xp:0,n:0};
      var dx=Math.round(curXp-(Number(prev.xp)||0));
      var dn=Math.max(0,curN-(Number(prev.n)||0));
      if(dx<=0)continue;
      var cleanName=String(name||'').trim().slice(0,24);
      if(!cleanName)continue;
      deltas.push({
        k:k,cls:cls,name:cleanName,rawName:name,
        dx:Math.min(LB_MAX_DELTA,dx),dn:Math.max(1,Math.min(20,dn||1)),
        newXp:curXp,newN:curN,e:lbAvatarFor(name)
      });
    }
  }
  if(!deltas.length)return Promise.resolve({synced:0,month:mk});

  lbState.syncing=true;
  var dev=myDeviceId();
  return initFB().then(function(db){
    var jobs=deltas.map(function(d){
      var eid=lbEntryId(d.name);
      var ref=db.ref('lb/'+mk+'/lop'+d.cls+'/'+eid);
      return ref.transaction(function(cur){
        var ts=serverNow();
        if(!cur){
          return {n:d.name,e:d.e,xp:d.dx,games:d.dn,dev:dev,updatedAt:ts};
        }
        if(cur.dev&&cur.dev!==dev)return;
        return {
          n:d.name,
          e:d.e||cur.e||'h1',
          xp:(Number(cur.xp)||0)+d.dx,
          games:(Number(cur.games)||0)+d.dn,
          dev:dev,
          updatedAt:ts
        };
      }).then(function(res){
        if(res&&res.committed){
          if(!snap.profs[d.k])snap.profs[d.k]={};
          snap.profs[d.k][d.rawName]={xp:d.newXp,n:d.newN};
          save(LS_LB_SNAP,snap);
          return true;
        }
        return false;
      }).catch(function(){return false});
    });
    return Promise.all(jobs).then(function(rs){
      lbState.syncing=false;
      var okCnt=rs.filter(Boolean).length;
      if(lbState.syncQueued){lbState.syncQueued=false;lbSyncPending()}
      return {synced:okCnt,month:mk};
    });
  }).catch(function(err){
    lbState.syncing=false;
    return {error:fbErrMsg(err)};
  });
}

function lbFetchClass(mk,cls){
  return initFB().then(function(db){
    return db.ref('lb/'+mk+'/lop'+cls).orderByChild('xp').limitToLast(30).once('value').then(function(sn){
      var val=sn.val()||{},rows=[];
      for(var id in val){
        var r=val[id]||{};
        rows.push({
          id:id,
          n:r.n||'Bạn',
          e:r.e||'h1',
          xp:Number(r.xp)||0,
          games:Number(r.games)||0,
          dev:r.dev||'',
          updatedAt:Number(r.updatedAt)||0
        });
      }
      rows.sort(function(a,b){
        if(b.xp!==a.xp)return b.xp-a.xp;
        if(b.games!==a.games)return b.games-a.games;
        return a.updatedAt-b.updatedAt;
      });
      return rows;
    });
  });
}
function lbFetchHonor(mk){
  return initFB().then(function(db){
    return db.ref('lb/'+mk).once('value').then(function(sn){
      var root=sn.val()||{},out=[];
      for(var i=0;i<LB_CLASSES.length;i++){
        var c=LB_CLASSES[i],node=root['lop'+c]||{},best=null;
        for(var id in node){
          var r=node[id]||{};
          var item={id:id,cls:c,n:r.n||'Bạn',e:r.e||'h1',xp:Number(r.xp)||0,games:Number(r.games)||0,updatedAt:Number(r.updatedAt)||0};
          if(!best||item.xp>best.xp||(item.xp===best.xp&&item.games>best.games)||(item.xp===best.xp&&item.games===best.games&&item.updatedAt<best.updatedAt)){
            best=item;
          }
        }
        out.push({cls:c,champ:best});
      }
      return out;
    });
  });
}
function honorCardsHTML(items,myCls){
  return '<div class="lb-hgrid">'+items.map(function(x){
    var isMy=x.cls===myCls;
    if(!x.champ){
      return '<div class="lb-hcard empty'+(isMy?' me-cls':'')+'"><span class="hc-cls">Lớp '+x.cls+'</span><div class="hc-av">🏆</div><span class="hc-name">Chưa có thí sinh</span><span class="hc-sub">Hãy tranh ngôi đầu!</span></div>';
    }
    var c=x.champ;
    return '<div class="lb-hcard'+(isMy?' me-cls':'')+'"><span class="hc-cls">👑 Quán quân Lớp '+x.cls+'</span><div class="hc-av">'+AVH(c.e)+'</div><span class="hc-name">'+esc(c.n)+'</span><span class="hc-xp">'+c.xp.toLocaleString('vi-VN')+' XP</span><span class="hc-sub">'+c.games+' lượt chơi</span></div>';
  }).join('')+'</div>';
}
function startLbCountdown(){
  clearInterval(lbState.cdTimer);
  var tick=function(){
    var el=$('#lbcd');if(!el){clearInterval(lbState.cdTimer);return}
    var now=lbNow();
    if(now<LB_START_MS){
      el.textContent='⏳ Mở sau: '+fmtCountdown(LB_START_MS-now);
    }else{
      el.textContent='🔄 Reset sau: '+fmtCountdown(lbNextResetMs(now)-now);
    }
  };
  tick();
  lbState.cdTimer=setInterval(tick,1000);
}
function lbRenameModal(){
  var prof=lbActiveProfile();
  var old=$('#lbren');if(old)old.remove();
  var o=document.createElement('div');o.id='lbren';o.className='lb-modal';
  o.innerHTML='<div class="lb-mbox" style="max-width:440px">'
    +'<h2>✏️ Thông tin bảng xếp hạng</h2>'
    +'<p class="muted small">Tên và avatar dùng khi hiển thị trong bảng xếp hạng online tháng.</p>'
    +'<div class="row" style="margin:12px 0"><input id="lbnm" maxlength="20" value="'+esc(prof.n)+'" placeholder="Nhập tên của bạn" autocomplete="off"></div>'
    +'<div class="avs" id="lbavs">'+A.AV.map(function(e){return '<button type="button" class="av'+(e===prof.e?' on':'')+'" data-lbav="'+e+'">'+AVH(e)+'</button>'}).join('')+'</div>'
    +'<div class="cta"><button class="btn big" type="button" id="lbsavenm">Lưu</button><button class="btn ghost" type="button" id="lbclosenm">Huỷ</button></div>'
    +'</div>';
  document.body.appendChild(o);
  var picked=prof.e;
  o.addEventListener('click',function(ev){
    var av=ev.target.closest?ev.target.closest('[data-lbav]'):null;
    if(av){picked=av.getAttribute('data-lbav');o.querySelectorAll('[data-lbav]').forEach(function(x){x.classList.toggle('on',x===av)});return}
    if(ev.target.id==='lbclosenm'||ev.target===o){o.remove();return}
    if(ev.target.id==='lbsavenm'){
      var nm=($('#lbnm')&&$('#lbnm').value||'').trim().slice(0,20);
      if(!nm)return;
      save(LS_NAME,{n:nm,e:picked});
      o.remove();
      openOnlineLB();
    }
  });
}
function openOnlineLB(tab){
  injectCss();A.stopAll();A.setScreen('lb');if(A.header)A.header();
  if(tab)lbState.tab=tab;
  if(!lbState.cls)lbState.cls=currentClassNum();
  var now=lbNow(),pre=now<LB_START_MS,mk=pre?'2027-01':lbMonthKey(now);
  var done=lbDoneMonths(now);
  if(!lbState.honorMonth||done.indexOf(lbState.honorMonth)<0)lbState.honorMonth=done[0]||'';
  var backAct=(A.st&&A.st.g)?'home':'grade';
  var prof=lbActiveProfile();
  var banner='<div class="lb-hero"><div>'
    +'<b>'+(pre?'🚀 Bảng xếp hạng Mùa 1 sắp khởi tranh!':'🏆 Bảng xếp hạng Online · '+lbMonthLabel(mk))+'</b>'
    +'<small>'+(pre?'Bắt đầu tính điểm từ <b>00:00 ngày 01/01/2027</b> (giờ Việt Nam). Top 1 mỗi lớp sẽ được vinh danh vào 01/02/2027!'
      :'Phân theo <b>Lớp 1 – Lớp 9</b> (cộng gộp XP mọi môn trong lớp). Tự động reset vào ngày 01 hằng tháng và vinh danh <b>Top 1</b>!')+'</small>'
    +'</div><span class="lb-cd" id="lbcd">…</span></div>';
  var tabs='<div class="lb-tabs">'
    +'<button type="button" class="lb-tab'+(lbState.tab==='month'?' on':'')+'" data-act="lbtab" data-v="month">🌐 Xếp hạng tháng</button>'
    +'<button type="button" class="lb-tab'+(lbState.tab==='honor'?' on':'')+'" data-act="lbtab" data-v="honor">👑 Vinh danh Top 1</button>'
    +'<button type="button" class="lb-tab'+(lbState.tab==='local'?' on':'')+'" data-act="lbtab" data-v="local">💻 Trên máy</button>'
    +'</div>';

  app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="'+backAct+'">◀ Quay lại</button><h2>🏆 Bảng vàng &amp; Xếp hạng</h2><button class="btn ghost sm" data-act="lbren">✏️ '+(prof.n?esc(prof.n):'Đặt tên')+'</button></div>'
    +banner+tabs+'<div id="lbbody"><p class="loading">⏳ Đang tải bảng xếp hạng…</p></div>';
  startLbCountdown();

  if(lbState.tab==='local'){
    clearInterval(lbState.cdTimer);
    var body=$('#lbbody');
    if(body){
      body.innerHTML='<div class="chips">'+['mil','flash','num'].map(function(id){return '<button class="chip'+(id==='mil'?' on':'')+'" data-act="lbloc" data-v="'+id+'">'+(RG[id]?RG[id].ico+' '+RG[id].name:id)+'</button>'}).join('')+'</div><div id="lblocbox"></div><p class="muted small center">Điểm lưu riêng trên máy này.</p>';
      renderLocalLB('mil');
    }
    return;
  }
  if(!isConfigured()){
    var b=$('#lbbody');
    if(b)b.innerHTML='<section class="panel center"><p><b>⚠️ Chưa cấu hình Firebase</b></p><p class="muted small">Chủ web cần dán <code>FIREBASE_CFG</code> vào đầu tệp <code>room.js</code> để bật bảng xếp hạng online theo tháng.</p></section>';
    return;
  }
  if(lbState.tab==='honor'){
    var bodyH=$('#lbbody');
    if(!done.length){
      if(bodyH)bodyH.innerHTML='<section class="panel center"><div class="offic">👑</div><h3>Chưa có kỳ vinh danh đầu tiên</h3><p class="muted">Mùa 1 bắt đầu từ <b>01/01/2027</b>. Những bạn xếp <b>Top 1</b> mỗi lớp (Lớp 1 – Lớp 9) sẽ được vinh danh vào ngày <b>01/02/2027</b> và ngày đầu tiên của các tháng tiếp theo!</p></section>';
      return;
    }
    var sel='<div class="row" style="justify-content:center;margin:8px 0"><select id="lbhm" class="lb-sel" aria-label="Chọn tháng vinh danh">'+done.map(function(m){return '<option value="'+m+'"'+(m===lbState.honorMonth?' selected':'')+'>'+lbMonthLabel(m)+'</option>'}).join('')+'</select></div>';
    if(bodyH)bodyH.innerHTML=sel+'<div id="lbhbox"><p class="loading">⏳ Đang tải danh sách quán quân…</p></div>';
    lbFetchHonor(lbState.honorMonth).then(function(items){
      var box=$('#lbhbox');if(!box||lbState.tab!=='honor')return;
      box.innerHTML=honorCardsHTML(items,currentClassNum());
    }).catch(function(err){
      var box=$('#lbhbox');if(box)box.innerHTML='<section class="panel center"><p>'+esc(fbErrMsg(err))+'</p></section>';
    });
    return;
  }

  /* Tab: Xếp hạng tháng phân theo lớp */
  var bodyM=$('#lbbody');
  var clsBar='<div class="lb-cls">'+LB_CLASSES.map(function(c){return '<button type="button" class="lb-c'+(c===lbState.cls?' on':'')+'" data-act="lbcls" data-v="'+c+'">Lớp '+c+'</button>'}).join('')+'</div>';
  if(bodyM)bodyM.innerHTML=clsBar+'<div id="lbmy"></div><div id="lbmbox" class="lb-list"><p class="loading">⏳ Đang đồng bộ &amp; tải hạng Lớp '+lbState.cls+'…</p></div>';
  var reqCls=lbState.cls;
  lbSyncPending().then(function(){
    return lbFetchClass(mk,reqCls);
  }).then(function(rows){
    var box=$('#lbmbox'),myBox=$('#lbmy');
    if(!box||lbState.tab!=='month'||lbState.cls!==reqCls)return;
    if(pre){
      box.innerHTML='<section class="panel center"><div class="offic">🗓️</div><h3>Chờ giờ G: 01/01/2027</h3><p class="muted">Từ <b>00:00 ngày 01/01/2027</b>, mọi điểm XP bạn đạt được khi chơi 11 trò chơi, ôn tập và phòng online trong <b>Lớp '+reqCls+'</b> sẽ tự động lên bảng xếp hạng này!</p></section>';
      return;
    }
    if(!rows.length){
      if(myBox)myBox.innerHTML='';
      box.innerHTML='<section class="panel center"><div class="offic">🎯</div><h3>Chưa có ai ghi điểm ở Lớp '+reqCls+' trong '+lbMonthLabel(mk)+'</h3><p class="muted">Hãy chơi một ván bất kì hoặc ôn tập để trở thành người dẫn đầu đầu tiên!</p></section>';
      return;
    }
    var myDev=myDeviceId(),myIdx=-1;
    for(var i=0;i<rows.length;i++){if(rows[i].dev===myDev){myIdx=i;break}}
    if(myBox&&myIdx>=0){
      var me=rows[myIdx];
      myBox.innerHTML='<div class="lb-mine"><span>🏅 Vị trí của bạn ở <b>Lớp '+reqCls+'</b>: <b>Hạng #'+(myIdx+1)+'</b> ('+esc(me.n)+')</span><b>'+me.xp.toLocaleString('vi-VN')+' XP · '+me.games+' ván</b></div>';
    }else if(myBox){
      myBox.innerHTML='<div class="lb-mine"><span>Bạn chưa có điểm ở <b>Lớp '+reqCls+'</b> trong '+lbMonthLabel(mk)+'.</span><small class="muted">Chơi ngay để leo top!</small></div>';
    }
    var pod=rows.slice(0,3);
    var podHtml='<div class="rm-podium">'+[1,0,2].map(function(i){
      var p=pod[i];
      return p?'<div class="pd p'+(i+1)+'"><span>'+AVH(p.e)+'</span><b>'+esc(p.n)+'</b><small>'+p.xp.toLocaleString('vi-VN')+' XP · '+p.games+' ván</small><div class="blk">'+(i+1)+'</div></div>':'';
    }).join('')+'</div>';
    var listHtml='<div class="board">'+rows.map(function(r,i){
      return '<div class="'+(r.dev===myDev?'me-row':'')+'"><span><i class="rk">'+(i<3?['🥇','🥈','🥉'][i]:i+1)+'</i> '+AVH(r.e)+' '+esc(r.n)+'<small class="lb-meta">'+r.games+' lượt chơi</small></span><b>'+r.xp.toLocaleString('vi-VN')+' XP</b></div>';
    }).join('')+'</div>';
    box.innerHTML=podHtml+listHtml+'<p class="muted small center" style="margin-top:10px">Hiển thị Top 30 · Bảng tự động reset về 0 vào 00:00 ngày 01 tháng tiếp theo (giờ VN).</p>';
  }).catch(function(err){
    var box=$('#lbmbox');if(box)box.innerHTML='<section class="panel center"><p>'+esc(fbErrMsg(err))+'</p></section>';
  });
}
function renderLocalLB(game){
  var box=$('#lblocbox');if(!box)return;
  var gk=A.st&&A.st.g?('kh'+A.st.g+'_lb'):'';
  var rows=(gk?load(gk,[]):[]).filter(function(x){return x.g===game}).slice(0,10);
  if(!rows.length){box.innerHTML='<p class="muted center">Chưa có điểm nào cho trò này trên máy.</p>';return}
  box.innerHTML='<div class="board lb">'+rows.map(function(x,i){return '<div><span><i class="rk">'+(i<3?['🥇','🥈','🥉'][i]:i+1)+'</i> '+AVH(x.e)+' '+esc(x.n)+'</span><b>'+(+x.s).toLocaleString('vi-VN')+'</b></div>'}).join('')+'</div>';
}
function checkMonthlyHonorModal(){
  if(lbState.modalChecked||!isConfigured())return;
  lbState.modalChecked=true;
  initFB().then(function(){
    var now=lbNow();
    if(now<LB_START_MS)return;
    var p=vnParts(now);
    /* Chỉ tự bật pop-up chúc mừng vào NGÀY ĐẦU TIÊN (mồng 1) của tháng tiếp theo */
    if(p.day!==1)return;
    var prev=lbPrevMonth(lbMonthKey(now));
    if(prev<'2027-01')return;
    var seenKey='dtk_honor_seen_'+prev;
    if(load(seenKey,false))return;
    return lbFetchHonor(prev).then(function(items){
      var hasAny=items.some(function(x){return !!x.champ});
      if(!hasAny)return;
      save(seenKey,true);
      injectCss();
      var mEl=$('#lbhonormodal');if(mEl)mEl.remove();
      var o=document.createElement('div');o.id='lbhonormodal';o.className='lb-modal';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
      o.innerHTML=(A.confetti?A.confetti(30):'')+'<div class="lb-mbox">'
        +'<div style="font-size:44px">👑</div>'
        +'<h2>Vinh danh Quán quân '+lbMonthLabel(prev)+'!</h2>'
        +'<p class="muted small">Chúc mừng các bạn xuất sắc xếp <b>Top 1</b> mỗi lớp trong '+lbMonthLabel(prev)+'. Bảng xếp hạng tháng mới đã bắt đầu từ hôm nay!</p>'
        +honorCardsHTML(items,currentClassNum())
        +'<div class="cta"><button class="btn big" type="button" id="lbhopen">🏆 Xem Bảng xếp hạng</button><button class="btn ghost" type="button" id="lbhclose">Đóng</button></div>'
        +'</div>';
      document.body.appendChild(o);
      snd('win');
      o.addEventListener('click',function(ev){
        if(ev.target.id==='lbhclose'||ev.target===o){o.remove();return}
        if(ev.target.id==='lbhopen'){o.remove();lbState.honorMonth=prev;openOnlineLB('honor')}
      });
    });
  }).catch(function(){});
}
/* Tự động đồng bộ XP từ MỌI trò chơi (không cần sửa app.js!) */
if(A.award&&!A.award._dtkLbHooked){
  var _origAward=A.award;
  var _wrappedAward=function(name,r,streakArg,badgesArg){
    /* Tương thích chữ kí cũ của godzilla.js nếu truyền số điểm trực tiếp */
    var normR=(typeof r==='number')?{xp:r,streak:Number(streakArg)||0,badges:Array.isArray(badgesArg)?badgesArg:[]}:r;
    var out=_origAward.call(A,name,normR);
    setTimeout(lbSyncPending,300);
    return out;
  };
  _wrappedAward._dtkLbHooked=true;
  A.award=_wrappedAward;
}
if(A.setScreen&&!A.setScreen._dtkLbHooked){
  var _origSetScreen=A.setScreen;
  var _wrappedSetScreen=function(scr){
    var out=_origSetScreen.call(A,scr);
    if(scr==='result')setTimeout(lbSyncPending,450);
    return out;
  };
  _wrappedSetScreen._dtkLbHooked=true;
  A.setScreen=_wrappedSetScreen;
}

/* ================= SỰ KIỆN ================= */
document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('[data-act]'):null;if(!b)return;
  var a=b.getAttribute('data-act');
  if(active()&&['home','menu','grade','room','prof','lb','review'].indexOf(a)>=0){
    if(!confirm(R.role=='host'?'Đóng phòng '+R.code+'? Mọi người trong phòng sẽ bị ngắt kết nối.':'Rời phòng '+R.code+'?')){e.stopPropagation();e.preventDefault();return}
    if(R.role=='host')closeRoom();else leave();
  }
  /* Chặn handler Bảng vàng cục bộ của app.js để mở Bảng xếp hạng Online tháng */
  if(a==='lb'){
    e.stopPropagation();e.preventDefault();
    openOnlineLB('month');
  }
},true);
document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('[data-act]'):null;if(!b||b.disabled)return;
  var a=b.getAttribute('data-act'),v=b.getAttribute('data-v');
  switch(a){
  case 'room':roomHome();break;
  case 'rmjoin':var c=$('#jcode');joinForm(c?c.value:'');break;
  case 'rmav':if(R)R.e=v;$$('.av').forEach(function(x){x.classList.toggle('on',x===b)});break;
  case 'rmgo':var nm=$('#rmname'),n=nm?nm.value.trim():(load(LS_NAME,{}).n||'');if(!n){if(nm)nm.focus();return}connect(v,n.slice(0,16),(R&&R.e)||load(LS_NAME,{}).e||A.AV[0]);break;
  case 'rmkey':showKeyForm('',savedKey()?savedKey().key:'');break;
  case 'rmkeyact':activateKey();break;
  case 'rmnew':cfg.game='flash';ensureHostKey(function(){hostSetup()});break;
  case 'rmsetup':if(R&&R.role=='host'){clearInterval(R.tm);clearInterval(R.cd);unbindAns();R.phase='lobby'}hostSetup();break;
  case 'rmgame':cfg.game=v;hostSetup();break;
  case 'rmn':cfg.n=+v;hostSetup();break;
  case 'rmopen':openRoom();break;
  case 'rmlobby':if(R&&R.role=='host')hostLobby();break;
  case 'rmcopy':var l=link(R.code);if(navigator.clipboard)navigator.clipboard.writeText(l).then(function(){b.textContent='✅ Đã chép link'}).catch(function(){prompt('Chép đường link này:',l)});else prompt('Chép đường link này:',l);break;
  case 'rmteam':if(R&&R.role=='host'&&RG[R.game].team&&R.players[v]){var nt=R.players[v].team=='b'?'r':'b';R.players[v].team=nt;R.roomRef.child('players/'+v+'/team').set(nt);hostLobby()}break;
  case 'rmstart':if(R&&R.role=='host')startGame();break;
  case 'rmreveal':reveal();break;
  case 'rmnext':nextQ();break;
  case 'rmauto':R.auto=!R.auto;b.textContent=R.auto?'⏸ Dừng tự chuyển':'▶ Tự chuyển câu';if(R.auto)autoNext(10);else{clearInterval(R.cd);var cd=$('#rmcd');if(cd)cd.textContent=''}break;
  case 'rmclose':if(confirm('Đóng phòng '+R.code+'? Mọi người trong phòng sẽ bị ngắt kết nối.')){closeRoom();setTimeout(roomHome,350)}break;
  case 'rmleave':leave();roomHome();break;
  case 'rmans':pAnswer(v,b);break;
  case 'lbtab':openOnlineLB(v);break;
  case 'lbcls':lbState.cls=+v;openOnlineLB('month');break;
  case 'lbren':lbRenameModal();break;
  case 'lbloc':$$('[data-act="lbloc"]').forEach(function(x){x.classList.toggle('on',x===b)});renderLocalLB(v);break;
  }
});
document.addEventListener('change',function(e){
  if(e.target.id=='scope'&&document.body.getAttribute('data-scr')=='room')A.st.scope=e.target.value;
  else if(e.target.id=='lbhm'){lbState.honorMonth=e.target.value;openOnlineLB('honor')}
});
document.addEventListener('keydown',function(e){
  if(e.key!='Enter')return;
  if(e.target.id=='jcode'){var b=$('[data-act="rmjoin"]');if(b)b.click()}
  else if(e.target.id=='rmname'){var g=$('[data-act="rmgo"]');if(g)g.click()}
  else if(e.target.id=='rmkeyin'){var kb=$('[data-act="rmkeyact"]');if(kb)kb.click()}
  else if(e.target.id=='rmnum'){pAnswer('num')}
});
window.addEventListener('beforeunload',function(e){if(R&&R.role=='host'&&R.phase!='end'){e.preventDefault();e.returnValue=''}});
window.DTKROOM={
  home:roomHome,join:joinForm,R:function(){return R},RG:RG,
  MAXP:MAXP,isConfigured:isConfigured,verifyKey:verifyRoomKey,deviceId:myDeviceId,
  lb:openOnlineLB,lbSync:lbSyncPending,lbMonthKey:lbMonthKey,lbPrevMonth:lbPrevMonth,
  lbHonorCheck:checkMonthlyHonorModal,lbFetchClass:lbFetchClass,lbFetchHonor:lbFetchHonor
};
/* Mở bằng đường link mời: ?phong=MÃ */
var m=/[?&]phong=([A-Za-z0-9]{5})/.exec(location.search);
if(m){try{history.replaceState(null,'',location.pathname)}catch(e){}joinForm(m[1])}
else{setTimeout(function(){lbSyncPending();checkMonthlyHonorModal()},1500)}
})();
