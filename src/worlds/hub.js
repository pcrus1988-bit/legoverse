import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#a9c8d2','#839e97',s=>{
s.radius=40;for(let i=0;i<6;i++){let q=i*Math.PI/3,x=Math.sin(q)*8,z=Math.cos(q)*8;s.tile(x,z,5,5,['#f2bd66','#75a9c3','#738a8d','#648d5b','#9d88b7','#d99c82'][i]);s.tower(x,z,2+i%3,['#e7ab4e','#5e91b6','#87989e','#63936c','#a99ac5','#d58160'][i]);s.box(x/2,.12,z/2,1.1,.2,7,P.cream,null,0,q)}let train=s.vehicle(0,0,P.orange,'train');orbit(s,train,10,.26);let cart=s.vehicle(0,0,P.blue);orbit(s,cart,5,-.4);let build=assemble(s,[[0,.5,0,4,1,4,P.white],[0,1.6,0,3,1.1,3,P.orange],[0,2.7,0,2,1,2,P.dark],[0,3.5,0,1,.6,1,P.yellow]]);s.actions.push(build);
// Themed environmental details
s.radius=36;for(let i=0;i<6;i++){let q=i*Math.PI/3;let x=Math.sin(q)*8,z=Math.cos(q)*8;for(let j of [-1,1]){s.cyl(x+Math.cos(q)*j*1.6,1,z-Math.sin(q)*j*1.6,.12,2,P.dark);s.cyl(x+Math.cos(q)*j*1.6,2.1,z-Math.sin(q)*j*1.6,.3,.2,P.yellow)}s.brick(x,0.2,z,4.2,.25,4.2,P.cream,null,false)}for(let i=0;i<30;i++){let t=i*Math.PI/15;s.box(Math.sin(t)*10,.04,Math.cos(t)*10,.55,.09,1.3,P.steel,null,0,t)}
});
