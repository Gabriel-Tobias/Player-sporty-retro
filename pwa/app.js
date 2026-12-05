const CLIENT_ID = '7976f830ff0242a3b7082f56d6e4c84c';
const REDIRECT = (location.origin+'/');
const SCOPES = 'streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state';
const $ = id => document.getElementById(id);
const rand = n => crypto.getRandomValues(new Uint8Array(n)).reduce((s,b)=>s+'abcdefghijklmnopqrstuvwxyz0123456789'[b%36],'');
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function login(){ const v=rand(64); localStorage.v=v; const c=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 location='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:CLIENT_ID,response_type:'code',redirect_uri:REDIRECT,scope:SCOPES,code_challenge_method:'S256',code_challenge:c}); }
async function token(code){ const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
 body:new URLSearchParams({client_id:CLIENT_ID,grant_type:'authorization_code',code,redirect_uri:REDIRECT,code_verifier:localStorage.v})}); const j=await r.json(); localStorage.t=j.access_token; history.replaceState({},'','/'); }
$('login').onclick=login;
(async()=>{ const code=new URLSearchParams(location.search).get('code'); if(code) await token(code); if(localStorage.t){ $('login').hidden=true; $('player').hidden=false; } })();
window.onSpotifyWebPlaybackSDKReady=()=>{ const wait=setInterval(()=>{ if(!localStorage.t) return; clearInterval(wait);
 const p=new Spotify.Player({name:'Player Retro',getOAuthToken:cb=>cb(localStorage.t),volume:0.7});
 p.addListener('ready',({device_id})=>fetch('https://api.spotify.com/v1/me/player',{method:'PUT',headers:{Authorization:'Bearer '+localStorage.t},body:JSON.stringify({device_ids:[device_id],play:true})}));
 p.addListener('player_state_changed',s=>{ if(!s) return; const t=s.track_window.current_track; $('faixa').textContent=t.name+' - '+t.artists.map(a=>a.name).join(', '); const img=t.album.images[0]?.url||''; $('capa').src=img; $('capaFita').src=img; $('rotulo').textContent=t.name.toUpperCase(); rolos(s.position/s.duration); document.body.classList.toggle('tocando',!s.paused); });
 p.addListener('authentication_error',()=>{ delete localStorage.t; location.reload(); });
 $('play').onclick=()=>p.togglePlay(); $('prox').onclick=()=>p.nextTrack(); $('ant').onclick=()=>p.previousTrack(); p.connect(); },300); };
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
function rolos(f){ f=Math.min(Math.max(f||0,0),1); const min=34,max=62; document.getElementById('roloE').style.width=document.getElementById('roloE').style.height=(max-(max-min)*f)+'px'; document.getElementById('roloD').style.width=document.getElementById('roloD').style.height=(min+(max-min)*f)+'px'; }
const TEMAS=['fita','vitrola']; let tema=localStorage.tema||'fita'; const aplica=()=>{ document.body.classList.remove(...TEMAS.map(x=>'tema-'+x)); document.body.classList.add('tema-'+tema); localStorage.tema=tema; }; aplica();
document.getElementById('tema').onclick=()=>{ tema=TEMAS[(TEMAS.indexOf(tema)+1)%TEMAS.length]; aplica(); };
