/* v3.1.0: SHARED VISUAL, MEDIA-BG SYNC, VOICE CONSOLIDATION & VIDEO ROUTER.
   - Does not alter gameplay logic, judgement, saves, IDs, or N-tap controls.
   - Smooth 60fps: 30fps ambient particle decimation, zero getComputedStyle in hot loops,
     single shared VOICEVOX manifest fetch & unlocked <audio>, instant #v2-media-bg sync. */
(function(){
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(id){ var d=document.createElement('div'); d.id=id; d.setAttribute('aria-hidden','true'); return d; }
  var aurora=el('v2-aurora'), vig=el('v2-vignette'), flash=el('v2-flash'), badge=el('v2-badge');
  badge.textContent='V4';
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

  var COLORS=window.__V2_COLORS||['#facc15','#ffffff','#7dd3fc'];
  var parts=[], MAX=reduced?0:40, ambient=reduced?0:12;
  function spawn(x,y,n,speed,life,size){
    for(var i=0;i<n && parts.length<MAX;i++){
      var a=Math.random()*Math.PI*2, s=(0.3+Math.random()*0.7)*speed;
      parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-speed*0.35,
        life:life*(0.6+Math.random()*0.7),age:0,
        r:size*(0.5+Math.random()),c:COLORS[(Math.random()*COLORS.length)|0]});
    }
  }
  function burst(){ if(reduced) return;
    spawn(W/2,H*0.42,30,3.5,66,2.6);
    flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
  }
  window.__v2Burst=burst;
  window.__v2Spawn=spawn;

  function seedAmbient(){
    for(var i=0;i<ambient;i++) parts.push({x:Math.random()*W,y:Math.random()*H,
      vx:(Math.random()-.5)*.22,vy:-.10-Math.random()*.26,life:1e9,age:0,
      r:.8+Math.random()*1.3,c:COLORS[(Math.random()*COLORS.length)|0],amb:true});
  }
  if(!reduced) seedAmbient();

  var last=performance.now(), slowFrames=0, degraded=false, tick=0;
  function frame(now){
    requestAnimationFrame(frame);
    if(document.hidden) { last=now; return; }
    var dt=now-last; last=now;
    var hasBurst=false;
    for(var bi=0;bi<parts.length;bi++){ if(!parts[bi].amb){ hasBurst=true; break; } }
    tick++;
    if(!hasBurst && tick%2===0) return; /* v3.1.0: 30fps ambient decimation for mobile perf */
    var step=hasBurst?Math.min(2.5,Math.max(1,dt/16.7)):2;
    if(dt>46 && !degraded){ if(++slowFrames>45){ degraded=true; MAX=26; ambient=0;
      parts=parts.filter(function(p){return !p.amb;}).slice(0,MAX); } }
    else if(slowFrames>0) slowFrames--;
    ctx.clearRect(0,0,W,H);
    for(var i=parts.length-1;i>=0;i--){ var p=parts[i]; p.age+=step;
      p.x+=p.vx*step; p.y+=p.vy*step; if(!p.amb) p.vy+=0.045*step;
      if(p.amb){ if(p.y<-4){p.y=H+4;p.x=Math.random()*W;} if(p.x<-4)p.x=W+4; if(p.x>W+4)p.x=-4; }
      else if(p.age>p.life){ parts.splice(i,1); continue; }
      var a=p.amb?0.30:Math.max(0,1-p.age/p.life);
      ctx.globalAlpha=a; ctx.fillStyle=p.c;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.2832); ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  if(!reduced) requestAnimationFrame(frame);

  function cutVisible(node){ return !!node && !node.classList.contains('hidden') && (node.classList.contains('show') || node.childElementCount>0); }
  var cutins=['cutin','cutin-banner','cutin-container'].map(function(id){return document.getElementById(id);}).filter(Boolean);
  var wasCut=false;
  setInterval(function(){ var on=cutins.some(cutVisible);
    if(on&&!wasCut) burst(); wasCut=on; },200);
  ['hud-score-player','hud-score-cpu','score-player','score-cpu'].forEach(function(id){
    var n=document.getElementById(id); if(!n) return;
    new MutationObserver(function(){ if(!reduced) spawn(W/2,H*0.28,14,2.6,50,2.2); })
      .observe(n,{childList:true,characterData:true,subtree:true});
  });
  var lastTrail=0;
  window.addEventListener('pointermove',function(e){
    if(reduced||degraded) return; var t=performance.now();
    if(t-lastTrail<220) return; lastTrail=t;
    spawn(e.clientX,e.clientY,1,0.55,28,1.4);
  },{passive:true});
})();

/* ---- 3D material/lighting polish (visual only, does not fight dynamic pixelRatio) ---- */
(function(){
  var seen=new WeakSet(), tries=0;
  function polish(){
    var scene=window.__v2scene, THREE=window.__v2THREE, renderer=window.__v2renderer;
    if(!scene||!THREE) return;
    if(!scene.__v2lit){ scene.__v2lit=true;
      try{ var hemi=new THREE.HemisphereLight(0xf6fbff,0xc4d9ec,0.58); scene.add(hemi); }catch(e){}
    }
    var maxAniso=renderer&&renderer.capabilities?Math.min(4,renderer.capabilities.getMaxAnisotropy()):4;
    scene.traverse(function(o){
      if(!o.isMesh||seen.has(o)) return; seen.add(o);
      var mats=Array.isArray(o.material)?o.material:[o.material];
      mats.forEach(function(m){ if(!m) return;
        if('envMapIntensity' in m) m.envMapIntensity=Math.min(0.85,(m.envMapIntensity||1)*0.92);
        ['map','normalMap','roughnessMap'].forEach(function(k){
          if(m[k]) m[k].anisotropy=maxAniso; });
      });
    });
  }
  var iv=setInterval(function(){ polish(); if(++tries>3) clearInterval(iv); },3200);
  setTimeout(polish,1400);
  ['hud-score-player','hud-score-cpu','score-player','score-cpu'].forEach(function(id){
    var n=document.getElementById(id); if(!n) return;
    new MutationObserver(function(){ n.classList.remove('v2-pop'); void n.offsetWidth; n.classList.add('v2-pop'); })
      .observe(n,{childList:true,characterData:true,subtree:true});
  });
})();

/* ---- natural scenery: low-poly 3D nature ring (visual only, ~5 draw calls) ---- */
(function(){
  var cfg=window.__V2_NATURE||{}; if(cfg.off) return;
  var done=false, tries=0;
  function build(){
    var scene=window.__v2scene, THREE=window.__v2THREE;
    if(done||!scene||!THREE) return; done=true;
    var g=new THREE.Group(); g.name='v2-nature';
    var skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
      uniforms:{top:{value:new THREE.Color(cfg.skyTop||0x2574d8)},
                mid:{value:new THREE.Color(cfg.skyMid||0xa2d8ff)},
                bot:{value:new THREE.Color(cfg.skyBot||0xfff3db)}},
      vertexShader:'varying vec3 vP; void main(){vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:'uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying vec3 vP;'+
        'void main(){float h=normalize(vP).y; vec3 c=h>0.12?mix(mid,top,smoothstep(0.12,0.65,h)):mix(bot,mid,smoothstep(-0.25,0.12,h)); gl_FragColor=vec4(c,1.0);}'});
    g.add(new THREE.Mesh(new THREE.SphereGeometry(220,24,14),skyMat));
    if(cfg.sea){ var sea=new THREE.Mesh(new THREE.CircleGeometry(210,36),
      new THREE.MeshStandardMaterial({color:cfg.sea,roughness:0.30,metalness:0.06}));
      sea.rotation.x=-Math.PI/2; sea.position.y=cfg.seaY||-6; g.add(sea); }
    var dummy=new THREE.Object3D();
    var mN=cfg.mountains||14;
    var mountains=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,6),
      new THREE.MeshStandardMaterial({color:cfg.mountain||0x4f7196,roughness:1,flatShading:true}),mN);
    for(var i=0;i<mN;i++){ var a=i/mN*Math.PI*2+(i%3)*0.07, r=98+(i%4)*14;
      dummy.position.set(Math.cos(a)*r,(cfg.mountainH||13)/2-4,Math.sin(a)*r);
      dummy.scale.set(20+(i%5)*5,(cfg.mountainH||13)+(i%4)*4,20+(i%3)*6);
      dummy.rotation.set(0,a,0); dummy.updateMatrix(); mountains.setMatrixAt(i,dummy.matrix); }
    g.add(mountains);
    var tN=cfg.trees||48;
    var trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14,0.2,1.4,5),
      new THREE.MeshStandardMaterial({color:0x6a4a2e,roughness:1}),tN);
    var leaves=new THREE.InstancedMesh(new THREE.ConeGeometry(1.15,3.2,7),
      new THREE.MeshStandardMaterial({color:cfg.leaf||0x2e854b,roughness:0.95,flatShading:true}),tN);
    for(var j=0;j<tN;j++){ var ta=j/tN*Math.PI*2+Math.sin(j*7.3)*0.05, tr=(cfg.treeR||46)+(j%5)*3.2;
      var tx=Math.cos(ta)*tr, tz=Math.sin(ta)*tr, s=0.9+(j%4)*0.26;
      dummy.rotation.set(0,ta,0); dummy.scale.set(s,s,s);
      dummy.position.set(tx,0.7*s+(cfg.treeY||0),tz); dummy.updateMatrix(); trunks.setMatrixAt(j,dummy.matrix);
      dummy.position.set(tx,(1.4+1.6)*s+(cfg.treeY||0),tz); dummy.updateMatrix(); leaves.setMatrixAt(j,dummy.matrix); }
    g.add(trunks); g.add(leaves);
    var cN=cfg.clouds||24;
    var clouds=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),
      new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0.90,flatShading:true}),cN);
    for(var k=0;k<cN;k++){ var ca=k/cN*Math.PI*2+Math.sin(k*3.1)*0.2, cr=62+(k%5)*16;
      dummy.position.set(Math.cos(ca)*cr,26+(k%4)*5,Math.sin(ca)*cr);
      dummy.scale.set(6+(k%3)*3,1.6+(k%2)*0.7,3.6+(k%4)); dummy.rotation.set(0,ca,0);
      dummy.updateMatrix(); clouds.setMatrixAt(k,dummy.matrix); }
    var cloudGroup=new THREE.Group(); cloudGroup.add(clouds); g.add(cloudGroup);
    scene.add(g);
    var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduced){ var last=performance.now();
      (function drift(now){ requestAnimationFrame(drift);
        if(document.hidden){last=now;return;}
        cloudGroup.rotation.y+=(now-last)*0.0000045; last=now; })(last); }
  }
  var iv=setInterval(function(){ build(); if(done||++tries>20) clearInterval(iv); },700);
})();

/* ---- v3.1.0: CONSOLIDATED VOICEVOX MANIFEST + SINGLE UNLOCKED AUDIO + BGM DUCK ---- */
(function(){
  var voicePromise=null, voiceLines={}, voiceCredit=null;
  var sharedAudio=document.getElementById('ultra-voice-audio');
  if(!sharedAudio){
    sharedAudio=document.createElement('audio');
    sharedAudio.id='ultra-voice-audio'; sharedAudio.preload='none'; sharedAudio.setAttribute('playsinline','');
    document.body.appendChild(sharedAudio);
  }
  window.__v2SharedVoiceAudio=sharedAudio;
  var unlocked=false;
  function unlock(){
    if(unlocked) return; unlocked=true;
    try{ sharedAudio.muted=true; var p=sharedAudio.play();
      if(p&&p.then) p.then(function(){ sharedAudio.pause(); sharedAudio.muted=false; }).catch(function(){ sharedAudio.muted=false; });
      else sharedAudio.muted=false;
    }catch(e){ sharedAudio.muted=false; }
  }
  window.addEventListener('pointerdown',unlock,{passive:true});
  window.addEventListener('touchstart',unlock,{passive:true});

  function ensureManifest(){
    if(!voicePromise){
      voicePromise=fetch('../v2/voice/manifest.json').then(function(r){return r.json();}).then(function(m){
        voiceLines=(m&&m.lines)||{};
        voiceCredit=(m&&m.credit)||null;
        if(voiceCredit && !document.getElementById('v2-voice-credit')){
          var c=document.createElement('div'); c.id='v2-voice-credit';
          c.textContent=voiceCredit; c.setAttribute('aria-hidden','true');
          c.style.cssText='position:fixed;right:6px;bottom:4px;z-index:60;font-size:9px;color:rgba(255,255,255,.68);pointer-events:none;text-shadow:0 1px 2px #000';
          document.body.appendChild(c);
        }
        return voiceLines;
      }).catch(function(){ voiceLines={}; return voiceLines; });
    }
    return voicePromise;
  }
  window.__v2GetVoiceManifest=ensureManifest;
  if(window.requestIdleCallback) requestIdleCallback(ensureManifest,{timeout:4500});
  else setTimeout(ensureManifest,1400);

  function playLine(text){
    if(!text) return false;
    var f=voiceLines[text];
    if(!f) return false;
    try{
      if(window.__bgmDuck) window.__bgmDuck();
      sharedAudio.pause(); sharedAudio.src='../v2/voice/'+f; sharedAudio.volume=0.96; sharedAudio.muted=false;
      var p=sharedAudio.play(); if(p&&p.catch) p.catch(function(){});
      return true;
    }catch(e){ return false; }
  }
  window.__v2PlayLine=playLine;

  var cutName=document.getElementById('cutin-name');
  if(cutName){ var lastCut='';
    new MutationObserver(function(){ var t=(cutName.textContent||'').trim();
      if(t&&t!==lastCut){ lastCut=t; playLine(t); } })
      .observe(cutName,{childList:true,characterData:true,subtree:true}); }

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
  var engine=null;
  var origSpeak=synth.speak.bind(synth);
  synth.speak=function(utter){
    try{
      var txt=(utter.text||'').trim();
      if(playLine(txt)) return;
      if(engine && engine(txt,{rate:utter.rate,pitch:utter.pitch})) return;
      if(window.__bgmDuck) window.__bgmDuck();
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

/* ---- v3.1.0: INSTANT MEDIA-BG GUARD + MULTI-ENDING SAFE VIDEO ROUTER ---- */
(function(){
  'use strict';
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function shown(node){
    if(!node) return false;
    if(node.classList&&node.classList.contains('hidden')) return false;
    if(!node.getClientRects||!node.getClientRects().length) return false;
    var s=getComputedStyle(node);
    return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;
  }
  var bg=document.createElement('div'); bg.id='v2-media-bg'; bg.setAttribute('aria-hidden','true');
  bg.style.cssText='position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .9s ease;background-size:cover;background-position:center 22%';
  document.body.appendChild(bg);
  var images=[], imgIdx=0, bgLoading=false;
  var BLOCKERS=['hud-layer','ow-layer','ow-hud','ow-screen','ow-dialog','ow-campaign-modal','ow-explore-hud','ow-dialog-modal','ow-chronicle-modal','ow-cinema-overlay','story-modal','result-modal','result-screen','prematch-screen','pause-modal','pause-menu'];
  function bgOn(){
    var base=shown(document.getElementById('title-screen'))||shown(document.getElementById('hub-screen'))||shown(document.getElementById('career-hub'));
    if(!base) return false;
    for(var i=0;i<BLOCKERS.length;i++) if(shown(document.getElementById(BLOCKERS[i]))) return false;
    return true;
  }
  function syncBg(){
    var on=bgOn();
    if(!on){
      bg.classList.add('bg-off');
      bg.style.opacity='0';
    } else {
      bg.classList.remove('bg-off');
      if(images.length){
        if(bg.style.backgroundImage) bg.style.opacity='0.64';
        else cycleBg(true);
      }
    }
  }
  window.__v2SyncMediaBg=syncBg;
  function cycleBg(force){
    var on=bgOn();
    if(on&&images.length){
      bg.classList.remove('bg-off');
      if(!force&&bg.style.backgroundImage){ bg.style.opacity='0.64'; return; }
      if(bgLoading) return; bgLoading=true;
      var src='../v2/media/'+images[imgIdx%images.length]; imgIdx++;
      var pre=new Image();
      pre.onload=function(){ bgLoading=false; if(bgOn()){ bg.classList.remove('bg-off'); bg.style.backgroundImage='url('+src+')'; bg.style.opacity='0.64'; } };
      pre.onerror=function(){ bgLoading=false; };
      pre.src=src;
    } else { bg.classList.add('bg-off'); bg.style.opacity='0'; }
  }
  var syncQueued=false;
  function queueSync(){
    if(syncQueued) return; syncQueued=true;
    requestAnimationFrame(function(){ syncQueued=false; syncBg(); });
  }
  BLOCKERS.forEach(function(id){var el=document.getElementById(id);if(el)new MutationObserver(queueSync).observe(el,{attributes:true,attributeFilter:['class','style','hidden']});});

  function loadGallery(){ fetch('../v2/media/gallery.json').then(function(r){return r.json();}).then(function(m){
    images=m.images||[]; cycleBg(true); setInterval(function(){ cycleBg(true); },9000);
    setInterval(syncBg,900);
  }).catch(function(){}); }
  if(window.requestIdleCallback) requestIdleCallback(loadGallery,{timeout:5500});
  else setTimeout(loadGallery,2200);

  var overlay=null, timer=null;
  function closeVideo(){
    if(timer){clearTimeout(timer);timer=null;}
    if(overlay){ try{overlay.querySelector('video').pause();}catch(e){} overlay.remove(); overlay=null; }
  }
  function playVideo(src,label,maxMs){
    if(!src) return;
    closeVideo();
    overlay=document.createElement('div'); overlay.id='v2-media-video';
    overlay.style.cssText='position:fixed;inset:0;z-index:90;background:#000;display:flex;align-items:center;justify-content:center';
    var v=document.createElement('video');
    v.src=src; v.muted=true; v.playsInline=true; v.autoplay=true; v.preload='auto';
    v.setAttribute('playsinline',''); v.setAttribute('aria-label',label);
    v.style.cssText='width:100%;height:100%;object-fit:cover';
    var skip=document.createElement('button'); skip.type='button'; skip.textContent='スキップ ▶';
    skip.style.cssText='position:absolute;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);z-index:2;padding:12px 22px;border-radius:999px;border:2px solid rgba(255,255,255,.85);background:rgba(8,16,36,.78);color:#fff;font-weight:900;font-size:16px;cursor:pointer';
    skip.addEventListener('click',closeVideo);
    v.addEventListener('ended',closeVideo);
    v.addEventListener('error',closeVideo);
    overlay.appendChild(v); overlay.appendChild(skip);
    document.body.appendChild(overlay);
    var p=v.play(); if(p&&p.catch)p.catch(function(){ timer=setTimeout(closeVideo,2500); });
    timer=setTimeout(closeVideo,maxMs);
  }
  window.__v2PlayMediaVideo=playVideo;

  /* Safe multi-ending router: only plays verified existing files listed in __v2EndingPool
     so unapproved/ungenerated storyboard patterns never trigger 404 requests. */
  window.__v2EndingPool = window.__v2EndingPool || ['ending.mp4'];
  var endingPlayCount = 0;
  window.__v2PickEndingVideo = function(){
    var pool = window.__v2EndingPool;
    if(!Array.isArray(pool) || !pool.length) return null;
    var f = pool[endingPlayCount % pool.length];
    endingPlayCount++;
    return '../v2/media/' + f;
  };

  if(true && !reduced){
    try{
      if(!sessionStorage.getItem('v2-intro-played')){
        sessionStorage.setItem('v2-intro-played','1');
        setTimeout(function(){
          if(shown(document.getElementById('title-screen'))) playVideo('../v2/media/intro.mp4','イントロ動画',14800);
        },2600);
      }
    }catch(e){}
  }
  var storyWas=false, storyCount=0;
  setInterval(function(){
    var on=shown(document.getElementById('story-modal'));
    if(true && on&&!storyWas&&!reduced){
      storyCount++;
      playVideo('../v2/media/story'+((storyCount-1)%6+1)+'.mp4','ストーリー動画',10800);
    }
    if(!on&&storyWas) closeVideo();
    storyWas=on;
  },600);
  var resultWas=false;
  setInterval(function(){
    var on=shown(document.getElementById('result-screen'));
    if(on&&!resultWas&&!reduced){
      var eSrc=window.__v2PickEndingVideo();
      if(eSrc) playVideo(eSrc,'エンディング動画',14800);
    }
    if(!on&&resultWas) closeVideo();
    resultWas=on;
  },600);
})();
