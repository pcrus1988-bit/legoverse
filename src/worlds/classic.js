import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#e2d5b8','#d0bfa0',s=>{
let colors=[P.red,P.orange,P.yellow,P.green,P.blue,'#956da7'];for(let i=0;i<6;i++)for(let j=0;j<4;j++)s.brick(-9+i*3,.5+j,-8,2.5,.9,1.4,colors[i]);s.tile(0,0,11,8,P.cream);let a=assemble(s,Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4)*1.5,.45+i*.38,Math.sin(i*Math.PI/4)*1.5,2,.7,2,colors[i%6]]));s.actions.push(a);let g=s.gear(-8,.5,3,1.4,P.yellow);rotate(s,g,.6);let v=s.vehicle(0,0,P.green);loop(s,v,[[-10,.45,9],[10,.45,9],[-10,.45,9]],8);
// Themed environmental details
for(let x of [-8,8])for(let z of [-3,1,5]){s.brick(x,.4,z,2.6,.8,2.8,P.white);for(let i=0;i<3;i++)s.brick(x-.8+i*.8,1,z,.7,.5,1,[P.red,P.blue,P.yellow][i])}for(let i=0;i<7;i++)s.brick(-9+i*3,.13,7,2.6,.25,1.8,[P.green,P.orange,P.blue][i%3]);
});
