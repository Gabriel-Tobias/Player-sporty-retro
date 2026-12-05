// ===== ponte2: temas, busca, biblioteca, volume, curtir =====
const SC2='streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state user-library-read user-library-modify playlist-read-private playlist-read-collaborative playlist-modify-private playlist-modify-public user-top-read user-read-recently-played';
if(localStorage.t&&localStorage.sc!==SC2){delete localStorage.t;}
login=async function(){const v=rnd(64);localStorage.v=v;localStorage.sc=SC2;const c=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 location='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:CLIENT_ID,response_type:'code',redirect_uri:REDIRECT,scope:SC2,code_challenge_method:'S256',code_challenge:c});};
btn.onclick=()=>{if(!localStorage.t)login();};
const get=async p=>{const r=await api(p,'GET');if(r.status==401){delete localStorage.t;status('erro','Entrar de novo');throw 0;}return r.ok&&r.status!=204?r.json():null;};
let DEV=null;
const tocar=b=>api('/me/player/play'+(DEV?'?device_id='+DEV:''),'PUT',b);
const seg=ms=>mmss(Math.floor(ms/1000));
const cap=imgs=>(imgs&&imgs.length?imgs[imgs.length>1?1:0].url:'');
const TD={vitrola:1,fita:1,vhs:1,gramofone:1,mp4:1};
let temaDeck=TD[localStorage.temaDeck]?localStorage.temaDeck:'vitrola';
const css=document.createElement('style');css.textContent=`
.toca.t-fita,.toca.t-vhs,.toca.t-mp4,.toca.t-gramofone{display:grid;place-items:center;padding:14px 8px;height:auto}
.k7{position:relative;width:230px;height:146px;border-radius:10px;background:linear-gradient(#3a3a3e,#1d1d20);box-shadow:inset 0 0 0 2px #555,0 8px 18px #000a}
.k7 .lb{position:absolute;left:12px;right:12px;top:10px;height:78px;border-radius:5px;background:#e9dfc6 var(--img) center/cover;filter:sepia(.35) saturate(.8)}
.k7 .jan{position:absolute;left:50px;right:50px;top:40px;height:34px;border-radius:17px;background:#111c;display:flex;justify-content:space-between;align-items:center;padding:0 6px}
.k7 .rl{width:calc(14px + var(--s)*14px);aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#ddd 0 20deg,#555 20deg 60deg);border:3px solid #3a2a1a;box-sizing:content-box}
.gira .k7 .rl,.gira .vhs .rl{animation:rodar2 1.6s linear infinite}
.k7 .bx{position:absolute;left:40px;right:40px;bottom:0;height:34px;background:#2a2a2e;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%)}
.vhs{width:240px}.vhs .tv{height:150px;border-radius:18px;background:#000 var(--img) center/cover;border:10px solid #2b2b2b;box-shadow:inset 0 0 40px #000,0 6px 14px #000a;position:relative;overflow:hidden}
.vhs .tv:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 2px,#0004 2px 4px)}
.gira .vhs .tv:before{content:'PLAY \\25B6';position:absolute;left:8px;top:6px;z-index:1;color:#fff;font:bold 12px monospace;text-shadow:0 0 4px #0f0}
.vhs .vcr{margin-top:8px;height:34px;border-radius:4px;background:#1b1b1b;display:flex;align-items:center;gap:10px;padding:0 10px}
.vhs .vcr .rl{width:16px;height:16px;border-radius:50%;background:repeating-conic-gradient(#888 0 30deg,#333 30deg 60deg)}
.vhs .vcr span{flex:1;height:6px;background:#000;border-radius:3px}
.gram{position:relative;width:220px;height:170px}.gram .cx{position:absolute;bottom:0;left:30px;width:110px;height:50px;background:linear-gradient(#7a4a22,#4a2a12);border-radius:4px}
.gram .ds{position:absolute;bottom:42px;left:35px;width:100px;height:22px;border-radius:50%;background:#111 var(--img) center/cover;box-shadow:0 0 0 3px #222}
.gram .cn{position:absolute;right:0;top:0;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle at 70% 30%,#f6d27a,#b8862b 55%,#5a3a10);clip-path:polygon(0 100%,100% 0,100% 100%)}
.ipod{width:130px;height:200px;border-radius:18px;background:linear-gradient(#f4f4f4,#cfcfcf);padding:12px;box-sizing:border-box;box-shadow:0 8px 18px #000a}
.ipod .sc{height:76px;border-radius:4px;background:#9fb8c9 var(--img) center/cover;border:2px solid #555}
.ipod .wh{margin:16px auto 0;width:84px;height:84px;border-radius:50%;background:radial-gradient(#ddd 0 22%,#fff 23% 100%);box-shadow:inset 0 0 0 1px #bbb}
@keyframes rodar2{to{transform:rotate(360deg)}}
.tema.ativo{box-shadow:inset 0 0 0 2px var(--c)}.tema.ativo b:after{content:' \\2713';color:var(--c)}
.trk img{width:36px;height:36px;border-radius:3px;margin-right:10px;object-fit:cover}
.trk span:first-child{display:flex;align-items:center}
`;document.head.appendChild(css);function desenhaTema(img,p){const t=fila.querySelector('.fita.tocando .toca');if(!t||temaDeck=='vitrola')return;
 const v=`--img:url('${img}')`;t.className='toca t-'+temaDeck;
 t.innerHTML=temaDeck=='fita'?`<div class="k7" style="${v}"><div class="lb"></div><div class="jan"><i class="rl" style="--s:${1-p}"></i><i class="rl" style="--s:${p}"></i></div><div class="bx"></div></div>`
 :temaDeck=='vhs'?`<div class="vhs" style="${v}"><div class="tv"></div><div class="vcr"><i class="rl"></i><span></span><i class="rl"></i></div></div>`
 :temaDeck=='gramofone'?`<div class="gram" style="${v}"><div class="cn"></div><div class="ds"></div><div class="cx"></div></div>`
 :`<div class="ipod" style="${v}"><div class="sc"></div><div class="wh"></div></div>`;}
const render0=render;render=function(){render0();if(st){const tr=st.track_window.current_track;desenhaTema(tr.album.images[0]?.url||'',st.duration?st.position/st.duration:0);checaLike(tr);}};
setInterval(()=>{if(!st||st.paused||temaDeck!='fita')return;const p=Math.min(st.position+(Date.now()-marca),st.duration)/st.duration;const r=fila.querySelectorAll('.k7 .rl');if(r.length==2){r[0].style.setProperty('--s',1-p);r[1].style.setProperty('--s',p);}},1000);
temas=function(){main.innerHTML='<h2 style="margin-top:0">Temas retr\u00f4</h2><p style="color:#aaa;font-size:13px">Muda o aparelho do deck \u00e0 direita.</p><div class="temas">'+TEMAS.map(([id,n,d,c,p])=>`<a class="tema ${id==temaDeck?'ativo':''}" data-t="${id}" style="--c:${c}"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg></i><b>${n}</b><small>${d}</small></a>`).join('')+'</div>';
 main.querySelectorAll('.tema').forEach(a=>a.onclick=()=>{temaDeck=a.dataset.t;localStorage.temaDeck=temaDeck;render();temas();});};
let CUR=[];
const linhas=ts=>ts.map((x,i)=>`<div class="trk" data-i="${i}"><span><img src="${cap(x.album&&x.album.images)}" alt="">${esc(x.name)} <small style="color:#888;margin-left:6px">${esc(x.artists.map(a=>a.name).join(', '))}</small></span><span>${seg(x.duration_ms)}</span></div>`).join('');
function mostra(ts,ctx){CUR=ts.filter(x=>x&&x.uri&&x.type=='track');const box=main.querySelector('#res')||main;box.insertAdjacentHTML('beforeend',linhas(CUR)||'<p class="vazio">nada por aqui</p>');
 box.querySelectorAll('.trk').forEach(e=>{const i=+e.dataset.i;e.onclick=()=>tocar(ctx?{context_uri:ctx,offset:{uri:CUR[i].uri}}:{uris:CUR.slice(i,i+50).map(x=>x.uri)});e.oncontextmenu=ev=>{ev.preventDefault();menuAdd(CUR[i].uri,ev.clientX,ev.clientY);};});}
buscar=function(){main.innerHTML='<input id="q" placeholder="O que voc\u00ea quer ouvir?"><div id="res" style="margin-top:14px"></div>';let tm;
 q.oninput=()=>{clearTimeout(tm);tm=setTimeout(async()=>{const s=q.value.trim();res.innerHTML='';if(!s)return;const j=await get('/search?type=track&limit=30&q='+encodeURIComponent(s));if(j&&q.value.trim()==s){res.innerHTML='';mostra(j.tracks.items);}},350);};q.focus();};let PLS=[],EU=null;
async function carregaPls(){if(!localStorage.t)return[];if(!EU)EU=await get('/me');const j=await get('/me/playlists?limit=50');PLS=j?j.items.filter(Boolean):[];return PLS;}
async function curtidas(){main.innerHTML='<h2 style="margin-top:0">M\u00fasicas Curtidas</h2><div id="res"></div>';const j=await get('/me/tracks?limit=50');mostra(j?j.items.map(x=>x.track):[]);}
async function abrePl(p){main.innerHTML=`<h2 style="margin-top:0">${esc(p.name)}</h2><button class="btn" id="pp">\u25B6 Tocar</button><div id="res" style="margin-top:10px"></div>`;pp.onclick=()=>tocar({context_uri:p.uri});
 let j=await get('/playlists/'+p.id+'/items?limit=100').catch(()=>null);if(!j||!j.items||!j.items.length)j=await get('/playlists/'+p.id+'/tracks?limit=100').catch(()=>null);mostra(j?j.items.map(x=>x.track||x.item):[],p.uri);}
bib=async function(){main.innerHTML='<h2 style="margin-top:0">Sua Biblioteca</h2><p class="vazio">carregando...</p>';if(!localStorage.t){main.innerHTML='<h2>Sua Biblioteca</h2><p>Conecte ao Spotify primeiro.</p>';return;}await carregaPls();
 main.innerHTML='<h2 style="margin-top:0">Sua Biblioteca</h2><div class="pl" data-l="1"><i style="--c:#8b3be0"></i><div><b>M\u00fasicas Curtidas</b></div></div>'+PLS.map((p,i)=>`<div class="pl" data-i="${i}"><i style="--c:${cores[i%6]};background:${cores[i%6]} url('${cap(p.images)}') center/cover"></i><div><b>${esc(p.name)}</b><br><small style="color:#888">${p.tracks?p.tracks.total+' m\u00fasicas':''}</small></div></div>`).join('');
 main.querySelectorAll('.pl').forEach(e=>e.onclick=()=>e.dataset.l?curtidas():abrePl(PLS[+e.dataset.i]));};
inicio=async function(){main.innerHTML='<h2 style="margin-top:0">Suas playlists</h2><div class="row" id="alb"></div><h2>Seus artistas</h2><div class="row" id="art"></div>';if(!localStorage.t)return;
 await carregaPls();alb.innerHTML=PLS.slice(0,12).map((p,i)=>`<div class="item" data-i="${i}"><div class="vinil" style="--c:${cores[i%6]}"><div class="disco"></div><div class="capa" style="background:url('${cap(p.images)}') center/cover"></div></div><p>${esc(p.name)}</p></div>`).join('');
 alb.querySelectorAll('.item').forEach(e=>e.onclick=()=>tocar({context_uri:PLS[+e.dataset.i].uri}));
 const a=await get('/me/top/artists?limit=10').catch(()=>null);const AR=a?a.items:[];art.innerHTML=AR.map((x,i)=>`<div class="item" data-i="${i}"><div class="cd" style="--c:${cores[i%6]};background:url('${cap(x.images)}') center/cover"></div><p>${esc(x.name)}</p><small>Artista</small></div>`).join('');
 art.querySelectorAll('.item').forEach(e=>e.onclick=()=>tocar({context_uri:AR[+e.dataset.i].uri}));};
let likeId=null,liked=false;
async function checaLike(tr){const id=tr.id||(tr.uri||'').split(':').pop();if(id==likeId)return pintaLike();likeId=id;liked=false;pintaLike();const j=await get('/me/tracks/contains?ids='+id).catch(()=>null);liked=!!(j&&j[0]);pintaLike();}
function pintaLike(){blike.innerHTML=liked?IC.heartF:IC.heart;blike.classList.toggle('on',liked);}
blike.onclick=async()=>{if(!likeId)return;liked=!liked;pintaLike();await api('/me/tracks?ids='+likeId,liked?'PUT':'DELETE');};
async function menuAdd(uri,x,y){await carregaPls();const meus=PLS.filter(p=>p.owner&&EU&&p.owner.id==EU.id);
 menu.innerHTML='<div data-a="fila">Adicionar \u00e0 fila</div>'+meus.map((p,i)=>`<div data-p="${i}">Adicionar a ${esc(p.name)}</div>`).join('');menu.style.display='block';
 menu.style.left=Math.max(4,Math.min(x,innerWidth-230))+'px';menu.style.top=Math.max(4,Math.min(y,innerHeight-menu.offsetHeight-10))+'px';
 menu.onclick=async e=>{const d=e.target.dataset;if(d.a=='fila')await api('/me/player/queue?uri='+encodeURIComponent(uri),'POST');else if(d.p)await api('/playlists/'+meus[+d.p].id+'/tracks','POST',{uris:[uri]});menu.style.display='none';};}
badd.onclick=e=>{if(st)menuAdd(st.track_window.current_track.uri,e.clientX-200,e.clientY);};
estante=async function(){const e=document.getElementById('estante');if(!e||!localStorage.t)return;if(!PLS.length)await carregaPls();const n=document.getElementById('nfitas');if(n)n.textContent=PLS.length+1;
 e.innerHTML='<div class="lomb" data-l="1" style="--c:#8b3be0"><b></b><span>\u2665 M\u00fasicas Curtidas</span><b></b></div>'+PLS.map((p,i)=>`<div class="lomb" data-i="${i}" style="--c:${cores[i%6]}"><b></b><span>${esc(p.name)}</span><b></b></div>`).join('');
 e.onclick=ev=>{const x=ev.target.closest('.lomb');if(!x)return;x.dataset.l?curtidas():abrePl(PLS[+x.dataset.i]);};};
let vtm;const girar0=girar;girar=function(){girar0();clearTimeout(vtm);vtm=setTimeout(()=>{if(window.volRemoto&&window.volRemoto(volume))return;P&&P.setVolume(volume/100);},120);};
const ready0=window.onSpotifyWebPlaybackSDKReady;window.onSpotifyWebPlaybackSDKReady=()=>{ready0();const w=setInterval(()=>{if(!P)return;clearInterval(w);P.addListener('ready',({device_id})=>{DEV=device_id;});},200);};
if(localStorage.t){inicio();estante();}else{status('','Conectar ao Spotify');}