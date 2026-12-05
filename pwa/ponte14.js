// ===== ponte14: fitas da fila e da estante com cores e capa de cada musica/playlist =====
(function(){
var css=document.createElement('style');css.textContent=
'.fita.fx:not(.tocando),.lomb.fx{background:linear-gradient(160deg,var(--k2),var(--k1))!important;box-shadow:inset 0 0 0 1px #ffffff26,inset 0 -5px 9px #0007,0 3px 8px #000a!important;transition:background .5s}'+
'.fita.fx:not(.tocando) .etq,.lomb.fx span{background:linear-gradient(var(--e1) 0 18%,var(--e2) 18% 28%,#f3ead3 28%)!important;color:#1d2a6b!important;font-family:"Permanent Marker",cursive!important;padding-top:2px;padding-left:30px!important;position:relative}'+
'.fita.fx:not(.tocando) .etq::before,.lomb.fx span::before{content:"";position:absolute;left:3px;top:50%;width:20px;height:20px;margin-top:-9px;border-radius:2px;background:var(--img) center/cover;box-shadow:0 1px 2px #0008;transform:rotate(-3deg)}'+
'.fita.fx .faixa,.fita.fx .faixa2,.lomb.fx b{background:var(--e1)!important}'+
'.lomb.fx.on span{color:#000!important}';
document.head.appendChild(css);
var cache={},cv=document.createElement('canvas');cv.width=cv.height=16;var cx=cv.getContext('2d',{willReadFrequently:true});
function rgb(c,f){return 'rgb('+c.map(function(v){return Math.round(Math.min(255,v*f))}).join(',')+')'}
function pal(u){if(cache[u])return Promise.resolve(cache[u]);return new Promise(function(r){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){try{cx.drawImage(i,0,0,16,16);var d=cx.getImageData(0,0,16,16).data,s=[0,0,0],b=[200,80,40],bs=-1,b2=null;for(var k=0;k<d.length;k+=4){var R=d[k],G=d[k+1],B=d[k+2],mx=Math.max(R,G,B),mn=Math.min(R,G,B),sc=(mx-mn)*mx/255;s[0]+=R;s[1]+=G;s[2]+=B;if(sc>bs){if(bs>0)b2=b;bs=sc;b=[R,G,B];}}var a=s.map(function(v){return v/256});var p={k1:rgb(a,.35),k2:rgb(a,.65),e1:rgb(b,1),e2:rgb(b2||a,1.15)};cache[u]=p;r(p);}catch(e){r(null)}};i.onerror=function(){r(null)};i.src=u;});}
function img(arr){if(!arr||!arr.length)return '';var x=arr[arr.length-1];return (x&&x.url)||arr[0].url||'';}
function veste(el,u){if(!u){el.classList.remove('fx');el.dataset.cap='';return;}if(el.dataset.cap==u&&el.classList.contains('fx'))return;el.dataset.cap=u;pal(u).then(function(p){if(!p||el.dataset.cap!=u)return;for(var x in p)el.style.setProperty('--'+x,p[x]);el.style.setProperty('--img',"url('"+u+"')");el.classList.add('fx');});}
function filaLista(){try{if(typeof FQ!='undefined'&&FQ.length)return FQ;}catch(e){}try{return st.track_window.next_tracks||[];}catch(e){return [];}}
var capL=(function(){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),gr=g.createLinearGradient(0,64,64,0);gr.addColorStop(0,'#3a1fb8');gr.addColorStop(1,'#a6b8e8');g.fillStyle=gr;g.fillRect(0,0,64,64);g.fillStyle='#fff';g.font='bold 38px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('\u2665',32,35);return c.toDataURL();})();
function aplica(){
 var q=filaLista();document.querySelectorAll('#fila .fita[data-k]').forEach(function(f){var x=q[+f.dataset.k];var a=x&&(x.album?x.album.images:(x.images||(x.show&&x.show.images)));veste(f,img(a));});
 var P=[];try{P=PLS||[];}catch(e){}document.querySelectorAll('#estante .lomb[data-i]').forEach(function(l){var p=P[+l.dataset.i];veste(l,p?img(p.images):'');});
 document.querySelectorAll('#estante .lomb[data-l]').forEach(function(l){veste(l,capL);});
}
var tm;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(aplica,80)}).observe(document.body,{childList:true,subtree:true});setInterval(aplica,3000);aplica();
})();
