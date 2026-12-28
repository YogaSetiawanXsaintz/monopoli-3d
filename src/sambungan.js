// ===== ALAMAT SERVER ROOM =====
// Proyek Supabase "raja-kota". Publishable key memang boleh terlihat pemain.
// Hanya memakai Realtime Broadcast: tidak ada tabel dan tidak ada data pemain yang disimpan di server.
export const SUPABASE={url:'https://ebddfwfeefzzdhdxvcds.supabase.co',key:'sb_publishable_ViCh-v-JD1gvGeG-oFwGrw_lTk5VxWV'};
// alamat situs game: dipakai link undangan dan APK untuk mengambil model 3D terbaru
export const SITE='https://yogasetiawanxsaintz.github.io/monopoli-3d/',INFO='https://raw.githubusercontent.com/YogaSetiawanXsaintz/monopoli-3d/info/';
export const APP=window.RajaApp?JSON.parse(window.RajaApp.info()):null;
const js=u=>new Promise((a,b)=>{const s=document.createElement('script');s.src=u;s.onload=a;s.onerror=()=>b(Error('net'));document.head.append(s)});
// mengembalikan {send(msg), close()} atau melempar 'off' kalau room belum tersedia di sini
export async function connect(code,onmsg){
 if(window.__bus)return window.__bus(code,onmsg); // untuk pengujian
 if(window.claude?.use){const r=await Promise.race([window.claude.use('room'),new Promise(a=>setTimeout(a,12e3))]);if(!r)throw Error('off');const q=await r.join('rk2-'+code.toLowerCase());q.on('m',e=>onmsg(e.data));return{send:m=>q.emit('m',m).catch(()=>{}),close:()=>q.leave().catch(()=>{})}}
 if(!SUPABASE.url)throw Error('off');
 if(!window.supabase)await js('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js');
 const c=window.supabase.createClient(SUPABASE.url,SUPABASE.key,{auth:{persistSession:false}}),ch=c.channel('rk2-'+code,{config:{broadcast:{self:true}}}) /* self: pesan sendiri kembali = bukti kita masih tersambung */;
 ch.on('broadcast',{event:'m'},e=>onmsg(e.payload));
 await new Promise((a,b)=>{const t=setTimeout(()=>b(Error('net')),12e3);ch.subscribe(s=>{if(s=='SUBSCRIBED'){clearTimeout(t);a()}})});
 return{send:m=>ch.send({type:'broadcast',event:'m',payload:m}),close:()=>c.removeChannel(ch)}}
