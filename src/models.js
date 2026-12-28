import * as THREE from 'three';
// Semua model dibuat dari bentuk dasar lalu digabung jadi satu mesh supaya ringan di HP.
export const MAT=new THREE.MeshLambertMaterial({vertexColors:true});
const Y=new THREE.Vector3(0,1,0);
export class B{
 constructor(){this.g=[]}
 add(geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){
  const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz));
  return this.raw(geo,c,m)}
 raw(geo,c,m){const g=geo;g.applyMatrix4(m);this.g.push([g,new THREE.Color(c)]);return this}
 box(w,h,d,c,x=0,y=0,z=0,ry=0){return this.add(new THREE.BoxGeometry(w,h,d),c,x,y+h/2,z,0,ry)}
 cyl(a,b,h,c,x=0,y=0,z=0,s=12,ry=0){return this.add(new THREE.CylinderGeometry(a,b,h,s),c,x,y+h/2,z,0,ry)}
 sph(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,rz=0){return this.add(new THREE.SphereGeometry(r,...(this.q||[14,10])),c,x,y,z,0,0,rz,sx,sy,sz)}
 dome(r,c,x,y,z,sy=1){return this.add(new THREE.SphereGeometry(r,14,7,0,6.3,0,1.571),c,x,y,z,0,0,0,1,sy,1)}
 tor(r,t,c,x,y,z,rx=0,ry=0,arc=6.2832){return this.add(new THREE.TorusGeometry(r,t,6,18,arc),c,x,y,z,rx,ry)}
 rod(a,b,r,c,r2=r){const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),d=q.clone().sub(p);
  return this.raw(new THREE.CylinderGeometry(r2,r,d.length(),7),c,new THREE.Matrix4().compose(p.add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(Y,d.normalize()),new THREE.Vector3(1,1,1)))}
 palm(x,z,h=1,y=0){this.rod([x,y,z],[x+.1*h,y+h,z],.05,'#9c6b3f',.035);
  for(let i=0;i<6;i++){const a=i*1.047;this.add(new THREE.ConeGeometry(.1*h,.6*h,4),i%2?'#2f9e58':'#45b866',x+.1*h+Math.cos(a)*.24*h,y+h-.03,z+Math.sin(a)*.24*h,Math.sin(a)*1.85,0,-Math.cos(a)*1.85,1,1,.5)}return this}
 geo(){let n=0,q=0;for(const[g]of this.g){n+=g.attributes.position.count;q+=g.index?g.index.count:g.attributes.position.count}const I=n>65535?new Uint32Array(q):new Uint16Array(q);let w=0;const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;
  for(const[g,c]of this.g){const v0=o/3;if(g.index)for(const i of g.index.array)I[w++]=i+v0;else for(let i=0;i<g.attributes.position.count;i++)I[w++]=i+v0;P.set(g.attributes.position.array,o);N.set(g.attributes.normal.array,o);for(let i=0;i<g.attributes.position.array.length;i+=3){C[o+i]=c.r;C[o+i+1]=c.g;C[o+i+2]=c.b}o+=g.attributes.position.array.length}
  const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(P,3));r.setAttribute('normal',new THREE.BufferAttribute(N,3));r.setAttribute('color',new THREE.BufferAttribute(C,3));r.setIndex(new THREE.BufferAttribute(I,1));r.userData.own=1;return r}
 mesh(){const m=new THREE.Mesh(this.geo(),MAT);m.castShadow=m.receiveShadow=true;return m}
}
const W='#fffaf0',ST='#c9b79c',GD='#ffc93c',GL='#8fd3e8';
const tower=(b,x,z,h,w,c,win=GL)=>{b.box(w,h,w,c,x,0,z);for(let y=.15;y<h-.1;y+=.22)b.box(w+.02,.07,w+.02,win,x,y,z)};
export const LAND={
 1:b=>{for(let i=0;i<4;i++)b.box(1.9-i*.36,.2,1.5-i*.28,i%2?'#8d8a86':'#a5a19b',0,i*.2);for(let i=0;i<10;i++){const a=i*.628;b.cyl(.02,.09,.2,'#77736f',Math.cos(a)*.42,.8,Math.sin(a)*.3,6)}b.dome(.22,'#a5a19b',0,.8,0,1.2).cyl(.01,.05,.35,'#77736f',0,1.02,0,6).palm(-1,.6,.9).palm(1,.55,.7)},
 3:b=>{for(const x of[-.42,.42]){b.cyl(.24,.28,1.3,'#cfd8dc',x,0,0,8).cyl(.19,.24,.5,'#b7c4ca',x,1.3,0,8).cyl(.1,.19,.3,'#cfd8dc',x,1.8,0,8).cyl(.01,.05,.45,GD,x,2.1,0,6);for(let y=.15;y<1.3;y+=.2)b.cyl(.275,.285,.05,GL,x,y,0,8)}b.box(.6,.09,.14,'#b7c4ca',0,.95).palm(-1,.5,.7).palm(1,.5,.8)},
 5:b=>{b.box(1.7,.18,1.3,W);const p=(x,z,s)=>{b.cyl(.3*s,.42*s,.35*s,'#f3d9a4',x,.18,z,8).cyl(.16*s,.3*s,.5*s,GD,x,.18+.35*s,z,8).cyl(.02*s,.14*s,1*s,'#e8a020',x,.18+.85*s,z,8)};p(0,0,1.15);p(-.62,.4,.55);p(.62,.4,.55);p(-.62,-.4,.55);p(.62,-.4,.55)},
 7:b=>{b.cyl(1.05,1.1,.06,'#3fc1b8',0,0,0,20);for(const[x,z,h,r]of[[-.5,-.2,1.5,.32],[.3,-.35,1.9,.36],[.65,.2,1,.25],[-.15,.1,.8,.2]])b.cyl(r*.55,r,h,'#8b9a86',x,0,z,7).dome(r*.75,'#3a9d5d',x,h-.05,z,.7);b.box(.5,.1,.16,'#8a4f2c',-.35,.06,.65).add(new THREE.CylinderGeometry(.28,.28,.02,10,1,false,0,3.14),'#e4572e',-.35,.3,.65,1.57,0,1.57)},
 9:b=>{b.cyl(.28,1.1,1.5,'#5a78a8',0,0,-.2,14).cyl(.2,.48,.42,W,0,1.12,-.2,14);b.cyl(.05,.05,.7,'#e4412e',-.3,0,.65).cyl(.05,.05,.7,'#e4412e',.3,0,.65).box(.95,.09,.12,'#e4412e',0,.7,.65).box(.7,.06,.08,'#e4412e',0,.52,.65);for(const x of[-.85,.85])b.cyl(.04,.05,.4,'#7a4a2c',x,0,.5).sph(.25,'#ffa9c6',x,.52,.5)},
 10:b=>{b.box(1.5,.2,.9,ST).box(1.1,.4,.6,'#c0392b',0,.2);for(const[y,s]of[[.6,1],[.98,.7]])b.add(new THREE.CylinderGeometry(.35*s,.98*s,.24,4),'#2d6a5a',0,y+.12,0,0,.785,0,1,1,.7);b.box(.62,.18,.36,'#c0392b',0,.82).cyl(.06,.1,.9,W,.85,0,-.5).cyl(.16,.1,.18,GL,.85,.9,-.5).cyl(.01,.03,.5,'#e4572e',.85,1.08,-.5)},
 11:b=>{const p=[[-1,.2,.5],[-.45,.45,.1],[.1,.75,-.15],[.6,.55,-.5],[1,.95,-.6]];b.sph(.8,'#6faa55',-.4,0,-.1,1,.5,.8).sph(.8,'#5d9a49',.5,0,-.4,1,.8,.6);for(let i=0;i<4;i++)b.rod(p[i],p[i+1],.14,'#cbb38b');for(const q of[p[0],p[2],p[4]]){b.box(.34,.5,.34,'#b79b70',q[0],q[1]-.1,q[2]).box(.42,.08,.42,'#d8c49e',q[0],q[1]+.4,q[2]);for(const d of[-.15,.15])b.box(.09,.1,.38,'#d8c49e',q[0]+d,q[1]+.48,q[2])}},
 13:b=>{b.box(1.9,.15,1.4,'#f0e8dc').box(1,.6,.8,W,0,.15);b.box(.26,.42,.03,'#9db7c4',0,.15,.41);for(const x of[-.36,.36])b.box(.15,.26,.03,'#9db7c4',x,.2,.41).dome(.13,W,x,.75,.2,1.3);b.cyl(.24,.24,.16,W,0,.75).sph(.32,W,0,1.12,0,1,1.05,1).cyl(.005,.04,.3,GD,0,1.42,0,6);for(const x of[-.82,.82])for(const z of[-.55,.55])b.cyl(.05,.07,1.05,W,x,.15,z,8).dome(.085,W,x,1.2,z,1.3)},
 14:b=>{b.cyl(.95,1.05,.08,'#f2d79b',0,0,0,18);for(const[r,h]of[[.3,.8],[.22,1.4],[.14,1.95],[.06,2.4]])b.cyl(r,r,h,'#bcd3de',0,.05,0,6);b.cyl(.004,.03,.4,W,0,2.45,0,5);tower(b,-.65,-.1,.9,.28,'#d9c7a0');tower(b,.65,.1,1.15,.24,'#a9c3cf');b.palm(-.5,.65,.6).palm(.55,.65,.5)},
 15:b=>{for(const[x,z,h]of[[-.6,.1,.9],[-.1,-.3,1.2],[.5,.05,.8],[.15,.4,.55]])b.cyl(.13,.26,h,'#e8c79a',x,0,z,8).cyl(.01,.2,.32,'#a87a55',x,h,z,8);for(const[x,y,z,c]of[[-.65,1.9,0,'#e4572e'],[.55,1.7,-.2,'#7a5cd6']])b.sph(.32,c,x,y,z,1,1.1,1).sph(.323,GD,x,y,z,.35,1.1,1).box(.13,.1,.13,'#7a4a2c',x,y-.58,z).rod([x-.2,y-.24,z],[x-.05,y-.48,z],.008,'#7a4a2c').rod([x+.2,y-.24,z],[x+.05,y-.48,z],.008,'#7a4a2c')},
 17:b=>{b.cyl(1.05,1.1,.07,'#f2d79b',0,0,0,18);for(const[x,z,s]of[[-.2,-.2,1],[.65,.05,.55],[-.8,.25,.4]])b.add(new THREE.ConeGeometry(.95*s,1.25*s,4),'#e3b563',x,.62*s+.05,z,0,.785);b.palm(.3,.7,.6)},
 19:b=>{b.cyl(1.05,1.1,.06,'#f7e3ad',0,0,0,18).sph(.5,'#5c8a52',.15,.35,-.2,.9,2.2,.8).sph(.45,'#6faa55',-.55,.1,-.15,1,1.1,.8);b.rod([-.55,.58,-.15],[.15,1.44,-.2],.008,'#333').box(.17,.12,.12,'#ffc93c',-.18,.92,-.17);b.palm(.8,.45,.85).palm(-.75,.6,.7);b.cyl(.01,.28,.12,'#e4572e',.15,.42,.72,8).rod([.15,0,.72],[.15,.45,.72],.015,W)},
 20:b=>{for(let i=0;i<6;i++)b.box(1.6-i*.22,.18,1.4-i*.2,i%2?'#d6c49a':'#c4ae80',0,i*.18);b.box(.36,1.1,.4,'#e6d8b4',0,0,.42).box(.44,.3,.4,'#c4ae80',0,1.08).box(.52,.07,.48,'#e6d8b4',0,1.38);for(const x of[-.95,.95])b.cyl(.09,.09,.6,'#3a9d5d',x,0,.5).rod([x,.25,.5],[x+.2,.3,.5],.05,'#3a9d5d').rod([x+.2,.3,.5],[x+.2,.5,.5],.05,'#3a9d5d')},
 22:b=>{b.cyl(.24,.42,1.05,'#b5523b',0,0,-.1,8).cyl(.05,.28,.28,'#5b3a2e',0,1.05,-.1,8);for(let i=0;i<4;i++){const a=i*1.571+.4,x=Math.cos(a),y=Math.sin(a);b.rod([0,1.1,.25],[x*.85,1.1+y*.85,.25],.02,'#5b3a2e').add(new THREE.BoxGeometry(.6,.18,.02),W,x*.55-y*.08,1.1+y*.55+x*.08,.25,0,0,a)}const c=['#e4412e',GD,'#e55ba0'];for(let r=0;r<3;r++)for(let i=0;i<9;i++)b.sph(.055,c[r],-.8+i*.2,.12,.5+r*.13).cyl(.01,.01,.1,'#3a9d5d',-.8+i*.2,0,.5+r*.13,4)},
 23:b=>{const m=new B();for(let i=0;i<7;i++){m.cyl(.27,.27,.2,W,0,i*.27).cyl(.32,.32,.07,'#e3d6c0',0,.2+i*.27);for(let k=0;k<8;k++)m.box(.05,.14,.05,'#b9a98d',Math.cos(k*.785)*.265,i*.27+.03,Math.sin(k*.785)*.265)}m.cyl(.2,.2,.24,W,0,1.89);const r=new THREE.Matrix4().makeRotationZ(-.1);for(const[g]of m.g)g.applyMatrix4(r);b.g.push(...m.g);b.cyl(.6,.66,.06,ST);for(const x of[-.85,.8])b.cyl(.01,.13,.9,'#2f7d4a',x,0,.35,7)},
 25:b=>{b.add(new THREE.ConeGeometry(.95,1.9,5),'#7d8aa0',0,.95,-.3,0,.4).add(new THREE.ConeGeometry(.45,.9,5),W,0,1.47,-.3,0,.4).add(new THREE.ConeGeometry(.6,1,5),'#97a3b5',-.65,.5,-.2);b.box(.5,.26,.36,'#a8703a',.5,0,.5).add(new THREE.CylinderGeometry(.33,.33,.66,3),'#7a3f22',.5,.38,.5,1.571,0,1.571,.55,1,1.1);for(const[x,z]of[[-.7,.5],[-.35,.65],[.95,.2]])b.cyl(.01,.17,.5,'#2f7d4a',x,.05,z,7)},
 27:b=>{const c='#a7774f';for(const x of[-1,1])for(const z of[-1,1])b.rod([x*.55,0,z*.55],[x*.25,.75,z*.25],.075,c).rod([x*.25,.75,z*.25],[x*.1,1.4,z*.1],.055,c).rod([x*.1,1.4,z*.1],[0,2.3,0],.04,c,.02);b.box(.72,.08,.72,'#c08f63',0,.72).box(.34,.07,.34,'#c08f63',0,1.38).cyl(.01,.03,.3,c,0,2.25);b.cyl(.12,.12,.1,'#3a9d5d',-.85,0,.5).sph(.2,'#45b866',-.85,.28,.5).sph(.2,'#45b866',.85,.2,.5)},
 28:b=>{b.box(.42,1.5,.42,'#d2b277',-.45).box(.5,.42,.5,'#e3c992',-.45,1.5);for(const r of[0,1.571])b.add(new THREE.CylinderGeometry(.15,.15,.53,16),W,-.45,1.71,0,1.571,0,r);b.box(.02,.12,.02,'#333',-.45,1.7,.27).add(new THREE.ConeGeometry(.36,.6,4),'#4e6b5e',-.45,2.22,0,0,.785);b.box(1.15,.6,.4,'#d2b277',.35);for(let i=0;i<6;i++)b.box(.09,.34,.02,'#7f6a45',-.1+i*.18,.14,.21);b.box(.6,.34,.24,'#e4412e',.35,.05,.6).box(.62,.08,.25,GL,.35,.27,.6)},
 30:b=>{b.box(1.9,.18,1.1,'#d9b98f');for(const[x,s,z]of[[-.55,.62,.05],[-.15,.8,-.05],[.3,.62,.05],[.62,.42,.1]])b.add(new THREE.SphereGeometry(s,12,8,0,3.14,0,1.571),W,x,.18,z-.15,0,1.2,0,.42,1.25,1);b.sph(.05,W,-.6,.1,.75).rod([.4,.02,.75],[.4,.5,.75],.015,'#7a4a2c').add(new THREE.ConeGeometry(.17,.4,3),'#e4572e',.4,.36,.76,0,0,0,1,1,.2)},
 31:b=>{tower(b,-.7,-.2,1.3,.36,'#c98b6a');tower(b,-.2,-.35,1.7,.4,'#a9b7c4');b.box(.24,.4,.24,'#a9b7c4',-.2,1.7,-.35).cyl(.01,.04,.45,W,-.2,2.1,-.35);tower(b,.35,-.3,1.05,.36,'#d8c49e');tower(b,.8,-.1,1.45,.32,'#8199ad');b.box(.5,.2,.26,GD,.1,.06,.55).box(.26,.14,.24,GL,.1,.24,.55);for(const x of[-.65,.75])b.sph(.18,'#45b866',x,.32,.5).cyl(.03,.03,.2,'#7a4a2c',x,0,.5)},
};
const cards=(b,c)=>{for(let i=0;i<5;i++)b.box(.95,.05,1.2,i%2?W:c,-.45,.02+i*.055,0,i*.05)};
export const SPECIAL={
 start:b=>{for(let i=0;i<6;i++)b.box(1.9,.1,.2,i%2?'#c48a55':'#b57943',0,.1,-.6+i*.24);for(const x of[-.85,.85])b.cyl(.07,.08,1.5,'#8a4f2c',x,0,-.1).sph(.12,GD,x,1.58,-.1);b.box(1.95,.42,.08,'#ff5a47',0,1.1,-.1).tor(.24,.05,W,0,1.95,-.1).rod([0,1.7,-.1],[0,2.1,-.1],.03,W)},
 fund:b=>{b.box(1.15,.5,.75,'#a5632f',-.1,0,-.1).add(new THREE.CylinderGeometry(.375,.375,1.15,12,1,false,0,3.1416),'#8a4f2c',-.1,.66,-.42,0,0,1.571,1,1,1);b.box(1.19,.08,.79,GD,-.1,.2,-.1).box(.2,.24,.06,GD,-.1,.3,.3);for(let i=0;i<14;i++)b.sph(.09,'#ffd95a',-.5+(i%7)*.14,.53+(i%3)*.05,-.05+(i%2)*.18,1,.5,1);for(let i=0;i<4;i++)b.cyl(.13,.13,.07,i%2?'#ffd95a':GD,.75,i*.07,.35)},
 chance:b=>{b.cyl(.6,.75,.2,'#ffa928',0,0,-.1,18).cyl(.07,.07,.4,W,0,.2,-.1);b.sph(.6,'#fff3cf',0,1.15,-.1).tor(.62,.06,'#ff5a47',0,1.15,-.1,1.571).add(new THREE.ConeGeometry(.13,.5,4),'#ff5a47',.18,1.36,.45,0,0,-.75).add(new THREE.ConeGeometry(.13,.5,4),'#33407f',-.16,1.0,.45,0,0,2.39).sph(.08,GD,0,1.18,.55)},
 jail:b=>{b.box(1.9,.14,1.5,'#8d8a86').box(1.9,.18,1.5,'#6d6a78',0,1.45).box(1.7,1.35,.1,'#a5a19b',0,.12,-.65);for(let i=0;i<8;i++)b.cyl(.035,.035,1.35,'#3b2b4a',-.84+i*.24,.12,.65,6);for(let i=0;i<5;i++)for(const x of[-.88,.88])b.cyl(.035,.035,1.35,'#3b2b4a',x,.12,-.5+i*.25,6);b.box(.6,.25,.35,'#a5632f',.3,.14,-.35).add(new THREE.ConeGeometry(.3,.4,4),'#ff5a47',0,1.8,0,0,.785)},
 fest:b=>{b.cyl(1.05,1.1,.07,'#f7e3ad',0,0,0,18).cyl(.55,.55,.12,'#ff5a47',0,.07,0,16).cyl(.05,.05,1.3,W,0,.1);for(let i=0;i<8;i++)b.add(new THREE.ConeGeometry(.75,.5,3,1,false,i*.785,.785),i%2?'#ff5a47':W,0,1.6,0);b.sph(.09,GD,0,1.9,0);for(let i=0;i<4;i++){const a=i*1.571+.6;b.cyl(.02,.02,.75,GD,Math.cos(a)*.45,.7,Math.sin(a)*.45,5).sph(.14,['#2f9bf0','#e55ba0','#2fb573',GD][i],Math.cos(a)*.45,.6,Math.sin(a)*.45,1.3,.8,.8)}b.palm(-.95,-.3,1.2).palm(.95,-.3,1)},
 gojail:b=>{b.cyl(1.1,1.15,.06,'#2aa9b0',0,0,0,20).box(1.5,.32,.62,W,0,.08).add(new THREE.ConeGeometry(.31,.5,4),W,.98,.24,0,0,.785,-1.571,.72,1,1.0).box(1.52,.1,.64,'#33407f',0,.2).box(.7,.34,.46,'#d7e3ea',-.15,.4).box(.72,.14,.48,'#33407f',-.15,.5).cyl(.04,.04,.4,'#777',-.3,.74).sph(.13,'#ff2f2f',-.05,.82).sph(.13,'#2f6bff',-.3,1.18)},
 4:b=>{b.cyl(1.1,1.15,.06,'#2aa9b0',0,0,0,20).box(1.7,.3,.7,'#ff5a47',0,.06).box(1.4,.24,.58,W,0,.36).box(1,.22,.48,W,-.05,.6);for(let i=0;i<6;i++)b.box(.12,.09,.6,GL,-.55+i*.21,.44);b.cyl(.13,.15,.42,GD,-.25,.82).cyl(.14,.14,.09,'#33407f',-.25,1.12)},
 21:b=>{b.cyl(1.1,1.15,.06,'#2aa9b0',0,0,0,20).sph(.3,GD,0,.75,0,3,1,1).box(.42,.05,2,W,.15,.98).box(.2,.4,.05,'#ff5a47',-.78,.85).box(.24,.04,.7,W,-.78,.95);for(const z of[-.38,.38])b.sph(.1,'#ff5a47',.05,.14,z,6,1,1).rod([.2,.2,z],[.15,.6,z*.5],.025,'#777');b.box(.04,.7,.08,'#3b2b4a',.92,.42).sph(.17,GL,.45,.95,0,1.4,1,1)}
};
export const TOKEN={
 jukung:(b,c)=>{b.sph(.3,c,0,.2,0,.7,.55,2).box(.2,.06,.8,'#8a4f2c',0,.3);for(const x of[-.42,.42])b.rod([x,.08,-.45],[x,.08,.45],.045,GD);for(const z of[-.2,.2])b.rod([-.42,.1,z],[.42,.1,z],.022,'#8a4f2c');b.rod([0,.3,0],[0,1.15,0],.03,'#8a4f2c').add(new THREE.ConeGeometry(.36,.8,3),W,0,.78,-.02,0,1.571,0,.95,1,.12).add(new THREE.ConeGeometry(.18,.4,3),c,0,.95,.03,0,1.571,0,.95,1,.2)},
 penyu:(b,c)=>{b.dome(.42,c,0,.18,0,.85).sph(.4,'#f3e2b0',0,.18,0,1,.25,1);for(let i=0;i<6;i++)b.sph(.1,GD,Math.cos(i)*.25,.42,Math.sin(i)*.25,1,.5,1);b.sph(.1,GD,0,.54,0,1,.4,1).sph(.17,'#7cc47f',0,.34,.5);for(const x of[-.08,.08])b.sph(.04,'#2a1833',x,.4,.64);for(const x of[-1,1])b.sph(.14,'#7cc47f',x*.42,.12,.25,1.4,.4,.8).sph(.12,'#7cc47f',x*.36,.1,-.3,1.1,.4,.8)},
 becak:(b,c)=>{for(const x of[-.28,.28])b.tor(.2,.035,'#3b2b4a',x,.22,.25,0,1.571);b.tor(.2,.035,'#3b2b4a',0,.22,-.45,0,1.571).box(.5,.28,.36,c,0,.25,.22).box(.5,.4,.08,c,0,.4,.02).add(new THREE.CylinderGeometry(.34,.34,.52,10,1,false,0,3.14),GD,0,.78,.14,0,0,1.571,.55,1,1);b.rod([0,.35,0],[0,.24,-.45],.03,'#777').rod([0,.24,-.35],[0,.6,-.35],.025,'#777').box(.14,.06,.18,'#3b2b4a',0,.6,-.37);for(const x of[-.24,.24])b.rod([x,.5,.05],[x,.85,.05],.02,W)},
 balon:(b,c)=>{b.sph(.42,c,0,.98,0,1,1.12,1).sph(.423,GD,0,.98,0,.45,1.12,1).sph(.423,GD,0,.98,0,1,1.12,.45).cyl(.13,.12,.18,'#a5632f',0,.06);for(const x of[-1,1])for(const z of[-1,1])b.rod([x*.1,.22,z*.1],[x*.2,.65,z*.2],.012,'#8a4f2c')},
 kopi:(b,c)=>{b.cyl(.46,.4,.06,W,0,.03,0,18).cyl(.34,.24,.42,c,0,.09,0,18).cyl(.3,.3,.02,'#4a2a18',0,.5,0,18).tor(.13,.04,c,.38,.32,0).sph(.06,W,-.06,.72,0).sph(.08,W,.05,.86,0).sph(.05,W,-.02,1,0)},
 layang:(b,c)=>{b.add(new THREE.OctahedronGeometry(.5),c,0,.85,0,0,0,0,.8,1.05,.12).add(new THREE.OctahedronGeometry(.26),GD,0,.9,0,0,0,0,.8,1.05,.3);for(let i=0;i<4;i++)b.add(new THREE.OctahedronGeometry(.08),i%2?c:GD,Math.sin(i*1.6)*.1,.3-i*.07+.05,-.05-i*.09,0,0,1.2,1,2,.4);b.cyl(.2,.24,.06,'#8a4f2c')}
};
// Maskot orisinal: Cilo si kancil pelaut
export function mascot(m='happy'){
 const b=new B(),F='#b8713a',D='#8f5227',C='#fbe6c4',I='#2a1833';
 for(const x of[-.2,.2])b.rod([x,.08,0],[x*.9,.7,0],.06,D,.1).sph(.1,I,x,.07,.05,1,.7,1.4);
 b.sph(.42,F,0,.98,0,.95,1.1,.85).sph(.36,C,0,.95,.12,.75,1,.8);
 b.sph(.43,'#12908e',0,1.02,-.03,1.02,.85,.88).sph(.3,C,0,.98,.2,.6,.95,.75);
 b.tor(.24,.09,'#ff5a47',0,1.4,0,1.571).add(new THREE.ConeGeometry(.13,.36,4),'#ff5a47',.14,1.2,.36,-.2,0,3.3);
 b.sph(.46,F,0,1.86,0,1,.95,.92).sph(.26,C,0,1.7,.33,.95,.72,.95).sph(.085,I,0,1.8,.58,1.2,.8,.8);
 b.sph(.16,C,0,2.2,.22,.6,.9,.6);
 for(const x of[-1,1]){const t=m=='sad'?1.9:.75;b.sph(.2,F,x*(m=='sad'?.56:.5),m=='sad'?1.86:2.22,-.05,.6,1.6,.4,-x*t).sph(.15,'#ffb9a0',x*(m=='sad'?.56:.5),m=='sad'?1.86:2.22,.02,.55,1.5,.35,-x*t);
  const e=m=='shock'?1.25:1;b.sph(.135*e,W,x*.2,1.93,.36,.95,1.1,.5).sph(.08*(m=='shock'?.7:1),I,x*.19,m=='sad'?1.89:1.94,.43,1,1.15,.5).sph(.025,W,x*.19+.03,1.98,.475);
  b.rod([x*.1,m=='sad'?2.17:2.13,.4],[x*.3,m=='sad'?2.07:m=='shock'?2.19:2.14,.36],.022,D);
  const s=[x*.34,1.2,.02];let el,h;
  if(m=='cheer')el=[x*.68,1.45,.1],h=[x*.72,1.95,.15];else if(m=='shock')el=[x*.72,1.3,.2],h=[x*.5,1.68,.36];else if(m=='sad')el=[x*.5,.95,.2],h=[x*.16,.92,.5];else el=x>0?[.7,1.35,.12]:[-.68,1.02,.05],h=x>0?[.82,1.82,.2]:[-.36,.82,.3];
  b.rod(s,el,.095,'#12908e',.08).rod(el,h,.07,F).sph(.1,D,...h)}
 if(m=='sad')b.tor(.07,.018,I,0,1.55,.565,0,0,3.14);else if(m=='shock')b.sph(.075,'#7c2436',0,1.6,.55,.9,1.2,.5);else b.sph(.1,'#7c2436',0,1.64,.545,1.1,.55,.4).sph(.055,'#ff8a7a',0,1.62,.575,1,.5,.4);
 for(const x of[-.14,.14])b.tor(.12,.03,GD,x,2.32,.24,-.6);
 b.sph(.1,C,0,.95,-.4);return b.mesh()}
export const house=lv=>{const b=new B();if(lv>=4){b.box(.95,.34,.4,'#ff8a5c').box(.65,.3,.36,W,0,.34).box(.35,.24,.32,'#ff8a5c',0,.64);for(let i=0;i<5;i++)b.box(.09,.13,.02,GL,-.36+i*.18,.1,.21);b.add(new THREE.ConeGeometry(.26,.2,4),'#12908e',0,.98,0,0,.785)}
 else for(let i=0;i<lv;i++){const x=(i-(lv-1)/2)*.52;b.box(.34,.24,.32,W,x).add(new THREE.ConeGeometry(.31,.24,4),'#ff5a47',x,.36,0,0,.785).box(.08,.14,.02,'#8a4f2c',x,0,.165)}return b.mesh()};
