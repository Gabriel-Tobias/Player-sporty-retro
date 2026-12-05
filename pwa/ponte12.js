// modo controle remoto: quando outro aparelho assume o Spotify, o app acompanha e controla em vez de reiniciar
(()=>{let remoto=false,meuId=null,tm=null,nx=[],qT=0;
const bt=document.createElement('button');bt.id='tocaAqui';bt.textContent='\u25B6 tocar aqui';
bt.style.cssText='display:none;position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:98;padding:8px 16px;border-radius:20px;border:1px solid #f5a623;background:#1b1410;color:#f5a623;font:600 12px monospace;letter-spacing:.1em;cursor:pointer;box-shadow:0 0 12px #f5a62355';
document.body.appendChild(bt);
bt.onclick=async()=>{if(!meuId){try{await P.connect();}catch(e){}return;}bt.textContent='puxando...';await api('/me/player','PUT',{device_ids:[meuId],play:true});};
function entra(){if(remoto)return;remoto=true;bt.style.display='block';puxa();tm=setInterval(puxa,2500);}
function sai(){remoto=false;bt.style.display='none';clearInterval(tm);}
async function puxa(){if(!remoto)return;try{
 const r=await api('/me/player','GET');if(r.status==204){st=null;render();return;}
 const j=await r.json();if(!j||!j.item){st=null;render();return;}
 if(meuId&&j.device&&j.device.id===meuId)return;
 if(Date.now()-qT>10000){qT=Date.now();try{const q=await api('/me/player/queue','GET');if(q.ok)nx=((await q.json()).queue||[]).slice(0,20);}catch(e){}}
 const it=j.item;
 st={paused:!j.is_playing,position:j.progress_ms||0,duration:it.duration_ms||0,shuffle:!!j.shuffle_state,repeat_mode:{off:0,context:1,track:2}[j.repeat_state]||0,
  track_window:{current_track:{id:it.id,uri:it.uri,name:it.name,album:it.album||{images:it.images||[]},artists:it.artists||[{name:(it.show&&it.show.name)||''}]},next_tracks:nx}};
 marca=Date.now();render();
 bt.textContent='\u25B6 tocar aqui'+(j.device&&j.device.name?' \u00B7 tocando em '+j.device.name:'');
}catch(e){}}
const w=setInterval(()=>{if(typeof P=='undefined'||!P)return;clearInterval(w);
 P.addListener('ready',({device_id})=>{meuId=device_id;});
 P.addListener('not_ready',()=>entra());
 P.addListener('player_state_changed',s=>{if(s){if(remoto)sai();}else entra();});
 const o={p:bplay.onclick,n:bnext.onclick,v:bprev.onclick,b:bar.onclick,f:fila.onclick};
 const dep=()=>{qT=0;setTimeout(puxa,500);};
 bplay.onclick=e=>remoto?api(st&&!st.paused?'/me/player/pause':'/me/player/play','PUT').then(dep):o.p&&o.p(e);
 bnext.onclick=e=>remoto?api('/me/player/next','POST').then(dep):o.n&&o.n(e);
 bprev.onclick=e=>remoto?api('/me/player/previous','POST').then(dep):o.v&&o.v(e);
 bar.onclick=e=>{if(!remoto)return o.b&&o.b(e);if(!st)return;const r=bar.getBoundingClientRect();api('/me/player/seek?position_ms='+Math.floor((e.clientX-r.left)/r.width*st.duration),'PUT').then(dep);};
 fila.onclick=async e=>{if(!remoto)return o.f&&o.f(e);const f=e.target.closest('.fita[data-k]');if(!f)return;for(let i=0;i<=+f.dataset.k;i++)await api('/me/player/next','POST');dep();};
 window.volRemoto=v=>remoto&&api('/me/player/volume?volume_percent='+Math.round(v),'PUT');
},300);})();