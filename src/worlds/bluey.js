import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#c7dce5','#a7c98e',s=>{
s.house(0,-7,8,5,3,'#c9ad83',P.red);trees(s,[[-9,-4],[9,-4],[-9,8],[9,8]]);let swing=s.group(-6,2,0);s.box(0,-1,0,.9,.2,.6,P.blue,swing);s.box(0,0,0,.08,2,.08,P.steel,swing);for(let i of [-1,1])s.brick(-6+i,1.5,0,.2,3,.2,P.yellow,null,false);s.ambient.push(t=>swing.rz=.4*Math.sin(t));let v=s.vehicle(0,0,P.blue);orbit(s,v,8,.3);let a=assemble(s,[[2,.4,1,3,.8,2,P.yellow],[2,1.1,1,2,.6,2,P.red],[2,2,1,1,1,1,P.blue]]);s.actions.push(p=>a(p<.75?p/.75:1-(p-.75)*4));
// Themed environmental details
for(let x=-10;x<=10;x+=1.2)s.brick(x,.55,-10,.2,1.1,.3,P.cream);s.box(0,.6,-10,21,.14,.22,P.cream);for(let i=0;i<6;i++)s.tile(-6+i*2,6,1.2,1.2,'#d8c9a6');s.brick(7,.5,1,3,1,2,P.yellow);s.brick(7,1.25,1,2,.5,1.6,P.red);
});
