// ponte11: curtida pela API nova da biblioteca + fila no celular
(function(){
const U=id=>encodeURIComponent('spotify:track:'+id);
async function contem(id){try{const r=await api('/me/library/contains?uris='+U(id),'GET');if(r.ok){const j=await r.json();return !!j[0];}}catch(e){}
 try{const r=await api('/me/tracks/contains?ids='+id,'GET');if(r.ok){const j=await r.json();return !!j[0];}}catch(e){}return false;}
async function salva(id,on){const m=on?'PUT':'DELETE';let r=await api('/me/library?uris='+U(id),m).catch(()=>null);if(!r||!r.ok)r=await api('/me/tracks?ids='+id,m).catch(()=>null);return r&&r.ok;}
window.checaLike=checaLike=async function(tr){const id=tr.id||(tr.uri||'').split(':').pop();if(id==likeId)return pintaLike();likeId=id;liked=false;pintaLike();const v=await contem(id);if(likeId==id){liked=v;pintaLike();}};
blike.onclick=async()=>{if(!likeId)return;liked=!liked;pintaLike();const ok=await salva(likeId,liked);if(!ok){liked=!liked;pintaLike();}};
// fila no celular
const css=document.createElement('style');css.textContent=`#bfila{display:none}
@media (max-width:820px){#bfila{display:inline-flex;align-items:center;justify-content:center}
body.verfila #deck{display:flex!important;position:fixed;left:8px;right:8px;top:8px;bottom:96px;z-index:900;flex-direction:column;box-shadow:0 10px 40px #000c}
body.verfila #deck::before{content:'A SEGUIR  \\2715';display:block;padding:12px 14px;color:#ffb347;letter-spacing:.3em;font-size:12px;text-align:right;cursor:pointer}}`;document.head.appendChild(css);
const b=document.createElement('button');b.id='bfila';b.title='Fila';b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h12M4 12h12M4 18h8M18 15v6l4-3z"/></svg>';
blike.parentNode.insertBefore(b,blike);b.onclick=e=>{e.stopPropagation();document.body.classList.toggle('verfila');};
document.getElementById('deck').addEventListener('click',e=>{if(e.target.id=='deck'&&document.body.classList.contains('verfila')&&e.offsetY<44)document.body.classList.remove('verfila');});
})();
