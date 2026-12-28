/* Đào vàng tri thức: chơi đơn hoặc đối kháng 2 bạn.
   Mỗi câu hỏi: các đáp án là những khối đá trắng nằm dưới lòng đất. Dây gắp của thợ mỏ đung đưa qua lại;
   khi dây thẳng hàng với khối đáp án, người chơi bấm (chuột / phím ↓) hoặc vặn thân trên sang trái / phải trước camera
   để dây phóng ra và gắp khối đó lên.
   Gắp đáp án đúng: khối hoá thành VÀNG (+1 điểm); đúng ở câu mức Nâng cao (4 sao): KIM CƯƠNG (+2 điểm); sai: hoá thành ĐÁ (0 điểm).
   Ai đạt 10 điểm trước là thắng.
   Đối kháng: hai thợ mỏ cùng một câu hỏi, cùng các khối đáp án; ai gắp trúng khối trước thì khối thuộc về người đó,
   người còn lại vẫn được gắp khối khác; nếu sau 5 giây người còn lại chưa gắp thì chuyển câu.
   Thời gian mỗi câu: lớp 8, 9: 30 giây; lớp 5, 6, 7: 60 giây; các lớp khác: 70 giây.
   Camera dùng bộ nhận dạng chung trong sack.js (DTKSACK.gcam). */
(function(){
var A=window.DTKAPI;if(!A)return;
var WIN=10,MAXQ=40,GAP=5000,SWING=0.85,esc=A.esc,S=null,raf=0;
function $(id){return document.getElementById(id)}
function snd(f,a){if(window.SND&&SND[f])SND[f](a)}
function setVh(){document.documentElement.style.setProperty('--vh',window.innerHeight+'px')}
function qTime(){var c=A.GR[A.st.g],n=c?c.n:6;return (n>=8?30:n>=5?60:70)*1000}
function dynSVG(used){return '<svg viewBox="0 0 24 48" class="'+(used?'used':'')+'" aria-hidden="true"><path d="M12 10 Q16 4 13 1" stroke="#3b2210" stroke-width="2" fill="none"/><circle cx="13" cy="2" r="2.6" fill="#FFD23F"/><rect x="4" y="10" width="16" height="36" rx="4" fill="#D92B2B" stroke="#5a0f0f" stroke-width="2"/><rect x="4" y="20" width="16" height="5" fill="#F4E2C0"/><rect x="4" y="33" width="16" height="5" fill="#F4E2C0"/></svg>'}
var DYN=2,LOSE=3;
var COL=[['#2F6FE0','#9CC4FF','Xanh'],['#D93A3A','#FFB0B0','Đỏ']];

/* Thợ mỏ tự vẽ: mũ bảo hộ có đèn, đứng cạnh tời quay dây */
function minerSVG(k,pull,tired){
 var c=COL[k][0];
 return '<svg viewBox="0 0 120 100" class="gm-svg" aria-hidden="true">'
  +'<rect x="70" y="58" width="44" height="30" rx="5" fill="#7a4a22" stroke="#3b2210" stroke-width="3"/>'
  +'<circle cx="92" cy="73" r="13" fill="#c98a4a" stroke="#3b2210" stroke-width="3"/>'
  +'<g class="gm-reel'+(pull?' spin':'')+'" style="transform-origin:92px 73px"><line x1="92" y1="62" x2="92" y2="84" stroke="#3b2210" stroke-width="3"/><line x1="81" y1="73" x2="103" y2="73" stroke="#3b2210" stroke-width="3"/></g>'
  +'<rect x="20" y="52" width="34" height="34" rx="9" fill="'+c+'" stroke="#1d1d2b" stroke-width="3"/>'
  +'<rect x="24" y="84" width="10" height="14" rx="3" fill="#3a3a4a"/><rect x="40" y="84" width="10" height="14" rx="3" fill="#3a3a4a"/>'
  +(tired?'<path d="M52 64 L60 86" stroke="#f2c49b" stroke-width="7" stroke-linecap="round"/>':'<path d="M54 62 L78 '+(pull?'66':'70')+'" stroke="#f2c49b" stroke-width="7" stroke-linecap="round"/>')
  +'<circle cx="37" cy="36" r="17" fill="#f2c49b" stroke="#1d1d2b" stroke-width="3"/>'
  +(tired?'<path d="M27 34 L35 38 M27 38 L35 34 M39 34 L47 38 M39 38 L47 34" stroke="#1d1d2b" stroke-width="2.2" stroke-linecap="round"/><path d="M30 47 Q37 41 44 47" stroke="#1d1d2b" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M55 34 q3 6 0 9 q-3 -3 0 -9z" fill="#6fc3ff"/><path d="M16 40 q3 6 0 9 q-3 -3 0 -9z" fill="#6fc3ff"/>'
   :'<circle cx="31" cy="36" r="2.4" fill="#1d1d2b"/><circle cx="43" cy="36" r="2.4" fill="#1d1d2b"/>'
  +'<path d="M31 44 Q37 '+(pull?'45':'49')+' 43 44" stroke="#1d1d2b" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
  +'<path d="M17 30 Q37 6 57 30 Z" fill="#FFC928" stroke="#1d1d2b" stroke-width="3"/><rect x="14" y="28" width="46" height="6" rx="3" fill="#FFC928" stroke="#1d1d2b" stroke-width="2.5"/>'
  +'<circle cx="37" cy="21" r="5" fill="#fffbe0" stroke="#1d1d2b" stroke-width="2"/>'
  +'</svg>';
}

var CSS=''
+'body[data-game=gold] .top,body[data-game=gold] .seo,body[data-game=gold] .site-footer,body[data-game=gold] .sky{display:none}'
+'body[data-game=gold] main#app{max-width:none;padding:0;margin:0}'
+'.gm{display:flex;flex-direction:column;height:var(--vh,100vh);padding:6px;gap:6px;box-sizing:border-box;color:#fff}'
+'.gm-hud{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:700}'
+'.gm-hud .gname{font-size:18px;margin-right:auto}'
+'.gm-pill{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:3px 10px;font-size:14px;white-space:nowrap}'
+'.gm-pill.bad{background:rgba(255,70,70,.35)}'
+'.gm-pill.p0{border-color:#9CC4FF}.gm-pill.p1{border-color:#FFB0B0}.gm-pill b{color:#FFD84D;font-size:16px}'
+'.gm-q{position:relative;z-index:5;background:rgba(40,22,8,.92);border:2px solid #FFD27A;border-radius:14px;padding:6px 12px 8px;box-shadow:0 6px 16px rgba(0,0,0,.3);flex:none}'
+'.gm-q small{color:#FFE7B8;display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:clamp(13px,1.4vw,16px)}'
+'.gm-q p{margin:3px 0 5px;font-weight:800;font-size:clamp(19px,3vw,34px);line-height:1.25}'
+'.gm-q .qimg{max-height:20vh}'
+'.gm-bar{height:8px;border-radius:9px;background:rgba(255,255,255,.2);overflow:hidden}.gm-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#7CFF9E,#FFD23F);transform-origin:left}'
+'.gm-bar.hot i{background:#FF6B6B}.gm-gap{font-size:13px;color:#FFD27A;font-weight:800;margin-top:3px;min-height:1em}'
+'.gm-field{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;cursor:pointer;'
+' background:linear-gradient(#8fd3ff 0,#cdeeff var(--mh),#6db33f var(--mh),#4c8a2a calc(var(--mh) + 10px),#9a6a3a calc(var(--mh) + 10px),#7a4f27 45%,#5a381a 100%)}'
+'.gm-field::before{content:"";position:absolute;inset:calc(var(--mh) + 10px) 0 0;opacity:.35;pointer-events:none;'
+' background:radial-gradient(circle at 12% 30%,#3e2611 0 5px,transparent 6px),radial-gradient(circle at 63% 55%,#3e2611 0 4px,transparent 5px),radial-gradient(circle at 38% 78%,#3e2611 0 6px,transparent 7px),radial-gradient(circle at 86% 22%,#3e2611 0 4px,transparent 5px);background-size:260px 200px}'
+'.gm-cv{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}'
+'.gm-miner{position:absolute;top:0;z-index:4;height:var(--mh);width:calc(var(--mh) * 1.2);transform:translateX(-76%);pointer-events:none}'
+'.gm-svg{width:100%;height:100%;display:block;overflow:visible}'
+'.gm-reel.spin{animation:gmspin .5s linear infinite}@keyframes gmspin{to{transform:rotate(-360deg)}}'
+'.gm-tag{position:absolute;top:2px;z-index:5;transform:translateX(-50%);font-weight:800;font-size:12px;padding:1px 8px;border-radius:999px;color:#fff;white-space:nowrap}'
+'.gm-blk{position:absolute;z-index:2;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:6px;text-align:center;font-weight:800;line-height:1.18;color:#24303f;'
+' padding:12px 16px 12px 44px;min-height:2.7em;border:3px solid #b9c1cc;border-radius:38% 44% 36% 46% / 48% 40% 52% 42%;'
+' background:radial-gradient(circle at 30% 25%,#fff 0,#f3f5f8 45%,#d7dde5 100%);box-shadow:0 5px 0 #8c949e,0 8px 14px rgba(0,0,0,.35);transition:background .35s,border-color .35s,color .35s,opacity .4s,filter .4s}'
+'.gm-blk b{position:absolute;left:8px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;background:#6b4a26;color:#fff;font-size:17px;display:flex;align-items:center;justify-content:center}'
+'.gm-blk span{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}'
+'.gm-blk.aim{border-color:#FFD84D;box-shadow:0 5px 0 #8c949e,0 0 0 4px rgba(255,216,77,.55),0 8px 14px rgba(0,0,0,.35)}'
+'.gm-blk.gold{color:#4a2c00;border-color:#a86d00;background:radial-gradient(circle at 30% 25%,#fff6c2 0,#ffd84d 35%,#f0a800 75%,#b97800 100%);box-shadow:0 5px 0 #8a5a00,0 0 18px rgba(255,210,60,.8)}'
+'.gm-blk.diamond{color:#063b5c;border-color:#2b8fd6;border-radius:14px;background:linear-gradient(135deg,#ffffff 0,#c8f4ff 25%,#7fdcff 50%,#d9f7ff 70%,#58b8f5 100%);box-shadow:0 5px 0 #2a6fa8,0 0 22px rgba(120,220,255,.95)}'
+'.gm-blk.stone{color:#fff;border-color:#4b4b4b;background:radial-gradient(circle at 30% 25%,#a3a3a3 0,#7a7a7a 50%,#535353 100%);box-shadow:0 5px 0 #333,0 8px 14px rgba(0,0,0,.35)}'
+'.gm-blk.gold::after{content:"✨";position:absolute;right:-6px;top:-12px;font-size:20px}.gm-blk.diamond::after{content:"💎";position:absolute;right:-8px;top:-14px;font-size:22px}'
+'.gm-blk.own0{outline:3px solid #9CC4FF}.gm-blk.own1{outline:3px solid #FFB0B0}'
+'.gm-blk.right{border-color:#4BE38D;box-shadow:0 0 0 5px rgba(75,227,141,.75),0 8px 14px rgba(0,0,0,.35)}.gm-blk.dim{opacity:.35;filter:grayscale(.6)}'
+'.gm-blk.home{transition:left .55s ease-in,top .55s ease-in,transform .55s ease-in,opacity .55s;transform:scale(.25);opacity:0}'
+'.gm-fb{position:absolute;left:50%;top:calc(var(--mh) + 16px);transform:translateX(-50%) scale(.9);z-index:7;background:rgba(20,12,4,.92);border:2px solid #FFD27A;border-radius:14px;padding:8px 14px;font-weight:800;font-size:clamp(16px,2.2vw,24px);text-align:center;max-width:86%;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}'
+'.gm-fb.show{opacity:1;transform:translateX(-50%) scale(1)}.gm-fb small{display:block;font-weight:600;font-size:clamp(13px,1.5vw,17px);color:#FFE7B8;margin-top:4px}'
+'.gm-hp{position:absolute;z-index:6;top:2px;transform:translateX(-50%);width:calc(var(--mh) * 0.75);min-width:54px;height:11px;border-radius:7px;background:rgba(0,0,0,.45);border:2px solid #fff;overflow:hidden;box-shadow:0 2px 5px rgba(0,0,0,.35)}'
+'.gm-hp i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#3fdc6a,#8BFF9E);transition:width .5s,background .5s}'
+'.gm-hp.h2 i{background:linear-gradient(90deg,#f5b301,#FFE066)}.gm-hp.h1 i{background:linear-gradient(90deg,#e23030,#ff7a7a)}.gm-hp.h0{border-color:#ff6b6b}'
+'.gm-hp.hit{animation:gmhit .5s}@keyframes gmhit{25%{transform:translateX(-58%)}50%{transform:translateX(-42%)}75%{transform:translateX(-55%)}}'
+'.gm-dyn{position:absolute;z-index:6;top:calc(var(--mh) * 0.5);height:calc(var(--mh) * 0.48);display:flex;gap:3px;align-items:flex-end;padding:2px 4px;border:0;background:rgba(0,0,0,.18);border-radius:8px;cursor:pointer}'
+'.gm-dyn svg{height:100%;width:auto;display:block}.gm-dyn svg.used{opacity:.18;filter:grayscale(1)}.gm-dyn.ready{background:rgba(255,80,40,.35);box-shadow:0 0 0 3px rgba(255,200,60,.8);animation:gmglow .7s ease-in-out infinite alternate}'
+'@keyframes gmglow{to{box-shadow:0 0 0 6px rgba(255,120,40,.55)}}'
+'.gm-blk.boom{animation:gmboom .55s forwards;pointer-events:none}@keyframes gmboom{30%{transform:scale(1.25);filter:brightness(2.2)}100%{transform:scale(.2) rotate(25deg);opacity:0}}'
+'.gm-burst{position:absolute;z-index:7;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#fff6b0 0,#ffcc33 25%,#ff7a1a 50%,rgba(255,60,0,.4) 65%,transparent 72%);animation:gmburst .6s ease-out forwards}'
+'@keyframes gmburst{0%{transform:scale(.2);opacity:1}100%{transform:scale(1.4);opacity:0}}'
+'.gm-bub{position:absolute;top:calc(var(--mh) + 4px);z-index:6;transform:translateX(-50%);background:#fff;color:#222;border-radius:12px;padding:3px 10px;font-weight:800;font-size:15px;white-space:nowrap;box-shadow:0 3px 8px rgba(0,0,0,.3);animation:gmpop 1.8s forwards;pointer-events:none}'
+'@keyframes gmpop{0%{opacity:0;transform:translate(-50%,8px)}15%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-14px)}}'
+'.gm-cam{position:absolute;top:4px;z-index:6;height:calc(var(--mh) - 8px);aspect-ratio:4/3;border-radius:10px;overflow:hidden;border:2px solid rgba(255,255,255,.7);background:#000}'
+'.gm-cam.l{left:6px}.gm-cam.r{right:6px}.gm-cam video,.gm-cam canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+'.gm-cam.mirror video,.gm-cam.mirror canvas{transform:scaleX(-1)}.gm-cam .gc-msg{position:absolute;left:0;right:0;bottom:0;font-size:11px;background:rgba(0,0,0,.6);padding:2px 4px}'
+'.gm-cam select{position:absolute;top:2px;left:2px;right:2px;font-size:11px;max-width:calc(100% - 4px)}'
+'.gm-tw{position:absolute;left:4px;right:4px;bottom:4px;height:6px;border-radius:6px;background:rgba(255,255,255,.25);overflow:hidden;z-index:2}.gm-tw i{display:block;height:100%;width:0;background:#FFD84D}'
+'.gm-cal{position:absolute;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;background:rgba(20,10,0,.55)}'
+'.gm-cal>div{background:rgba(40,22,8,.96);border:2px solid #FFD27A;border-radius:16px;padding:16px 20px;max-width:560px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center}'
+'.gm-cal big{font-size:48px;font-weight:900;color:#FFD84D;min-height:1em}'
+'.gm-legend{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;font-size:14px}';
function css(){var o=$('gmCss');if(o)o.remove();var s=document.createElement('style');s.id='gmCss';s.textContent=CSS;document.head.appendChild(s)}

/* ================= BẮT ĐẦU ================= */
function start(){
 stop();css();
 var r=A.roster(),st=A.st,bot=gbot(),vs=st.mode=='vs'||!!bot,need=vs&&!bot?2:1;
 if(bot?!st.sel.length:st.sel.length!=need)return (window.DTKALERT||alert)(vs?'Chế độ đối kháng: hãy chọn 2 thí sinh.':'Hãy chọn 1 thí sinh.');
 /* Lấy cả câu Nâng cao (4 sao) để có kim cương */
 var si=A.scopeInfo&&A.scopeInfo(),all=A.bank(),P=(si?all.filter(si.f):all).filter(function(q){return (q.t=='mc'&&q.o&&q.o.length>=2)||q.t=='tf'});
 if(P.length<12)return (window.DTKALERT||alert)('Phạm vi này chưa đủ câu trắc nghiệm, đúng/sai. Hãy chọn phạm vi rộng hơn.');
 var qs=A.unclump(A.fresh(P).slice(0,MAXQ)).map(A.prep);
 var cam=!!st.gdcam&&!!(window.DTKSACK&&DTKSACK.gcam);
 var mk=function(k){return{k:k,p:bot&&k?{n:'BOT',e:'🤖'}:r[st.sel[k]],score:0,gold:0,dia:0,stone:0,xp:0,stk:0,best:0,ph:Math.random()*6,ang:0,state:'swing',len:0,item:null,got:false,seen:0,dyn:DYN}};
 S={bot:bot,qs:qs,i:-1,vs:vs,sides:vs?[mk(0),mk(1)]:[mk(0)],cam:cam,phase:'cal',lock:true,T:qTime(),blocks:[]};
 A.setScreen('play');document.body.setAttribute('data-game','gold');setVh();
 var pills=S.sides.map(function(sd){return '<span class="gm-pill p'+sd.k+'" id="gmS'+sd.k+'">'+(vs?esc(sd.p.n)+': ':'')+'<b>0</b>/'+WIN+' điểm · ⚫ 0/'+LOSE+' đá</span>'}).join('');
 var who=S.sides.map(function(sd){return AVH(sd.p.e)+' '+esc(sd.p.n)}).join(' ⚔️ ');
 var ctl=cam?'📷 Xoay thân trên sang trái hoặc sang phải khoảng 70° (gần như quay nghiêng) để phóng dây gắp. Thanh nhỏ dưới khung camera chuyển xanh là đủ góc.'
  :vs?'Bạn bên TRÁI (xanh): bấm chuột (hoặc phím S). Bạn bên PHẢI (đỏ): phím mũi tên xuống ↓. Trên máy cảm ứng: chạm nửa sân của mình.'
  :'Bấm chuột, chạm màn hình hoặc nhấn phím ↓ để phóng dây gắp.';
 document.getElementById('app').innerHTML='<div class="gm'+(vs?' gm-vs':'')+'">'
  +'<div class="gm-hud"><button class="btn ghost sm" data-act="gdquit" aria-label="Thoát">✕</button><span class="gname">⛏️ Đào vàng tri thức'+(vs?' · Đối kháng':'')+'</span>'
  +'<select id="gdbot" class="btn ghost sm" aria-label="Đối thủ">'+['👤 Không dùng BOT','🤖 BOT Đạt','🤖 BOT Khá','🤖 BOT Giỏi','🤖 BOT Xuất sắc'].map(function(n,i){return '<option value="'+i+'"'+(i==bot?' selected':'')+'>'+n+'</option>'}).join('')+'</select><span class="gm-pill" id="gmNo">Câu 0</span>'+pills
  +'<button class="btn ghost sm" data-act="snd" aria-label="Bật hoặc tắt âm thanh">'+(window.SND&&!SND.isOn()?'🔇':'🔊')+'</button></div>'
  +'<div class="gm-q" id="gmQ"><small>'+who+'</small><p>Chuẩn bị đào vàng!</p><div class="gm-bar" id="gmBar"><i></i></div><div class="gm-gap" id="gmGap"></div></div>'
  +'<div class="gm-field" id="gmF"><canvas class="gm-cv" id="gmCv"></canvas><div id="gmBl"></div>'
  +S.sides.map(function(sd){return '<div class="gm-miner" id="gmM'+sd.k+'">'+minerSVG(sd.k,false)+'</div><div class="gm-hp" id="gmHp'+sd.k+'" title="Sức mạnh thợ mỏ" aria-label="Sức mạnh: đầy"><i></i></div><button class="gm-dyn" id="gmD'+sd.k+'" data-act="gddyn" data-v="'+sd.k+'" aria-label="Thuốc nổ: phá khối đang gắp" title="Thuốc nổ: phá khối đang kéo lên">'+dynSVG(0)+dynSVG(0)+'</button>'+(vs?'<div class="gm-tag" id="gmT'+sd.k+'" style="background:'+COL[sd.k][0]+'">'+esc(sd.p.n)+'</div>':'')}).join('')
  +(cam?S.sides.filter(function(sd){return !(bot&&sd.k)}).map(function(sd){var side=vs?(sd.k?'r':'l'):'r';return '<div class="gm-cam '+side+'" id="gmC'+sd.k+'"><video playsinline muted autoplay></video><canvas></canvas><div class="gc-msg"></div>'+(vs?'<select id="gmSel'+sd.k+'" aria-label="Chọn camera" hidden></select>':'')+'<div class="gm-tw"><i id="gmTw'+sd.k+'"></i></div></div>'}).join(''):'')
  +'<div class="gm-fb" id="gmFb" role="status"></div>'
  +'<div class="gm-cal" id="gmCal"><div><h3 style="margin:0">⛏️ Sẵn sàng đào vàng!</h3>'
  +'<div class="gm-legend"><span>🟨 Đúng: <b>vàng</b> +1</span><span>💎 Đúng câu 4 sao: <b>kim cương</b> +2</span><span>⚫ Sai: <b>đá</b> 0</span><span>🧨 2 thuốc nổ: phá khối gắp nhầm để gắp lại (đưa 2 tay ra trước · phím ↑ · chuột phải)</span></div>'
  +'<p style="margin:0">Ai đạt <b>'+WIN+' điểm</b> trước là thắng. Gắp phải <b>'+LOSE+' viên đá</b> thì thợ mỏ <b>kiệt sức</b>, không gắp được nữa và thua. Mỗi câu '+Math.round(S.T/1000)+' giây.'+(vs?' Ai gắp trúng khối trước thì khối thuộc về người đó; bạn còn lại có 5 giây để gắp khối khác.':'')+'</p>'
  +'<small>'+ctl+'</small>'
  +(cam?'<p id="gmCalMsg" style="margin:0">📷 Đang mở camera…</p><small>Đứng cách camera khoảng 2 m, thấy rõ từ đầu đến hông. Chờ dây gắp thẳng hàng với khối đáp án rồi vặn người.</small>':'')
  +'<big id="gmCount"></big><button class="btn" data-act="gdgo">▶ Bắt đầu</button></div></div>'
  +'</div></div>';
 layout();bindInput();
 if(cam)camStart();
 loop();
}

/* Kích thước sân, vị trí điểm treo dây của từng thợ mỏ */
function layout(){
 var f=$('gmF'),cv=$('gmCv');if(!f||!cv||!S)return;
 /* Có camera: dải trời cao hơn để đặt khung camera ở hai góc trên, không che hàng đáp án */
 var cam=!!$('gmC0'),W=f.clientWidth,H=f.clientHeight,mh=Math.round(cam?Math.max(84,Math.min(150,H*0.21)):Math.max(64,Math.min(120,H*0.15))),dpr=window.devicePixelRatio||1;
 f.style.setProperty('--mh',mh+'px');S.W=W;S.H=H;S.mh=mh;
 cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);S.dpr=dpr;
 /* Đối kháng có camera: đẩy thợ mỏ vào trong để không đứng chồng lên khung camera ở góc */
 var off=S.vs?Math.min(0.42*W,Math.max(0.28*W,cam?(mh-8)*4/3+16+mh*0.95:0)):0;
 S.sides.forEach(function(sd){
  sd.px=S.vs?(sd.k?W-off:off):W*0.5;sd.py=mh-4;
  var m=$('gmM'+sd.k);if(m)m.style.left=(sd.px)+'px';
  var t=$('gmT'+sd.k);if(t)t.style.left=(sd.px+mh*0.22)+'px';
  var hp=$('gmHp'+sd.k);if(hp)hp.style.left=(sd.px-mh*0.5)+'px';
  var dy=$('gmD'+sd.k);if(dy){if(S.vs&&sd.k){dy.style.left='';dy.style.right=(W-(sd.px-mh*0.95))+'px'}else{dy.style.right='';dy.style.left=(sd.px+mh*0.32)+'px'}}
 });
 S.blocks.forEach(placePx);
}
function placePx(b){if(b.carried||!b.el)return;b.el.style.left=(b.fx*S.W)+'px';b.el.style.top=(b.fy*S.H)+'px'}

/* ================= ĐIỀU KHIỂN ================= */
function bindInput(){
 var f=$('gmF');if(!f)return;
 f.addEventListener('pointerdown',function(e){
  if(!S||e.target.closest('button,select,.gm-cam,.gm-dyn'))return;
  if(S.phase=='cal')return;
  /* Chuột phải: dùng thuốc nổ (bạn dùng chuột) */
  if(e.pointerType=='mouse'&&e.button==2){e.preventDefault();return boom(0)}
  if(!S.vs)return fire(0);
  if(e.pointerType=='mouse')return fire(0);
  var r=f.getBoundingClientRect();fire(e.clientX-r.left<r.width/2?0:1);
 });
 f.addEventListener('contextmenu',function(e){if(S)e.preventDefault()});
}
document.addEventListener('keydown',function(e){
 if(!S||!$('gmF')||S.phase=='cal')return;
 if(e.key=='ArrowDown'||(!S.vs&&(e.key==' '||e.key=='Enter'))){e.preventDefault();fire(S.vs?1:0)}
 else if(S.vs&&(e.key=='s'||e.key=='S')){e.preventDefault();fire(0)}
 else if(e.key=='ArrowUp'){e.preventDefault();boom(S.vs?1:0)}
 else if(S.vs&&(e.key=='w'||e.key=='W')){e.preventDefault();boom(0)}
});
/* BOT: 1 Đạt, 2 Khá, 3 Giỏi – [tỉ lệ đúng, giây nhanh nhất, giây chậm nhất] */
function gbot(){try{return +localStorage.getItem('gd_bot')||0}catch(e){return 0}}
document.addEventListener('change',function(e){if(e.target.id!=='gdbot')return;try{localStorage.setItem('gd_bot',e.target.value)}catch(x){}start()});
function botStep(){
 var sd=S.sides[1],b=[null,[.5,8,13],[.7,6,10],[.9,4,8],[1,4.5,5.5]][S.bot];if(sd.got||sd.tired||sd.state!='swing')return;
 if(sd.q!==S.q){sd.q=S.q;sd.at=Date.now()+(b[1]+Math.random()*(b[2]-b[1]))*1000;sd.good=Math.random()<b[0];return}
 if(Date.now()<sd.at)return;
 var free=S.blocks.filter(function(x){return x.owner==-1}),want=free.filter(function(x){return !!A.judge(S.q,x.v)===sd.good}),t=(want.length?want:free)[0];if(!t)return;
 var dx=t.fx*S.W+t.w/2-sd.px,dy=t.fy*S.H-sd.py;sd.ang=Math.atan2(dx,dy);sd.len=Math.hypot(dx,dy);grab(sd,t);
}
function fire(k){
 if(S&&S.bot&&k==1)k=0;
 if(!S||S.phase!='play'||S.lock)return;var sd=S.sides[k];if(!sd||sd.tired||sd.got||sd.state!='swing')return;
 sd.state='out';sd.len=20;snd('tap');
}

/* ================= CÂU HỎI ================= */
function go(){if(!S||S.phase!='cal')return;var c=$('gmCal');if(c)c.remove();S.phase='play';snd('tap');next()}
function next(){
 if(!S)return;S.i++;
 if(S.i>=S.qs.length)return end();
 var q=S.q=S.qs[S.i],labels=q.t=='tf'?['Đúng','Sai']:q.o.slice(),vals=q.t=='tf'?['1','0']:labels.map(function(x,j){return String(j)});
 S.lock=false;S.t0=Date.now();S.beat=0;S.first=0;
 S.sides.forEach(function(sd){sd.got=false;sd.state='swing';sd.len=0;sd.item=null});
 $('gmNo').textContent='Câu '+(S.i+1);
 var qv=Object.assign({},q,{o:labels,nol:1});
 $('gmQ').innerHTML='<small>'+esc(q.c)+' – '+(A.stars?A.stars(q.l):A.LVN[q.l-1])+(q.l>=4?' · 💎 câu kim cương':'')+(q.t=='tf'?' · Đúng hay sai?':'')+(A.sayB?' '+A.sayB(qv,'gm'):'')+'</small>'+A.qImg(q,'gm fq')+'<p>'+esc(q.q)+'</p>'+'<div class="gm-bar" id="gmBar"><i></i></div><div class="gm-gap" id="gmGap"></div>';
 var fb=$('gmFb');fb.className='gm-fb';
 /* Đặt các khối đáp án: ngẫu nhiên, không chồng nhau, nằm trong tầm với của dây */
 S.lab=labels;S.vals=vals;setTimeout(function(){if(!S||S.q!==q)return;layout();makeBlocks(labels,vals)},30);
 if(A.sayAuto)A.sayAuto(qv);
}
function makeBlocks(labels,vals){
 var box=$('gmBl');box.innerHTML='';S.blocks=[];
 /* Các khối xếp thành MỘT HÀNG NGANG theo thứ tự A, B, C, D, cách đều nhau, nằm trong tầm với của mọi dây gắp */
 var W=S.W,H=S.H,n=labels.length,top=S.mh+24,cy=top+(H-top)*0.66,gap=Math.max(12,W*0.018);
 /* Hàng khối trải gần hết bề ngang (2 đáp án thì gọn vào giữa); góc đung đưa của dây tự nới để với tới khối ngoài cùng */
 var span=W*(n<=2?0.62:0.94),slot=span/n,x0=(W-span)/2,need=0;
 S.sides.forEach(function(sd){for(var j=0;j<n;j++)need=Math.max(need,Math.abs(Math.atan2(x0+slot*(j+0.5)-sd.px,cy-sd.py)))});
 S.amp=Math.min(1.45,Math.max(1.0,need+0.1));
 var fs=Math.max(17,Math.min(34,W/34)),maxW=Math.min(slot-gap,W*0.42),longest=Math.max.apply(null,labels.map(function(t){return String(t).length}));if(longest>26)fs=Math.max(16,fs*0.84);
 while(fs>15&&maxW<fs*4+70)fs-=1;
 S.blocks=labels.map(function(t,j){
  var el=document.createElement('div');el.className='gm-blk';el.style.fontSize=fs+'px';
  var len=String(t).length,w=Math.min(maxW,Math.max(slot*0.8,fs*4+70,len*fs*0.6+70));el.style.width=w+'px';
  el.innerHTML='<b>'+'ABCD'[j]+'</b><span>'+esc(t)+'</span>';box.appendChild(el);
  return{el:el,j:j,v:vals[j],w:w,h:0,cx:x0+slot*(j+0.5),fx:0,fy:0,owner:-1,carried:false};
 });
 var mh=0;S.blocks.forEach(function(b){b.h=b.el.offsetHeight;mh=Math.max(mh,b.h)});
 var y0=Math.max(top+8,Math.min(H-mh-10,cy-mh/2));
 S.blocks.forEach(function(b){b.fx=(b.cx-b.w/2)/W;b.fy=(y0+(mh-b.h)/2)/H;placePx(b)});
}

/* ================= VÒNG LẶP ================= */
function loop(){
 cancelAnimationFrame(raf);var last=performance.now();
 var step=function(now){
  if(!S||!$('gmF'))return;raf=requestAnimationFrame(step);
  var dt=Math.min(0.05,(now-last)/1000);last=now;
  if(S.phase=='cal'&&S.cd){var left=3-Math.floor((Date.now()-S.cd)/1000),c=$('gmCount');if(c)c.textContent=left>0?left:'';if(left<=0)go()}
  if(S.phase=='play'&&!S.lock&&S.blocks.length){if(S.bot)botStep();S.sides.forEach(function(sd){move(sd,dt)})}
  else if(S.phase=='cal')S.sides.forEach(function(sd){sd.ph+=dt*SWING;sd.ang=(S.amp||1.1)*Math.sin(sd.ph)});
  draw();
  if(S.phase!='play'||S.lock)return;
  var el=Date.now()-S.t0,p=Math.min(1,el/S.T),bar=$('gmBar');
  if(bar){bar.firstChild.style.transform='scaleX('+(1-p).toFixed(3)+')';bar.classList.toggle('hot',p>0.8)}
  var sec=Math.ceil((1-p)*S.T/1000);if(sec<=5&&sec>0&&sec!==S.beat){S.beat=sec;snd('beat',sec)}
  var idle=S.sides.every(function(sd){return sd.state=='swing'});
  var gp=$('gmGap');
  if(S.vs&&S.first){var g=Math.max(0,GAP-(Date.now()-S.first)),rest=S.sides.filter(function(sd){return !sd.got})[0];
   if(gp)gp.textContent=rest&&g>0?'⏳ '+rest.p.n+' còn '+Math.ceil(g/1000)+' giây để gắp khối khác':'';}
  else if(gp&&gp.textContent)gp.textContent='';
  var allGot=S.sides.every(function(sd){return sd.got});
  var won=S.sides.some(function(sd){return sd.score>=WIN||sd.stone>=LOSE});
  if(idle&&(won||allGot||(S.vs&&S.first&&Date.now()-S.first>=GAP)||p>=1))finishQ(p>=1&&!S.first);
 };
 raf=requestAnimationFrame(step);
}
function tipOf(sd){return{x:sd.px+Math.sin(sd.ang)*sd.len,y:sd.py+Math.cos(sd.ang)*sd.len}}
function move(sd,dt){
 var H=S.H,W=S.W;
 if(sd.state=='swing'){sd.ph+=dt*SWING;sd.ang=(S.amp||1.1)*Math.sin(sd.ph);sd.len=26}
 else if(sd.state=='out'){
  sd.len+=dt*Math.max(420,H*1.05);var t=tipOf(sd);
  if(t.x<0||t.x>W||t.y>H){sd.state='back';return}
  for(var i=0;i<S.blocks.length;i++){var b=S.blocks[i];if(b.owner!=-1)continue;
   var bx=b.fx*W,by=b.fy*H;
   if(t.x>bx-18&&t.x<bx+b.w+18&&t.y>by-12&&t.y<by+b.h+12){grab(sd,b);break}}
 }else if(sd.state=='back'){
  var it=sd.item,sp=!it?Math.max(560,H*1.4):it.kind=='diamond'?Math.max(110,H*0.42):it.kind=='gold'?Math.max(90,H*0.32):Math.max(70,H*0.22);
  sd.len-=dt*sp;
  if(it){var t2=tipOf(sd);it.el.style.left=(t2.x-it.w/2)+'px';it.el.style.top=(t2.y+2)+'px'}
  if(sd.len<=26){sd.len=26;sd.state='swing';setPull(sd,false);if(it)arrive(sd,it);dynShow(sd)}
 }
}
/* Thuốc nổ: chỉ dùng khi đang kéo một khối lên. Khối bị phá (không tính điểm), dây rút về nhanh, được gắp lại khối khác. */
function boom(k){
 if(!S||S.phase!='play'||S.lock)return;var sd=S.sides[k];if(!sd)return;
 if(sd.dyn<=0||sd.state!='back'||!sd.item){snd('tap');return}
 var b=sd.item,f=$('gmF');sd.dyn--;sd.item=null;sd.got=false;b.owner=-2;b.carried=false;setPull(sd,false);
 var r=b.el.getBoundingClientRect(),fr=f.getBoundingClientRect(),bu=document.createElement('div');bu.className='gm-burst';bu.style.left=(r.left-fr.left+r.width/2)+'px';bu.style.top=(r.top-fr.top+r.height/2)+'px';f.appendChild(bu);setTimeout(function(){bu.remove()},700);
 b.el.classList.add('boom');setTimeout(function(){if(b.el)b.el.style.visibility='hidden'},560);
 var bub=document.createElement('div');bub.className='gm-bub';bub.style.left=sd.px+'px';bub.textContent='💥 Phá khối! Còn '+sd.dyn+' thuốc nổ';f.appendChild(bub);setTimeout(function(){bub.remove()},1900);
 dynShow(sd);snd('crash');
 /* Đối kháng: không còn ai giữ khối nào thì bỏ đếm 5 giây */
 if(S.vs&&!S.blocks.some(function(x){return x.owner>=0}))S.first=0;
}
function dynShow(sd){var e=$('gmD'+sd.k);if(!e)return;var h='';for(var i=0;i<DYN;i++)h+=dynSVG(i>=sd.dyn);e.innerHTML=h;e.classList.toggle('ready',sd.dyn>0&&sd.state=='back'&&!!sd.item)}
/* Thanh sức mạnh: mỗi viên đá làm tụt 1/3 */
function hpShow(sd,hit){var e=$('gmHp'+sd.k);if(!e)return;var left=Math.max(0,LOSE-sd.stone);e.firstChild.style.width=(left/LOSE*100)+'%';e.className='gm-hp h'+left;e.setAttribute('aria-label','Sức mạnh: còn '+left+'/'+LOSE);if(hit){void e.offsetWidth;e.classList.add('hit')}}
function setPull(sd,on){var m=$('gmM'+sd.k);if(m)m.innerHTML=minerSVG(sd.k,on,sd.tired)}
/* Gắp trúng khối: khối thuộc về người gắp, lập tức hoá thành vàng / kim cương / đá */
function grab(sd,b){
 var q=S.q,ok=A.judge(q,b.v),kind=ok?(q.l>=4?'diamond':'gold'):'stone';
 b.owner=sd.k;b.carried=true;b.kind=kind;sd.item=b;sd.state='back';sd.got=true;setPull(sd,true);dynShow(sd);
 b.el.classList.remove('aim');b.el.classList.add(kind);if(S.vs)b.el.classList.add('own'+sd.k);
 if(!S.first)S.first=Date.now();
 snd(ok?'happy':'crash');
}
function arrive(sd,b){
 var q=S.q,pts=b.kind=='diamond'?2:b.kind=='gold'?1:0;
 sd.score+=pts;if(b.kind=='diamond')sd.dia++;else if(b.kind=='gold')sd.gold++;else sd.stone++;
 if(pts){sd.stk++;if(sd.stk>sd.best)sd.best=sd.stk;sd.xp+=10+2*q.l+(pts>1?5:0)}else sd.stk=0;
 var pl=$('gmS'+sd.k);if(pl)pl.innerHTML=(S.vs?esc(sd.p.n)+': ':'')+'<b>'+sd.score+'</b>/'+WIN+' điểm · ⚫ '+sd.stone+'/'+LOSE+' đá'+(sd.stone>=LOSE?' 😵':'');if(pl)pl.classList.toggle('bad',sd.stone>=LOSE-1);
 var f=$('gmF'),bub=document.createElement('div');bub.className='gm-bub';bub.style.left=sd.px+'px';
 bub.textContent=b.kind=='diamond'?'💎 +2 kim cương!':b.kind=='gold'?'🟨 +1 vàng!':sd.stone>=LOSE?'😵 Viên đá thứ '+LOSE+' – thợ mỏ kiệt sức!':'⚫ Đá rồi! '+sd.stone+'/'+LOSE+' viên đá';if(sd.stone>=LOSE&&!sd.tired){sd.tired=true;setPull(sd,false)}hpShow(sd,b.kind=='stone');f.appendChild(bub);setTimeout(function(){bub.remove()},1900);
 b.el.classList.add('home');b.el.style.left=(sd.px-b.w/2)+'px';b.el.style.top=(sd.py-20)+'px';
 if(pts)snd('coin'in(window.SND||{})?'coin':'happy');
}

/* Vẽ dây gắp và móc */
function draw(){
 var cv=$('gmCv');if(!cv||!S.W)return;var c=cv.getContext('2d'),d=S.dpr||1;
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,S.W,S.H);
 var aimAny={};
 S.sides.forEach(function(sd){
  var t=tipOf(sd);
  c.strokeStyle='#2a1a0a';c.lineWidth=3;c.beginPath();c.moveTo(sd.px,sd.py);c.lineTo(t.x,t.y);c.stroke();
  /* tia ngắm mờ khi đang đung đưa: giúp nhìn dây thẳng hàng với khối nào */
  if(sd.state=='swing'&&S.phase=='play'&&!S.lock&&!sd.got){
   c.save();c.setLineDash([6,8]);c.strokeStyle=sd.k?'rgba(255,170,170,.55)':(S.vs?'rgba(160,200,255,.55)':'rgba(255,235,150,.55)');c.lineWidth=2;
   c.beginPath();c.moveTo(t.x,t.y);c.lineTo(sd.px+Math.sin(sd.ang)*S.H*1.6,sd.py+Math.cos(sd.ang)*S.H*1.6);c.stroke();c.restore();
   var hb=aimBlock(sd);if(hb)aimAny[hb.j]=1;
  }
  c.save();c.translate(t.x,t.y);c.rotate(-sd.ang);
  var open=sd.state=='out'?1:sd.item?0.2:0.6;
  c.strokeStyle='#3a3a3a';c.lineWidth=4;c.lineCap='round';
  c.beginPath();c.arc(0,0,5,0,Math.PI*2);c.fillStyle='#555';c.fill();
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-12-8*open,8,-6-6*open,20);c.stroke();
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(12+8*open,8,6+6*open,20);c.stroke();
  c.restore();
 });
 S.blocks.forEach(function(b){if(b.owner==-1&&b.el)b.el.classList.toggle('aim',!!aimAny[b.j])});
}
/* Khối nào đang nằm trên đường thẳng của dây */
function aimBlock(sd){
 var best=null,bd=1e9,sx=Math.sin(sd.ang),sy=Math.cos(sd.ang);
 S.blocks.forEach(function(b){if(b.owner!=-1)return;var bx=b.fx*S.W,by=b.fy*S.H;
  for(var L=30;L<S.H*1.6;L+=8){var x=sd.px+sx*L,y=sd.py+sy*L;if(x<0||x>S.W||y>S.H)break;
   if(x>bx-18&&x<bx+b.w+18&&y>by-12&&y<by+b.h+12){if(L<bd){bd=L;best=b}break}}});
 return best;
}

/* ================= HẾT CÂU ================= */
function finishQ(timeout){
 if(!S||S.lock)return;
 if(window.DTKLIC&&!DTKLIC.use(S.q))return;
 S.lock=true;var me=S,q=S.q;
 S.blocks.forEach(function(b){if(b.owner!=-1)return;if(A.judge(q,b.v))b.el.classList.add('right');else b.el.classList.add('dim')});
 var gp=$('gmGap');if(gp)gp.textContent='';
 var fb=$('gmFb'),ans=esc(A.ansText(q)),ex=q.e?'<small>'+esc(q.e)+'</small>':'';
 var res=S.sides.map(function(sd){var b=S.blocks.filter(function(x){return x.owner==sd.k})[0];return b?b.kind:null});
 var html;
 if(!S.vs){var k=res[0];html=k=='diamond'?'💎 Kim cương! +2 điểm':k=='gold'?'🟨 Vàng! +1 điểm':k=='stone'?'⚫ Gắp phải đá! Đáp án đúng: <b>'+ans+'</b>'+ex:'⏰ Hết giờ! Đáp án đúng: <b>'+ans+'</b>'+ex}
 else html=S.sides.map(function(sd,i){var k=res[i];return '<span style="color:'+COL[sd.k][1]+'">'+esc(sd.p.n)+'</span>: '+(k=='diamond'?'💎 +2':k=='gold'?'🟨 +1':k=='stone'?'⚫ 0':'— chưa gắp')}).join(' · ')+'<small>✔ Đáp án đúng: '+ans+(q.e?' – '+esc(q.e):'')+'</small>';
 fb.innerHTML=html;fb.className='gm-fb show';
 if(timeout&&!res.some(Boolean))snd('crash');
 var win=S.sides.some(function(sd){return sd.score>=WIN||sd.stone>=LOSE});
 var wait=win?1800:(q.e&&(res.indexOf('stone')>=0||!res.some(Boolean)||S.vs))?4200:2600;
 setTimeout(function(){if(S!==me||S.phase!='play')return;fb.className='gm-fb';if(win)end();else next()},wait);
}

/* ================= KẾT THÚC ================= */
function end(){
 if(!S)return;S.phase='end';
 if(window.DTKSACK&&DTKSACK.gcam)DTKSACK.gcam.stop();camStop();cancelAnimationFrame(raf);
 var res=S.sides.filter(function(sd){return !(S.bot&&sd.k)}).map(function(sd){return A.award(sd.p.n,{xp:sd.xp+(sd.score>=WIN?40:0),streak:sd.best,badges:sd.score>=WIN&&sd.stone<LOSE?['gold']:[]})});
 A.setScreen('result');
 var card=function(sd,mood){return '<div style="flex:1;min-width:160px"><div style="width:130px;height:108px;margin:0 auto">'+minerSVG(sd.k,mood&&!sd.tired,sd.tired)+'</div><b>'+AVH(sd.p.e)+' '+esc(sd.p.n)+'</b>'
  +'<div style="font-size:clamp(28px,5vw,40px);font-weight:900;color:#FFD84D">'+sd.score+' điểm</div>'
  +'<p style="margin:0">🟨 '+sd.gold+' vàng · 💎 '+sd.dia+' kim cương · ⚫ '+sd.stone+' đá</p></div>'};
 var head,body,party;
 if(S.vs){var a=S.sides[0],b=S.sides[1],oa=a.stone>=LOSE,ob=b.stone>=LOSE,w=oa!=ob?(oa?b:a):(a.score==b.score?null:(a.score>b.score?a:b));party=!!w;
  head=w?'🏆 '+esc(w.p.n)+' THẮNG!':'🤝 HAI BẠN HOÀ NHAU!';if(oa!=ob)head+='<br><small style="font-size:.5em">'+esc((oa?a:b).p.n)+' gắp phải '+LOSE+' viên đá, thợ mỏ kiệt sức</small>';body='<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">'+card(a,w===a)+card(b,w===b)+'</div>'}
 else{var sd=S.sides[0],out=sd.stone>=LOSE;party=sd.score>=WIN&&!out;head=party?'🏆 THỢ MỎ XUẤT SẮC!':out?'😵 THỢ MỎ KIỆT SỨC!':'⛏️ CỐ LÊN NHÉ!';body=card(sd,party)+(party?'':out?'<p>Em đã gắp phải '+LOSE+' viên đá nên thợ mỏ kiệt sức, không gắp được nữa. Chơi lại và nhớ dùng thuốc nổ để phá khối gắp nhầm nhé!</p>':'<p>Hết câu hỏi trước khi đủ '+WIN+' điểm. Chơi lại để đào thêm vàng!</p>')}
 document.getElementById('app').innerHTML=(party?A.confetti(30):'')+'<section class="hero center result'+(party?' win':'')+'"><h1 class="title sm">'+head+'</h1>'+body+'</section>'
  +'<div class="rewards">'+S.sides.map(function(sd,i){return A.rewardHTML(sd.p.n,sd.p.e,res[i])}).join('')+'</div><div class="cta"><button class="btn big" data-act="start">↻ Chơi lại</button><button class="btn ghost" data-act="menu">Đổi trò chơi</button></div>';
 snd(party?'win':'sad');A.celebrate(res);S=null;
}

/* ================= CAMERA: VẶN THÂN TRÊN =================
   Vặn người sang trái / phải làm hai vai "hẹp lại" khi nhìn từ camera (so với chiều dài thân từ vai đến hông)
   và một vai xa camera hơn vai kia. Máy tự học dáng đứng thẳng của từng bạn, vặn đủ mạnh thì phóng dây;
   phải quay về tư thế thẳng mới phóng được lần sau. */
function twistOf(lm){
 if(!lm||!lm[11]||!lm[12])return null;var v=function(p){return p&&(p.visibility==null||p.visibility>0.4)};
 if(!v(lm[11])||!v(lm[12]))return null;
 var w=Math.abs(lm[11].x-lm[12].x),ref=null;
 if(v(lm[23])&&v(lm[24]))ref=Math.abs((lm[23].y+lm[24].y)/2-(lm[11].y+lm[12].y)/2);
 return{w:w,r:ref&&ref>0.02?w/ref:null,dz:Math.abs((lm[11].z||0)-(lm[12].z||0)),fwd:armsFwd(lm,v,w),lm:lm};
}
/* Hai tay đưa thẳng ra trước: cả hai cổ tay ở khoảng ngang ngực – vai, nằm trước thân (gần camera hơn vai rõ rệt)
   và không dang rộng sang hai bên. */
function armsFwd(lm,v,w){
 /* Nhạy hơn: tay chĩa vào camera thường bị mờ nên chấp nhận độ tin cậy thấp; không bắt buộc độ sâu (z hay sai).
    Dựa vào hình: hai cổ tay và hai khuỷu tay cùng nâng lên ngang ngực, ở trước thân (không dang rộng);
    tay buông xuôi thì cổ tay ở dưới hông nên không bị nhầm. */
 var vv=function(p){return p&&(p.visibility==null||p.visibility>0.15)};
 if(!vv(lm[15])||!vv(lm[16]))return false;w=Math.max(w,0.02);
 var sy=(lm[11].y+lm[12].y)/2,sz=((lm[11].z||0)+(lm[12].z||0))/2,mx=(lm[11].x+lm[12].x)/2,hy=v(lm[23])&&v(lm[24])?(lm[23].y+lm[24].y)/2:sy+2.2*w,T=Math.max(hy-sy,w);
 var wr=function(p){return p.y>sy-0.9*w&&p.y<sy+0.62*T&&Math.abs(p.x-mx)<1.7*w};
 var el=function(p){return !vv(p)||p.y<sy+0.72*T};
 var deep=function(p){return (sz-(p.z||0))>0.5*w};
 return wr(lm[15])&&wr(lm[16])&&((el(lm[13])&&el(lm[14]))||(deep(lm[15])&&deep(lm[16])));
}
function onTw(k,o,now){
 if(!S)return;var sd=S.sides[k];if(!sd)return;
 if(!o){sd.seen=0;return}
 if(!sd.seen)sd.seen=now;
 /* Góc xoay ước lượng từ độ "hẹp lại" của hai vai so với lúc đứng thẳng: bề rộng vai nhìn thấy ≈ bề rộng thật × cos(góc).
    Dáng đứng thẳng được nhớ lâu (giảm rất chậm) để xoay giữ lâu cũng không làm máy "quên" bề rộng thật.
    Chỉ thả dây khi xoay khoảng 70° (cos ≈ 0,34; cho phép tới 0,40 vì máy thường thấy vai rộng hơn thật khi xoay mạnh)
    và giữ ít nhất 2 lần đo liên tiếp (khoảng 0,25 giây); phải quay về gần thẳng (dưới 35°) mới thả được lần sau. */
 var D=sd.tw||(sd.tw={b:0,wb:0,arm:true,n:0,hit:0});D.n++;
 if(o.r!=null)D.b=Math.max(o.r,D.b*0.997);D.wb=Math.max(o.w,D.wb*0.997);
 var hip=o.r!=null&&D.b>0,rr=hip?o.r/D.b:(D.wb?o.w/D.wb:1),deg=Math.acos(Math.max(0,Math.min(1,rr)))*180/Math.PI;
 var bar=$('gmTw'+k);if(bar){bar.style.width=Math.round(Math.min(1,deg/70)*100)+'%';bar.style.background=deg>=64?'#7CFF9E':'#FFD84D'}
 if(S.phase=='cal'){
  var all=S.sides.every(function(s){return (S.bot&&s.k==1)||s.seen&&now-s.seen>1200});
  if(all&&!S.cd){S.cd=Date.now();msgCal('✅ Máy đã nhận ra '+(S.vs?'cả hai bạn':'em')+'! Bắt đầu sau…')}
  else if(!S.cd)msgCal(S.vs?'👀 Đang nhận diện: '+S.sides.map(function(s){return (s.k?'Bạn bên phải ':'Bạn bên trái ')+(s.seen?'✅':'…')}).join(' · '):'👀 Đang nhận diện… đứng thẳng một chút');
  return;
 }
 if(D.n<10)return;
 /* Thuốc nổ: giữ hai tay ra trước 3 lần đo liên tiếp (~0,35 giây); hạ tay xuống mới dùng được lần sau */
 if(o.fwd&&deg<55){D.fh=(D.fh||0)+1;if(D.fh>=2&&D.farm!==false){D.farm=false;boom(k)}}else{D.fh=0;if(!o.fwd)D.farm=true}
 if(deg>=66)D.hit++;else D.hit=0;
 if(D.arm&&D.hit>=(hip?2:3)){D.arm=false;D.hit=0;fire(k)}
 else if(deg<35)D.arm=true;
}
function msgCal(t){var m=$('gmCalMsg');if(m)m.textContent=t}
var CAM={on:false,src:[],raf:0,last:0,devs:[],lastMx:null,lastT:[0,0]};
function camStart(){
 var me=S;
 if(!S.vs||S.bot){
  DTKSACK.gcam.start($('gmC0'),function(o,now){onTw(0,o,now)},twistOf).then(function(ok){
   if(S!==me)return;if(!ok){S.cam=false;msgCal('Không dùng được camera – bấm chuột, chạm hoặc nhấn phím ↓ để gắp.')}else msgCal('🧍 Bước vào giữa khung hình…');
  });return;
 }
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){S.cam=false;msgCal('Trình duyệt không hỗ trợ camera – dùng chuột và phím ↓.');return}
 var L=DTKSACK.gcam.lib;CAM.on=true;CAM.src=[];CAM.lastMx=null;CAM.lastT=[0,0];
 L.getStream(null).then(function(st0){
  if(S!==me||!CAM.on){st0.getTracks().forEach(function(t){t.stop()});return}
  var id0=(st0.getVideoTracks()[0].getSettings()||{}).deviceId;
  return navigator.mediaDevices.enumerateDevices().then(function(ds){
   CAM.devs=ds.filter(function(d){return d.kind=='videoinput'});
   /* Bắt đầu luôn chỉ mở MỘT camera (chia đôi khung hình). iPad/điện thoại có camera trước và sau – trước đây tự mở cả hai. Muốn mỗi phe một camera riêng thì chọn trong ô chọn camera. */var other=null;
   CAM.src[0]={stream:st0,dev:id0,sides:other?[0]:[0,1],shared:!other};
   attach(0,st0);if(!other)attach(1,st0);fillSel();
   msgCal('⏳ Đang tải bộ nhận dạng động tác…');
   return L.sharedPL().then(function(pl){CAM.src[0].pl=pl;if(other)return useDev(1,other.deviceId)});
  });
 }).then(function(){
  if(S!==me||!CAM.on)return;
  msgCal(CAM.src[0]&&CAM.src[0].shared?'🧍 Camera chung: bạn bên trái đứng trong vùng XANH, bạn bên phải trong vùng ĐỎ…':'🧍 Mỗi bạn bước vào khung hình camera của mình…');
  cancelAnimationFrame(CAM.raf);CAM.raf=requestAnimationFrame(camLoop);
 }).catch(function(e){
  if(S!==me)return;S.cam=false;msgCal(e&&e.name=='NotAllowedError'?'Chưa được phép dùng camera – dùng chuột và phím ↓.':'Không mở được camera – dùng chuột và phím ↓.');
 });
}
function attach(k,stream){var b=$('gmC'+k);if(!b)return;b.classList.toggle('mirror',DTKSACK.gcam.face()=='user');var v=b.querySelector('video');v.srcObject=stream;var p=v.play();if(p&&p.catch)p.catch(function(){})}
function fillSel(){
 [0,1].forEach(function(k){var s=$('gmSel'+k);if(!s)return;
  s.innerHTML=(CAM.devs.length<2?'':'<option value="">Camera chung (chia đôi)</option>')+CAM.devs.map(function(d,i){return '<option value="'+d.deviceId+'">'+esc(d.label||('Camera '+(i+1)))+'</option>'}).join('');
  var src=CAM.src[k]&&CAM.src[k].sides.indexOf(k)>=0?CAM.src[k]:CAM.src[0];s.value=src&&!src.shared?src.dev:'';
  s.hidden=CAM.devs.length<2;s.onchange=function(){useDev(k,s.value)};
 });
}
function useDev(k,id){
 var L=DTKSACK.gcam.lib,me=S;
 if(k==0){
  return L.getStream(id||null).then(function(st){
   if(S!==me){st.getTracks().forEach(function(t){t.stop()});return}
   var old=CAM.src[0];if(old&&old.stream&&!(CAM.src[1]&&CAM.src[1].stream===old.stream))old.stream.getTracks().forEach(function(t){t.stop()});
   CAM.src[0]={stream:st,dev:id,pl:old&&old.pl,sides:CAM.src[1]?[0]:[0,1],shared:!CAM.src[1]};attach(0,st);if(!CAM.src[1])attach(1,st);fillSel();
  });
 }
 var o=CAM.src[1];if(o){o.stream.getTracks().forEach(function(t){t.stop()});CAM.src[1]=null}
 if(!id){CAM.src[0].sides=[0,1];CAM.src[0].shared=true;attach(1,CAM.src[0].stream);fillSel();return Promise.resolve()}
 CAM.src[0].sides=[0];CAM.src[0].shared=false;
 return L.getStream(id).then(function(st){
  if(S!==me){st.getTracks().forEach(function(t){t.stop()});return}
  CAM.src[1]={stream:st,dev:id,sides:[1],shared:false};attach(1,st);fillSel();
  return (CAM.pl1?Promise.resolve(CAM.pl1):L.makePL(1).then(function(pl){CAM.pl1=pl;return pl})).then(function(pl){if(CAM.src[1])CAM.src[1].pl=pl});
 }).catch(function(){useDev(1,'')});
}
function camLoop(){
 if(!CAM.on||!S)return;CAM.raf=requestAnimationFrame(camLoop);
 var now=performance.now();if(now-CAM.last<Math.max(125,(CAM.cost||0)*3))return;CAM.last=now;if(document.hidden)return;
 var t0=performance.now(),L=DTKSACK.gcam.lib,user=DTKSACK.gcam.face()=='user',seen={};
 CAM.src.forEach(function(s){
  if(!s||!s.pl)return;var b=$('gmC'+s.sides[0]),v=b&&b.querySelector('video');if(!v||v.readyState<2||!v.videoWidth)return;
  var res;try{res=s.pl.detectForVideo(v,now)}catch(e){return}
  var poses=res&&res.landmarks||[];
  if(s.shared){
   var lm0=CAM.lastMx||(CAM.lastMx=[null,null]);[0,1].forEach(function(k){if(lm0[k]!=null&&now-(CAM.lastT[k]||0)>2500)lm0[k]=null});
   var as=L.split.assign(poses,user,lm0);
   [0,1].forEach(function(k){var a=as[k],c=$('gmC'+k),cv=c&&c.querySelector('canvas');
    if(cv){L.drawTo(cv,v,a?a.p:null,k?'#FF6F6F':'#4C9AFF');L.split.overlay(cv,k,user)}
    if(a){lm0[k]=a.mx;CAM.lastT[k]=now;var o=twistOf(a.p);if(o){seen[k]=1;onTw(k,o,now)}}});
  }else{
   var k=s.sides[0],best=null,bw=0;poses.forEach(function(p){var w=Math.abs(p[11].x-p[12].x);if(w>bw){bw=w;best=p}});
   L.drawTo(b.querySelector('canvas'),v,best,k?'#FF6F6F':'#4C9AFF');
   var o=twistOf(best);if(o){seen[k]=1;onTw(k,o,now)}
  }
 });
 S.sides.forEach(function(sd){if(!seen[sd.k])onTw(sd.k,null,now)});
 var dt=performance.now()-t0;CAM.cost=CAM.cost?CAM.cost*0.8+dt*0.2:dt;
}
function camStop(){CAM.on=false;cancelAnimationFrame(CAM.raf);CAM.src.forEach(function(s){if(s&&s.stream)s.stream.getTracks().forEach(function(t){t.stop()})});CAM.src=[]}

function stop(){cancelAnimationFrame(raf);camStop();if(S&&window.DTKSACK&&DTKSACK.gcam)DTKSACK.gcam.stop();S=null}
function click(a,v){
 if(a=='gdgo'){go();return true}
 if(a=='gddyn'){boom(+v);return true}
 if(a=='gdquit'){if(confirm('Dừng đào vàng và thoát?')){stop();A.menu()}return true}
 return false;
}
/* Đổi cỡ màn hình: nếu chưa ai gắp khối nào thì xếp lại cả hàng khối cho vừa màn hình mới */
var rzT=0;window.addEventListener('resize',function(){if(!S)return;setVh();clearTimeout(rzT);rzT=setTimeout(function(){if(!S)return;layout();if(S.phase=='play'&&!S.lock&&S.lab&&S.blocks.length&&S.blocks.every(function(b){return b.owner==-1}))makeBlocks(S.lab,S.vals)},120)});
window.DTKGOLD={start:start,stop:stop,click:click,S:function(){return S},fire:fire,onTw:onTw,twistOf:twistOf,minerSVG:minerSVG};
})();
