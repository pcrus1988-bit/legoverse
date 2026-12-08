import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#e7c9dc','#c2acc8',s=>{
for(let i=0;i<3;i++){s.box(0,.2+i*2.7,-5,15,.3,8,P.cream);s.box(0,1.4+i*2.7,-9,15,2.7,.3,['#d8a0bd','#a9c6d4','#c4b1df'][i]);for(let x of [-7.4,0,7.4])s.box(x,1.4+i*2.7,-5,.25,2.7,8,P.white)}let l=lift(s,9,-3,'#d58cb8');s.ambient.push(t=>l.y=2.5+2*Math.sin(t*.7));let v=s.vehicle(0,0,P.yellow);loop(s,v,[[-10,.45,7],[10,.45,7],[-10,.45,7]],10);let a=assemble(s,[[-4,.7,-3,2,.6,2,'#dc9cb8'],[3,.8,-3,2,1,1,P.blue],[-4,3.2,-3,2,.8,2,P.yellow],[3,3.3,-3,2,.9,2,'#9e80bd']]);s.actions.push(a);
// Themed environmental details
for(let floor=0;floor<3;floor++)for(let x of [-5,3]){s.brick(x, .6+floor*2.7,-7,2,.8,1.5,['#dca1c6','#a0c5d4','#c0a5d6'][floor]);s.box(x,1.7+floor*2.7,-8.8,1.2,1,.12,P.white)}s.brick(0,8.5,-5,15.8,.4,8.5,'#c090bb');
});
