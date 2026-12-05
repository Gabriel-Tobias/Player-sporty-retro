// ===== ponte10: busca completa, discografia, artistas clicaveis, albuns salvos =====
(function(){
const $=id=>document.getElementById(id);
const css=document.createElement('style');css.textContent=`.arl{cursor:pointer;color:inherit;text-decoration:none}.arl:hover{text-decoration:underline;color:#fff}.b10 h3{margin:18px 0 8px;font-size:18px}.f10{display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;scrollbar-width:none}.k10{flex:none;width:150px;padding:10px;border-radius:8px;cursor:pointer}.k10:hover{background:#ffffff12}.k10 i{display:block;width:130px;height:130px;border-radius:6px;background:#333 center/cover;box-shadow:0 8px 20px #0008}.k10 i.r{border-radius:50%}.k10 p{margin:8px 0 2px;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.k10 small{color:#aaa;font-size:12px}.ab10{display:flex;gap:6px;margin:10px 0 4px;flex-wrap:wrap}.ab10 a{padding:6px 12px;border-radius:16px;background:#ffffff14;cursor:pointer;font-size:13px}.ab10 a.on{background:#ffb547;color:#1a1208}`;document.head.appendChild(css);
const g=p=>get(p).catch(()=>null);
async function gl(p){const s=p.includes('?')?'&':'?';return (await g(p+s+'limit=20'))||(await g(p+s+'limit=10'));}
const ano=d=>(d||'').slice(0,4);
const nomes=x=>(x.artists||[]).map(a=>a.name).join(', ');
function grade(box,it){if(!box)return;box.innerHTML=it.map((x,j)=>`<div class="k10" data-j="${j}"><i class="${x.r?'r':''}" style="background-image:url('${x.img||''}')"></i><p>${esc(x.n||'')}</p><small>${esc(x.sub||'')}</small></div>`).join('')||'<p class="vazio">nada por aqui</p>';box.querySelectorAll('[data-j]').forEach(e=>e.onclick=()=>it[+e.dataset.j].abrir());}
const cab=n=>`<h2 style="margin-top:0">${esc(n)}</h2><button class="btn" id="pp">▶ Tocar</button>`;
async function abreAlb(a){main.innerHTML=`<div class="b10">${cab(a.name)}<p id="sub10" style="color:#aaa;margin:6px 0"></p><div id="res" style="margin-top:10px"></div></div>`;$('pp').onclick=()=>tocar({context_uri:a.uri});
 const j=await g('/albums/'+a.id);if(!j||!$('sub10'))return;const s=$('sub10');
 s.innerHTML=(j.artists||[]).map((x,i)=>`<a class="arl" data-i="${i}">${esc(x.name)}</a>`).join(', ')+(j.release_date?' · '+ano(j.release_date):'');
 s.querySelectorAll('.arl').forEach(e=>e.onclick=()=>abreArt(j.artists[+e.dataset.i]));
 mostra(j.tracks.items.map(t=>Object.assign({},t,{album:{images:j.images,name:j.name,uri:j.uri,id:j.id},type:'track'})),a.uri);}
async function abreArt(a){main.innerHTML=`<div class="b10">${cab(a.name)}<h3>Populares</h3><div id="res"></div><h3>Discografia</h3><div class="ab10" id="ab10"><a class="on" data-g="album">Álbuns</a><a data-g="single">Singles e EPs</a><a data-g="compilation">Coletâneas</a></div><div class="f10" id="disc"><p class="vazio">carregando...</p></div></div>`;$('pp').onclick=()=>tocar({context_uri:a.uri});
 const carrega=async tipo=>{const d=$('disc');if(!d)return;d.innerHTML='<p class="vazio">carregando...</p>';const j=await gl('/artists/'+a.id+'/albums?include_groups='+tipo+'&market=from_token');if(!$('disc'))return;const vis=new Set();
  grade($('disc'),(j&&j.items||[]).filter(x=>{if(!x)return false;const k=x.name.toLowerCase();if(vis.has(k))return false;vis.add(k);return true;}).map(x=>({n:x.name,sub:ano(x.release_date)+(x.total_tracks?' · '+x.total_tracks+' faixas':''),img:cap(x.images),abrir:()=>abreAlb(x)})));};
 $('ab10').querySelectorAll('a').forEach(e=>e.onclick=()=>{$('ab10').querySelectorAll('a').forEach(x=>x.classList.toggle('on',x==e));carrega(e.dataset.g);});
 carrega('album');
 const t=await g('/artists/'+a.id+'/top-tracks?market=from_token');if(!$('ab10'))return;if(t&&t.tracks&&t.tracks.length)mostra(t.tracks.slice(0,10));else{const r=$('res');if(r)r.innerHTML='<p class="vazio">Clique em Tocar para ouvir o artista.</p>';}}
window.abreAlb10=abreAlb;window.abreArt10=abreArt;
mostra=function(ts,ctx){const L=ts.filter(x=>x&&x.uri&&x.type=='track');CUR=L;const box=main.querySelector('#res')||main;
 box.insertAdjacentHTML('beforeend',L.map((x,i)=>`<div class="trk" data-i="${i}"><span><img src="${cap(x.album&&x.album.images)}" alt="">${esc(x.name)} <small style="color:#888;margin-left:6px">${(x.artists||[]).map((a,k)=>`<a class="arl" data-k="${k}">${esc(a.name)}</a>`).join(', ')}</small></span><span>${seg(x.duration_ms)}</span></div>`).join('')||'<p class="vazio">nada por aqui</p>');
 box.querySelectorAll('.trk').forEach(e=>{const i=+e.dataset.i;e.onclick=ev=>{const s=ev.target.closest('.arl');if(s){ev.stopPropagation();const ar=L[i].artists[+s.dataset.k];if(ar&&ar.id)abreArt(ar);return;}tocar(ctx?{context_uri:ctx,offset:{uri:L[i].uri}}:{uris:L.slice(i,i+50).map(x=>x.uri)});};e.oncontextmenu=ev=>{ev.preventDefault();menuAdd(L[i].uri,ev.clientX,ev.clientY);};});};
buscar=function(){main.innerHTML='<input id="q" placeholder="O que você quer ouvir?"><div class="ab10" id="fl10"><a class="on" data-t="tudo">Tudo</a><a data-t="track">Músicas</a><a data-t="artist">Artistas</a><a data-t="album">Álbuns</a></div><div class="b10" id="out10"></div>';
 let tm,filtro='tudo';const q=$('q'),out=$('out10');const tem=t=>filtro=='tudo'||filtro==t;
 const roda=async()=>{const s=q.value.trim();if(!s){out.innerHTML='';return;}const j=await gl('/search?type=track,artist,album&q='+encodeURIComponent(s));if(!j||q.value.trim()!=s||!document.body.contains(out))return;
  const T=(j.tracks&&j.tracks.items||[]).filter(Boolean),A=(j.artists&&j.artists.items||[]).filter(Boolean),B=(j.albums&&j.albums.items||[]).filter(Boolean);
  out.innerHTML=(tem('track')?'<h3>Músicas</h3><div id="res"></div>':'')+(tem('artist')?'<h3>Artistas</h3><div class="f10" id="sa"></div>':'')+(tem('album')?'<h3>Álbuns</h3><div class="f10" id="sb"></div>':'');
  if(tem('track'))mostra(filtro=='tudo'?T.slice(0,6):T);
  grade($('sa'),A.map(a=>({n:a.name,sub:'Artista',r:1,img:cap(a.images),abrir:()=>abreArt(a)})));
  grade($('sb'),B.map(b=>({n:b.name,sub:[ano(b.release_date),nomes(b)].filter(Boolean).join(' · '),img:cap(b.images),abrir:()=>abreAlb(b)})));};
 $('fl10').querySelectorAll('a').forEach(e=>e.onclick=()=>{filtro=e.dataset.t;$('fl10').querySelectorAll('a').forEach(x=>x.classList.toggle('on',x==e));roda();});
 q.oninput=()=>{clearTimeout(tm);tm=setTimeout(roda,350);};q.focus();};
const bib0=bib;bib=async function(){await bib0();if(!localStorage.t||!main.querySelector('.pl'))return;const j=await gl('/me/albums');const it=(j&&j.items||[]).map(x=>x&&x.album).filter(Boolean);if(!it.length||!main.querySelector('.pl')||$('bal'))return;
 main.insertAdjacentHTML('beforeend','<div class="b10"><h3>Álbuns salvos</h3><div class="f10" id="bal"></div></div>');grade($('bal'),it.map(b=>({n:b.name,sub:nomes(b),img:cap(b.images),abrir:()=>abreAlb(b)})));};
})();
