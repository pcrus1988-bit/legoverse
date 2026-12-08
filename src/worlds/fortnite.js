import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#aecbd8','#759c7a',s=>{
s.tile(-8,-7,6,6,'#d5bb86');s.tower(7,-7,6,P.steel);trees(s,[[-9,2],[9,3],[-9,-8]]);let l=lift(s,-6,6);s.ambient.push(t=>l.y=2+1.4*Math.sin(t));let v=s.vehicle(0,0,P.blue);orbit(s,v,9,.27);let a=assemble(s,Array.from({length:5},(_,i)=>[-4+i*2,.4+i*.5,-1,2,.6,3,P.cream]));s.actions.push(a);
// Themed environmental details
for(let x of [-6,6]){s.brick(x,2,4,.4,4,.4,P.steel);s.brick(x,4.1,4,3,.35,3,P.cream);for(let i of [-1,1])s.brick(x+i,4.5,4,.15,.8,3,P.steel)}for(let i=0;i<6;i++)s.brick(-8+i*3,.2,8,1.6,.4,1.2,P.yellow);
});
