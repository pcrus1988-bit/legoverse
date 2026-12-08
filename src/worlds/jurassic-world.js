import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#b6c8a9','#76956e',s=>{
trees(s,[[-10,-9,4],[-6,-8,5],[0,-9,4],[8,-9,5],[10,-5,4],[-10,7,4]],'#3e7753');s.house(-7,1,5,4,3,P.cream);s.tile(4,1,10,7,'#c4ab80');let v=s.vehicle(-7,6,P.yellow);let f=move(v,[[-7,.45,6],[0,.45,6],[4,.45,4],[4,.45,1]]);let g=gate(s,-2,6);s.ambient.push(t=>g.ry=.5+.5*Math.sin(t));let rover=s.vehicle(0,0,P.green);loop(s,rover,[[10,.45,8],[-10,.45,8],[10,.45,8]],13);let a=assemble(s,[[4,.5,0,3,.5,.5,P.cream],[3,1.5,0,.5,2,.5,P.cream],[5,1.5,0,.5,2,.5,P.cream],[4,2.5,0,3,.6,.7,P.cream]]);s.actions.push(p=>{f(Math.min(1,p*2));a(Math.max(0,(p-.5)*2))});
// Themed environmental details
for(let i=0;i<7;i++){let x=-9+i*3;s.brick(x,.65,-1,1.3,1.3,.22,P.steel);s.brick(x,.8,3,1.3,1.6,.22,P.steel)}for(let [x,z] of [[-9,3],[-5,9],[8,9],[10,4],[5,-5]])s.tree(x,z,2.8,'#3f7957');for(let i=0;i<4;i++)s.brick(4+i*.9,.2,-1,.7,.4,.6,P.cream);
});
