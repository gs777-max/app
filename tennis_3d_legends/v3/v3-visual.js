/* V3 VISUAL + PERFORMANCE layer (2027-01-01).
   Visual only: Blender-generated PBR ground textures, environment lighting,
   material realism pass, nature-ring detail upgrade, dynamic resolution.
   Does not touch game logic, judgement, saves, IDs, or input. */
(function(){
'use strict';
var cfg=window.__V3VISUAL||{};
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var seen=new WeakSet(), texCache={}, envDone=false, natureDone=false;
function loadTex(name,rx,ry){
  var key=name+'@'+rx+'x'+ry;
  if(texCache[key]) return texCache[key];
  var THREE=window.__v2THREE; if(!THREE) return null;
  var t=new THREE.TextureLoader().load('./assets3/'+name);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;
  if('colorSpace' in t) t.colorSpace=THREE.SRGBColorSpace;
  var rd=window.__v2renderer;
  t.anisotropy=rd&&rd.capabilities?Math.min(8,rd.capabilities.getMaxAnisotropy()):4;
  t.repeat.set(rx,ry);
  texCache[key]=t; return t;
}
function pickTexture(c,w){
  var r=c.r,g=c.g,b=c.b,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
  if(mx-mn<0.09) return (mx>0.18&&mx<0.92)?'tex_stone.webp':null;
  if(g>=r&&g>=b) return (cfg.greenCourt&&w<34)?cfg.greenCourt:'tex_grass.webp';
  if(b>r&&b>=g) return cfg.blueCourt||'tex_stone.webp';
  if(r>g&&g>=b) return (r-b<0.22)?'tex_stone.webp':(cfg.warmCourt||'tex_wood.webp');
  return null;
}
function groundPass(scene,THREE){
  var tmp=new THREE.Vector3();
  scene.traverse(function(o){
    if(!o.isMesh||seen.has(o)) return;
    var geo=o.geometry, p=geo&&geo.parameters;
    if(!p||!((p.width>=7)||(p.radius>=4)||(p.radiusTop>=5&&p.height<=1.2))) return;
    for(var par=o.parent;par;par=par.parent){ if(par.name==='v2-nature') return; }
    var depth=(p.depth!==undefined?p.depth:(p.height||0));
    if(p.radius!==undefined&&p.radius>70) return;
    if(depth<4&&p.radius===undefined) return;
    if(p.depth!==undefined&&p.height>1.2) return; /* tall box = wall, not ground */
    o.getWorldPosition(tmp);
    if(tmp.y>2.6||tmp.y<-8) return;
    var mats=Array.isArray(o.material)?o.material:[o.material];
    var m=mats[0]; if(!m||!m.color) return;
    if(m.map){ var gt=o.geometry.type;
      var canvasMap=m.map.image&&!m.map.image.src;
      if(!canvasMap||(gt!=='CircleGeometry'&&gt!=='CylinderGeometry')) return; }
    if(m.transparent&&m.opacity<0.9) return;
    var name=pickTexture(m.color,p.width||(p.radius||p.radiusTop)*2); if(!name) return;
    seen.add(o);
    var nm=m.clone();
    var rx=Math.max(1,Math.min(12,Math.round((p.width||(p.radius||p.radiusTop)*2)/7)));
    var ry=Math.max(1,Math.min(12,Math.round(((p.radius||p.radiusTop)?(p.radius||p.radiusTop)*2:depth)/7)));
    var tex=loadTex(name,rx,ry);
    nm.map=tex;
    nm.color=m.color.clone().lerp(new THREE.Color(0xffffff),0.62);
    if('roughness' in nm) nm.roughness=Math.max(nm.roughness||0.8,0.72);
    if('envMapIntensity' in nm) nm.envMapIntensity=0.35;
    nm.needsUpdate=true;
    o.material=Array.isArray(o.material)?[nm].concat(mats.slice(1)):nm;
    o.receiveShadow=true;
  });
}
function materialPass(scene){
  scene.traverse(function(o){
    if(!o.isMesh||seen.has(o)) return;
    var mats=Array.isArray(o.material)?o.material:[o.material];
    mats.forEach(function(m){
      if(!m||m.__v3mat) return; m.__v3mat=true;
      if(m.isMeshStandardMaterial||m.isMeshPhysicalMaterial){
        if(m.roughness!==undefined&&m.roughness<0.32&&!m.metalness) m.roughness=0.38;
        if(m.envMapIntensity!==undefined) m.envMapIntensity=Math.min(m.envMapIntensity||1,0.65);
      }
    });
    if(o.isSkinnedMesh){
      mats.forEach(function(m){ if(m&&'roughness' in m) m.roughness=Math.max(m.roughness||0.5,0.52);
        if(m&&'envMapIntensity' in m) m.envMapIntensity=0.45; });
    }
  });
}
function envPass(scene,THREE,renderer){
  if(envDone||scene.environment) { envDone=true; return; }
  try{
    var cv=document.createElement('canvas'); cv.width=256; cv.height=128;
    var x=cv.getContext('2d'), gr=x.createLinearGradient(0,0,0,128);
    gr.addColorStop(0,'#7db8f0'); gr.addColorStop(0.45,'#cfe8ff');
    gr.addColorStop(0.55,'#fff0d8'); gr.addColorStop(0.75,'#9a8a76'); gr.addColorStop(1,'#5c5248');
    x.fillStyle=gr; x.fillRect(0,0,256,128);
    var sun=x.createRadialGradient(190,38,2,190,38,42);
    sun.addColorStop(0,'rgba(255,252,235,1)'); sun.addColorStop(0.25,'rgba(255,240,200,0.75)');
    sun.addColorStop(1,'rgba(255,240,200,0)');
    x.fillStyle=sun; x.fillRect(0,0,256,128);
    var tex=new THREE.CanvasTexture(cv);
    tex.mapping=THREE.EquirectangularReflectionMapping;
    if('colorSpace' in tex) tex.colorSpace=THREE.SRGBColorSpace;
    var pm=new THREE.PMREMGenerator(renderer);
    scene.environment=pm.fromEquirectangular(tex).texture;
    tex.dispose(); pm.dispose(); envDone=true;
  }catch(e){ envDone=true; }
}
function naturePass(scene,THREE){
  if(natureDone) return;
  var g=scene.getObjectByName&&scene.getObjectByName('v2-nature');
  if(!g) return; natureDone=true;
  try{
    var inst=[]; g.traverse(function(o){ if(o.isInstancedMesh) inst.push(o); });
    var col=new THREE.Color();
    inst.forEach(function(o){
      var type=o.geometry&&o.geometry.type;
      if(type==='ConeGeometry'&&o.count>=40){ /* tree canopies: rounded, varied */
        o.geometry=new THREE.IcosahedronGeometry(1.45,1);
        o.material=o.material.clone(); o.material.flatShading=true; o.material.roughness=0.95;
        for(var i=0;i<o.count;i++){ col.setHSL(0.33+((i*37)%10)*0.008,0.5,0.26+((i*53)%10)*0.016);
          o.setColorAt(i,col); }
        if(o.instanceColor) o.instanceColor.needsUpdate=true;
      }else if(type==='ConeGeometry'){ /* mountains: smoother + snow cap vertex colours */
        var geo=new THREE.ConeGeometry(1,1,26,4);
        var pos=geo.attributes.position, cols=[];
        for(var j=0;j<pos.count;j++){ var y=pos.getY(j)+0.5;
          var c=y>0.78?new THREE.Color(0xf4f8ff):new THREE.Color(0xffffff).multiplyScalar(0.72+y*0.28);
          cols.push(c.r,c.g,c.b); }
        geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
        o.geometry=geo; o.material=o.material.clone();
        o.material.vertexColors=true; o.material.flatShading=false;
      }else if(type==='SphereGeometry'){ /* clouds: soft */
        o.material=o.material.clone(); o.material.flatShading=false; o.material.opacity=0.82;
      }
    });
  }catch(e){}
}
function scan(){
  var scene=window.__v2scene, THREE=window.__v2THREE, renderer=window.__v2renderer;
  if(!scene||!THREE||!renderer) return;
  try{ envPass(scene,THREE,renderer); }catch(e){}
  try{ groundPass(scene,THREE); }catch(e){}
  try{ materialPass(scene); }catch(e){}
  try{ naturePass(scene,THREE); }catch(e){}
}
/* start after first paint so textures never block startup */
function start(){ scan(); setInterval(scan,4000); }
if(document.readyState==='complete') setTimeout(start,600);
else window.addEventListener('load',function(){ setTimeout(start,600); });
/* Dynamic resolution: keep frame rate smooth on weak devices, sharper on strong.
   Only lowers below the game's own setting when frames are slow, restores after. */
(function(){
  if(reduced) return;
  var ema=16, last=performance.now(), cool=0, base=null;
  function frame(now){
    requestAnimationFrame(frame);
    var dt=now-last; last=now;
    if(document.hidden||dt>250) return;
    ema=ema*0.92+Math.min(dt,80)*0.08;
    if(now<cool) return;
    var rd=window.__v2renderer; if(!rd||!rd.getPixelRatio) return;
    var cur=rd.getPixelRatio();
    if(base===null) base=Math.min(cur,1.75);
    if(ema>30&&cur>1.0){ rd.setPixelRatio(Math.max(1.0,cur-0.25)); cool=now+2500; ema=18; }
    else if(ema<15.5&&cur<base){ rd.setPixelRatio(Math.min(base,cur+0.25)); cool=now+4000; }
  }
  requestAnimationFrame(frame);
})();
})();
