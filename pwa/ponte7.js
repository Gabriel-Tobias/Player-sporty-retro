// ===== ponte7: vitrola em 3D de verdade (Three.js) na tela cheia =====
import * as THREE from 'three';
import {OrbitControls} from './lib/three/addons/OrbitControls.js';
import {RoomEnvironment} from './lib/three/addons/RoomEnvironment.js';
const tc=document.getElementById('tc');
const css=document.createElement('style');css.textContent=`
#v3d{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0;cursor:grab}#v3d:active{cursor:grabbing}
#tc.v3 .tv2{visibility:hidden;height:min(440px,52vh)}#tc.v3 .info,#tc.v3 .x,#tc.v3 .seta,#tc.v3 .nome{position:relative;z-index:2}
#tc.v3 .x,#tc.v3 .seta,#tc.v3 .nome{position:absolute}#tc.v3 .bg{opacity:.18}
#v3dica{position:absolute;left:50%;top:26px;transform:translateX(-50%);z-index:2;font-size:11px;letter-spacing:.2em;opacity:.55;pointer-events:none;transition:opacity 1s}`;
document.head.appendChild(css);
const cv=document.createElement('canvas');cv.id='v3d';
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.outputColorSpace=THREE.SRGBColorSpace;
const cena=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);cena.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
const cam=new THREE.PerspectiveCamera(30,1,.1,100);cam.position.set(0,7.4,9.6);
const ctl=new OrbitControls(cam,cv);ctl.target.set(0,-1.1,.4);ctl.enableDamping=true;ctl.enablePan=false;ctl.minDistance=4;ctl.maxDistance=14;ctl.maxPolarAngle=1.38;
cena.add(new THREE.HemisphereLight(0xffe2c0,0x201008,.6));
const sol=new THREE.DirectionalLight(0xffd9a8,2.4);sol.position.set(-4,8,4);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);
Object.assign(sol.shadow.camera,{left:-5,right:5,top:5,bottom:-5});sol.shadow.bias=-.0004;cena.add(sol);
const spot=new THREE.SpotLight(0xffb347,30,20,.5,.6);spot.position.set(3,6,-2);cena.add(spot);
const tx=(W,H,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;f(c.getContext('2d'),W,H);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const M=o=>new THREE.MeshStandardMaterial(o);
const mesh=(g,m,p,pai)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;if(p)x.position.set(...p);(pai||cena).add(x);return x};
const madeira=tx(1024,256,(g,W,H)=>{g.fillStyle='#3a2111';g.fillRect(0,0,W,H);for(let i=0;i<260;i++){g.strokeStyle=`rgba(${Math.random()<.5?'20,8,2':'110,62,30'},${Math.random()*.35})`;g.lineWidth=Math.random()*3;g.beginPath();const y=Math.random()*H;g.moveTo(0,y);for(let x=0;x<=W;x+=32)g.lineTo(x,y+Math.sin(x/90+i)*4);g.stroke()}});
const metal=M({color:0xb8b4ab,metalness:1,roughness:.28}),escuro=M({color:0x1c1a18,metalness:.6,roughness:.45});
mesh(new THREE.BoxGeometry(5.6,.55,3.94),M({map:madeira,roughness:.5}),[0,-.275,0]);
mesh(new THREE.BoxGeometry(5.3,.02,3.64),escuro,[0,.01,0]);
for(const [x,z] of [[-2.5,-1.7],[2.5,-1.7],[-2.5,1.7],[2.5,1.7]])mesh(new THREE.CylinderGeometry(.2,.24,.15,24),escuro,[x,-.62,z]);
const chao=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.45}));chao.rotation.x=-Math.PI/2;chao.position.y=-.7;chao.receiveShadow=true;cena.add(chao);
const C=new THREE.Vector3(-1,0,0);
const prato=new THREE.Group();prato.position.copy(C);cena.add(prato);
const strobe=tx(512,32,(g,W)=>{g.fillStyle='#8a877f';g.fillRect(0,0,W,32);g.fillStyle='#2a2826';for(let x=0;x<W;x+=8)g.fillRect(x,6,4,9)});strobe.wrapS=THREE.RepeatWrapping;strobe.repeat.x=6;
mesh(new THREE.CylinderGeometry(1.65,1.65,.14,96),[M({map:strobe,metalness:1,roughness:.3}),metal,metal],[0,.09,0],prato);
mesh(new THREE.CylinderGeometry(1.55,1.55,.01,96),M({color:0x111111,roughness:.9}),[0,.165,0],prato);
const disco=new THREE.Group();disco.position.copy(C);cena.add(disco);
const vinil=new THREE.Group();vinil.position.y=.18;disco.add(vinil);
const sulcos=tx(1024,1024,(g,W)=>{g.fillStyle='#0a0a0a';g.fillRect(0,0,W,W);for(let r=W*.17;r<W*.5;r+=1.5){const v=12+Math.random()*14|0;g.strokeStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(W/2,W/2,r,0,7);g.stroke()}
  g.lineWidth=5;g.strokeStyle='#040404';for(const r of [.255,.33,.41]){g.beginPath();g.arc(W/2,W/2,W*r,0,7);g.stroke()}});
const topo=new THREE.MeshPhysicalMaterial({map:sulcos,roughness:.32,metalness:.15,clearcoat:1,clearcoatRoughness:.2});
mesh(new THREE.CylinderGeometry(1.5,1.5,.025,128),[M({color:0x080808,roughness:.4}),topo,topo],[0,0,0],vinil);
const rc=document.createElement('canvas');rc.width=rc.height=512;const rotTex=new THREE.CanvasTexture(rc);rotTex.colorSpace=THREE.SRGBColorSpace;
mesh(new THREE.CylinderGeometry(.52,.52,.03,64),[M({color:0x222222}),M({map:rotTex,roughness:.6}),M({color:0x222222})],[0,.002,0],vinil);
mesh(new THREE.CylinderGeometry(.03,.03,.16,16),metal,[0,.06,0],vinil);
function rotulo(img,nome,art){const g=rc.getContext('2d');
  const fim=()=>{g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,340,512,80);g.fillStyle='#fff';g.textAlign='center';g.font='bold 30px sans-serif';g.fillText((nome||'').slice(0,26),256,376);g.font='22px sans-serif';g.fillText((art||'').slice(0,30),256,406);
    g.fillStyle='#111';g.beginPath();g.arc(256,256,14,0,7);g.fill();rotTex.needsUpdate=true};
  const gr=g.createLinearGradient(0,0,512,512);gr.addColorStop(0,'#e0b23b');gr.addColorStop(1,'#4a2a14');g.fillStyle=gr;g.fillRect(0,0,512,512);fim();
  if(img){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{g.drawImage(im,0,0,512,512);fim()};im.src=img}}
const P0=new THREE.Vector3(1.75,0,-1.15),L=2.6;
mesh(new THREE.CylinderGeometry(.34,.38,.12,48),metal,[P0.x,.08,P0.z]);
mesh(new THREE.CylinderGeometry(.14,.14,.3,32),escuro,[P0.x,.25,P0.z]);
mesh(new THREE.CylinderGeometry(.05,.07,.28,16),escuro,[P0.x+.05,.14,P0.z+L]);
const braco=new THREE.Group();braco.position.set(P0.x,.36,P0.z);cena.add(braco);
const lift=new THREE.Group();braco.add(lift);
mesh(new THREE.CylinderGeometry(.035,.035,L,24),metal,[0,0,L/2-.1],lift).rotation.x=Math.PI/2;
mesh(new THREE.BoxGeometry(.2,.04,.34),escuro,[0,-.02,L],lift);
mesh(new THREE.BoxGeometry(.12,.08,.16),M({color:0x9a3d06,roughness:.5}),[0,-.08,L+.02],lift);
mesh(new THREE.BoxGeometry(.03,.02,.12),metal,[.13,0,L+.05],lift);
mesh(new THREE.CylinderGeometry(.16,.16,.3,32),metal,[0,0,-.4],lift).rotation.x=Math.PI/2;
[0,1,2].forEach(k=>mesh(new THREE.BoxGeometry(.26,.08,.16),M({color:k?0xd8d4ca:0xffa040,roughness:.4}),[1.1+k*.36,.05,1.55]));
const led=mesh(new THREE.SphereGeometry(.05,16,16),M({color:0x3a0000,emissive:0xff2a1a,emissiveIntensity:0}),[2.35,.05,1.55]);
function ang(r){let a=-1.4,b=0;for(let i=0;i<30;i++){const m=(a+b)/2;(Math.hypot(P0.x+Math.sin(m)*L-C.x,P0.z+Math.cos(m)*L-C.z)>r)?b=m:a=m}return(a+b)/2}
const tw=(o,k,a,b,ms)=>new Promise(r=>{const t0=performance.now();const f=()=>{let q=Math.min(1,(performance.now()-t0)/ms);q=q<.5?2*q*q:1-(-2*q+2)**2/2;o[k]=a+(b-a)*q;q<1?requestAnimationFrame(f):r()};f()});
const w=ms=>new Promise(r=>setTimeout(r,ms));
let up=false,vAng=0,faixa=null,ocupado=false;
async function trocaDisco(img,nome,art){if(ocupado){rotulo(img,nome,art);return}ocupado=true;up=true;await w(900);
  await tw(disco.position,'x',C.x,C.x-7,600);rotulo(img,nome,art);disco.position.x=C.x;disco.position.y=3;await tw(disco.position,'y',3,0,700);await w(200);up=false;ocupado=false}
function info(){try{if(!st)return null;const t=st.track_window.current_track;return{id:t.id||t.uri,img:t.album.images[0]?.url||'',nome:t.name,art:t.artists.map(a=>a.name).join(', ')}}catch(e){return null}}
function prog(){try{if(!st||!st.duration)return 0;const ms=st.paused?st.position:Math.min(st.position+(Date.now()-marca),st.duration);return ms/st.duration}catch(e){return 0}}
function tocando(){try{return !!st&&!st.paused}catch(e){return false}}
const dica=document.createElement('div');dica.id='v3dica';dica.textContent='ARRASTE PARA GIRAR \u00B7 RODA PARA APROXIMAR';ctl.addEventListener('start',()=>dica.style.opacity=0);
function rs(){const W=tc.clientWidth,H=tc.clientHeight;if(!W)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',rs);
function confere(){const ativo=tc.classList.contains('on')&&tc.querySelector('.tv2');tc.classList.toggle('v3',!!ativo);
  if(ativo&&!cv.isConnected){tc.prepend(cv);tc.appendChild(dica);rs();const i=info();faixa=i&&i.id;rotulo(i&&i.img,i&&i.nome,i&&i.art)}}
new MutationObserver(confere).observe(tc,{childList:true,attributes:true,attributeFilter:['class']});confere();
const rel=new THREE.Clock();
R.setAnimationLoop(()=>{const dt=Math.min(rel.getDelta(),.05);if(!cv.isConnected)return;
  const i=info();if(i&&i.id!==faixa){const prim=faixa==null;faixa=i.id;prim?rotulo(i.img,i.nome,i.art):trocaDisco(i.img,i.nome,i.art)}
  const toca=tocando(),toc=toca&&!up;
  const alvo=up||!i?0:ang(1.42-.86*prog());braco.rotation.y+=(alvo-braco.rotation.y)*Math.min(1,dt*2.2);
  const lv=(up||!toca)?-.09:0;lift.rotation.x+=(lv-lift.rotation.x)*Math.min(1,dt*4);
  vAng+=((toc?3.46:0)-vAng)*Math.min(1,dt*(toc?1.5:.8));vinil.rotation.y-=vAng*dt;prato.rotation.y-=vAng*dt;
  led.material.emissiveIntensity=toca?2.5:0;ctl.update();R.render(cena,cam)});