import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#e3c9d8','#a0b79b',s=>{
for(let x of [-7,7])s.tower(x,-6,5,'#bd9fc4');s.house(0,-7,7,5,4,'#e6c6a9',P.cream);trees(s,[[-9,2],[9,2],[-8,8],[8,8]],'#749a7c');fountain(s,0,7);let v=s.vehicle(0,0,'#d8a6c2');orbit(s,v,8,.25);let a=assemble(s,[[-3,.5,0,3,1,3,P.cream],[3,.5,0,3,1,3,'#cda2c7'],[0,1.4,0,4,.7,3,P.yellow],[0,2.4,0,2,1.3,2,'#d78da2']]);s.actions.push(a);
// Themed environmental details
for(let x of [-4,4]){s.tower(x,-4,4,'#e1c4d2');s.brick(x,.4,5,2,.8,2,'#e5bd87')}for(let x=-8;x<=8;x+=2){s.cyl(x,.9,4,.09,1.8,P.cream);s.cyl(x,1.85,4,.2,.26,P.yellow)}
});
