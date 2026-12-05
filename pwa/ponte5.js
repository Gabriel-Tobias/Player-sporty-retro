// ===== ponte5: tela expandida estilo Spotify + vinis e CDs na tela inicial =====
(function(){
const s=document.createElement('style');s.textContent=`
#tc:not(.full){inset:auto;border-radius:10px;z-index:50;gap:18px;box-shadow:0 0 0 1px #ffffff10}
#tc:not(.full) .info b{font-size:20px}
#tc:not(.full)>div:nth-of-type(2){transform:scale(var(--esc,1));transform-origin:center}@media (max-width:820px){#tc:not(.full){gap:10px!important;justify-content:center}#tc:not(.full)>div:nth-of-type(2){transform:none!important;zoom:var(--esc,1)}#tc:not(.full) .ctl{margin-top:4px}#tc:not(.full) .info b{font-size:20px}#tc .seta{display:none}}
#tc:not(.full) .ctl{display:none}
#tc .fs5{position:absolute;top:20px;right:66px;font-size:20px;cursor:pointer;opacity:.6;background:none;border:0;color:inherit}#tc .fs5:hover{opacity:1}
.c4{isolation:isolate}.c4 .im{overflow:visible;z-index:auto}
.c4 .im:not(.r)::before{content:"";position:absolute;z-index:-1;top:5px;left:28px;width:136px;height:136px;border-radius:50%;
 background:radial-gradient(circle,#d8c08a 0 13%,#111 14% 15%,#1a1a1a 16%,#0b0b0b 40%,#222 41%,#0b0b0b 43%,#1c1c1c 70%,#0a0a0a 71%,#161616 98%);
 box-shadow:0 4px 12px #000a;transition:transform .45s cubic-bezier(.2,.8,.2,1);transform:translateX(18px)}
.c4 .im:not(.r){width:132px;border-radius:2px}
.c4:hover .im:not(.r)::before{transform:translateX(42px) rotate(140deg)}
.c4 .im.r{border-radius:3px!important;border:1px solid #ffffff40;box-shadow:inset 10px 0 0 #00000066,inset 11px 0 0 #ffffff30,inset 0 0 0 4px #ffffff14,0 8px 20px #0008}
.c4 .im.r::after{content:"";position:absolute;inset:0;border-radius:3px;pointer-events:none;background:linear-gradient(125deg,#ffffff55 0,#ffffff10 30%,transparent 45%,transparent 70%,#ffffff18 100%)}
`;document.head.appendChild(s);
const tc=()=>document.getElementById('tc');
function TCExp(){const t=tc();if(!t||!t.classList.contains('on'))return;
 if(!t.querySelector('.fs5')){const b=document.createElement('button');b.className='fs5';b.title='Tela cheia de verdade';b.textContent='\u26F6';
  b.onclick=()=>{if(t.classList.contains('full')){t.classList.remove('full');document.fullscreenElement&&document.exitFullscreen().catch(()=>{});}
   else{t.classList.add('full');document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});}TCExp();};t.appendChild(b);}
 if(t.classList.contains('full')){t.style.cssText='';return;}
 const c=document.getElementById('centro').getBoundingClientRect(),d=document.getElementById('deck').getBoundingClientRect();
 let w=d.right-c.left,h=c.height;if(d.width<1||w<200){t.style.left='0px';t.style.top='0px';t.style.width=innerWidth+'px';t.style.height=innerHeight+'px';t.style.borderRadius='0';t.style.zIndex='9999';t.style.setProperty('--esc',Math.max(.3,Math.min(1,(innerHeight-300)/440,(innerWidth-30)/640)).toFixed(2));return;}t.style.borderRadius='';t.style.zIndex='';
 t.style.left=c.left+'px';t.style.top=c.top+'px';t.style.width=w+'px';t.style.height=h+'px';
 t.style.setProperty('--esc',Math.min(1,(h-190)/430,(w-120)/620).toFixed(2));}
window.TCExp=TCExp;addEventListener('resize',TCExp);
new MutationObserver(()=>{const t=tc();if(t&&t.classList.contains('on')&&!t.querySelector('.fs5'))TCExp();}).observe(document.body,{childList:true,subtree:true});
})();

