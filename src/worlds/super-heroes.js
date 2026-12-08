import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#afc6d4','#8ba1a5',s=>{
s.house(0,-7,8,5,5,P.blue);s.tower(-9,-6,5,P.red);s.tower(9,-6,5,P.red);s.bridge(0,-1,9,P.steel);let l=lift(s,-7,4);s.ambient.push(t=>l.y=2+1.5*Math.sin(t));let c=s.vehicle(0,0,P.orange);loop(s,c,[[-10,.45,9],[10,.45,9],[-10,.45,9]],11);let a=assemble(s,[[-2,.5,4,2,1,2,P.red],[0,.5,4,2,1,2,P.blue],[2,.5,4,2,1,2,P.yellow]]);let b=gate(s,6,4,P.orange);s.actions.push(p=>{a(Math.min(1,p*1.5));b.ry=part(p,3)*1.57});
// Themed environmental details
for(let x of [-9,9]){s.brick(x,2,-1,.6,4,.6,P.steel);s.brick(x,4.4,-1,3,.4,.45,P.yellow)}for(let x of [-4,0,4]){s.tile(x,7,3,2,P.steel);s.brick(x,.7,8,1,1.4,.5,P.red)}
});
