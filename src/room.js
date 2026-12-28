// ===== MAIN BARENG =====
// Semua HP menjalankan permainan yang sama. Yang dikirim hanya keputusan pemain, diurutkan oleh satu host.
// Kalau host keluar, pemain berikutnya menggantikan. Pemain yang terputus bisa masuk lagi dan mengejar dari catatan.
import {connect} from './sambungan.js';
import {CHARS} from './data.js';
const AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789',rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>AB[x%AB.length]).join('');
export const cleanCode=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
const str=(s,n)=>String(s??'').replace(/[\u0000-\u001f]/g,'').trim().slice(0,n),KEY='rk-room',HB=2500,DEAD=9000;
export const LIMIT=60; // terputus selama ini (detik) = dianggap menyerah
const hs=(h,e)=>{for(const c of JSON.stringify(e))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const store=v=>{try{v?localStorage.setItem(KEY,JSON.stringify(v)):localStorage.removeItem(KEY)}catch{}};
export const last=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v)v.t=Math.max(v.t,+localStorage.getItem(KEY+'-t')||0);return v&&v.g&&Date.now()-v.t<3*36e5?v:null}catch{return null}};
export const forget=()=>store(null);
export let R=null; // room yang sedang dibuka
const cleanG=g=>({gid:str(g.gid,12),seed:g.seed>>>0,max:[0,10,20,40].includes(g.max)?g.max:20,ps:g.ps.slice(0,4).map((p,i)=>({pid:str(p.pid,12),name:str(p.name,12)||'Pemain '+(i+1),tok:str(p.tok,40),col:i,bot:!!p.bot}))});
export async function open({code,name,tok,make,back},on){close();
 const r=R={code,make:!!make,me:{pid:back?.pid||rid(10),name:str(name,12),tok},lobby:null,g:null,log:[],h:[2166136261],cur:0,ok:!!make,peers:new Map(),wait:null,cb:[],auto:new Set(),on,t0:Date.now(),tx:null,echo:0,away:new Map(),done:false};
 if(make){r.code=rid(5);r.lobby={host:r.me.pid,max:20,bots:true,players:[r.me]}}
 r.gap=back?Date.now()-back.t:0;if(back){r.g=cleanG(back.g);for(const e of back.log)push(r,e);r.lobby={host:r.g.ps[0].pid,max:r.g.max,bots:false,players:r.g.ps.filter(p=>!p.bot)}}
 let tx;try{tx=await connect(r.code,m=>{try{hear(r,m)}catch(e){console.warn('room',e)}})}catch(e){if(R==r)R=null;throw e}
 if(R!=r){tx.close();throw Error('stop')}r.tx=tx;r.t0=Date.now();
 r.iv=setInterval(()=>tick(r),HB);r.iv2=setInterval(()=>idle(r),1000);
 if(make){beat(r);return r}
 return new Promise((a,b)=>{r.inn=()=>{r.inn=r.fail=null;clearInterval(t);a(r)};r.fail=w=>{r.inn=r.fail=null;clearInterval(t);if(R==r)close();b(Error(w))};
  const hi=()=>{say(r,{t:'hi',name:r.me.name,tok:r.me.tok});const s=Date.now()-r.t0;if(back&&s>5500&&Date.now()-r.t0+r.gap>LIMIT*1000)r.fail?.('over');else if(back&&s>5500){r.ok=true;r.inn?.();on('game')}else if(s>9000)r.fail?.('nf')},t=setInterval(hi,1200);hi()})}
export function close(){const r=R;if(!r)return;R=null;clearInterval(r.iv);clearInterval(r.iv2);if(r.tx){say(r,{t:'bye'});r.tx.close()}}
const say=(r,m)=>r.tx?.send({...m,p:r.me.pid});
const alive=(r,pid)=>pid==r.me.pid||Date.now()-(r.peers.get(pid)?.at||0)<DEAD;
export const online=pid=>!R||alive(R,pid);
// kita sendiri masih tersambung? (pesan kita kembali dari server)
const linked=r=>!r.echo||Date.now()-r.echo<7000;export const connected=()=>!R||linked(R);
export const awayLeft=pid=>{const n=R?.away.get(pid);return n?Math.max(0,LIMIT-n):null};
const gaveUp=(r,k)=>r.log.some(e=>e[0]?.sur===k);
// pemain yang sudah menyerah tidak boleh menimpa catatan orang lain
const senior=(r,pid)=>{const k=rank(r,pid);return k<rank(r,r.me.pid)&&!gaveUp(r,k)};
const rank=(r,pid)=>r.g?r.g.ps.findIndex(p=>p.pid==pid&&!p.bot):-1;
// host = pemain paling depan yang hadir dan catatannya lengkap
const boss=r=>{if(!r.g)return r.lobby?.host;const p=r.g.ps.find(p=>!p.bot&&(p.pid==r.me.pid?r.ok&&linked(r):alive(r,p.pid)&&r.peers.get(p.pid).ok));return p?.pid};
export const isHost=()=>!!R&&boss(R)==R.me.pid;
const beat=r=>{const m={t:'hb',ok:r.ok};if(r.g)Object.assign(m,{g:r.g.gid,n:r.log.length,h:r.h[r.log.length]});say(r,m);if(r.lobby?.host==r.me.pid&&!r.g)say(r,{t:'lobby',l:r.lobby})};
function tick(r){if(r.g&&!r.ok&&r.bad&&linked(r)){if([...r.peers.keys()].some(k=>alive(r,k)&&r.peers.get(k).ok))need(r,0);else if(Date.now()-r.bad>6500){r.ok=true;r.bad=0}}beat(r);if(r.g&&!r.done&&linked(r))try{localStorage.setItem(KEY+'-t',Date.now())}catch{}if(!r.g&&linked(r)&&r.lobby?.host==r.me.pid){const n=r.lobby.players.filter(p=>alive(r,p.pid));if(n.length!=r.lobby.players.length){r.lobby.players=n;r.on('lobby');beat(r)}}
 else if(!r.g&&r.lobby&&!r.inn&&!alive(r,r.lobby.host)){close();r.on('gone');return}r.on('peers')}
const push=(r,e)=>{r.h.push(hs(r.h[r.log.length],e));r.log.push(e)};
const keep=r=>store({code:r.code,pid:r.me.pid,name:r.me.name,tok:r.me.tok,g:r.g,log:r.log,t:Date.now()});
function took(r){keep(r);for(const f of r.cb.splice(0))f();r.on('move')}
const sendLog=(r,from,to)=>say(r,{t:'sync',to,g:r.g,from,n:r.log.length,log:r.log.slice(from,from+30)});
const need=(r,from=r.log.length)=>say(r,{t:'need',from});
function begin(r,g){r.g=cleanG(g);r.log=[];r.h=[2166136261];r.auto.clear();r.away.clear();r.done=false}
function hear(r,m){if(!m||typeof m!='object'||typeof m.p!='string'||R!=r)return;if(m.p==r.me.pid){const n=Date.now(),gap=r.echo&&n-r.echo>7000;r.echo=n;
  // baru tersambung lagi: catatan kita mungkin ketinggalan, ikuti pemain lain dulu
  if(gap&&r.g&&!r.done&&r.g.ps.some((p,k)=>!p.bot&&p.pid!=r.me.pid&&!gaveUp(r,k))){r.ok=false;r.bad=n;r.base=false;need(r,0)}return}const P=r.peers.get(m.p)||{};
 if(m.t=='bye'){r.peers.set(m.p,{...P,at:0});if(!r.g&&r.lobby?.host==m.p&&!r.inn){close();r.on('gone');return}if(!r.g&&isHost())tick(r);r.on('peers');return}
 r.peers.set(m.p,{...P,at:Date.now(),...(m.t=='hb'&&{ok:!!m.ok,n:m.n|0,g:m.g})});r.auto.delete(m.p);
 if(m.to&&m.to!=r.me.pid)return;
 if(m.t=='hi'&&isHost()){if(r.g){if(rank(r,m.p)>=0)sendLog(r,0,m.p);else say(r,{t:'no',to:m.p,w:'started'});return}
  const L=r.lobby,e={pid:str(m.p,12),name:str(m.name,12),tok:str(m.tok,40)},i=L.players.findIndex(p=>p.pid==m.p);if(i>=0)L.players[i]=e;else if(L.players.length<4)L.players.push(e);else{say(r,{t:'no',to:m.p,w:'full'});return}
  const u=new Set;for(const p of L.players){if(u.has(p.tok)||!CHARS.some(c=>c.id==p.tok))p.tok=(CHARS.find(c=>!u.has(c.id)&&!L.players.some(q=>q.tok==c.id))||CHARS[0]).id;u.add(p.tok)}beat(r);r.on('lobby');return}
 if(m.t=='no')return r.fail?.(m.w=='full'?'full':'started');
 if(m.t=='lobby'&&!r.g&&m.l?.host==m.p&&(!r.lobby||r.lobby.host==m.p)&&Array.isArray(m.l.players)){r.lobby={host:m.p,max:m.l.max|0,bots:!!m.l.bots,players:m.l.players.slice(0,4).map(p=>({pid:str(p.pid,12),name:str(p.name,12),tok:str(p.tok,40)}))};const me=r.lobby.players.find(p=>p.pid==r.me.pid);if(me){r.me.tok=me.tok;r.inn?.();r.on('lobby')}return}
 if(m.t=='sync'&&m.g&&Array.isArray(m.log)){const mine=m.g.ps?.some(p=>p.pid==r.me.pid);if(!mine||m.g.gid===r.old)return;let fresh=false;
  if(!r.g||r.g.gid!=m.g.gid){if(m.from)return need(r,0);begin(r,m.g);fresh=true}
  const f=m.from|0;if(r.bad){if(!f)r.base=true;else if(!r.base)return}if(f>r.log.length)return need(r);let cut=false;m.log.forEach((e,i)=>{const n=f+i;if(n<r.log.length){if(JSON.stringify(r.log[n])!=JSON.stringify(e)&&(boss(r)==m.p||senior(r,m.p)||!r.ok||gaveUp(r,rank(r,r.me.pid)))){r.log.length=n;r.h.length=n+1;cut=true;push(r,e)}}else push(r,e)});
  if(!r.ok&&f+m.log.length==(m.n|0)&&r.log.length>(m.n|0)){r.log.length=m.n|0;r.h.length=r.log.length+1;cut=true}if(r.log.length<(m.n|0))need(r);else{r.ok=true;r.bad=0}const first=!!r.inn;r.inn?.();if(fresh||cut||first){keep(r);r.on('game')}else took(r);return}
 if(!r.g)return m.t=='hb'&&m.g&&r.lobby&&!r.inn?need(r,0):0;
 if(m.t=='hb'&&m.g==r.g.gid){if(r.bad)return;const n=m.n|0;if(n>r.log.length)need(r);else if(rank(r,m.p)>=0&&(senior(r,m.p)||gaveUp(r,rank(r,r.me.pid))&&!gaveUp(r,rank(r,m.p)))&&m.ok&&m.h!==r.h[n])need(r,0);else if(!r.ok&&m.ok&&n==r.log.length)r.ok=true;return}
 if(m.t=='need'){const any=r.g.ps.some(p=>!p.bot&&p.pid!=r.me.pid&&alive(r,p.pid)&&r.peers.get(p.pid).ok);if(rank(r,m.p)>=0&&(isHost()||!any))sendLog(r,Math.max(0,m.from|0),m.p);return}
 if(m.t=='sur'){const k=rank(r,m.p);if(isHost()&&m.g==r.g.gid&&k>=0&&!gaveUp(r,k))commit(r,{sur:k});return}
 if(m.t=='prop'&&isHost()&&m.g==r.g.gid&&m.v?.sur==null){const n=m.n|0;if(n<r.log.length)sendLog(r,n,m.p);else if(n==r.log.length&&!(r.wait&&r.wait.n==n&&r.g.ps[r.wait.k].pid!=m.p))commit(r,m.v);return}
 if(m.t=='c'&&m.g==r.g.gid){if(r.bad)return;const n=m.n|0;if(n==r.log.length){push(r,m.e);took(r)}else if(n>r.log.length)need(r);else if(JSON.stringify(r.log[n])!=JSON.stringify(m.e)&&senior(r,m.p)){r.log.length=n;r.h.length=n+1;push(r,m.e);keep(r);r.on('game')}}}
function commit(r,v){const e=[v??null,crypto.getRandomValues(new Uint32Array(1))[0]],n=r.log.length;push(r,e);say(r,{t:'c',g:r.g.gid,n,e});took(r)}
// pemain yang diam terlalu lama dijalankan otomatis supaya room tidak macet
const DEF={bar:w=>w.main,buy:()=>false,jail:()=>'try',jc:()=>'go',manage:w=>w.debt?'auto':'x',trade:()=>null,offer:()=>false};
function idle(r){if(r.g&&!r.done&&linked(r)&&!document.hidden){let c=false;r.g.ps.forEach((p,k)=>{if(p.bot||p.pid==r.me.pid||r.out?.(k)||gaveUp(r,k))return r.away.delete(p.pid)&&(c=true);if(alive(r,p.pid))return r.away.delete(p.pid)&&(c=true);const n=(r.away.get(p.pid)||0)+1;r.away.set(p.pid,n);c=true;if(n==1)r.on('away',p);if(n>=LIMIT&&isHost()){r.away.delete(p.pid);commit(r,{sur:k})}});if(c)r.on('peers')}
 const w=r.wait;if(!w||w.n!=r.log.length||!isHost())return;const pid=r.g.ps[w.k].pid,up=alive(r,pid),lim=up?(r.auto.has(pid)?12e3:60e3):r.auto.has(pid)?2500:15e3;if(Date.now()-w.at>lim){r.auto.add(pid);commit(r,DEF[w.kind](w))}}
// ---------- dipakai ruang tunggu ----------
export function setLobby(o){if(R&&isHost()&&!R.g){Object.assign(R.lobby,o);beat(R);R.on('lobby')}}
export function start(){const r=R;if(!r||r.g||!isHost())return;const L=r.lobby,ps=L.players.map(p=>({...p,bot:false})),u=new Set(ps.map(p=>p.tok));if(L.bots)while(ps.length<4){const c=CHARS.find(c=>!u.has(c.id));if(!c)break;u.add(c.id);ps.push({pid:'bot'+ps.length,name:c.name,tok:c.id,bot:true})}
 begin(r,{gid:rid(8),seed:crypto.getRandomValues(new Uint32Array(1))[0],max:L.max,ps});r.ok=true;sendLog(r,0);keep(r);r.on('game')}
export function again(){const r=R;if(!r)return;forget();r.old=r.g?.gid;r.g=null;r.wait=null;r.log=[];r.ok=r.lobby.host==r.me.pid;if(!r.ok)say(r,{t:'hi',name:r.me.name,tok:r.me.tok});beat(r);r.on('lobby')}
// menyerah: dicatat host di urutan yang sama untuk semua HP
export function surrender(){const r=R;if(!r?.g||r.done)return;const g=r.g.gid,k=rank(r,r.me.pid);const go=()=>{if(R!=r||r.g?.gid!=g||r.done||gaveUp(r,k))return clearInterval(iv);isHost()?commit(r,{sur:k}):say(r,{t:'sur',g})},iv=setInterval(go,1200);go()}
export const done=()=>{if(R){R.done=true;R.away.clear()}};
// ---------- dipakai aturan main ----------
export function session(){const r=R;let s=r.g.seed;r.cur=0;r.wait=null;r.cb=[];const g=r.g.gid;
 return{me:r.me.pid,
  rand(){s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},
  behind:()=>r.cur<r.log.length,
  isOut:f=>r.out=f,
  async decide(k,kind,x,ui){for(;;){const n=r.cur;if(n>=r.log.length){r.wait={n,k,kind,at:Date.now(),...x};
    const mine=r.g.ps[k].pid==r.me.pid;if(mine){let v,iv;const go=()=>{if(R!=r||r.log.length>n||r.g?.gid!=g)return clearInterval(iv);isHost()?commit(r,v):say(r,{t:'prop',g,n,v})};ui().then(z=>{if(r.log.length>n)return;v=z??null;iv=setInterval(go,1500);go()})}
    await new Promise(a=>{const f=()=>r.log.length>n?a():r.cb.push(f);f()});r.wait=null}
   const[v,m]=r.log[n];r.cur=n+1;r.on('pace');s=(Math.imul(s^m,2654435761)^m>>>7)>>>0;
   if(v&&typeof v=='object'&&Number.isInteger(v.sur)){if(this.quit(v.sur))throw'sur';if(v.sur==k)return null;continue}return v}}}}
addEventListener('visibilitychange',()=>{if(!document.hidden&&R?.tx)beat(R)});
