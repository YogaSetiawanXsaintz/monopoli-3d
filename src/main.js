import * as ui from './ui.js';
import * as sc from './world.js';
import * as G from './game.js';
import {sync} from './aset.js';
await sync((n,t)=>{const e=document.querySelector('#ld');if(e)e.textContent=`Memuat model ${n}/${t}`});
await ui.boot();
// kalau ada model baru di server, pasang tanpa memasang ulang game
let busy=false;const cek=async()=>{if(busy||document.hidden)return;busy=true;try{const c=await sync();if(c.size){sc.reload(c);ui.refresh()}}finally{busy=false}};
addEventListener('visibilitychange',cek);setTimeout(ui.cekApk,1500);addEventListener('visibilitychange',()=>document.hidden||ui.cekApk());setInterval(cek,5*60e3);
// Paling banyak 60 gambar per detik, 30 saat tidak ada yang bergerak (HP tidak cepat panas).
let last=performance.now(),cnt=0,t0=last,slow=0,warm=0;
const loop=n=>{requestAnimationFrame(loop);if(window.__man)return;const diam=sc.quiet(),gap=n-last;if(gap<(diam?30:14.5))return;last=n;sc.step(Math.min(.05,gap/1000));sc.draw();
 if(diam){cnt=0;if(n-warm>220){warm=n;ui.siapkan()}return}
 // rata-rata 50 gambar berturut-turut saat bergerak; dua kali berat = turunkan mutu
 if(gap>300||!cnt){cnt=1;t0=n;return}if(++cnt>50){slow=(n-t0)/50>23?slow+1:0;cnt=0;if(slow>1){slow=0;ui.kewalahan()}}};requestAnimationFrame(loop);
if(window.__man)window.__t={sc,G,cek,room:await import('./room.js')};
