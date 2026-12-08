import {world,P,part,lerp,move,loop,rotate,assemble,gate,fountain,lift,light,trees,orbit,road,flower} from './kit.js';
export default ()=>world('#9ba4b4','#858e83',s=>{
for(let x of [-8,8])s.tower(x,-7,7,'#b0a38f');s.house(0,-7,8,4,5,'#aaa291',P.dark);let stair=s.group(-7,0,3);for(let i=0;i<5;i++)s.brick(0,.3+i*.4,-2+i,.9,.4,1,P.cream,stair);s.ambient.push(t=>stair.ry=.4*Math.sin(t*.4));let lamp=light(s,7,3);rotate(s,lamp,.4);let mix=s.gear(0,.7,1,1.5,P.yellow);let g=gate(s,0,-2,P.steel);let reagent=s.group(-4,.8,1);s.cyl(0,0,0,.4,.7,P.blue,reagent);let sigil=s.group(0,.1,-1);s.brick(0,0,0,2,.25,2,P.yellow,sigil);s.actions.push(p=>{reagent.x=lerp(-4,0,part(p,0));reagent.y=.8+part(p,0)*1.3-part(p,1)*1.6;mix.ry=part(p,1)*12;sigil.y=.1+part(p,2)*.7;g.y=1.7+part(p,3)*3});
// Themed environmental details
for(let x of [-8,8])for(let z of [-2,2,6]){s.brick(x,.6,z,1.2,1.2,1.2,'#aaa291');light(s,x,z)}for(let x=-5;x<6;x+=2)s.brick(x,.35,7,1.5,.7,1,P.cream);
});
