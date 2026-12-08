/* Nước 3D cho trò "Giải cứu thú cưng" (dùng chung bộ tải Three.js của ship3d.js):
   dòng nước xoắn chảy từ ống trên trần, mặt nước gợn sóng phản chiếu ánh sáng, bọt nước bắn tung toé,
   vòng sóng lan ra chỗ nước đổ xuống, xoáy nước phía trên mỗi van đã mở.
   Lớp canvas nằm SAU thú cưng; phần nước phía trước (khối nước trong suốt) vẫn là lớp .rs-water nên thú cưng như đang ngâm trong nước. */
(function(){
 var list=[],raf=0,TX={};
 function rnd(a,b){return a+Math.random()*(b-a)}
 function tex(n){
  if(TX[n])return TX[n];var c=document.createElement('canvas'),g=c.getContext('2d'),i,gr;
  if(n=='stream'){c.width=64;c.height=256;g.fillStyle='rgb(150,205,255)';g.fillRect(0,0,64,256);
   for(i=0;i<70;i++){var x=rnd(0,64),y=rnd(0,256),h=rnd(18,60),w=rnd(1.5,5);gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,'+rnd(.35,.9)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x,y,w,h);if(y+h>256){g.fillRect(x,y-256,w,h)}}
   for(i=0;i<40;i++){g.fillStyle='rgba(40,110,200,'+rnd(.15,.4)+')';g.fillRect(rnd(0,64),rnd(0,256),rnd(1,3),rnd(10,40))}
  }else{c.width=c.height=64;gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.45,'rgba(235,248,255,.8)');gr.addColorStop(1,'rgba(200,235,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)}
  var t=new THREE.CanvasTexture(c);if(n=='stream'){t.wrapS=t.wrapT=THREE.RepeatWrapping}return TX[n]=t;
 }
 function mount(sc,get){
  if(!sc||sc.__w3||!window.DTKSHIP3D)return;sc.__w3={};
  DTKSHIP3D.load().then(function(ok){
   if(!ok||!sc.isConnected){sc.__w3=null;return}
   try{
    var T=THREE,cv=document.createElement('canvas');cv.className='rs-3d';
    var ren=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'});ren.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));
    var s3=new T.Scene(),A=.3,cam=new T.OrthographicCamera(-1,1,1,-1,1,4000);
    cam.position.set(0,1500*Math.sin(A),1500*Math.cos(A));cam.rotation.x=-A;
    s3.add(new T.AmbientLight(0x9fc4ff,.55));
    var k1=new T.DirectionalLight(0xffffff,.95);k1.position.set(-.5,1,.8);s3.add(k1);
    var k2=new T.DirectionalLight(0xbfe4ff,.8);k2.position.set(.7,.6,-.6);s3.add(k2);
    /* mặt nước */
    var surfM=new T.MeshPhongMaterial({color:0x25517a,emissive:0x000000,specular:0x9fd4ff,shininess:140,transparent:true,opacity:.92,side:T.DoubleSide});
    var surf=new T.Mesh(new T.PlaneGeometry(1,1,1,1),surfM);s3.add(surf);
    /* dòng nước: ống ngoài có vân nước chảy + lõi sáng */
    var sg=new T.CylinderGeometry(1,1,1,24,10,true);sg.translate(0,-.5,0);
    var stM=new T.MeshPhongMaterial({map:tex('stream'),color:0xd6efff,emissive:0x1d5fa8,specular:0xffffff,shininess:70,transparent:true,opacity:.88});
    var stream=new T.Mesh(sg,stM);s3.add(stream);
    var coreM=new T.MeshBasicMaterial({map:tex('stream'),color:0xffffff,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false});
    var core=new T.Mesh(sg,coreM);s3.add(core);
    /* bọt trắng chỗ nước đổ xuống */
    var foam=new T.Sprite(new T.SpriteMaterial({map:tex('soft'),color:0xf4fbff,transparent:true,opacity:.85,depthWrite:false}));s3.add(foam);
    var st={sc:sc,cv:cv,ren:ren,s3:s3,cam:cam,A:A,get:get,surf:surf,stream:stream,core:core,stM:stM,coreM:coreM,foam:foam,drops:[],pool:[],rings:[],ringT:0,dropAcc:0,w:0,h:0,last:performance.now(),t:0};
    var man=sc.querySelector('.rs-man');sc.insertBefore(cv,man||sc.firstChild);sc.classList.add('w3');
    sc.__w3={dispose:function(){dispose(st)}};
    list.push(st);if(!raf)raf=requestAnimationFrame(tick);
   }catch(e){sc.__w3=null}
  });
 }
 function rebuild(st,w,h){
  var T=THREE;st.w=w;st.h=h;st.D=Math.max(60,w*.34);
  st.ren.setSize(w,h,false);var c=st.cam;c.left=-w/2;c.right=w/2;c.top=h/2;c.bottom=-h/2;c.updateProjectionMatrix();
  var g=new T.PlaneGeometry(w*1.02,st.D,Math.min(70,Math.round(w/7)),16);g.rotateX(-Math.PI/2);
  st.surf.geometry.dispose();st.surf.geometry=g;st.base=Float32Array.from(g.attributes.position.array);
  /* hai đầu mặt nước đúng mép tường; mép trước (z=0) trùng mép trên của khối nước phía trước */
  st.surf.position.set(0,0,-st.D/2);
 }
 /* toạ độ: sy = khoảng cách từ đáy canvas lên (px), điểm ở độ sâu z (z<0 là phía trong phòng) */
 function wy(st,sy,z){return (sy-st.h/2+z*Math.sin(st.A))/Math.cos(st.A)}
 function drop(st,x,y,z,vx,vy,vz,s,life){
  var T=THREE,sp=st.pool.pop();
  if(!sp){sp=new T.Sprite(new T.SpriteMaterial({map:tex('soft'),color:0xeaf7ff,transparent:true,depthWrite:false}));st.s3.add(sp)}
  sp.visible=true;st.drops.push({s:sp,x:x,y:y,z:z,vx:vx,vy:vy,vz:vz,sz:s,life:0,max:life});
 }
 function ring(st,x,z,y){
  var T=THREE;if(!st.ringG){st.ringG=new T.RingGeometry(.86,1,48);st.ringG.rotateX(-Math.PI/2)}
  var m=new T.Mesh(st.ringG,new T.MeshBasicMaterial({color:0xe6f6ff,transparent:true,opacity:.55,depthWrite:false}));m.position.set(x,y+1,z);st.s3.add(m);st.rings.push({m:m,life:0,max:1.4});
 }
 function step(st,now){
  var sc=st.sc,w=sc.clientWidth,h=sc.clientHeight;if(!w||!h)return;
  if(w!==st.w||h!==st.h)rebuild(st,w,h);
  var dt=Math.min(.05,(now-st.last)/1000);st.last=now;st.t+=dt;var t=st.t;
  var s=st.get()||{},lv=s.lv||0,flow=s.flow||0,fl=sc.offsetHeight*.13;
  var cs=getComputedStyle(sc),bw=parseFloat(cs.borderTopWidth)||0;
  var floorPx=parseFloat(cs.getPropertyValue('--floor'))/100*h||h*.13;
  var levSy=floorPx+lv/100*(h-floorPx),Y0=wy(st,levSy,0);
  st.surf.position.y=Y0;st.surf.visible=lv>.5;
  /* điểm nước đổ xuống: dưới miệng ống */
  var sr=sc.getBoundingClientRect(),pipe=sc.querySelector('.rs-pipe'),px=w*.84-22,pyB=h*.91;
  if(pipe){var pr=pipe.getBoundingClientRect();px=pr.left+pr.width/2-sr.left-bw;pyB=h-(pr.bottom-sr.top-bw)+2}
  var xs=px-w/2,zs=-st.D*.32,amp=.6+flow*.16,dip=s.opens||[];
  /* sóng mặt nước: sóng nền + gợn tròn từ chỗ nước đổ + xoáy lõm trên các van đang mở */
  var g=st.surf.geometry,P=g.attributes.position,B=st.base,n=P.count;
  for(var i=0;i<n;i++){
   var x=B[i*3],z=B[i*3+2]+st.D/2-st.D/2,zz=B[i*3+2]-st.D/2,y=Math.sin(x*.035+t*1.7)*1.6+Math.sin(zz*.05-t*1.3+x*.012)*1.3;
   var dx=x-xs,dz=zz-zs,r=Math.sqrt(dx*dx+dz*dz);
   if(flow)y+=amp*Math.sin(r*.11-t*8)*Math.exp(-r/(w*.22))*3+(r<flow*.8?-flow*.12:0);
   for(var j=0;j<dip.length;j++){var ddx=x-(dip[j]-.5)*w,ddz=zz+st.D*.5,rr=ddx*ddx+ddz*ddz;y-=7*Math.exp(-rr/(w*w*.0035))}
   P.array[i*3+1]=y;
  }
  P.needsUpdate=true;g.computeVertexNormals();
  /* dòng nước */
  var on=flow>0&&lv<99.5;st.stream.visible=st.core.visible=st.foam.visible=on;
  if(on){
   var yTop=wy(st,pyB,zs),yBot=Y0,len=Math.max(1,yTop-yBot),rad=flow/2*(1+.06*Math.sin(t*23));
   st.stream.position.set(xs,yTop,zs);st.stream.scale.set(rad,len,rad*.8);
   st.core.position.set(xs,yTop,zs+1);st.core.scale.set(rad*.55,len,rad*.45);
   st.stM.map.repeat.set(1,len/160);st.stM.map.offset.y=(st.stM.map.offset.y+dt*(2.2+flow*.05))%1;
   st.foam.position.set(xs,yBot+2,zs+2);var fz=flow*(3.2+.4*Math.sin(t*17));st.foam.scale.set(fz,fz*.42,1);st.foam.material.opacity=.75+.2*Math.sin(t*11);
   /* bọt nước bắn lên */
   st.dropAcc+=dt*flow*2.4;
   while(st.dropAcc>1){st.dropAcc--;var a=rnd(0,Math.PI*2),sp=rnd(.4,1)*(60+flow*7);
    drop(st,xs+rnd(-.5,.5)*flow,yBot+2,zs+rnd(-.3,.3)*flow,Math.cos(a)*sp*.7,rnd(.7,1.25)*(110+flow*9),Math.sin(a)*sp*.5,rnd(2.5,5)+flow*.12,rnd(.5,1))}
   st.ringT-=dt;if(st.ringT<=0){st.ringT=.32;ring(st,xs,zs,yBot)}
  }
  for(i=st.drops.length-1;i>=0;i--){
   var d=st.drops[i];d.life+=dt;d.vy-=700*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;
   if(d.life>d.max||(d.vy<0&&d.y<Y0-2)){d.s.visible=false;st.pool.push(d.s);st.drops.splice(i,1);continue}
   d.s.position.set(d.x,d.y,d.z);d.s.scale.set(d.sz,d.sz,1);d.s.material.opacity=.95*(1-d.life/d.max);
  }
  for(i=st.rings.length-1;i>=0;i--){
   var rg=st.rings[i];rg.life+=dt;var k=rg.life/rg.max;
   if(k>=1){st.s3.remove(rg.m);rg.m.material.dispose();st.rings.splice(i,1);continue}
   var R=4+k*w*.3;rg.m.scale.set(R,1,R*.8);rg.m.position.y=Y0+1;rg.m.material.opacity=.5*(1-k);
  }
  st.ren.render(st.s3,st.cam);
 }
 function dispose(st){var i=list.indexOf(st);if(i>=0)list.splice(i,1);try{st.ren.dispose()}catch(e){}if(st.cv.parentNode)st.cv.remove();st.sc.classList.remove('w3');st.sc.__w3=null}
 var lastT=0;
 function tick(now){
  raf=list.length?requestAnimationFrame(tick):0;
  /* Camera đang chạy: vẽ 3D khoảng 30 hình/giây, độ nét 1x để nhường máy cho bộ nhận dạng động tác */
  var cl=document.body.classList.contains('cam-live');if(cl&&now-lastT<30)return;lastT=now;
  if(cl)list.forEach(function(st){try{if(st.ren.getPixelRatio()>1)st.ren.setPixelRatio(1)}catch(e){}});
  for(var k=list.length-1;k>=0;k--){var st=list[k];if(!st.sc.isConnected){dispose(st);continue}try{step(st,now)}catch(e){}}
 }
 window.DTKWATER={mount:mount};
})();
