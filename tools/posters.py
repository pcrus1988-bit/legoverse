"""CPU-rendered previews from original scene geometry; not browser evidence."""
from PIL import Image,ImageDraw
from pathlib import Path
import subprocess,sys,json,math, tempfile
import numpy as np
ROOT=Path(__file__).resolve().parents[1]; out=ROOT/'src/posters';out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
 p=Path(tmp)/'scenes.json';subprocess.run(['node',str(ROOT/'tools/export-scenes.mjs'),str(p)],check=True);scenes=json.loads(p.read_text())

def norm(v):return v/np.linalg.norm(v)
for s in scenes:
 W,H=1000,700;im=Image.new('RGB',(W,H),s['sky']);d=ImageDraw.Draw(im);eye=np.array([math.cos(s['angle'])*s['radius'],s['height'],math.sin(s['angle'])*s['radius']]);target=np.array([0,1,0]);z=norm(eye-target);x=norm(np.cross([0,1,0],z));y=np.cross(z,x);f=H/2/math.tan(math.pi/7);faces=[]
 def project(v):
  q=v-eye;dep=-q@z;return (W/2+(q@x)*f/dep,H/2-(q@y)*f/dep,dep)
 def add(v,n,color):
  v=np.array(v);n=np.array(n)
  if n@(eye-v.mean(axis=0))<=0:return
  pts=[project(a) for a in v];light=.53+.47*max(0,n@norm(np.array([-.6,.9,.45])));rgb=tuple(min(255,round(int(color[k:k+2],16)*light+5)) for k in (1,3,5));faces.append((sum(p[2] for p in pts)/len(pts),[(p[0],p[1]) for p in pts],rgb))
 for o in s['objects']:
  a=o['ry'];cs,sn=math.cos(a),math.sin(a);R=np.array([[cs,0,sn],[0,1,0],[-sn,0,cs]]);pos=np.array([o['x'],o['y'],o['z']]);sz=np.array([o['w'],o['h'],o['d']]);
  def tr(v):return R@(np.array(v)*sz)+pos
  if o['kind']==0:
   for n,u,v in [([1,0,0],[0,0,-1],[0,1,0]),([-1,0,0],[0,0,1],[0,1,0]),([0,1,0],[1,0,0],[0,0,-1]),([0,-1,0],[1,0,0],[0,0,1]),([0,0,1],[1,0,0],[0,1,0]),([0,0,-1],[-1,0,0],[0,1,0])]:
    n,u,v=map(np.array,(n,u,v));add([tr((n+i*u+j*v)/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],R@n,o['c'])
  else:
   ring=[(math.cos(i*math.pi/6)*.5,math.sin(i*math.pi/6)*.5) for i in range(12)]
   add([tr((a,.5,b)) for a,b in ring],R@np.array([0,1,0]),o['c'])
   for i in range(12):
    a,b=ring[i];c,e=ring[(i+1)%12];t=(i+.5)*math.pi/6;add([tr((a,-.5,b)),tr((c,-.5,e)),tr((c,.5,e)),tr((a,.5,b))],R@np.array([math.cos(t),0,math.sin(t)]),o['c'])
 for _,pts,rgb in sorted(faces,reverse=True):d.polygon(pts,fill=rgb)
 im.save(out/(s['slug']+'.webp'),quality=85,method=4)
print('Rendered',len(scenes),'CPU scene posters')
