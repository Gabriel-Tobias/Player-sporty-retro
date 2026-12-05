/* ===== Player Retrô — chrome compartilhado dos players =====
   Uso em cada player:
   Retro.init({tema:'fita', placa:'FITA CASSETE', luz:'#ff8a3d55',
     anim: async (s, dir, aplicar) => { ...animação de saída...; aplicar(); ...animação de entrada... },
     tick: p => {}   // opcional: progresso 0..1 a cada segundo
   });
*/
(function(){
const MUSICAS=[
  {nome:'Música de Exemplo',art:'Artista Exemplo',c:['#ff5f6d','#ffc371','#6a5af9'],dur:214},
  {nome:'Noite de Neon',art:'Banda Retrô',c:['#00c6ff','#7b2ff7','#3a1c71'],dur:187},
  {nome:'Estrada Antiga',art:'Os Viajantes',c:['#f7971e','#e44d26','#c0392b'],dur:243}
];
const TEMAS=[['fita','Fita','#e0433b'],['vitrola','Vitrola','#e0b23b'],['gramofone','Gramofone','#e07a3b'],['vhs','VHS','#3b82e0'],['mp4','iPod','#3be09a']];
const svg=p=>`<svg viewBox="0 0 24 24" fill="currentColor">${p}</svg>`;
const IC={prev:svg('<path d="M6 5h2.5v14H6zM20 5v14L9.5 12z"/>'),next:svg('<path d="M15.5 5H18v14h-2.5zM4 5v14l10.5-7z"/>'),
  play:svg('<path d="M7 4v16l13-8z"/>'),pause:svg('<path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/>')};
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s)%60).padStart(2,'0');
const w=ms=>new Promise(r=>setTimeout(r,ms));

const Retro={musicas:MUSICAS,w,i:0,t:0,tocando:true,busy:false,
  get atual(){return MUSICAS[this.i]},
  grad:c=>`linear-gradient(135deg,${c[0]},${c[1]} 50%,${c[2]})`,
  init(o){
    this.o=o;
    if(o.luz)document.documentElement.style.setProperty('--luz',o.luz);
    document.body.insertAdjacentHTML('afterbegin',`<div class="rt-sala"></div><div class="rt-mesa"></div>
      <header class="rt-top"><a class="rt-volta" href="../inicio/index.html">◂ Início</a><span class="rt-marca">PLAYER RETRÔ</span>
      <nav class="rt-abas">${TEMAS.map(([id,n,c])=>`<a href="../${id}/index.html" class="${id==o.tema?'on':''}" style="--c:${c}"><span>${n}</span></a>`).join('')}</nav></header>`);
    const palco=document.querySelector('.rt-palco');
    if(o.placa)palco.insertAdjacentHTML('afterbegin',`<div class="rt-placa">${o.placa}</div>`);
    document.body.insertAdjacentHTML('beforeend',`<footer class="rt-painel">
      <div class="rt-faixa"><div class="rt-capa" id="rtCapa"></div><div class="rt-etq" id="rtEtq"><small id="rtLado">LADO A · FAIXA 01</small><b id="rtNome"></b><span id="rtArt"></span></div></div>
      <div class="rt-ctl"><div class="rt-teclas"><button id="rtPrev" title="Anterior">${IC.prev}</button><button id="rtPlay" class="p" title="Tocar/Pausar">${IC.pause}</button><button id="rtNext" title="Próxima">${IC.next}</button></div>
        <div class="rt-vfd"><span id="rtT">0:00</span><div class="rt-bar" id="rtBar"><i id="rtProg"></i></div><span id="rtD">0:00</span></div></div>
      <div class="rt-lado"><span class="rt-led">PLAY</span><div class="rt-vus"><div class="rt-vu"><i id="rtL"></i><span>L</span></div><div class="rt-vu"><i id="rtR"></i><span>R</span></div></div></div>
    </footer>`);
    rtPrev.onclick=()=>this.troca(-1);rtNext.onclick=()=>this.troca(1);rtPlay.onclick=()=>this.alterna();
    rtBar.onclick=e=>{if(this.atual.uri)return;const r=rtBar.getBoundingClientRect();this.t=Math.floor((e.clientX-r.left)/r.width*this.atual.dur);this.atualiza()};
    this.aplicar();restaurar();
    setInterval(()=>{salvar();if(!this.tocando||this.busy)return;this.t++;if(this.t>=this.atual.dur){this.troca(1)}else this.atualiza()},1000);
    let l=0,r=0;setInterval(()=>{if(this.tocando&&!this.busy){l=l*.55+(.35+Math.random()*.6)*.45;r=r*.55+(.35+Math.random()*.6)*.45}else{l*=.6;r*=.6}
      rtL.style.setProperty('--a',(-45+l*95)+'deg');rtR.style.setProperty('--a',(-45+r*95)+'deg')},110);
  },
  aplicar(){const s=this.atual,root=document.documentElement.style;
    root.setProperty('--c1',s.c[0]);root.setProperty('--c2',s.c[1]);root.setProperty('--c3',s.c[2]);
    rtNome.textContent=s.nome;rtArt.textContent=s.art;rtLado.textContent=`LADO ${this.i%2?'B':'A'} · FAIXA ${String(this.i+1).padStart(2,'0')}`;
    rtD.textContent=mmss(s.dur);rtCapa.style.background=s.img?`center/cover url('${s.img}')`:'';this.t=0;this.atualiza()},
  atualiza(){const p=this.t/this.atual.dur;rtProg.style.width=(p*100)+'%';rtT.textContent=mmss(this.t);
    document.documentElement.style.setProperty('--p',p);if(this.o.tick)this.o.tick(p)},
  async troca(n){if(this.busy)return;this.busy=true;this.i=(this.i+n+MUSICAS.length)%MUSICAS.length;if(this.atual.uri){inv('spotify_tocar',{uri:this.atual.uri});if(!this.tocando){this.tocando=true;rtPlay.innerHTML=IC.pause;document.body.classList.remove('pz')}}
    rtEtq.classList.add('rt-fade');let feito=false;const ap=()=>{if(feito)return;feito=true;this.aplicar();rtEtq.classList.remove('rt-fade')};
    try{await this.o.anim(this.atual,n,ap)}catch(e){console.error(e)}ap();this.busy=false},
  alterna(){this.tocando=!this.tocando;rtPlay.innerHTML=this.tocando?IC.pause:IC.play;document.body.classList.toggle('pz',!this.tocando);if(this.atual.uri)inv(this.tocando?'spotify_continuar':'spotify_pausar');salvar();if(this.o.pausa)this.o.pausa(this.tocando)}
};
function inv(c,a){try{return window.__TAURI__.core.invoke(c,a).catch(console.error)}catch(e){console.error(e)}}
function dec(s){const d=document.createElement('textarea');d.innerHTML=s||'';return d.value}
const PAL=[['#ff5f6d','#ffc371','#6a5af9'],['#00c6ff','#7b2ff7','#3a1c71'],['#f7971e','#e44d26','#c0392b'],['#3be09a','#1c8f6a','#0f3d4a'],['#e0b23b','#b5651d','#4a2a14'],['#ff4fa3','#8b3be0','#22104a']];
let EST=null;try{EST=JSON.parse(sessionStorage.getItem('retroEstado')||'null')}catch(e){}
if(EST&&EST.fila&&EST.fila.length){MUSICAS.length=0;EST.fila.forEach((m,k)=>MUSICAS.push({nome:dec(m.nome),art:dec(m.art),img:m.img||'',dur:m.dur||1,uri:m.uri,c:PAL[k%PAL.length]}));Retro.i=Math.max(0,Math.min(EST.pos|0,MUSICAS.length-1))}else EST=null;
function restaurar(){if(!EST)return;const R=Retro;R.tocando=!!EST.toc;const dt=R.tocando?Math.floor((Date.now()-(EST.ts||Date.now()))/1000):0;R.t=Math.max(0,Math.min(R.atual.dur-1,(EST.t|0)+dt));rtPlay.innerHTML=R.tocando?IC.pause:IC.play;document.body.classList.toggle('pz',!R.tocando);R.atualiza()}
function salvar(){if(!EST)return;try{sessionStorage.setItem('retroEstado',JSON.stringify({fila:EST.fila,pos:Retro.i,t:Retro.t,toc:Retro.tocando,ts:Date.now()}))}catch(e){}}
addEventListener('pagehide',salvar);
window.Retro=Retro;
})();
