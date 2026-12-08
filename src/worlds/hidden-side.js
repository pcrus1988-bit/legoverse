import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#666e89','#667b79',s=>{
for(let i of [-8,8])s.house(i,-5,5,5,4,'#777c91',P.dark);s.house(0,-8,5,3,5,'#8e899e');let a=s.group(0,1,0);s.brick(0,0,0,5,.3,5,P.dark,a);let g=s.gear(0,.5,0,1.8,'#86c0aa');let shutters=gate(s,7,4,P.steel);s.ambient.push(t=>shutters.ry=.4*Math.sin(t*.7));let cart=s.vehicle(0,0,P.blue);loop(s,cart,[[-9,.45,8],[9,.45,8],[-9,.45,8]],11);s.actions.push(p=>{a.y=1+part(p,1)*3*(1-part(p,3));g.ry=part(p,2)*Math.PI*2;g.x=part(p,2)*2*(1-part(p,3))});
// Themed environmental details
for(let x of [-9,-5,5,9]){light(s,x,6);s.brick(x,.3,7,1.2,.6,1.2,P.dark)}for(let x of [-8,8])s.tree(x,-9,4,'#586e72');s.tile(0,5,3,9,'#929b9b');
});
