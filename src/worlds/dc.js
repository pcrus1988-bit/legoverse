import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#596d87','#626f7b',s=>{
for(let i=0;i<5;i++){s.house(-9+i*4.5,-6,3.6,4,4+i%3*2,P.dark,'#9b9ba0');s.tower(-9+i*4.5,-8,5+i%3,P.steel)}s.rail(8);let t=s.vehicle(0,8,P.steel,'train');loop(s,t,[[-10,.45,8],[10,.45,8],[-10,.45,8]],12);let l=light(s,-6,2);rotate(s,l,.5);let g=gate(s,7,2,P.yellow);let v=s.vehicle(-8,3,P.black);let f=move(v,[[-8,.45,3],[-3,.45,3],[7,.45,3],[7,.45,0],[-8,.45,3]]);s.actions.push(p=>{l.y=2.9+part(p,0);f(Math.max(0,(p-.25)/.75));g.ry=1.57*(1-part(p,3))});
// Themed environmental details
for(let x of [-10,-6,-2,2,6,10])light(s,x,5);for(let i=0;i<4;i++){s.tile(-8+i*5.2,0,3.6,3,P.steel);s.brick(-8+i*5.2,.3,-1.7,2,.6,.35,P.dark)}
});
