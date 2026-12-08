export const palette={cream:'#f4e2bc',white:'#f6f1e7',black:'#222a35',orange:'#f28021',red:'#dd4b38',blue:'#388bc8',green:'#50916c',yellow:'#f3c45a',steel:'#8499a3',dark:'#37454b',water:'#307d99'};
export class Scene {
 constructor(){this.objects=[];this.actors=[];this.ambient=[];this.actions=[];this.focus=[];this.sky='#c5d9db';this.ground='#b7c8b7';this.radius=33;this.angle=.77;this.height=19;}
 group(x=0,y=0,z=0){let a={x,y,z,ry:0,rx:0,rz:0,items:[]};this.actors.push(a);return a}
 box(x,y,z,w,h,d,c,a=null,kind=0,rot=0){const o={x,y,z,w,h,d,c,kind,rot,a};this.objects.push(o);if(a)a.items.push(o);return o}
 cyl(x,y,z,r,h,c,a=null,rot=0){return this.box(x,y,z,r*2,h,r*2,c,a,1,rot)}
 brick(x,y,z,w,h,d,c,a=null,stud=true){this.box(x,y,z,w,h,d,c,a);if(stud){let nx=Math.min(8,Math.max(1,Math.round(w))),nz=Math.min(8,Math.max(1,Math.round(d)));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)this.cyl(x-w/2+(i+.5)*w/nx,y+h/2+.065,z-d/2+(j+.5)*d/nz,.23,.13,c,a)}}
 base(w=24,d=24,c=this.ground){this.box(0,-.55,0,w,.9,d,c);this.box(0,-1.05,0,w+.4,.18,d+.4,'#687b7d');}
 tile(x,z,w,d,c){this.box(x,-.02,z,w,.16,d,c)}
 house(x,z,w,d,h,c,roof='#283d4c'){this.brick(x,h/2,z,w,h,d,c,null,false);this.box(x,h+.23,z,w+.45,.46,d+.45,roof);for(let i=0;i<Math.floor(h/1.5);i++){for(let j=0;j<Math.floor(w/1.3);j++)this.box(x-w/2+.7+j*1.25,1+i*1.45,z+d/2+.04,.65,.82,.1,'#82c4d2')}this.box(x,.65,z+d/2+.09,.75,1.3,.16,roof)}
 tree(x,z,h=3,c='#527d54'){this.cyl(x,h*.35,z,.22,h*.7,'#785644');this.brick(x,h*.85,z,1.5,h*.45,1.5,c,null,false);this.brick(x,h*1.1,z,1,.65,1,c)}
 vehicle(x,z,c='#e35140',type='car'){let a=this.group(x,.45,z);let len=type==='train'?3.8:2.6;this.brick(0,.35,0,1.35,.65,len,c,a,false);this.box(0,.95,-.2,1.17,.65,len*.52,'#d7e9e9',a);this.box(0,1.3,-.2,1.25,.18,len*.58,c,a);for(let i of [-1,1])for(let j of [-1,1]){this.box(i*.77,.12,j*len*.31,.28,.58,.64,'#252b33',a);this.box(i*.93,.12,j*len*.31,.05,.27,.3,'#9bafb4',a)}return a}
 tower(x,z,h,c){this.brick(x,h/2,z,2,h,2,c,null,false);this.brick(x,h+.35,z,2.5,.7,2.5,'#e1c49d');this.cyl(x,h+1,z,.65,.65,c);this.cyl(x,h+1.6,z,.3,.6,'#e5ba67')}
 gear(x,y,z,r,c){let a=this.group(x,y,z);this.cyl(0,0,0,r,.36,c,a);this.cyl(0,.23,0,r*.23,.25,'#25323a',a);for(let i=0;i<12;i++){let t=i*Math.PI/6;this.box(Math.cos(t)*r,.01,Math.sin(t)*r,.52,.45,.52,c,a,0,t)}return a}
 bridge(x,z,len,c='#d6ac68'){this.box(x,.65,z,2,.55,len,c);for(let i=-len/2+.5;i<len/2;i+=1){this.box(x-.95,1,z+i,.12,.65,.14,'#53636a');this.box(x+.95,1,z+i,.12,.65,.14,'#53636a')}this.box(x-.95,1.32,z,.13,.13,len,'#53636a');this.box(x+.95,1.32,z,.13,.13,len,'#53636a')}
 rail(z){this.tile(0,z,23,1.4,'#707a7d');for(let x=-11;x<=11;x+=.8)this.box(x,.13,z, .22,.12,1.4,'#8e6245');for(let i of [-.47,.47])this.box(0,.26,z+i,23,.12,.1,'#c1cbd0')}
}
