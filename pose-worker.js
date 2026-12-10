/* Luồng phụ nhận dạng động tác (MediaPipe Pose) – chạy tách khỏi luồng vẽ trò chơi nên hình ảnh không bị giật.
   Trang chính chụp khung hình camera thu nhỏ (ImageData) gửi sang; luồng này trả về các điểm mốc cơ thể.
   Worker kiểu cổ điển (importScripts) vì MediaPipe cần importScripts để nạp phần wasm. */
var PL=null;
self.onmessage=function(e){
 var m=e.data;
 if(m.type==='init'){
  /* jsDelivr trả tệp .cjs với kiểu "application/node" nên importScripts từ chối → tải chữ rồi chạy */
  var V=null;
  fetch(m.cdn+'/vision_bundle.cjs').then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text()}).then(function(src){
   var mod={exports:{}};(new Function('module','exports',src))(mod,mod.exports);V=mod.exports;
   return V.FilesetResolver.forVisionTasks(m.cdn+'/wasm');
  }).then(function(fs){
    /* m.buf: mô hình đã lưu trên máy (trang chính gửi sang) → không phải tải lại */
    var opt=function(d){var o={baseOptions:m.buf?{modelAssetBuffer:new Uint8Array(m.buf.slice(0)),delegate:d}:{modelAssetPath:m.model,delegate:d},runningMode:'VIDEO',numPoses:m.n,minPoseDetectionConfidence:0.5,minTrackingConfidence:0.5};if(typeof OffscreenCanvas!=='undefined')o.canvas=new OffscreenCanvas(1,1);return o};
    var cpu=function(){return V.PoseLandmarker.createFromOptions(fs,opt('CPU'))};
    return (m.gpu?V.PoseLandmarker.createFromOptions(fs,opt('GPU')).catch(cpu):cpu()).then(function(pl){PL=pl;
     /* chạy thử một lần (lần đầu luôn chậm) */
     try{PL.detectForVideo(new ImageData(new Uint8ClampedArray(64*48*4),64,48),1)}catch(x){}
     self.postMessage({type:'ready'});
    });
  }).catch(function(err){self.postMessage({type:'error',msg:String(err&&err.message||err)})});
 }else if(m.type==='frame'){
  var lm=null,er=null,t0=Date.now();
  try{var r=PL.detectForVideo(new ImageData(new Uint8ClampedArray(m.buf),m.w,m.h),m.t);lm=r&&r.landmarks||[]}catch(x){er=String(x&&x.message||x).slice(0,140)}
  self.postMessage({type:'res',id:m.id,lm:lm,err:er,ms:Date.now()-t0,buf:m.buf},[m.buf]);
 }
};
