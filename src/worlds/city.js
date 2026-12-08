import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#a5c9db','#9ab59d',s=>{
road(s,3);s.rail(-8);for(let i=0;i<5;i++)s.house(-9+i*4.5,-3,3.5,3,3+i%3*1.5,[P.cream,P.blue,P.white,P.red,P.cream][i]);s.house(-8,8,4,4,2.5,P.red);s.tile(7,8,7,5,'#d7c68e');trees(s,[[5,7],[9,9],[9,6]]);fountain(s,7,8);let t=s.vehicle(0,-8,P.blue,'train');loop(s,t,[[-10,.45,-8],[10,.45,-8],[-10,.45,-8]],14);let car=s.vehicle(0,3,P.yellow);loop(s,car,[[10,.45,3],[-10,.45,3],[10,.45,3]],12);let g=gate(s,-4,3);let v=s.vehicle(-9,8,P.red);let f=move(v,[[-9,.45,8],[-5,.45,8],[-5,.45,3],[7,.45,3],[7,.45,7],[-9,.45,8]]);s.actions.push(p=>{g.ry=part(p,1)*1.57*(1-part(p,3));f(Math.max(0,(p-.25)/.75))});
// Themed environmental details
for(let x of [-10,-6,0,6,10]){light(s,x,1);s.tile(x,5,1.5,1.2,'#ced4c9')}for(let i=0;i<6;i++)s.tile(-.8+i*.32,3,.18,2.9,P.white);s.house(0,-10,5,1.5,1.8,P.cream);s.box(0,2.4,-9,6,.22,2.2,P.dark);let crane=s.group(9,4,8);s.brick(0,0,0,7,.35,.45,P.yellow,crane);s.box(3,-1,0,.07,2,.07,P.dark,crane);s.brick(9,2,8,.55,4,.55,P.yellow);s.ambient.push(t=>crane.ry=.6*Math.sin(t*.4));
});
