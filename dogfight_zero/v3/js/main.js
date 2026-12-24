import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

window.__DZ_VERSION='3.0.0';
const $=id=>document.getElementById(id);
const canvas=$('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=0.82;
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x2a3560,0.0016);
const camera=new THREE.PerspectiveCamera(58,1,0.1,2000);
camera.position.set(0,7,17);
const composer=new EffectComposer(renderer);
composer.addPass(new RenderPass(scene,camera));
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),0.32,0.6,0.95);
composer.addPass(bloom); composer.addPass(new OutputPass());
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h);composer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}
addEventListener('resize',resize); resize();

scene.add(new THREE.HemisphereLight(0xbfd9ff,0x332211,0.55));
const sun=new THREE.DirectionalLight(0xffd9a0,1.7); sun.position.set(-60,80,-120); scene.add(sun);
new RGBELoader().load('assets/hdri/qwantani_sunset_puresky_1k.hdr',tex=>{
  tex.mapping=THREE.EquirectangularReflectionMapping; scene.environment=tex; scene.background=tex;
  scene.backgroundIntensity=0.38; scene.environmentIntensity=0.55; scene.backgroundBlurriness=0.04;
},undefined,()=>{scene.background=new THREE.Color(0x2a3560);});

// ---- world: cloud sea, mountains, floating islands, ocean ----
function noiseTex(base,spot,n=2600){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 x.fillStyle=base;x.fillRect(0,0,256,256);for(let i=0;i<n;i++){x.fillStyle=spot[i%spot.length];x.globalAlpha=0.12+Math.random()*0.25;
 const r=4+Math.random()*26;x.beginPath();x.ellipse(Math.random()*256,Math.random()*256,r,r*0.45,Math.random()*3,0,7);x.fill();}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
const cloudTex=noiseTex('#dbeafe',['#ffffff','#fde68a','#93c5fd','#fda4af']);
cloudTex.repeat.set(10,10);
const cloudSea=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600,64,64),
 new THREE.MeshStandardMaterial({map:cloudTex,transparent:true,opacity:0.82,roughness:1,metalness:0}));
{const p=cloudSea.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);
 p.setZ(i,Math.sin(x*0.012)*Math.cos(y*0.014)*7+Math.sin(x*0.05+y*0.03)*1.6);}cloudSea.geometry.computeVertexNormals();}
cloudSea.rotation.x=-Math.PI/2; cloudSea.position.y=-26; scene.add(cloudSea);
const ocean=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800),
 new THREE.MeshStandardMaterial({color:0x155e8a,roughness:0.18,metalness:0.55}));
ocean.rotation.x=-Math.PI/2; ocean.position.y=-34; scene.add(ocean);
const rockMat=new THREE.MeshStandardMaterial({color:0x5b6478,roughness:0.95,flatShading:true});
const snowMat=new THREE.MeshStandardMaterial({color:0xf1f5f9,roughness:0.8,flatShading:true});
const grassMat=new THREE.MeshStandardMaterial({color:0x2f9e6e,roughness:0.9,flatShading:true});
for(let i=0;i<26;i++){const a=i/26*Math.PI*2,r=330+Math.random()*190,h=70+Math.random()*130;
 const m=new THREE.Mesh(new THREE.ConeGeometry(55+Math.random()*55,h,7),rockMat);
 m.position.set(Math.cos(a)*r,-30+h/2,Math.sin(a)*r-140);m.rotation.y=Math.random()*3;scene.add(m);
 const s=new THREE.Mesh(new THREE.ConeGeometry(20,h*0.34,7),snowMat);
 s.position.copy(m.position);s.position.y=m.position.y+h*0.34;scene.add(s);}
const islands=[];
for(let i=0;i<22;i++){const g=new THREE.Group();
 const rock=new THREE.Mesh(new THREE.ConeGeometry(9+Math.random()*10,16+Math.random()*14,8),rockMat);
 rock.rotation.x=Math.PI;g.add(rock);
 const top=new THREE.Mesh(new THREE.CylinderGeometry(8+Math.random()*8,6,2.4,9),grassMat);top.position.y=8;g.add(top);
 const cry=new THREE.Mesh(new THREE.OctahedronGeometry(2.4),
  new THREE.MeshStandardMaterial({color:0x67e8f9,emissive:0x0891b2,emissiveIntensity:1.6,roughness:0.15,metalness:0.2}));
 cry.position.y=12;g.add(cry);
 const sx=(Math.random()<0.5?-1:1)*(70+Math.random()*180);g.position.set(sx,-10+Math.random()*26,-160-Math.random()*380);g.scale.setScalar(0.75);
 scene.add(g);islands.push(g);}
// gates
const gates=[];
function spawnGate(x){const g=new THREE.Group();
 const ring=new THREE.Mesh(new THREE.TorusGeometry(6,0.32,10,44),
  new THREE.MeshBasicMaterial({color:0xfbbf24,transparent:true,opacity:0.9}));
 g.add(ring);g.position.set(x,3,-230);scene.add(g);gates.push(g);}

// ---- models ----
const CRAFTS=[
 {id:'fighter',name:'蒼穹戦闘機',icon:'✈️',desc:'高速・高火力の本流機',file:'assets/models/fighter.glb',scale:1.15,rotY:Math.PI,hp:320,speed:1.15,fire:0.16},
 {id:'dragon',name:'黒炎マグマ竜',icon:'🐉',desc:'炎ブレスの伝説竜',file:'assets/models/dragon.glb',scale:1.05,rotY:Math.PI,hp:420,speed:0.95,fire:0.22},
 {id:'kaiju',name:'核炎巨獣',icon:'🦖',desc:'青い背びれの巨獣',file:'assets/models/kaiju.glb',scale:1.0,rotY:Math.PI,hp:520,speed:0.85,fire:0.26}];
const DIFFS=[
 {id:'very_easy',label:'VERY EASY',enemyHp:0.5,bossHp:0.5,damage:0.4,fireInterval:1.6,bulletSpeed:0.7,spawn:1.5,score:0.5},
 {id:'easy',label:'EASY',enemyHp:0.75,bossHp:0.75,damage:0.7,fireInterval:1.25,bulletSpeed:0.85,spawn:1.2,score:0.8},
 {id:'normal',label:'NORMAL',enemyHp:1.15,bossHp:1.12,damage:1.15,fireInterval:0.9,bulletSpeed:1.07,spawn:0.92,score:1.1},
 {id:'hard',label:'HARD',enemyHp:1.4,bossHp:1.4,damage:1.35,fireInterval:0.8,bulletSpeed:1.15,spawn:0.8,score:1.5},
 {id:'very_hard',label:'VERY HARD',enemyHp:1.9,bossHp:1.9,damage:1.8,fireInterval:0.62,bulletSpeed:1.3,spawn:0.62,score:2.0}];
let craftIdx=0,diffIdx=2;
const models={};
const loader=new GLTFLoader();
async function loadModels(){
 for(const c of CRAFTS){const g=await loader.loadAsync(c.file);models[c.id]=g.scene;}
}
function cloneModel(id){const m=models[id].clone(true);const c=CRAFTS.find(x=>x.id===id);
 m.scale.setScalar(c.scale);m.rotation.y=c.rotY;return m;}
let player=null;
function setPlayer(){if(player)scene.remove(player);player=cloneModel(CRAFTS[craftIdx].id);
 player.position.set(0,0,0);scene.add(player);}

// marker texture (red diamond, white edge)
function markerTex(){const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');
 x.translate(48,48);x.rotate(Math.PI/4);x.lineWidth=13;x.strokeStyle='#fff';x.strokeRect(-24,-24,48,48);
 x.lineWidth=8;x.strokeStyle='#ff1e1e';x.strokeRect(-24,-24,48,48);
 x.fillStyle='rgba(255,30,30,.35)';x.fillRect(-24,-24,48,48);return new THREE.CanvasTexture(c);}
const markTex=markerTex();
function addMarker(obj,y=6,scale=6){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:markTex,transparent:true,depthTest:false,depthWrite:false}));
 sp.scale.setScalar(scale);sp.position.y=y;sp.renderOrder=27;obj.add(sp);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(4.2,0.18,8,44),
  new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:0.95,depthTest:false,depthWrite:false}));
 rim.renderOrder=26;obj.add(rim);obj.userData.mark=sp;obj.userData.rim=rim;return obj;}

// ---- audio: natural BGM ----
const BGM={title:['meditation_impromptu','almost_in_f','airship_serenity'],battle:['heroic_age','volatile_reaction','exotic_battle','five_armies'],boss:['clash_defiant','five_armies']};
let audio=null,bgmMode='title',bgmOn=true;
function playBgm(mode){bgmMode=mode;if(!bgmOn)return;
 const list=BGM[mode];const name=list[Math.floor(Math.random()*list.length)];
 if(audio){audio.pause();}
 audio=new Audio(`../bgm/${name}.mp3`);audio.loop=true;audio.volume=0.32;
 audio.play().catch(()=>{});audio.dataset.track=name;}
function radio(who,text){$('radio-who').textContent=who;$('radio-text').textContent=text;
 $('radio').classList.remove('hidden');clearTimeout(radio._t);
 radio._t=setTimeout(()=>$('radio').classList.add('hidden'),4200);
 try{const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=1.02;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
function banner(text,ms=1400){const b=$('banner');b.textContent=text;b.classList.remove('hidden');
 clearTimeout(banner._t);banner._t=setTimeout(()=>b.classList.add('hidden'),ms);}

// ---- game state ----
const G={state:'title',hp:320,maxHp:320,score:0,kills:0,elapsed:0,fireT:0,spawnT:1,gateT:3,
 enemies:[],bullets:[],enemyBullets:[],particles:[],boss:null,bossStarted:false,bossIntro:0,
 target:new THREE.Vector2(0,0),invuln:0,skillCd:[0,0,0,0],shake:0,cr:+(localStorage.getItem('DZ_V3_CR')||9000),
 atk:+(localStorage.getItem('DZ_V3_ATK')||0),def:+(localStorage.getItem('DZ_V3_DEF')||0),pity:+(localStorage.getItem('DZ_V3_PITY')||0)};
window.__dogfightZero=G; window.__DZ_V3=G;
const diff=()=>DIFFS[diffIdx];
function saveMeta(){localStorage.setItem('DZ_V3_CR',G.cr);localStorage.setItem('DZ_V3_ATK',G.atk);
 localStorage.setItem('DZ_V3_DEF',G.def);localStorage.setItem('DZ_V3_PITY',G.pity);}

const bulletGeo=new THREE.SphereGeometry(0.32,12,10);
function fireBullet(from,color=0x38e1ff,scale=1,vel=null){
 const g=new THREE.Group();
 const core=new THREE.Mesh(bulletGeo,new THREE.MeshBasicMaterial({color:0xffffff}));
 core.scale.set(0.7,0.7,3.4);g.add(core);
 const mid=new THREE.Mesh(bulletGeo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.85,blending:THREE.AdditiveBlending,depthWrite:false}));
 mid.scale.set(1.5,1.5,4.6);g.add(mid);g.scale.setScalar(scale);
 g.position.copy(from);scene.add(g);
 G.bullets.push({mesh:g,vel:vel||new THREE.Vector3(0,0,-150),life:2.4});}
function fireEnemyBullet(from,scale=1){
 const g=new THREE.Group();
 const core=new THREE.Mesh(new THREE.SphereGeometry(0.55,14,10),new THREE.MeshBasicMaterial({color:0xfff6d8,depthTest:false}));
 core.scale.set(1,1,1.6);g.add(core);
 const mid=new THREE.Mesh(new THREE.SphereGeometry(1.0,16,12),
  new THREE.MeshBasicMaterial({color:0xff1e1e,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));
 mid.scale.set(1,1,1.6);g.add(mid);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.25,0.3,10,30),new THREE.MeshBasicMaterial({color:0x590000,depthTest:false}));
 g.add(ring);
 const ring2=ring.clone();ring2.rotation.y=Math.PI/2.6;g.add(ring2);
 g.scale.setScalar(2.6*scale);g.traverse(o=>o.renderOrder=30);
 g.position.copy(from);scene.add(g);
 const vel=new THREE.Vector3().subVectors(player.position,from).normalize().multiplyScalar(74*diff().bulletSpeed);
 g.lookAt(from.clone().add(vel));
 G.enemyBullets.push({mesh:g,vel,life:4});}
function explosion(pos,color=0xffa726,n=22,size=1){
 for(let i=0;i<n;i++){const m=new THREE.Mesh(bulletGeo,
  new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.scale.setScalar(size*(0.7+Math.random()));m.position.copy(pos);scene.add(m);
  G.particles.push({mesh:m,vel:new THREE.Vector3((Math.random()-0.5)*36,(Math.random()-0.5)*36,(Math.random()-0.5)*36),life:0.7+Math.random()*0.5});}}
function spawnEnemy(){
 const ids=['fighter','dragon','kaiju'];const id=ids[Math.floor(Math.random()*ids.length)];
 const m=cloneModel(id);m.scale.multiplyScalar(id==='fighter'?1.35:0.95);
 addMarker(m,id==='fighter'?5.4:7,5.2);
 m.position.set((Math.random()-0.5)*40,(Math.random()-0.5)*15+3,-145-Math.random()*35);
 scene.add(m);
 G.enemies.push({mesh:m,hp:34*diff().enemyHp,radius:4.2,speed:(34+Math.random()*14),
  phase:Math.random()*6,shootT:(1.1+Math.random())*diff().fireInterval,id});}
function spawnBoss(){
 const m=cloneModel('kaiju');m.scale.multiplyScalar(2.15);addMarker(m,11,8);
 m.position.set(0,10,-175);scene.add(m);
 G.boss={mesh:m,hp:1500*diff().bossHp,maxHp:1500*diff().bossHp,radius:13,phase:0,shootT:1.2};
 G.bossStarted=false;G.bossIntro=2.6;
 $('boss-name').textContent='伝説の怪獣『核炎巨獣レイガドン』';
 $('boss-hud').classList.remove('hidden');banner('WARNING',1800);
 radio('AWACS','大型反応接近。伝説の存在です、距離を保ってください。');
 playBgm('boss');}
function startGame(){
 const c=CRAFTS[craftIdx];G.maxHp=c.hp+G.def*8;G.hp=G.maxHp;G.score=0;G.kills=0;G.elapsed=0;
 G.spawnT=0.7;G.gateT=2.5;G.boss=null;G.state='playing';
 [...G.enemies,...G.bullets,...G.enemyBullets].forEach(o=>scene.remove(o.mesh));
 G.enemies=[];G.bullets=[];G.enemyBullets=[];
 $('title').classList.add('hidden');$('result').classList.add('hidden');
 $('hud').classList.remove('hidden');$('skills').classList.remove('hidden');
 $('boss-hud').classList.add('hidden');
 $('hud-diff').textContent=`${diff().label} ×${diff().score}`;
 setPlayer();playBgm('battle');
 radio('AWACS','こちら管制。進路良好、敵影接近中。');
 banner('MISSION START',1300);}
function endGame(win){
 G.state='result';$('hud').classList.add('hidden');$('skills').classList.add('hidden');
 $('boss-hud').classList.add('hidden');
 const gain=Math.round((G.kills*150+G.score*0.2+(win?3000:600))*diff().score);
 G.cr+=gain;saveMeta();
 $('result-title').textContent=win?'MISSION CLEAR':'MISSION FAILED';
 $('result-text').textContent=`撃墜 ${G.kills} ／ スコア ${G.score} ／ 獲得 ${gain} CR（所持 ${G.cr} CR）`;
 $('result').classList.remove('hidden');playBgm('title');
 if(win)playMovie('../movie/mission_clear.mp4');}
function damagePlayer(amount){
 if(G.invuln>0||G.state!=='playing')return;
 G.hp-=amount*diff().damage*(1-Math.min(0.5,G.def*0.01));G.invuln=0.85;G.shake=0.7;
 explosion(player.position,0xfb7185,16,0.9);
 if(G.hp<=0){G.hp=0;endGame(false);}}
function useSkill(i){
 if(G.state!=='playing'||G.skillCd[i]>0)return;
 if(i===0){G.skillCd[0]=5;G.invuln=Math.max(G.invuln,1.6);banner('回避ブースト',700);}
 if(i===1){G.skillCd[1]=8;for(let k=-4;k<=4;k++)fireBullet(player.position.clone().add(new THREE.Vector3(k*1.4,0,-2)),0x38e1ff,1.2,new THREE.Vector3(k*13,2,-165));}
 if(i===2){G.skillCd[2]=12;for(let k=0;k<26;k++)setTimeout(()=>G.state==='playing'&&fireBullet(player.position.clone(),0x22d3ee,2.6,new THREE.Vector3((Math.random()-0.5)*8,(Math.random()-0.5)*8,-190)),k*45);banner('かめはめ波',900);}
 if(i===3){G.skillCd[3]=16;explosion(new THREE.Vector3(0,8,-90),0xffffff,70,2.4);
   [...G.enemies].forEach(e=>{explosion(e.mesh.position,0xfde68a,24,1.4);scene.remove(e.mesh);G.kills++;G.score+=300;});
   G.enemies=[];if(G.boss)G.boss.hp-=260;banner('元気玉',1000);}
}

// ---- UI ----
const craftsEl=$('crafts');
CRAFTS.forEach((c,i)=>{const d=document.createElement('div');d.className='craft'+(i===0?' sel':'');
 d.innerHTML=`<div class="ic">${c.icon}</div><b>${c.name}</b><small>${c.desc}<br>HP ${c.hp}</small>`;
 d.onclick=()=>{craftIdx=i;[...craftsEl.children].forEach((e,j)=>e.classList.toggle('sel',j===i));setPlayer();};
 craftsEl.appendChild(d);});
const diffsEl=$('diffs');
DIFFS.forEach((d,i)=>{const b=document.createElement('button');b.textContent=d.label;
 if(i===diffIdx)b.classList.add('sel');
 b.onclick=()=>{diffIdx=i;[...diffsEl.children].forEach((e,j)=>e.classList.toggle('sel',j===i));};
 diffsEl.appendChild(b);});
$('btn-sortie').onclick=()=>{playMovie('../movie/mission_start.mp4',startGame);};
$('btn-again').onclick=startGame;
$('btn-home').onclick=()=>{$('result').classList.add('hidden');$('title').classList.remove('hidden');G.state='title';};
$('btn-pause').onclick=()=>{if(G.state==='playing'){G.state='paused';banner('PAUSED',900);}else if(G.state==='paused')G.state='playing';};
document.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>useSkill(+b.dataset.skill));
$('btn-bgm').onclick=e=>{bgmOn=!bgmOn;e.target.textContent=bgmOn?'BGM: 自然音源':'BGM: OFF';
 if(bgmOn)playBgm(bgmMode);else if(audio)audio.pause();};
function playMovie(src,after){
 const v=$('movie'),sk=$('movie-skip');v.src=src;v.classList.remove('hidden');sk.classList.remove('hidden');
 let done=false;const finish=()=>{if(done)return;done=true;v.pause();v.classList.add('hidden');sk.classList.add('hidden');after&&after();};
 sk.onclick=finish;v.onended=finish;v.onerror=finish;
 v.play().catch(()=>{v.muted=true;v.play().catch(finish);});
 setTimeout(()=>{if(!done&&v.readyState<2)finish();},6000);}
$('btn-trailer').onclick=()=>playMovie('../movie/trailer.mp4');

// ---- gacha ----
const ITEMS=[
 {r:'LR',n:'蒼穹の心臓',atk:26,def:18},{r:'UR',n:'龍炎コア',atk:18,def:10},
 {r:'SSR',n:'超電磁レールガン',atk:12,def:4},{r:'SR',n:'装甲プレート',atk:3,def:9},
 {r:'R',n:'強化素材',atk:2,def:2}];
function updateGacha(){$('gacha-cr').textContent=`所持 ${G.cr} CR ／ 天井 ${G.pity}/50 ／ 現在 ATK+${G.atk} DEF+${G.def}`;}
$('btn-gacha').onclick=()=>{updateGacha();$('gacha').classList.remove('hidden');};
$('btn-gacha-close').onclick=()=>$('gacha').classList.add('hidden');
function pull(count){
 const cost=count===1?800:7200;
 if(G.cr<cost){$('gacha-result').textContent='CRが足りません。出撃して稼いでください。';return;}
 G.cr-=cost;const reels=[$('reel0'),$('reel1'),$('reel2')];
 reels.forEach(r=>r.classList.add('spin'));
 const icons=['✈','🐉','🦖','★','◆','🔥'];let tick=0;
 const iv=setInterval(()=>{reels.forEach(r=>r.textContent=icons[Math.floor(Math.random()*icons.length)]);tick++;},90);
 let best=ITEMS[4];const got=[];
 for(let i=0;i<count;i++){G.pity++;const roll=Math.random()*100;let item;
   if(G.pity>=50||roll<0.7)item=ITEMS[0];else if(roll<3)item=ITEMS[1];
   else if(roll<10||(count===10&&i===9&&got.every(g=>g.r==='R'||g.r==='SR')))item=ITEMS[2];
   else if(roll<40)item=ITEMS[3];else item=ITEMS[4];
   if(item.r==='LR'||item.r==='UR')G.pity=0;
   got.push(item);if(ITEMS.indexOf(item)<ITEMS.indexOf(best))best=item;}
 setTimeout(()=>{clearInterval(iv);reels.forEach((r,i)=>{r.classList.remove('spin');
   r.textContent=i===1?best.r:'★';});
   const before={atk:G.atk,def:G.def};
   got.forEach(it=>{G.atk+=it.atk;G.def+=it.def;});saveMeta();updateGacha();
   $('gacha-result').innerHTML=`🎉 <b>${best.r}「${best.n}」</b> 確定！（${count}連）<br>`+
    `装備すると ATK +${before.atk} → +${G.atk}（+${G.atk-before.atk}）／ DEF +${before.def} → +${G.def}（+${G.def-before.def}）`;
   banner(best.r==='LR'||best.r==='UR'?'大当たり！':'GET!',1100);
 },1500);}
$('btn-pull1').onclick=()=>pull(1);$('btn-pull10').onclick=()=>pull(10);

// ---- input ----
let pointer=null;
canvas.addEventListener('pointerdown',e=>pointer={x:e.clientX,y:e.clientY});
addEventListener('pointermove',e=>{if(!pointer)return;
 G.target.x=THREE.MathUtils.clamp(G.target.x+(e.clientX-pointer.x)*0.045,-22,22);
 G.target.y=THREE.MathUtils.clamp(G.target.y-(e.clientY-pointer.y)*0.045,-9,13);
 pointer={x:e.clientX,y:e.clientY};});
addEventListener('pointerup',()=>pointer=null);

// ---- main loop ----
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),0.05);const t=clock.elapsedTime;
 cloudTex.offset.y+=dt*0.008;
 islands.forEach((g,i)=>{g.position.y+=Math.sin(t*0.5+i)*dt*0.7;g.rotation.y+=dt*0.02;});
 if(player&&G.state==='title'){player.rotation.y=Math.PI+Math.sin(t*0.6)*0.35;
   player.position.y=Math.sin(t*1.3)*0.5;camera.position.lerp(new THREE.Vector3(7,3.4,15),0.04);
   camera.lookAt(0,0.6,0);}
 if(G.state==='playing'){
   G.elapsed+=dt;G.invuln=Math.max(0,G.invuln-dt);G.shake=Math.max(0,G.shake-dt*1.6);
   G.skillCd=G.skillCd.map(v=>Math.max(0,v-dt));
   player.position.x+=(G.target.x-player.position.x)*Math.min(1,dt*7);
   player.position.y+=(G.target.y-player.position.y)*Math.min(1,dt*7);
   player.rotation.z=-(G.target.x-player.position.x)*0.045;
   player.rotation.y=Math.PI-(G.target.x-player.position.x)*0.012;
   camera.position.lerp(new THREE.Vector3(player.position.x*0.55,7+player.position.y*0.35,17),Math.min(1,dt*4));
   camera.lookAt(player.position.x*0.7,2.5,-60);
   if(G.shake>0)camera.position.y+=(Math.random()-0.5)*G.shake;
   // fire
   G.fireT-=dt;
   const bossWait=G.boss&&!G.bossStarted;
   if(G.fireT<=0&&!bossWait){G.fireT=CRAFTS[craftIdx].fire;
     fireBullet(player.position.clone().add(new THREE.Vector3(-1.2,0,-2)),craftIdx===1?0xff7a1a:0x38e1ff,1);
     fireBullet(player.position.clone().add(new THREE.Vector3(1.2,0,-2)),craftIdx===1?0xff7a1a:0x38e1ff,1);}
   // spawn
   if(!G.boss){G.spawnT-=dt;
     if(G.spawnT<=0){G.spawnT=1.05*diff().spawn;spawnEnemy();}
     G.gateT-=dt;if(G.gateT<=0){G.gateT=5.4;spawnGate(Math.random()<0.5?-11:11);}
     if(G.kills>=8&&!G._bossSpawned){G._bossSpawned=true;spawnBoss();}}
   if(G.boss&&!G.bossStarted){G.bossIntro-=dt;
     if(G.bossIntro<=0){G.bossStarted=true;banner('BATTLE START',1100);}}
   // enemies
   for(let i=G.enemies.length-1;i>=0;i--){const e=G.enemies[i];e.phase+=dt*2;
     e.mesh.position.z+=e.speed*dt;e.mesh.position.x+=Math.sin(e.phase)*8*dt;
     if(e.mesh.userData.mark)e.mesh.userData.mark.scale.setScalar(5.2*(1+Math.sin(t*6+e.phase)*0.14));
     if(e.mesh.userData.rim)e.mesh.userData.rim.lookAt(camera.position);
     e.shootT-=dt;
     if(e.shootT<=0&&e.mesh.position.z<-25&&e.mesh.position.z>-165&&!bossWait){
       e.shootT=2.0*diff().fireInterval;fireEnemyBullet(e.mesh.position.clone(),0.95);}
     if(e.mesh.position.z>26){scene.remove(e.mesh);G.enemies.splice(i,1);}}
   // boss
   if(G.boss){const b=G.boss;b.phase+=dt;
     b.mesh.position.x=Math.sin(b.phase*0.55)*13;
     b.mesh.position.y=10+Math.sin(b.phase*1.2)*2.6;
     b.mesh.position.z+=((-175)-b.mesh.position.z)*Math.min(1,dt*1.4);
     if(b.mesh.userData.rim)b.mesh.userData.rim.lookAt(camera.position);
     if(b.mesh.userData.mark)b.mesh.userData.mark.scale.setScalar(8*(1+Math.sin(t*5)*0.12));
     $('boss-dist').textContent=`DIST ${Math.round(b.mesh.position.distanceTo(player.position))}m`;
     $('boss-hp').style.width=Math.max(0,b.hp/b.maxHp*100)+'%';
     if(G.bossStarted){b.shootT-=dt;
       if(b.shootT<=0){b.shootT=1.05*diff().fireInterval;
         [-9,0,9].forEach(off=>fireEnemyBullet(b.mesh.position.clone().add(new THREE.Vector3(off,-2,4)),1.25));}}}
   // bullets
   for(let i=G.bullets.length-1;i>=0;i--){const b=G.bullets[i];
     b.mesh.position.addScaledVector(b.vel,dt);b.life-=dt;let hit=false;
     for(let j=G.enemies.length-1;j>=0;j--){const e=G.enemies[j];
       if(b.mesh.position.distanceTo(e.mesh.position)<e.radius+1.6){hit=true;
         e.hp-=12+G.atk*0.35;explosion(b.mesh.position,0xfde68a,8,0.8);
         if(e.hp<=0){explosion(e.mesh.position,0xffa726,30,1.5);scene.remove(e.mesh);
           G.enemies.splice(j,1);G.kills++;G.score+=Math.round(150*diff().score);}break;}}
     if(!hit&&G.boss&&G.bossStarted&&b.mesh.position.distanceTo(G.boss.mesh.position)<G.boss.radius+2){
       hit=true;G.boss.hp-=12+G.atk*0.35;explosion(b.mesh.position,0xfde68a,10,1);
       if(G.boss.hp<=0){explosion(G.boss.mesh.position,0xffffff,90,2.6);
         scene.remove(G.boss.mesh);G.boss=null;$('boss-hud').classList.add('hidden');
         radio('AWACS','伝説の怪獣を撃破！この空は、我々のものだ。');endGame(true);}}
     if(hit||b.life<=0||b.mesh.position.z<-320){scene.remove(b.mesh);G.bullets.splice(i,1);}}
   for(let i=G.enemyBullets.length-1;i>=0;i--){const b=G.enemyBullets[i];
     b.mesh.position.addScaledVector(b.vel,dt);b.life-=dt;
     b.mesh.rotation.z+=dt*7;
     if(b.mesh.position.distanceTo(player.position)<3.4){scene.remove(b.mesh);G.enemyBullets.splice(i,1);damagePlayer(26);continue;}
     if(b.life<=0||b.mesh.position.z>30){scene.remove(b.mesh);G.enemyBullets.splice(i,1);}}
   for(let i=gates.length-1;i>=0;i--){const g=gates[i];g.position.z+=42*dt;g.rotation.z+=dt*0.8;
     if(Math.abs(g.position.z-player.position.z)<3&&Math.abs(g.position.x-player.position.x)<6){
       G.score+=500;banner('+500',700);scene.remove(g);gates.splice(i,1);continue;}
     if(g.position.z>30){scene.remove(g);gates.splice(i,1);}}
   $('hud-hp').style.width=Math.max(0,G.hp/G.maxHp*100)+'%';
   $('hud-score').textContent=`SCORE ${G.score} ／ 撃墜 ${G.kills}`;
 }
 for(let i=G.particles.length-1;i>=0;i--){const p=G.particles[i];
   p.mesh.position.addScaledVector(p.vel,dt);p.life-=dt;
   p.mesh.material.opacity=Math.max(0,p.life);
   if(p.life<=0){scene.remove(p.mesh);G.particles.splice(i,1);}}
 composer.render();
}
loadModels().then(()=>{setPlayer();$('loading').classList.add('hidden');animate();
 if(!localStorage.getItem('DZ_V3_TRAILER_SEEN')){localStorage.setItem('DZ_V3_TRAILER_SEEN','1');
   playMovie('../movie/trailer.mp4');}
}).catch(err=>{$('loading').textContent='読み込み失敗: '+err.message;console.error(err);});
