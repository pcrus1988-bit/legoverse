import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#e4cddd','#a6c4a4',s=>{
for(let i=0;i<4;i++)s.house(-8+i*5,-6,4,4,3+i%2,['#d99ab9','#8cbad3','#d5ac80','#b5a0ca'][i],P.white);s.tile(0,1,14,9,'#e9d8b8');fountain(s,6,2);trees(s,[[-9,7],[9,7],[-9,-1]]);let v=s.vehicle(0,0,'#ad84bc');loop(s,v,[[-10,.45,8],[10,.45,8],[-10,.45,8]],12);let a=assemble(s,[[-4,.5,0,3,1,2,P.cream],[-4,1.5,0,3.4,.3,2.4,P.red],[1,.5,0,3,1,2,P.cream],[1,1.5,0,3.4,.3,2.4,'#a584b5']]);s.actions.push(a);
// Themed environmental details
for(let x of [-8,8]){s.tile(x,4,3,3,'#c7af91');s.cyl(x,.9,4,.65,.14,P.white);s.cyl(x,.45,4,.1,.9,P.steel);for(let j of [-1,1])s.brick(x+j, .4,4,.55,.8,.65,'#d99ab9')}for(let x=-10;x<11;x+=2)s.brick(x,.4,-1,1,.8,.55,'#c0a184');
});
