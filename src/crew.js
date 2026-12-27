import {pick,fmt,rng} from './core.js';
const lines={
start:['Route loaded. Keep your eyes on the lanes.','I have the map. You have the feet.','Signal clean. We are live.','Move before the patrols converge.','First shard is close. Get moving.','I will watch the grid.'],
shard:['Shard secured. Keep moving.','Good grab. Follow the beacon.','Data confirmed. Next contact marked.','One more piece of their ledger.','Nice pickup. Eyes ahead.','Clean signal. Continue.'],
combo:['Smooth work. Keep that chain alive.','That is efficient. Do not get greedy.','Unbroken signal. Nice.','They cannot track this pace.','Precision looks good on you.','Clean combo. Stay sharp.'],
hack:['Link established. Stay close.','Hold the interface. I am decoding.','Handshake in progress. Watch the lanes.','Terminal is listening. Hold position.','Keep the connection stable.','Cipher engaged. Almost there.'],
half:['Halfway through the cipher.','Connection stable. Stay put.','The relay is opening.','Hold the link a little longer.','We are past the first gate.','Almost cracked. Watch your flank.'],
done:['Terminal cracked. They heard that.','Access secured. Expect company.','Data liberated. Move now.','That triggered their alarm grid.','Connection closed. Get clear.','Relay compromised. New route marked.'],
alert:['Patrols are converging. Use cover.','They spotted our signal. Break sight.','Alert rising. Dash through the gap.','The grid knows you are here.','Change lanes before they box you in.','Movement detected. Keep distance.'],
low:['Health is thin. Find the green medkit.','You need cover and medical supplies.','Stay alive. Your shield is compromised.','Use EMP to buy recovery time.','Take the longer route if needed.','Damage critical. Avoid direct contact.'],
escort:['Courier needs you nearby.','Stay within courier link range.','The courier is waiting for your signal.','Return to the friendly drone.','Keep the green drone protected.','Guide our courier through the open lane.'],
delivered:['Courier delivered. Good work.','Friendly signal secured.','Our courier made it.','Dock link confirmed.','Payload delivered safely.','Escort operation complete.'],
escape:['Extraction open. Follow the green beacon.','All objectives secured. Get out.','Your exit is live. Move now.','Clear lane to extraction.','Time to leave this district.','Do not wait for reinforcements.'],
time:['Thirty seconds. Commit to the exit.','Clock is closing. Follow the marker.','Time pressure rising. No detours.','We cannot stay here. Move.','The window closes soon.','Final seconds. Prioritize the objective.'],
boss:['Guardian switched patterns. Stay outside the ring.','New phase. Watch the telegraph.','The guardian is accelerating.','Watch the pulse, then move in.','Armor shifting. Arm those pylons.','Keep the guardian in sight.'],
weak:['Shield open. EMP at close range now.','Weak point exposed. Close in.','Guardian vulnerable. Use your charge.','Armor offline. This is our window.','Both pylons linked. Strike now.','Get inside EMP range before shields return.'],
emp:['Pulse connected. Move through the gap.','Drone systems disrupted.','Good pulse. They are offline.','Signal interference confirmed.','EMP landed. Keep going.','Their sensors are rebooting.'],
idle:['I marked your next objective.','Follow the edge marker.','The beacon points to your next task.','Check your route on the minimap.','Stay in motion, Runner.','We still have work to do.'],
empty:['Energy depleted. Give it a moment.','Dash needs a recharge.','Charge is low. Keep moving normally.','Reactor recovering.','Reserve your energy for the next gap.','Power cycling. Hold off on dash.']};
export class Crew{constructor(seed,show,voice){this.random=rng(seed+'-crew');this.show=show;this.voice=voice;this.last=-Infinity;this.recent=new Map()}
say(kind,t,urgent=false){let options=(lines[kind]||[kind]).filter(x=>t-(this.recent.get(x)??-999)>45);if(!options.length||(!urgent&&t-this.last<8))return;let line=pick(this.random,options);this.recent.set(line,t);this.last=t;this.show(line);this.voice?.(line,urgent)}
}
export function debrief(s){return 'District time '+fmt(s.elapsed)+'. '+s.shards+' shards, '+s.hacks+' hacks, '+s.hits+' hits, peak combo '+s.combo+', alert '+s.peak+'/5. '+(s.hits<=2?'Clean route discipline.':'Next time, break line of sight before hacking.') }
