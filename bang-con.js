/* Trả lời bằng bảng con: học sinh viết đáp án (A B C D, ĐÚNG/SAI hoặc một con số) lên bảng, giơ trước camera.
   Đọc chữ ngay trên trình duyệt bằng Tesseract.js, hình ảnh không gửi đi đâu. */
(function(){
var TJS='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
var W=null,wp=null,stream=null,vid=null,box=null,tm=0,busy=false,cfg=null,seen={},STABLE=3,face='user',cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
function say(t,cls){var s=box&&box.querySelector('.bg-st');if(s){s.textContent=t;s.className='bg-st '+(cls||'')}}
/* ---- phân tích kết quả đọc ---- */
function normNum(raw){
 var s=String(raw||'').replace(/[^0-9,.\-]/g,'').replace(/(?!^)-/g,'');if(!/[0-9]/.test(s))return null;
 var c=s.indexOf(','),d=s.indexOf('.');
 if(c>=0&&d>=0){s=s.replace(/\./g,'').replace(',','.')}           /* 1.234,5 → 1234.5 */
 else if(c>=0){s=s.replace(',','.')}                               /* 2,5 → 2.5 (dấu phẩy thập phân kiểu Việt Nam) */
 else if(d>=0){var p=s.split('.');if(p.length>2||(p.length==2&&/^\d{3}$/.test(p[1])&&/^-?\d{1,3}$/.test(p[0])&&p[0]!='0'))s=s.replace(/\./g,'')} /* 1.000 → 1000 */
 s=s.replace(/\.+$/,'');return isFinite(parseFloat(s))?s:null}
function parse(type,raw){
 var t=String(raw||'').toUpperCase().replace(/\s+/g,'').replace(/Đ/g,'D').replace(/Ú/g,'U');
 if(type=='num')return normNum(raw);
 if(type=='mc'){var l=t.replace(/[^A-D]/g,'');if(!l||l.length>2||t.replace(/[^A-Z0-9]/g,'').length>3)return null;return 'ABCD'.indexOf(l[0])}
 if(type=='tf'){var u=t.replace(/[^A-Z]/g,'');if(!u)return null;if(/^S$|SAI|^SA|AI$/.test(u))return 0;if(/^D$|DUNG|^DU|UNG$|^DN/.test(u))return 1;return null}
 return null}
/* ---- ảnh: cắt khung, đen trắng, tăng tương phản ---- */
function grab(side){
 var vw=vid.videoWidth,vh=vid.videoHeight;if(!vw)return null;
 var x0=0,w=vw;
 if(cfg.halves){w=vw/2;var rawRight=(face=='user')?side==0:side==1;x0=rawRight?vw/2:0}
 var cw=w*.8,ch=vh*.6,sx=x0+(w-cw)/2,sy=(vh-ch)*.5,k=Math.min(2,640/cw);
 cv.width=Math.round(cw*k);cv.height=Math.round(ch*k);cx.drawImage(vid,sx,sy,cw,ch,0,0,cv.width,cv.height);
 var im=cx.getImageData(0,0,cv.width,cv.height),d=im.data,h=new Array(256).fill(0),n=d.length/4,i,g;
 for(i=0;i<d.length;i+=4){g=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)|0;d[i]=g;h[g]++}
 var sum=0,sb=0,wb=0,mx=0,th=128;for(i=0;i<256;i++)sum+=i*h[i];
 for(i=0;i<256;i++){wb+=h[i];if(!wb)continue;var wf=n-wb;if(!wf)break;sb+=i*h[i];var mb=sb/wb,mf=(sum-sb)/wf,b=wb*wf*(mb-mf)*(mb-mf);if(b>mx){mx=b;th=i}}
 var dark=0;for(i=0;i<d.length;i+=4){var v=d[i]<th?0:255;if(!v)dark++;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}
 if(dark>n*.5)for(i=0;i<d.length;i+=4){d[i]=d[i+1]=d[i+2]=255-d[i]}     /* nền tối thì đảo lại: chữ đen trên nền trắng */
 cx.putImageData(im,0,0);return dark>n*.004?cv:null}   /* gần như trống thì bỏ qua */
/* ---- vòng đọc ---- */
function params(){
 var t=cfg.type;return wp.setParameters({tessedit_char_whitelist:t=='num'?'0123456789,.-':t=='mc'?'ABCDabcd':'DSUNGAIdsungai',tessedit_pageseg_mode:t=='mc'?'10':'7'})}
function tick(){
 if(!cfg||busy||!W||!vid||!vid.videoWidth)return;busy=true;
 var sides=cfg.halves?[0,1]:[0],i=0;
 (function next(){
  if(i>=sides.length){busy=false;return}
  var s=sides[i++],c=grab(s);
  if(!c||cfg.paused&&cfg.paused[s]){seen[s]=null;if(!cfg.halves)say('Đặt bảng con vào giữa khung, viết to và rõ');return next()}
  W.recognize(c).then(function(r){
   var txt=r.data.text,v=parse(cfg.type,txt);
   if(v===null||v===undefined){seen[s]=null;if(!cfg.halves)say('Chưa đọc được, hãy viết to và đậm hơn');return}
   var key=String(v),o=seen[s];
   if(o&&o.k==key)o.n++;else o=seen[s]={k:key,n:1};
   var show=cfg.type=='mc'?'ABCD'[v]:cfg.type=='tf'?(v?'ĐÚNG':'SAI'):v;
   if(!cfg.halves)say('Đang đọc: '+show+' '+'●'.repeat(Math.min(o.n,STABLE))+'○'.repeat(Math.max(0,STABLE-o.n)),'ok');
   if(o.n>=STABLE){seen[s]=null;if(cfg.paused)cfg.paused[s]=true;if(!cfg.halves)say('✅ Đã nhận: '+show,'done');var f=cfg.cb;if(f)f(v,s)}
  }).catch(function(){}).then(next)})()
}
/* ---- nạp thư viện và camera ---- */
function loadLib(){return new Promise(function(ok,no){if(window.Tesseract)return ok();var s=document.createElement('script');s.src=TJS;s.onload=ok;s.onerror=function(){no(new Error('Không tải được bộ đọc chữ (cần có mạng lần đầu)'))};document.head.appendChild(s)})}
function init(){
 if(W)return Promise.resolve();
 return loadLib().then(function(){return Tesseract.createWorker('eng')}).then(function(w){W=wp=w;return params()})}
function cam(){
 if(stream)return Promise.resolve();
 return navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:face,width:{ideal:1280},height:{ideal:720}}}).then(function(s){stream=s;vid.srcObject=s;return vid.play()})}
function ensureBox(){
 if(box&&box.isConnected)return;
 box=el('<div id="bangbox" class="bangbox" aria-live="polite"><div class="bg-v"><video playsinline muted autoplay></video><div class="bg-guide"></div><div class="bg-mid"></div></div><div class="bg-st">Đang bật camera…</div><button class="btn ghost sm bg-x" type="button" aria-label="Ẩn khung bảng con">✕</button></div>');
 document.body.appendChild(box);vid=box.querySelector('video');vid.muted=true;
 box.querySelector('.bg-x').onclick=function(){box.classList.toggle('mini')}}
var API={
 /* type: 'mc' | 'tf' | 'num'; cb(giá trị, bên) – mc: 0..3, tf: 1/0, num: chuỗi số; opts.halves: đối kháng chia đôi */
 show:function(type,cb,opts){
  opts=opts||{};face=(window.DTKAPI&&DTKAPI.skFace)?DTKAPI.skFace():'user';
  ensureBox();box.classList.toggle('halves',!!opts.halves);box.classList.toggle('mirror',face=='user');
  cfg={type:type,cb:cb,halves:!!opts.halves,paused:opts.halves?[false,false]:[false]};seen={};
  say('⏳ Đang chuẩn bị bộ đọc chữ… (lần đầu cần có mạng)');
  var me=cfg;
  cam().then(init).then(function(){if(cfg!==me)return;return params()}).then(function(){if(cfg!==me)return;say('Đặt bảng con vào giữa khung');clearInterval(tm);tm=setInterval(tick,550)})
   .catch(function(e){say('⚠️ '+(e&&e.message||'Không mở được camera')+'. Hãy dùng cách gõ hoặc chạm.','bad')})},
 hide:function(){cfg=null;clearInterval(tm)},
 stop:function(){cfg=null;clearInterval(tm);if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}if(box){box.remove();box=null}vid=null},
 _parse:parse,_norm:normNum
};
window.DTKBANG=API;
})();
