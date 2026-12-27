export const W=1600,H=1100;
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const fmt=n=>[Math.floor(Math.max(0,n)/60),Math.floor(Math.max(0,n)%60)].map(x=>String(x).padStart(2,'0')).join(':');
export function rng(seed){let a=2166136261;for(const c of String(seed))a=Math.imul(a^c.charCodeAt(0),16777619);return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
export const pick=(r,a)=>a[Math.floor(r()*a.length)];
export function shuffle(r,a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export const DIFF={Story:{speed:.85,damage:.7,time:30,score:.8},Normal:{speed:1,damage:1,time:0,score:1},Hardcore:{speed:1.12,damage:1.25,time:-20,score:1.5}};
export const MODS=[
{name:'Blackout',desc:'Emergency lights only. Shards glow brighter.',score:1.2},
{name:'Rain Slick',desc:'Wet pavement changes acceleration and dash length.',score:1},
{name:'Double Shards',desc:'Double shard points, extra alarm response.',score:1},
{name:'Drone Surge',desc:'Extra patrol; one extra EMP charge.',score:1},
{name:'Silent Bonus',desc:'Stay below three alert stars for +750.',score:1},
{name:'Generous Grid',desc:'Extra supplies, 15 seconds less time.',score:1},
{name:'Fog Signal',desc:'Reduced minimap range. Objective beacon stays active.',score:1.15},
{name:'Overclock',desc:'Runner and drones move 10% faster.',score:1}];
export const DISTRICTS=[
{name:'Neon Market',subtitle:'Sector 01 / Night market',color:'#36e2ef',shards:8,terminals:1,time:150,patrols:3,escape:{x:115,y:945},spawn:{x:565,y:875},obstacles:[[240,120,250,210],[630,120,230,210],[1110,120,265,210],[240,480,250,120],[630,480,230,120],[1110,480,265,120],[240,770,250,210],[630,770,230,210],[1110,770,265,210]],terminalSpots:[{x:1450,y:210},{x:990,y:160}],signs:['NOODLE','OPTIC','NIGHT','DATA','RAMEN','VANTA','TEA','SYNTH','MARKET']},
{name:'Data Harbor',subtitle:'Sector 02 / Logistics annex',color:'#4ef5c2',shards:10,terminals:2,time:210,patrols:4,escape:{x:1480,y:940},spawn:{x:580,y:900},obstacles:[[235,130,280,155],[650,130,265,155],[1110,130,260,155],[235,465,280,145],[650,465,265,145],[1110,465,260,145],[235,765,280,150],[650,765,265,150],[1110,765,260,150]],terminalSpots:[{x:115,y:190},{x:1475,y:200}],signs:['CARGO 04','FREIGHT','DOCK 12','CUSTOMS','LIFT','CRYOGEN','PIER 07','SIGNAL','DEPOT']},
{name:'Skyline Vault',subtitle:'Sector 03 / Aerospace tower',color:'#c39bff',shards:12,terminals:0,time:270,patrols:3,escape:{x:800,y:90},spawn:{x:800,y:985},obstacles:[[190,130,260,220],[1150,130,260,220],[190,750,260,220],[1150,750,260,220],[520,190,125,110],[955,190,125,110],[520,800,125,110],[955,800,125,110]],terminalSpots:[],signs:['AEON','VEIL','SKY','ARC','CORE','VAULT','SPECTRA','NEXUS']}];
export function blocked(x,y,obs,r=20){return x<r+24||x>W-r-24||y<r+24||y>H-r-24||obs.some(([a,b,w,h])=>x+r>a&&x-r<a+w&&y+r>b&&y-r<b+h)}
export function los(a,b,obs){let n=Math.ceil(dist(a,b)/20);for(let i=1;i<n;i++){const t=i/n;if(blocked(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,obs,2))return false}return true}
export function move(e,dx,dy,obs){if(!blocked(e.x+dx,e.y,obs,e.r))e.x+=dx;else e.vx=0;if(!blocked(e.x,e.y+dy,obs,e.r))e.y+=dy;else e.vy=0}
export function path(a,b,obs){const s=40,cols=W/s,rows=Math.ceil(H/s),key=(x,y)=>y*cols+x;
const sx=clamp(Math.floor(a.x/s),0,cols-1),sy=clamp(Math.floor(a.y/s),0,rows-1),tx=clamp(Math.floor(b.x/s),0,cols-1),ty=clamp(Math.floor(b.y/s),0,rows-1);
let start=key(sx,sy),end=key(tx,ty),q=[start],prev=new Map([[start,-1]]);
for(let k=0;k<q.length&&k<cols*rows;k++){let u=q[k];if(u===end){let arr=[];while(u!==start){arr.push({x:(u%cols+.5)*s,y:(Math.floor(u/cols)+.5)*s});u=prev.get(u)}return arr.reverse()}let x=u%cols,y=Math.floor(u/cols);for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let nx=x+dx,ny=y+dy,v=key(nx,ny);if(nx<0||ny<0||nx>=cols||ny>=rows||prev.has(v)||blocked((nx+.5)*s,(ny+.5)*s,obs,21))continue;prev.set(v,u);q.push(v)}}return []}
const adjectives=['Neon','Silent','Velvet','Static','Midnight','Glass','Solar','Hidden'],nouns=['Ledger','Signal','Vault','Harbor','Circuit','Mirage','Key','Echo'];
const briefs=[
['Market cameras are awake tonight.','The vendor network is running a covert exchange.','The night market has a blind spot.','The street grid is crowded; keep to the alleys.'],
['Cargo scanners are rotating out of sync.','Our courier is stranded on the dock.','Harbor control has quarantined the data lanes.','Freight lanes conceal a second terminal.'],
['The vault guardian is tracking every uplink.','Skyline security has sealed the perimeter.','A guardian occupies the central plaza.','The final relay is armored and awake.']];
export function mission(seed,idx,difficulty='Normal',adapt=0){let d=DISTRICTS[idx],r=rng(seed+':'+idx),m=pick(r,MODS),spots=[];
for(let y=90;y<H-60;y+=100)for(let x=90;x<W-60;x+=100)if(!blocked(x,y,d.obstacles,42)&&dist({x,y},d.escape)>100&&dist({x,y},d.spawn)>120)spots.push({x,y});
let close=idx===2?{x:800,y:900}:idx===1?{x:580,y:835}:{x:565,y:810};
let chosen=[close,...shuffle(r,spots).filter(p=>dist(p,close)>100).slice(0,d.shards-1)];
let timer=d.time+DIFF[difficulty].time+(adapt<-.001?15:0)-(m.name==='Generous Grid'?15:0);
return {seed,idx,d,modifier:m, name:'Operation '+pick(r,adjectives)+' '+pick(r,nouns),brief:d.name+' — '+pick(r,briefs[idx])+' Collect '+d.shards+' shards'+(idx===2?', arm two pylons per phase and EMP the exposed guardian':', crack '+d.terminals+' terminal'+(d.terminals>1?'s':''))+(idx===1?', escort the courier':'')+'. '+m.desc+' Reach extraction.',shards:chosen,terminals:d.terminalSpots.slice(0,d.terminals),timer,risk:idx+2,score:DIFF[difficulty].score*m.score*(adapt>0?1.1:1),difficulty,adapt}}
export const comboMult=n=>n>=15?4:n>=10?3:n>=5?2:1;
export const wanted=n=>clamp(n,0,5);
export const timeBonus=n=>Math.max(0,Math.floor(n))*10;
export function adaptive(stats,old=0){let strong=stats.hits<=2&&stats.remaining>35,weak=stats.hits>=6||stats.remaining<20;let delta=strong?.04:weak?-.06:0;let value=clamp(old+delta,-.15,.15);return {value,text:delta>0?'MIRA raised patrol speed 4% after your clean run.':delta<0?'MIRA reduced patrol speed 6% and extended the next timer.':'MIRA retained balanced patrol response.'}}
export const UPGRADES=[
['Swift Boots','Movement speed +12%','speed'],['Dash Reactor','Dash cooldown −25%','dash'],['Magnet Core','Pickup radius +60%','magnet'],['Shield Weave','Shield at start; recharges after 20s','shield'],['EMP Overcharge','EMP radius +35%; stun +0.6s','emp'],['Fast Hands','Hack duration −35%','hack'],['Plated Jacket','Max health +25','health'],['Score Lens','Shard score +25%','score'],['Calm Signal','Alert pressure −20%','calm'],['Second Wind','One emergency revive at 40 health','revive']];
