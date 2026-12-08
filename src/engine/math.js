export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
export const part=(p,i,n=4)=>ease(p*n-i);
export const mix3=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], norm=a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)};
export function camera(eye,target,aspect){let z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);let v=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1];let f=1/Math.tan(Math.PI/7)*Math.min(1,aspect/.9),n=.1,far=220;let p=[f/aspect,0,0,0,0,f,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0];let out=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)out[c*4+r]+=p[k*4+r]*v[c*4+k];return out}
export function route(t,points){let n=points.length-1, k=clamp(t)*n,i=Math.min(n-1,Math.floor(k));return mix3(points[i],points[i+1],k-i)}
