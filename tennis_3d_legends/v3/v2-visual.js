/* V2 VISUAL OVERHAUL — visual only layer.
   - Does not touch game logic, content, saves, or input (all layers pointer-events:none).
   - Smoothness first (iPhone/iPad): capped particles, DPR<=1.5 for particle canvas,
     auto-degrade on slow frames, pauses when tab hidden, reduced-motion respected. */
(function(){
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(id){ var d=document.createElement('div'); d.id=id; d.setAttribute('aria-hidden','true'); return d; }
  var aurora=el('v2-aurora'), vig=el('v2-vignette'), flash=el('v2-flash'), badge=el('v2-badge');
  badge.textContent='V3';
  var cv=document.createElement('canvas'); cv.id='v2-particles'; cv.setAttribute('aria-hidden','true');
  document.body.appendChild(aurora); document.body.appendChild(vig);
  document.body.appendChild(cv); document.body.appendChild(flash); document.body.appendChild(badge);

  var ctx=cv.getContext('2d'), W=0,H=0,DPR=1;
  function resize(){
    DPR=Math.min(window.devicePixelRatio||1,1.25);
    W=window.innerWidth; H=window.innerHeight;
    cv.width=Math.round(W*DPR); cv.height=Math.round(H*DPR);
    cv.style.width=W+'px'; cv.style.height=H+'px';
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  resize(); window.addEventListener('resize',resize,{passive:true});

  var COLORS=window.__V2_COLORS||['#ffd75e','#ffffff','#7dd7ff'];
  var parts=[], MAX=reduced?0:70, ambient=reduced?0:26;
  function spawn(x,y,n,speed,life,size){
    for(var i=0;i<n && parts.length<MAX;i++){
      var a=Math.random()*Math.PI*2, s=(0.3+Math.random()*0.7)*speed;
      parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-speed*0.35,
        life:life*(0.6+Math.random()*0.7),age:0,
        r:size*(0.5+Math.random()),c:COLORS[(Math.random()*COLORS.length)|0]});
    }
  }
  function burst(){ if(reduced) return;
    spawn(W/2,H*0.42,34,3.4,70,2.6);
    flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
  }
  window.__v2Burst=burst;

  /* ambient drifting motes (very cheap) */
  function seedAmbient(){
    for(var i=0;i<ambient;i++) parts.push({x:Math.random()*W,y:Math.random()*H,
      vx:(Math.random()-.5)*.25,vy:-.12-Math.random()*.3,life:1e9,age:0,
      r:.8+Math.random()*1.4,c:COLORS[(Math.random()*COLORS.length)|0],amb:true});
  }
  if(!reduced) seedAmbient();

  var last=performance.now(), slowFrames=0, degraded=false;
  function frame(now){
    requestAnimationFrame(frame);
    if(document.hidden) { last=now; return; }
    if(now-last<33) return; /* perf: particle layer at 30fps, motion dt-scaled */
    var dt=now-last; last=now;
    var step=Math.min(3,dt/16.7);
    if(dt>50 && !degraded){ if(++slowFrames>45){ degraded=true; MAX=28; ambient=0;
      parts=parts.filter(function(p){return !p.amb;}).slice(0,MAX); } }
    else if(slowFrames>0) slowFrames--;
    ctx.clearRect(0,0,W,H);
    for(var i=parts.length-1;i>=0;i--){ var p=parts[i]; p.age+=step;
      p.x+=p.vx*step; p.y+=p.vy*step; if(!p.amb) p.vy+=0.045*step;
      if(p.amb){ if(p.y<-4){p.y=H+4;p.x=Math.random()*W;} if(p.x<-4)p.x=W+4; if(p.x>W+4)p.x=-4; }
      else if(p.age>p.life){ parts.splice(i,1); continue; }
      var a=p.amb?0.35:Math.max(0,1-p.age/p.life);
      ctx.globalAlpha=a; ctx.fillStyle=p.c;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.2832); ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  if(!reduced) requestAnimationFrame(frame);

  /* React to existing visual events only: cut-in appearance + score text change. */
  function visible(node){ if(!node) return false;
    var s=getComputedStyle(node); return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05; }
  var cutins=['cutin','cutin-banner','cutin-container'].map(function(id){return document.getElementById(id);}).filter(Boolean);
  var wasCut=false;
  function checkCut(){ var on=cutins.some(visible);
    if(on&&!wasCut) burst(); wasCut=on; }
  cutins.forEach(function(n){ new MutationObserver(checkCut)
    .observe(n,{attributes:true,attributeFilter:['class','style']}); });
  ['hud-score-player','hud-score-cpu'].forEach(function(id){
    var n=document.getElementById(id); if(!n) return;
    new MutationObserver(function(){ if(!reduced) spawn(W/2,H*0.3,16,2.6,55,2.2); })
      .observe(n,{childList:true,characterData:true,subtree:true});
  });
  /* pointer sparkle trail — visual only, throttled, never intercepts input */
  var lastTrail=0;
  window.addEventListener('pointermove',function(e){
    if(reduced||degraded) return; var t=performance.now();
    if(t-lastTrail<90) return; lastTrail=t;
    spawn(e.clientX,e.clientY,2,0.7,34,1.6);
  },{passive:true});
})();
/* ---- 3D material/lighting polish (visual only, cheap, periodic) ---- */
(function(){
  var seen=new WeakSet(), tries=0;
  function polish(){
    var scene=window.__v2scene, THREE=window.__v2THREE, renderer=window.__v2renderer;
    if(renderer && renderer.getPixelRatio && renderer.getPixelRatio()>1.5){
      renderer.setPixelRatio(1.5); /* V3 perf cap */
    }
    if(!scene||!THREE) return;
    if(!scene.__v2lit){ scene.__v2lit=true;
      try{ var hemi=new THREE.HemisphereLight(0xf4faff,0xbcd4e8,0.6); scene.add(hemi); }catch(e){}
    }
    var maxAniso=renderer&&renderer.capabilities?Math.min(8,renderer.capabilities.getMaxAnisotropy()):4;
    scene.traverse(function(o){
      if(!o.isMesh||seen.has(o)) return; seen.add(o);
      var mats=Array.isArray(o.material)?o.material:[o.material];
      mats.forEach(function(m){ if(!m) return;
        if('envMapIntensity' in m) m.envMapIntensity=Math.min(0.8,(m.envMapIntensity||1)*0.9);
        ['map','normalMap','roughnessMap'].forEach(function(k){
          if(m[k]) m[k].anisotropy=maxAniso; });
      });
    });
  }
  var iv=setInterval(function(){ polish(); if(++tries>7) clearInterval(iv); },2500);
  setTimeout(polish,1200);
  /* score pop */
  ['hud-score-player','hud-score-cpu'].forEach(function(id){
    var n=document.getElementById(id); if(!n) return;
    new MutationObserver(function(){ n.classList.remove('v2-pop'); void n.offsetWidth; n.classList.add('v2-pop'); })
      .observe(n,{childList:true,characterData:true,subtree:true});
  });
})();
/* ---- natural scenery: low-poly 3D nature ring (visual only, ~5 draw calls) ----
   Sky-dome gradient, distant mountains, instanced trees, drifting clouds, sea disc.
   Placed far outside the court so gameplay view/判定 are untouched. */
(function(){
  var cfg=window.__V2_NATURE||{}; if(cfg.off) return;
  var done=false, tries=0;
  function build(){
    var scene=window.__v2scene, THREE=window.__v2THREE;
    if(done||!scene||!THREE) return; done=true;
    var g=new THREE.Group(); g.name='v2-nature';
    /* sky dome (gradient shader, BackSide, no depth write) */
    var skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
      uniforms:{top:{value:new THREE.Color(cfg.skyTop||0x2a6fd4)},
                mid:{value:new THREE.Color(cfg.skyMid||0x9fd4ff)},
                bot:{value:new THREE.Color(cfg.skyBot||0xfff2d8)}},
      vertexShader:'varying vec3 vP; void main(){vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:'uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying vec3 vP;'+
        'void main(){float h=normalize(vP).y; vec3 c=h>0.12?mix(mid,top,smoothstep(0.12,0.65,h)):mix(bot,mid,smoothstep(-0.25,0.12,h)); gl_FragColor=vec4(c,1.0);}'});
    g.add(new THREE.Mesh(new THREE.SphereGeometry(220,24,14),skyMat));
    /* sea / ground disc far below-outside */
    if(cfg.sea){ var sea=new THREE.Mesh(new THREE.CircleGeometry(210,40),
      new THREE.MeshStandardMaterial({color:cfg.sea,roughness:0.35,metalness:0.05}));
      sea.rotation.x=-Math.PI/2; sea.position.y=cfg.seaY||-6; g.add(sea); }
    var dummy=new THREE.Object3D();
    /* mountains ring (instanced cones, flat shading, snow via vertex-ish two-tone not needed) */
    var mN=cfg.mountains||14;
    var mountains=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,6),
      new THREE.MeshStandardMaterial({color:cfg.mountain||0x4a6a8a,roughness:1,flatShading:true}),mN);
    for(var i=0;i<mN;i++){ var a=i/mN*Math.PI*2+ (i%3)*0.07, r=95+(i%4)*14;
      dummy.position.set(Math.cos(a)*r,(cfg.mountainH||13)/2-4,Math.sin(a)*r);
      dummy.scale.set(20+(i%5)*5,(cfg.mountainH||13)+(i%4)*4,20+(i%3)*6);
      dummy.rotation.set(0,a,0); dummy.updateMatrix(); mountains.setMatrixAt(i,dummy.matrix); }
    g.add(mountains);
    /* trees: instanced trunks + foliage cones */
    var tN=cfg.trees||56;
    var trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14,0.2,1.4,5),
      new THREE.MeshStandardMaterial({color:0x6a4a2e,roughness:1}),tN);
    var leaves=new THREE.InstancedMesh(new THREE.ConeGeometry(1.15,3.2,7),
      new THREE.MeshStandardMaterial({color:cfg.leaf||0x2e7d46,roughness:0.95,flatShading:true}),tN);
    for(var j=0;j<tN;j++){ var ta=j/tN*Math.PI*2+Math.sin(j*7.3)*0.05, tr=(cfg.treeR||46)+(j%5)*3.2;
      var tx=Math.cos(ta)*tr, tz=Math.sin(ta)*tr, s=0.9+(j%4)*0.28;
      dummy.rotation.set(0,ta,0); dummy.scale.set(s,s,s);
      dummy.position.set(tx,0.7*s+(cfg.treeY||0),tz); dummy.updateMatrix(); trunks.setMatrixAt(j,dummy.matrix);
      dummy.position.set(tx,(1.4+1.6)*s+(cfg.treeY||0),tz); dummy.updateMatrix(); leaves.setMatrixAt(j,dummy.matrix); }
    g.add(trunks); g.add(leaves);
    /* clouds: instanced flattened spheres, slow group rotation = wind drift */
    var cN=cfg.clouds||26;
    var clouds=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),
      new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0.88,flatShading:true}),cN);
    for(var k=0;k<cN;k++){ var ca=k/cN*Math.PI*2+Math.sin(k*3.1)*0.2, cr=60+(k%5)*16;
      dummy.position.set(Math.cos(ca)*cr,26+(k%4)*5,Math.sin(ca)*cr);
      dummy.scale.set(6+(k%3)*3,1.6+(k%2)*0.7,3.6+(k%4)); dummy.rotation.set(0,ca,0);
      dummy.updateMatrix(); clouds.setMatrixAt(k,dummy.matrix); }
    var cloudGroup=new THREE.Group(); cloudGroup.add(clouds); g.add(cloudGroup);
    scene.add(g);
    var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduced){ var last=performance.now();
      (function drift(now){ requestAnimationFrame(drift);
        if(document.hidden){last=now;return;}
        if(now-last<100) return; /* perf: cloud drift needs no per-frame update */
        cloudGroup.rotation.y+=(now-last)*0.0000045; last=now; })(last); }
  }
  var iv=setInterval(function(){ build(); if(done||++tries>20) clearInterval(iv); },700);
})();
/* ---- V2 voice engine (API-structured, swappable) ----
   Default engine "browser-natural": picks the most natural Japanese voice the
   device offers (neural/natural voices first), tuned rate/pitch, async queue.
   Future engines (cloud TTS API / pre-generated files) can be plugged in via
   __V2_VOICE_API.setEngine(fn) without touching game code. Lines unchanged. */
(function(){
  if(!('speechSynthesis' in window)) return;
  var synth=window.speechSynthesis, bestVoice=null;
  var PREF=['nanami','keita','natural','neural','google 日本語','microsoft','kyoko','otoya','haruka','ayumi','ichiro','sayaka'];
  function pick(){
    var vs=synth.getVoices().filter(function(v){return /^ja/i.test(v.lang);});
    if(!vs.length) return;
    vs.sort(function(a,b){
      function score(v){ var n=(v.name||'').toLowerCase(), s=0;
        PREF.forEach(function(p,i){ if(n.indexOf(p)>=0) s+=100-i*4; });
        if(v.localService) s+=3; return s; }
      return score(b)-score(a);
    });
    bestVoice=vs[0];
  }
  pick(); if(synth.onvoiceschanged!==undefined) synth.addEventListener('voiceschanged',pick);
  var engine=null; /* custom engine fn(text, opts) -> true if handled */
  /* pre-generated natural voice (VOICEVOX) for fixed lines; dynamic lines fall back */
  var voiceLines=null, voiceCredit=null, curAudio=null;
  var voiceLoaded=false;
  function loadVoice(){ if(voiceLoaded) return; voiceLoaded=true; loadVoiceManifest2(); }
  function loadVoiceManifest2(){ try{ fetch('../v2/voice/manifest.json').then(function(r){return r.json();}).then(function(m){
    voiceLines=m.lines||{}; voiceCredit=m.credit||null;
    if(voiceCredit){ var c=document.createElement('div'); c.id='v2-voice-credit';
      c.textContent=voiceCredit; c.setAttribute('aria-hidden','true');
      c.style.cssText='position:fixed;right:6px;bottom:4px;z-index:60;font-size:9px;color:rgba(255,255,255,.55);pointer-events:none;text-shadow:0 1px 2px #000';
      document.body.appendChild(c); }
  }).catch(function(){}); }catch(e){} }
  if(window.requestIdleCallback) requestIdleCallback(loadVoice,{timeout:4000});
  else setTimeout(loadVoice,2500);
  window.addEventListener('pointerdown',loadVoice,{once:true,passive:true});
  function playLine(text){
    if(!voiceLines||!voiceLines[text]) return false;
    try{ if(!curAudio){curAudio=new Audio(); curAudio.preload='auto';}
      curAudio.pause(); curAudio.src='../v2/voice/'+voiceLines[text];
      curAudio.volume=0.95; var p=curAudio.play(); if(p&&p.catch)p.catch(function(){});
      return true; }catch(e){ return false; }
  }
  window.__v2PlayLine=playLine;
  /* special-move cut-in name -> natural voice (games without speakShot) */
  var cutName=document.getElementById('cutin-name');
  if(cutName){ var lastCut='';
    new MutationObserver(function(){ var t=(cutName.textContent||'').trim();
      if(t&&t!==lastCut){ lastCut=t; playLine(t); } })
      .observe(cutName,{childList:true,characterData:true,subtree:true}); }
  var origSpeak=synth.speak.bind(synth);
  synth.speak=function(utter){
    try{
      if(playLine((utter.text||'').trim())) return;
      if(engine && engine(utter.text,{rate:utter.rate,pitch:utter.pitch})) return;
      if(!bestVoice) pick();
      if(bestVoice) utter.voice=bestVoice;
      utter.lang='ja-JP';
      if(!utter.rate||utter.rate===1) utter.rate=1.04;
      if(!utter.pitch||utter.pitch===1) utter.pitch=1.0;
    }catch(e){}
    return origSpeak(utter);
  };
  window.__V2_VOICE_API={
    speak:function(text,opts){ var u=new SpeechSynthesisUtterance(text);
      if(opts){ if(opts.rate)u.rate=opts.rate; if(opts.pitch)u.pitch=opts.pitch; }
      synth.speak(u); },
    setEngine:function(fn){ engine=fn; },
    currentVoice:function(){ return bestVoice?bestVoice.name:null; },
    engineName:function(){ return engine?'custom-api':'browser-natural'; }
  };
})();

/* ---- adopted concept media (2026-12-28): gallery slideshow + intro/story videos ----
   Visual only. Lazy-loaded, skippable, never blocks gameplay; on any error the
   layer removes itself and the game continues with the previous display. */
(function(){
  'use strict';
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function shown(node){
    if(!node) return false;
    if(node.classList&&node.classList.contains('hidden')) return false;
    /* owfix1231: 隠れた親の中の要素（ow-screen内のow-hud等）を表示中と誤判定しない */
    if(!node.getClientRects||!node.getClientRects().length) return false;
    var s=getComputedStyle(node);
    return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;
  }
  /* title/hub background slideshow from adopted images */
  var bg=document.createElement('div'); bg.id='v2-media-bg'; bg.setAttribute('aria-hidden','true');
  bg.style.cssText='position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity 1.2s ease;background-size:cover;background-position:center 22%';
  document.body.appendChild(bg);
  var images=[], imgIdx=0, bgLoading=false;
  function bgOn(){
    var base=shown(document.getElementById('title-screen'))||shown(document.getElementById('hub-screen'))||shown(document.getElementById('career-hub'));
    if(!base) return false;
    /* bgfix1231: 試合/OW/ストーリー/結果では人物背景を出さない */
    var blockers=['hud-layer','ow-layer','ow-hud','ow-screen','ow-dialog','ow-campaign-modal','ow-explore-hud','ow-dialog-modal','ow-chronicle-modal','ow-cinema-overlay','story-modal','result-modal','result-screen'];
    for(var i=0;i<blockers.length;i++) if(shown(document.getElementById(blockers[i]))) return false;
    return true;
  }
  function cycleBg(force){
    var on=bgOn();
    if(on&&images.length){
      /* owfix1231: 読込済み画像があれば即再表示（OW退出後に背景が戻らない対策） */
      if(!force&&bg.style.backgroundImage){ bg.style.opacity='0.62'; return; }
      if(bgLoading) return; bgLoading=true;
      var src='../v2/media/'+images[imgIdx%images.length]; imgIdx++;
      var pre=new Image();
      pre.onload=function(){ bgLoading=false; if(bgOn()){ bg.style.backgroundImage='url('+src+')'; bg.style.opacity='0.62'; } };
      pre.onerror=function(){ bgLoading=false; };
      pre.src=src;
    } else bg.style.opacity='0';
  }
  function loadGallery(){ fetch('../v2/media/gallery.json').then(function(r){return r.json();}).then(function(m){
    images=m.images||[]; cycleBg(); setInterval(function(){ cycleBg(true); },9000);
    /* bgfix1231: 試合開始で即座に人物背景を消し、ハブ復帰で再表示 */
    setInterval(function(){ var on=bgOn(); if(!on){ if(bg.style.opacity!=='0') bg.style.opacity='0'; } else if(images.length&&bg.style.opacity==='0') cycleBg(); },400);
  }).catch(function(){}); }
  /* ultra1230: 背景画像は起動を邪魔しないようアイドル時に読む */
  if(window.requestIdleCallback) requestIdleCallback(loadGallery,{timeout:6000});
  else setTimeout(loadGallery,2500);
  /* video overlay (intro / story chapter), always skippable */
  var overlay=null, timer=null;
  function closeVideo(){
    if(timer){clearTimeout(timer);timer=null;}
    if(overlay){ try{overlay.querySelector('video').pause();}catch(e){} overlay.remove(); overlay=null; }
  }
  function playVideo(src,label,maxMs){
    closeVideo();
    overlay=document.createElement('div'); overlay.id='v2-media-video';
    overlay.style.cssText='position:fixed;inset:0;z-index:90;background:#000;display:flex;align-items:center;justify-content:center';
    var v=document.createElement('video');
    v.src=src; v.muted=true; v.playsInline=true; v.autoplay=true; v.preload='auto';
    v.setAttribute('playsinline',''); v.setAttribute('aria-label',label);
    v.style.cssText='width:100%;height:100%;object-fit:cover';
    var skip=document.createElement('button'); skip.type='button'; skip.textContent='スキップ ▶';
    skip.style.cssText='position:absolute;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);z-index:2;padding:12px 22px;border-radius:999px;border:2px solid rgba(255,255,255,.85);background:rgba(8,16,36,.72);color:#fff;font-weight:900;font-size:16px;cursor:pointer';
    skip.addEventListener('click',closeVideo);
    v.addEventListener('ended',closeVideo);
    v.addEventListener('error',closeVideo);
    overlay.appendChild(v); overlay.appendChild(skip);
    document.body.appendChild(overlay);
    var p=v.play(); if(p&&p.catch)p.catch(function(){ /* autoplay blocked: keep skip visible, auto-close soon */ timer=setTimeout(closeVideo,2500); });
    timer=setTimeout(closeVideo,maxMs);
  }
  window.__v2PlayMediaVideo=playVideo;
  /* intro once per session, shortly after title appears */
  if(!reduced){
    try{
      if(!sessionStorage.getItem('v2-intro-played')){
        sessionStorage.setItem('v2-intro-played','1');
        setTimeout(function(){
          if(shown(document.getElementById('title-screen'))) playVideo('../v2/media/intro.mp4','イントロ動画',15200);
        },2600);
      }
    }catch(e){}
  }
  /* story chapter video when the story modal opens (rotates story1..6) */
  var storyWas=false, storyCount=0;
  setInterval(function(){
    var on=shown(document.getElementById('story-modal'));
    if(on&&!storyWas&&!reduced){
      storyCount++;
      playVideo('../v2/media/story'+((storyCount-1)%6+1)+'.mp4','ストーリー動画',10800);
    }
    if(!on&&storyWas) closeVideo();
    storyWas=on;
  },600);

  /* ending video when the result screen appears (unique champion cut, <=15s) */
  var resultWas=false;
  setInterval(function(){
    var on=shown(document.getElementById('result-screen'));
    if(on&&!resultWas&&!reduced) playVideo('../v2/media/ending.mp4','エンディング動画',12800);
    if(!on&&resultWas) closeVideo();
    resultWas=on;
  },600);
})();
