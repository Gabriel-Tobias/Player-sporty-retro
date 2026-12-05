// ===== ponte9: aviso de conexao caida =====
(()=>{
const css=document.createElement('style');css.textContent=`#avisoRede{position:fixed;top:14px;left:50%;transform:translate(-50%,-140%);z-index:99999;display:flex;align-items:center;gap:10px;padding:10px 18px;border-radius:12px;font:600 14px 'Bahnschrift','Segoe UI',sans-serif;color:#1b1206;background:#ffb02e;box-shadow:0 8px 30px #000a;transition:transform .35s ease;pointer-events:none}#avisoRede.on{transform:translate(-50%,0)}#avisoRede.ok{background:#4ccf7a}#avisoRede i{width:10px;height:10px;border-radius:50%;background:#1b1206;animation:pisca 1s infinite}#avisoRede.ok i{animation:none}@keyframes pisca{50%{opacity:.25}}`;document.head.appendChild(css);
const el=document.createElement('div');el.id='avisoRede';el.innerHTML='<i></i><span></span>';
const pronto=()=>document.body.appendChild(el);document.body?pronto():addEventListener('DOMContentLoaded',pronto);
let caido=false,tOk;
function mostra(txt,ok){el.querySelector('span').textContent=txt;el.classList.toggle('ok',!!ok);el.classList.add('on');clearTimeout(tOk);if(ok)tOk=setTimeout(()=>el.classList.remove('on'),2500);}
function caiu(motivo){if(caido)return;caido=true;mostra(motivo||'Sem conexao com a internet. A musica volta quando a rede voltar.');}
function voltou(){if(!caido)return;caido=false;mostra('Conexao restabelecida',true);}
addEventListener('offline',()=>caiu());addEventListener('online',()=>sonda());
const f0=window.fetch.bind(window);
window.fetch=async(...a)=>{const url=String(a[0]&&a[0].url||a[0]);try{const r=await f0(...a);if(/spotify\.com/.test(url)){if(r.status>=500)caiu('O Spotify esta instavel agora. Tentando de novo...');else voltou();}return r;}catch(e){if(/spotify\.com/.test(url))caiu(navigator.onLine?'Nao consegui falar com o Spotify. Tentando de novo...':undefined);throw e;}};
async function sonda(){try{await f0('https://api.spotify.com/v1/',{method:'HEAD',cache:'no-store',mode:'no-cors'});voltou();}catch(e){caiu();}}
setInterval(()=>{if(caido)sonda();},5000);
if(!navigator.onLine)caiu();
})();
