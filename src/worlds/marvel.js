import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#889eaf','#7b8b91',s=>{
for(let i=0;i<5;i++)s.house(-9+i*4.5,-7,3.4,3,4+i%3*2,[P.steel,P.blue,P.dark][i%3]);road(s,7);let v=s.vehicle(0,0,P.red);loop(s,v,[[-10,.45,7],[10,.45,7],[-10,.45,7]],9);let g=s.gear(-7,.6,0,1.7,P.steel);rotate(s,g,1);let nodes=[-4,0,4].map(x=>{let a=s.group(x,.5,0);s.cyl(0,0,0,1,.5,P.blue,a);s.cyl(0,.6,0,.4,.7,P.yellow,a);return a});let f=move(s.vehicle(-10,1,P.orange),[[-10,.45,1],[-4,.45,1],[0,.45,1],[4,.45,1]]);s.actions.push(p=>{f(Math.min(1,p*1.5));nodes.forEach((a,i)=>a.y=.5+part(p,i+1)*1.8)});
// Themed environmental details
for(let x of [-9,-4,1,6,10]){light(s,x,5);s.tile(x,2,1.7,1.7,P.steel)}for(let x of [-4,0,4])s.box(x,.12,0,3.6,.16,.12,P.yellow);for(let i=0;i<4;i++)s.brick(-9+i*6,.3,9,1,.6,1,P.steel);
});
