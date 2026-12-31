/* ultra1230 V2 layer: realistic polish + rally heat + natural conversation voice.
   Visual/voice only. Does not touch judgement, saves, IDs, or tap operation. */
(function(){
'use strict';
var GAME=window.__ULTRA_GAME||'';
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --- realistic material/lighting polish: kill plastic gloss, warm filmic light --- */
var polished=new WeakSet(), tries=0;
function polish(){
  var scene=window.__v2scene, THREE=window.__v2THREE, renderer=window.__v2renderer;
  if(renderer&&THREE){
    try{
      if(THREE.ACESFilmicToneMapping!==undefined) renderer.toneMapping=THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.12;
      if(renderer.shadowMap) renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    }catch(e){}
  }
  if(!scene||!THREE) return;
  if(!scene.__ultraLit){ scene.__ultraLit=true;
    try{
      var sun=new THREE.DirectionalLight(0xfff1dd,0.55);
      sun.position.set(18,30,12); scene.add(sun);
      var fill=new THREE.HemisphereLight(0xeaf6ff,0x8fb6d8,0.35); scene.add(fill);
    }catch(e){}
  }
  scene.traverse(function(o){
    if(!o.isMesh||polished.has(o)) return; polished.add(o);
    var mats=Array.isArray(o.material)?o.material:[o.material];
    mats.forEach(function(m){
      if(!m) return;
      /* skin/cloth: raise roughness so bodies stop looking like plastic toys */
      if('roughness' in m && m.roughness<0.55) m.roughness=0.62;
      if('metalness' in m && m.metalness>0.25) m.metalness=0.12;
      if('envMapIntensity' in m) m.envMapIntensity=Math.min(0.65,m.envMapIntensity||0.65);
    });
  });
}
var iv=setInterval(function(){ polish(); if(++tries>10) clearInterval(iv); },3000);
setTimeout(polish,1500);

/* --- rally heat banner: long rallies feel rewarding (display only) --- */
var heat=document.createElement('div');
heat.id='ultra-rally-heat'; heat.setAttribute('aria-hidden','true');
heat.style.cssText='position:fixed;left:50%;top:16%;transform:translateX(-50%) scale(.8);z-index:55;pointer-events:none;'+
 'padding:6px 18px;border-radius:999px;background:linear-gradient(90deg,rgba(190,40,20,.88),rgba(240,140,20,.88));'+
 'color:#fff;font-weight:900;font-size:17px;letter-spacing:.08em;opacity:0;transition:opacity .25s,transform .25s;'+
 'box-shadow:0 6px 24px rgba(240,100,20,.45);text-shadow:0 1px 3px rgba(0,0,0,.6)';
document.body.appendChild(heat);
var heatTimer=null;
function showHeat(text){
  if(reduced) return;
  heat.textContent=text;
  heat.style.opacity='1'; heat.style.transform='translateX(-50%) scale(1)';
  if(heatTimer) clearTimeout(heatTimer);
  heatTimer=setTimeout(function(){ heat.style.opacity='0';
    heat.style.transform='translateX(-50%) scale(.8)'; },1600);
}
window.__ultraShowHeat=showHeat;
/* score change -> celebrate the rally that just ended */
['hud-score-player','hud-score-cpu'].forEach(function(id){
  var n=document.getElementById(id); if(!n) return;
  var last=n.textContent;
  new MutationObserver(function(){
    if(n.textContent!==last){ last=n.textContent;
      showHeat(GAME==='tennis'?'ナイスラリー！':GAME==='badminton'?'熱いラリー！':'ナイスラリー！'); }
  }).observe(n,{childList:true,characterData:true,subtree:true});
});

/* --- natural Japanese conversation voice (VOICEVOX pre-generated, shared element) ---
   One shared <audio> unlocked inside a user tap: later lines keep playing on iPhone.
   Lines not pre-generated fall back to the device natural voice via __V2_VOICE_API. */
var shared=document.createElement('audio');
shared.id='ultra-voice-audio'; shared.preload='auto'; shared.setAttribute('playsinline','');
document.body.appendChild(shared);
var unlocked=false, manifest=null, manifestLoading=false;
function unlock(){
  if(unlocked) return; unlocked=true;
  try{ shared.muted=true; var p=shared.play();
    if(p&&p.then) p.then(function(){ shared.pause(); shared.muted=false; })
      .catch(function(){ shared.muted=false; });
    else shared.muted=false;
  }catch(e){ shared.muted=false; }
}
window.addEventListener('pointerdown',unlock,{passive:true});
window.addEventListener('touchstart',unlock,{passive:true});
function loadManifest(cb){
  if(manifest){ cb(manifest); return; }
  if(manifestLoading){ setTimeout(function(){ loadManifest(cb); },300); return; }
  manifestLoading=true;
  fetch('../v2/voice/manifest.json').then(function(r){return r.json();})
    .then(function(m){ manifest=m.lines||{}; cb(manifest); })
    .catch(function(){ manifest={}; cb(manifest); });
}
function speakNatural(text){
  if(!text) return;
  loadManifest(function(lines){
    var file=lines[text];
    if(file){
      try{
        shared.pause(); shared.src='../v2/voice/'+file; shared.volume=0.96; shared.muted=false;
        var p=shared.play();
        if(p&&p.catch) p.catch(function(){ fallback(text); });
        return;
      }catch(e){}
    }
    fallback(text);
  });
}
function fallback(text){
  try{
    if(window.__V2_VOICE_API) window.__V2_VOICE_API.speak(text,{rate:1.02,pitch:1.0});
  }catch(e){}
}
window.__ultraSpeak=speakNatural;

/* open-world / story dialogue: speak the shown line naturally when it changes.
   Only long conversational lines (with 「」 or sentence length) are spoken,
   so short UI labels and score calls are not doubled. */
var spoken={};
function watchDialogue(){
  var nodes=document.querySelectorAll(
    '#ow-dialog-text,#ow-dialogue-text,#ow-cinema-text,#story-text,#story-body,#dialogue-text,.ow-dialogue-text');
  nodes.forEach(function(n){
    if(n.__ultraWatched) return; n.__ultraWatched=true;
    var last='';
    new MutationObserver(function(){
      var t=(n.textContent||'').trim();
      if(!t||t===last||t.length<12) return;
      last=t;
      var line=t.replace(/^[^「]{0,24}「/,'').replace(/」$/,'').trim();
      if(line.length>=8 && !spoken[line]){ spoken[line]=1; speakNatural(line); }
    }).observe(n,{childList:true,characterData:true,subtree:true});
  });
}
setInterval(watchDialogue,1500); watchDialogue();

/* --- open-world scenic grade: bright sky wash while exploring (visual only) --- */
var owGrade=document.createElement('div');
owGrade.id='ultra-ow-grade'; owGrade.setAttribute('aria-hidden','true');
owGrade.style.cssText='position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .8s;'+
 'background:linear-gradient(180deg,rgba(120,190,255,.14) 0%,rgba(255,240,200,.05) 45%,rgba(20,60,40,.12) 100%)';
document.body.appendChild(owGrade);
setInterval(function(){
  var ow=null;
  ['ow-explore-hud','ow-screen','openworld-screen','ow-layer','ow-hud'].forEach(function(id){
    if(ow) return; var el=document.getElementById(id); if(!el) return;
    var s=getComputedStyle(el);
    if(s.display!=='none'&&s.visibility!=='hidden'&&!el.classList.contains('hidden')&&el.getClientRects().length) ow=el; });
  var on=!!ow;
  owGrade.style.opacity=on?'1':'0';
},900);
})();
/* ultra1230 stage2: open-world greeting in natural Japanese + voice */
(function(){
'use strict';
var LINES={
 volleyball:'ねえ、今日のコート、すごく気持ちいいね。思いっきり跳んでいこう。',
 badminton:'風のオーブを3つ集めると、鳥居の向こうのボスに挑めるよ。合わせ地点の赤い輪を見て打つと、気持ちよく決まるから試してみて。',
 tennis:'ねえ、合わせ地点の金色リング、見えてる？ 白いリングと重なった瞬間に打つと、すごく気持ちよく決まるよ'};
var chip=document.createElement('div');
chip.id='ultra-ow-greeting'; chip.setAttribute('aria-live','polite');
chip.style.cssText='position:fixed;left:12px;right:12px;z-index:56;pointer-events:none;'+
 'max-width:560px;margin:0 auto;padding:12px 16px;border-radius:16px;background:rgba(8,20,40,.82);color:#fff;'+
 'font-size:15px;line-height:1.55;font-weight:700;opacity:0;pointer-events:none;transition:opacity .4s;'+
 'box-shadow:0 10px 30px rgba(0,0,0,.35);border:1px solid rgba(255,215,94,.5)';
document.body.appendChild(chip);
var was=false, hideTimer=null;
setInterval(function(){
  var ow=null;
  ['ow-explore-hud','ow-screen','openworld-screen','ow-layer','ow-hud'].forEach(function(id){
    if(ow) return; var el=document.getElementById(id); if(!el) return;
    var s=getComputedStyle(el);
    if(s.display!=='none'&&s.visibility!=='hidden'&&!el.classList.contains('hidden')&&el.getClientRects().length) ow=el; });
  var on=!!ow;
  var dlg=false;
  ['ow-dialog','ow-dialog-modal','ow-cinema-overlay'].forEach(function(id){
    var el=document.getElementById(id); if(!el) return;
    var s=getComputedStyle(el);
    if(s.display!=='none'&&s.visibility!=='hidden'&&!el.classList.contains('hidden')&&el.getClientRects().length) dlg=true; });
  if(dlg&&chip.style.opacity==='1') chip.style.opacity='0';
  if(on&&!was){
    var line=LINES[window.__ULTRA_GAME]||LINES.volleyball;
    var narrow=window.innerWidth<640;
    var bottomPx=window.__ULTRA_GAME==='volleyball'?(narrow?118:104):(narrow?308:186);
    chip.style.bottom='calc(env(safe-area-inset-bottom,0px) + '+bottomPx+'px)';
    chip.textContent=line; if(!dlg) chip.style.opacity='1';
    if(window.__ultraSpeak) window.__ultraSpeak(line);
    if(hideTimer) clearTimeout(hideTimer);
    hideTimer=setTimeout(function(){ chip.style.opacity='0'; },7000);
  }
  if(!on&&was) chip.style.opacity='0';
  was=on;
},900);
})();
/* ultra1230 visual: let the real-photo gallery show through title/hub */
(function(){
  var st=document.createElement('style');
  st.textContent=
   '#v2-media-bg{filter:saturate(1.08) brightness(1.05)}'+
   '#title-screen,#hub-screen,#career-hub{background:linear-gradient(180deg,rgba(6,14,34,.55),rgba(6,14,34,.78)) !important}'+
   '#story-portrait-box,#story-portrait-box-2,#ow-cinema-portrait{border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.45)}'+
   '#story-modal .story-choice-btn{border-radius:12px}'+
   '#title-screen .broadcast-panel,#career-hub .broadcast-panel{background:rgba(10,18,40,.72) !important}';
  document.head.appendChild(st);
})();
/* owfield1231: open-world scenic quality layer (visual only).
   Instanced/points based, ~14 extra draw calls in volleyball, fewer in the
   racket games. Shown only while the open-world HUD is on; gameplay,
   judgement, saves and controls are untouched. */
(function(){
'use strict';
var GAME=window.__ULTRA_GAME||'volleyball';
var ORIGIN=GAME==='volleyball'?[0,0,160]:[70,0,0];
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var group=null, drift=null, built=false;
function owOn(){
  var found=false;
  ['ow-explore-hud','ow-screen','openworld-screen','ow-layer','ow-hud'].forEach(function(id){
    if(found) return; var el=document.getElementById(id); if(!el) return;
    var s=getComputedStyle(el);
    if(s.display!=='none'&&s.visibility!=='hidden'&&!el.classList.contains('hidden')&&el.getClientRects().length) found=true; });
  return found;
}
function build(){
  var scene=window.__v2scene, THREE=window.__v2THREE;
  if(built||!scene||!THREE) return; built=true;
  group=new THREE.Group(); group.name='ultra-ow-scenic';
  group.position.set(ORIGIN[0],ORIGIN[1],ORIGIN[2]); group.visible=false;
  var dummy=new THREE.Object3D(), i, a, r, x, z;
  function inst(geo,mat,n){ var m=new THREE.InstancedMesh(geo,mat,n); m.instanceMatrix.setUsage(THREE.StaticDrawUsage); group.add(m); return m; }
  function std(c,rough,extra){ var o={color:c,roughness:rough==null?0.9:rough,metalness:0.02}; if(extra)for(var k in extra)o[k]=extra[k]; return new THREE.MeshStandardMaterial(o); }
  /* drifting motes: fireflies (volleyball) / petals (racket games) */
  function motes(n,color,size,spread,height){
    var pos=new Float32Array(n*3);
    for(i=0;i<n;i++){ a=Math.random()*Math.PI*2; r=Math.sqrt(Math.random())*spread;
      pos[i*3]=Math.cos(a)*r; pos[i*3+1]=0.4+Math.random()*height; pos[i*3+2]=Math.sin(a)*r; }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    var p=new THREE.Points(g,new THREE.PointsMaterial({color:color,size:size,transparent:true,opacity:0.85,depthWrite:false}));
    group.add(p); return p;
  }
  if(GAME==='volleyball'){
    /* dusk sky dome + moon + stars */
    var skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
      uniforms:{top:{value:new THREE.Color(0x16265c)},mid:{value:new THREE.Color(0x2e5f8a)},bot:{value:new THREE.Color(0xf2b879)}},
      vertexShader:'varying vec3 vP; void main(){vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:'uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying vec3 vP;'+
        'void main(){float h=normalize(vP).y; vec3 c=h>0.10?mix(mid,top,smoothstep(0.10,0.62,h)):mix(bot,mid,smoothstep(-0.22,0.10,h)); gl_FragColor=vec4(c,1.0);}'});
    group.add(new THREE.Mesh(new THREE.SphereGeometry(150,24,14),skyMat));
    var moon=new THREE.Mesh(new THREE.CircleGeometry(6,32),
      new THREE.MeshBasicMaterial({color:0xfff3d6,fog:false,transparent:true,opacity:0.95}));
    moon.position.set(-42,34,-105); moon.lookAt(0,4,0); group.add(moon);
    var starPos=new Float32Array(420*3);
    for(i=0;i<420;i++){ a=Math.random()*Math.PI*2; var e=0.18+Math.random()*1.25, rr=140;
      starPos[i*3]=Math.cos(a)*Math.cos(e)*rr; starPos[i*3+1]=Math.sin(e)*rr; starPos[i*3+2]=Math.sin(a)*Math.cos(e)*rr; }
    var starGeo=new THREE.BufferGeometry(); starGeo.setAttribute('position',new THREE.BufferAttribute(starPos,3));
    group.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:1.15,sizeAttenuation:false,transparent:true,opacity:0.85,fog:false,depthWrite:false})));
    /* mountain ring */
    var mountains=inst(new THREE.ConeGeometry(1,1,6),std(0x2c4470,1,{flatShading:true}),20);
    for(i=0;i<20;i++){ a=i/20*Math.PI*2+0.12; r=64+(i%4)*9;
      dummy.position.set(Math.cos(a)*r,4.5,Math.sin(a)*r);
      dummy.scale.set(17+(i%5)*4,15+(i%4)*4,17+(i%3)*5); dummy.rotation.set(0,a,0);
      dummy.updateMatrix(); mountains.setMatrixAt(i,dummy.matrix); }
    /* sakura / pine trees around the field, clear of the avenue */
    var treePts=[];
    for(i=0;i<40;i++){ a=i/40*Math.PI*2+Math.sin(i*5.7)*0.09; r=21+(i%5)*3.2;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<6&&z>-26&&z<20) continue; if(z>8&&Math.abs(x)<11) continue; treePts.push([x,z,0.9+(i%4)*0.24,i%3===0]); }
    var trunks=inst(new THREE.CylinderGeometry(0.14,0.24,2.2,6),std(0x4a3220,1),treePts.length);
    var crowns=inst(new THREE.IcosahedronGeometry(1.28,1),std(0xffffff,0.95,{flatShading:true}),treePts.length);
    var cPink=new THREE.Color(0xf2a7c3), cPine=new THREE.Color(0x2e6d4e), cPlum=new THREE.Color(0xc98bb8);
    treePts.forEach(function(t,idx){
      dummy.rotation.set(0,idx*1.7,0); dummy.scale.set(t[2],t[2],t[2]);
      dummy.position.set(t[0],1.1*t[2],t[1]); dummy.updateMatrix(); trunks.setMatrixAt(idx,dummy.matrix);
      dummy.position.set(t[0],(2.2+0.95)*t[2],t[1]); dummy.scale.set(t[2],t[2]*0.82,t[2]);
      dummy.updateMatrix(); crowns.setMatrixAt(idx,dummy.matrix);
      crowns.setColorAt(idx,t[3]?cPine:(idx%2?cPink:cPlum)); });
    if(crowns.instanceColor) crowns.instanceColor.needsUpdate=true;
    /* stone lanterns flanking the avenue */
    var lampZ=[]; for(z=14;z>=-22;z-=6) lampZ.push(z);
    var posts=inst(new THREE.CylinderGeometry(0.11,0.15,1.25,7),std(0x8b98a8,0.95),lampZ.length*2);
    var lamps=inst(new THREE.BoxGeometry(0.44,0.44,0.44),
      std(0xfde68a,0.5,{emissive:0xd97706,emissiveIntensity:1.7}),lampZ.length*2);
    var caps=inst(new THREE.ConeGeometry(0.46,0.32,4),std(0x5b6b7d,0.95),lampZ.length*2);
    lampZ.forEach(function(lz,idx){ [-3.4,3.4].forEach(function(lx,side){
      var k=idx*2+side; dummy.rotation.set(0,Math.PI/4,0); dummy.scale.set(1,1,1);
      dummy.position.set(lx,0.62,lz); dummy.updateMatrix(); posts.setMatrixAt(k,dummy.matrix);
      dummy.position.set(lx,1.48,lz); dummy.updateMatrix(); lamps.setMatrixAt(k,dummy.matrix);
      dummy.position.set(lx,1.86,lz); dummy.updateMatrix(); caps.setMatrixAt(k,dummy.matrix); }); });
    /* stepping stones on the avenue */
    var stones=inst(new THREE.CylinderGeometry(0.42,0.5,0.08,9),std(0x5f7089,0.95),13);
    for(i=0;i<13;i++){ dummy.rotation.set(0,i*0.6,0); dummy.scale.set(1,1,1);
      dummy.position.set((i%2?0.55:-0.55),0.05,15-i*3); dummy.updateMatrix(); stones.setMatrixAt(i,dummy.matrix); }
    /* grass tufts */
    var tufts=inst(new THREE.ConeGeometry(0.27,0.55,6),std(0x3d9970,1,{flatShading:true}),700);
    var placed=0, guard=0;
    while(placed<700&&guard++<8000){ a=Math.random()*Math.PI*2; r=3.5+Math.sqrt(Math.random())*31;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<2.7&&z>-26&&z<18) continue;
      if(Math.hypot(x,z+6.5)<4.2) continue;
      var s=0.7+Math.random()*1.1; dummy.rotation.set((Math.random()-0.5)*0.25,Math.random()*3,(Math.random()-0.5)*0.25);
      dummy.scale.set(s,s*0.78,s); dummy.position.set(x,0.21*s,z); dummy.updateMatrix();
      tufts.setMatrixAt(placed++,dummy.matrix); }
    tufts.count=placed;
    /* shrine halls left/right of the portal */
    [-15.5,15.5].forEach(function(hx){
      var hall=new THREE.Group(); hall.position.set(hx,0,-19); hall.rotation.y=hx<0?0.5:-0.5;
      var walls=new THREE.Mesh(new THREE.BoxGeometry(7,3.1,4.6),std(0xe8dcc4,0.9));
      walls.position.y=1.55; hall.add(walls);
      var roof=new THREE.Mesh(new THREE.ConeGeometry(4.6,2.1,4),std(0x7c2d3e,0.85,{flatShading:true}));
      roof.rotation.y=Math.PI/4; roof.scale.set(1.25,1,0.85); roof.position.y=4.15; hall.add(roof);
      var winMat=std(0xffd98a,0.4,{emissive:0xd97706,emissiveIntensity:1.25});
      [-2.1,0,2.1].forEach(function(wx){
        var win=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.25),winMat);
        win.position.set(wx,1.65,2.32); hall.add(win); });
      var steps=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.36,1.1),std(0x8b98a8,0.95));
      steps.position.set(0,0.18,2.8); hall.add(steps);
      group.add(hall);
    });
    drift=motes(130,0xffd98a,0.14,30,3.2);
  } else if(GAME==='badminton'){
    /* bamboo grove at the island edge + flower beds + petals */
    var bamboo=inst(new THREE.CylinderGeometry(0.07,0.09,4.6,6),std(0x4c9a5f,0.9),72);
    for(i=0;i<72;i++){ a=i/72*Math.PI*2+Math.sin(i*3.3)*0.05; r=20.3+(i%3)*0.55;
      dummy.rotation.set((Math.sin(i*7)*0.03),0,(Math.cos(i*5)*0.03));
      var bs=0.85+(i%4)*0.16; dummy.scale.set(bs,bs,bs);
      dummy.position.set(Math.cos(a)*r,2.3*bs,Math.sin(a)*r); dummy.updateMatrix(); bamboo.setMatrixAt(i,dummy.matrix); }
    var flowers=inst(new THREE.IcosahedronGeometry(0.13,0),std(0xffffff,0.8,{flatShading:true}),260);
    var fCols=[new THREE.Color(0xf9a8d4),new THREE.Color(0xfde68a),new THREE.Color(0xffffff),new THREE.Color(0xfca5a5)];
    var fp=0, fg=0;
    while(fp<260&&fg++<4000){ a=Math.random()*Math.PI*2; r=7+Math.sqrt(Math.random())*13;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<2&&z>-14&&z<-4) continue;
      dummy.rotation.set(0,Math.random()*3,0); dummy.scale.set(1,0.75,1);
      dummy.position.set(x,0.16,z); dummy.updateMatrix(); flowers.setMatrixAt(fp,dummy.matrix);
      flowers.setColorAt(fp,fCols[fp%4]); fp++; }
    flowers.count=fp; if(flowers.instanceColor) flowers.instanceColor.needsUpdate=true;
    drift=motes(110,0xfbcfe8,0.13,19,3.6);
  } else {
    /* tennis: flower beds, drifting cloud puffs, sailboats */
    var tFlowers=inst(new THREE.IcosahedronGeometry(0.14,0),std(0xffffff,0.8,{flatShading:true}),300);
    var tCols=[new THREE.Color(0xfde68a),new THREE.Color(0xffffff),new THREE.Color(0xf9a8d4),new THREE.Color(0x93c5fd)];
    var tp=0, tg=0;
    while(tp<300&&tg++<5000){ a=Math.random()*Math.PI*2; r=4+Math.sqrt(Math.random())*19;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<2.2||Math.abs(z)<2.2) continue;
      dummy.rotation.set(0,Math.random()*3,0); dummy.scale.set(1,0.75,1);
      dummy.position.set(x,0.2,z); dummy.updateMatrix(); tFlowers.setMatrixAt(tp,dummy.matrix);
      tFlowers.setColorAt(tp,tCols[tp%4]); tp++; }
    tFlowers.count=tp; if(tFlowers.instanceColor) tFlowers.instanceColor.needsUpdate=true;
    var puffs=inst(new THREE.SphereGeometry(1,10,8),std(0xffffff,1,{flatShading:true,transparent:true,opacity:0.92}),16);
    for(i=0;i<16;i++){ a=i/16*Math.PI*2+0.3; r=34+(i%4)*7;
      dummy.rotation.set(0,a,0); dummy.scale.set(4.5+(i%3)*1.6,1.15,2.6+(i%2));
      dummy.position.set(Math.cos(a)*r,15+(i%4)*2.4,Math.sin(a)*r); dummy.updateMatrix(); puffs.setMatrixAt(i,dummy.matrix); }
    [[-36,-14,0.7],[38,10,-0.9],[6,-42,0.2]].forEach(function(b){
      var boat=new THREE.Group(); boat.position.set(b[0],-0.85,b[1]); boat.rotation.y=b[2];
      var hull=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.7,1.15),std(0x8a5a33,0.85));
      hull.position.y=0.35; boat.add(hull);
      var mast=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,4.4,6),std(0x5b3a1e,0.9));
      mast.position.y=2.5; boat.add(mast);
      var sailShape=new THREE.Shape(); sailShape.moveTo(0,0); sailShape.lineTo(0,3.9); sailShape.lineTo(2.3,0.25); sailShape.closePath();
      var sail=new THREE.Mesh(new THREE.ShapeGeometry(sailShape),
        new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85,side:THREE.DoubleSide}));
      sail.position.set(0.08,0.75,0); boat.add(sail);
      group.add(boat);
    });
    drift=motes(90,0xffffff,0.12,21,3.4);
  }
  scene.add(group);
  if(!reduced&&drift){
    var t0=performance.now();
    (function anim(now){ requestAnimationFrame(anim);
      if(!group||!group.visible||document.hidden) return;
      var t=(now-t0)/1000;
      drift.rotation.y=t*0.018; drift.position.y=Math.sin(t*0.55)*0.32;
    })(t0);
  }
}
setInterval(function(){ build(); if(group) group.visible=owOn(); },700);
})();
