"""Replay the fixed .5881 certificate at b=.699695 (Python 3.10+, C++17).
Run: python3 verify_factor_restricted_699695.py /path/to/sieve-170.zip
Only previously untreated marked rows with pairwise distinct band labels are repriced.
"""
from fractions import Fraction as F
from pathlib import Path
from tempfile import TemporaryDirectory
import hashlib, os, runpy, subprocess, sys

HERE=Path(__file__).resolve().parent
assert len(sys.argv)==2 and __debug__
archive=Path(sys.argv[1]).resolve()
pins={
 "low_marked_rows.cpp":"5e85bbd03e1a07230d9189f72e7c3938c6b3d5de2168cd14ca335c5c365f2b09",
 "verify_eligible_6997738.py":"18ffc0e2403dab07805e2d0323fb3f03bc759047a20965d59fb0ff6c1a421b47",
 "verify_reweighted_699970.py":"b14c4e120e8493ad8da7783f53052bd93d75b3d2c4cd3cc89dc2871278e7aacf",
}
for file,digest in pins.items():
 assert hashlib.sha256((HERE/file).read_bytes()).hexdigest()==digest
assert hashlib.sha256(archive.read_bytes()).hexdigest()=="e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25"
os.chdir(HERE)
sys.argv=[sys.argv[0],str(archive)]
v=runpy.run_path(str(HERE/'verify_eligible_6997738.py'))
old=v['old']; P,cnts,par,den=(old[k] for k in ('P','cnts','par','den'))
for coarse,value in [((100,101),'.66259990925236'),((101,101),'.08904189255060')]:
 fine=[r for r in P if r[0]==1 and len(r)==3 and max(r[1:])<len(par)
       and tuple(100+par[x] for x in r[1:])==coarse]
 assert sum(P[r] for r in fine)==F(value)

tb=old['j']('defect-ordered-k6633834718896/tables')
assert all(len(tb[k])==6 and all(len(row)==800 for row in tb[k]) for k in ('H','h'))
src=old['read']('defect-ordered-k6633834718896/tables.json')
assert hashlib.sha256(src.encode()).hexdigest()=="6ec8e148870fc9f8d88d94523116f1dc8521d33ce13b0e85b89c6c93896bbcc5"
positives=[r for r in P if r[0]==1 and len(r)==3 and r[-1]<=7 and r[-1]!=r[-2]]
negatives=[r for r in P if r[0]==-1 and len(r)==4 and len(set(r[1:]))==3]
keys={(r[-1],r[-2],-1) for r in positives}|{(r[-1],r[-2],r[-3]) for r in negatives}
vec=' '.join(str(x*10**13//2**80) for k in ('H','h') for row in tb[k] for x in row)+'\n'
vec+='\n'.join(' '.join(map(str,r)) for r in sorted(keys))+'\n'
with TemporaryDirectory() as t:
 exe=str(Path(t)/'low_marked_rows')
 subprocess.run([os.environ.get('CXX','g++'),'-O3','-fopenmp','-std=c++17',str(HERE/'low_marked_rows.cpp'),'-o',exe],check=True)
 env=dict(os.environ);env.setdefault('OMP_NUM_THREADS','4')
 ans=subprocess.check_output([exe,'4000','9000','2000'],input=vec,text=True,env=env)
gain=[F(0),F(0)]; seen=set()
for line in ans.splitlines():
 i,j,k,n=map(int,line.split()); key=(i,j,k)
 assert key in keys and key not in seen
 seen.add(key)
 if k<0:
  oldprice=P[(1,j,i)]
  w=cnts[j,i]+cnts[100+par[j],100+par[i]]
  assert w>=0
  inc=F(n,10**16)-oldprice
 else:
  oldprice=P[(-1,k,j,i)]
  w=-cnts[k,j,i]
  assert w>=0
  inc=-F(n,10**16)-oldprice
 gain[k>=0]+=max(0,F(w,18*den)*inc)
assert seen==keys
assert sum(gain)==F(6424762699239937379,7983360000000000000000)
assert (v['g'],v['f'])==(98794975698734,F(1079803,4620))
assert F('739.3')+F(2803511,110880)+v['f']<1000
old_budget=v['base']+F(v['g'],10**17)-v['f']*F('3e-7')/18
b=F('.699695')
floor=(old_budget+sum(gain)-4*v['lu'](F('.7')/b)/F('.5881'))*10**16//1
assert floor==390767669431
print('Additional directed gain:',sum(gain))
print('b=.699695; directed margin floor 390767669431 / 10^16')

