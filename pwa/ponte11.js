(function(){const css=document.createElement('style');css.textContent=`
#estante{gap:2px!important;padding-right:2px!important}
#estante .lomb.lin{height:52px!important;margin:0!important;padding:6px 8px;gap:10px;border:0!important;border-radius:8px!important;background:transparent!important;box-shadow:none!important;transform:none!important;transition:background .2s}
#estante .lomb.lin::before,#estante .lomb.lin::after{display:none!important}
#estante .lomb.lin:hover{background:#ffffff12!important}
#estante .lomb.lin.on{background:linear-gradient(90deg,color-mix(in srgb,var(--ambar) 22%,#0000),#0000)!important;box-shadow:inset 3px 0 0 var(--ambar)!important}
#estante .lin .cv{width:40px;height:40px;flex:none;border-radius:5px;background:var(--c) center/cover;box-shadow:0 2px 6px #000a,inset 0 0 0 1px #ffffff1a;display:grid;place-items:center;font-size:18px;color:#fff}
#estante .lin .tx{min-width:0;display:flex;flex-direction:column;gap:2px;background:none!important;box-shadow:none!important;height:auto!important;line-height:1.2!important;margin:0!important;padding:0!important}
#estante .lin .tx b{font:600 13px var(--f-ui,'Segoe UI'),sans-serif;color:var(--creme);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#estante .lin .tx small{font:10px var(--f-lcd,monospace);color:#f1e8d280;letter-spacing:.05em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#estante .lin.on .tx b{color:var(--ambar);text-shadow:0 0 8px color-mix(in srgb,var(--ambar) 50%,#0000)}
`;document.head.appendChild(css);
if(typeof estante!='function')return;
estante=async function(){const e=document.getElementById('estante');if(!e||!localStorage.t)return;if(!PLS.length)await carregaPls();const n=document.getElementById('nfitas');if(n)n.textContent=PLS.length+1;
 const im=p=>p.images&&p.images.length?p.images[p.images.length>1?1:0].url:'';
 const q=p=>{const t=p.tracks&&p.tracks.total;return (t!=null?t+' faixas':'playlist')+(p.owner&&p.owner.display_name?' \u00b7 '+p.owner.display_name:'');};
 e.innerHTML='<div class="lomb lin" data-l="1" style="--c:linear-gradient(135deg,#4b1fbf,#8fd0c6)"><span class="cv" style="background:linear-gradient(135deg,#4b1fbf,#8fd0c6)">\u2665</span><span class="tx"><b>M\u00fasicas Curtidas</b><small>suas favoritas</small></span></div>'+PLS.map((p,i)=>{const u=im(p);return `<div class="lomb lin" data-i="${i}" style="--c:${cores[i%6]}"><span class="cv"${u?` style="background-image:url('${u}')"`:''}>${u?'':'\u266B'}</span><span class="tx"><b>${esc(p.name)}</b><small>${esc(q(p))}</small></span></div>`}).join('');
 e.onclick=ev=>{const x=ev.target.closest('.lomb');if(!x)return;e.querySelectorAll('.lomb').forEach(y=>y.classList.remove('on'));x.classList.add('on');x.dataset.l?curtidas():abrePl(PLS[+x.dataset.i]);};};
try{estante()}catch(e){}})();
