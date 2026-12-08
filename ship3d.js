/* Đồ hoạ 3D cho trò "Bảo vệ Trái Đất" (Three.js, chỉ tải khi vào trò chơi):
   - Phi thuyền 3D: lửa đẩy động cơ phình lên – co lại kiểu lò xo mỗi khi chuyển động.
   - Lớp 3D phủ sân chơi: thiên thạch đá có hố va chạm, quái vật nhớt xanh có xúc tu,
     vụ nổ cầu lửa + khói + mảnh đá + tia lửa + sóng xung kích. */
(function(){
 var SRC='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',loading=null,list=[],raf=0;
 function load(){
  if(window.THREE)return Promise.resolve(true);
  if(loading)return loading;
  loading=new Promise(function(res){var s=document.createElement('script');s.src=SRC;s.async=true;s.onload=function(){res(!!window.THREE)};s.onerror=function(){res(false)};document.head.appendChild(s)});
  return loading;
 }
 function rnd(a,b){return a+Math.random()*(b-a)}
 /* ---------- Kết cấu vẽ bằng canvas ---------- */
 var TX={};
 function tex(name){
  if(TX[name])return TX[name];var c=document.createElement('canvas'),g=c.getContext('2d'),gr;
  if(name=='fire'){/* ngọn lửa đẩy: đáy ảnh (v=0) là miệng ống phụt – trắng nóng nhất */
   c.width=64;c.height=256;gr=g.createLinearGradient(0,256,0,0);
   gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.12,'rgba(255,250,200,1)');gr.addColorStop(.35,'rgba(255,200,60,.95)');gr.addColorStop(.62,'rgba(255,110,20,.7)');gr.addColorStop(.85,'rgba(230,40,10,.25)');gr.addColorStop(1,'rgba(200,20,0,0)');
   g.fillStyle=gr;g.fillRect(0,0,64,256);
  }else if(name=='soft'){c.width=c.height=128;gr=g.createRadialGradient(64,64,0,64,64,64);
   gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.85)');gr.addColorStop(.6,'rgba(255,255,255,.3)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  }else if(name=='smoke'){c.width=c.height=128;
   for(var i=0;i<14;i++){var x=64+rnd(-22,22),y=64+rnd(-22,22),r=rnd(18,40);gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}
  }else if(name=='spark'){c.width=c.height=64;gr=g.createRadialGradient(32,32,0,32,32,32);
   gr.addColorStop(0,'rgba(255,255,230,1)');gr.addColorStop(.3,'rgba(255,200,80,.9)');gr.addColorStop(1,'rgba(255,80,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);}
  return TX[name]=new THREE.CanvasTexture(c);
 }
 function metal(col,m,r){return new THREE.MeshStandardMaterial({color:col,metalness:m,roughness:r})}
 function newRenderer(cv,maxDpr){
  var ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'});ren.setPixelRatio(Math.min(maxDpr,window.devicePixelRatio||1));
  if(ren.outputEncoding!==undefined)ren.outputEncoding=THREE.sRGBEncoding;return ren;
 }

 /* ================= PHI THUYỀN ================= */
 function buildShip(){
  var T=THREE,ship=new T.Group();
  var white=metal(0xeef2f7,.55,.28),dark=metal(0x22324f,.6,.35),orange=metal(0xff7a1a,.4,.35),grey=metal(0x5b6573,.8,.3),black=metal(0x1b1f26,.7,.4);
  var prof=[[0,2.25],[.12,2.05],[.24,1.75],[.36,1.25],[.44,.55],[.47,-.2],[.45,-.9],[.38,-1.35],[.28,-1.55],[0,-1.55]].map(function(p){return new T.Vector2(p[0],p[1])});
  ship.add(new T.Mesh(new T.LatheGeometry(prof,40),white));
  var band=new T.Mesh(new T.CylinderGeometry(.455,.465,.16,40,1,true),orange);band.position.y=.2;ship.add(band);
  var band2=new T.Mesh(new T.CylinderGeometry(.43,.44,.08,40,1,true),dark);band2.position.y=-.75;ship.add(band2);
  var glass=new T.MeshStandardMaterial({color:0x1e88e5,metalness:.9,roughness:.06,emissive:0x0b2a55,emissiveIntensity:.6});
  var cock=new T.Mesh(new T.SphereGeometry(.24,24,16),glass);cock.scale.set(1,2,1);cock.position.set(0,1.15,.3);ship.add(cock);
  var ws=new T.Shape();ws.moveTo(.3,.55);ws.lineTo(1.75,-.85);ws.lineTo(1.75,-1.2);ws.lineTo(1.2,-1.1);ws.lineTo(.3,-1.05);ws.lineTo(.3,.55);
  var wg=new T.ExtrudeGeometry(ws,{depth:.07,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:2});wg.translate(0,0,-.035);
  [1,-1].forEach(function(s){
   var w=new T.Mesh(wg,dark);w.scale.x=s;ship.add(w);
   var stripe=new T.Mesh(new T.BoxGeometry(.9,.06,.1),orange);stripe.position.set(s*1.1,-.37,0);stripe.rotation.z=s*-.77;ship.add(stripe);
   var tip=new T.Mesh(new T.CylinderGeometry(.06,.06,.5,12),white);tip.position.set(s*1.75,-1,0);ship.add(tip);
   var lamp=new T.Mesh(new T.SphereGeometry(.06,10,8),new T.MeshBasicMaterial({color:s>0?0x44ff88:0xff3344}));lamp.position.set(s*1.75,-.72,0);ship.add(lamp);ship.userData['lamp'+(s>0?'R':'L')]=lamp;
  });
  var fs=new T.Shape();fs.moveTo(0,0);fs.lineTo(.62,0);fs.lineTo(.62,-.25);fs.lineTo(0,-.95);fs.lineTo(0,0);
  var fin=new T.Mesh(new T.ExtrudeGeometry(fs,{depth:.05,bevelEnabled:false}),dark);fin.rotation.y=-Math.PI/2;fin.position.set(.025,-.55,.38);ship.add(fin);
  var eng=[[-.62,-1.02,.17],[.62,-1.02,.17],[0,-1.6,.24]],noz=[];
  eng.forEach(function(e,i){
   var x=e[0],y=e[1],r=e[2];
   if(i<2){var pod=new T.Mesh(new T.CylinderGeometry(r,r*1.05,.95,24),grey);pod.position.set(x,y+.35,0);ship.add(pod);
    var cap=new T.Mesh(new T.SphereGeometry(r,20,12,0,Math.PI*2,0,Math.PI/2),white);cap.position.set(x,y+.82,0);ship.add(cap);}
   var nz=new T.Mesh(new T.CylinderGeometry(r*.92,r*1.25,.22,24,1,true),black);nz.position.set(x,y-.2,0);ship.add(nz);
   var glow=new T.Mesh(new T.CircleGeometry(r*1.05,24),new T.MeshBasicMaterial({color:0xffb347}));glow.rotation.x=Math.PI/2;glow.position.set(x,y-.3,0);ship.add(glow);
   noz.push({x:x,y:y-.31,r:r,main:i==2,glow:glow});
  });
  var flames=[];
  noz.forEach(function(n){
   var g=new T.Group();g.position.set(n.x,n.y,0);
   /* nón úp ngược: đáy rộng ở miệng ống (y=0), đỉnh nhọn ở y=-len */
   var mk=function(rad,op,col){var geo=new T.ConeGeometry(rad,1,28,1,true);geo.rotateX(Math.PI);geo.translate(0,-.5,0);
    return new T.Mesh(geo,new T.MeshBasicMaterial({map:tex('fire'),color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))};
   var outer=mk(n.r*1.7,.7,0xff7a1a),mid=mk(n.r*1.15,.85,0xffc24a),core=mk(n.r*.6,1,0xffffff);
   g.add(outer);g.add(mid);g.add(core);ship.add(g);
   flames.push({g:g,o:outer,m:mid,c:core,n:n,ph:Math.random()*10});
  });
  var light=new T.PointLight(0xff8a2a,1.2,6,2);light.position.set(0,-2,1.2);ship.add(light);
  var sparks=[],sm=new T.SpriteMaterial({map:tex('spark'),blending:T.AdditiveBlending,depthWrite:false,transparent:true});
  for(var i=0;i<46;i++){var sp=new T.Sprite(sm.clone());sp.visible=false;ship.add(sp);sparks.push({s:sp,life:0})}
  return {ship:ship,flames:flames,sparks:sparks,light:light};
 }
 function mount(host){
  if(!host||host.__s3)return;
  load().then(function(ok){
   if(!ok||!host.isConnected||host.__s3)return;
   try{
    var T=THREE,cv=document.createElement('canvas');cv.className='sp-3d';
    var ren=newRenderer(cv,2);
    var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,50);cam.position.set(0,-.8,12.8);cam.lookAt(0,-.6,0);
    sc.add(new T.HemisphereLight(0xcfe6ff,0x20140a,.95));
    var key=new T.DirectionalLight(0xffffff,1.25);key.position.set(-3,4,6);sc.add(key);
    var rim=new T.DirectionalLight(0x7cc7ff,.9);rim.position.set(4,2,-3);sc.add(rim);
    var M=buildShip();var pivot=new T.Group();pivot.add(M.ship);M.ship.rotation.x=-.42;sc.add(pivot);
    host.insertBefore(cv,host.firstChild);host.classList.add('is3d');if(host.parentNode)host.parentNode.classList.add('s3');
    var st={step:shipStep,cv:cv,ren:ren,sc:sc,cam:cam,M:M,pivot:pivot,host:host,vx:0,tilt:0,th:.55,thv:0,boost:0,t0:performance.now(),w:0,h:0};
    host.__s3={motion:function(vx,tilt){st.vx=vx;st.tilt=tilt},fire:function(){st.boost=1},dispose:function(){dispose(st)},thrust:function(){return st.th}};
    add(st);
   }catch(e){}
  });
 }
 function shipStep(st,now){
  var w=st.cv.clientWidth|0,h=st.cv.clientHeight|0;if(!w||!h)return;
  if(w!==st.w||h!==st.h){st.w=w;st.h=h;st.ren.setSize(w,h,false);st.cam.aspect=w/h;st.cam.updateProjectionMatrix()}
  var t=(now-st.t0)/1000,sp=Math.min(1,Math.abs(st.vx)*900);
  /* Lực đẩy kiểu lò xo: khi bắt đầu chuyển động lửa phình vọt lên rồi co lại, khi dừng thì co nhỏ dần */
  var target=.55+sp*1.05+st.boost*.9;st.boost*=.93;
  st.thv+=(target-st.th)*.16;st.thv*=.78;st.th+=st.thv;
  var th=Math.max(.25,st.th);
  var roll=-st.tilt*Math.PI/180*1.6;st.pivot.rotation.y+=(roll-st.pivot.rotation.y)*.2;st.pivot.rotation.z+=((-st.tilt*Math.PI/180*.35)-st.pivot.rotation.z)*.2;
  st.pivot.position.y=Math.sin(t*2.2)*.05;
  var M=st.M;
  M.flames.forEach(function(f){
   var main=f.n.main?1.25:1,pul=1+.13*Math.sin(t*41+f.ph)+.07*Math.sin(t*23.7+f.ph*2)+(Math.random()-.5)*.1;
   var L=(.9+th*1.25)*main*pul,W=(.8+th*.32)*(1+.06*Math.sin(t*33+f.ph));
   f.o.scale.set(W,L,W);f.m.scale.set(W*.95,L*.78,W*.95);f.c.scale.set(W,L*.48,W);
   f.o.material.opacity=Math.min(1,.45+th*.3);f.n.glow.material.color.setHSL(.09,1,.55+Math.min(.35,th*.15));
  });
  M.light.intensity=.8+th*1.1+Math.random()*.25;
  M.ship.userData.lampL.visible=M.ship.userData.lampR.visible=(t%1.2)<.6;
  var emit=Math.random()<.35+th*.3?1+(th>1.1?1:0):0;
  M.sparks.forEach(function(p){
   if(p.life<=0&&emit>0){emit--;var f=M.flames[(Math.random()*M.flames.length)|0];p.life=1;p.x=f.n.x+(Math.random()-.5)*f.n.r;p.y=f.n.y-.2;p.vx=(Math.random()-.5)*.02-st.vx*6;p.vy=-(.05+th*.05+Math.random()*.04);p.s.visible=true}
   if(p.life>0){p.life-=.045;p.x+=p.vx;p.y+=p.vy;p.s.position.set(p.x,p.y,.05);var z=.08+.14*p.life;p.s.scale.set(z,z,z);p.s.material.opacity=p.life;if(p.life<=0)p.s.visible=false}
  });
  st.ren.render(st.sc,st.cam);
 }

 /* ================= THIÊN THẠCH ================= */
 var rockGeos=[];
 function rockGeo(i){
  if(rockGeos[i])return rockGeos[i];
  var T=THREE,geo=new T.IcosahedronGeometry(1,3),p=geo.attributes.position,v=new T.Vector3(),col=[],k;
  var waves=[],craters=[];
  for(k=0;k<6;k++)waves.push({d:new T.Vector3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize(),f:rnd(2,5),p:rnd(0,6),a:rnd(.03,.08)});
  for(k=0;k<7;k++)craters.push({c:new T.Vector3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize(),r:rnd(.22,.5),d:rnd(.08,.17)});
  for(k=0;k<p.count;k++){
   v.fromBufferAttribute(p,k).normalize();var h=1,dark=0;
   waves.forEach(function(w){h+=w.a*Math.sin(v.dot(w.d)*w.f+w.p)});
   craters.forEach(function(c){var x=v.angleTo(c.c)/c.r;if(x<1){h-=c.d*(1-x*x);dark+=.5*(1-x)}else if(x<1.35)h+=c.d*.35*(1-(x-1)/.35)});
   p.setXYZ(k,v.x*h,v.y*h*.86,v.z*h*.95);
   var b=.42+(h-1)*.9-dark*.22+rnd(-.03,.03);b=Math.max(.12,Math.min(.7,b));b=Math.pow(b,2.2);col.push(b*1.1,b*.92,b*.78);/* màu tuyến tính – đá tối, nâu xám */
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();
  return rockGeos[i]=geo;
 }
 function newRock(st,el){
  var T=THREE,g=new T.Group(),ix=(st.nRock++)%5;
  var mat=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,metalness:.05,transparent:true,emissive:0x2a0c02,emissiveIntensity:.5});
  var rock=new T.Mesh(rockGeo(ix),mat);rock.rotation.set(rnd(0,6),rnd(0,6),rnd(0,6));g.add(rock);
  /* quầng nhiệt cam phía sau – thiên thạch như đang nóng rực */
  var aura=new T.Sprite(new T.SpriteMaterial({map:tex('soft'),color:0xff6a20,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.2}));aura.position.z=-400;g.add(aura);
  st.sc.add(g);
  var o={type:'rock',el:el,rk:el.querySelector('.rk'),g:g,rock:rock,aura:aura,op:1,sx:rnd(.2,.6)*(Math.random()<.5?-1:1),sy:rnd(.3,.7),ph:rnd(0,6)};
  el.__r3=o;st.objs.push(o);return o;
 }

 /* ================= QUÁI VẬT ================= */
 var AG=null;
 function alienGeo(){if(!AG){var T=THREE;AG={sph:new T.SphereGeometry(1,32,24),sphL:new T.SphereGeometry(1,12,10),cyl:new T.CylinderGeometry(1,1,1,8)}}return AG}
 function makeAlien(angry){
  var T=THREE,P=alienGeo(),g=new T.Group();
  var slime=new T.MeshPhysicalMaterial({color:angry?0x3cc232:0x2fb52a,emissive:0x082a05,emissiveIntensity:.45,roughness:.3,metalness:.05,clearcoat:1,clearcoatRoughness:.18,transparent:true});
  var bump=new T.MeshStandardMaterial({color:0x8fe84a,emissive:0x1f5a08,emissiveIntensity:.4,roughness:.4,transparent:true});
  var eyeM=new T.MeshStandardMaterial({color:0x08100a,roughness:.08,metalness:.4,emissive:angry?0x880000:0x000000,emissiveIntensity:1,transparent:true});
  var whiteM=new T.MeshBasicMaterial({color:0xffffff,transparent:true});
  var glowM=new T.MeshBasicMaterial({color:angry?0xff5a3c:0xd8ff7a,transparent:true});
  var head=new T.Mesh(P.sph,slime);head.scale.set(1,1.02,.92);g.add(head);
  [[-.55,.6,.45,.13],[.6,.5,.5,.1],[.2,.85,.4,.09],[-.3,-.15,.88,.07],[.7,-.1,.6,.08]].forEach(function(b){var m=new T.Mesh(P.sphL,bump);m.position.set(b[0],b[1],b[2]);m.scale.setScalar(b[3]);g.add(m)});
  var eyes=[];
  [-1,1].forEach(function(s){
   var e=new T.Mesh(P.sph,eyeM);e.position.set(s*.38,.05,.78);e.scale.set(.25,.36,.16);e.rotation.z=s*.38;g.add(e);eyes.push(e);
   var sh=new T.Mesh(P.sphL,whiteM);sh.position.set(s*.38-.07,.17,.93);sh.scale.setScalar(.06);g.add(sh);eyes.push(sh);
  });
  var mouth=new T.Mesh(P.sphL,eyeM);mouth.position.set(0,-.45,.84);mouth.scale.set(angry?.16:.07,angry?.07:.1,.04);g.add(mouth);
  var ants=[];
  [-1,1].forEach(function(s){
   var a=new T.Group();a.position.set(s*.42,.78,0);
   var stl=new T.Mesh(P.cyl,slime);stl.scale.set(.05,.55,.05);stl.position.y=.27;a.add(stl);
   var bl=new T.Mesh(P.sphL,glowM);bl.position.y=.58;bl.scale.setScalar(.13);a.add(bl);
   a.userData.base=-s*.45;a.rotation.z=a.userData.base;g.add(a);ants.push(a);
  });
  var tents=[];
  for(var i=0;i<6;i++){var segs=[];for(var j=0;j<7;j++){var m=new T.Mesh(P.sph,slime);m.scale.setScalar(.22-.022*j);g.add(m);segs.push(m)}tents.push({a:i/6*Math.PI*2+.3,s:segs,ph:rnd(0,6)})}
  g.userData={head:head,eyes:eyes,ants:ants,tents:tents,mats:[slime,bump,eyeM,whiteM,glowM],slime:slime,blink:rnd(1.5,3.5),bt:0};
  return g;
 }
 function animAlien(g,t,dt,fast){
  var u=g.userData,sp=fast?2:1,br=Math.sin(t*3.2*sp);
  u.head.scale.set(1-br*.03,1.02+br*.05,.92);
  u.blink-=dt;if(u.blink<0){u.bt=.14;u.blink=rnd(1.8,4)}
  if(u.bt>0)u.bt-=dt;var ey=u.bt>0?.08:1;u.eyes[0].scale.y=.36*ey;u.eyes[2].scale.y=.36*ey;u.eyes[1].visible=u.eyes[3].visible=u.bt<=0;
  u.ants.forEach(function(a,i){a.rotation.z=a.userData.base+Math.sin(t*5*sp+i*2)*.18});
  u.tents.forEach(function(tn){var ca=Math.cos(tn.a),sa=Math.sin(tn.a);
   tn.s.forEach(function(m,j){var k=j/6,out=.55+k*.75,y=-.55-k*.95,sw=Math.sin(t*4*sp+tn.ph+j*.7)*.32*k;
    m.position.set(ca*out-sa*sw,y+Math.sin(t*3+j)*.03,(sa*out+ca*sw)*.7)});
  });
 }
 function setOp(g,o){g.userData.mats.forEach(function(m){m.opacity=o})}
 function disposeObj(st,o){
  st.sc.remove(o.g);
  if(o.rock){o.rock.material.dispose();o.aura.material.dispose()}
  if(o.alien)o.alien.userData.mats.forEach(function(m){m.dispose()});
 }

 /* ================= HẠT – VỤ NỔ ================= */
 function part(st,p){
  var T=THREE,pool=p.norm?st.poolN:st.poolA,s=pool.pop();
  if(!s){s=new T.Sprite(new T.SpriteMaterial({map:tex(p.tex||'soft'),blending:p.norm?T.NormalBlending:T.AdditiveBlending,transparent:true,depthWrite:false}));s.userData.norm=!!p.norm;st.sc.add(s)}
  s.material.map=tex(p.tex||'soft');s.visible=true;s.material.rotation=p.rot||0;
  p.s=s;p.life=0;p.vx=p.vx||0;p.vy=p.vy||0;p.drag=p.drag==null?.3:p.drag;p.g=p.g||0;p.grow=p.grow||0;p.z=p.z||0;
  st.parts.push(p);return p;
 }
 var C=null;
 function paint(p,k){
  var m=p.s.material;if(!C)C=new THREE.Color();
  switch(p.col){
   case 'flash':m.color.setRGB(1,.95,.8);m.opacity=Math.pow(1-k,2);break;
   case 'fire':m.color.setHSL(.12-.11*k+(p.hj||0),1,.62-.34*k);m.opacity=.85*Math.pow(1-k,1.4);break;
   case 'goo':m.color.setHSL(.27,1,.75-.4*k);m.opacity=Math.pow(1-k,1.3);break;
   case 'blue':m.color.setHSL(.53,1,.8-.3*k);m.opacity=Math.pow(1-k,1.5);break;
   case 'smoke':m.color.setRGB(.17,.15,.14);m.opacity=.62*(1-k)*Math.min(1,k*5);break;
   case 'spark':m.color.setHSL(p.h||.12,1,.6);m.opacity=1-k;break;
   case 'trail':m.color.setHSL(.08-.06*k,1,.65-.3*k);m.opacity=.8*(1-k);break;
  }
 }
 function stepParts(st,dt){
  for(var i=st.parts.length-1;i>=0;i--){
   var p=st.parts[i];p.life+=dt;var k=p.life/p.max;
   if(k>=1){p.s.visible=false;(p.s.userData.norm?st.poolN:st.poolA).push(p.s);st.parts.splice(i,1);continue}
   var d=Math.pow(p.drag,dt);p.vx*=d;p.vy*=d;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
   p.s.position.set(p.x,-p.y,p.z);var sc=p.s0*(1+p.grow*k);
   if(p.col=='spark'){var v=Math.sqrt(p.vx*p.vx+p.vy*p.vy);p.s.material.rotation=Math.atan2(-p.vy,p.vx);p.s.scale.set(Math.max(sc,v*.028),sc,1)}
   else p.s.scale.set(sc,sc,1);
   paint(p,k);
  }
  for(i=st.chunks.length-1;i>=0;i--){
   var c=st.chunks[i];c.life+=dt;k=c.life/c.max;
   if(k>=1){st.sc.remove(c.m);c.m.material.dispose();st.chunks.splice(i,1);continue}
   c.vy+=c.g*dt;c.vx*=Math.pow(.5,dt);c.x+=c.vx*dt;c.y+=c.vy*dt;
   c.m.position.set(c.x,-c.y,60);c.m.rotation.x+=c.rx*dt;c.m.rotation.y+=c.ry*dt;
   c.m.scale.setScalar(c.s*(1-Math.max(0,k-.6)/.4));
   /* mảnh đá nóng đỏ nguội dần, để lại vệt lửa */
   if(c.hot){c.m.material.emissiveIntensity=1.6*(1-k);if(Math.random()<.5)part(st,{col:'trail',x:c.x,y:c.y,s0:c.s*2.2,grow:.6,max:.35,drag:.5,z:40})}
  }
  for(i=st.rings.length-1;i>=0;i--){
   var r=st.rings[i];r.life+=dt;k=r.life/r.max;
   if(k>=1){st.sc.remove(r.m);r.m.material.dispose();st.rings.splice(i,1);continue}
   var e=1-Math.pow(1-k,3);r.m.scale.setScalar(r.r0+(r.r1-r.r0)*e);r.m.material.opacity=r.op*(1-k);
  }
 }
 function ring(st,x,y,r0,r1,col,max,op){
  var T=THREE;if(!st.ringGeo)st.ringGeo=new T.RingGeometry(.82,1,64);
  var m=new T.Mesh(st.ringGeo,new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false}));
  m.position.set(x,-y,80);m.scale.setScalar(r0);st.sc.add(m);st.rings.push({m:m,life:0,max:max,r0:r0,r1:r1,op:op});
 }
 function chunk(st,x,y,R,goo){
  var T=THREE;if(!st.chunkGeo){st.chunkGeo=new T.DodecahedronGeometry(1,0);st.blobGeo=new T.SphereGeometry(1,12,10)}
  var a=rnd(0,Math.PI*2),v=R*rnd(2.2,5.5);
  var mat=goo?new T.MeshStandardMaterial({color:0x4ad83e,emissive:0x1d7a10,emissiveIntensity:.7,roughness:.3})
   :new T.MeshStandardMaterial({color:0x6a5a4c,flatShading:true,roughness:.9,emissive:0xff4a10,emissiveIntensity:1.6});
  var m=new T.Mesh(goo?st.blobGeo:st.chunkGeo,mat);m.rotation.set(rnd(0,6),rnd(0,6),0);st.sc.add(m);
  st.chunks.push({m:m,x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-R*1.5,g:R*(goo?5:4.5),s:R*rnd(.07,.16),rx:rnd(-8,8),ry:rnd(-8,8),life:0,max:rnd(.9,1.5),hot:!goo});
 }
 function boom(st,x,y,R,kind){
  var goo=kind=='goo',big=kind=='impact',S=R*(big?2.3:1.7),i,a,v;
  part(st,{col:'flash',x:x,y:y,s0:S*2.6,grow:.7,max:big?.32:.22,drag:1,z:120});
  for(i=0;i<(big?28:20);i++){a=rnd(0,Math.PI*2);v=S*rnd(.6,3.2);
   part(st,{col:goo?'goo':'fire',x:x+rnd(-.2,.2)*S,y:y+rnd(-.2,.2)*S,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s0:S*rnd(.45,.95),grow:rnd(1,2),max:rnd(.5,1.05),drag:.08,g:-S*.5,z:100+i,hj:rnd(-.025,.02)})}
  if(!goo)for(i=0;i<(big?14:10);i++){a=rnd(0,Math.PI*2);v=S*rnd(.3,1.4);
   part(st,{tex:'smoke',norm:true,col:'smoke',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s0:S*rnd(.6,1.1),grow:rnd(1.4,2.4),max:rnd(1.2,2),drag:.2,g:-S*.35,z:-50,rot:rnd(0,6)})}
  for(i=0;i<(big?40:30);i++){a=rnd(0,Math.PI*2);v=S*rnd(3,9);
   part(st,{tex:'spark',col:'spark',h:goo?.25:rnd(.07,.14),x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s0:S*rnd(.04,.08),max:rnd(.35,.8),drag:.15,g:S*3,z:110})}
  for(i=0;i<(big?18:14);i++)chunk(st,x,y,S,goo);
  ring(st,x,y,S*.4,S*(big?3.6:2.8),goo?0x9dff5a:(big?0x9fe8ff:0xffb060),.6,.9);
  ring(st,x,y,S*.2,S*1.8,0xffffff,.35,.7);
  st.flashL.position.set(x,-y,S*2.5);st.flashL.distance=S*14;st.flashI=big?4.5:3;
  shake(st,big?11:6);
 }
 function shake(st,a){
  try{st.host.animate([{transform:'translate(0,0)'},{transform:'translate('+(-a)+'px,'+(a*.5)+'px)'},{transform:'translate('+(a*.8)+'px,'+(-a*.6)+'px)'},{transform:'translate('+(-a*.5)+'px,'+(a*.3)+'px)'},{transform:'translate('+(a*.25)+'px,0)'},{transform:'translate(0,0)'}],{duration:420,easing:'ease-out'})}catch(e){}
 }

 /* ================= LỚP 3D PHỦ SÂN CHƠI ================= */
 function field(host){
  if(!host||host.__f3)return;
  load().then(function(ok){
   if(!ok||!host.isConnected||host.__f3)return;
   try{
    var T=THREE,cv=document.createElement('canvas');cv.className='sp-3df';
    var ren=newRenderer(cv,1.5);
    var sc=new T.Scene(),cam=new T.OrthographicCamera(0,1,0,-1,1,3000);cam.position.z=1500;
    sc.add(new T.HemisphereLight(0xc8dcff,0x2a1a10,.85));
    var key=new T.DirectionalLight(0xfff4e0,1.35);key.position.set(-1,1.3,1.6);sc.add(key);
    var rim=new T.DirectionalLight(0x7cb8ff,.8);rim.position.set(1.2,-.6,.5);sc.add(rim);
    var fl=new T.PointLight(0xffa050,0,300,1);sc.add(fl);
    host.appendChild(cv);host.classList.add('s3f');
    var st={step:fieldStep,host:host,cv:cv,ren:ren,sc:sc,cam:cam,objs:[],parts:[],chunks:[],rings:[],poolA:[],poolN:[],flashL:fl,flashI:0,nRock:0,t0:performance.now(),last:performance.now(),w:0,h:0};
    host.__f3={dispose:function(){dispose(st)}};
    add(st);
   }catch(e){}
  });
 }
 function fieldStep(st,now){
  var dt=Math.min(.05,(now-st.last)/1000)*SLOW,t=(now-st.t0)/1000;st.last=now;
  var f=st.host,w=f.clientWidth,h=f.clientHeight;if(!w||!h)return;
  if(w!==st.w||h!==st.h){st.w=w;st.h=h;st.ren.setSize(w,h,false);st.cam.right=w;st.cam.bottom=-h;st.cam.updateProjectionMatrix()}
  var fr=f.getBoundingClientRect(),i,els;
  els=f.querySelectorAll('.sp-rock');for(i=0;i<els.length;i++)if(!els[i].__r3)newRock(st,els[i]);
  els=f.querySelectorAll('.sp-atk');
  for(i=0;i<els.length;i++)if(!els[i].__a3){var g=new THREE.Group(),al=makeAlien(true);g.add(al);st.sc.add(g);var o={type:'atk',el:els[i],g:g,alien:al};els[i].__a3=o;st.objs.push(o)}
  for(i=st.objs.length-1;i>=0;i--){
   var o=st.objs[i];
   if(!o.el.isConnected){
    /* quái vật lao xuống chạm lá chắn Trái Đất – nổ lớn */
    if(o.type=='atk'&&o.R)boom(st,o.x,o.y+o.R*.3,o.R*1.1,'impact');
    disposeObj(st,o);st.objs.splice(i,1);continue;
   }
   if(o.type=='rock')stepRock(st,o,fr,t,dt);else stepAtk(st,o,fr,t,dt);
  }
  stepParts(st,dt);
  st.flashI*=Math.pow(.004,dt);st.flashL.intensity=st.flashI;
  st.ren.render(st.sc,st.cam);
 }
 function stepRock(st,o,fr,t,dt){
  var r=o.rk.getBoundingClientRect();if(!r.width){o.g.visible=false;return}
  var cx=r.left+r.width/2-fr.left,cy=r.top+r.height/2-fr.top,R=r.width/2,cl=o.el.classList;
  o.g.visible=true;o.g.position.set(cx,-cy,0);o.x=cx;o.y=cy;o.R=R;
  if(!o.blown){
   o.rock.scale.setScalar(R*.9);o.rock.rotation.x+=dt*o.sx;o.rock.rotation.y+=dt*o.sy;
   o.op+=((cl.contains('dim')?.28:1)-o.op)*Math.min(1,dt*6);o.rock.material.opacity=o.op;
   o.aura.scale.set(R*2.9,R*2.9,1);o.aura.material.opacity=(.16+.08*Math.sin(t*3+o.ph))*o.op;
   if(cl.contains('blast')){o.blown=true;o.rock.visible=false;o.aura.visible=false;boom(st,cx,cy,R,'rock')}
  }
  var al=o.el.querySelector('.al');
  if(al&&cl.contains('reveal')&&al.style.opacity!=='0'&&!o.dead){
   if(!o.alien){o.alien=makeAlien(false);o.alien.position.z=R*.5;o.g.add(o.alien);o.as=0}
   o.as+=(1-o.as)*Math.min(1,dt*7);var s=R*.6*o.as;
   if(cl.contains('zap')){
    if(!o.zt)o.zt=t;var z=t-o.zt;
    if(z>.55){var k=Math.min(1,(z-.55)/.35);s*=(1+.22*Math.sin(k*22))*(1-k*.55);o.alien.userData.slime.emissive.setRGB(.05+k*.9,.3+k*.7,.04+k*.8)}
    if(z>.9){o.dead=true;o.alien.visible=false;boom(st,cx,cy,R*.9,'goo')}
   }
   o.alien.scale.setScalar(Math.max(.001,s));o.alien.rotation.y=Math.sin(t*1.3)*.35;animAlien(o.alien,t,dt,false);
  }else if(o.alien)o.alien.visible=false;
 }
 function stepAtk(st,o,fr,t,dt){
  var r=o.el.getBoundingClientRect();if(!r.width)return;
  var cx=r.left+r.width/2-fr.left,cy=r.top+r.height/2-fr.top,R=r.width/2;
  if(o.x!=null){var vy=(cy-o.y)/Math.max(dt,.001);
   /* vệt lửa phía sau khi lao xuống */
   for(var i=0;i<2;i++)part(st,{col:'trail',x:cx+rnd(-.35,.35)*R,y:cy-R*.55,vx:rnd(-20,20),vy:-vy*.15,s0:R*rnd(.4,.75),grow:.8,max:.4,drag:.4,z:20})}
  o.x=cx;o.y=cy;o.R=R;
  o.g.position.set(cx,-cy,200);o.alien.scale.setScalar(R*.62);o.alien.rotation.z=Math.sin(t*9)*.18;o.alien.rotation.x=.25;
  animAlien(o.alien,t,dt,true);
 }

 /* ================= VÒNG LẶP CHUNG ================= */
 function add(st){list.push(st);if(!raf)raf=requestAnimationFrame(tick)}
 function dispose(st){
  var i=list.indexOf(st);if(i>=0)list.splice(i,1);
  try{st.ren.dispose()}catch(e){}if(st.cv.parentNode)st.cv.remove();
  if(st.step===shipStep&&st.host){st.host.classList.remove('is3d');if(st.host.parentNode)st.host.parentNode.classList.remove('s3');st.host.__s3=null}
  if(st.step===fieldStep&&st.host){st.host.classList.remove('s3f');st.host.__f3=null;(st.objs||[]).forEach(function(o){if(o.el){o.el.__r3=null;o.el.__a3=null}})}
 }
 var lastT=0;
 function tick(now){
  raf=list.length?requestAnimationFrame(tick):0;
  /* Camera đang chạy: vẽ 3D khoảng 30 hình/giây, độ nét 1x để nhường máy cho bộ nhận dạng động tác */
  var cl=document.body.classList.contains('cam-live');if(cl&&now-lastT<30)return;lastT=now;
  if(cl)list.forEach(function(st){try{if(st.ren.getPixelRatio()>1)st.ren.setPixelRatio(1)}catch(e){}});
  for(var k=list.length-1;k>=0;k--){
   var st=list[k];if(!st.host.isConnected){dispose(st);continue}
   try{st.step(st,now)}catch(e){}
  }
 }
 var SLOW=1;/* chỉ dùng khi kiểm thử: làm chậm hiệu ứng nổ */
 window.DTKSHIP3D={load:load,mount:mount,field:field,slow:function(f){SLOW=f||1}};
})();
