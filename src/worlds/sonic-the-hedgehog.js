import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#a4d5e5','#77b380',s=>{
for(let i=0;i<7;i++)s.brick(-9+i*3,.5+Math.sin(i*.7)*.4,-5,2.8,.5,2,P.cream,null,false);trees(s,[[-9,-9],[9,-9],[-9,8],[9,8]]);let ring=s.gear(7,1,0,2,P.yellow);rotate(s,ring,.7);let l=lift(s,-7,4,P.blue);s.ambient.push(t=>l.y=1+.5*Math.sin(t*1.8));let a=assemble(s,[[-5,.5,1,3,.5,2,P.blue],[-2,1,1,3,.5,2,P.blue],[1,1.5,1,3,.5,2,P.blue]]);let f=move(s.vehicle(-9,1,P.red),[[-9,.45,1],[-5,.8,1],[-2,1.3,1],[1,1.8,1],[5,.45,1],[9,.45,1]]);s.actions.push(p=>{a(Math.min(1,p*2));f(Math.max(0,(p-.5)*2))});
// Themed environmental details
for(let i=0;i<9;i++){let x=-9+i*2.2;s.tile(x,8,1.6,1.2,i%2?P.cream:P.green);s.cyl(x,.25,8,.18,.5,P.yellow)}for(let x of [-8,8]){s.brick(x,1,-1,.5,2,.5,P.steel);s.brick(x,2.2,-1,2.5,.4,.45,P.blue)}s.tile(8,1,2,3,P.white);
});
