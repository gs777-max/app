/* v3.1.0: SHARED HOLLYWOOD POLISH, RALLY HEAT, CLEAN-HIT FEEDBACK & CONSOLIDATED VOICE LAYER.
   Visual/audio polish only. Does not touch judgement, saves, IDs, or N-tap operation. */
(function(){
'use strict';
var GAME=window.__ULTRA_GAME||'';
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var polished=new WeakSet(), tries=0;
function polish(){
  var scene=window.__v2scene, THREE=window.__v2THREE, renderer=window.__v2renderer;
  if(renderer&&THREE){
    try{
      if(THREE.ACESFilmicToneMapping!==undefined) renderer.toneMapping=THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.14;
      if(renderer.shadowMap) renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    }catch(e){}
  }
  if(!scene||!THREE) return;
  if(!scene.__ultraLit){ scene.__ultraLit=true;
    try{
      var sun=new THREE.DirectionalLight(0xfff4e0,0.62);
      sun.position.set(16,32,14); scene.add(sun);
      var fill=new THREE.HemisphereLight(0xedf7ff,0x9cc0dc,0.38); scene.add(fill);
    }catch(e){}
  }
  scene.traverse(function(o){
    if(!o.isMesh||polished.has(o)) return; polished.add(o);
    var mats=Array.isArray(o.material)?o.material:[o.material];
    mats.forEach(function(m){
      if(!m) return;
      var mn=String(m.name||'');
      if(/EYE|Iris|Highlight|Ball|Shuttle|Glow/i.test(mn)) return;
      if('roughness' in m && m.roughness<0.52) m.roughness=0.58;
      if('metalness' in m && m.metalness>0.28) m.metalness=0.14;
      if('envMapIntensity' in m) m.envMapIntensity=Math.min(0.68,m.envMapIntensity||0.68);
    });
  });
}
var iv=setInterval(function(){ polish(); if(++tries>3) clearInterval(iv); },3400);
setTimeout(polish,1400);

var heat=document.createElement('div');
heat.id='ultra-rally-heat'; heat.setAttribute('aria-hidden','true');
heat.style.cssText='position:fixed;left:50%;top:15%;transform:translateX(-50%) scale(.82);z-index:55;pointer-events:none;'+
 'padding:6px 18px;border-radius:999px;background:linear-gradient(90deg,rgba(220,56,22,.92),rgba(245,158,11,.92));'+
 'color:#fff;font-weight:900;font-size:16px;letter-spacing:.08em;opacity:0;transition:opacity .22s,transform .22s;'+
 'border:1px solid rgba(255,255,255,.55);box-shadow:0 6px 22px rgba(240,100,20,.45);text-shadow:0 1px 3px rgba(0,0,0,.55)';
document.body.appendChild(heat);
var heatTimer=null;
function showHeat(text){
  if(reduced) return;
  heat.textContent=text;
  heat.style.opacity='1'; heat.style.transform='translateX(-50%) scale(1)';
  if(heatTimer) clearTimeout(heatTimer);
  heatTimer=setTimeout(function(){ heat.style.opacity='0';
    heat.style.transform='translateX(-50%) scale(.82)'; },1500);
}
window.__ultraShowHeat=showHeat;
window.__v3ShowCleanHit=function(label){
  if(reduced) return;
  var d=document.createElement('div');
  d.className='v3-clean-badge';
  d.textContent=label||'⚡ クリーンヒット！';
  document.body.appendChild(d);
  setTimeout(function(){ if(d.parentNode) d.remove(); },1200);
  if(window.__v2Spawn) window.__v2Spawn(window.innerWidth/2,window.innerHeight*0.46,16,3.2,40,2.2);
};
['hud-score-player','hud-score-cpu','score-player','score-cpu'].forEach(function(id){
  var n=document.getElementById(id); if(!n) return;
  var last=n.textContent;
  new MutationObserver(function(){
    if(n.textContent!==last){ last=n.textContent;
      showHeat(GAME==='tennis'?'ナイスポイント！':GAME==='badminton'?'熱いラリー決着！':'ナイスラリー！'); }
  }).observe(n,{childList:true,characterData:true,subtree:true});
});

function speakNatural(text){
  if(!text) return;
  var load=window.__v2GetVoiceManifest?window.__v2GetVoiceManifest():Promise.resolve({});
  load.then(function(lines){
    var file=lines&&lines[text];
    var audio=window.__v2SharedVoiceAudio;
    if(file && audio){
      try{
        if(window.__bgmDuck) window.__bgmDuck();
        audio.pause(); audio.src='../v2/voice/'+file; audio.volume=0.96; audio.muted=false;
        var p=audio.play(); if(p&&p.catch) p.catch(function(){ fallback(text); });
        return;
      }catch(e){}
    }
    fallback(text);
  });
}
function fallback(text){
  try{
    if(window.__bgmDuck) window.__bgmDuck();
    if(window.__V2_VOICE_API) window.__V2_VOICE_API.speak(text,{rate:1.03,pitch:1.0});
  }catch(e){}
}
window.__ultraSpeak=speakNatural;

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

var owGrade=document.createElement('div');
owGrade.id='ultra-ow-grade'; owGrade.setAttribute('aria-hidden','true');
owGrade.style.cssText='position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .7s;'+
 'background:linear-gradient(180deg,rgba(110,192,255,.14) 0%,rgba(255,244,208,.06) 46%,rgba(20,70,48,.10) 100%)';
document.body.appendChild(owGrade);
setInterval(function(){
  var ow=null;
  ['ow-explore-hud','ow-screen','openworld-screen','ow-layer','ow-hud'].forEach(function(id){
    if(ow) return; var el=document.getElementById(id); if(!el) return;
    if(!el.classList.contains('hidden')&&el.getClientRects().length) ow=el; });
  owGrade.style.opacity=ow?'1':'0';
},850);
})();

(function(){
'use strict';
var LINES={
 volleyball:'ねえ、今日のコート、すごく気持ちいいね。思いっきり跳んでいこう。',
 badminton:'風のオーブを3つ集めると、鳥居の向こうのボスに挑めるよ。合わせ地点の赤い輪を見て打つと、気持ちよく決まるから試してみて。',
 tennis:'ねえ、合わせ地点の金色リング、見えてる？ 白いリングと重なった瞬間に打つと、すごく気持ちよく決まるよ'};
var chip=document.createElement('div');
chip.id='ultra-ow-greeting'; chip.setAttribute('aria-live','polite');
chip.style.cssText='position:fixed;left:12px;right:12px;z-index:56;pointer-events:none;'+
 'max-width:560px;margin:0 auto;padding:11px 16px;border-radius:16px;background:rgba(8,22,44,.86);color:#fff;'+
 'font-size:14px;line-height:1.52;font-weight:700;opacity:0;transition:opacity .35s;'+
 'box-shadow:0 10px 28px rgba(0,0,0,.35);border:1px solid rgba(250,204,21,.58)';
document.body.appendChild(chip);
var was=false, hideTimer=null;
setInterval(function(){
  var ow=null;
  ['ow-explore-hud','ow-screen','openworld-screen','ow-layer','ow-hud'].forEach(function(id){
    if(ow) return; var el=document.getElementById(id); if(!el) return;
    if(!el.classList.contains('hidden')&&el.getClientRects().length) ow=el; });
  var on=!!ow;
  var dlg=false;
  ['ow-dialog','ow-dialog-modal','ow-cinema-overlay'].forEach(function(id){
    var el=document.getElementById(id); if(!el) return;
    if(!el.classList.contains('hidden')&&el.getClientRects().length) dlg=true; });
  if(dlg&&chip.style.opacity==='1') chip.style.opacity='0';
  if(on&&!was){
    var line=LINES[window.__ULTRA_GAME]||LINES.volleyball;
    var narrow=window.innerWidth<640;
    var bottomPx=window.__ULTRA_GAME==='volleyball'?(narrow?118:104):(narrow?312:186);
    chip.style.bottom='calc(env(safe-area-inset-bottom,0px) + '+bottomPx+'px)';
    chip.textContent=line; if(!dlg) chip.style.opacity='1';
    if(window.__ultraSpeak) window.__ultraSpeak(line);
    if(hideTimer) clearTimeout(hideTimer);
    hideTimer=setTimeout(function(){ chip.style.opacity='0'; },6500);
  }
  if(!on&&was) chip.style.opacity='0';
  was=on;
},900);
})();

(function(){
  var st=document.createElement('style');
  st.textContent=
   ''+
   '#story-portrait-box,#story-portrait-box-2,#ow-cinema-portrait{border-radius:14px;box-shadow:0 10px 26px rgba(0,0,0,.42)}'+
   '#story-modal .story-choice-btn{border-radius:12px}';
  document.head.appendChild(st);
})();

/* owfield1231 + v3.1.0: open-world scenic layer (expanded radii matching v3.1.0 maps) */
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
    if(!el.classList.contains('hidden')&&el.getClientRects().length) found=true; });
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
  function motes(n,color,size,spread,height){
    var pos=new Float32Array(n*3);
    for(i=0;i<n;i++){ a=Math.random()*Math.PI*2; r=Math.sqrt(Math.random())*spread;
      pos[i*3]=Math.cos(a)*r; pos[i*3+1]=0.4+Math.random()*height; pos[i*3+2]=Math.sin(a)*r; }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    var p=new THREE.Points(g,new THREE.PointsMaterial({color:color,size:size,transparent:true,opacity:0.86,depthWrite:false}));
    group.add(p); return p;
  }
  if(GAME==='volleyball'){
    var skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
      uniforms:{top:{value:new THREE.Color(0x1f3d7a)},mid:{value:new THREE.Color(0x4785b8)},bot:{value:new THREE.Color(0xf7cc8f)}},
      vertexShader:'varying vec3 vP; void main(){vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:'uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying vec3 vP;'+
        'void main(){float h=normalize(vP).y; vec3 c=h>0.10?mix(mid,top,smoothstep(0.10,0.62,h)):mix(bot,mid,smoothstep(-0.22,0.10,h)); gl_FragColor=vec4(c,1.0);}'});
    group.add(new THREE.Mesh(new THREE.SphereGeometry(180,24,14),skyMat));
    var moon=new THREE.Mesh(new THREE.CircleGeometry(6.5,32),
      new THREE.MeshBasicMaterial({color:0xfff5dc,fog:false,transparent:true,opacity:0.95}));
    moon.position.set(-48,38,-125); moon.lookAt(0,4,0); group.add(moon);
    var starPos=new Float32Array(380*3);
    for(i=0;i<380;i++){ a=Math.random()*Math.PI*2; var e=0.18+Math.random()*1.25, rr=165;
      starPos[i*3]=Math.cos(a)*Math.cos(e)*rr; starPos[i*3+1]=Math.sin(e)*rr; starPos[i*3+2]=Math.sin(a)*Math.cos(e)*rr; }
    var starGeo=new THREE.BufferGeometry(); starGeo.setAttribute('position',new THREE.BufferAttribute(starPos,3));
    group.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:1.15,sizeAttenuation:false,transparent:true,opacity:0.85,fog:false,depthWrite:false})));
    var mountains=inst(new THREE.ConeGeometry(1,1,6),std(0x34517f,1,{flatShading:true}),24);
    for(i=0;i<24;i++){ a=i/24*Math.PI*2+0.12; r=78+(i%4)*10;
      dummy.position.set(Math.cos(a)*r,5.5,Math.sin(a)*r);
      dummy.scale.set(19+(i%5)*4,18+(i%4)*5,19+(i%3)*5); dummy.rotation.set(0,a,0);
      dummy.updateMatrix(); mountains.setMatrixAt(i,dummy.matrix); }
    var treePts=[];
    for(i=0;i<64;i++){ a=i/64*Math.PI*2+Math.sin(i*5.7)*0.09; r=26+(i%6)*4.8;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<7&&z>-32&&z<24) continue; if(z>8&&Math.abs(x)<12) continue; treePts.push([x,z,0.95+(i%4)*0.24,i%3===0]); }
    var trunks=inst(new THREE.CylinderGeometry(0.14,0.24,2.2,6),std(0x4a3220,1),treePts.length);
    var crowns=inst(new THREE.IcosahedronGeometry(1.32,1),std(0xffffff,0.95,{flatShading:true}),treePts.length);
    var cPink=new THREE.Color(0xf6b2cc), cPine=new THREE.Color(0x2f7d57), cPlum=new THREE.Color(0xd194c1);
    treePts.forEach(function(t,idx){
      dummy.rotation.set(0,idx*1.7,0); dummy.scale.set(t[2],t[2],t[2]);
      dummy.position.set(t[0],1.1*t[2],t[1]); dummy.updateMatrix(); trunks.setMatrixAt(idx,dummy.matrix);
      dummy.position.set(t[0],(2.2+0.95)*t[2],t[1]); dummy.scale.set(t[2],t[2]*0.82,t[2]);
      dummy.updateMatrix(); crowns.setMatrixAt(idx,dummy.matrix);
      crowns.setColorAt(idx,t[3]?cPine:(idx%2?cPink:cPlum)); });
    if(crowns.instanceColor) crowns.instanceColor.needsUpdate=true;
    var lampZ=[]; for(z=18;z>=-26;z-=6) lampZ.push(z);
    var posts=inst(new THREE.CylinderGeometry(0.11,0.15,1.25,7),std(0x8b98a8,0.95),lampZ.length*2);
    var lamps=inst(new THREE.BoxGeometry(0.44,0.44,0.44),std(0xfde68a,0.5,{emissive:0xd97706,emissiveIntensity:1.7}),lampZ.length*2);
    var caps=inst(new THREE.ConeGeometry(0.46,0.32,4),std(0x5b6b7d,0.95),lampZ.length*2);
    lampZ.forEach(function(lz,idx){ [-3.4,3.4].forEach(function(lx,side){
      var k=idx*2+side; dummy.rotation.set(0,Math.PI/4,0); dummy.scale.set(1,1,1);
      dummy.position.set(lx,0.62,lz); dummy.updateMatrix(); posts.setMatrixAt(k,dummy.matrix);
      dummy.position.set(lx,1.48,lz); dummy.updateMatrix(); lamps.setMatrixAt(k,dummy.matrix);
      dummy.position.set(lx,1.86,lz); dummy.updateMatrix(); caps.setMatrixAt(k,dummy.matrix); }); });
    var stones=inst(new THREE.CylinderGeometry(0.42,0.5,0.08,9),std(0x647892,0.95),16);
    for(i=0;i<16;i++){ dummy.rotation.set(0,i*0.6,0); dummy.scale.set(1,1,1);
      dummy.position.set((i%2?0.55:-0.55),0.05,18-i*3); dummy.updateMatrix(); stones.setMatrixAt(i,dummy.matrix); }
    var tufts=inst(new THREE.ConeGeometry(0.27,0.55,6),std(0x3ea87a,1,{flatShading:true}),820);
    var placed=0, guard=0;
    while(placed<820&&guard++<9000){ a=Math.random()*Math.PI*2; r=4+Math.sqrt(Math.random())*46;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<3.2&&z>-28&&z<22) continue;
      if(Math.hypot(x,z+6.5)<4.4) continue;
      var s=0.7+Math.random()*1.1; dummy.rotation.set((Math.random()-0.5)*0.25,Math.random()*3,(Math.random()-0.5)*0.25);
      dummy.scale.set(s,s*0.78,s); dummy.position.set(x,0.21*s,z); dummy.updateMatrix();
      tufts.setMatrixAt(placed++,dummy.matrix); }
    tufts.count=placed;
    [-16.5,16.5].forEach(function(hx){
      var hall=new THREE.Group(); hall.position.set(hx,0,-20); hall.rotation.y=hx<0?0.48:-0.48;
      var walls=new THREE.Mesh(new THREE.BoxGeometry(7.4,3.2,4.8),std(0xeee2cc,0.9));
      walls.position.y=1.6; hall.add(walls);
      var roof=new THREE.Mesh(new THREE.ConeGeometry(4.8,2.2,4),std(0x882e42,0.85,{flatShading:true}));
      roof.rotation.y=Math.PI/4; roof.scale.set(1.26,1,0.86); roof.position.y=4.25; hall.add(roof);
      var winMat=std(0xffdd94,0.4,{emissive:0xd97706,emissiveIntensity:1.25});
      [-2.1,0,2.1].forEach(function(wx){
        var win=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.25),winMat);
        win.position.set(wx,1.65,2.42); hall.add(win); });
      var steps=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.36,1.1),std(0x8b98a8,0.95));
      steps.position.set(0,0.18,2.9); hall.add(steps);
      group.add(hall);
    });
    drift=motes(160,0xffdf94,0.15,44,3.6);
  } else if(GAME==='badminton'){
    var bamboo=inst(new THREE.CylinderGeometry(0.08,0.11,5.2,6),std(0x4ba663,0.9),96);
    for(i=0;i<96;i++){ a=i/96*Math.PI*2+Math.sin(i*3.3)*0.05; r=41.0+(i%3)*0.8;
      dummy.rotation.set((Math.sin(i*7)*0.03),0,(Math.cos(i*5)*0.03));
      var bs=0.9+(i%4)*0.18; dummy.scale.set(bs,bs,bs);
      dummy.position.set(Math.cos(a)*r,2.6*bs,Math.sin(a)*r); dummy.updateMatrix(); bamboo.setMatrixAt(i,dummy.matrix); }
    var flowers=inst(new THREE.IcosahedronGeometry(0.16,0),std(0xffffff,0.8,{flatShading:true}),420);
    var fCols=[new THREE.Color(0xf9a8d4),new THREE.Color(0xfde68a),new THREE.Color(0xffffff),new THREE.Color(0xfca5a5)];
    var fp=0, fg=0;
    while(fp<420&&fg++<6000){ a=Math.random()*Math.PI*2; r=7.5+Math.sqrt(Math.random())*31;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<3.0&&z>-22&&z<-4) continue;
      dummy.rotation.set(0,Math.random()*3,0); dummy.scale.set(1,0.75,1);
      dummy.position.set(x,0.18,z); dummy.updateMatrix(); flowers.setMatrixAt(fp,dummy.matrix);
      flowers.setColorAt(fp,fCols[fp%4]); fp++; }
    flowers.count=fp; if(flowers.instanceColor) flowers.instanceColor.needsUpdate=true;
    drift=motes(140,0xfbcfe8,0.15,38,4.0);
  } else {
    var tFlowers=inst(new THREE.IcosahedronGeometry(0.16,0),std(0xffffff,0.8,{flatShading:true}),420);
    var tCols=[new THREE.Color(0xfde68a),new THREE.Color(0xffffff),new THREE.Color(0xf9a8d4),new THREE.Color(0x93c5fd)];
    var tp=0, tg=0;
    while(tp<420&&tg++<6500){ a=Math.random()*Math.PI*2; r=6+Math.sqrt(Math.random())*36;
      x=Math.cos(a)*r; z=Math.sin(a)*r; if(Math.abs(x)<2.6||Math.abs(z)<2.6) continue;
      dummy.rotation.set(0,Math.random()*3,0); dummy.scale.set(1,0.75,1);
      dummy.position.set(x,0.2,z); dummy.updateMatrix(); tFlowers.setMatrixAt(tp,dummy.matrix);
      tFlowers.setColorAt(tp,tCols[tp%4]); tp++; }
    tFlowers.count=tp; if(tFlowers.instanceColor) tFlowers.instanceColor.needsUpdate=true;
    var puffs=inst(new THREE.SphereGeometry(1,10,8),std(0xffffff,1,{flatShading:true,transparent:true,opacity:0.92}),20);
    for(i=0;i<20;i++){ a=i/20*Math.PI*2+0.3; r=56+(i%4)*10;
      dummy.rotation.set(0,a,0); dummy.scale.set(5.5+(i%3)*2.0,1.3,3.2+(i%2));
      dummy.position.set(Math.cos(a)*r,18+(i%4)*3.0,Math.sin(a)*r); dummy.updateMatrix(); puffs.setMatrixAt(i,dummy.matrix); }
    [[-58,-22,0.7],[60,16,-0.9],[8,-62,0.2],[-42,48,1.1]].forEach(function(b){
      var boat=new THREE.Group(); boat.position.set(b[0],-0.85,b[1]); boat.rotation.y=b[2];
      var hull=new THREE.Mesh(new THREE.BoxGeometry(3.8,0.75,1.25),std(0x8a5a33,0.85));
      hull.position.y=0.38; boat.add(hull);
      var mast=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,4.8,6),std(0x5b3a1e,0.9));
      mast.position.y=2.7; boat.add(mast);
      var sailShape=new THREE.Shape(); sailShape.moveTo(0,0); sailShape.lineTo(0,4.2); sailShape.lineTo(2.5,0.25); sailShape.closePath();
      var sail=new THREE.Mesh(new THREE.ShapeGeometry(sailShape),
        new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85,side:THREE.DoubleSide}));
      sail.position.set(0.08,0.75,0); boat.add(sail);
      group.add(boat);
    });
    drift=motes(130,0xffffff,0.14,42,3.8);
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
