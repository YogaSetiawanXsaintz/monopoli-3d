import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {B} from './models.js';
import {model,kid,HERO,house} from './more.js';
import {TILES,GROUPS,COLORS,CHARS} from './data.js';
import {custom} from './aset.js';
const GD='#ffc93c';const N=TILES.length,TAU=Math.PI*2,V=(x,y,z)=>new THREE.Vector3(x,y,z);
let R,S,cam,cv,sun,hemi,flagImg,mat,cw=1,ch=1,T=0,fast=1;
const anims=new Set();
export const tween=(ms,f)=>new Promise(r=>anims.add({t:0,d:ms/fast,f,r}));export const sleep=ms=>tween(ms,()=>{});
let seed=5;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
// ---------- mutu gambar: 0 ringan, 1 sedang, 2 bagus ----------
// bahan ringan (Lambert) dipakai di HP; bahan bagus (Standard + pantulan) di komputer
let Q=1,PR=1;const lam=new Map,std=new Map,conv=m=>{if(Array.isArray(m))return m.map(conv);if(Q>1)return std.get(m)||m;if(!m.isMeshStandardMaterial)return m;let l=lam.get(m);if(!l){l=new THREE.MeshLambertMaterial({color:m.color,map:m.map,vertexColors:m.vertexColors,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,side:m.side,emissive:m.emissive,emissiveMap:m.emissiveMap,emissiveIntensity:m.emissiveIntensity});lam.set(m,l);std.set(l,m)}return l};
const paint=o=>{o.traverse(x=>{if(x.isMesh)x.material=conv(x.material)});return o};
const dirty=()=>{if(R)R.shadowMap.needsUpdate=true};
const light=()=>{hemi.intensity=Q>1?C1.hemi[2]:2.7;hemi.groundColor.set(Q>1?C1.hemi[1]:'#dfe3da');sun.intensity=Q>1?C1.sun[1]:2.2};
export const quality=()=>Q;
export function setQuality(q,first){Q=q;PR=[1,1.3,1.6][q];const s=q?2048:1024;if(sun.shadow.mapSize.x!=s){sun.shadow.mapSize.set(s,s);sun.shadow.map?.dispose();sun.shadow.map=null}if(!first){mat=conv(std.get(mat)||mat);paint(S);light();for(const k in shots)delete shots[k];resize();dirty()}}
// ukuran gambar diturunkan sedikit demi sedikit kalau HP tetap kewalahan
export function lessPixels(){if(PR<=.7)return false;PR=Math.max(.7,PR-.15);resize();return true}
export const quiet=()=>!anims.size&&follow!='menu'&&C.p.distanceToSquared(Gc.p)<.002&&C.l.distanceToSquared(Gc.l)<.002;
const mesh=(b,sh=true)=>{const m=new THREE.Mesh(b.geo?b.geo():b,mat);m.castShadow=sh;m.receiveShadow=true;return m};
const fit=(g,t,x,y,w,s,f)=>{do g.font=f.replace('$',s);while(g.measureText(t).width>w&&(s-=2)>14);g.fillText(t,x,y)};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const sky=(...s)=>tex(4,256,g=>{const q=g.createLinearGradient(0,0,0,256);s.forEach(([o,c])=>q.addColorStop(o,c));g.fillStyle=q;g.fillRect(0,0,4,256)});
const KC={start:'#ff4f45',jail:'#4b4470',fest:'#ff4f9a',gojail:'#27337a',fund:'#0f8f86',chance:'#ff9d1a'};
const TF='$px "Lilita One",system-ui,sans-serif',F2='800 $px "Baloo 2",system-ui,sans-serif';
let labC,labT;
export function labels(l){const g=labC.getContext('2d');g.textAlign='center';g.textBaseline='middle';TILES.forEach((t,i)=>{const x=i%6*512,y=(i/6|0)*256;g.save();g.translate(x,y);g.beginPath();g.rect(0,0,512,256);g.clip();
 if(t.k=='land'){g.fillStyle='#fffdf7';g.fillRect(0,0,512,256);g.fillStyle=GROUPS[t.g][0];g.fillRect(0,0,512,34);g.drawImage(flagImg,t.flag%7*180,(t.flag/7|0)*120,180,120,24,150,126,84);g.strokeStyle='#c9c2d6';g.lineWidth=3;g.strokeRect(24,150,126,84);g.fillStyle='#262145';fit(g,t.n[l],256,92,476,88,TF);fit(g,'$'+t.price,330,194,330,76,F2)}
 else{g.fillStyle=KC[t.k];g.fillRect(0,0,512,256);g.fillStyle=t.k=='chance'?'#2b1640':'#fff';fit(g,t.n[0].toUpperCase(),256,98,474,92,TF);fit(g,t.n[1],256,192,464,60,F2)}g.restore()});labT.needsUpdate=true}
// jarak petak seragam di sepanjang jalur
function walk(f,w,d,n){const p=[f(0)];let a=0;const step=1/6000;for(let i=1;i<n;i++){const q=p[i-1];let g;do{a+=step;g=f(a)}while(Math.max(Math.abs(g[0]-q[0])/w,Math.abs(g[1]-q[1])/d)<1&&a<1.3);p.push(g)}p.end=a;return p}
function closed(f,w,d){let lo=.3,hi=3,p;for(let k=0;k<22;k++){const s=(lo+hi)/2;p=walk(t=>{const q=f(t);return[q[0]*s,q[1]*s]},w,d,N+1);if(p.end<1)hi=s;else lo=s;p.s=s}p.pop();return p}
const tree=(b,x,y,z,s=1,c='#43b851')=>b.cyl(.1*s,.13*s,.6*s,'#8a5a34',x,y,z,8).sph(.55*s,c,x,y+1*s,z).sph(.4*s,c,x+.35*s,y+.8*s,z+.15*s).sph(.38*s,c,x-.34*s,y+.82*s,z);
const pine=(b,x,y,z,s=1)=>{b.cyl(.1*s,.13*s,.4*s,'#7a4a2c',x,y,z,7);for(let i=0;i<3;i++)b.add(new THREE.ConeGeometry((.7-i*.17)*s,.8*s,10),i%2?'#2f9e62':'#278a55',x,y+(.65+i*.45)*s,z)};
const home=(b,x,y,z,s,c,r='#f0533f',ry=0)=>{const o=new B();o.box(1.6,1.3,1.3,c).box(1.75,.12,1.45,'#fff',0,1.25).add(new THREE.ConeGeometry(1.28,.95,4),r,0,1.83,0,0,.785,0,1,1,.82);for(const q of[-.45,.45])o.box(.32,.42,.04,'#6cc4ea',q,.65,.65);o.box(.3,.5,.04,'#7a4a2c',0,0,.66);const m=new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,0)),V(s,s,s));for(const[g]of o.g)g.applyMatrix4(m);b.g.push(...o.g)};
const cloud=(b,x,y,z,s,c='#fff')=>{for(const[a,e,k]of[[-1.5,0,.8],[0,.35,1.15],[1.5,.05,.9],[2.6,-.15,.55],[-2.5,-.15,.5]])b.sph(k*s,c,x+a*s,y+e*s,z,1,.7,.8)};
const shapeOf=p=>{const s=new THREE.Shape();p.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));return s};
const slab=(p,h,c,y)=>[new THREE.ExtrudeGeometry(shapeOf(p),{depth:h,bevelEnabled:true,bevelSize:.35,bevelThickness:.25,bevelSegments:3}),c,y];
const addSlab=(b,[g,c,y])=>b.add(g,c,0,y,0,-Math.PI/2);
function city(G){const f=t=>{const a=t*TAU+1.95,c=Math.cos(a);return[21*c,12.4*Math.sin(a)*(1-.3*Math.exp(-((c/.42)**2)))]};const P=closed(f,3.12,4.05),s=P.s,ring=k=>[...Array(120)].map((_,i)=>{const q=f(i/120);const l=Math.hypot(q[0],q[1]);return[q[0]*s*(1+k/l),q[1]*s*(1+k/l)]});
  const CB=()=>{const b=new B();b.q=[10,7];return b};let b=CB();addSlab(b,slab(ring(4),.8,'#e9dcc4',-1.35));addSlab(b,slab(ring(3.1),.3,'#ffffff',-.75));addSlab(b,slab(ring(-2.7),.25,'#6cbb4c',-.35));
  G.add(mesh(b,false));b=CB();
  // plaza kiri: air mancur; kanan: istana
  const X=10.5*s*.93;b.cyl(3,3.1,.35,'#fff6e4',-X,-.05,0,36).cyl(2.5,2.5,.1,'#35b9f0',-X,.28,0,36).cyl(.9,1.1,.8,'#fff6e4',-X,.2,0,24).cyl(1.3,.5,.25,'#fff6e4',-X,1,0,24).cyl(.25,.35,1,'#fff6e4',-X,1.2,0,14);for(let i=0;i<10;i++){const a=i*.628;b.rod([-X,2.6,0],[-X+Math.cos(a)*.9,2.2,Math.sin(a)*.9],.07,'#c9f1ff').rod([-X+Math.cos(a)*.9,2.2,Math.sin(a)*.9],[-X+Math.cos(a)*1.5,.6,Math.sin(a)*1.5],.07,'#c9f1ff')}
  b.box(5,2.1,2.6,'#ffe9c2',X,0,0).box(5.2,.18,2.8,'#fff',X,2.05,0).box(1.8,3.2,2.2,'#fff3da',X,0,.4).add(new THREE.ConeGeometry(1.55,1.5,4),'#f0533f',X,3.95,.4,0,.785);for(const d of[-2.3,2.3])b.cyl(.6,.65,2.9,'#fff3da',X+d,0,.6,18).add(new THREE.ConeGeometry(.82,1.3,18),'#f0533f',X+d,3.55,.6);for(let i=0;i<4;i++)b.box(.4,.7,.05,'#5bb8e8',X+[-1.5,-1.1,1.1,1.5][i],.9,1.31);b.dome(.42,'#8a5a34',X,0,1.5,1.6);
  for(const[x,z]of[[-X-4,1.6],[-X+4,2],[-X-3.6,-2.4],[-X+3.6,-2.2],[X-4.2,1.8],[X+4,1.6],[X-4,-1.8],[X+4,-1.8]])tree(b,x*.93,0,z*.9,1.05);
  const b0=b;b=CB();
  // kota di tengah: sungai, jembatan, rumah
  b.cyl(2.9,2.9,.06,'#35b9f0',0,.13,-3.2,30).cyl(2.5,2.5,.06,'#35b9f0',.5,.13,.4,30).cyl(2.8,2.8,.06,'#35b9f0',-.2,.13,3.8,30).box(8,.45,1.5,'#fff6e4',0,.05,.3);for(const d of[-.7,.7])b.box(8,.4,.14,'#e9dcc4',0,.4,.3+d);
  b.box(X*2-9,.05,1.4,'#efe6d2',0,-.08,.3);
  [[-X+5.2,-3.6],[-X+5.6,3.9],[-X-.6,-4.9],[-X-5.4,-.4],[-X-1,5],[X-5.2,-3.8],[X-5,4.2],[X+.4,-5],[X+5.6,.4],[X+1.6,5.4],[-X-4.6,3.8],[X+4.8,-3.8]].forEach(([x,z],i)=>{home(b,x,-.1,z,1.15,['#fff1d6','#ffe0cf','#e8f3ff','#fff6c9'][i%4],['#f0533f','#2f8fe0','#ff8a3c'][i%3],(i%3-1)*.3);tree(b,x+1.7,-.1,z+.7,.95)});
  const mid=slotObj('benda/kota',()=>b);mid.userData.mid=1;G.add(mid);G.add(mesh(b0));b=CB();
  // pulau luar
  for(const[x,z,r]of[[-37,-10,8],[37,-12,8],[-24,-27,9],[-4,-29,10],[18,-28,9],[-38,14,6],[39,13,6],[52,-28,12],[-52,-30,12]]){b.cyl(r,r+.4,1,'#e9dcc4',x,-1.4,z,28).cyl(r-.4,r-.4,.2,'#69b852',x,-.42,z,28);const cs=['#fff1d6','#ffe0cf','#e8f3ff','#fff6c9'];const n=r>7?6:3;for(let i=0;i<n;i++){const a=i/n*TAU+.4;home(b,x+Math.cos(a)*r*.58,-.22,z+Math.sin(a)*r*.52,1.25+rnd()*.5,cs[i%4],['#f0533f','#ff8a3c','#2f8fe0'][i%3],rnd()*.6-.3);tree(b,x+Math.cos(a+.5)*r*.72,-.22,z+Math.sin(a+.5)*r*.72,1.2+rnd()*.5)}}
  G.add(mesh(b,false));b=new B();
  for(let i=0;i<16;i++){const x=-60+i*8+rnd()*3,h=9+rnd()*13;b.box(4,h,4,['#8fcdf5','#a5dbfa','#7bbdec'][i%3],x,-1,-52-rnd()*6);for(let y=1;y<h-2;y+=1.8)b.box(4.05,.5,4.05,'#d6f1ff',x,y,-52-0)}
  for(const[x,y,z,k]of[[-38,20,-60,3.4],[2,26,-66,4],[40,19,-60,3.6],[-70,24,-50,4],[72,25,-55,4]])cloud(b,x,y,z,k);
  G.add(mesh(b,false));const boats=[];for(let i=0;i<4;i++){const o=new B();o.sph(.8,['#f0533f','#ffc93c','#2f8fe0','#ff7ab0'][i],0,.1,0,1.9,.6,.9).box(2,.12,.9,'#fff',0,.38).rod([0,.4,0],[0,2.8,0],.06,'#8a5a34').add(new THREE.ConeGeometry(.95,2.1,3),'#fff',.05,1.75,0,0,0,0,1,1,.08);const m=mesh(o,false);G.add(m);boats.push(m)}
  const sea=new THREE.Mesh(new THREE.CircleGeometry(170,48),new THREE.MeshStandardMaterial({color:'#1fa4ea',roughness:.25,metalness:0}));sea.rotation.x=-Math.PI/2;sea.position.y=-1.1;sea.receiveShadow=true;G.add(sea);
  return{P,pad:'#fffdf7',tick:t=>boats.forEach((m,i)=>{const a=t*.05+i*1.6,x=Math.cos(a)*33,z=Math.sin(a)*21;m.position.set(x,-1.05+Math.sin(t*1.5+i)*.08,z);m.rotation.y=-a-1.57}),bg:sky([0,'#2f9bf5'],[.45,'#9fdcff'],[.62,'#e8f8ff'],[1,'#e8f8ff']),fog:['#d5f1ff',70,170],sun:['#fff2d6',2.7,[-18,34,20]],hemi:['#ffffff','#a8d8b0',1.25],menu:[[0,8,38],[-.6,3.6,6]],hero:[5.6,-.45,19.5,1.85],dist:55,dice:'#ffffff',pip:'#262145'}}

export const setFast=f=>fast=f;
// ---------- model bawaan <-> GLB buatan sendiri ----------
const BOX={negara:[2.5,2.7,1.9],petak:[2.5,2.4,1.9],karakter:[3,3.2,3],rumah:[.5,.62,.5],resor:[1.7,1,.7],dadu:[1,1,1],kota:[27,9,11]};
const boxOf=k=>BOX[k.split('/')[1]]&&k[0]=='b'?BOX[k.split('/')[1]]:BOX[k.split('/')[0]];
// pas-kan GLB ke petaknya: di tengah, berdiri di lantai, ukuran menyesuaikan
function fitted(k){const c=custom(k);if(!c)return null;const o=c.make(),g=new THREE.Group(),b=new THREE.Box3().setFromObject(o,true),v=b.getSize(new THREE.Vector3()),m=b.getCenter(new THREE.Vector3()),[W,H,D]=boxOf(k),s=(k.startsWith('karakter')?H/v.y:Math.min(W/v.x,H/v.y,D/v.z))*(c.set.ukuran||1);
 o.position.sub(V(m.x,k=='benda/dadu'?m.y:b.min.y,m.z));g.add(o);const q=new THREE.Group();g.scale.setScalar(s);g.rotation.y=(c.set.putar||0)*Math.PI/180;g.position.y=c.set.naik||0;q.add(g);q.traverse(x=>{if(x.isMesh){x.castShadow=x.receiveShadow=true;x.frustumCulled=!x.isSkinnedMesh}});q.userData.clips=c.clips;q.userData.root=o;return paint(q)}
const slotObj=(k,def)=>fitted(k)||mesh(def());
const CL={happy:/idle|diam|wave|happy|stand/i,walk:/walk|run|jalan|lari/i,cheer:/win|cheer|dance|victory|menang|joget/i,sad:/sad|lose|cry|defeat|kalah|sedih/i,shock:/shock|hit|scared|surprise|kaget/i};
function actor(id){const g=new THREE.Group(),f=fitted('karakter/'+id);let mx,act={},now='',cur;
 if(f){f.traverse(x=>{if(x.isMesh)x.castShadow=x.receiveShadow=false});g.add(f);if(f.userData.clips.length){mx=new THREE.AnimationMixer(f.userData.root);const cs=f.userData.clips;for(const m in CL){const c=cs.find(c=>CL[m].test(c.name))||(m=='happy'?cs[0]:null);if(c)act[m]=mx.clipAction(c)}}}
 const made={};g.userData={id,own:made,mood(m){if(m==now)return;now=m;if(f){const a=act[m]||act.happy;if(a&&a!=cur){a.reset().fadeIn(.18).play();cur?.fadeOut(.18);cur=a}}else{const k=m=='walk'?'happy':m;made[k]??=(()=>{const x=mesh(kid(HERO[id]||HERO.raka,k),false);x.receiveShadow=false;g.add(x);return x})();for(const q in made)made[q].visible=q==k}},tick(d){mx?.update(d)},pose(t){if(mx){for(const a of Object.values(act)){a.stopFading();a.setEffectiveWeight(a==cur?1:0)}mx.setTime(t)}},free(){for(const x of Object.values(made))x.geometry.dispose()}};g.userData.mood('happy');return g}
// ---------- papan ----------
let C1,G0,lands=[],hero,pod,heroId=CHARS[0].id,skyB;const HP=[5.6,-.45,19.5,1.85];
export async function init(c,q=1){cv=c;Q=q;R=new THREE.WebGLRenderer({canvas:c,antialias:true,stencil:false,alpha:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=q>1?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.05;
 S=new THREE.Scene();cam=new THREE.PerspectiveCamera(36,1,.5,330);const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.42;mat=conv(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:0}));
 hemi=new THREE.HemisphereLight();sun=new THREE.DirectionalLight();sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-32,right:32,top:30,bottom:-30,near:2,far:110});sun.shadow.bias=-.0005;sun.shadow.normalBias=.05;S.add(hemi,sun);setQuality(q,true);
 flagImg=new Image();flagImg.src='flags.png';await flagImg.decode();labC=document.createElement('canvas');labC.width=3072;labC.height=1536;labT=new THREE.CanvasTexture(labC);labT.colorSpace=THREE.SRGBColorSpace;labT.anisotropy=R.capabilities.getMaxAnisotropy();
 build();paint(S);light();resize();dirty();addEventListener('resize',resize);input(c)}
function build(){seed=5;G0=new THREE.Group();C1=city(G0);S.add(G0);S.background=C1.bg;S.fog=new THREE.Fog(...C1.fog);sun.color.set(C1.sun[0]);sun.intensity=C1.sun[1];sun.position.set(...C1.sun[2]);hemi.color.set(C1.hemi[0]);hemi.groundColor.set(C1.hemi[1]);hemi.intensity=C1.hemi[2];
 const lm=new THREE.MeshStandardMaterial({map:labT,roughness:.6}),pads=new B(),LP=[],LN=[],LU=[],LI=[];
 C1.P.forEach(([x,z],i)=>{const t=TILES[i],c=t.g?GROUPS[t.g][0]:KC[t.k];pads.box(2.98,.3,3.86,'#fffdf7',x,-.16,z).box(2.84,.07,1.95,t.g?'#a6e07c':'#ffe3a6',x,.14,z-.88).box(2.98,.3,.1,c,x,-.15,z+1.92);
  const p=new THREE.PlaneGeometry(2.76,1.38),u=p.attributes.uv;for(let k=0;k<4;k++)u.setXY(k,(i%6+u.getX(k))/6,1-((i/6|0)+1-u.getY(k))/6);p.rotateX(-Math.PI/2);p.translate(x,.16,z+1.15);LI.push(...[...p.index.array].map(v=>v+i*4));LP.push(...p.attributes.position.array);LN.push(...p.attributes.normal.array);LU.push(...u.array);
  const g=new THREE.Group();g.position.set(x,.21,z-.88);g.userData.i=i;G0.add(g);lands[i]=g;fill(i)});
 const lg=new THREE.BufferGeometry();for(const[n,a,k]of[['position',LP,3],['normal',LN,3],['uv',LU,2]])lg.setAttribute(n,new THREE.Float32BufferAttribute(a,k));lg.setIndex(LI);const lb=new THREE.Mesh(lg,lm);lb.receiveShadow=true;G0.add(lb);
 G0.add(mesh(pads,false));const b=new B();b.cyl(2,2.15,.4,'#fff',HP[0],HP[1]-.4,HP[2],44).cyl(1.75,1.85,.12,'#12a594',HP[0],HP[1]-.02,HP[2],44);pod=mesh(b);G0.add(pod);
 for(let i=0;i<2;i++){const d=new THREE.Group();d.visible=false;dice.push(d);S.add(d)}fillDice();mkHero()}
const fill=i=>{const g=lands[i];dirty();g.traverse(x=>x.geometry?.userData.own&&x.geometry.dispose());g.clear();const t=TILES[i],o=slotObj(t.slot,()=>model(t.m));if(!fitted0(t.slot))o.scale.setScalar(1.08);g.add(o)};
const fitted0=k=>!!custom(k);
const DM=[3,4,1,6,2,5];let dmat;const fillDice=()=>dice.forEach(d=>{d.clear();d.add(fitted('benda/dadu')||(()=>{dmat??=DM.map(v=>pip(v,'#ffffff','#262145'));const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),dmat);m.castShadow=false;return m})());paint(d)});
function mkHero(){if(hero){G0.remove(hero);hero.userData.free()}hero=actor(heroId);hero.position.set(HP[0],HP[1]+.1,HP[2]);hero.scale.setScalar(HP[3]);G0.add(hero);hero.visible=follow=='menu'}
export const hero_=()=>hero;export function setHero(id){heroId=id;mkHero()}export{setHero as hero};
// dipanggil saat model di server berubah
export function reload(keys){dirty();for(const k of Object.keys(shots))delete shots[k];TILES.forEach((t,i)=>keys.has(t.slot)&&fill(i));if(keys.has('benda/dadu'))fillDice();if(keys.has('benda/rumah')||keys.has('benda/resor'))props.forEach((p,i)=>{if(p){const a=p.a;p.key='';setProp(i,...a)}});if(keys.has('benda/kota')){const o=G0.children.find(x=>x.userData.mid);G0.remove(o);const n=fitted('benda/kota');if(n){n.userData.mid=1;G0.add(n)}}if([...keys].some(k=>k.startsWith('karakter/'))){mkHero();if(last)setPlayers(last)}resize()}
function resize(){cw=innerWidth;ch=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,PR));R.setSize(cw,ch,false);cam.aspect=cw/ch;cam.updateProjectionMatrix();if(C1)goal()}
const dice=[],UP={1:[0,0],6:[Math.PI,0],2:[-Math.PI/2,0],5:[Math.PI/2,0],3:[0,Math.PI/2],4:[0,-Math.PI/2]};
const pip=(v,c,d)=>new THREE.MeshStandardMaterial({roughness:.35,map:tex(128,128,g=>{g.fillStyle=c;g.fillRect(0,0,128,128);g.fillStyle=d;for(const p of{1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[v]){g.beginPath();g.arc(30+p%3*34,30+(p/3|0)*34,v==1?18:12.5,0,7);g.fill()}})});
// potret untuk kartu & menu
const shots={};
// digambar di sudut kanvas utama tanpa mengubah ukurannya, lalu disalin: tidak bikin layar tersendat
let pc;
function shot(key,w,q,y,D,mk){if(shots[key])return shots[key];const s=new THREE.Scene();s.environment=S.environment;s.environmentIntensity=.5;const h=new THREE.HemisphereLight('#fff','#e8c8c8',Q>1?1.5:2.6),d=new THREE.DirectionalLight('#fff2dc',2.4);d.position.set(-3,5,6);s.add(h,d);mk(s);const c=new THREE.PerspectiveCamera(25,w/q,.1,60);c.position.set(D*.16,y+D*.16,D);c.lookAt(0,y,0);
 const k=Math.min(1,cv.width/w,cv.height/q),W=Math.floor(w*k),H=Math.floor(q*k),pr=R.getPixelRatio();R.setViewport(0,0,W/pr,H/pr);R.setScissor(0,0,W/pr,H/pr);R.setScissorTest(true);R.setClearColor(0,0);R.clear();R.render(s,c);
 pc??=document.createElement('canvas');pc.width=W;pc.height=H;pc.getContext('2d').drawImage(cv,0,cv.height-H,W,H,0,0,W,H);R.setScissorTest(false);R.setViewport(0,0,cw,ch);
 s.traverse(x=>x.geometry?.userData.own&&x.geometry.dispose());const u=atob(pc.toDataURL('image/png').split(',')[1]),a=new Uint8Array(u.length);for(let i=0;i<a.length;i++)a[i]=u.charCodeAt(i);shots[key]=URL.createObjectURL(new Blob([a],{type:'image/png'}));draw();return shots[key]}
export const has=k=>!!shots[k];
export const kid_=(m,id)=>shot('k'+id+m,400,480,1.72,9.4,s=>{const a=actor(id);a.userData.mood(m);a.userData.pose(.4);a.rotation.y=.12;s.add(a)});export{kid_ as kid};
// dua dadu di sebelah logo
const logoPip=v=>new THREE.MeshStandardMaterial({roughness:.22,map:tex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(const p of{1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[v]){const x=66+p%3*62,y=66+(p/3|0)*62,q=g.createRadialGradient(x-6,y+8,3,x,y,25);q.addColorStop(0,'#4a4a52');q.addColorStop(.6,'#0c0c10');q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.arc(x,y,24,0,7);g.fill()}})});
export const logoDice=()=>shot('logo-dadu',520,400,0,5.5,s=>{const g=new RoundedBoxGeometry(1.12,1.12,1.12,6,.17),m=[3,4,5,2,6,1].map(logoPip);[[-.68,.2,-.12,.5],[.62,-.24,.25,.72]].forEach(([x,y,z,r])=>{const d=new THREE.Mesh(g,m),t=new THREE.Group();d.rotation.y=r;t.rotation.set(.62,0,-.2);t.position.set(x,y,z);t.add(d);s.add(t)})});
export const thumb=k=>{const i=k[0]=='t'&&+k.slice(1),t=i===false||isNaN(i)?TILES.find(t=>t.k==k):TILES[i];return shot(t.slot,460,380,1,8.4,s=>{const b=new B();b.cyl(1.4,1.25,.25,'#6cbb4c',0,-.25,0,32);s.add(mesh(b),slotObj(t.slot,()=>model(t.m)))})};
// ---------- kamera ----------
const C={p:V(0,20,40),l:V(0,0,0)},Gc={p:V(0,20,40),l:V(0,0,0)};let follow='menu',foc=0,o={yaw:0,pit:0,zoom:1},spin=0,snap=true;
function goal(){const a=cw/ch;if(follow=='menu'){const[p,l]=C1.menu;Gc.p.set(...p);Gc.l.set(...l);if(ch<480)Gc.l.y-=1.3;if(a<1){Gc.l.set(HP[0]*.86,HP[1]+1.2,HP[2]-3);Gc.p.set(HP[0]*.86,8,HP[2]+15+3/a)}}
 else{const[x,z]=C1.P[foc],n=follow===true,D=(n?17*Math.sqrt(Math.max(1,1.5/a)):C1.dist*Math.max(1,1.62/a))*o.zoom,pt=Math.max(.35,Math.min(1.4,(n?.74:.86)+o.pit));Gc.l.set(n?x:0,n?.6:-.5,n?z-1.2:ch<480?1.5:.8);if(n&&ch<480)Gc.l.z+=.9;Gc.p.set(Gc.l.x+Math.sin(o.yaw)*Math.cos(pt)*D,Gc.l.y+Math.sin(pt)*D,Gc.l.z+Math.cos(o.yaw)*Math.cos(pt)*D)}if(snap){snap=false;C.p.copy(Gc.p);C.l.copy(Gc.l)}}
export const camMode=m=>{follow=m;o={yaw:0,pit:0,zoom:1};const me=m=='menu';if(pod.visible!=me)dirty();hero.visible=pod.visible=me;goal()};export const isFollow=()=>follow===true;
export const look=i=>{foc=i;o.yaw=o.pit=0;o.zoom=1;goal()};const focus=i=>{foc=i;goal()};
export const onTile={f:()=>{}};
function input(c){const P=new Map();let mv=0,pd=0;const ray=new THREE.Raycaster();c.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);mv=pd=0;c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{const q=P.get(e.pointerId);if(!q)return;const dx=e.clientX-q[0],dy=e.clientY-q[1];mv+=Math.abs(dx)+Math.abs(dy);if(follow=='menu')spin+=dx*.01;else if(P.size==1){o.yaw-=dx*.005;o.pit+=dy*.004}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)o.zoom=Math.max(.5,Math.min(1.6,o.zoom*pd/d));pd=d}goal()});
 const up=e=>{if(P.delete(e.pointerId)&&e.type=='pointerup'&&mv<8&&follow!='menu'){ray.setFromCamera(new THREE.Vector2(e.clientX/cw*2-1,1-e.clientY/ch*2),cam);const p=ray.ray.intersectPlane(new THREE.Plane(V(0,1,0),-.2),V(0,0,0));if(p){const i=C1.P.findIndex(([x,z])=>Math.abs(p.x-x)<1.5&&Math.abs(p.z-z)<1.95);if(i>=0)onTile.f(i)}}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('wheel',e=>{e.preventDefault();o.zoom=Math.max(.5,Math.min(1.6,o.zoom*Math.exp(e.deltaY*.001)));goal()},{passive:false})}
// ---------- pion ----------
let blobM;const pawns=[];let last=null;const spot=(i,k)=>{const[x,z]=C1.P[i],n=pawns.length;return V(x+(k-(n-1)/2)*(n>3?.68:.86),.2,z+(k%2?.38:-.02))};
export function setPlayers(ps){pawns.forEach(p=>{S.remove(p);p.userData.free()});pawns.length=0;last=ps.length?ps:null;ps.forEach(p=>{const m=actor(p.tok),r=new THREE.Mesh(new THREE.CylinderGeometry(.62,.66,.1,28),new THREE.MeshStandardMaterial({color:COLORS[p.col],roughness:.4}));m.add(r);const bl=new THREE.Mesh(new THREE.PlaneGeometry(2.7,2.7),blobM??=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(64,64,g=>{const q=g.createRadialGradient(32,32,8,32,32,32);q.addColorStop(0,'#1a1b3399');q.addColorStop(1,'#1a1b3300');g.fillStyle=q;g.fillRect(0,0,64,64)})}));bl.rotation.x=-Math.PI/2;bl.position.set(.25,-.02,-.1);m.userData.blob=bl;m.add(bl);m.scale.setScalar(.56);m.visible=!p.out;paint(m);pawns.push(m);S.add(m)});ps.forEach((p,k)=>pawns[k].position.copy(spot(p.pos,k)))}
export const hideTok=k=>pawns[k].visible=false;
export async function hop(k,i){const m=pawns[k],a=m.position.clone(),b=spot(i,k);focus(i);m.userData.w=T+.45;const ry=Math.max(-1.1,Math.min(1.1,(b.x-a.x)*.5));await tween(230,t=>{m.position.lerpVectors(a,b,t);m.position.y+=Math.sin(t*Math.PI)*.95;m.rotation.y=ry*(1-t*.3)});m.userData.turn=1}
export async function fly(k,i){const m=pawns[k],a=m.position.clone(),b=spot(i,k);focus(i);m.userData.mood('shock');m.userData.w=T+1.8;m.userData.keep=1;await tween(1300,t=>{const e=t*t*(3-2*t);m.position.lerpVectors(a,b,e);m.position.y+=Math.sin(t*Math.PI)*7;m.rotation.y=t*TAU*2});m.rotation.y=0;m.userData.keep=0}
export async function roll(v){const l=Gc.l.clone(),n=follow===true,sc=n?1:2,q=dice.map((d,i)=>({e:V(l.x+(i?1.1:-1.1)*sc,.7*sc,l.z+4.6+(n?0:3)),a:V(l.x+6,8,l.z+9),q:new THREE.Quaternion().setFromAxisAngle(V(0,1,0),i?.3:-.25).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(UP[v[i]][0],0,UP[v[i]][1]))),x:V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()}));dice.forEach(d=>{d.visible=true;d.scale.setScalar(sc)});await tween(1000,t=>dice.forEach((d,i)=>{const o=q[i],e=1-(1-t)**2;d.position.lerpVectors(o.a,o.e,e);const y=t<.45?6*(1-(t/.45)**2):t<.78?1.7*(1-((t-.615)/.165)**2):t<.94?.4*(1-((t-.86)/.08)**2):0;d.position.y=.7*sc+Math.max(0,y);d.quaternion.copy(o.q).multiply(new THREE.Quaternion().setFromAxisAngle(o.x,(1-t)**2*20))}));await sleep(450)}
export const hideDice=()=>dice.forEach(d=>d.visible=false);
// ---------- rumah & bendera pemilik ----------
const props=[];export function setProp(i,w,ps){const p=props[i],key=w?ps[w.o].col+'/'+w.lv+'/'+w.m:'';if((p?.key||'')==key)return;dirty();if(p){p.g.traverse(x=>x.geometry?.userData.own&&x.geometry.dispose());G0.remove(p.g)}props[i]=null;if(!w)return;const[x,z]=C1.P[i],g=new THREE.Group(),b=new B(),c=w.m?'#9a9a9a':COLORS[ps[w.o].col];b.box(2.98,.06,.2,c,0,.16,1.98).rod([1.2,.1,-1.6],[1.2,2.1,-1.6],.05,'#fff').add(new THREE.ConeGeometry(.35,.95,3),c,.75,1.8,-1.6,0,0,1.571,1,1,.18);g.add(mesh(b));
 if(w.lv>3){const h=slotObj('benda/resor',()=>new B().box(1.5,.42,.55,'#ff8a5c').box(1,.36,.5,'#fffaf0',0,.42).box(.5,.3,.45,'#ff8a5c',0,.78).add(new THREE.ConeGeometry(.4,.3,4),'#12a594',0,1.23,0,0,.785).box(1.52,.12,.57,'#8fd3e8',0,.15).box(1.02,.1,.52,'#8fd3e8',0,.54));h.position.set(-.1,.18,.12);g.add(h)}else for(let n=0;n<w.lv;n++){const h=slotObj('benda/rumah',()=>house(1));h.position.set((n-(w.lv-1)/2)*.62-.1,.18,.12);g.add(h)}
 g.position.set(x,0,z);paint(g);G0.add(g);props[i]={g,key,a:[w,ps]}}
export function step(dt){T+=dt;for(const a of[...anims]){a.t+=dt*1000;const t=Math.min(1,a.t/a.d);a.f(t);if(t>=1){anims.delete(a);a.r()}}C1.tick(T);const k=1-Math.exp(-dt*3.4);C.p.lerp(Gc.p,k);C.l.lerp(Gc.l,k);cam.position.copy(C.p);if(follow=='menu')cam.position.x+=Math.sin(T*.35)*.9;cam.lookAt(C.l);
 pawns.forEach(p=>{const u=p.userData;if(u.blob)u.blob.position.y=(.185-p.position.y)/.56;u.tick(dt);if(!u.keep)u.mood(T<(u.w||0)?'walk':'happy');if(!(T<(u.w||0)))p.rotation.y*=1-k});if(hero.visible){hero.userData.tick(dt);const u=Math.sin(T*2.4)*.016,s=HP[3];hero.scale.set(s*(1-u),s*(1+u),s*(1-u));hero.rotation.y=Math.sin(T*.8)*.1+spin-.11}}
export const draw=()=>R.render(S,cam);
