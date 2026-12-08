import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#adb8c8','#6b8876',s=>{
for(let i=0;i<5;i++){s.brick(-9+i*4,1+i%3,-6,3,2+i%3,4,'#a6a6a0',null,false);s.tower(-9+i*4,-8,3+i%3,P.red)}s.tile(0,2,22,4,'#4e859c');let a=assemble(s,[[-6,.5,2,2,1,3,P.cream],[-3,.5,2,2,1,3,P.cream],[0,.5,2,2,1,3,P.cream],[3,.5,2,2,1,3,P.cream]]);let g=gate(s,8,2,P.red);let w=s.gear(-7,1,7,1.5,P.cream);rotate(s,w,.7);let b=lift(s,6,7);s.ambient.push(t=>b.y=1+.6*Math.sin(t));s.actions.push(p=>{a(Math.min(1,p*2));g.ry=part(p,3)*1.57});
// Themed environmental details
for(let x of [-10,10])for(let z of [-2,3,8]){s.brick(x,.5,z,1.5,1,1.5,P.steel);s.tree(x,z,3,'#6f8d75')}for(let x of [-8,-4,0,4,8])s.cyl(x,1, -3,.18,2,P.dark);for(let x of [-8,8])s.box(x,2.2,-3,1.5,.3,.5,P.red);
});
