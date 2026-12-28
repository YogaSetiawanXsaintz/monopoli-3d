import * as ui from './ui.js';
import * as sc from './world.js';
import * as G from './game.js';
import {sync} from './aset.js';
await sync((n,t)=>{const e=document.querySelector('#ld');if(e)e.textContent=`Memuat model ${n}/${t}`});
await ui.boot();
// kalau ada model baru di server, pasang tanpa memasang ulang game
let busy=false;const cek=async()=>{if(busy||document.hidden)return;busy=true;try{const c=await sync();if(c.size){sc.reload(c);ui.refresh()}}finally{busy=false}};
addEventListener('visibilitychange',cek);setTimeout(ui.cekApk,1500);addEventListener('visibilitychange',()=>document.hidden||ui.cekApk());setInterval(cek,5*60e3);
let last=performance.now();const loop=n=>{const d=Math.min(.05,(n-last)/1000);last=n;if(!window.__man){sc.step(d);sc.draw()}requestAnimationFrame(loop)};requestAnimationFrame(loop);
if(window.__man)window.__t={sc,G,cek,room:await import('./room.js')};
