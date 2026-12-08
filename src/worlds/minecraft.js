import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#b0d1db','#81a46b',s=>{
for(let x=-10;x<=10;x+=2)for(let z=-10;z<=-2;z+=2){let h=1+Math.abs(Math.sin(x*.5+z))*3;s.box(x,h/2,z,1.95,h,1.95,'#886d55');s.box(x,h+.1,z,1.95,.2,1.95,'#6f9c59')}s.rail(6);let v=s.vehicle(0,6,P.steel,'train');loop(s,v,[[-10,.45,6],[10,.45,6],[-10,.45,6]],12);let g=s.gear(-7,.7,1,1.2,P.cream);rotate(s,g,.7);let a=assemble(s,[[3,.7,1,2,1.4,2,P.cream],[5,.7,1,2,1.4,2,P.cream],[3,2.1,1,2,1.4,2,P.green],[5,2.1,1,2,1.4,2,P.green]]);s.actions.push(a);
// Themed environmental details
for(let x of [-8,-4,0,8]){s.box(x,1.4,0,1.1,2.8,1.1,'#886d55');s.box(x,3,0,2.2,1,2.2,'#5b9354')}for(let i=0;i<6;i++)s.box(-10+i*3.6,.1,9,1.2,.2,1.2,'#a8b399');
});
