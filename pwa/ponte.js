const CLIENT_ID='7976f830ff0242a3b7082f56d6e4c84c', REDIRECT=(location.origin+'/');
const SCOPES='streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state';
const rnd=n=>crypto.getRandomValues(new Uint8Array(n)).reduce((s,b)=>s+'abcdefghijklmnopqrstuvwxyz0123456789'[b%36],'');
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function login(){const v=rnd(64);localStorage.v=v;const c=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 location='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:CLIENT_ID,response_type:'code',redirect_uri:REDIRECT,scope:SCOPES,code_challenge_method:'S256',code_challenge:c});}
async function pegaToken(code){const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
 body:new URLSearchParams({client_id:CLIENT_ID,grant_type:'authorization_code',code,redirect_uri:REDIRECT,code_verifier:localStorage.v})});const j=await r.json();guardaToken(j);history.replaceState({},'','/');}
function guardaToken(j){if(!j||!j.access_token)return false;localStorage.t=j.access_token;if(j.refresh_token)localStorage.r=j.refresh_token;localStorage.exp=Date.now()+((j.expires_in||3600)-120)*1000;return true;}
let _renovando=null;
function renovar(){if(!localStorage.r)return Promise.resolve(false);if(_renovando)return _renovando;
 _renovando=fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:CLIENT_ID,grant_type:'refresh_token',refresh_token:localStorage.r})})
 .then(r=>r.json()).then(j=>guardaToken(j)).catch(()=>false).finally(()=>{_renovando=null;});return _renovando;}
async function tokenValido(){if(localStorage.t&&localStorage.exp&&Date.now()>+localStorage.exp)await renovar();return localStorage.t;}
setInterval(()=>{if(localStorage.r&&localStorage.exp&&Date.now()>+localStorage.exp-60000)renovar();},60000);
const api=async(p,m='PUT',b)=>{await tokenValido();const f=()=>fetch('https://api.spotify.com/v1'+p,{method:m,headers:{Authorization:'Bearer '+localStorage.t,'Content-Type':'application/json'},body:b&&JSON.stringify(b)});
 let r=await f();if(r.status==401&&await renovar())r=await f();return r;};

// desliga a simulacao antiga
toc=false;t=0;
let P=null,st=null,marca=0;
const PAL=['#e0433b','#3b82e0','#e0b23b','#8b3be0','#3be09a','#e07a3b'];
const btn=document.getElementById('btnSpotify');
const status=(cls,txt)=>{btn.className=cls;btn.querySelector('span').textContent=txt;};
btn.onclick=()=>{if(!localStorage.t)login();};

render=function(){
 if(!st){mnome.textContent=localStorage.t?'Pronto para tocar':'Spotify desconectado';mart.textContent=localStorage.t?'escolha uma musica no Spotify ou aperte play':'clique em Conectar ao Spotify';
  bplay.innerHTML=IC.play;fila.innerHTML='<p class="vazio">nenhuma fita no deck</p>';document.body.classList.remove('tocando');return;}
 const tr=st.track_window.current_track,img=tr.album.images[0]?.url||'',on=!st.paused,p=st.duration?st.position/st.duration:0;
 const arts=tr.artists.map(a=>a.name).join(', ');
 document.body.classList.toggle('tocando',on);
 mcapa.style.background='#222 url("'+img+'") center/cover';mnome.textContent=tr.name;mart.textContent=arts;
 bplay.innerHTML=on?IC.pause:IC.play;bshuf.classList.toggle('on',!!st.shuffle);brep.classList.toggle('on',st.repeat_mode>0);brep.innerHTML=st.repeat_mode==2?IC.rep1:IC.rep;
 prog.style.width=(p*100)+'%';tempo.textContent=mmss(Math.floor(st.duration/1000));
 const nx=st.track_window.next_tracks||[];
 fila.innerHTML=`<div class="fita tocando ${on?'gira':''}" style="--c:var(--cor);--p:${p}">
   <div class="toca"><div class="prato"><div class="capa" style="background:#222 url('${img}') center/cover"></div></div><div class="braco"><i></i></div><span class="rpm">33&#8531;</span><span class="led"></span></div>
   <div class="etq"><small>${on?'TOCANDO':'PAUSADO'}</small>${esc(tr.name)} &ndash; ${esc(arts)}</div></div>
   <h4 class="aseguir">A seguir <span>${nx.length}</span></h4>`+
  (nx.length?nx.map((x,k)=>`<div class="fita" data-k="${k}" style="--c:${PAL[k%6]}"><div class="faixa"></div><div class="etq">${esc(x.name)} &ndash; ${esc(x.artists.map(a=>a.name).join(', '))}</div><div class="faixa2"></div></div>`).join(''):'<p class="vazio">fim da fita &mdash; nada na fila</p>');
};

fila.onclick=async e=>{const f=e.target.closest('.fita[data-k]');if(!f||!P)return;for(let i=0;i<=+f.dataset.k;i++)await P.nextTrack();};
bplay.onclick=()=>P&&P.togglePlay();bnext.onclick=()=>P&&P.nextTrack();bprev.onclick=()=>P&&P.previousTrack();
bshuf.onclick=()=>st&&api('/me/player/shuffle?state='+(!st.shuffle));
brep.onclick=()=>st&&api('/me/player/repeat?state='+['context','track','off'][st.repeat_mode]);
bar.onclick=e=>{if(!P||!st)return;const r=bar.getBoundingClientRect();P.seek(Math.floor((e.clientX-r.left)/r.width*st.duration));};
setInterval(()=>{if(!st||st.paused)return;const pos=Math.min(st.position+(Date.now()-marca),st.duration);t=Math.floor(pos/1000);const p=pos/st.duration;
 prog.style.width=(p*100)+'%';const f=fila.querySelector('.fita.tocando');if(f)f.style.setProperty('--p',p);},500);

window.onSpotifyWebPlaybackSDKReady=()=>{const w=setInterval(()=>{if(!localStorage.t)return;clearInterval(w);status('carregando','Conectando...');
 P=new Spotify.Player({name:'Player Retro',getOAuthToken:cb=>{renovar().then(()=>cb(localStorage.t));},volume:(+localStorage.vol||70)/100});
 P.addListener('ready',({device_id})=>{status('ok','Spotify conectado');api('/me/player','PUT',{device_ids:[device_id],play:false}).then(()=>{const v=+localStorage.vol||70;P.setVolume(v/100);api('/me/player/volume?volume_percent='+v+'&device_id='+device_id,'PUT');});});
 P.addListener('player_state_changed',s=>{st=s;marca=Date.now();toc=false;render();});
 P.addListener('authentication_error',()=>{delete localStorage.t;status('erro','Entrar de novo');});
 P.addListener('account_error',()=>status('erro','Precisa de Premium'));
 P.connect();},300);};

(async()=>{const c=new URLSearchParams(location.search).get('code');if(c)await pegaToken(c);status(localStorage.t?'carregando':'', localStorage.t?'Conectando...':'Conectar ao Spotify');render();})();if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
