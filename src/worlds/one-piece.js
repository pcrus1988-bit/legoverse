import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#a2c9d8','#39819e',s=>{
for(let [x,z] of [[-8,-7],[8,-7],[7,7]]){s.tile(x,z,6,6,'#e1c38a');s.tree(x-1,z,3);s.house(x+1,z-1,2,2,2,P.cream)}s.bridge(-7,3,8);function boat(c){let a=s.group();s.brick(0,.3,0,2,.6,4,c,a,false);s.cyl(0,1.8,0,.09,3,P.dark,a);s.box(0,2.2,0,2,1.8,.15,P.white,a);return a}let a=boat(P.red);orbit(s,a,8,.22,.1);let b=boat(P.blue);orbit(s,b,5,-.3,.1);let c=boat(P.orange);let f=move(c,[[-7,.1,3],[-3,.1,5],[2,.1,1],[7,.1,-4]]);s.actions.push(p=>{f(Math.max(0,(p-.25)/.75));c.ry+=part(p,0)*.2});
// Themed environmental details
for(let i=0;i<12;i++){let x=-10+i*1.8;s.box(x,.05,9,.9,.025,.12,'#8dc7d5');s.box(x,.05,-1,.9,.025,.12,'#8dc7d5')}for(let z of [-5,-2,1,4])s.cyl(-7,.6,z,.19,1.2,P.cream);for(let [x,z] of [[-10,-9],[10,-9],[9,9]])s.tree(x,z,4,'#588557');
});
