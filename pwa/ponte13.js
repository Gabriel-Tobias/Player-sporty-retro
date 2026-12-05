// ===== ponte13: fita do deck com cores e etiqueta tiradas da capa =====
(function(){
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap';document.head.appendChild(l);
var css=document.createElement('style');css.textContent=
'.k7.k7x{background:linear-gradient(160deg,var(--k2),var(--k1));box-shadow:inset 0 0 0 2px #ffffff22,inset 0 -8px 14px #0007,0 8px 18px #000a;transition:background .6s}'+
'.k7.k7x .lb{filter:none;overflow:hidden;background:linear-gradient(var(--e1) 0 9%,var(--e2) 9% 13%,#f3ead3 13% 100%)}'+
'.k7.k7x .lb::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 9px,#3b5bdb18 9px 10px);pointer-events:none}'+
'.k7x .k7c{position:absolute;right:6px;top:12px;width:24px;height:24px;border-radius:3px;background:var(--img) center/cover;box-shadow:0 1px 3px #0008;transform:rotate(3deg)}'+
'.k7x .k7t{position:absolute;left:9px;right:36px;top:12px;font:15px/1.1 "Permanent Marker",cursive;color:#1d2a6b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transform:rotate(-1.5deg)}'+
'.k7x .k7a{position:absolute;left:10px;right:10px;bottom:3px;font:700 8px/1 monospace;letter-spacing:.14em;color:#6b5a44;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}'+
'.k7x .k7l{position:absolute;left:5px;top:-1px;font:900 8px/1 sans-serif;color:#fff;letter-spacing:.1em}'+
'.k7x .jan{box-shadow:inset 0 0 0 2px var(--e1),0 0 0 2px #0005;z-index:1}'+
'.k7x .bx{background:linear-gradient(var(--k2),var(--k1))}';
document.head.appendChild(css);
var cache={},cv=document.createElement('canvas');cv.width=cv.height=16;var cx=cv.getContext('2d',{willReadFrequently:true});
function rgb(c,f){return 'rgb('+c.map(function(v){return Math.round(Math.min(255,v*f))}).join(',')+')'}
function pal(u){if(cache[u])return Promise.resolve(cache[u]);return new Promise(function(r){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){try{cx.drawImage(i,0,0,16,16);var d=cx.getImageData(0,0,16,16).data,s=[0,0,0],b=[200,80,40],bs=-1,b2=null;for(var k=0;k<d.length;k+=4){var R=d[k],G=d[k+1],B=d[k+2],mx=Math.max(R,G,B),mn=Math.min(R,G,B),sc=(mx-mn)*mx/255;s[0]+=R;s[1]+=G;s[2]+=B;if(sc>bs){if(bs>0)b2=b;bs=sc;b=[R,G,B];}}var a=s.map(function(v){return v/256});var p={k1:rgb(a,.35),k2:rgb(a,.6),e1:rgb(b,1),e2:rgb(b2||a,1.15)};cache[u]=p;r(p);}catch(e){r(null)}};i.onerror=function(){r(null)};i.src=u;});}
function faixa(){try{return st&&st.track_window.current_track}catch(e){return null}}
function aplica(){document.querySelectorAll('.k7').forEach(function(k){var m=(k.getAttribute('style')||'').match(/url\(['"]?([^'")]+)/),t=faixa();var lb=k.querySelector('.lb');if(!lb)return;
 if(!lb.querySelector('.k7t')){lb.insertAdjacentHTML('beforeend','<i class="k7l">A</i><div class="k7t"></div><div class="k7c"></div><div class="k7a"></div>');}
 if(t){var n=t.name,a=(t.album&&t.album.name?t.album.name+' \u00b7 ':'')+t.artists.map(function(x){return x.name}).join(', ');if(lb.querySelector('.k7t').textContent!=n)lb.querySelector('.k7t').textContent=n;if(lb.querySelector('.k7a').textContent!=a)lb.querySelector('.k7a').textContent=a;}
 if(m&&k.dataset.cap!=m[1]){var u=m[1];k.dataset.cap=u;pal(u).then(function(p){if(!p||k.dataset.cap!=u)return;for(var x in p)k.style.setProperty('--'+x,p[x]);k.classList.add('k7x');});}else if(m&&cache[m[1]]&&!k.classList.contains('k7x')){var p=cache[m[1]];for(var x in p)k.style.setProperty('--'+x,p[x]);k.classList.add('k7x');}
});}
var tm;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(aplica,60)}).observe(document.body,{childList:true,subtree:true});setInterval(aplica,2000);aplica();
})();