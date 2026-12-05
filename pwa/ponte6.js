// fila completa pela API (o SDK so entrega 1 ou 2 proximas)
let FQ=[],FQid='';
async function puxaFila(){try{const r=await api('/me/player/queue','GET');if(r.ok){const j=await r.json();FQ=(j.queue||[]).filter(Boolean).slice(0,30);}}catch(e){}}
function desenhaFila(){if(!st||!FQ.length)return;const h=fila.querySelector('h4.aseguir');if(!h)return;
 fila.querySelectorAll('.fita[data-k],p.vazio').forEach(e=>e.remove());h.querySelector('span').textContent=FQ.length;
 h.insertAdjacentHTML('afterend',FQ.map((x,k)=>`<div class="fita" data-k="${k}" style="--c:${PAL[k%6]}"><div class="faixa"></div><div class="etq">${esc(x.name)} &ndash; ${esc((x.artists||[{name:x.show?x.show.name:''}]).map(a=>a.name).join(', '))}</div><div class="faixa2"></div></div>`).join(''));}
const renderBase=render;
render=function(){renderBase();if(!st)return;const id=st.track_window.current_track.uri;
 if(id!==FQid){FQid=id;desenhaFila();setTimeout(()=>puxaFila().then(desenhaFila),400);}else desenhaFila();};
setInterval(()=>{if(st&&!document.hidden)puxaFila().then(desenhaFila);},15000);
// so uma saudacao: a da tela inicial
document.head.insertAdjacentHTML('beforeend','<style>#saud,#saud+p{display:none}</style>');
// clique na fila: pula ate a fita escolhida pela API, uma faixa por vez (o SDK perde pulos seguidos)
let pulandoFila=false;
document.getElementById('deck').addEventListener('click',async e=>{const f=e.target.closest('#fila .fita[data-k]');if(!f)return;e.stopPropagation();if(pulandoFila)return;pulandoFila=true;const k=+f.dataset.k;f.style.opacity='.5';
 try{for(let i=0;i<=k;i++){await api('/me/player/next','POST');await new Promise(r=>setTimeout(r,400));}}catch(err){console.warn('pulo da fila',err)}
 finally{pulandoFila=false;setTimeout(()=>puxaFila().then(desenhaFila),700);}},true);
