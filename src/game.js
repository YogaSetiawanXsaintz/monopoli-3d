import {TILES,GROUPS,FUND,CHANCE,COLORS,JAIL,NEED,START_CASH,PAY,cost,rents} from './data.js';
import * as sc from './world.js';
import * as ui from './ui.js';
import {t,L,snd} from './ui.js';
import * as room from './room.js';
export let S=null;let run=0,NET=null;
const rand=()=>NET?NET.rand():Math.random();
// remote = pemain di HP lain; quiet = jangan menunggu ketukan (HP lain, atau sedang mengejar ketinggalan)
export const net=()=>NET,remote=p=>!!NET&&!p.bot&&p.pid!=NET.me,quiet=p=>!!p.bot||remote(p)||!!NET?.behind();
const dec=(k,kind,x,f)=>{if(!NET)return f();const p=S.players[k];if(remote(p)&&!NET.behind())ui.waiting(p);return NET.decide(k,kind,x,f)};
const KEY='raja-kota-v1';
const shuffle=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=rand()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const own=i=>S.own[i];
export const mine=k=>Object.keys(S.own).map(Number).filter(i=>S.own[i].o==k);
const group=i=>TILES.map((x,j)=>j).filter(j=>TILES[j].g==TILES[i].g&&TILES[i].g);
export const full=(i,k)=>!!TILES[i].g&&group(i).filter(j=>S.own[j]?.o==k).length>=NEED;
export const rent=i=>{const o=S.own[i];if(!o||o.m)return 0;const r=rents(i)[o.lv];return !o.lv&&full(i,o.o)?r*2:r};
export const worth=k=>S.players[k].out?0:S.players[k].cash+mine(k).reduce((a,i)=>a+TILES[i].price*(S.own[i].m?.5:1)+(S.own[i].lv?S.own[i].lv*cost(i):0),0);
export const canBuild=(k,i)=>TILES[i].k=='land'&&full(i,k)&&group(i).every(j=>S.own[j]?.o!=k||!S.own[j].m)&&S.own[i].lv<4&&S.players[k].cash>=cost(i);
const sync=()=>{TILES.forEach((x,i)=>x.price&&sc.setProp(i,S.own[i],S.players));ui.hud()};
const save=()=>{if(!NET)try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
export const saved=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return s&&s.players?s:null}catch{return null}};
const clear=()=>{if(NET)room.forget();else try{localStorage.removeItem(KEY)}catch{}};
export const stop=()=>{run++;S=null;NET=null};
export function startRoom(){NET=null;run++;const g=room.R.g;NET=room.session();NET.quit=quitter;NET.isOut(k=>!!S?.players[k]?.out);begin0(g.ps,g.max)}
export function start(players,max){NET=null;begin0(players,max)}
function begin0(players,max){S={players:players.map(p=>({cash:START_CASH,pos:0,jail:0,free:0,out:false,...p})),own:{},turn:0,round:1,max,pot:0,fund:shuffle(FUND.length),chance:shuffle(CHANCE.length)};begin()}
export function resume(s){NET=null;S=s;begin()}
function begin(){const id=++run;sc.setPlayers(S.players);sync();sc.camMode(true);sc.look(S.players[S.turn].pos);sc.hideDice();loop(id).catch(e=>{if(e!='stop')throw e})}
const ck=id=>{if(id!=run)throw'stop'};
const nm=p=>p.name;
async function loop(id){for(;;){const p=S.players[S.turn];if(!p.out){save();sync();try{await turn(p,S.turn,id)}catch(e){if(e!='sur')throw e;ui.bar(null);sc.hideDice()}ck(id)}
 const alive=S.players.filter(p=>!p.out),hum=S.players.some(p=>!p.bot&&!p.out);let nx=S.turn;do{nx=(nx+1)%S.players.length;if(nx==0)S.round++}while(S.players[nx].out&&alive.length);S.turn=nx;
 if(S.win!=null||alive.length<2||!hum||(S.max&&S.round>S.max)){clear();if(NET)room.done();S.round=Math.min(S.round,S.max||S.round);const v=await ui.finish(S.players.map((p,k)=>({p,k,w:worth(k)})).sort((a,b)=>(b.k===S.win)-(a.k===S.win)||b.w-a.w));ck(id);const ps=S.players,mx=S.max;if(NET){if(v=='again'){stop();ui.roomLobby()}else ui.menu();return}if(v=='again')start(ps.map(({name,tok,col,bot})=>({name,tok,col,bot})),mx);else ui.menu();return}}}
// pemain k menyerah / terlalu lama terputus. true = giliran ini dihentikan
function quitter(k){const q=S.players[k];if(!q||q.bot||q.out)return false;for(const i of mine(k))delete S.own[i];q.cash=q.free=0;q.out=q.sur=true;sc.hideTok(k);snd('jail');ui.log(nm(q)+' '+t('sur'));
 const hum=S.players.map((p,i)=>i).filter(i=>!S.players[i].bot&&!S.players[i].out),end=hum.length<2;if(hum.length==1)S.win=hum[0];sync();if(!end&&q.pid==NET.me)ui.gaveUp();return end||k==S.turn}
async function turn(p,k,id){sc.look(p.pos);ui.banner(p);snd('turn');await sc.sleep(p.bot?700:400);ck(id);let dbl=0;
 if(p.bot){await botPlan(p,k,id);ck(id)}
 for(;;){let jailed=p.jail>0;
  if(jailed){let v;if(p.bot)v=p.free?'free':p.cash>450?'pay':'try';else v=await dec(k,'jail',{},()=>ui.jailAsk(p));ck(id);if(v=='free'&&!p.free||v=='pay'&&p.cash<50)v='try';
   if(v=='free'){p.free--;p.jail=0}else if(v=='pay'){await pay(p,k,50,null,id);ck(id);if(p.out)return;p.jail=0}
   if(!p.jail){ui.log(nm(p)+' '+t('outJ'));jailed=false}ui.hud()}
  if(!p.bot&&!jailed){await actions(p,k,'roll',id);ck(id)}
  const d=[1+(rand()*6|0),1+(rand()*6|0)];ui.bar(null);snd('dice');await sc.roll(d);ck(id);const eq=d[0]==d[1];ui.log(`${nm(p)}: ${d[0]} + ${d[1]} = ${d[0]+d[1]}`);
  if(jailed){if(eq){p.jail=0;ui.log(nm(p)+' '+t('outJ'))}else if(++p.jail>3){await pay(p,k,50,null,id);ck(id);if(p.out)return;p.jail=0}else break}
  else if(eq&&++dbl==3){ui.log(t('dbl3'));await toJail(p,k,id);break}
  sc.hideDice();await go(p,k,d[0]+d[1],id);await land(p,k,id);ck(id);if(p.out||p.jail)break;
  if(!eq||jailed)break;ui.log(t('dbl'));await sc.sleep(600);ck(id)}
 sc.hideDice();if(!p.out){if(p.bot){await botBuild(p,k,id);await sc.sleep(500)}else await actions(p,k,'end',id)}ck(id);ui.bar(null)}
async function actions(p,k,main,id){for(;;){const v=await dec(k,'bar',{main},()=>ui.bar(main,p));ck(id);if(v==main||NET&&v!='manage'&&v!='trade')return;if(v=='manage')await manage(p,k,0,id);if(v=='trade')await trade(p,k,id);ck(id)}}
async function go(p,k,n,id){const s=Math.sign(n),N=TILES.length;for(let i=0;i<Math.abs(n);i++){p.pos=(p.pos+s+N)%N;snd('step');await sc.hop(k,p.pos);ck(id);if(p.pos==0&&s>0){p.cash+=PAY;snd('coin');ui.log(nm(p)+' '+t('mfee'));ui.hud()}}await sc.sleep(250);ck(id)}
async function toJail(p,k,id){ui.log(nm(p)+' '+t('toJ'));snd('jail');p.pos=JAIL;p.jail=1;await sc.fly(k,JAIL);ck(id);ui.hud()}
async function land(p,k,id){const i=p.pos,x=TILES[i];
 if(x.price){const o=S.own[i];
  if(!o){const y=p.bot?(await ui.show(i,p),p.cash-x.price>=(group(i).some(j=>S.own[j]?.o==k)?40:130)):(remote(p)&&!NET.behind()&&await ui.show(i,p),ck(id),await dec(k,'buy',{},()=>ui.buyAsk(i,p)));ck(id);if(y===true&&p.cash>=x.price){p.cash-=x.price;S.own[i]={o:k,lv:0,m:false};snd('coin');ui.log(`${nm(p)} ${t('bought')} ${L(x.n)}`);sync();await sc.sleep(400)}}
  else if(o.o!=k&&!o.m){const r=rent(i),q=S.players[o.o];if(!quiet(p))await ui.rentAsk(i,r,q);ck(id);ui.log(`${nm(p)} ${t('paidto')} ${nm(q)}: $${r}`);await pay(p,k,r,o.o,id);await sc.sleep(500)}}
 else if(x.k=='fund'||x.k=='chance')await draw(p,k,x.k,id);
 else if(x.k=='fest'){if(S.pot){p.cash+=S.pot;ui.log(`${nm(p)} ${t('gotpot')}: $${S.pot}`);S.pot=0;snd('win');ui.hud();await sc.sleep(600)}}
 else if(x.k=='gojail')await jailCard(p,k,null,id)}
async function jailCard(p,k,card,id){snd('jail');let v;if(NET&&!p.bot){if(quiet(p))await ui.jailCard(p,card);ck(id);v=await dec(k,'jc',{},()=>ui.jailCard(p,card))}else v=await ui.jailCard(p,card);ck(id);if(v=='free'&&p.free){p.free--;ui.hud()}else await toJail(p,k,id)}
async function draw(p,k,kind,id){const deck=S[kind],all=kind=='fund'?FUND:CHANCE,j=deck.shift();deck.push(j);const c=all[j];snd('card');
 if(c.jail)return jailCard(p,k,{kind,c,j},id);
 const oth=S.players.map((q,n)=>n).filter(n=>n!=k&&!S.players[n].out);
 let amt=c.pay||0;if(c.each>0)amt=c.each*oth.length;if(c.each<0)amt=c.each*oth.length;if(c.fix)amt=-c.fix*mine(k).reduce((a,i)=>a+S.own[i].lv,0);
 await ui.eventCard(p,kind,c,j,amt);ck(id);
 if(c.free)p.free++;else if(c.each>0){for(const n of oth){const q=S.players[n],a=Math.min(c.each,q.cash);q.cash-=a;p.cash+=a}snd('coin')}
 else if(c.each<0){for(const n of oth){await pay(p,k,-c.each,n,id);ck(id);if(p.out)return}}
 else if(amt>0){p.cash+=amt;snd('coin')}else if(amt<0){const b=p.cash;await pay(p,k,-amt,null,id);if(!p.out)S.pot-=amt}
 else if(c.move){ui.hud();await go(p,k,c.move,id);return land(p,k,id)}
 else if(c.to!=null){ui.hud();await go(p,k,(c.to-p.pos+TILES.length)%TILES.length,id);return land(p,k,id)}
 ui.hud()}
async function pay(p,k,a,to,id){if(p.cash<a){if(p.bot)autoRaise(p,k,a);else await manage(p,k,a,id);ck(id)}
 if(to!=null&&S.players[to].out)to=null; // penerima sudah menyerah
 if(p.cash>=a){p.cash-=a;if(to!=null)S.players[to].cash+=a;snd('pay');sync();return}
 // bangkrut
 for(const i of mine(k)){const o=S.own[i];p.cash+=o.lv*cost(i)/2;o.lv=0;if(to!=null)o.o=to;else delete S.own[i]}
 if(to!=null){S.players[to].cash+=p.cash;S.players[to].free+=p.free}p.cash=0;p.free=0;p.out=true;sc.hideTok(k);snd('jail');ui.log(nm(p)+' '+t('bust'));sync();await sc.sleep(1200)}
const mort=i=>Math.round(TILES[i].price/2),red=i=>Math.round(TILES[i].price*.55);
export const mortVal=mort,redVal=red;
export const canMort=i=>!S.own[i].m&&!S.own[i].lv&&!group(i).some(j=>S.own[j]?.o==S.own[i].o&&S.own[j].lv);
function autoRaise(p,k,a){for(const i of mine(k).sort((x,y)=>cost2(x)-cost2(y)))while(p.cash<a&&S.own[i].lv){S.own[i].lv--;p.cash+=cost(i)/2}
 for(const i of mine(k).sort((x,y)=>TILES[x].price-TILES[y].price))if(p.cash<a&&canMort(i)){S.own[i].m=true;p.cash+=mort(i)}}
const cost2=i=>TILES[i].g?cost(i):0;
async function manage(p,k,debt,id){for(;;){const v=await dec(k,'manage',{debt},()=>ui.manage(p,k,debt));ck(id);if(v=='auto'){autoRaise(p,k,debt);return}if(typeof v!='string')return;if(v=='x'&&(!debt||p.cash>=debt))return;if(v=='bank'&&debt)return;if(v=='x')continue;const[a,n]=v.split(':'),i=+n,o=S.own[i];if(!o||o.o!=k)continue;
 if(a=='b'&&canBuild(k,i)){p.cash-=cost(i);o.lv++;snd('build')}if(a=='s'&&o.lv){o.lv--;p.cash+=cost(i)/2;snd('coin')}if(a=='m'&&canMort(i)){o.m=true;p.cash+=mort(i);snd('coin')}if(a=='r'&&o.m&&p.cash>=red(i)){o.m=false;p.cash-=red(i);snd('pay')}sync()}}
async function botBuild(p,k,id){for(const i of mine(k))if(S.own[i].m&&p.cash>red(i)+350){S.own[i].m=false;p.cash-=red(i)}
 for(let n=0;n<3;n++){const c=mine(k).filter(i=>canBuild(k,i)&&p.cash>cost(i)+220).sort((a,b)=>S.own[a].lv-S.own[b].lv)[0];if(c==null)break;p.cash-=cost(c);S.own[c].lv++;snd('build');ui.log(`${nm(p)} ${t('built')} ${L(TILES[c].n)}`);sync();await sc.sleep(450);ck(id)}sync()}
// nilai pulau bagi pemain k
const val=(i,k)=>{const x=TILES[i];let v=x.price*(S.own[i].m?.6:1);if(x.g){const g=group(i),h=g.filter(j=>j!=i&&S.own[j]?.o==k).length;if(h==NEED-1)v*=1.8;else if(h)v*=1.25}return v};
export const free=k=>mine(k).filter(i=>!group(i).some(j=>S.own[j]?.o==k&&S.own[j].lv));
const swap=(a,b,get,give,cash)=>{if(get!=null)S.own[get].o=a;if(give!=null)S.own[give].o=b;S.players[a].cash-=cash;S.players[b].cash+=cash;snd('coin');ui.log(t('deal'));sync()};
async function trade(p,k,id){const o=await dec(k,'trade',{},()=>ui.tradeAsk(p,k));ck(id);if(!o)return;const{who,get,give,cash}=o,q=S.players[who];if(!q||q.out||who==k||!Number.isInteger(cash)||get!=null&&!free(who).includes(get)||give!=null&&!free(k).includes(give))return;if((get==null&&give==null)||p.cash<cash||q.cash<-cash){ui.log(t('nodeal'));return}
 let y;if(q.bot)y=(give!=null?val(give,who):0)+cash>=(get!=null?val(get,who):0)*1.12;else y=await dec(who,'offer',{},()=>ui.offer(p,q,get,give,cash));ck(id);
 if(y===true)swap(k,who,get,give,cash);else{ui.log(t('nodeal'));snd('jail')}}
async function botPlan(p,k,id){if(p.jail||(S.round+k)%2)return;for(const i of mine(k)){if(!TILES[i].g)continue;if(group(i).filter(j=>S.own[j]?.o==k).length!=NEED-1)continue;const m=group(i).find(j=>S.own[j]&&S.own[j].o!=k&&free(S.own[j].o).includes(j));if(m==null)continue;const o=S.own[m];const c=Math.round(Math.max(val(m,o.o)*1.15,TILES[m].price*1.4)/10)*10;if(p.cash<c+120)continue;const q=S.players[o.o];if(q.bot||await dec(o.o,'offer',{},()=>ui.offer(p,q,m,null,c))===true){ck(id);swap(k,o.o,m,null,c);await sc.sleep(600)}ck(id);return}}
