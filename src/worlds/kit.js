import {Scene,palette as P} from '../engine/geometry.js';
import {part,lerp,route} from '../engine/math.js';
export {P,part,lerp};
export function world(sky,ground,build){let s=new Scene();s.sky=sky;s.ground=ground;s.base();build(s);return s}
export function move(a,points){return t=>{let [x,y,z]=route(t,points);Object.assign(a,{x,y,z});let [nx,,nz]=route(Math.min(1,t+.005),points);if(t<.995)a.ry=Math.atan2(nx-x,nz-z)}}
export function loop(s,a,points,period=12,phase=0){let f=move(a,points);s.ambient.push(t=>f((t/period+phase)%1));return a}
export function rotate(s,a,speed=1){s.ambient.push(t=>a.ry=t*speed);return a}
export function assemble(s,parts){let a=parts.map(([x,y,z,w,h,d,c],i)=>{let g=s.group(x,y,z);s.brick(0,0,0,w,h,d,c,g);return [g,x,y,z,i]});return p=>a.forEach(([g,x,y,z,i])=>{let t=part(p,i,a.length);g.x=lerp(x+(i%2?7:-7),x,t);g.y=lerp(y+4,y,t);g.z=lerp(z+3,z,t);g.ry=(1-t)*Math.PI/2})}
export function gate(s,x,z,c=P.orange){let a=s.group(x,1.7,z);s.brick(0,0,0,3.8,.35,.4,c,a);for(let i of [-2,2])s.brick(x+i,1,z,.35,2,.5,P.steel);return a}
export function fountain(s,x,z){s.cyl(x,.18,z,1.65,.4,P.steel);s.cyl(x,.39,z,1.4,.08,P.water);let a=s.group(x,.5,z);s.cyl(0,.5,0,.12,1,P.blue,a);s.cyl(0,1.1,0,.52,.1,P.blue,a);s.ambient.push(t=>a.y=.5+.16*Math.sin(t*3));return a}
export function lift(s,x,z,c=P.yellow){for(let i of [-1,1])s.brick(x+i,2.4,z,.25,4.8,.3,P.steel,null,false);let a=s.group(x,.5,z);s.brick(0,0,0,2.1,.3,2,c,a);return a}
export function light(s,x,z){s.cyl(x,1.4,z,.09,2.8,P.dark);let a=s.group(x,2.9,z);s.box(0,0,0,.7,.25,.35,P.yellow,a);return a}
export function trees(s,points,c){for(let [x,z,h] of points)s.tree(x,z,h||3,c)}
export function orbit(s,a,r=7,speed=.25,cy=.45,x=0,z=0){s.ambient.push(t=>{let q=t*speed;a.x=x+Math.sin(q)*r;a.z=z+Math.cos(q)*r;a.y=cy;a.ry=q+Math.PI/2})}
export function road(s,z=4){s.tile(0,z,23,3.2,'#626c72');for(let x=-10;x<11;x+=2)s.box(x,.085,z,.9,.025,.13,P.white)}
export function flower(s,x,z,c){let a=s.group(x,0,z);s.cyl(0,1.1,0,.14,2.2,P.green,a);for(let j of [-1,1])s.box(j*.4,.8,0,.85,.19,.3,P.green,a,0,j*.4);s.cyl(0,2.2,0,.33,.28,P.yellow,a);for(let i=0;i<6;i++){let q=i*Math.PI/3;s.box(Math.sin(q)*.65,2.2,Math.cos(q)*.65,.65,.25,.65,c,a,0,q)}return a}
