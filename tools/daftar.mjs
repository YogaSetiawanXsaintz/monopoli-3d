// Membaca folder models/ lalu menulis models/daftar.json. Dijalankan otomatis oleh GitHub setiap kali kamu mengunggah file.
import {readdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';import {createHash} from 'node:crypto';
import {TILES,slug} from '../src/data.js';
const ok=new Set([...TILES.map(t=>t.slot),'benda/dadu','benda/rumah','benda/resor','benda/kota']),atur=existsSync('models/atur.json')?JSON.parse(readFileSync('models/atur.json','utf8')):{},model={};let salah=0;
for(const d of['karakter','negara','petak','benda']){if(!existsSync('models/'+d))continue;for(const f of readdirSync('models/'+d).sort()){if(!/\.glb$/i.test(f))continue;const k=d+'/'+slug(f.replace(/\.glb$/i,''));if(d!='karakter'&&!ok.has(k)){salah++;console.log(`::warning::Nama tidak dikenal: models/${d}/${f}`);continue}
 const b=readFileSync(`models/${d}/${f}`),{nama,...a}=atur[k]||{},v=createHash('sha1').update(b).update(JSON.stringify(atur[k]||{})).digest('hex').slice(0,10);if(b.length>8e6)console.log(`::warning::${f} ${(b.length/1e6).toFixed(1)} MB, berat untuk HP`);model[k]={file:`${d}/${f}`,v,...(nama&&{nama}),...(Object.keys(a).length&&{atur:a})}}}
writeFileSync('models/daftar.json',JSON.stringify({versi:createHash('sha1').update(JSON.stringify(model)).digest('hex').slice(0,10),model},null,1));console.log(Object.keys(model).length+' model terpasang'+(salah?`, ${salah} dilewati`:''));
