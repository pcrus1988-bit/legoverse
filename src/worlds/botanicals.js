import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#b9d1c5','#577a63',s=>{
for(let i of [-10,10])for(let z=-9;z<=9;z+=6){s.cyl(i,2.8,z,.16,5.6,P.cream);s.box(i,5.6,z,.3,.2,5,P.cream)}for(let i=-9;i<=9;i+=3){s.brick(i,.4,-8,2.5,.8,2.5,'#b48460',null,false);let f=flower(s,i,-8,i%2? '#d6839a':P.yellow);s.ambient.push(t=>f.rz=.07*Math.sin(t+i))}s.cyl(0,.6,0,2.6,1.2,'#c7a882');let flowers=[flower(s,-1,0,'#e8a9b6'),flower(s,1,0,P.white),flower(s,0,1,P.yellow)];s.actions.push(p=>flowers.forEach((f,i)=>{f.y=lerp(-3,1,part(p,i,4));f.ry=part(p,3)*.8}));let g=s.gear(0,4,-8,1.4,P.steel);rotate(s,g,1.1);fountain(s,7,5);
// Themed environmental details
for(let z=-9;z<=9;z+=6){s.box(0,5.7,z,20,.14,.18,P.cream);for(let x=-8;x<=8;x+=4)s.box(x,6.1,z,3.8,.1,.4,'#9bbfb0')}for(let x of [-8,8])for(let z of [-3,1,5]){s.cyl(x,.4,z,.8,.8,'#bf906c');let f=flower(s,x,z,z%2?P.white:'#dca1ac');s.ambient.push(t=>f.ry=.08*Math.sin(t*.6+z))}s.tile(0,4,3,12,'#b3bfa4');
});
