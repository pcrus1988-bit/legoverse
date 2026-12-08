import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#b9ced8','#a6b0b3',s=>{
for(let x of [-7,7]){s.house(x,-7,5,4,4,P.cream);s.tile(x,3,5,7,P.steel)}let l=lift(s,-7,3);s.ambient.push(t=>l.y=2+Math.sin(t)*1.5);let c=s.vehicle(0,0,P.orange);loop(s,c,[[-10,.45,8],[10,.45,8],[-10,.45,8]],10);let g=s.group();s.brick(0,.5,0,3,1,3,P.orange,g);s.brick(0,1.4,0,2,.8,2,P.blue,g);let a=assemble(s,[[0,.5,0,4,1,2,P.blue],[-1,1.2,0,1,.5,2,P.white],[1,1.2,0,1,.5,2,P.white],[0,2,0,1,1,1,P.yellow]]);s.actions.push(p=>{g.x=lerp(0,-8,part(p,0));a(Math.max(0,(p-.25)/.75))});
// Themed environmental details
for(let x of [-10,-6,6,10]){s.brick(x,.7,1,1.6,1.4,2,P.steel);s.brick(x,1.5,1,1.9,.2,2.4,P.yellow)}for(let i=0;i<8;i++){s.brick(-8+i*2.2,.17,-1,1.8,.34,1,P.dark,null,false);s.cyl(-8+i*2.2,.42,-1,.22,.15,P.steel)}s.brick(0,3,-8,12,.45,.6,P.yellow);for(let x of [-5,5])s.brick(x,1.5,-8,.45,3,.6,P.yellow);
});
