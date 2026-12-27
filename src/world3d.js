import {GPUView} from './scene3d.js';
import {Software3D} from './soft3d.js';
import {Renderer} from './render.js';
import {settings} from './storage.js';
import {dist,clamp} from './core.js';
export class WorldRenderer{
constructor(canvas,minimap){let gpuCanvas=canvas.cloneNode();try{this.view=new GPUView(gpuCanvas);canvas.replaceWith(gpuCanvas);this.mode='WEBGL / PBR'}catch{this.view=new Software3D(canvas);this.mode='SOFTWARE / 3D GEOMETRY'}this.mini=minimap;this.mc=minimap.getContext('2d');this.fps=60;this.count=0;this.time=performance.now();this.shake=0;this.marker=document.createElement('div');this.marker.className='world-marker';this.marker.hidden=true;document.body.append(this.marker);window.addEventListener('resize',()=>this.resize())}
resize(){this.view.resize()}
draw(g,dt){this.count++;let now=performance.now();if(now-this.time>1500){this.fps=Math.round(this.count*1000/(now-this.time));this.count=0;this.time=now;if(settings.quality==='auto'&&this.fps<28&&this.view.renderer){this.view.renderer.setPixelRatio(1);this.view.renderer.shadowMap.enabled=false}}
this.view.draw(g,dt);if(g?.p&&g.state==='playing'){if(this.count%4===0)Renderer.prototype.map.call(this,g);let o=g.target(),v=this.view.project(o),w=innerWidth,h=innerHeight;let x=v.x,y=v.y;if(v.behind){x=w/2;y=h-115}let edge=v.behind||x<80||x>w-80||y<118||y>h-130;this.marker.style.left=clamp(x,78,w-78)+'px';this.marker.style.top=clamp(y,120,h-135)+'px';this.marker.textContent=(edge?'◇ ':'')+o.label+' · '+Math.round(dist(g.p,o)/20)+'m';this.marker.hidden=false}else this.marker.hidden=true}
}
