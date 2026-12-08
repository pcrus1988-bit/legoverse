import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#c0e0e5','#a8cc8a',s=>{
s.tile(0,0,10,9,'#e6d59e');for(let i of [-8,8]){s.brick(i,1,-5,3,2,3,P.red);s.brick(i,2.5,-5,2,1,2,P.yellow)}let t=s.vehicle(0,0,P.blue,'train');orbit(s,t,9,.35);let ball=s.group(-6,1,4);s.cyl(0,0,0,.7,1,P.orange,ball);s.ambient.push(t=>{ball.x=-6+Math.sin(t)*2;ball.rz=t});let a=assemble(s,[[0,.6,0,4,1.2,3,P.red],[0,1.7,0,3,1,3,P.yellow],[0,2.7,0,2,1,2,P.blue],[0,3.7,0,1,1,1,P.green]]);s.actions.push(a);
// Themed environmental details
for(let [x,z,c] of [[-8,5,P.yellow],[8,5,P.blue],[-3,-7,P.green],[3,-7,P.orange]]){s.brick(x,.6,z,3,1.2,3,c);s.brick(x,1.65,z,2,1,2,P.cream)}for(let i=0;i<7;i++)s.brick(-6+i*2,.15,9,1.6,.3,1.5,[P.red,P.yellow,P.blue][i%3]);s.brick(0,.4,-8,3,.8,2,P.green);
});
