/* Nhảy bao bố: 2 đội Xanh và Đỏ thi đấu cùng lúc trên một màn hình, mỗi đội 10 câu.
   Đúng thì nhân vật nhảy 1 bước, sai thì đứng yên. Dùng các hàm chung trong app.js qua window.DTKAPI. */
(function(){
var A=window.DTKAPI;if(!A)return;
var N=10,TIME=30,S=null,tmr=null,esc=A.esc,shuf=A.shuf;
var NAME={b:'ĐỘI XANH',r:'ĐỘI ĐỎ'},LV=A.LVN;
function $(id){return document.getElementById(id)}
function snd(f,a){if(window.SND&&SND[f])SND[f](a)}
function setVh(){document.documentElement.style.setProperty('--vh',window.innerHeight+'px')}
function compact(){return window.matchMedia&&window.matchMedia('(max-height:540px) and (orientation:landscape)').matches}
function fit(el){
 if(!el)return;el.classList.remove('sm','xs','xxs');var p=el.parentNode;if(p)p.classList.remove('xxs');
 if(!compact())return;
 var over=function(){return el.scrollHeight>el.clientHeight+1};
 if(over()){el.classList.add('sm');if(over()){el.classList.add('xs');if(over()){el.classList.add('xxs');if(p)p.classList.add('xxs')}}}
}
/* ---------- Nhân vật trong bao bố (SVG) ---------- */
function face(k,mood){
 var C=k=='b'?{s:'#4C9AFF',d:'#1F5FCC'}:{s:'#FF6F6F',d:'#C62F35'},skin='#FFD9B8',ink='#2B1B12';
 var joy=mood=='joy',arms=joy
  ?'<path d="M34 80 L14 44 M86 80 L106 44" stroke="'+skin+'" stroke-width="9" stroke-linecap="round"/><circle cx="14" cy="42" r="7.5" fill="'+skin+'"/><circle cx="106" cy="42" r="7.5" fill="'+skin+'"/>'
  :'<ellipse cx="29" cy="94" rx="8" ry="9" fill="'+skin+'"/><ellipse cx="91" cy="94" rx="8" ry="9" fill="'+skin+'"/>';
 var eyes,mouth,extra='';
 if(mood=='happy'||joy){
  eyes='<path d="M42 45 Q49 36 56 45 M64 45 Q71 36 78 45" stroke="'+ink+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
  mouth='<path d="M45 54 Q60 80 75 54 Z" fill="#8B1E2D"/><path d="M51 66 Q60 73 69 66 Q60 61 51 66Z" fill="#FF8FA0"/>';
  extra='<circle cx="40" cy="57" r="5" fill="#FF9BA8" opacity=".75"/><circle cx="80" cy="57" r="5" fill="#FF9BA8" opacity=".75"/>';
  if(joy)extra+='<path d="M100 10 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z M12 14 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="#FFD43B"/>';
 }else if(mood=='sad'){
  eyes='<circle cx="49" cy="47" r="3.8" fill="'+ink+'"/><circle cx="71" cy="47" r="3.8" fill="'+ink+'"/><path d="M42 36 L56 41 M78 36 L64 41" stroke="'+ink+'" stroke-width="3.5" stroke-linecap="round"/>';
  mouth='<path d="M48 64 Q60 53 72 64" stroke="'+ink+'" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  extra='<path d="M44 53 q-5 9 0 12 q5 -3 0 -12z" fill="#6EC6FF"/>';
 }else if(mood=='cry'){
  eyes='<path d="M42 40 L55 46 L42 52 M78 40 L65 46 L78 52" stroke="'+ink+'" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  mouth='<path d="M45 68 Q60 52 75 68 Q60 62 45 68Z" fill="#8B1E2D"/>';
  extra='<path d="M46 54 q-7 14 -3 24 M74 54 q7 14 3 24" stroke="#6EC6FF" stroke-width="5" fill="none" stroke-linecap="round"/>';
 }else{
  eyes='<circle cx="49" cy="45" r="4.2" fill="'+ink+'"/><circle cx="71" cy="45" r="4.2" fill="'+ink+'"/><circle cx="50.5" cy="43.5" r="1.4" fill="#fff"/><circle cx="72.5" cy="43.5" r="1.4" fill="#fff"/>';
  mouth='<path d="M48 57 Q60 65 72 57" stroke="'+ink+'" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 }
 return '<svg viewBox="0 0 120 150" class="chr" aria-hidden="true">'
  +'<path d="M22 92 Q60 82 98 92 L108 138 Q60 152 12 138 Z" fill="#D8B27C" stroke="#97723F" stroke-width="3"/>'
  +'<path d="M28 106 H92 M24 120 H96" stroke="#B58C55" stroke-width="2.5" stroke-dasharray="5 4"/>'
  +'<rect x="38" y="68" width="44" height="30" rx="12" fill="'+C.s+'"/>'
  +'<rect x="24" y="86" width="72" height="10" rx="5" fill="'+C.d+'"/>'
  +arms
  +'<circle cx="60" cy="44" r="29" fill="'+skin+'"/>'
  +'<path d="M31 36 Q60 12 89 36 L89 30 Q60 4 31 30Z" fill="'+C.d+'"/><rect x="31" y="30" width="58" height="8" rx="4" fill="'+C.s+'"/>'
  +eyes+mouth+extra+'</svg>';
}
/* ---------- Chia đề cho hai đội ---------- */
function split(){
 /* Chỉ dùng câu trắc nghiệm nhiều lựa chọn và đúng/sai (trả lời được bằng động tác) */
 var P=A.pool().filter(function(q){return q.t=='mc'||q.t=='tf'});
 if(P.length<N)return null;
 var byL=function(a){return a.slice().sort(function(x,y){return x.l-y.l})},X,Y;
 if(P.length>=2*N){
  var s=byL(shuf(A.fresh(P).slice(0,Math.max(4*N,40)))),pick=[];
  for(var i=0;i<2*N;i++)pick.push(s[Math.floor(i*s.length/(2*N))]);
  X=[];Y=[];pick.forEach(function(q,i){(i%2?Y:X).push(q)});
 }else{var set=A.fresh(P).slice(0,N);X=set.slice();Y=set.slice()}
 return[byL(shuf(X)).map(A.prep),byL(shuf(Y)).map(A.prep)];
}
function mk(k,qs){return{k:k,qs:qs,i:0,ok:0,ms:0,lock:false,t0:0,done:false,mt:null}}
/* ---------- Giao diện ---------- */
function lane(k){
 var st='';for(var i=1;i<=N;i++)st+='<i data-n="'+i+'"></i>';
 return '<div class="sk-lane sk-l'+k+'" id="ln'+k+'" style="--p:0"><div class="sk-fin">🏁 ĐÍCH 🏁</div><div class="sk-steps">'+st+'</div><div class="sk-mv"><span class="sk-tag">'+NAME[k].replace('ĐỘI ','')+'</span><div class="sk-hp" id="hp'+k+'">'+face(k,'idle')+'</div></div></div>';
}
function start(){
 stop();
 var T=split();
 if(!T)return alert('Phạm vi này chưa đủ '+N+' câu trắc nghiệm và đúng/sai. Hãy chọn một chương hoặc tất cả các bài.');
 var cam=!!(A.skCam&&A.skCam());
 A.setScreen('sack');document.body.classList.add('sk-on');document.body.classList.toggle('sk-camon',cam);setVh();
 S={b:mk('b',T[0]),r:mk('r',T[1]),over:false,cam:cam};
 var pane=function(k){return '<section class="sk-p sk-p'+k+'" id="pn_'+k+'">'+(cam?camFrame(k):'')+'<div class="sk-body" id="pb_'+k+'"></div></section>'};
 document.getElementById('app').innerHTML='<div class="sk-top"><b>🦘 Nhảy bao bố</b><span>'+esc(A.scopeName())+(cam?' · 📷 trả lời bằng động tác':'')+'</span>'+botSel()+(cam?'<button class="btn ghost sm" data-act="skflip" aria-label="Đổi camera trước hoặc sau">🔄 '+(camFace()=='user'?'Camera trước':'Camera sau')+'</button>':'')+'<button class="btn ghost sm sk-snd" data-act="snd" aria-label="Bật hoặc tắt âm thanh">'+(window.SND&&!SND.isOn()?'🔇':'🔊')+'</button><button class="btn ghost sm" data-act="skquit">Thoát</button></div>'
  +'<div class="sk-rot">📱 Xoay ngang điện thoại để xem cả hai đội trên một màn hình, không phải cuộn.</div>'
  +(cam?'<div class="sk-legend">Đứng thẳng nhìn màn hình để máy ghi nhớ tư thế, rồi giữ động tác 1 giây để chốt: <b>A</b> ↩️ quay người sang trái · <b>B</b> quay sang phải ↪️ · <b>C</b> 👏 đưa hai tay lên vỗ tay · <b>D</b> 👐 mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên) · <b>Đúng</b> = quay trái · <b>Sai</b> = quay phải</div>':'')
  +'<div class="sk">'+pane('b')+'<div class="sk-stage"><div class="sk-lanes">'+lane('b')+lane('r')+'</div></div>'+pane('r')+'</div>';
 document.querySelector('.sk').classList.toggle('sk-bot',!!BOT);
 showQ(S.b);showQ(S.r);
 if(cam){
  /* Chờ camera sẵn sàng rồi mới tính giờ; quá 25 giây thì vẫn bắt đầu (chạm để trả lời) */
  S.wait=true;var w=document.createElement('div');w.id='skwait';w.className='sk-waitcam';w.innerHTML='<div><b>📷 Đang chuẩn bị camera…</b><small>Đồng hồ chỉ chạy khi camera đã sẵn sàng.</small><button class="btn ghost sm" data-act="skgo">Bắt đầu luôn (chạm để trả lời)</button></div>';
  document.querySelector('.sk').appendChild(w);var me=S;setTimeout(function(){if(S===me)camReady()},25000);
  camStart();
 }
 tmr=setInterval(tick,100);
}
function head(t){return '<div class="sk-h"><b>'+NAME[t.k]+'</b><span>Câu '+Math.min(t.i+1,N)+'/'+N+' – Đúng '+t.ok+'</span></div>'}
/* Nhãn động tác: dạng đầy đủ và dạng gọn (khi màn hình chật) */
var GMC=[['↩️ Quay trái','↩️'],['Quay phải ↪️','↪️'],['👏 Vỗ tay','👏'],['👐 Tay lên vai','👐']];
function body(t,q){
 var g=function(s){return S&&S.cam?'<i class="ges"><em class="gf">'+s[0]+'</em><em class="gc">'+s[1]+'</em></i>':''};
 if(q.t=='mc')return q.o.map(function(o,i){return '<button class="opt" data-act="sk" data-t="'+t.k+'" data-v="'+i+'"><b>'+'ABCD'[i]+'</b><span>'+esc(o)+'</span>'+g(GMC[i])+'</button>'}).join('');
 if(q.t=='tf')return '<button class="opt" data-act="sk" data-t="'+t.k+'" data-v="1"><b>Đ</b><span>Đúng</span>'+g(GMC[0])+'</button><button class="opt" data-act="sk" data-t="'+t.k+'" data-v="0"><b>S</b><span>Sai</span>'+g(GMC[1])+'</button>';
 return '<div class="row"><input id="skn_'+t.k+'" inputmode="decimal" autocomplete="off" placeholder="Nhập một con số" aria-label="Đáp án"><button class="btn" data-act="sk" data-t="'+t.k+'" data-v="num">Chốt</button></div>';
}
function showQ(t){
 var el=$('pb_'+t.k);if(!el||!S)return;
 t.armed=false;t.calm=0;t.hv=null;
 if(t.i>=N){t.done=true;el.innerHTML=head(t)+'<div class="sk-wait">'+(t.ok==N?'🎉 Đúng cả 10 câu!<br>Xuất sắc!':'Đã xong 10 câu!')+'<br><small>Đang chờ đội kia…</small></div>';return check()}
 var q=t.qs[t.i];t.lock=false;t.t0=Date.now();
 el.innerHTML=head(t)+'<div class="sk-bar"><i id="bar_'+t.k+'"></i></div><div class="sk-q"><small>'+esc(q.c)+' – '+LV[q.l-1]+(A.sayB?' '+A.sayB(q,t.k):'')+'</small><p>'+esc(q.q)+'</p>'+A.qImg(q,'gm')+'</div><div class="sk-a">'+body(t,q)+'</div><div class="sk-fb" id="fb_'+t.k+'" role="status"></div>';
 fit(el);botPlay(t);
}
/* ---------- Nhân vật phản ứng ---------- */
function setMood(t,m){var hp=$('hp'+t.k);if(hp)hp.innerHTML=face(t.k,m)}
function cls(t,c){var hp=$('hp'+t.k);if(!hp)return;hp.classList.remove('hop','shake','party');void hp.offsetWidth;if(c)hp.classList.add(c)}
function hop(t){
 var ln=$('ln'+t.k);if(!ln)return;
 ln.style.setProperty('--p',t.ok);
 setMood(t,t.ok>=N?'joy':'happy');cls(t,'hop');
 var f=document.createElement('span');f.className='sk-fl';f.textContent='+1 🎉';ln.querySelector('.sk-mv').appendChild(f);setTimeout(function(){f.remove()},1000);
 clearTimeout(t.mt);
 if(t.ok>=N)t.mt=setTimeout(function(){cls(t,'party')},600);else t.mt=setTimeout(function(){setMood(t,'idle')},1100);
}
function wrong(t){setMood(t,'sad');cls(t,'shake');clearTimeout(t.mt);t.mt=setTimeout(function(){if(S&&!S.over){setMood(t,'idle');cls(t,'')}},1500)}
/* ---------- Trả lời ---------- */
/* Đội Đỏ do người chơi hoặc BOT (1 Đạt, 2 Khá, 3 Giỏi): [tỉ lệ đúng, giây nhanh nhất, giây chậm nhất] */
var BOT=0;try{BOT=+localStorage.getItem('sk_bot')||0}catch(e){}
var BOTS=[null,[.5,8,13],[.7,6,10],[.9,4,8]];
function botSel(){return '<select id="skbot" class="btn ghost sm" aria-label="Đối thủ">'+['👤 Đấu với người chơi','🤖 BOT Đạt','🤖 BOT Khá','🤖 BOT Giỏi'].map(function(n,i){return '<option value="'+i+'"'+(i==BOT?' selected':'')+'>'+n+'</option>'}).join('')+'</select>'}
document.addEventListener('change',function(e){if(e.target.id!=='skbot')return;BOT=+e.target.value;try{localStorage.setItem('sk_bot',BOT)}catch(x){}start()});
function botPlay(t){
 var me=S,i=t.i,b=BOTS[BOT];if(!b||t.k!=='r')return;
 setTimeout(function go(){
  if(S!==me||S.over||t.i!==i||t.lock)return;
  if(S.wait)return setTimeout(go,1000);
  var q=t.qs[i],ok=Math.random()<b[0],v=q.t=='mc'?(ok?q.a:(q.a+1+Math.floor(Math.random()*(q.o.length-1)))%q.o.length):q.t=='tf'?((!!q.a)===ok?1:0):(ok?q.a:Number(q.a)+1);
  pick(t,v,true);
 },(b[1]+Math.random()*(b[2]-b[1]))*1000);
}
function pick(t,v,bot){
 var isBot=BOT&&t.k==='r';if(isBot&&!bot&&v!==null)return;
 if(!S||S.over||t.lock||t.done)return;
 if(!isBot&&window.DTKLIC&&!DTKLIC.use(t.qs[t.i]))return;
 t.lock=true;
 var q=t.qs[t.i],ok=A.judge(q,v);t.ms+=Math.min(TIME*1000,Date.now()-t.t0);
 var el=$('pb_'+t.k);
 [].forEach.call(el.querySelectorAll('.opt'),function(b){var i=+b.getAttribute('data-v'),right=q.t=='mc'?i==q.a:(i==1)==q.a;if(right)b.classList.add('ok');else if(v!==null&&String(b.getAttribute('data-v'))==String(v))b.classList.add('bad');b.disabled=true});
 var inp=$('skn_'+t.k);if(inp)inp.disabled=true;
 $('fb_'+t.k).textContent=ok?'✅ Đúng rồi! Nhảy 1 bước!':(v===null?'⏰ Hết giờ! ':'❌ Sai rồi! ')+'Đáp án: '+A.ansText(q)+(q.e?' – '+q.e:'');
 fit(el);
 if(ok){t.ok++;hop(t);snd('happy')}else{wrong(t);snd('sad')}
 /* Khung của đội: xanh khi đúng, đỏ khi sai */
 var pn=$('pn_'+t.k);if(pn){pn.classList.remove('flash-ok','flash-bad');void pn.offsetWidth;pn.classList.add(ok?'flash-ok':'flash-bad');clearTimeout(t.ft);t.ft=setTimeout(function(){pn.classList.remove('flash-ok','flash-bad')},ok?1500:2300)}
 var sp=el.querySelector('.sk-h span');if(sp)sp.textContent='Câu '+Math.min(t.i+1,N)+'/'+N+' – Đúng '+t.ok;
 var me=S;setTimeout(function(){if(S!==me||S.over)return;t.i++;showQ(t)},ok?1100:(q.e?2600:1800));
}
function tick(){
 if(!S||S.over||!document.querySelector('.sk')){clearInterval(tmr);return}
 if(S.wait)return;
 var mn=99;
 [S.b,S.r].forEach(function(t){
  if(t.done||t.lock)return;
  var left=Math.max(0,TIME-(Date.now()-t.t0)/1000),bar=$('bar_'+t.k);
  if(bar)bar.style.width=left/TIME*100+'%';
  if(left<mn)mn=left;
  if(left<=0)pick(t,null);
 });
 if(mn>0&&mn<=5)snd('beat',mn);
}
/* ---------- Kết thúc ---------- */
function check(){if(S&&S.b.done&&S.r.done&&!S.over)setTimeout(finish,900)}
function sec(ms){return (ms/1000).toFixed(1).replace('.',',')+' giây'}
function finish(){
 if(!S||S.over)return;S.over=true;clearInterval(tmr);
 var a=S.b,b=S.r,w=null,why='';
 if(a.ok!=b.ok){w=a.ok>b.ok?a:b;why='Đúng nhiều câu hơn'}
 else if(Math.abs(a.ms-b.ms)>=10){w=a.ms<b.ms?a:b;why='Bằng số câu đúng, đội trả lời nhanh hơn thắng'}
 var l=w?(w===a?b:a):null,ti;
 if(w){setMood(w,'joy');cls(w,'party');setMood(l,'cry');cls(l,'shake');snd('win');setTimeout(function(){snd('sad')},1800);ti='🏆 '+NAME[w.k]+' CHIẾN THẮNG!'}
 else{setMood(a,'happy');setMood(b,'happy');snd('win');ti='🤝 HAI ĐỘI HOÀ NHAU!'}
 var big=function(t,m){return '<div class="sk-who">'+face(t.k,m)+'<b>'+NAME[t.k]+'</b><small>Đúng '+t.ok+'/'+N+' – '+sec(t.ms)+'</small></div>'};
 var d=document.createElement('div');d.className='sk-end ovl';d.id='skend';
 d.innerHTML=(w?A.confetti(26):'')+'<div class="sk-card"><h1>'+ti+'</h1><div class="sk-two">'+(w?big(w,'joy')+big(l,'cry'):big(a,'happy')+big(b,'happy'))+'</div><p>'+(why||'Cùng số câu đúng và thời gian trả lời gần như bằng nhau.')+'</p><button class="btn big" data-act="start">↻ Chơi lại</button> <button class="btn ghost" data-act="menu">Đổi trò chơi</button></div>';
 document.body.appendChild(d);
}
function stop(){camStop();document.body.classList.remove('sk-on','sk-camon');clearInterval(tmr);if(S)S.over=true;S=null;var e=$('skend');if(e)e.remove()}
/* Nhận các nút bấm thuộc trò này; trả về true nếu đã xử lý */
function click(a,v,b){
 if(a=='skflip'){
  if(!S||!S.cam)return true;
  A.setSkFace(camFace()=='user'?'environment':'user');
  b.textContent='🔄 '+(camFace()=='user'?'Camera trước':'Camera sau');
  camStop();['b','r'].forEach(function(k){var s=$('csel_'+k);if(s)s.value=''});camStart();return true;
 }
 if(a=='skgo'){camReady();return true}
 if(a=='skquit'){if(confirm('Thoát trò Nhảy bao bố?')){stop();A.menu()}return true}
 if(a!='sk')return false;
 var t=S&&S[b.getAttribute('data-t')];if(!t)return true;
 if(v=='num'){var inp=$('skn_'+t.k);if(inp&&inp.value.trim())pick(t,inp.value)}else pick(t,v);
 return true;
}
window.addEventListener('resize',function(){if(S){setVh();fit($('pb_b'));fit($('pb_r'))}});
document.addEventListener('keydown',function(e){if(e.key=='Enter'&&S&&e.target.id&&e.target.id.indexOf('skn_')==0){var t=S[e.target.id.slice(4)];if(t&&e.target.value.trim())pick(t,e.target.value)}});
/* ================= TRẢ LỜI BẰNG ĐỘNG TÁC QUA CAMERA =================
   Dùng MediaPipe Pose Landmarker (chạy trên máy, không gửi hình ảnh đi đâu).
   Mặc định 1 camera chia đôi: Đội Xanh đứng bên trái màn hình, Đội Đỏ bên phải.
   Máy có từ 2 camera thì mỗi đội có thể chọn camera riêng. */
var MPV='0.10.14',MPCDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@'+MPV,
 MPMODEL='https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
 HOLD=1000,CAM={on:false,src:{},raf:0,last:0,devs:[]},MPLIB=null,PL={};
var GNAME={L:'↩️ Quay trái',R:'Quay phải ↪️',C:'👏 Vỗ tay',D:'👐 Tay lên vai (mở rộng)'};
function camFrame(k){return '<div class="sk-cam" id="cam_'+k+'"><div class="sk-cin"><video playsinline muted autoplay></video><canvas></canvas></div><span class="sk-ctag">'+(k=='b'?'Đội Xanh':'Đội Đỏ')+'</span><span class="sk-cges" id="ges_'+k+'"></span><div class="sk-cst" id="cst_'+k+'">📷 Đang mở camera…</div><select class="sk-csel" id="csel_'+k+'" aria-label="Chọn camera" hidden></select></div>'}
function camMsg(k,m){var e=$('cst_'+k);if(e){e.textContent=m||'';e.hidden=!m}}
function vis(p){return !!p&&(p.visibility==null||p.visibility>0.35)}
/* Nhận dạng động tác từ các điểm mốc cơ thể (toạ độ ảnh 0–1, trục y hướng xuống).
   11/12: vai trái/phải, 13/14: khuỷu tay, 15/16: cổ tay (trái/phải của chính học sinh). */
/* Động tác giống trò Giải cứu: A quay người sang trái 'L', B quay sang phải 'R', C đưa hai tay lên vỗ tay 'C', D mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên) 'D'.
   Mỗi người chơi có một bộ nhận dạng riêng; bộ này tự ghi nhớ tư thế chuẩn (đứng thẳng, nhìn màn hình) từ khoảng 12 khung hình đầu,
   rồi cập nhật dần khi người chơi tiến lại gần hoặc lùi ra xa. Toạ độ quy về đơn vị chiều cao khung hình (ar = rộng/cao). */
function hyp(a,b){return Math.sqrt(a*a+b*b)}
function makeBody(){
 var o={B:null,LAST:null,acc:null,n:0};
 o.reset=function(){o.B=null;o.acc=null;o.n=0};
 o.prog=function(){return o.B?1:Math.min(1,o.n/12)};
 o.classify=function(lm,ar){
  o.LAST=null;if(!lm)return null;ar=ar||4/3;
  var P=function(i){var p=lm[i];return p?{x:p.x*ar,y:p.y,z:(p.z||0)*ar,v:p.visibility==null?1:p.visibility}:{x:0,y:0,z:0,v:0}};
  var ls=P(11),rs=P(12),le=P(13),re=P(14),no=P(0),lw=P(15),rw=P(16),li=P(19),ri=P(20);
  if(ls.v<.4||rs.v<.4)return null;
  var mx=(ls.x+rs.x)/2,my=(ls.y+rs.y)/2,sw=hyp(ls.x-rs.x,ls.y-rs.y),nOk=no.v>.4,hy=nOk?my-no.y:null,L=o.LAST={sw:sw,my:my,hy:hy,sg:ls.x>rs.x?1:-1};
  var B=o.B;
  if(!B){
   /* Ghi nhớ tư thế chuẩn: chỉ lấy khung hình nhìn thẳng, hai tay để dưới vai; tư thế thay đổi nhiều thì đo lại từ đầu */
   var low=function(w){return w.v<.4||w.y>my-0.2*sw};
   if(hy==null||hy<=0||sw<0.03||!low(lw)||!low(rw)||Math.abs(no.x-mx)>0.15*sw)return null;
   if(o.acc){var m=o.acc.sw/o.n;if(Math.abs(sw-m)>0.25*m){o.acc=null;o.n=0}}
   if(!o.acc)o.acc={sw:0,y:0,ny:0};
   o.acc.sw+=sw;o.acc.y+=my;o.acc.ny+=hy;o.n++;
   if(o.n>=12){var a=o.acc,n=o.n;o.B={sw:a.sw/n,y:a.y/n,ny:Math.max(0.02,a.ny/n),sg:L.sg}}
   return null;
  }
  var up=function(w){return w.v>.4&&w.y<my-0.45*B.sw};
  var off=nOk?(no.x-mx)/B.sw*B.sg:0,dz=(ls.z-rs.z)/B.sw,g=null;
  if(up(lw)&&up(rw)&&hyp(lw.x-rw.x,lw.y-rw.y)<1.5*B.sw)g='C';
  else{
   /* Xét quay người trước cúi người: khi quay nghiêng hai vai chụm lại; khi cúi thì vai rộng ra vì gần camera hơn */
   var narrow=sw<0.72*B.sw;
   if(narrow&&(Math.abs(dz)>0.3||Math.abs(off)>0.14))g=Math.abs(dz)>0.3?(dz>0?'L':'R'):(off>0?'L':'R');
   else if(Math.abs(off)>0.34&&sw<0.86*B.sw)g=off>0?'L':'R';
   /* D: 2 tay mở rộng vai và đặt trên vai (cùi chỏ hướng ra 2 bên) */
   else if(!narrow&&le.v>.35&&re.v>.35&&lw.v>.35&&rw.v>.35&&(le.x-ls.x)*(ls.x>rs.x?1:-1)>=.22*sw&&(re.x-rs.x)*(ls.x>rs.x?1:-1)<=-.22*sw&&hyp(le.x-re.x,le.y-re.y)>=1.5*sw&&le.y>my-.38*sw&&le.y<my+.62*sw&&re.y>my-.38*sw&&re.y<my+.62*sw&&!(lw.y<my-.42*sw&&rw.y<my-.42*sw)&&lw.y>my-.45*sw&&lw.y<my+.52*sw&&rw.y>my-.45*sw&&rw.y<my+.52*sw){
    var dTo=function(w,f,sh){var d=hyp(w.x-sh.x,w.y-sh.y);if(f.v>.35)d=Math.min(d,hyp(f.x-sh.x,f.y-sh.y));return d};
    if(dTo(lw,li,ls)<.58*sw&&dTo(rw,ri,rs)<.58*sw&&hyp(lw.x-rw.x,lw.y-rw.y)>.45*sw)g='D';
   }
  }
  if(!g&&nOk&&Math.abs(off)<0.1&&!up(lw)&&!up(rw)&&hy>0.7*B.ny){
   var k=sw>0.8*B.sw?0.03:0.01;B.sw+=(sw-B.sw)*k;B.y+=(my-B.y)*k;B.ny+=(hy-B.ny)*k;B.sg=L.sg;
  }
  return g;
 };
 return o;
}
var BODY={b:makeBody(),r:makeBody()};
function classify(lm,ar){return BODY.b.classify(lm,ar)}
/* Đáp án: trắc nghiệm A–D → 0–3; đúng/sai: A (quay trái) = Đúng, B (quay phải) = Sai */
function gestVal(q,g){if(!g)return null;if(q.t=='tf')return g=='L'?'1':g=='R'?'0':null;return {L:'0',R:'1',C:'2',D:'3'}[g]}
/* Mô hình nhận dạng (~5,5 MB) lưu trong Cache Storage: chỉ tải lần đầu, lần sau mở từ máy (iPad hay phải tải lại) */
var MODELBUF=null;
function modelBuf(){
 if(MODELBUF)return MODELBUF;
 var get=function(){return fetch(MPMODEL).then(function(r){if(!r.ok)throw new Error('model '+r.status);return r.arrayBuffer()})};
 MODELBUF=(window.caches?caches.open('dtk-pose-v1').then(function(c){
  return c.match(MPMODEL).then(function(r){
   if(r)return r.arrayBuffer();
   return get().then(function(b){c.put(MPMODEL,new Response(b.slice(0))).catch(function(){});return b});
  });
 }).catch(get):get());
 MODELBUF.catch(function(){MODELBUF=null});
 return MODELBUF;
}
function loadLib(){if(MPLIB)return MPLIB;var imp=new Function('u','return import(u)');MPLIB=imp(MPCDN+'/vision_bundle.mjs').then(function(m){return m.FilesetResolver.forVisionTasks(MPCDN+'/wasm').then(function(fs){return{m:m,fs:fs}})});MPLIB.catch(function(){MPLIB=null});return MPLIB}
/* Safari (Mac, iPhone, iPad – kể cả Chrome trên iPhone vì cùng nhân WebKit): chế độ GPU của MediaPipe hay tạo được
   nhưng nhận dạng lỗi/không ra kết quả → dùng CPU ngay. Trình duyệt khác: thử GPU, lỗi liên tục thì tự chuyển sang CPU. */
var IS_WK=(function(){var u=navigator.userAgent||'';return /iPhone|iPad|iPod/.test(u)||(/Safari\//.test(u)&&!/Chrome\/|Chromium\/|Edg\/|OPR\/|Firefox\//.test(u))||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1)})();
/* ===== Nhận dạng trong LUỒNG PHỤ (pose-worker.js) =====
   Trước đây MediaPipe chạy chung luồng với phần vẽ trò chơi: mỗi lần nhận dạng (30–100 ms trên máy cũ) làm hình đứng lại → giật.
   Nay trang chính chỉ chụp một khung hình nhỏ 320 px (~2 ms) gửi sang luồng phụ, rồi dùng kết quả mới nhất đã có.
   Safari giữ cách cũ (đã chạy tốt trên Mac/iPhone). Luồng phụ lỗi thì tự quay về cách cũ. */
var USE_WORKER=!IS_WK&&typeof Worker!='undefined'&&typeof OffscreenCanvas!='undefined';
function workerPL(n){
 return modelBuf().catch(function(){return null}).then(function(MB){return new Promise(function(res,rej){
  var wk;try{wk=new Worker('pose-worker.js?v=125')}catch(e){rej(e);return}
  var to=setTimeout(function(){wk.terminate();rej(new Error('worker timeout'))},45000);
  wk.onerror=function(){clearTimeout(to);wk.terminate();rej(new Error('worker error'))};
  wk.onmessage=function(e){var m=e.data;if(m.type==='ready'){clearTimeout(to);res(wrapWorker(wk,n))}else if(m.type==='error'){clearTimeout(to);wk.terminate();rej(new Error(m.msg))}};
  wk.postMessage({type:'init',cdn:MPCDN,model:MPMODEL,buf:MB,n:n,gpu:true});
 })});
}
function wrapWorker(wk,n){
 var w={worker:true,busy:0,res:{landmarks:[]},bad:0,lastT:0,id:0,cv:document.createElement('canvas'),lastV:null,main:null};
 var g=w.cv.getContext('2d',{willReadFrequently:true});
 wk.onmessage=function(e){var m=e.data;if(m.type!=='res')return;w.busy=0;
  if(m.err){w.err=m.err;w.errs=(w.errs||0)+1;w.bad++}else{w.bad=0;w.ok=(w.ok||0)+1;w.res={landmarks:m.lm||[]}}};
 w.detectForVideo=function(v,t){
  if(w.main)return w.main.detectForVideo(v,t);
  if(w.bad>=8){ /* luồng phụ lỗi liên tục → chuyển hẳn về cách cũ */
   if(!w.fb){w.fb=mainPL(n).then(function(p){w.main=p;try{wk.terminate()}catch(_){}}).catch(function(){})}
   throw new Error(w.err||'worker detect error');
  }
  if(v!==w.lastV){w.lastV=v;w.res={landmarks:[]}}
  var now=Date.now();if(w.busy&&now-w.busy>2500)w.busy=0; /* lỡ mất kết quả thì gửi lại */
  if(!w.busy){
   var vw=v.videoWidth||v.width,vh=v.videoHeight||v.height;
   if(vw&&vh){
    var W=320,H=Math.round(320*vh/vw);if(w.cv.width!==W||w.cv.height!==H){w.cv.width=W;w.cv.height=H}
    g.drawImage(v,0,0,W,H);var d=g.getImageData(0,0,W,H);
    t=Math.max(t,w.lastT+1);w.lastT=t;w.busy=now;
    wk.postMessage({type:'frame',id:++w.id,buf:d.data.buffer,w:W,h:H,t:t},[d.data.buffer]);
   }
  }
  return w.res;
 };
 w.close=function(){try{wk.terminate()}catch(e){}if(w.main)w.main.close()};
 return w;
}
function makePL(n){
 if(USE_WORKER)return workerPL(n).catch(function(){return mainPL(n)});
 return mainPL(n);
}
function mainPL(n){
 return Promise.all([loadLib(),modelBuf().catch(function(){return null})]).then(function(A2){var L=A2[0],MB=A2[1];
  /* Safari: OffscreenCanvas + WebGL của Safari hay lỗi → đưa cho MediaPipe một <canvas> thường để xử lý ảnh */
  var o=function(d){var x={baseOptions:MB?{modelAssetBuffer:new Uint8Array(MB.slice(0)),delegate:d}:{modelAssetPath:MPMODEL,delegate:d},runningMode:'VIDEO',numPoses:n,minPoseDetectionConfidence:0.5,minTrackingConfidence:0.5};if(IS_WK)x.canvas=document.createElement('canvas');return x};
  var cpu=function(){return L.m.PoseLandmarker.createFromOptions(L.fs,o('CPU'))};
  var first=IS_WK?cpu():L.m.PoseLandmarker.createFromOptions(L.fs,o('GPU')).catch(cpu);
  return first.then(function(raw){
   /* Vỏ bọc: thời điểm luôn tăng dần (MediaPipe báo lỗi nếu trùng), đếm lỗi để chuyển GPU → CPU */
   var w={raw:raw,cpu:IS_WK,bad:0,lastT:0,swapping:false};
   w.detectForVideo=function(v,t){
    if(!w.raw)throw new Error('pl not ready');
    t=Math.max(t,w.lastT+1);w.lastT=t;
    try{var r=w.raw.detectForVideo(v,t);w.bad=0;w.ok=(w.ok||0)+1;return r}
    catch(e){w.err=String(e&&e.message||e).slice(0,140);w.errs=(w.errs||0)+1;
     if(++w.bad>=8&&!w.cpu&&!w.swapping){w.swapping=true;cpu().then(function(c){try{w.raw.close()}catch(_){}w.raw=c;w.cpu=true;w.bad=0;w.swapping=false}).catch(function(){w.swapping=false})}
     throw e;
    }
   };
   w.close=function(){try{w.raw&&w.raw.close()}catch(e){}};
   return w;
  });
 }).then(function(pl){
  /* Chạy thử một lần trên ảnh trống: lần nhận dạng đầu tiên luôn rất chậm, làm trước để vào trận không bị khựng */
  try{var c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').fillRect(0,0,64,64);pl.detectForVideo(c,performance.now())}catch(e){}
  return pl;
 });
}
/* Tải sẵn bộ nhận dạng (gọi từ màn hình chuẩn bị). Dùng chung một lần tải cho cả trận. */
function sharedPL(){if(!PL.p){PL.p=makePL(2).then(function(pl){PL.shared=pl;return pl});PL.p.catch(function(){PL.p=null})}return PL.p}
function preload(){if(!navigator.mediaDevices)return;sharedPL().catch(function(){})}
/* Trận đấu chỉ bắt đầu tính giờ khi camera và bộ nhận dạng đã sẵn sàng */
function camReady(){if(!S||!S.wait)return;S.wait=false;var w=$('skwait');if(w)w.remove();[S.b,S.r].forEach(function(t){if(!t.lock&&!t.done)t.t0=Date.now()})}
/* Camera trước ('user') hay camera sau ('environment'). Camera trước hiển thị kiểu soi gương; camera sau hiển thị như ảnh thật. */
function camFace(){return A.skFace?A.skFace():'user'}
/* Khi có camera đang chạy: body có lớp cam-live → CSS tắt bớt hiệu ứng nặng (bóng đổ, chuyển động trang trí), 3D chạy 30 hình/giây.
   Ảnh 480×360 là đủ: bộ nhận dạng chỉ dùng ảnh 256×256, ảnh nhỏ hơn giúp máy nhẹ hơn nhiều. */
var LIVE=[],liveT=0;
function liveWatch(st){LIVE.push(st);document.body.classList.add('cam-live');if(!liveT)liveT=setInterval(function(){LIVE=LIVE.filter(function(s){return s.getTracks().some(function(t){return t.readyState=='live'})});if(!LIVE.length){document.body.classList.remove('cam-live');clearInterval(liveT);liveT=0}},1500)}
function getStream(id){var c={audio:false,video:{width:{ideal:480},height:{ideal:360},frameRate:{ideal:24,max:30}}};if(id)c.video.deviceId={exact:id};else c.video.facingMode={ideal:camFace()};return navigator.mediaDevices.getUserMedia(c).then(function(st){liveWatch(st);return st})}
function attach(k,stream,shared){var f=$('cam_'+k);if(!f)return;f.classList.toggle('half',!!shared);f.classList.toggle('right',!!shared&&k=='r');var v=f.querySelector('video');v.srcObject=stream;var p=v.play();if(p&&p.catch)p.catch(function(){})}
/* Mỗi nguồn: {id, stream, video, teams:['b','r'] hoặc ['b'], pl} */
function camStart(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){['b','r'].forEach(function(k){camMsg(k,'Trình duyệt này không hỗ trợ camera. Hãy chạm để chọn đáp án.')});camReady();return}
 CAM.on=true;CAM.src={};BODY.b.reset();BODY.r.reset();CAM.mirror=camFace()=='user';document.body.classList.toggle('sk-nomirror',!CAM.mirror);
 ['b','r'].forEach(function(k){camMsg(k,'📷 Đang mở camera '+(CAM.mirror?'trước':'sau')+'…')});
 getStream(null).then(function(stream){
  if(!CAM.on){stream.getTracks().forEach(function(t){t.stop()});return}
  CAM.src.shared={stream:stream,teams:BOT?['b']:['b','r']};attach('b',stream,!BOT);if(!BOT)attach('r',stream,true);
  camMsg('b','⏳ Đang tải bộ nhận dạng động tác…');camMsg('r','⏳ Đang tải bộ nhận dạng động tác…');
  navigator.mediaDevices.enumerateDevices().then(function(ds){CAM.devs=ds.filter(function(d){return d.kind=='videoinput'});if(CAM.devs.length>1)['b','r'].forEach(fillSel)}).catch(function(){});
  /* Camera đã chạy: đồng hồ chờ đến khi máy ghi nhớ xong tư thế chuẩn của cả hai đội (hoặc hết 25 giây chờ) */
  return sharedPL().then(function(pl){if(!CAM.on)return;camMsg('b','');camMsg('r','');CAM.raf=requestAnimationFrame(loop);var w=$('skwait'),s=w&&w.querySelector('small');if(s)s.textContent='Mỗi đội đứng thẳng, nhìn vào màn hình để máy ghi nhớ tư thế…'});
 }).catch(function(e){
  var m=e&&e.name=='NotAllowedError'?'Chưa được phép dùng camera. Hãy cho phép quyền camera rồi chơi lại, hoặc chạm để chọn đáp án.':'Không mở được camera hoặc bộ nhận dạng (cần mạng ở lần đầu). Hãy chạm để chọn đáp án.';
  ['b','r'].forEach(function(k){camMsg(k,m)});camReady();
 });
}
function fillSel(k){
 if(BOT)return;
 var s=$('csel_'+k);if(!s)return;
 s.innerHTML='<option value="">Camera chung (chia đôi)</option>'+CAM.devs.map(function(d,i){return '<option value="'+d.deviceId+'">'+A.esc(d.label||('Camera '+(i+1)))+'</option>'}).join('');
 s.hidden=false;s.onchange=function(){useOwn(k,s.value)};
}
/* Cho một đội dùng camera riêng (hoặc quay lại dùng chung) */
function useOwn(k,id){
 BODY[k].reset();var old=CAM.src[k];if(old){old.stream.getTracks().forEach(function(t){t.stop()});delete CAM.src[k]}
 var sh=CAM.src.shared;
 if(!id){if(sh){if(sh.teams.indexOf(k)<0)sh.teams.push(k);attach(k,sh.stream,true)}return}
 if(sh){sh.teams=sh.teams.filter(function(x){return x!=k})}
 camMsg(k,'📷 Đang mở camera…');
 getStream(id).then(function(st){
  CAM.src[k]={stream:st,teams:[k]};attach(k,st,false);
  return PL[k]?PL[k]:makePL(1).then(function(pl){PL[k]=pl;return pl});
 }).then(function(){camMsg(k,'')}).catch(function(){camMsg(k,'Không mở được camera này.');useOwn(k,'')});
}
function loop(){
 if(!CAM.on)return;CAM.raf=requestAnimationFrame(loop);
 /* Nhận dạng khoảng 8–10 lần/giây là đủ để chốt động tác giữ 1 giây; máy yếu thì tự giãn ra để không giật */
 var now=performance.now();if(now-CAM.last<Math.max(125,(CAM.cost||0)*3))return;CAM.last=now;
 if(document.hidden)return;var t0=performance.now();
 var seen={};
 Object.keys(CAM.src).forEach(function(key){
  var s=CAM.src[key],pl=key=='shared'?PL.shared:PL[key];if(!pl||!s.teams.length)return;
  var v=$('cam_'+s.teams[0]).querySelector('video');if(!v||v.readyState<2||!v.videoWidth)return;
  var res;try{res=pl.detectForVideo(v,now)}catch(e){return}
  var poses=res&&res.landmarks||[];
  s.teams.forEach(function(k){
   var lm=null;
   if(key=='shared'&&!BOT){var best=0;poses.forEach(function(p){var cx=(p[11].x+p[12].x)/2,mx=CAM.mirror?1-cx:cx,w=Math.abs(p[11].x-p[12].x);if((k=='b'?mx<0.5:mx>=0.5)&&w>best){best=w;lm=p}})}
   else lm=poses[0]||null;
   seen[k]=1;draw(k,v,lm);onGesture(k,BODY[k].classify(lm,v.videoWidth/v.videoHeight),now);
  });
 });
 ['b','r'].forEach(function(k){if(!seen[k])onGesture(k,null,now)});
 var dt=performance.now()-t0;CAM.cost=CAM.cost?CAM.cost*0.8+dt*0.2:dt;
}
function draw(k,v,lm){var c=$('cam_'+k);if(c)drawTo(c.querySelector('canvas'),v,lm,k=='b'?'#4C9AFF':'#FF6F6F')}
function drawTo(c,v,lm,col,keep){
 if(!c)return;
 /* Canvas vẽ khung xương chỉ cần nửa độ phân giải video (đỡ tốn công vẽ) */
 var cw=Math.round(v.videoWidth/2),ch=Math.round(v.videoHeight/2);
 if(c.width!=cw||c.height!=ch){c.width=cw;c.height=ch}
 var x=c.getContext('2d');if(!keep)x.clearRect(0,0,c.width,c.height);if(!lm)return;
 var P=function(i){return[lm[i].x*c.width,lm[i].y*c.height]};
 x.lineWidth=Math.max(4,c.width/120);x.strokeStyle=col;x.lineCap='round';
 [[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24]].forEach(function(s){if(!vis(lm[s[0]])||!vis(lm[s[1]]))return;var a=P(s[0]),b=P(s[1]);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()});
 [15,16].forEach(function(i){if(!vis(lm[i]))return;var a=P(i);x.fillStyle='#FFD23F';x.beginPath();x.arc(a[0],a[1],c.width/50,0,7);x.fill()});
}
/* ===== Dùng chung 1 camera cho 2 phe (Hứng hoa quả, Bảo vệ Trái Đất) =====
   Khung hình (đã quy về như soi gương) chia 2 vùng chơi có khoảng trống ở giữa:
   phe 1 bước trong vùng 4%–42%, phe 2 trong vùng 58%–96%. Mỗi phe chỉ cần bước trong vùng của mình là đủ đi hết sân,
   nên hai bạn luôn đứng cách nhau. Máy nhớ vị trí lần trước của từng phe để không nhầm người khi có bạn lấn vào giữa. */
var SPLIT={z:[[0.04,0.42],[0.58,0.96]]};
function splitMx(p,user){if(!p[11]||!p[12])return null;var v=function(q){return q.visibility==null||q.visibility>0.4};if(!v(p[11])||!v(p[12]))return null;var cx=(p[11].x+p[12].x)/2;return user?1-cx:cx}
/* poses: danh sách người máy thấy; last: [mx phe 1, mx phe 2] lần trước (null nếu chưa có). Trả về [{p,mx}|null, {p,mx}|null] */
function splitAssign(poses,user,last){
 var c=[];poses.forEach(function(p){var mx=splitMx(p,user);if(mx!=null)c.push({p:p,mx:mx,w:Math.abs(p[11].x-p[12].x)})});
 var out=[null,null];if(!c.length)return out;
 /* Mỗi bên chỉ giữ 2 người rõ nhất (gần camera nhất) để tránh người đứng xa phía sau */
 c.sort(function(a,b){return b.w-a.w});c=c.slice(0,2);
 var d=function(k,x){return last&&last[k]!=null?Math.abs(x.mx-last[k]):Math.abs(x.mx-(k?0.77:0.23))};
 if(c.length==2){
  /* Ghép 2 người với 2 phe sao cho tổng quãng dịch chuyển nhỏ nhất (không ai “nhảy” sang phe kia) */
  var A0=d(0,c[0])+d(1,c[1]),A1=d(0,c[1])+d(1,c[0]);
  if(A0<=A1){out[0]=c[0];out[1]=c[1]}else{out[0]=c[1];out[1]=c[0]}
  /* Nhưng người bên trái màn hình luôn là phe 1 nếu hai người đã đứng rõ hai bên vùng trống */
  if(out[0].mx>0.56&&out[1].mx<0.44){var t=out[0];out[0]=out[1];out[1]=t}
 }else{var x=c[0],k=d(0,x)<=d(1,x)?0:1;if(!(last&&last[k]!=null))k=x.mx<0.5?0:1;out[k]=x}
 return out;
}
/* Vị trí 0–1 trên sân của phe k từ mx */
function splitPos(k,mx){var z=SPLIT.z[k];return Math.max(0,Math.min(1,(mx-z[0])/(z[1]-z[0])))}
/* Vẽ vùng chơi lên ô camera của phe k: vùng của mình sáng, vùng giữa và vùng phe kia tối lại */
function splitOverlay(cv,k,user){
 if(!cv||!cv.width)return;var x=cv.getContext('2d'),W=cv.width,H=cv.height;
 var rect=function(a,b,fill){var x0=user?1-b:a,x1=user?1-a:b;x.fillStyle=fill;x.fillRect(x0*W,0,(x1-x0)*W,H)};
 var z=SPLIT.z[k],o=SPLIT.z[1-k],col=k?'rgba(255,111,111,':'rgba(76,154,255,';
 /* Che hẳn phần không phải của mình (vùng phe kia + khoảng trống giữa + mép ngoài) để mỗi bên chỉ thấy chính mình */
 var dark='rgba(8,10,34,0.94)';rect(z[0],z[1],col+'0.12)');rect(0,z[0],dark);rect(z[1],1,dark);
 [z[0],z[1]].forEach(function(e){var px=(user?1-e:e)*W;x.strokeStyle=col+'0.95)';x.lineWidth=Math.max(3,W/160);x.setLineDash([W/40,W/60]);x.beginPath();x.moveTo(px,0);x.lineTo(px,H);x.stroke()});x.setLineDash([]);
}
/* Giữ cùng một động tác đủ HOLD ms thì chốt đáp án. Sau mỗi câu phải hạ tay xuống trước khi trả lời câu mới. */
function onGesture(k,g,now){
 var t=S&&S[k],gs=$('ges_'+k),bd=BODY[k];if(gs)gs.textContent=g?GNAME[g]:(!bd.B?'🧍 Đứng thẳng, nhìn màn hình… '+Math.round(bd.prog()*100)+'%':'');
 if(S&&S.wait&&BODY.b.B&&(BOT||BODY.r.B))camReady();
 if(!t||S.over||t.lock||t.done||S.wait){if(t)t.hv=null;return}
 var el=$('pb_'+k);if(!el)return;
 if(!t.armed){
  if(!g){if(!t.calm)t.calm=now;if(now-t.calm>300)t.armed=true}else t.calm=0;
  return;
 }
 var q=t.qs[t.i],v=gestVal(q,g);
 [].forEach.call(el.querySelectorAll('.opt'),function(b){var on=v!=null&&b.getAttribute('data-v')==v;b.classList.toggle('hold',on);if(!on)b.style.removeProperty('--hp')});
 if(v==null){t.hv=null;return}
 if(t.hv!==v){t.hv=v;t.hs=now}
 var pr=Math.min(1,(now-t.hs)/HOLD),b=el.querySelector('.opt[data-v="'+v+'"]');if(b)b.style.setProperty('--hp',Math.round(pr*100)+'%');
 if(pr>=1){t.hv=null;pick(t,v)}
}
function camStop(){
 CAM.on=false;cancelAnimationFrame(CAM.raf);
 Object.keys(CAM.src).forEach(function(k){CAM.src[k].stream.getTracks().forEach(function(t){t.stop()})});CAM.src={};
}
/* ===== Camera một người (dùng cho Ai là triệu phú) =====
   box chứa <video>, <canvas>, .gc-msg; onG(cử chỉ, thời điểm) được gọi khoảng 9 lần/giây.
   Trả về Promise<true> khi camera và bộ nhận dạng đã sẵn sàng, <false> nếu không dùng được. */
var G1=null;
function gcamStart(box,onG,cf,opt){
 gcamStop();
 var me=G1={raf:0,last:0,cost:0,stream:null,miss:0,warn:0},msg=function(m){var e=box.querySelector('.gc-msg');if(e){e.textContent=m||'';e.hidden=!m}};
 box.classList.toggle('mirror',camFace()=='user');
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){msg('Trình duyệt này không hỗ trợ camera. Hãy chạm để chọn đáp án.');return Promise.resolve(false)}
 msg('📷 Đang mở camera '+(camFace()=='user'?'trước':'sau')+'…');
 return getStream(null).then(function(st){
  if(G1!==me){st.getTracks().forEach(function(t){t.stop()});return false}
  /* Chỉ dùng MỘT video: trước đây có thêm video nền làm mờ (blur) rất nặng – nay bỏ, thay bằng viền tối tĩnh bằng CSS */
  me.stream=st;var vs=box.querySelectorAll('video'),v=vs[0];[].forEach.call(vs,function(x,i){if(i){x.remove();return}x.classList.remove('gc-bg');x.srcObject=st;var p=x.play();if(p&&p.catch)p.catch(function(){})});
  msg('⏳ Đang tải bộ nhận dạng động tác…');
  return sharedPL().then(function(pl){
   if(G1!==me)return false;msg('');
   var loop=function(){
    if(G1!==me)return;me.raf=requestAnimationFrame(loop);
    var now=performance.now();if(now-me.last<Math.max(125,me.cost*3))return;me.last=now;
    if(document.hidden||v.readyState<2||!v.videoWidth)return;
    var t0=performance.now(),res;try{res=pl.detectForVideo(v,now)}catch(e){if(pl.bad>=8){me.warn=1;me.miss=0}if(pl.bad>=8)msg('⚠️ Máy chưa nhận dạng được động tác ('+(pl.err||'lỗi')+'). Hãy chạm để chọn đáp án.');return}
    /* Báo khi lâu không thấy người: thường do ngồi quá gần, camera không thấy hai vai */
    var nP=res&&res.landmarks?res.landmarks.length:0;if(nP){me.miss=0;if(me.warn){me.warn=0;msg('')}}else if(++me.miss>40&&!me.warn){me.warn=1;msg('🙋 Chưa thấy bạn: lùi ra xa để camera thấy đầu và hai vai.')}
    /* Chỉ nhận người đứng ở giữa khung hình (vai nằm trong vùng giữa); người đứng lệch hai bên bị bỏ qua */
    var best=null,bd=1,LMS=res&&res.landmarks||[];
     /* opt.two (Giải cứu đối kháng 3D): hai người đứng cạnh nhau, người ở nửa trái màn hình là bên 1, nửa phải là bên 2 */
     if(opt&&opt.two){
      var mir=camFace()=='user',bd2=[null,null];
      LMS.forEach(function(q){var cx=(q[11].x+q[12].x)/2,sd=mir?(cx>.5?0:1):(cx<.5?0:1),w=Math.abs(q[11].x-q[12].x);if(!bd2[sd]||w>Math.abs(bd2[sd][11].x-bd2[sd][12].x))bd2[sd]=q});
      var cv2=box.querySelector('canvas');drawTo(cv2,v,bd2[0],'#4cc9f0');drawTo(cv2,v,bd2[1],'#ff7a7a',true);
      try{onG([cf?cf(bd2[0],v.videoWidth/v.videoHeight,now,0):null,cf?cf(bd2[1],v.videoWidth/v.videoHeight,now,1):null],now)}catch(e){}
      var dt2=performance.now()-t0;me.cost=me.cost?me.cost*0.8+dt2*0.2:dt2;return;
     }
    /* opt.any (trò Hứng hoa quả): người chơi đi lại khắp khung hình → chọn người đứng gần camera nhất (vai rộng nhất) */
    if(opt&&opt.any){var bw=0;LMS.forEach(function(q){var w=Math.abs(q[11].x-q[12].x);if(w>bw){bw=w;best=q}})}
    else LMS.forEach(function(q){var cx=(q[11].x+q[12].x)/2,d=Math.abs(cx-0.5);if(d<0.2&&d<bd){bd=d;best=q}});
    drawTo(box.querySelector('canvas'),v,best,'#FFC24D');
    /* cf: bộ nhận dạng động tác riêng của từng trò (nếu có), nhận thêm tỉ lệ khung hình */
    try{onG(cf?cf(best,v.videoWidth/v.videoHeight,now):classify(best),now)}catch(e){}
    var dt=performance.now()-t0;me.cost=me.cost?me.cost*0.8+dt*0.2:dt;
   };
   me.raf=requestAnimationFrame(loop);return true;
  });
 }).catch(function(e){
  if(G1===me)msg(e&&e.name=='NotAllowedError'?'Chưa được phép dùng camera. Hãy cho phép quyền camera, hoặc chạm để chọn đáp án.':'Không mở được camera (lần đầu cần có mạng). Hãy chạm để chọn đáp án.');
  return false;
 });
}
function gcamStop(){if(!G1)return;cancelAnimationFrame(G1.raf);if(G1.stream)G1.stream.getTracks().forEach(function(t){t.stop()});G1=null}
window.DTKSACK={gcam:{start:gcamStart,stop:gcamStop,on:function(){return !!G1},gestVal:gestVal,face:camFace,body:makeBody,names:GNAME,
  /* Dùng cho trò Hứng hoa quả đối kháng (nhiều camera): mở camera theo id, bộ nhận dạng dùng chung (2 người) hoặc riêng (1 người), vẽ khung xương */
  lib:{getStream:getStream,sharedPL:sharedPL,makePL:makePL,drawTo:drawTo,split:{assign:splitAssign,pos:splitPos,overlay:splitOverlay,Z:SPLIT.z}}},face:face,start:start,preload:preload,stop:stop,click:click,S:function(){return S},pick:pick,classify:classify,gestVal:gestVal,onGesture:onGesture};
})();
