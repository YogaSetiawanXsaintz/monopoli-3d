// Dijalankan GitHub sebelum terbit: semua GLB yang terlalu berat diringankan (file aslinya di repo tidak diubah).
import {readdirSync,readFileSync,existsSync,renameSync,statSync} from 'node:fs';
import {ringankan} from './ringankan.mjs';
const MAKS={karakter:45000,negara:15000,petak:15000,benda:15000};
for(const d in MAKS){if(!existsSync('models/'+d))continue;for(const f of readdirSync('models/'+d)){if(!/\.glb$/i.test(f))continue;const p=`models/${d}/${f}`,b=readFileSync(p);let j;
 try{j=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));const m=d=='benda'&&/^kota\./i.test(f)?120000:MAKS[d],tri=j.meshes.flatMap(m=>m.primitives).reduce((a,p)=>a+j.accessors[p.indices??p.attributes.POSITION].count/3,0),kunci=(j.extensionsRequired||[]).some(e=>/draco|meshopt/i.test(e));
 if(!kunci&&tri<=m*1.3&&b.length<2.5e6)continue;const r=await ringankan(p,p+'.tmp.glb',m,d=='karakter'?1024:512);renameSync(p+'.tmp.glb',p);console.log(`${p}: ${r[0]} -> ${r[1]} segitiga, ${(b.length/1e6).toFixed(1)} -> ${(statSync(p).size/1e6).toFixed(1)} MB`)}
 catch(e){console.log(`::warning::${p} gagal diringankan: ${e.message}`)}}}
