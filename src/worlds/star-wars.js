import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#9bafc0','#b9a489',s=>{
s.tile(0,0,13,12,'#858d93');s.house(-8,-7,6,5,4,P.cream);s.tower(8,-7,4,P.steel);let v=s.vehicle(0,0,P.orange);loop(s,v,[[-10,.45,8],[10,.45,8],[-10,.45,8]],10);let pod=s.vehicle(0,0,P.blue);orbit(s,pod,8,.28,4);let ship=s.group(0,.7,0);s.brick(0,.5,0,1.8,.8,5,P.white,ship);s.brick(0,.3,0,5,.4,1.5,P.steel,ship);s.brick(0,1,0,1,.4,1.4,P.blue,ship);let g=gate(s,0,-5,P.orange);s.actions.push(p=>{ship.ry=part(p,0)*.4;ship.y=.7+part(p,1)*.5+part(p,3)*8;ship.z=-part(p,3)*5;g.ry=part(p,2)*1.57});
// Themed environmental details
for(let x of [-6,6]){s.brick(x,2,0,.45,4,.45,P.steel);s.brick(x,4.2,0,2,.4,.45,P.steel)}for(let i=0;i<6;i++)s.brick(-8+i*3.2,.3,5,1.4,.6,1.5,P.orange);for(let i=0;i<10;i++)s.tile(-9+i*2,9,1.1,.4,P.white);
});
