import * as THREE from 'three';
import {B,LAND,SPECIAL} from './models.js';
const W='#fffaf0',GD='#ffc93c',GL='#8fd3e8';
const twr=(b,x,z,h,w,c)=>{b.box(w,h,w,c,x,0,z);for(let y=.15;y<h-.1;y+=.22)b.box(w+.02,.07,w+.02,GL,x,y,z)};
export const onion=(b,x,y,z,r,c)=>b.sph(r,c,x,y+r*.7,z,1,.95,1).add(new THREE.ConeGeometry(r*.62,r*1.3,12),c,x,y+r*1.95,z).sph(r*.14,GD,x,y+r*2.7,z);
const X={
 sg:b=>{for(const x of[-.65,0,.65]){b.box(.34,1.5,.5,'#dfe8ec',x,0,-.2);for(let y=.15;y<1.4;y+=.22)b.box(.36,.08,.52,GL,x,y,-.2)}b.box(2,.14,.6,'#7fb069',0,1.5,-.2).box(2.1,.07,.7,W,0,1.46,-.2);b.cyl(1,1.05,.06,'#2aa9b0',0,0,.35,20);for(let i=0;i<5;i++)b.add(new THREE.ConeGeometry(.12,.45,5),W,-.4+i*.2,.28,.62,-.35,0,(2-i)*.28);},
 ph:b=>{for(let i=0;i<5;i++)b.cyl(1.05-i*.18,1.1-i*.18,.2,i%2?'#59b36a':'#83cf6c',.1,i*.2,-.35,14);b.box(1.05,.34,.42,'#e84f3d',-.1,.12,.6).box(1.05,.05,.44,GD,-.1,.24,.6).box(.8,.24,.38,GL,-.2,.46,.6).box(.95,.07,.46,'#2f6bd8',-.2,.7,.6);for(const x of[-.45,.25])for(const z of[.4,.8])b.add(new THREE.CylinderGeometry(.12,.12,.06,12),'#333',x,.12,z,1.571);b.palm(.85,.5,.9)},
 nz:b=>{b.add(new THREE.ConeGeometry(.8,1.5,7),'#7f94a8',-.25,.75,-.35).add(new THREE.ConeGeometry(.36,.68,7),W,-.25,1.17,-.35).add(new THREE.ConeGeometry(.55,.9,6),'#98abb9',.55,.45,-.35).cyl(1.05,1.1,.08,'#7ed069',0,0,0,18);for(const[x,z]of[[-.55,.5],[.15,.6],[.7,.35]]){b.sph(.18,W,x,.33,z,1.25,1,1).sph(.09,'#3a3340',x+.22,.37,z);for(const d of[-.1,.1])b.cyl(.025,.025,.16,'#3a3340',x+d,.08,z)}},
 ca:b=>{b.cyl(.09,.2,1.5,'#d5dce0',-.35,0,-.2).cyl(.34,.2,.16,'#b8c4ca',-.35,1.45,-.2).cyl(.3,.34,.12,'#e4412e',-.35,1.61,-.2).cyl(.02,.07,.7,'#d5dce0',-.35,1.73,-.2);for(const[x,z,s,c]of[[.5,-.1,1,'#e8502f'],[.85,.35,.75,'#ff8c2b'],[-.85,.35,.7,'#e8502f'],[.2,.55,.55,'#ffb02e']])b.cyl(.05*s,.07*s,.5*s,'#7a4a2c',x,0,z).sph(.34*s,c,x,.72*s,z).sph(.24*s,c,x+.18*s,.6*s,z+.1)},
 sa:b=>{b.cyl(1.08,1.12,.07,'#f2d79b',0,0,0,18).sph(.6,'#eec981',-.5,.02,-.45,1.2,.5,.8);b.box(.5,1.5,.34,'#a9d3dd',.2,0,-.3);for(const s of[-1,1])b.rod([.2+s*.2,1.45,-.3],[.2+s*.2,2.1,-.3],.07,'#a9d3dd');b.rod([.0,2.1,-.3],[.4,2.1,-.3],.07,'#a9d3dd');b.sph(.24,'#c98f4c',-.45,.5,.5,1.35,.8,.7).sph(.15,'#c98f4c',-.45,.7,.5).rod([-.18,.5,.5],[.02,.85,.5],.055,'#c98f4c').sph(.09,'#c98f4c',.08,.88,.5,1.4,.9,.9);for(const x of[-.62,-.28])for(const z of[.42,.58])b.cyl(.035,.035,.42,'#a8733a',x,.05,z);b.palm(.8,.45,1)},
 ru:b=>{b.box(1.3,.3,.9,W).cyl(.24,.28,1,'#c8402f',0,.3,0,8).add(new THREE.ConeGeometry(.24,.5,8),'#2f9b63',0,1.55,0);onion(b,0,1.75,0,.14,GD);for(const[x,z,h,c,d]of[[-.5,.25,.6,'#2f8fe0','#c8402f'],[.5,.25,.6,'#35a866','#d9553f'],[-.42,-.3,.85,'#ffb02e','#c8402f'],[.42,-.3,.85,'#e0508f','#d9553f']]){b.cyl(.17,.19,h,d,x,.3,z,10).cyl(.2,.2,.07,W,x,.3+h,z,10);onion(b,x,.34+h,z,.22,c)}},
 es:b=>{b.box(1.2,.5,.7,'#dbb27a',0,0,-.1);for(const[x,z,h]of[[-.45,.15,1.15],[-.17,.15,1.5],[.17,.15,1.5],[.45,.15,1.15],[0,-.25,1.9]])b.cyl(.07,.16,h,'#d1a468',x,.3,z,9).add(new THREE.ConeGeometry(.08,.25,8),'#e8502f',x,.4+h,z).sph(.05,GD,x,.55+h,z);b.dome(.14,'#8a6236',0,.02,.26).palm(-.9,.4,.8).palm(.9,.4,.7)},
 de:b=>{b.box(1.8,.12,.8,'#cbb38b');for(let i=0;i<6;i++)b.cyl(.09,.1,.85,'#ead7ae',-.75+i*.3,.12,.15,10).cyl(.09,.1,.85,'#ead7ae',-.75+i*.3,.12,-.2,10);b.box(1.8,.22,.65,'#d9c394',0,.97).box(1,.18,.5,'#ead7ae',0,1.19);for(const x of[-.24,-.08,.08,.24])b.sph(.08,'#4f8f7a',x,1.5,.12,.7,1,1.4);b.box(.3,.14,.24,'#4f8f7a',0,1.38,-.1).rod([0,1.5,-.1],[0,1.85,-.1],.05,'#4f8f7a')}
};
export const model=m=>{const b=new B();(X[m]||LAND[m]||SPECIAL[m])(b);return b};
// ---------- karakter orisinal ----------
export const HERO={
 raka:{skin:'#ffd2ae',hair:'#5b3320',coat:'#12a594',trim:'#ffd23f',shirt:'#fff',pants:'#2c3f7a',shoe:'#fff3df',hat:'crown'},
 nala:{skin:'#e8ad7e',hair:'#2a1c2b',coat:'#ff7a2f',trim:'#fff0d0',shirt:'#fff',pants:'#5a3b8c',shoe:'#ffd23f',hat:'pilot',long:1},
 togi:{skin:'#ffdcb8',hair:'#c5622a',coat:'#3a5bd0',trim:'#ff5a7d',shirt:'#fff6d8',pants:'#7a4a2c',shoe:'#e8502f',hat:'cap',glass:1},
 mika:{skin:'#ffd9c0',hair:'#8a3f6b',coat:'#ff6fa5',trim:'#fff',shirt:'#fff7d6',pants:'#3f8fd6',shoe:'#fff',hat:'flower',long:1}};
export function kid(o,mood='happy'){const b=new B(),I='#2b1a22';
 const S=(r,c,x,y,z,a=1,d=1,e=1,rx=0,ry=0,rz=0)=>b.add(new THREE.SphereGeometry(r,...(r<.13?[12,8]:r<.32?[18,13]:[28,20])),c,x,y,z,rx,ry,rz,a,d,e);
 for(const x of[-.2,.2]){S(.2,o.shoe,x,.14,.07,.95,.72,1.45);b.rod([x,.2,0],[x*.9,.75,0],.15,o.pants,.17)}
 S(.4,o.pants,0,.78,0,.95,.6,.78);S(.42,o.coat,0,1.1,0,1,1.05,.8);S(.3,o.shirt,0,1.12,.13,.62,1.15,.82);
 for(const x of[-1,1])b.rod([x*.19,.78,.29],[x*.2,1.4,.24],.04,o.trim);b.add(new THREE.TorusGeometry(.37,.05,10,26),o.trim,0,.82,0,1.571,0,0,1,.8,1);
 b.add(new THREE.TorusGeometry(.2,.09,12,24),o.trim,0,1.43,.02,1.571);
 // kepala
 S(.72,o.skin,0,2.08,0,1.06,.96,.95);for(const x of[-1,1]){S(.14,o.skin,x*.75,2,0,.7,1,.8);S(.09,'#ff9f8a',x*.47,1.83,.54,1.1,.65,.4)}
 S(.77,o.hair,0,2.24,-.14,1.05,.95,.97);
 if(o.long){S(.62,o.hair,0,1.78,-.32,1.18,1.2,.62);for(const x of[-1,1])S(.24,o.hair,x*.66,1.72,.05,.75,1.9,.9,0,0,x*.1)}
 for(let i=0;i<6;i++){const a=(i-2.5)*.33;S(.23,o.hair,Math.sin(a)*.67,2.56-Math.abs(a)*.12,Math.cos(a)*.52,.95,.72,.8,.4,0,-a*.7+.35)}
 if(!o.long&&o.hat!='cap')for(const[x,y,z,r]of[[-.55,2.75,-.25,.7],[.6,2.7,-.3,-.7],[.1,2.95,-.25,.1],[-.2,2.9,-.5,.3]])b.add(new THREE.ConeGeometry(.2,.42,10),o.hair,x,y,z,-.5,0,r);
 // wajah
 for(const x of[-1,1]){
  if(mood=='cheer'||mood=='sad'){b.add(new THREE.TorusGeometry(.13,.034,8,18,3.14),I,x*.28,mood=='sad'?2.06:1.99,.655,0,x*.38,mood=='sad'?3.14:0);if(mood=='sad')S(.07,'#6cc9ff',x*.34,1.82,.63,.8,1.5,.6)}
  else{const k=mood=='shock'?1.18:1;S(.175*k,'#fff',x*.28,2.01,.585,.82,1.12,.5,0,x*.35);S(.12*(mood=='shock'?.75:1),o.hair=='#2a1c2b'?'#5a2f8a':'#7a4320',x*.275,2,.655,.9,1.12,.4,0,x*.35);S(.075*(mood=='shock'?.8:1),I,x*.275,2,.69,.9,1.12,.4,0,x*.35);S(.034,'#fff',x*.275+.045,2.06,.715)}
  const up=mood=='shock'?.09:0,t=mood=='sad'?-.1:.05;b.rod([x*.17,2.3+up+(mood=='sad'?.05:0),.67],[x*.4,2.29+up-(mood=='sad'?.07:.01),.57],.034,o.hair)}
 S(.05,'#f2a583',0,1.9,.69);
 if(mood=='sad')b.add(new THREE.TorusGeometry(.09,.026,8,16,3.14),I,0,1.67,.655);
 else{const s=mood=='shock'?[.6,1.15]:[1.15,.8];S(.15,'#8c2436',0,1.72,.6,s[0],s[1],.45,.18);S(.09,'#ff7b7b',0,1.67,.645,s[0],.5,.35,.18);if(mood!='shock')S(.1,'#fff',0,1.785,.645,.95,.3,.3)}
 if(o.glass)for(const x of[-.28,.28])b.add(new THREE.TorusGeometry(.215,.028,10,28),'#e8502f',x,2,.7,0,x*1.1).rod([-.07,2.03,.735],[.07,2.03,.735],.022,'#e8502f');
 // penutup kepala
 if(o.hat=='crown'){b.add(new THREE.CylinderGeometry(.36,.31,.2,28,1,false),GD,.16,3.03,-.08,-.1,0,-.2);for(let i=0;i<5;i++){const a=i*1.2566;b.add(new THREE.ConeGeometry(.1,.26,10),GD,.2+Math.cos(a)*.29,3.22-Math.cos(a)*.06,-.1+Math.sin(a)*.29,-.1,0,-.2);S(.05,i%2?'#ff4f64':'#26c0ae',.22+Math.cos(a)*.3,3.37-Math.cos(a)*.06,-.12+Math.sin(a)*.3)}}
 if(o.hat=='pilot'){b.add(new THREE.TorusGeometry(.75,.055,8,36),'#7a4326',0,2.56,-.1,1.35);for(const x of[-.22,.22]){b.add(new THREE.CylinderGeometry(.21,.21,.12,24),'#ffd23f',x,2.66,.58,1.25,0,0);b.add(new THREE.CylinderGeometry(.165,.165,.14,24),'#7fd8f5',x,2.665,.585,1.25,0,0)}}
 if(o.hat=='cap'){b.add(new THREE.SphereGeometry(.76,30,14,0,6.2832,0,1.25),o.coat,0,2.42,-.14,0,0,0,1.04,.82,1).add(new THREE.CylinderGeometry(.5,.5,.06,28,1,false,-1.571,3.1416),'#24398f',0,2.66,.42,.22,0,0,1,1,.8);S(.1,GD,0,2.8,.58,1,1,.5);b.add(new THREE.TorusGeometry(.73,.045,8,36),o.trim,0,2.68,-.14,1.571)}
 if(o.hat=='flower'){for(let i=0;i<6;i++){const a=i*1.047;S(.13,'#fff',-.52+Math.cos(a)*.17,2.78+Math.sin(a)*.17,.36,1,1,.5)}S(.11,GD,-.52,2.78,.42,1,1,.7)}
 // tangan
 for(const x of[-1,1]){const s=[x*.36,1.28,.02];let e,h;if(mood=='cheer')e=[x*.72,1.42,.08],h=[x*.88,1.95,.14];else if(mood=='shock')e=[x*.72,1.25,.25],h=[x*.72,1.68,.5];else if(mood=='sad')e=[x*.52,.95,.18],h=[x*.2,.88,.42];else e=x>0?[.72,1.35,.12]:[-.7,1.02,.02],h=x>0?[.95,1.8,.24]:[-.42,.82,.28];
  b.rod(s,e,.14,o.coat,.13).rod(e,h,.13,o.coat,.14);S(.13,o.coat,...e);const m=e.map((v,i)=>v+(h[i]-v)*.85);S(.15,o.trim,...m,1,.7,1);S(.17,o.skin,...h)}
 return b}
export const house=n=>{const b=new B();for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.62;b.box(.44,.32,.4,W,x).add(new THREE.ConeGeometry(.4,.3,4),'#ff5a4d',x,.47,0,0,.785).box(.12,.18,.02,'#8a4f2c',x,0,.2)}return b};
