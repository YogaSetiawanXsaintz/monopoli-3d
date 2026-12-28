// Memuat GLB dari folder models/. Daftar filenya dibuat otomatis (tools/daftar.mjs).
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {CHARS} from './data.js';
import {APP,SITE} from './sambungan.js';
const got={},BASE=CHARS.map(c=>({...c}));let ver='';
export const custom=k=>got[k];
const json=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);try{const r=await fetch(u+'models/daftar.json?t='+Date.now(),{cache:'no-store',signal:c.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(t)}};
// APK: model bawaan APK dipakai bila sama, yang lebih baru diambil dari situs
let isi;const list=async()=>{if(!APP)return json('');isi??=await json('');const d=await json(SITE);if(!d?.model)return ver?null:isi;for(const[k,f]of Object.entries(d.model))f.base=isi?.model[k]?.v==f.v?'':SITE;return d};
async function load(k,f){const r=await fetch(`${f.base||''}models/${f.file.split('/').map(encodeURIComponent).join('/')}?v=${f.v}`);if(!r.ok)throw Error(r.status);const buf=await r.arrayBuffer();
 const cib=window.createImageBitmap;window.createImageBitmap=undefined; // tekstur dibaca lewat <img>, jalan di semua tempat
 let L;try{L=new GLTFLoader()}finally{}const g=await new Promise((a,b)=>{L.parse(buf,'',a,b);window.createImageBitmap=cib});return{v:f.v,set:f.atur||{},clips:g.animations||[],make:()=>clone(g.scene)}}
// kembalikan daftar slot yang berubah; onp(selesai,total)
export async function sync(onp){const d=await list();if(!d||d.versi==ver)return new Set();const ch=new Set(),need=Object.entries(d.model).filter(([k,f])=>got[k]?.v!=f.v);let n=0;
 for(const k of Object.keys(got))if(!d.model[k]){delete got[k];ch.add(k)}
 const q=[...need],work=async()=>{for(let e;e=q.shift();){try{got[e[0]]=await load(...e);ch.add(e[0])}catch(x){console.warn('Model gagal dimuat:',e[1].file,x)}onp?.(++n,need.length)}};await Promise.all([work(),work(),work()]);
 const all=BASE.map(c=>({...c}));for(const k of Object.keys(d.model)){if(!got[k]||!k.startsWith('karakter/'))continue;const id=k.slice(9),nm=d.model[k].nama;const c=all.find(c=>c.id==id);if(c){if(nm)c.name=nm}else all.push({id,name:nm||id.replace(/-/g,' ').replace(/\b\w/g,x=>x.toUpperCase())})}
 CHARS.splice(0,CHARS.length,...all);ver=d.versi;return ch}
