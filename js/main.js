(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const smoother=t=>t*t*t*(t*(t*6-15)+10);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch=matchMedia('(pointer:coarse)').matches;
const root=document.documentElement;

/* ---------- render content ---------- */
const marksRows=list=>list.map(x=>`<tr class="sub"><td class="name">${x.name}</td><td class="m">${x.marks||''}</td></tr>`).join('');
$('#acad-info').innerHTML=academics.map(a=>`<article class="card acad-card reveal"><div class="sem-top"><span class="sem-num" aria-hidden="true">01</span><div><div class="micro g">${a.status}</div><h3 class="sem">First Semester</h3></div></div><p class="acad-deg">${a.degree}</p><a class="acad-school" href="${a.url}" target="_blank" rel="noreferrer">${a.school} ↗</a><table class="marks"><caption class="sr-only">Semester 1 subjects and marks</caption><thead><tr><th scope="col">Subject</th><th class="m" scope="col">Marks</th></tr></thead><tbody><tr class="grp"><th colspan="2" scope="colgroup">Theory</th></tr>${marksRows(a.theory)}<tr class="grp"><th colspan="2" scope="colgroup">Laboratory</th></tr>${marksRows(a.labs)}</tbody><tfoot><tr><th scope="row">CGPA</th><td class="m">${a.cgpa||''}</td></tr></tfoot></table></article>`).join('');
$('#cert-grid').innerHTML=certifications.map((c,i)=>`<article class="card cert reveal" style="--d:${i%3}"><button class="cert-art" type="button" aria-label="Open ${c.title}" data-tilt><img src="${c.image}" alt="${c.alt}" loading="lazy"></button><div class="cert-info"><div class="micro">${c.issuer}</div><h3>${c.title}</h3><p>${c.details}</p><button class="btn line sm cert-open" type="button">View certificate <span aria-hidden="true">↗</span></button></div></article>`).join('');
$('#project-list').innerHTML=`<article class="card project reveal"><div class="proj-media"><div class="vid"><video controls playsinline preload="metadata" poster="${project.poster}" aria-label="Demo video of the ${project.title}"><source src="${project.video}" type="video/mp4"></video></div>${project.photos.map(p=>`<figure class="lb-img"><img src="${p.src}" alt="${project.title}: ${p.cap}" loading="lazy"><figcaption>${p.cap}</figcaption></figure>`).join('')}</div><div class="proj-info"><p class="micro g">featured build</p><h3 class="d-lg">${project.title}</h3><div class="tags">${project.tags.map((t,i)=>`<span class="${i<2?'g':''}">${t}</span>`).join('')}</div><p>${project.description}</p><div class="flow">${project.flow.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div></div></article>`;
$('#game-list').innerHTML=games.map((g,i)=>`<article class="card game reveal" style="--d:${i}">${ART[g.art]}<div class="game-info"><div class="top"><h3 class="d-lg">${g.name}</h3><span class="micro g">${g.kind}</span></div><p>${g.about}</p><ul class="chips">${g.feats.map(f=>`<li>${f}</li>`).join('')}</ul><div class="tags">${g.tech.map(t=>`<span>${t}</span>`).join('')}</div><div class="game-foot"><a class="btn" href="${g.live}" target="_blank" rel="noreferrer" data-mag>▶ Play live</a><a class="btn line" href="${g.src}" target="_blank" rel="noreferrer" data-mag>Source ↗</a></div><p class="credit">${g.credit}</p></div></article>`).join('');
$('#social-list').innerHTML=socialLinks.map(s=>`<a href="${s.url}" target="_blank" rel="noreferrer" data-mag><i aria-hidden="true">${s.icon}</i>${s.name}</a>`).join('');
$('#year').textContent=new Date().getFullYear();

/* ---------- lightbox (certificates and project photos) ---------- */
const lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
lb.innerHTML='<img alt=""><div class="lightbox-bar"><a download="image">Download</a><button type="button">Close ×</button></div>';
document.body.appendChild(lb);
const lbImg=$('img',lb),lbDl=$('a',lb);
const closeLb=()=>{lb.classList.remove('open');lbImg.removeAttribute('src');document.body.style.overflow=''};
const openLb=(img,name)=>{lbImg.src=img.src;lbImg.alt=img.alt;lbDl.href=img.src;lbDl.download=name.trim().replace(/\s+/g,'-')+'.jpg';lb.classList.add('open');document.body.style.overflow='hidden'};
$('#cert-grid').addEventListener('click',e=>{const t=e.target.closest('.cert-art,.cert-open');if(!t)return;const card=t.closest('.cert');openLb($('.cert-art img',card),$('h3',card).textContent)});
$('#project-list').addEventListener('click',e=>{const f=e.target.closest('.lb-img');if(f)openLb($('img',f),project.title+'-'+$('figcaption',f).textContent)});
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='BUTTON')closeLb()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeLb()});

/* ---------- mobile menu + hide-on-scroll nav ---------- */
const menu=$('#menu'),links=$('#nav-links');
const setMenu=o=>{links.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close navigation':'Open navigation');menu.textContent=o?'×':'☰'};
menu.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
$$('a',links).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
const topbar=$('.topbar');let lastY=scrollY;
addEventListener('scroll',()=>{const y=scrollY,down=y>lastY;topbar.classList.toggle('hide',down&&y>140&&!links.classList.contains('open'));topbar.classList.toggle('solid',!down&&y>140);lastY=y},{passive:true});

/* ---------- split letters + reveals ---------- */
let charIdx=0;
function split(el){
  charIdx=0;
  const walk=node=>[...node.childNodes].forEach(n=>{
    if(n.nodeType===3){
      const frag=document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(tok=>{
        if(!tok)return;
        if(/^\s+$/.test(tok)){frag.appendChild(document.createTextNode(' '));return}
        const w=document.createElement('span');w.className='w';
        [...tok].forEach(c=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',charIdx++);s.textContent=c;w.appendChild(s)});
        frag.appendChild(w);
      });
      n.replaceWith(frag);
    }else if(n.nodeType===1&&n.tagName!=='BR')walk(n);
  });
  walk(el);
}
$$('[data-split]').forEach(el=>split(el));
if($('#h1')){const parts=$$('#h1 [data-split]');const n=$$('.ch',parts[0]).length;$$('.ch',parts[1]).forEach((c,i)=>c.style.setProperty('--i',n+i))}
const io=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach(el=>io.observe(el));
$$('[data-split]').forEach(el=>{if(!el.closest('#h1'))io.observe(el)});

/* ---------- typing line ---------- */
(function(){
  const el=$('#typed'),phrases=['building with Arduino','making 3D games for the browser','learning something new every day','turning ideas into things'];
  if(reduce){el.textContent=phrases[0];return}
  let pi=0,ci=0,del=false;
  (function step(){
    const s=phrases[pi];el.innerHTML=s.slice(0,ci)+'<span class="caret"></span>';
    if(!del&&ci<s.length){ci++;setTimeout(step,55)}
    else if(!del){del=true;setTimeout(step,1600)}
    else if(ci>0){ci--;setTimeout(step,26)}
    else{del=false;pi=(pi+1)%phrases.length;setTimeout(step,300)}
  })();
})();

/* ---------- tilt + magnetic ---------- */
if(!isTouch&&!reduce){
  $$('[data-tilt]').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg) scale(1.02)`});
    el.addEventListener('pointerleave',()=>{el.style.transform=''});
  });
  $$('[data-mag]').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
    el.addEventListener('pointerleave',()=>{el.style.transform=''});
  });
}

/* ---------- section registry / HUD ---------- */
const scenes=$$('[data-scene]');
const names=scenes.map(s=>s.dataset.name);
$('#dots').innerHTML=scenes.map((s,i)=>`<a href="#${s.id}" data-label="${String(i+1).padStart(2,'0')} ${s.dataset.name}" aria-label="${s.dataset.name}"></a>`).join('');
const dotEls=$$('#dots a'), navEls=$$('.nav-links a');
const hud={sec:$('#hud-sec'),name:$('#hud-name'),fill:$('#hud-fill')};
let maxScroll=1;const F=scenes.map(()=>0);
function measure(){
  maxScroll=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  scenes.forEach((s,i)=>{const r=s.getBoundingClientRect();const c=r.top+scrollY+r.height/2-innerHeight/2;F[i]=clamp(c/maxScroll,0,1)});
  F[0]=0;for(let i=1;i<F.length;i++)F[i]=Math.max(F[i],F[i-1]+0.015);
  const over=F[F.length-1]-1;if(over>0)for(let i=0;i<F.length;i++)F[i]=F[i]/(1+over);
}
let activeIdx=-1;
function setActive(i){
  if(i===activeIdx)return;activeIdx=i;
  dotEls.forEach((d,k)=>d.classList.toggle('on',k===i));
  navEls.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+scenes[i].id));
  hud.sec.textContent=String(i+1).padStart(2,'0')+'/'+String(scenes.length).padStart(2,'0');
  hud.name.textContent=names[i];
}

/* ---------- loader ---------- */
let threeReady=false,loadPct=0;
const pctEl=$('#loadpct'),barEl=$('#loadbar');
function finishLoad(){root.classList.add('ready');$$('#h1 [data-split]').forEach(el=>el.classList.add('in'))}
if(reduce){loadPct=100;pctEl.textContent='100';barEl.style.transform='scaleX(1)'}
const loadT0=performance.now();
(function tick(){
  const el=performance.now()-loadT0;
  const target=Math.min(100,el/1300*100);
  loadPct=Math.max(loadPct,Math.min(target,threeReady?100:92));
  pctEl.textContent=String(Math.floor(loadPct));barEl.style.transform=`scaleX(${loadPct/100})`;
  if(loadPct>=100||el>4500){finishLoad();return}
  requestAnimationFrame(tick);
})();

/* =====================================================================
   3D: a living point-cloud that morphs between shapes as you scroll.
   globe -> cube lattice -> torus -> DNA helix -> terrain wave -> galaxy
   plus orbit rings, floating code tokens and a perspective grid.
   ===================================================================== */
function init3D(){
  if(!window.THREE)throw new Error('three missing');
  const canvas=$('#gl');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:!isTouch,alpha:false,powerPreference:'high-performance'});
  const DPR=Math.min(devicePixelRatio||1,isTouch?1.5:2);
  renderer.setPixelRatio(DPR);renderer.setClearColor(0x07090b,1);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x07090b,10,30);
  const camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.set(0,0,9);
  const N=isTouch||innerWidth<700?4200:10000;
  const R=Math.random;

  /* ---- shapes: each returns a [x,y,z] for point i ---- */
  const side=Math.ceil(Math.sqrt(N));
  const shapes=[
    // 0 globe: fibonacci sphere
    i=>{const k=i+.5,phi=Math.acos(1-2*k/N),th=Math.PI*(1+Math.sqrt(5))*k,r=2.5;return[r*Math.cos(th)*Math.sin(phi),r*Math.cos(phi),r*Math.sin(th)*Math.sin(phi)]},
    // 1 cube lattice (surface, grid-line bias)
    i=>{const f=i%6,u=(R()*2-1)*1.9,s=Math.round(((R()*2-1)*1.9)*3)/3*1,v=R()<.55?Math.round(u*3)/3:u,w=1.9,a=R()<.5?s:(R()*2-1)*1.9;
      const A=v,B=a;switch(f){case 0:return[w,A,B];case 1:return[-w,A,B];case 2:return[A,w,B];case 3:return[A,-w,B];case 4:return[A,B,w];default:return[A,B,-w]}},
    // 2 torus
    i=>{const u=R()*Math.PI*2,v=R()*Math.PI*2,Rr=2.2,r=.85;return[(Rr+r*Math.cos(v))*Math.cos(u),r*Math.sin(v)*1.2,(Rr+r*Math.cos(v))*Math.sin(u)]},
    // 3 double helix + rungs
    i=>{const t=(R()*2-1)*3.2,a=t*2.1;if(R()<.62){const o=R()<.5?0:Math.PI;return[Math.cos(a+o)*1.25,t,Math.sin(a+o)*1.25]}const m=R()*2-1;return[Math.cos(a)*1.25*m,t,Math.sin(a)*1.25*m]},
    // 4 terrain wave
    i=>{const gx=i%side,gz=Math.floor(i/side),x=(gx/side-.5)*7.2,z=(gz/side-.5)*7.2;return[x,Math.sin(x*1.3)*.5+Math.cos(z*1.1+x*.4)*.5-.4,z]},
    // 5 spiral galaxy
    i=>{const arm=i%3,t=Math.pow(R(),.7)*3.1,a=t*1.9+arm*Math.PI*2/3+(R()-.5)*.5;return[Math.cos(a)*t*1.05,(R()-.5)*.35*(1.4-t/3.1),Math.sin(a)*t*1.05]}
  ];
  const NS=shapes.length;
  const geo=new THREE.BufferGeometry();
  const pos=[...Array(NS)].map(()=>new Float32Array(N*3));
  const rnd=new Float32Array(N);
  for(let i=0;i<N;i++){rnd[i]=R();shapes.forEach((fn,s)=>{const p=fn(i);pos[s][i*3]=p[0];pos[s][i*3+1]=p[1];pos[s][i*3+2]=p[2]})}
  pos.forEach((arr,s)=>geo.setAttribute('p'+s,new THREE.BufferAttribute(arr,3)));
  geo.setAttribute('position',new THREE.BufferAttribute(pos[0],3));
  geo.setAttribute('aR',new THREE.BufferAttribute(rnd,1));
  geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(),20);
  const uni={uS:{value:0},uTime:{value:0},uBurst:{value:0},uPx:{value:DPR},uAlpha:{value:1},uG:{value:new THREE.Color(0x3ecf8e)},uB:{value:new THREE.Color(0x4ea1ff)}};
  const mat=new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute vec3 p0;attribute vec3 p1;attribute vec3 p2;attribute vec3 p3;attribute vec3 p4;attribute vec3 p5;attribute float aR;
      uniform float uS,uTime,uBurst,uPx;uniform vec3 uG,uB;varying vec3 vC;varying float vA;
      vec3 pick(float i){if(i<.5)return p0;if(i<1.5)return p1;if(i<2.5)return p2;if(i<3.5)return p3;if(i<4.5)return p4;return p5;}
      void main(){
        float i0=floor(uS);float f=uS-i0;f=f*f*(3.-2.*f);
        vec3 p=mix(pick(i0),pick(min(i0+1.,5.)),f);
        // morph "turbulence" peaks mid-transition
        float tb=sin(f*3.14159)*.55;
        p+=vec3(sin(uTime*.9+aR*40.),cos(uTime*.8+aR*23.),sin(uTime*.7+aR*31.))*(.025+tb*aR);
        p+=normalize(p+.001)*uBurst*(1.2+aR*3.5);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float node=step(.965,aR);
        gl_PointSize=(2.5+aR*2.2+node*6.)*uPx*(9./-mv.z);
        vC=mix(uG,uB,smoothstep(-2.6,2.8,p.y+p.x*.4+aR*.8));
        vC=mix(vC,vec3(.9,1.,.95),node*.75);
        vA=.8+.2*node;
      }`,
    fragmentShader:`
      uniform float uAlpha;varying vec3 vC;varying float vA;
      void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,.0,d);a=a*a*1.4;gl_FragColor=vec4(vC,a*vA*uAlpha);}`
  });
  const cloud=new THREE.Points(geo,mat);cloud.frustumCulled=false;
  const rig=new THREE.Group();scene.add(rig);rig.add(cloud);

  /* orbit rings (wireframe feel) */
  const ringMat=new THREE.LineBasicMaterial({color:0x3ecf8e,transparent:true,opacity:.35});
  const ringMat2=new THREE.LineBasicMaterial({color:0x4ea1ff,transparent:true,opacity:.3});
  function ring(r,m,seg=120){const p=[];for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2;p.push(Math.cos(a)*r,0,Math.sin(a)*r)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return new THREE.LineLoop(g,m)}
  const r1=ring(3.5,ringMat),r2=ring(4.1,ringMat2);r1.rotation.x=1.1;r2.rotation.set(.5,0,.9);rig.add(r1,r2);
  const sat=new THREE.Mesh(new THREE.OctahedronGeometry(.07),new THREE.MeshBasicMaterial({color:0xffffff}));r1.add(sat);

  /* floating code tokens */
  const tokens=['const','</>','0x1F','{ }','=>','async','git','void','for','#include','int','[ ]','npm','if','true','null','&&','++'];
  const stars=new THREE.Group();scene.add(stars);
  const nTok=isTouch||innerWidth<700?9:18;
  function tokTex(t){const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.font='700 46px "JetBrains Mono",ui-monospace,Menlo,monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle=R()<.7?'#3ecf8e':'#4ea1ff';x.fillText(t,128,48);const tx=new THREE.CanvasTexture(c);return tx}
  const toks=[];
  for(let i=0;i<nTok;i++){
    const m=new THREE.SpriteMaterial({map:tokTex(tokens[i%tokens.length]),transparent:true,opacity:.28,depthWrite:false});
    const s=new THREE.Sprite(m);const a=R()*Math.PI*2,rad=5.2+R()*3.5;
    s.position.set(Math.cos(a)*rad,(R()-.5)*7,Math.sin(a)*rad-1);s.scale.set(1.35,.5,1);s.userData={y:s.position.y,ph:R()*6,sp:.3+R()*.5};
    stars.add(s);toks.push(s);
  }
  /* perspective grid floor */
  const grid=new THREE.GridHelper(64,64,0x3ecf8e,0x3ecf8e);grid.position.y=-4.6;
  grid.material.transparent=true;grid.material.opacity=.09;scene.add(grid);

  /* ---- per-section placement: [sx, sy, scale, alpha] (screen-space fractions) ---- */
  const KD=[ // desktop
    [.47,.02,.86,1],      // about
    [-.5,.0,.9,.95],   // academics (content on right)
    [0,.0,1.7,.2],     // certificates (grid fills width: ghost behind)
    [-.52,.0,.9,.8],   // projects: DNA left… media card is wide, keep dim
    [0,.0,1.8,.2],     // games
    [0,.1,1.15,.55]    // contact
  ];
  const KM=[ // mobile
    [0,.5,.62,.5],[0,.55,.55,.4],[0,.55,.55,.3],[0,.55,.55,.3],[0,.55,.55,.3],[0,.5,.8,.6]
  ];
  KD[3][3]=.28;KD[3][0]=0;KD[3][2]=1.5;

  let W=1,H=1,aspect=1,mobile=false;
  function resize(){W=innerWidth;H=innerHeight;aspect=W/H;mobile=W<960;renderer.setSize(W,H,false);camera.aspect=aspect;camera.updateProjectionMatrix();measure()}
  resize();addEventListener('resize',resize);
  new ResizeObserver(()=>{if(Math.abs(document.documentElement.scrollHeight-innerHeight-maxScroll)>2)measure()}).observe(document.body);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);

  /* pointer parallax + click burst */
  const ptr={x:0,y:0,tx:0,ty:0};
  addEventListener('pointermove',e=>{ptr.tx=(e.clientX/innerWidth-.5)*2;ptr.ty=(e.clientY/innerHeight-.5)*2},{passive:true});
  let burst=0;
  addEventListener('pointerdown',e=>{if(e.target.closest('a,button,video,input,figure,.editor,.card,.lightbox,.topbar'))return;burst=1});

  let visible=true;document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(visible)last=performance.now()});
  let p=0,last=performance.now(),time=0;
  const kv=[0,0,1,1];
  threeReady=true;
  function frame(now){
    requestAnimationFrame(frame);
    if(!visible)return;
    const dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;
    const target=clamp(scrollY/maxScroll,0,1);
    p=reduce?target:p+(target-p)*(1-Math.exp(-dt*4.4));
    // locate section interval
    let k=0;while(k<F.length-2&&p>F[k+1])k++;
    const span=Math.max(1e-4,F[k+1]-F[k]);let t=clamp((p-F[k])/span,0,1);
    if(p<F[0])t=0;
    const te=smoother(clamp((t-.22)/.56,0,1));
    uni.uS.value=k+te;
    const KK=mobile?KM:KD,a=KK[k],b=KK[Math.min(k+1,KK.length-1)];
    for(let i=0;i<4;i++)kv[i]=lerp(a[i],b[i],te);
    setActive(clamp(Math.round(k+t),0,scenes.length-1));
    // placement
    const halfH=Math.tan(22.5*Math.PI/180)*9,halfW=halfH*aspect;
    ptr.x+=(ptr.tx-ptr.x)*.05;ptr.y+=(ptr.ty-ptr.y)*.05;
    rig.position.set(kv[0]*halfW,kv[1]*halfH,0);
    const sc=kv[2]*(mobile?1:Math.min(1,aspect/1.5+.25));
    rig.scale.setScalar(sc);
    rig.rotation.y=(reduce?0:time*.16)+p*Math.PI*2+ptr.x*.35;
    rig.rotation.x=ptr.y*.2+Math.sin(p*6)*.15;
    r1.rotation.z=time*.3;r2.rotation.y=-time*.22;sat.position.set(3.5,0,0);
    uni.uAlpha.value=kv[3];ringMat.opacity=.35*kv[3];ringMat2.opacity=.3*kv[3];
    uni.uTime.value=reduce?0:time;
    burst=Math.max(0,burst-dt*1.1);uni.uBurst.value=Math.sin(burst*Math.PI)*.0+Math.pow(burst,2)*.9;
    stars.rotation.y=time*.03+p*1.2;
    toks.forEach(s=>{s.position.y=s.userData.y+Math.sin(time*s.userData.sp+s.userData.ph)*.25});
    grid.position.z=(p*30)%1;
    camera.position.x=ptr.x*.25;camera.position.y=-ptr.y*.15;camera.lookAt(0,0,0);
    hud.fill.style.transform=`scaleY(${p})`;
    renderer.render(scene,camera);
  }
  requestAnimationFrame(frame);
  addEventListener('pagehide',()=>{geo.dispose();mat.dispose();renderer.dispose()});
}
measure();
addEventListener('load',measure);
try{
  if(document.readyState==='complete')init3D();else addEventListener('load',()=>{try{init3D()}catch(err){fail(err)}});
}catch(err){fail(err)}
function fail(err){console.warn('3D unavailable, using static fallback:',err);root.classList.add('no-webgl');threeReady=true;setActive(0)}
addEventListener('scroll',()=>{if(root.classList.contains('no-webgl')){let k=0;scenes.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)k=i});setActive(k)}},{passive:true});
})();
