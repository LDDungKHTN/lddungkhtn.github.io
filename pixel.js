/* Nhân vật 16-bit: đổi hình vector (SVG) thành ảnh điểm ảnh nhỏ, vẽ một lần rồi dùng lại nên nhẹ máy hơn */
(function(){
var SEL='.sk-lane svg,.gm-miner svg,.fr-pet svg',cache={},P=['fill','stroke','stroke-width','opacity','display','visibility'];
function swap(s){
 var cs=getComputedStyle(s),w=parseFloat(cs.width),h=parseFloat(cs.height);if(!w||!h||s.__px)return;s.__px=1;
 var c=s.cloneNode(true),a=s.querySelectorAll('*'),b=c.querySelectorAll('*');
 for(var i=0;i<a.length;i++){var st=getComputedStyle(a[i]);for(var j=0;j<P.length;j++)b[i].style.setProperty(P[j],st.getPropertyValue(P[j]))}
 c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width',w);c.setAttribute('height',h);c.removeAttribute('class');c.removeAttribute('style');
 var x=new XMLSerializer().serializeToString(c);
 function put(url){if(!s.parentNode)return;var m=new Image();m.src=url;m.alt='';m.setAttribute('class',s.getAttribute('class')||'');m.style.cssText='width:'+w+'px;height:'+h+'px;image-rendering:pixelated;display:block;margin:auto';s.parentNode.replaceChild(m,s)}
 if(cache[x])return put(cache[x]);
 var im=new Image();im.onload=function(){var v=document.createElement('canvas');v.width=Math.max(24,Math.round(w/2.2));v.height=Math.round(v.width*h/w);v.getContext('2d').drawImage(im,0,0,v.width,v.height);put(cache[x]=v.toDataURL())};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x);
}
var wait=0;
new MutationObserver(function(){if(!wait)wait=requestAnimationFrame(function(){wait=0;var l=document.querySelectorAll(SEL);for(var i=0;i<l.length;i++)swap(l[i])})}).observe(document.body,{childList:true,subtree:true});
})();
