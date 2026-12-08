import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#b8c4ca','#87999b',s=>{
s.tile(0,0,18,14,'#5d6b73');for(let i=-8;i<=8;i+=4)s.brick(i,2,-7,.6,4,.6,P.yellow);let gears=[s.gear(-5,1,0,2,P.orange),s.gear(-1.3,1,0,1.6,P.steel),s.gear(1.7,1,0,1.4,P.yellow)];let axle=s.group(-9,1,0);s.box(0,0,0,3,.35,.35,P.steel,axle);let l=lift(s,7,1);let load=s.group(7,.8,1);s.brick(0,.4,0,1.5,.8,1.5,P.orange,load);let belt=s.vehicle(0,0,P.yellow);loop(s,belt,[[-10,.45,8],[10,.45,8],[-10,.45,8]],10);let fan=s.gear(6,1,-6,1.2,P.blue);rotate(s,fan,1.4);s.actions.push(p=>{axle.x=lerp(-9,-5,part(p,0));gears.forEach((a,i)=>a.ry=part(p,1)*7+part(p,2)*10*(i%2?-1:1));l.y=lerp(.5,4,part(p,3));load.y=l.y+.3});
// Themed environmental details
for(let i=-9;i<10;i+=2){s.brick(i,.25,5,1.7,.5,.75,P.dark,null,false);let roller=s.group(i,.5,5);s.cyl(0,0,0,.35,.2,P.steel,roller);s.ambient.push(t=>roller.ry=t)}s.brick(0,4.2,-7,18,.45,.6,P.yellow);for(let x of [-8,8])s.brick(x,2,-7,.45,4,.6,P.yellow);for(let x of [-8,-4,0,4,8])s.cyl(x,.32,-3,.18,.65,P.orange);
});
