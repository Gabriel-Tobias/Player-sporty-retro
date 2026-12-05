// ===== ponte8: fita, VHS, gramofone e iPod em 3D (Three.js) =====
import * as THREE from 'three';
import {OrbitControls} from './lib/three/addons/OrbitControls.js';
import {RoomEnvironment} from './lib/three/addons/RoomEnvironment.js';
import {RoundedBoxGeometry} from './lib/three/addons/RoundedBoxGeometry.js';
const tc=document.getElementById('tc');
const css=document.createElement('style');css.textContent=`
#d3d{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0;cursor:grab}#d3d:active{cursor:grabbing}
#tc.v8 .tk,#tc.v8 .vh,#tc.v8 .gr,#tc.v8 .gr2,#tc.v8 .ip,#tc.v8 .ip2{visibility:hidden;max-height:52vh}
#tc.v8 .info{position:relative;z-index:2}#tc.v8 .x,#tc.v8 .seta,#tc.v8 .nome,#tc.v8 .fs5{z-index:2}#tc.v8 .bg{opacity:.18}
#d3dica{position:absolute;left:50%;top:26px;transform:translateX(-50%);z-index:2;font-size:11px;letter-spacing:.2em;opacity:.55;pointer-events:none;transition:opacity 1s}`;
document.head.appendChild(css);
const cv=document.createElement('canvas');cv.id='d3d';
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.outputColorSpace=THREE.SRGBColorSpace;
const cena=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);cena.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
const cam=new THREE.PerspectiveCamera(30,1,.1,100);
const ctl=new OrbitControls(cam,cv);ctl.enableDamping=true;ctl.enablePan=false;ctl.minDistance=3;ctl.maxDistance=22;ctl.maxPolarAngle=1.5;
cena.add(new THREE.HemisphereLight(0xffe2c0,0x201008,.6));
const sol=new THREE.DirectionalLight(0xffd9a8,2.4);sol.position.set(-4,8,5);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);
Object.assign(sol.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sol.shadow.bias=-.0004;cena.add(sol);
const spot=new THREE.SpotLight(0xffb347,25,20,.6,.6);spot.position.set(4,5,-3);cena.add(spot);
const chao=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.45}));chao.rotation.x=-Math.PI/2;chao.receiveShadow=true;cena.add(chao);
const M=o=>new THREE.MeshStandardMaterial(o);
const mesh=(g,m,p,pai,r)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;if(p)x.position.set(...p);if(r)x.rotation.set(...r);pai.add(x);return x};
const ctex=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return {c,g:c.getContext('2d'),t}};
const madeiraT=(()=>{const k=ctex(1024,256),g=k.g;g.fillStyle='#3a2111';g.fillRect(0,0,1024,256);for(let i=0;i<260;i++){g.strokeStyle=`rgba(${Math.random()<.5?'20,8,2':'110,62,30'},${Math.random()*.35})`;g.lineWidth=Math.random()*3;g.beginPath();const y=Math.random()*256;g.moveTo(0,y);for(let x=0;x<=1024;x+=32)g.lineTo(x,y+Math.sin(x/90+i)*4);g.stroke()}return k.t})();
const metal=M({color:0xb8b4ab,metalness:1,roughness:.28}),escuro=M({color:0x1c1a18,metalness:.5,roughness:.5}),latao=M({color:0xd9a441,metalness:1,roughness:.3}),madeira=M({map:madeiraT,roughness:.5});
let capa=null,capaUrl='',sujo=true;function pegaCapa(u){if(u===capaUrl)return;capaUrl=u;capa=null;sujo=true;if(!u)return;const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{if(capaUrl===u){capa=im;sujo=true}};im.src=u}
function info(){try{if(!st)return null;const t=st.track_window.current_track;return{id:t.id||t.uri,img:t.album.images[0]?.url||'',nome:t.name,art:t.artists.map(a=>a.name).join(', '),dur:st.duration}}catch(e){return null}}
function posMs(){try{if(!st||!st.duration)return 0;return st.paused?st.position:Math.min(st.position+(Date.now()-marca),st.duration)}catch(e){return 0}}
const prog=()=>{try{return st&&st.duration?posMs()/st.duration:0}catch(e){return 0}};
function tocando(){try{return !!st&&!st.paused}catch(e){return false}}
const mm=ms=>{ms=Math.max(0,ms||0)/1000;return Math.floor(ms/60)+':'+String(Math.floor(ms%60)).padStart(2,'0')};
const corta=(s,n)=>(s||'').length>n?(s||'').slice(0,n-1)+'\u2026':(s||'');
// ---------- FITA CASSETE ----------
function fazFita(){const G=new THREE.Group();const plast=M({color:0x2a2a30,roughness:.35,metalness:.1});
 mesh(new RoundedBoxGeometry(5.2,3.3,.55,4,.12),plast,[0,1.65,0],G);
 const et=ctex(1024,512);mesh(new THREE.PlaneGeometry(4.7,2.3),M({map:et.t,roughness:.8}),[0,1.95,.281],G);
 mesh(new RoundedBoxGeometry(2.9,.85,.05,3,.2),new THREE.MeshPhysicalMaterial({color:0x0c0908,transparent:true,opacity:.35,roughness:.1}),[0,1.95,.29],G);
 const vid=new THREE.Mesh(new THREE.PlaneGeometry(2.8,.78),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.12,roughness:.05,clearcoat:1}));vid.position.set(0,1.95,.36);G.add(vid);
 mesh(new THREE.BoxGeometry(3.4,.7,.6),M({color:0x1f1f24,roughness:.5}),[0,.35,.02],G);
 for(const x of [-1.2,-.4,.4,1.2])mesh(new THREE.CylinderGeometry(.09,.09,.62,16),M({color:0x050505}),[x,.25,0],G,[Math.PI/2,0,0]);
 for(const [x,y] of [[-2.35,3.05],[2.35,3.05],[-2.35,.25],[2.35,.25],[0,3.05]])mesh(new THREE.CylinderGeometry(.07,.07,.58,12),metal,[x,y,0],G,[Math.PI/2,0,0]);
 const fitaM=M({color:0x4a2a14,roughness:.6});const rolos=[],hubs=[];
 for(const x of [-.82,.82]){rolos.push(mesh(new THREE.CylinderGeometry(.5,.5,.3,48),fitaM,[x,1.95,.1],G,[Math.PI/2,0,0]));
  const h=new THREE.Group();h.position.set(x,1.95,.33);G.add(h);mesh(new THREE.CylinderGeometry(.22,.22,.05,24),M({color:0xf3f0e8,roughness:.4}),[0,0,0],h,[Math.PI/2,0,0]);
  for(let k=0;k<6;k++){const d=mesh(new THREE.BoxGeometry(.05,.09,.06),M({color:0xf3f0e8}),[Math.cos(k*Math.PI/3)*.25,Math.sin(k*Math.PI/3)*.25,0],h);d.rotation.z=k*Math.PI/3}hubs.push(h)}
 function desenha(i){const g=et.g,W=1024,H=512;g.fillStyle='#efe6d0';g.fillRect(0,0,W,H);if(capa){g.globalAlpha=.45;g.filter='sepia(.45)';g.drawImage(capa,0,(H-W)/2,W,W);g.filter='none';g.globalAlpha=1}
  g.fillStyle='#e8501f';g.fillRect(0,0,W,22);g.fillStyle='#f2a33a';g.fillRect(0,22,W,14);g.fillStyle='#1d2a6b';g.font="italic 54px 'Segoe Print',cursive";g.fillText(corta(i&&i.nome,26)||'Nada tocando',40,100);
  g.font="italic 38px 'Segoe Print',cursive";g.fillText(corta(i&&i.art,36),40,150);g.font='bold 60px sans-serif';g.fillText('A',W-90,100);g.fillStyle='#f3ead9';g.fillRect(0,440,W,72);g.fillStyle='#333';g.font='bold 30px sans-serif';g.fillText('C-90  \u00B7  TYPE I NORMAL',40,488);et.t.needsUpdate=true}
 return {G,alvo:[0,.9,0],cam:[0,3,13],desenha,anima(dt,v,p){const ra=.32+.38*(1-p),rb=.32+.38*p;rolos[0].scale.set(ra/.5,1,ra/.5);rolos[1].scale.set(rb/.5,1,rb/.5);hubs.forEach(h=>h.rotation.z-=v*dt*2.2)}}}

// ---------- VHS ----------
function fazVHS(){const G=new THREE.Group();
 mesh(new RoundedBoxGeometry(5,3.6,3,5,.35),M({color:0x2e2a26,roughness:.55}),[0,2.75,-.6],G);
 const tela=ctex(640,480);const telaM=new THREE.MeshPhysicalMaterial({map:tela.t,emissive:0xffffff,emissiveMap:tela.t,emissiveIntensity:.9,roughness:.15,clearcoat:1});
 mesh(new THREE.BoxGeometry(4.2,3,.05),M({color:0x111111,roughness:.9}),[0,2.85,.88],G);
 mesh(new THREE.PlaneGeometry(4.05,2.85),telaM,[0,2.85,.92],G);
 for(const x of [-1.6,-1.2])mesh(new THREE.CylinderGeometry(.11,.11,.1,24),escuro,[x,1.15,.92],G,[Math.PI/2,0,0]);
 mesh(new RoundedBoxGeometry(4.6,.7,2.6,3,.08),M({color:0x1b1b1f,roughness:.4,metalness:.3}),[0,.35,.2],G);
 mesh(new THREE.BoxGeometry(2,.18,.04),M({color:0x000000}),[-.7,.42,1.51],G);
 const vfd=ctex(256,64);mesh(new THREE.PlaneGeometry(1,.25),M({map:vfd.t,emissive:0xffffff,emissiveMap:vfd.t,emissiveIntensity:1.2}),[1.45,.38,1.51],G);
 const k7=mesh(new THREE.BoxGeometry(1.9,.14,1.1),M({color:0x111111,roughness:.3}),[-.7,.42,1.9],G);let ruido=0;
 function desenha(i,ms){const g=tela.g,W=640,H=480;g.fillStyle='#000';g.fillRect(0,0,W,H);if(capa)g.drawImage(capa,(W-H)/2,0,H,H);else{g.fillStyle='#1530a0';g.fillRect(0,0,W,H)}
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,2);g.fillStyle='#fff';g.font='bold 34px monospace';g.shadowColor='#000';g.shadowOffsetX=g.shadowOffsetY=3;g.fillText(tocando()?'PLAY \u25B6':'PAUSE \u2759\u2759',30,52);g.fillText(mm(ms),W-150,52);g.font='bold 26px monospace';g.fillText(corta(i&&i.nome,30).toUpperCase(),30,H-40);g.shadowOffsetX=g.shadowOffsetY=0;
  g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,(ruido*97)%H,W,14);tela.t.needsUpdate=true;
  const v=vfd.g;v.fillStyle='#050a07';v.fillRect(0,0,256,64);v.fillStyle='#3bff8a';v.shadowColor='#3bff8a';v.shadowBlur=10;v.font='bold 40px monospace';v.fillText(mm(ms).padStart(5,' '),40,46);v.shadowBlur=0;vfd.t.needsUpdate=true}
 return {G,alvo:[0,1.2,0],cam:[2,3.6,14],desenha,vivo:true,anima(dt,v){ruido+=dt*7;k7.position.z=1.9-Math.min(1,v)*.5}}}
// ---------- GRAMOFONE ----------
function fazGramofone(){const G=new THREE.Group();
 mesh(new THREE.BoxGeometry(3.6,1.4,3.6),madeira,[0,.8,0],G);mesh(new THREE.BoxGeometry(3.8,.12,3.8),madeira,[0,1.56,0],G);mesh(new THREE.BoxGeometry(3.8,.12,3.8),madeira,[0,.06,0],G);
 mesh(new THREE.CylinderGeometry(.06,.06,.6,12),latao,[2.1,.9,1],G,[0,0,Math.PI/2]);mesh(new THREE.SphereGeometry(.12,16,16),escuro,[2.4,.9,1],G);
 const disco=new THREE.Group();disco.position.set(-.2,1.66,0);G.add(disco);
 const su=ctex(512,512);{const g=su.g;g.fillStyle='#0a0a0a';g.fillRect(0,0,512,512);for(let r=90;r<256;r+=1.4){const v=12+Math.random()*14|0;g.strokeStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(256,256,r,0,7);g.stroke()}}
 const topo=new THREE.MeshPhysicalMaterial({map:su.t,roughness:.3,clearcoat:1});mesh(new THREE.CylinderGeometry(1.5,1.5,.04,96),[M({color:0x080808}),topo,topo],[0,0,0],disco);
 const rot=ctex(512,512);mesh(new THREE.CylinderGeometry(.52,.52,.05,64),[M({color:0x222222}),M({map:rot.t}),M({color:0x222222})],[0,.002,0],disco);
 const B=new THREE.Vector3(1.3,1.62,-1.3);mesh(new THREE.CylinderGeometry(.2,.25,.2,32),latao,[B.x,B.y+.1,B.z],G);
 const braco=new THREE.Group();braco.position.set(B.x,B.y+.32,B.z);G.add(braco);
 mesh(new THREE.CylinderGeometry(.07,.1,1.6,24),latao,[.8,0,0],braco,[0,0,Math.PI/2]);
 mesh(new THREE.CylinderGeometry(.22,.22,.12,32),metal,[1.6,-.1,0],braco);
 const tubo=new THREE.CatmullRomCurve3([new THREE.Vector3(B.x,B.y+.32,B.z),new THREE.Vector3(B.x+.1,B.y+1.3,B.z-.2),new THREE.Vector3(B.x,B.y+2.3,B.z-.6),new THREE.Vector3(B.x-.4,B.y+3,B.z-.9)]);
 mesh(new THREE.TubeGeometry(tubo,40,.12,16),latao,null,G);
 const pts=[];for(let k=0;k<=30;k++){const t=k/30;pts.push(new THREE.Vector2(.12+Math.pow(t,3.2)*1.25,t*2.1))}
 const corneta=new THREE.Mesh(new THREE.LatheGeometry(pts,64),new THREE.MeshStandardMaterial({color:0xd9a441,metalness:1,roughness:.28,side:THREE.DoubleSide}));corneta.castShadow=true;
 corneta.position.set(B.x-.4,B.y+3,B.z-.9);corneta.rotation.set(.45,0,.55);G.add(corneta);G.scale.setScalar(.8);
 function desenha(i){const g=rot.g;const gr=g.createLinearGradient(0,0,512,512);gr.addColorStop(0,'#8b1d1d');gr.addColorStop(1,'#3a0b0b');g.fillStyle=gr;g.fillRect(0,0,512,512);if(capa)g.drawImage(capa,106,106,300,300);
  g.fillStyle='#e8c66a';g.textAlign='center';g.font='bold 28px serif';g.fillText(corta(i&&i.nome,24),256,70);g.font='22px serif';g.fillText(corta(i&&i.art,28),256,460);g.fillStyle='#111';g.beginPath();g.arc(256,256,12,0,7);g.fill();g.textAlign='left';rot.t.needsUpdate=true}
 return {G,alvo:[0,1.5,0],cam:[8,5.5,16],desenha,anima(dt,v,p){disco.rotation.y-=v*dt*2.2;const a=-2.13-p*.45-(v<.2?-.35:0);braco.rotation.y+=(a-braco.rotation.y)*Math.min(1,dt*3)}}}

// ---------- iPOD ----------
function fazIpod(){const G=new THREE.Group();
 mesh(new RoundedBoxGeometry(2.4,4,.42,6,.28),M({color:0xf2f2f2,roughness:.25,metalness:.05}),[0,2,0],G);
 mesh(new RoundedBoxGeometry(2.36,3.96,.2,6,.26),M({color:0xc8c8cc,metalness:1,roughness:.2}),[0,2,-.12],G);
 const tela=ctex(512,384);mesh(new THREE.PlaneGeometry(1.95,1.46),M({map:tela.t,emissive:0xffffff,emissiveMap:tela.t,emissiveIntensity:.55,roughness:.2}),[0,2.95,.214],G);
 mesh(new THREE.BoxGeometry(2.05,1.56,.01),M({color:0x333333}),[0,2.95,.208],G);
 const roda=new THREE.Group();roda.position.set(0,1.1,.21);G.add(roda);
 mesh(new THREE.CylinderGeometry(.8,.8,.02,64),M({color:0xfafafa,roughness:.6}),[0,0,0],roda,[Math.PI/2,0,0]);
 mesh(new THREE.CylinderGeometry(.3,.3,.04,48),M({color:0xd8d8d8,roughness:.3,metalness:.3}),[0,0,.01],roda,[Math.PI/2,0,0]);
 const ic=ctex(256,256);{const g=ic.g;g.fillStyle='#9a9a9a';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('MENU',128,40);g.fillText('\u25B6\u2759\u2759',128,236);g.fillText('\u23EE',30,138);g.fillText('\u23ED',226,138);ic.t.needsUpdate=true}
 mesh(new THREE.PlaneGeometry(1.6,1.6),new THREE.MeshBasicMaterial({map:ic.t,transparent:true}),[0,0,.016],roda);
 function desenha(i,ms){const g=tela.g,W=512,H=384;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#f4f8ff');gr.addColorStop(1,'#d9e3f0');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='#c9d6ea';g.fillRect(0,0,W,40);g.fillStyle='#222';g.font='bold 22px sans-serif';g.fillText('Tocando agora',16,28);g.fillText(tocando()?'\u25B6':'\u2759\u2759',W-40,28);
  if(capa)g.drawImage(capa,20,64,200,200);else{g.fillStyle='#bbb';g.fillRect(20,64,200,200)}
  g.fillStyle='#111';g.font='bold 26px sans-serif';g.fillText(corta(i&&i.nome,15),236,110);g.font='22px sans-serif';g.fillStyle='#444';g.fillText(corta(i&&i.art,18),236,145);
  const p=i&&i.dur?ms/i.dur:0;g.fillStyle='#bbb';g.fillRect(20,300,W-40,12);g.fillStyle='#3a7bd5';g.fillRect(20,300,(W-40)*p,12);g.fillStyle='#333';g.font='18px sans-serif';g.fillText(mm(ms),20,340);g.textAlign='right';g.fillText('-'+mm((i&&i.dur||0)-ms),W-20,340);g.textAlign='left';tela.t.needsUpdate=true}
 return {G,alvo:[0,1.5,0],cam:[3,3.2,14],desenha,vivo:true,anima(){}}}
// ---------- controle ----------
const FAB={'.tk':fazFita,'.vh':fazVHS,'.gr':fazGramofone,'.gr2':fazGramofone,'.ip2':fazIpod,'.ip':fazIpod};const feitos={};let atual=null,selAtual='';
const dica=document.createElement('div');dica.id='d3dica';dica.textContent='ARRASTE PARA GIRAR \u00B7 RODA PARA APROXIMAR';ctl.addEventListener('start',()=>dica.style.opacity=0);
function rs(){const W=tc.clientWidth,H=tc.clientHeight;if(!W)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',rs);new ResizeObserver(rs).observe(tc);
function confere(){let sel='';if(tc.classList.contains('on'))for(const s in FAB)if(tc.querySelector(s)){sel=s;break}
 tc.classList.toggle('v8',!!sel);
 if(!sel){if(cv.isConnected){cv.remove();dica.remove()}selAtual='';return}
 if(sel!==selAtual){selAtual=sel;if(atual)cena.remove(atual.G);atual=feitos[sel]||(feitos[sel]=FAB[sel]());cena.add(atual.G);
  cam.position.set(...atual.cam);ctl.target.set(...atual.alvo);ctl.update();sujo=true;dica.style.opacity=.55}
 if(tc.firstChild!==cv){tc.prepend(cv);tc.appendChild(dica);rs()}}
new MutationObserver(confere).observe(tc,{childList:true,attributes:true,attributeFilter:['class']});confere();
const rel=new THREE.Clock();let v=0,faixa=null,ult=0;
R.setAnimationLoop(()=>{const dt=Math.min(rel.getDelta(),.05);if(!cv.isConnected||!atual)return;
 const i=info();if(i&&i.img!==capaUrl)pegaCapa(i.img);if((i&&i.id)!==faixa){faixa=i&&i.id;sujo=true}
 const ms=posMs(),agora=performance.now();if(sujo||(atual.vivo&&agora-ult>250)||agora-ult>1000){atual.desenha(i,ms);ult=agora;sujo=false}
 v+=((tocando()?1:0)-v)*Math.min(1,dt*2);atual.anima(dt,v,prog());ctl.update();R.render(cena,cam)});