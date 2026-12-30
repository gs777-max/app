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
  fetch('./voice/manifest.json').then(function(r){return r.json();})
    .then(function(m){ manifest=m.lines||{}; cb(manifest); })
    .catch(function(){ manifest={}; cb(manifest); });
}
function speakNatural(text){
  if(!text) return;
  loadManifest(function(lines){
    var file=lines[text];
    if(file){
      try{
        shared.pause(); shared.src='./voice/'+file; shared.volume=0.96; shared.muted=false;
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
    '#ow-dialogue-text,#ow-cinema-text,#story-text,#story-body,#dialogue-text,.ow-dialogue-text');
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
  var ow=document.getElementById('ow-screen')||document.getElementById('openworld-screen')||
         document.getElementById('ow-hud')||document.getElementById('ow-cinema-overlay');
  var on=false;
  if(ow){ var s=getComputedStyle(ow);
    on=s.display!=='none'&&s.visibility!=='hidden'&&!ow.classList.contains('hidden'); }
  owGrade.style.opacity=on?'1':'0';
},900);
})();
