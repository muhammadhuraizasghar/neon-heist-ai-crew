const defaults={music:0.38,sound:.7,voice:false,provider:'browser',key:'',voiceId:'',reduced:false,shake:true,colorblind:false,quality:'auto',difficulty:'Normal'};
const mem={};
export function load(k,f){try{return JSON.parse(localStorage.getItem('neon:'+k))??f}catch{return mem[k]??f}}
export function save(k,v){mem[k]=v;try{localStorage.setItem('neon:'+k,JSON.stringify(v))}catch{}}
const isRecord=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const storedSettings=load('settings',{});
export let settings={...defaults,...(isRecord(storedSettings)?storedSettings:{})};
export const resetSettings=()=>{Object.assign(settings,defaults);save('settings',settings)};
export function scores(){const v=load('scores',[]);return Array.isArray(v)?v.filter(s=>isRecord(s)&&Number.isFinite(s.score)):[]}
export function addScore(s){if(!isRecord(s)||!Number.isFinite(s.score))return scores();const a=scores().concat(s).sort((a,b)=>b.score-a.score).slice(0,10);save('scores',a);return a}
