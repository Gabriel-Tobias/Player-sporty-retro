// ===== ponte3: temas em tela cheia, na mesma pagina e na mesma conexao =====
(function(){
const ORD=['fita','vitrola','vhs','gramofone','mp4'],NOME={fita:'FITA CASSETE',vitrola:'VITROLA',vhs:'VHS',gramofone:'GRAMOFONE',mp4:'iPOD'};
const c=document.createElement('style');c.textContent=`
#tc{position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;align-items:center;justify-content:center;gap:34px;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#2a2320,#0b0908 75%);color:#f3eadb}
#tc.on{display:flex}#tc .bg{position:absolute;inset:-60px;background:var(--img) center/cover;filter:blur(60px) saturate(1.3);opacity:.28;z-index:-1}
#tc .x{position:absolute;top:22px;right:26px;font-size:26px;cursor:pointer;opacity:.6;background:none;border:0;color:inherit}#tc .x:hover{opacity:1}
#tc .nome{position:absolute;top:26px;left:30px;letter-spacing:.35em;font-size:12px;font-weight:700;opacity:.7}
#tc .seta{position:absolute;top:50%;font-size:46px;opacity:.35;cursor:pointer;background:none;border:0;color:inherit;transform:translateY(-50%)}#tc .seta:hover{opacity:.9}
#tc .seta.e{left:24px}#tc .seta.d{right:24px}
#tc .info{text-align:center}#tc .info b{display:block;font-size:26px}#tc .info small{opacity:.65;font-size:15px}
#tc .bar{width:min(560px,80vw);height:6px;border-radius:3px;background:#ffffff22;cursor:pointer;margin:14px auto 4px}#tc .bar i{display:block;height:100%;border-radius:3px;background:#ffb547;width:calc(var(--p)*100%)}
#tc .tm{display:flex;justify-content:space-between;width:min(560px,80vw);font-size:12px;opacity:.6;margin:auto}
#tc .ctl{display:flex;gap:26px;justify-content:center;margin-top:10px}#tc .ctl button{background:none;border:0;color:inherit;font-size:28px;cursor:pointer;opacity:.85}#tc .ctl button:hover{opacity:1}
@keyframes tcg{to{transform:rotate(360deg)}}
#tc .gira{animation:tcg 1.8s linear infinite;animation-play-state:var(--ps)}#tc .lento{animation:tcg 3.2s linear infinite;animation-play-state:var(--ps)}
.tk{position:relative;width:620px;height:390px;border-radius:20px;background:linear-gradient(160deg,#3c3c42,#1e1e23 60%,#16161a);box-shadow:inset 0 1px 0 #fff3,0 30px 60px #000c}
.tk .lb{position:absolute;top:22px;left:26px;right:26px;height:262px;border-radius:8px;background:linear-gradient(#efe6d0,#e2d6b8);overflow:hidden}
.tk .lb .cap{position:absolute;inset:0;background:var(--img) center/cover;filter:sepia(.45) contrast(.9);opacity:.55}
.tk .lb .tt{position:absolute;left:20px;right:20px;top:12px;font:italic 24px 'Segoe Print',cursive;color:#1d2a6b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tk .jan{position:absolute;left:50%;top:92px;width:360px;height:108px;margin-left:-180px;border-radius:16px;background:#120d0a;box-shadow:inset 0 3px 8px #000;overflow:hidden}
.tk .pk{position:absolute;top:50%;border-radius:50%;transform:translate(-50%,-50%);background:repeating-radial-gradient(#4a2a14 0 1px,#3a200f 1px 2px)}
.tk .hb{position:absolute;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:radial-gradient(circle,#120d0a 0 6px,#0000 7px),repeating-conic-gradient(#f3f0e8 0 22deg,#bdb8ac 22deg 60deg)}
.tk .bt{position:absolute;bottom:0;left:110px;right:110px;height:74px;background:#222227;clip-path:polygon(9% 0,91% 0,100% 100%,0 100%)}.tv2{position:relative;width:640px;height:440px;border-radius:18px;background:linear-gradient(145deg,#7a4a26,#4a2a14);box-shadow:inset 0 2px 0 #fff3,0 30px 60px #000c}
.tv2 .pr{position:absolute;left:40px;top:30px;width:380px;height:380px;border-radius:50%;background:#1a1a1a;box-shadow:0 6px 16px #000a}
.tv2 .dc{position:absolute;inset:8px;border-radius:50%;background:repeating-radial-gradient(#111 0 2px,#1d1d1d 2px 4px)}
.tv2 .dc i{position:absolute;inset:31%;border-radius:50%;background:var(--img) center/cover;box-shadow:0 0 0 4px #111}
.tv2 .dc i::after{content:'';position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:#ddd}
.tv2 .br{position:absolute;right:70px;top:50px;width:16px;height:300px;transform-origin:8px 8px;transition:transform 1s;transform:rotate(calc(8deg + var(--p)*24deg))}
.tv2 .br::before{content:'';position:absolute;left:4px;top:0;width:8px;height:100%;border-radius:4px;background:linear-gradient(90deg,#999,#eee,#999)}
.tv2 .br::after{content:'';position:absolute;left:-6px;bottom:-14px;width:28px;height:36px;border-radius:4px;background:#333}
.tv2 .ba{position:absolute;right:58px;top:38px;width:40px;height:40px;border-radius:50%;background:radial-gradient(#ccc,#666)}
.vh{display:flex;flex-direction:column;align-items:center;gap:18px}
.vh .tvx{width:600px;height:400px;border-radius:30px;padding:28px;background:linear-gradient(#3a3530,#211d1a);box-shadow:0 30px 60px #000c}
.vh .scr{position:relative;width:100%;height:100%;border-radius:40px/30px;overflow:hidden;background:#000 var(--img) center/cover}
.vh .scr::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 2px,#0006 2px 4px),radial-gradient(#0000 55%,#000b);animation:tcv .2s steps(2) infinite}
@keyframes tcv{50%{opacity:.85}}
.vh .osd{position:absolute;left:24px;top:18px;z-index:2;font:700 22px monospace;color:#fff;text-shadow:2px 2px #000}
.vh .vcr{width:520px;height:70px;border-radius:8px;background:linear-gradient(#2b2b30,#141417);display:flex;align-items:center;justify-content:space-between;padding:0 26px;box-shadow:0 14px 30px #000a}
.vh .vcr .slot{width:220px;height:14px;background:#000;border-radius:3px}.vh .vcr span{font:700 22px monospace;color:#3bff8a;text-shadow:0 0 8px #3bff8a}
.gr{position:relative;width:600px;height:470px}
.gr .cx{position:absolute;left:60px;bottom:0;width:340px;height:130px;background:linear-gradient(145deg,#7a4a26,#3e230f);border-radius:8px;box-shadow:0 20px 40px #000b}
.gr .ds{position:absolute;left:80px;bottom:110px;width:300px;height:60px;border-radius:50%;background:repeating-radial-gradient(#111 0 2px,#222 2px 4px);overflow:hidden}
.gr .ds i{position:absolute;left:50%;top:50%;width:90px;height:18px;margin:-9px 0 0 -45px;border-radius:50%;background:var(--img) center/cover}
.gr .tb{position:absolute;left:330px;bottom:150px;width:18px;height:150px;background:linear-gradient(90deg,#8a6a2a,#e8c66a,#8a6a2a);transform:rotate(18deg);transform-origin:bottom}
.gr .cn{position:absolute;right:0;top:0;width:330px;height:330px;border-radius:50%;background:repeating-conic-gradient(#e8c66a 0 15deg,#b58a35 15deg 30deg);clip-path:polygon(50% 50%,0 0,100% 0,100% 100%);transform:rotate(-20deg);box-shadow:inset 0 0 60px #0008}
.ip{width:320px;height:520px;border-radius:40px;background:linear-gradient(160deg,#f4f4f4,#cfcfcf);padding:26px;box-sizing:border-box;box-shadow:0 30px 60px #000c,inset 0 2px 0 #fff;display:flex;flex-direction:column;align-items:center;gap:30px}
.ip .sc{width:100%;height:220px;box-sizing:border-box;border-radius:8px;background:#e9efe6;box-shadow:inset 0 0 0 3px #555;padding:12px;color:#222;display:flex;gap:12px;align-items:center}
.ip .sc i{width:110px;height:110px;flex:none;background:var(--img) center/cover;box-shadow:0 4px 8px #0006}
.ip .sc div{font-size:13px;overflow:hidden}.ip .sc b{display:block;font-size:15px;margin-bottom:4px}
.ip .sc .pb{height:6px;background:#bbb;margin-top:10px;border-radius:3px}.ip .sc .pb s{display:block;height:100%;background:#3a7bd5;width:calc(var(--p)*100%)}
.ip .wh{position:relative;width:200px;height:200px;border-radius:50%;background:#fafafa;box-shadow:inset 0 2px 6px #0003;font-size:13px;color:#999;font-weight:700}
.ip .wh::after{content:'';position:absolute;inset:66px;border-radius:50%;background:linear-gradient(#e8e8e8,#cfcfcf);box-shadow:0 1px 3px #0004}
.ip .wh span{position:absolute}
.tcbtn{position:absolute;right:10px;top:10px;z-index:5;background:#000a;color:#fff;border:1px solid #fff3;border-radius:6px;padding:4px 8px;font-size:12px;cursor:pointer}
`;document.head.appendChild(c);const tc=document.createElement('div');tc.id='tc';document.body.appendChild(tc);
let tema=localStorage.temaTela||(typeof temaDeck!='undefined'?temaDeck:'fita');if(!NOME[tema])tema='fita';
const mm=ms=>{ms=Math.max(0,ms||0)/1000;return Math.floor(ms/60)+':'+String(Math.floor(ms%60)).padStart(2,'0')};
const pos=()=>!st?0:st.paused?st.position:Math.min(st.position+(Date.now()-marca),st.duration);
const $=id=>document.getElementById(id);
function aparelho(){
 if(tema=='fita')return `<div class="tk"><div class="lb"><div class="cap"></div><div class="tt" id="tcT"></div><div class="jan"><i class="pk" id="pkL" style="left:84px"></i><i class="pk" id="pkR" style="left:276px"></i><i class="hb gira" style="left:84px"></i><i class="hb gira" style="left:276px"></i></div></div><div class="bt"></div></div>`;
 if(tema=='vitrola')return `<div class="tv2"><div class="pr"><div class="dc lento"><i></i></div></div><div class="ba"></div><div class="br"></div></div>`;
 if(tema=='vhs')return `<div class="vh"><div class="tvx"><div class="scr"><div class="osd" id="tcO">PLAY \u25B6</div></div></div><div class="vcr"><div class="slot"></div><span id="tcV">0:00</span></div></div>`;
 if(tema=='gramofone')return `<div class="gr"><div class="cn"></div><div class="tb"></div><div class="cx"></div><div class="ds"><i></i></div></div>`;
 return `<div class="ip"><div class="sc"><i></i><div><b id="tcT"></b><span id="tcA"></span><div class="pb"><s></s></div><small id="tcI"></small></div></div><div class="wh"><span style="top:14px;left:78px">MENU</span><span style="bottom:14px;left:84px">\u25B6 \u2759\u2759</span><span style="left:16px;top:90px">\u23EE</span><span style="right:16px;top:90px">\u23ED</span></div></div>`;
}
function monta(){tc.innerHTML=`<div class="bg"></div><div class="nome">${NOME[tema]}</div><button class="x" title="Sair (Esc)">\u2715</button><button class="seta e" title="Tema anterior">\u2039</button><button class="seta d" title="Pr\u00f3ximo tema">\u203A</button><div>${aparelho()}</div><div class="info"><b id="tcN">Nada tocando</b><small id="tcR">Conecte ao Spotify e d\u00ea play</small><div class="bar" id="tcB"><i></i></div><div class="tm"><span id="tcP">0:00</span><span id="tcD">0:00</span></div><div class="ctl"><button id="tcPv">\u23EE</button><button id="tcPl">\u25B6</button><button id="tcNx">\u23ED</button></div></div>`;
 tc.querySelector('.x').onclick=fechar;tc.querySelector('.seta.e').onclick=()=>troca(-1);tc.querySelector('.seta.d').onclick=()=>troca(1);
 $('tcPv').onclick=()=>P&&P.previousTrack();$('tcNx').onclick=()=>P&&P.nextTrack();$('tcPl').onclick=()=>P&&P.togglePlay();
 $('tcB').onclick=e=>{if(!P||!st)return;const r=e.currentTarget.getBoundingClientRect();P.seek(Math.floor((e.clientX-r.left)/r.width*st.duration));};
 atual();}
function troca(d){tema=ORD[(ORD.indexOf(tema)+d+ORD.length)%ORD.length];localStorage.temaTela=tema;monta();}const on=()=>tc.classList.contains('on');
function atual(){if(!on())return;
 if(st){const tr=st.track_window.current_track,img=tr.album.images[0]?.url||'',arts=tr.artists.map(a=>a.name).join(', ');
  tc.style.setProperty('--img',`url('${img}')`);$('tcN').textContent=tr.name;$('tcR').textContent=arts;$('tcD').textContent=mm(st.duration);$('tcPl').textContent=st.paused?'\u25B6':'\u23F8';
  if($('tcT'))$('tcT').textContent=tr.name;if($('tcA'))$('tcA').textContent=arts;if($('tcO'))$('tcO').textContent=st.paused?'PAUSE \u2759\u2759':'PLAY \u25B6';}
 tc.style.setProperty('--ps',st&&!st.paused?'running':'paused');tick();}
function tick(){if(!on()||!st)return;const ms=pos(),p=st.duration?ms/st.duration:0;tc.style.setProperty('--p',p);$('tcP').textContent=mm(ms);
 const L=$('pkL'),R=$('pkR');if(L){L.style.width=L.style.height=(56+(1-p)*86)+'px';R.style.width=R.style.height=(56+p*86)+'px';}
 if($('tcV'))$('tcV').textContent=mm(ms);if($('tcI'))$('tcI').textContent=mm(ms)+' / '+mm(st.duration);}
function abrir(t){if(t&&NOME[t])tema=t;localStorage.temaTela=tema;tc.classList.add('on');monta();if(window.TCExp)TCExp();}
function fechar(){tc.classList.remove('on','full');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)tc.classList.remove('full');if(window.TCExp)TCExp();});
document.addEventListener('keydown',e=>{if(!on())return;if(e.key=='Escape')fechar();else if(e.key=='ArrowRight')troca(1);else if(e.key=='ArrowLeft')troca(-1);else if(e.key==' '){e.preventDefault();P&&P.togglePlay();}});
setInterval(tick,500);
function botaoDeck(){const d=document.querySelector('.fita.tocando .toca');if(d&&!d.parentElement.querySelector('.tcbtn')){const b=document.createElement('button');b.className='tcbtn';b.textContent='\u26F6 Tela cheia';b.onclick=e=>{e.stopPropagation();abrir(typeof temaDeck!='undefined'&&temaDeck!='vitrola'?temaDeck:'vitrola')};d.parentElement.style.position='relative';d.parentElement.appendChild(b);}}
const r0=render;render=function(){r0();atual();botaoDeck();};
const t0=temas;temas=function(){t0();main.querySelectorAll('.tema').forEach(a=>{const id=a.dataset.t;if(!id||a.querySelector('.tcb2'))return;const b=document.createElement('button');b.className='btn s tcb2';b.style.cssText='margin-top:10px;width:100%';b.textContent='\u26F6 Tela cheia';b.onclick=e=>{e.preventDefault();e.stopPropagation();abrir(id)};a.appendChild(b);});};
const w=setInterval(()=>{if(!P)return;clearInterval(w);P.addListener('player_state_changed',()=>setTimeout(atual,60));},500);
window.TelaCheia={abrir,fechar};try{botaoDeck()}catch(e){}
})();
(function(){const go=e=>{if(e.target.closest('button'))return;const t=typeof temaDeck!='undefined'&&temaDeck?temaDeck:(localStorage.temaTela||'vitrola');window.TelaCheia&&TelaCheia.abrir(t);};['mcapa'].forEach(id=>{const el=document.getElementById(id);if(el){el.style.cursor='pointer';el.title='Abrir em tela cheia';el.addEventListener('click',go);}});})();

(function(){const el=document.getElementById('mart');if(!el)return;el.style.cursor='pointer';el.title='Abrir artista';el.addEventListener('click',async e=>{e.stopPropagation();try{const tr=(typeof st!='undefined'&&st&&st.track_window)?st.track_window.current_track:null;const a=tr&&tr.artists&&tr.artists[0];if(!a||!a.uri)return;const id=a.uri.split(':').pop();let d=null;try{if(typeof get=='function')d=await get('/artists/'+id);}catch(_){}if(window.TelaCheia)try{TelaCheia.fechar()}catch(_){}window.abreArt10&&window.abreArt10(d||{id:id,name:a.name,uri:a.uri,images:[]});}catch(err){console.error(err)}});})();
