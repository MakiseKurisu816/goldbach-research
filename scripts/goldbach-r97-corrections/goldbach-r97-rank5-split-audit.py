import hashlib,json,pathlib,re,sys
from fractions import Fraction as F
P=pathlib.Path('.');D=P/'shards1000';Q=10**24;S=10000;H=5000
def rd(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
chain={64:'2d82c2cbba76ac22889fb17ce4cc86385e37000793ebc3ac12d4c97f3fa0a79e',67:'2d050f427cb75a8a475031abd9d704ef9959dc8d3386268dbedeb081270fa955',70:'5724904db849fde850daad727ecb5d34a9c4af931395e8c87be4e90515366f35',73:'8b8aba310b8fde7dac41c60def5729445a12937bfc10fd5a74cb3791484245fc',76:'fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b',79:'35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac',82:'6396733bacc7656a34f4483c8b66c34ff4030a9bc03da631a5c0e8cb87471965',85:'46f4f634c795696dddad69aeb08ef60258434d4d27069aa52a04d2f937630a4f'}
latest={}; oldpaths={}
for n,h in chain.items():
 p=P/(f'goldbach-r{n}-final-joined.json' if n!=64 else 'goldbach-r64-joined.json');assert sha(p)==h
 for k,v in rd(p)['new'].items():
  if 'product' not in k and not k.startswith('rank5_'):continue
  for z in v:
   p=z['path']
   if 'product5-' not in p or any(x in p for x in ('multi',)):continue
   typ='E8E10' if 'E8E10' in p else 'E6' if 'E6' in p else 'short'
   r=z['receipt'];j=r['j']
   if (j,typ) not in latest or latest[j,typ][0]['receipt']['rows']<r['rows']:latest[j,typ]=z,
def fl(a):return a.numerator//a.denominator
def ce(a):return -fl(-a)
def gaps(h):
 b=bin(int(h,16))[2:];top=1000+len(b);out=[];E=[]
 for m in re.finditer('1+|0+',b):
  v=top-m.start();g=v-len(m[0])
  if m[0][0]=='1':E.extend([[g,-1],[v,1]]);continue
  v=min(v,1112)
  if v>g and E:out.append((g,v,E[:]))
 return out
def limits(E,g,v):
 marks=[(x[0],y[0]) for x,y in zip(E[::2],E[1::2])];q=min(l for l,u in marks);lp=g**3*q*(S-3*g-q)
 def pp(x):return g*g*x*(H-g)*(H-g-x) if x<=H-2*g else g**3*x*(S-3*g-x)
 vals=[pp(x) for l,u in marks for x in (l,u,min(u,max(l,H-2*g)))]
 pl=max(lp,g**3*(H-g)*(H-2*g),min(vals));pu= max(v*4*x*(4*(S-v)-4*x)**3 for l,u in marks for x in (l,u,max(l,min(u,F(S-v,4)))))
 nu=max(v*(H-v)*3*x*(3*H-3*x)**2 for l,u in marks for x in (l,u,max(l,min(u,F(H,3)))))
 return {'pos':[F(pl,S**5),F(pu,6912*S**5)],'neg':[F(lp,S**5),F(nu,108*S**5)]}
def native(mm,lim):
 z={}
 for sign in ('pos','neg'):
  I=F(int(mm[0][sign]),int(mm[0]['den']));J=F(int(mm[1][sign]),int(mm[1]['den']));l,u=lim[sign]
  assert I>=0 and l*I<=J<=u*I
  z[sign]=[fl(Q*I*I/J),ce(Q*((l+u)*I-J)/(l*u))] if I else [0,0]
 return z['pos'][0]-z['neg'][1],z['pos'][1]-z['neg'][0]
def signed(s,h):
 zz=[F(x*y,Q) for x in s for y in h];return [fl(min(zz)),ce(max(zz))]
A=rd('goldbach-r56-independent-audit.json'); assert sha('goldbach-r91-rank5-split-audit.json')=='acf2508c49f44b5a3f6538368cd57d67a18188fc69371c8b79e882094f113a58'; prior91=rd('goldbach-r91-rank5-split-audit.json'); excluded={(x['receipt']['j'],y['hex']) for x in prior91['new']['rank5_split'] for y in x['receipt']['selected']}; assert len(excluded)==210; assert sha('goldbach-r94-rank5-split-audit.json')=='eae54414621db208c03e5d183d0bf5cb21ca8d5c0bf14092b8f182a76c3eb28a'; prior94=rd('goldbach-r94-rank5-split-audit.json'); ex94={(x['receipt']['j'],y['hex']) for x in prior94['new']['rank5_split'] for y in x['receipt']['selected']}; assert len(ex94)==495 and not excluded&ex94; excluded |= ex94; ss=set();out=[];tot=[0,0]
if '--manifest' in sys.argv:
 for (j,typ),z in sorted(latest.items()):
  if j: print(j,typ,z[0]['path'],z[0]['receipt']['rows'])
 sys.exit(0)
for p in sorted(D.glob('r97-rank5-split-*.json')):
 r=rd(p);j=r['j'];src=latest[j,'E8E10' if 'E8E10' in p.name else 'E6' if 'E6' in p.name else 'short'][0];assert j!=0 and src['path']==r['prior_path'] and src['sha256']==r['prior_sha256'];assert sha(src['path'])==src['sha256']
 b=rd(src['path']);assert b==src['receipt'];d={x['hex']:x for x in b['selected']};a=rd(D/f'merged-s{j}.json');assert a['hist']==A['shards'][j]['hist'] and sha(D/f'merged-s{j}.json')==r['input_sha256'];rows={x[0]:x for x in a['rows']}
 delta=[0,0]
 for z in r['selected']:
  h=z['hex'];assert (j,h) not in ss and (j,h) not in excluded;ss.add((j,h));g,v,E=z['g'],z['v'],z['E'];assert gaps(h)==[(g,v,E)];orig=d[h];assert (g,v,E)==(orig['g'],orig['v'],orig['E']);assert z['baseline']==orig['replaced']
  # Exact half-open union from integer occupancy; no overlap.
  def pts(EE):return {x for l,u in zip(EE[::2],EE[1::2]) for x in range(l[0],u[0])}
  assert pts(z['high'])|pts(z['low'])==pts(E) and not pts(z['high'])&pts(z['low'])
  M=z['moments']
  for k in range(2):
   for f in ('T','L1','L2','giant','pos','neg'):
    vals=[F(int(M[t][k][f]),int(M[t][k]['den'])) for t in ('full','high','low')];assert vals[0]==vals[1]+vals[2] and min(vals)>=0
  prices={}
  for t,EE in (('full',E),('high',z['high']),('low',z['low'])):
   lim=limits(EE,g,v)
   for sign in lim:
    l,ld,u,ud=map(int,z['bounds'][t][sign]);assert lim[sign]==[F(l,ld),F(u,ud)]
   prices[t]=native(M[t],lim)
  x=rows[h];hh=[int(x[1])-int(x[4]),int(x[2])-int(x[3])]
  assert list(map(int,z['fullMoment']))==signed(prices['full'],hh)==list(map(int,orig['moment']))
  nn=signed([sum(prices[t][k] for t in ('high','low')) for k in range(2)],hh)
  assert list(map(int,z['splitMoment']))==nn
  L,U=map(int,z['baseline']);l,u=map(int,z['replaced']);assert [l,u]==[max(L,nn[0]),min(U,nn[1])] and L<=l<=u<=U
  assert [l-L,U-u]==[int(z['lowerIncrease']),int(z['upperDecrease'])]
  delta[0]+=l-L;delta[1]+=U-u
 assert r['rows']==len(r['selected']) and delta==[int(r['lowerIncrease']),int(r['upperDecrease'])]
 tot=[tot[k]+delta[k] for k in range(2)]
 out.append({'path':str(p),'sha256':sha(p),'receipt':r,'input_sha256':r['input_sha256'],'prior_path':r['prior_path'],'prior_sha256':r['prior_sha256'],'incrementalLowerIncrease':str(delta[0]),'incrementalUpperDecrease':str(delta[1])})
 print('verified',j,r['rows'],delta,file=sys.stderr)
print(json.dumps({'scope':[1000,1112,16],'scale':str(Q),'new':{'rank5_split':out},'totalNew':{'rank5_split':list(map(str,tot))},'rows':len(ss)},separators=(',',':')))
