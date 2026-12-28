/* Giọng đọc "qua TV (AirPlay)" – window.DTKTTS
   Vì sao: trên iPad/iPhone, giọng đọc có sẵn của máy (Web Speech) KHÔNG truyền qua AirPlay sang TV,
   còn âm thanh trò chơi (Web Audio) thì có. Bộ này tự tạo giọng đọc ngay trong trình duyệt (Piper: mô hình
   giọng nói chạy bằng onnxruntime-web, tách âm bằng espeak) rồi phát qua Web Audio của sound.js → đi theo AirPlay.
   – Giọng Việt: vi_VN-vais1000-medium; giọng Anh: en_GB-alba-medium (mỗi giọng ~63 MB, tải một lần rồi lưu
     trong Cache Storage của trình duyệt, lần sau không tải lại).
   – Chỉ chạy khi người dùng bật "Đọc qua TV" (localStorage dtk_tts_tv = '1'). Bình thường vẫn dùng giọng của máy.
   – Không dùng lookbehind / cú pháp mới: Safari iOS 15–16 phải chạy được. */
(function(){
var HF='https://huggingface.co/diffusionstudio/piper-voices/resolve/main',
 PH='https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize',
 PHJS='https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/dist/piper-DeOu3H9E.js/+esm',
 ORTJS='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/+esm',
 ORTW='https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/',
 VOICES={vi:'vi/vi_VN/vais1000/medium/vi_VN-vais1000-medium.onnx',en:'en/en_GB/alba/medium/en_GB-alba-medium.onnx'},
 CACHE='dtk-piper-v1',KEY='dtk_tts_tv';
var imp=new Function('u','return import(u)');
var LIB=null,V={},seq=0,cur=null,prog={},listeners=[];
function on(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function set(v){try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}if(v)warm();emit()}
function emit(){listeners.forEach(function(f){try{f(status())}catch(e){}})}
/* src[k]: 'disk' (mở từ bản đã lưu trên máy) | 'net' (đang/đã tải từ mạng); saved[k]: true/false (lưu được hay không) */
var src={},saved={};
function status(){
 var s={on:on(),ready:!!(V.vi&&V.vi.sess&&V.en&&V.en.sess),err:LIB&&LIB.err||null,pct:0,net:false,unsaved:false};
 var t=0,l=0;['vi','en'].forEach(function(k){var p=prog[k];if(p){t+=p.t||0;l+=p.l||0}if(src[k]=='net')s.net=true;if(saved[k]===false)s.unsaved=true});
 s.pct=t?Math.round(l/t*100):(s.ready?100:0);
 return s;
}
/* ===== Lưu giọng đọc trên máy (chỉ tải lần đầu) =====
   Thử Cache Storage trước; Safari cũ hay giới hạn dung lượng → nếu không lưu được thì lưu vào IndexedDB.
   Dùng Blob (Safari giữ trên ổ đĩa) thay vì nhiều bản sao trong bộ nhớ – iPad hết bộ nhớ sẽ tự tải lại trang. */
var DB=null;
function idb(){
 if(DB)return DB;
 DB=new Promise(function(res,rej){try{var r=indexedDB.open('dtk-piper',1);r.onupgradeneeded=function(){r.result.createObjectStore('f')};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}}catch(e){rej(e)}});
 DB.catch(function(){DB=null});return DB;
}
function idbGet(url){return idb().then(function(db){return new Promise(function(res){var q=db.transaction('f').objectStore('f').get(url);q.onsuccess=function(){res(q.result||null)};q.onerror=function(){res(null)}})}).catch(function(){return null})}
function idbPut(url,blob){return idb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction('f','readwrite');tx.objectStore('f').put(blob,url);tx.oncomplete=function(){res(true)};tx.onerror=tx.onabort=function(){rej(tx.error)}})})}
function fromDisk(url){
 var c=window.caches?caches.open(CACHE).then(function(c){return c.match(url)}).then(function(r){return r?r.blob():null}).catch(function(){return null}):Promise.resolve(null);
 return c.then(function(b){return b&&b.size>1e6?b:idbGet(url).then(function(x){return x&&x.size>1e6?x:null})});
}
function toDisk(url,blob){
 var viaIdb=function(){return idbPut(url,blob).then(function(){return true}).catch(function(){return false})};
 if(!window.caches)return viaIdb();
 return caches.open(CACHE).then(function(c){return c.put(url,new Response(blob,{headers:{'Content-Type':'application/octet-stream'}})).then(function(){
  /* Safari đôi khi báo lưu xong nhưng thực ra không giữ – kiểm tra lại */
  return c.match(url).then(function(r){return !!r})})}).catch(function(){return false})
  .then(function(ok){return ok||viaIdb()});
}
/* Tải tệp lớn: đã lưu thì mở từ máy; chưa thì tải (báo tiến độ) rồi lưu lại */
function getFile(url,k){
 return fromDisk(url).then(function(b){
  if(b){src[k]='disk';saved[k]=true;prog[k]={t:1,l:1};emit();return b.arrayBuffer()}
  src[k]='net';emit();
  return fetch(url).then(function(res){
   if(!res.ok)throw new Error('Tải giọng đọc lỗi '+res.status);
   var total=+(res.headers.get('Content-Length')||0),rd=res.body&&res.body.getReader&&res.body.getReader();
   var done=function(blob){return toDisk(url,blob).then(function(ok){saved[k]=ok;emit();return blob.arrayBuffer()})};
   if(!rd)return res.blob().then(function(b){prog[k]={t:1,l:1};return done(b)});
   var parts=[],got=0;
   var pump=function(){return rd.read().then(function(x){if(x.done)return;parts.push(x.value);got+=x.value.length;prog[k]={t:total||got,l:got};emit();return pump()})};
   return pump().then(function(){var blob=new Blob(parts,{type:'application/octet-stream'});parts=null;return done(blob)});
  });
 });
}
function lib(){
 if(LIB)return LIB.p;
 LIB={};
 LIB.p=Promise.all([imp(ORTJS),imp(PHJS)]).then(function(m){
  var ort=m[0];ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=ORTW;
  /* Một lần khởi tạo espeak dùng cho mọi câu (callMain gọi lại được nhiều lần) */
  var out=[];
  return m[1].createPiperPhonemize({print:function(u){out.push(u)},printErr:function(){},locateFile:function(u){return /\.wasm$/.test(u)?PH+'.wasm':/\.data$/.test(u)?PH+'.data':u}})
   .then(function(ph){LIB.ort=ort;LIB.ph=ph;LIB.out=out;return LIB});
 });
 LIB.p.catch(function(e){LIB.err=String(e&&e.message||e);emit()});
 return LIB.p;
}
function voice(k){
 if(V[k])return V[k].p;
 var o=V[k]={};
 o.p=lib().then(function(L){
  return fetch(HF+'/'+VOICES[k]+'.json').then(function(r){return r.json()}).then(function(cfg){
   o.cfg=cfg;return getFile(HF+'/'+VOICES[k],k);
  }).then(function(buf){return L.ort.InferenceSession.create(buf)}).then(function(s){o.sess=s;emit();return o});
 });
 o.p.catch(function(e){delete V[k];if(LIB)LIB.err=String(e&&e.message||e);emit()});
 return o.p;
}
/* Tải sẵn hai giọng LẦN LƯỢT (đỡ tốn bộ nhớ trên iPad); xin quyền lưu lâu dài để Safari không tự xoá */
function warm(){
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}catch(e){}
 return voice('vi').then(function(){return voice('en')}).catch(function(){});
}
/* Văn bản → mẫu âm thanh (Float32Array) */
function synth(text,k,rate){
 return voice(k).then(function(o){
  var L=LIB;L.out.length=0;
  L.ph.callMain(['-l',o.cfg.espeak.voice,'--input',JSON.stringify([{text:text}]),'--espeak_data','/espeak-ng-data']);
  var ids=[];L.out.forEach(function(s){try{ids=ids.concat(JSON.parse(s).phoneme_ids)}catch(e){}});
  if(!ids.length)return null;
  var inf=o.cfg.inference,T=L.ort.Tensor;
  var x={input:new T('int64',BigInt64Array.from(ids.map(function(i){return BigInt(i)})),[1,ids.length]),input_lengths:new T('int64',BigInt64Array.from([BigInt(ids.length)])),scales:new T('float32',Float32Array.from([inf.noise_scale,inf.length_scale/(rate||1),inf.noise_w]))};
  return o.sess.run(x).then(function(r){return {data:r.output.data,sr:o.cfg.audio.sample_rate}});
 });
}
function stop(){seq++;if(cur){try{cur.stop()}catch(e){}cur=null}}
/* Q: [{t, lg:'vi'|'en', gap(ms)}]. Vừa phát đoạn này vừa tạo trước đoạn sau cho liền mạch. */
function play(Q,slow){
 stop();var my=++seq;
 var ctx=window.SND&&SND.ctx&&SND.ctx(),out=window.SND&&SND.out&&SND.out();
 if(!ctx||!Q.length)return false;
 var rate=function(it){return it.lg=='en'?(slow?0.8:0.95):(slow?0.85:1.05)};
 var job=function(i){return i<Q.length?synth(Q[i].t,Q[i].lg=='en'?'en':'vi',rate(Q[i])).catch(function(){return null}):Promise.resolve(null)};
 var next=job(0);
 var go=function(i){
  if(my!==seq||i>=Q.length)return;
  next.then(function(a){
   if(my!==seq)return;
   next=job(i+1);
   if(!a||!a.data||!a.data.length){go(i+1);return}
   var b=ctx.createBuffer(1,a.data.length,a.sr);b.getChannelData(0).set(a.data);
   var s=ctx.createBufferSource();s.buffer=b;s.connect(out||ctx.destination);cur=s;
   s.onended=function(){if(cur===s)cur=null;if(my===seq)setTimeout(function(){go(i+1)},Q[i].gap||150)};
   s.start(0);
  });
 };
 go(0);return true;
}
window.DTKTTS={on:on,set:set,status:status,warm:warm,play:play,stop:stop,
 onChange:function(f){listeners.push(f)},
 ready:function(){var s=status();return s.ready}};
if(on())setTimeout(warm,1500);
})();
