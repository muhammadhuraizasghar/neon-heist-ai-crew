const defaults={music:0.38,sound:.7,voice:false,provider:'browser',key:'',voiceId:'',reduced:false,shake:true,colorblind:false,quality:'auto',difficulty:'Normal'};
const mem={};
export function load(k,f){try{return JSON.parse(localStorage.getItem('neon:'+k))??f}catch{return mem[k]??f}}
export function save(k,v){mem[k]=v;try{localStorage.setItem('neon:'+k,JSON.stringify(v))}catch{}}
export let settings={...defaults,...load('settings',{})};
export const resetSettings=()=>{Object.assign(settings,defaults);save('settings',settings)};
export function scores(){return load('scores',[])}
export function addScore(s){const a=scores().concat(s).sort((a,b)=>b.score-a.score).slice(0,10);save('scores',a);return a}
