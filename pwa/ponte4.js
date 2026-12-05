// ===== ponte4: animacao de troca de faixa, gramofone novo e tela inicial estilo Spotify =====
(function(){
const $=id=>document.getElementById(id);
const css=document.createElement('style');css.textContent=`
.gr2{display:grid;place-items:center}.gr2 svg{display:block;overflow:visible;filter:drop-shadow(0 30px 40px #000a)}
@keyframes tcg{to{transform:rotate(360deg)}}
.gr2 .rot{transform-origin:0 0;animation:tcg 1.8s linear infinite;animation-play-state:var(--ps,paused)}
.gira .gr2 .rot{animation-play-state:running}
.gr2 .ag{transform-origin:421px 290px;transition:transform 1s;transform:rotate(calc(var(--p,0)*-7deg))}
.h4 h1{font-size:30px;margin:4px 0 18px}
.atal{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px;margin-bottom:30px}
.at{position:relative;display:flex;align-items:center;gap:12px;height:60px;border-radius:6px;background:#ffffff12;overflow:hidden;cursor:pointer;transition:background .2s}
.at:hover{background:#ffffff26}
.at i{width:60px;height:60px;flex:none;background:#333 center/cover;box-shadow:4px 0 12px #0006}
.at b{font-size:14px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:52px}
.pl4{position:absolute;width:42px;height:42px;border-radius:50%;border:0;background:#ffb547;color:#1a1208;font-size:16px;cursor:pointer;opacity:0;transform:translateY(8px);transition:.2s;box-shadow:0 6px 14px #000a}
.at .pl4{right:9px;top:9px}.at:hover .pl4,.c4:hover .pl4{opacity:1;transform:none}
.h4 section{margin-bottom:26px}.h4 h2{font-size:22px;margin:0 0 10px}
.fx{display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory;scrollbar-width:none}
.c4{flex:none;width:170px;padding:12px;border-radius:8px;cursor:pointer;transition:background .2s;scroll-snap-align:start}
.c4:hover{background:#ffffff12}
.c4 .im{position:relative;width:146px;height:146px;border-radius:6px;background:#333 center/cover;box-shadow:0 8px 20px #0008}
.c4 .im.r{border-radius:50%}.c4 .pl4{right:8px;bottom:8px}
.c4 p{margin:10px 0 3px;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c4 small{color:#aaa;font-size:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
`;document.head.appendChild(css);
function gramSVG(k,w){let s='';for(let r=60;r<=142;r+=5)s+=`<circle r="${r}" fill="none" stroke="#ffffff${r%10?'0c':'16'}"/>`;
 let pe='';for(let a=0;a<360;a+=30)pe+=`<line x2="${(141*Math.cos(a*Math.PI/180)).toFixed(1)}" y2="${(60*Math.sin(a*Math.PI/180)).toFixed(1)}" stroke="#00000045" stroke-width="2"/>`;
 const o=`url(#go${k})`;
 return `<svg viewBox="0 0 600 480" width="${w}" height="${w*.8}"><defs>
<linearGradient id="gw${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f5a32"/><stop offset="1" stop-color="#4a2810"/></linearGradient>
<linearGradient id="go${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".35" stop-color="#e2b552"/><stop offset=".7" stop-color="#9a6a1e"/><stop offset="1" stop-color="#5c3c0c"/></linearGradient>
<radialGradient id="gi${k}" cx=".55" cy=".5" r=".55"><stop offset="0" stop-color="#140a02"/><stop offset=".55" stop-color="#6b4612"/><stop offset="1" stop-color="#e9c060"/></radialGradient>
<clipPath id="gc${k}"><circle r="52"/></clipPath></defs>
<ellipse cx="270" cy="462" rx="230" ry="14" fill="#0009"/>
<rect x="85" y="445" width="26" height="14" rx="3" fill="#2a1606"/><rect x="390" y="445" width="26" height="14" rx="3" fill="#2a1606"/>
<path d="M70 330 L120 290 L470 290 L430 330Z" fill="#a46a3e"/><path d="M430 330 L470 290 L470 410 L430 450Z" fill="#3a1e0a"/>
<rect x="70" y="330" width="360" height="120" fill="url(#gw${k})"/>
<rect x="95" y="350" width="310" height="80" rx="6" fill="none" stroke="#e2b552" stroke-opacity=".55" stroke-width="2"/>
<circle cx="250" cy="390" r="15" fill="${o}"/><circle cx="250" cy="390" r="7" fill="#5c3c0c"/>
<path d="M470 360 h42 v-34" stroke="${o}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="500" y="306" width="24" height="16" rx="7" fill="#2a1606"/>
<g class="disco"><g transform="translate(265 310) scale(1 .28)"><circle r="152" fill="#080808" transform="translate(0 24)"/><circle r="150" fill="#151515"/>${s}
<g class="rot"><path d="M0 0 L148 -26 A150 150 0 0 1 148 26Z" fill="#fff" opacity=".08"/><path d="M0 0 L-148 26 A150 150 0 0 1 -148 -26Z" fill="#fff" opacity=".05"/>
<image class="grimg" href="" x="-52" y="-52" width="104" height="104" clip-path="url(#gc${k})" preserveAspectRatio="xMidYMid slice"/><circle r="52" fill="none" stroke="#000" stroke-width="3"/><circle r="5" fill="#ddd"/></g></g></g>
<path d="M372 160 Q262 118 98 18 L322 192 Q342 176 390 182Z" fill="${o}"/>
<g transform="translate(210 105) rotate(38.5)"><ellipse rx="141" ry="60" fill="url(#gi${k})" stroke="${o}" stroke-width="7"/>${pe}<ellipse rx="40" ry="17" fill="#0a0502"/></g>
<path d="M425 285 C428 235 410 205 382 172" stroke="${o}" stroke-width="18" fill="none" stroke-linecap="round"/>
<rect x="410" y="268" width="22" height="26" rx="4" fill="${o}"/>
<g class="ag"><path d="M421 290 L338 314" stroke="${o}" stroke-width="9" stroke-linecap="round"/><circle cx="336" cy="312" r="14" fill="${o}" stroke="#5c3c0c" stroke-width="2"/></g></svg>`;}const tc=$('tc');let IMG='',IMGold='',trava=false,ultimo=null;
const setGr=(img,raiz)=>(raiz||document).querySelectorAll('.gr2 .grimg').forEach(i=>i.setAttribute('href',img));
if(tc)new MutationObserver(()=>{const g=tc.querySelector('.gr');if(!g)return;const d=document.createElement('div');d.className='gr2';d.innerHTML=gramSVG('t',620);g.replaceWith(d);setGr(trava?IMGold:IMG,tc);}).observe(tc,{childList:true,subtree:true});
const d0=desenhaTema;desenhaTema=function(img,p){d0(img,p);if(temaDeck!='gramofone')return;const t=fila.querySelector('.fita.tocando .toca');if(!t)return;t.innerHTML=`<div class="gr2" style="--p:${p}">${gramSVG('d',230)}</div>`;setGr(img,t);};
const anima=(el,k,o)=>el&&el.animate&&el.animate(k,Object.assign({duration:1100,easing:'cubic-bezier(.6,0,.3,1)'},o||{}));
const V=(a,b)=>[{transform:'none',opacity:1},{transform:a,opacity:0,offset:.45},{transform:b,opacity:0,offset:.55},{transform:'none',opacity:1}];
const FR={fita:['.tk',V('translateY(115%) rotate(5deg)','translateY(-115%) rotate(-3deg)')],vitrola:['.tv2 .pr',V('translate(-120%,-15%) scale(.85)','translate(120%,-15%) scale(.85)')],
 vhs:['.vh .scr',[{filter:'none',transform:'none'},{filter:'brightness(2.5) contrast(3) hue-rotate(90deg)',transform:'skewX(10deg) scaleY(1.04)',offset:.2},{filter:'brightness(0)',transform:'none',offset:.5},{filter:'brightness(2) saturate(0) contrast(2)',transform:'skewX(-8deg)',offset:.7},{filter:'none',transform:'none'}]],
 gramofone:['.gr2 .disco',V('translateY(-70px)','translateY(-70px)')],mp4:['.ip .sc',V('translateX(-40%)','translateX(40%)')]};
function mudou(s){if(!s||!s.track_window||!s.track_window.current_track)return;const tr=s.track_window.current_track,img=(tr.album.images[0]||{}).url||'',id=tr.id||tr.uri;
 if(id===ultimo)return;const pri=ultimo===null;ultimo=id;IMGold=IMG;IMG=img;if(pri){setGr(img);return;}
 if(tc&&tc.classList.contains('on')){const t=localStorage.temaTela||'fita',f=FR[t],el=f&&tc.querySelector(f[0]),dur=t=='vhs'?800:1100;
  if(el){if(t!='gramofone')el.style.setProperty('--img',`url('${IMGold}')`);trava=true;setGr(IMGold,tc);anima(el,f[1],{duration:dur});
   setTimeout(()=>{el.style.removeProperty('--img');trava=false;setGr(IMG,tc);},dur*.5);}
  anima(tc.querySelector('.bg'),[{opacity:.28},{opacity:0},{opacity:.28}]);
  tc.querySelectorAll('.info b,.info small').forEach(e=>anima(e,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(10px)',offset:.45},{opacity:0,transform:'translateY(10px)',offset:.55},{opacity:1,transform:'none'}]));}
 setTimeout(()=>anima(document.querySelector('.fita.tocando .toca'),[{transform:'translateX(60px) rotate(10deg) scale(.85)',opacity:0},{transform:'none',opacity:1}],{duration:700,easing:'cubic-bezier(.2,.8,.3,1.25)'}),150);}
const w=setInterval(()=>{if(typeof P=='undefined'||!P)return;clearInterval(w);P.addListener('player_state_changed',s=>mudou(s));},300);function cards(it){return it.map((x,j)=>`<div class="c4" data-j="${j}"><div class="im${x.r?' r':''}" style="background-image:url('${x.img||''}')"><button class="pl4" title="Tocar">\u25B6</button></div><p>${esc(x.n||'')}</p><small>${esc(x.sub||'')}</small></div>`).join('');}
function liga(box,it){box.querySelectorAll('[data-j]').forEach(e=>{const x=it[+e.dataset.j];e.onclick=()=>x.abrir?x.abrir():x.tocar();const b=e.querySelector('.pl4');if(b)b.onclick=ev=>{ev.stopPropagation();x.tocar();};});}
const cab=n=>`<h2 style="margin-top:0">${esc(n)}</h2><button class="btn" id="pp">\u25B6 Tocar</button><div id="res" style="margin-top:10px"></div>`;
async function abreAlb(a){if(window.abreAlb10)return abreAlb10(a);main.innerHTML=cab(a.name);$('pp').onclick=()=>tocar({context_uri:a.uri});const j=await get('/albums/'+a.id).catch(()=>null);if(j)mostra(j.tracks.items.map(t=>Object.assign({},t,{album:{images:j.images},type:'track'})),a.uri);}
async function abreArt(a){if(window.abreArt10)return abreArt10(a);main.innerHTML=cab(a.name);$('pp').onclick=()=>tocar({context_uri:a.uri});const j=await get('/artists/'+a.id+'/top-tracks?market=from_token').catch(()=>null);if(j&&j.tracks)mostra(j.tracks);else $('res').innerHTML='<p class="vazio">Clique em Tocar para ouvir o artista.</p>';}
const arts=t=>(t.artists||[]).map(a=>a.name).join(', ');
const albIt=a=>({n:a.name,sub:arts(a),img:cap(a.images),abrir:()=>abreAlb(a),tocar:()=>tocar({context_uri:a.uri})});
const plIt=p=>({n:p.name,sub:p.owner&&p.owner.display_name?'De '+p.owner.display_name:'Playlist',img:cap(p.images),abrir:()=>abrePl(p),tocar:()=>tocar({context_uri:p.uri})});
inicio=async function(){const h=new Date().getHours(),sd=h<5?'Boa madrugada':h>=18?'Boa noite':h<12?'Bom dia':'Boa tarde';
 main.innerHTML=`<div class="h4"><h1>${sd}</h1><div class="atal" id="atal"></div><div id="secs"><p class="vazio">carregando...</p></div></div>`;const A=$('atal'),S=$('secs');
 if(!localStorage.t){S.innerHTML='<p class="vazio">Conecte ao Spotify para ver a sua tela inicial.</p>';return;}
 await carregaPls().catch(()=>[]);
 const at=[{n:'M\u00fasicas Curtidas',cur:1,abrir:curtidas,tocar:()=>tocar({context_uri:'spotify:user:'+(EU&&EU.id)+':collection'})}].concat(PLS.slice(0,7).map(plIt));
 A.innerHTML=at.map((x,j)=>`<div class="at" data-j="${j}"><i style="${x.cur?'background:linear-gradient(135deg,#450af5,#c4efd9);display:grid;place-items:center;font-size:22px;color:#fff;font-style:normal':`background-image:url('${x.img||''}')`}">${x.cur?'\u2665':''}</i><b>${esc(x.n)}</b><button class="pl4" title="Tocar">\u25B6</button></div>`).join('');liga(A,at);
 const g=p=>get(p).catch(()=>null);
 const [rec,top,alb,art,nov]=await Promise.all([g('/me/player/recently-played?limit=50'),g('/me/top/tracks?limit=20&time_range=short_term'),g('/me/albums?limit=20'),g('/me/top/artists?limit=20'),g('/browse/new-releases?limit=20')]);
 const sec=[],vis=new Set();
 if(rec&&rec.items){const it=[];for(const x of rec.items){const t=x.track;if(!t||!t.album)continue;const c=x.context;let k,o;
  if(c&&c.type=='playlist'){const p=PLS.find(q=>q.uri==c.uri);if(p){k=p.uri;o=plIt(p);}}
  if(!o){k=t.album.uri;o={n:t.album.name,sub:arts(t),img:cap(t.album.images),abrir:()=>abreAlb(t.album),tocar:()=>tocar({context_uri:t.album.uri,offset:{uri:t.uri}})};}
  if(vis.has(k))continue;vis.add(k);it.push(o);if(it.length>=14)break;}if(it.length)sec.push(['Tocadas recentemente',it]);}
 if(top&&top.items&&top.items.length){const u=top.items.map(t=>t.uri);sec.push(['Suas m\u00fasicas do momento',top.items.map((t,i)=>({n:t.name,sub:arts(t),img:cap(t.album.images),tocar:()=>tocar({uris:u.slice(i).concat(u.slice(0,i))})}))]);}
 if(PLS.length)sec.push(['Suas playlists',PLS.map(plIt)]);
 if(art&&art.items&&art.items.length)sec.push(['Seus artistas favoritos',art.items.map(a=>({n:a.name,sub:'Artista',r:1,img:cap(a.images),abrir:()=>abreArt(a),tocar:()=>tocar({context_uri:a.uri})}))]);
 if(alb&&alb.items&&alb.items.length)sec.push(['\u00c1lbuns salvos',alb.items.map(x=>albIt(x.album))]);
 if(nov&&nov.albums&&nov.albums.items&&nov.albums.items.length)sec.push(['Lan\u00e7amentos',nov.albums.items.filter(Boolean).map(albIt)]);
 if(!document.body.contains(S))return;
 S.innerHTML=sec.map(([t,it],i)=>`<section><h2>${t}</h2><div class="fx" data-s="${i}">${cards(it)}</div></section>`).join('')||'<p class="vazio">Ainda sem hist\u00f3rico por aqui.</p>';
 S.querySelectorAll('.fx').forEach(b=>liga(b,sec[+b.dataset.s][1]));};
if(localStorage.t)inicio();
})();