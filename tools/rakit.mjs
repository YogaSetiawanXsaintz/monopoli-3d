// Menyusun game siap terbit di _site/ (untuk web dan APK). Semua pustaka dan huruf ikut di dalamnya, jadi tidak bergantung CDN.
import {cpSync,rmSync,mkdirSync,readFileSync as R,writeFileSync as W} from 'node:fs';
const o='_site/',v=o+'vendor/',n='node_modules/';rmSync(o,{recursive:true,force:true});mkdirSync(v,{recursive:true});
for(const f of['style.css','flags.png','src','models'])cpSync(f,o+f,{recursive:true,filter:s=>!/\.gitkeep$|atur\.json$/.test(s)});
cpSync(n+'three/build/three.module.min.js',v+'three.js');for(const f of['loaders/GLTFLoader.js','utils/BufferGeometryUtils.js','utils/SkeletonUtils.js','environments/RoomEnvironment.js','geometries/RoundedBoxGeometry.js'])cpSync(n+'three/examples/jsm/'+f,v+'jsm/'+f);
cpSync(n+'@supabase/supabase-js/dist/umd/supabase.js',v+'supabase.js');
let css='';for(const[p,q,w]of[['lilita-one','Lilita One',400],...[500,600,700,800].map(w=>['baloo-2','Baloo 2',w])])for(const s of['latin-ext','latin']){const f=`${p}-${s}-${w}-normal.woff2`;cpSync(`${n}@fontsource/${p}/files/${f}`,v+f);css+=`@font-face{font-family:'${q}';font-weight:${w};font-display:swap;src:url(${f}) format('woff2');unicode-range:${s=='latin'?'U+0000-00FF,U+2000-206F,U+20AC,U+2212,U+2192':'U+0100-02BA'}}\n`}W(v+'huruf.css',css);
const ganti=(s,a,b)=>{if(!s.match(a))throw Error('tidak ketemu: '+a);return s.replace(a,b)};
let h=R('index.html','utf8');h=ganti(h,/https:\/\/fonts\.googleapis\.com[^"]+/,'vendor/huruf.css');h=ganti(h,/https:\/\/cdn[^"]+three\.module\.min\.js/,'./vendor/three.js');h=ganti(h,/https:\/\/cdn[^"]+examples\/jsm\//,'./vendor/jsm/');W(o+'index.html',h);
let c=R('src/sambungan.js','utf8');W(o+'src/sambungan.js',ganti(c,/https:\/\/cdn[^']+supabase\.js/,'vendor/supabase.js'));W(o+'.nojekyll','');console.log('_site siap');
