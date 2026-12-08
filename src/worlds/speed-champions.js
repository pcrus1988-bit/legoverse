import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#a5b8c6','#6e8385',s=>{
for(let z of [-8,8])s.tile(0,z,22,3,'#454e56');for(let x of [-9,9])s.tile(x,0,3,19,'#454e56');for(let i=-8;i<9;i+=2)s.tile(i,8,.8,.15,P.white);s.house(-4,-2,7,5,3,P.steel);s.house(5,-2,6,5,2,P.cream);let a=s.vehicle(0,0,P.yellow);loop(s,a,[[-9,.45,-8],[9,.45,-8],[9,.45,8],[-9,.45,8],[-9,.45,-8]],14);let g=lift(s,4,2,P.red);s.ambient.push(t=>g.y=1+.6*Math.sin(t));let v=s.vehicle(-3,2,P.red);let f=move(v,[[-3,.45,2],[-9,.45,2],[-9,.45,-8],[9,.45,-8],[9,.45,8],[-9,.45,8],[-9,.45,2]]);s.actions.push(p=>{f(Math.max(0,(p-.5)*2));v.y=.45+part(p,0)*.75*(1-part(p,1));v.ry+=part(p,0)*.35*(1-part(p,1));});
// Themed environmental details
for(let i=0;i<8;i++){s.brick(-10+i*2.6,.4,-10.7,2.3,.8,.5,i%2?P.red:P.white);s.brick(-10+i*2.6,.4,10.7,2.3,.8,.5,i%2?P.red:P.white)}for(let z of [-5,0,5])s.brick(10.7,.4,z,.45,.8,3,P.steel);for(let x of [-3,3])s.brick(x,1.9,8,.25,3.8,.25,P.dark);s.brick(0,3.8,8,6.5,.4,.45,P.dark);
});
