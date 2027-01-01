import json,pathlib,re,hashlib
from fractions import Fraction
D=pathlib.Path('shards1000');A=json.load(open('goldbach-r56-independent-audit.json'))
def read(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def delta(r,keys=('lowerIncrease','upperDecrease')):return [int(r[k]) for k in keys]
def sumv(rs,keys=('lowerIncrease','upperDecrease')):return [sum(int(r[k]) for r in rs) for k in keys]
def rowgaps(hex):
 bits=bin(int(hex,16))[2:];top=1000+len(bits);E=[];out=[]
 for m in re.finditer('1+|0+',bits):
  v=top-m.start();g=v-len(m[0])
  if m[0][0]=='1':E.extend([[g,-1],[v,1]]);continue
  v=min(v,1112)
  if v>g and E:out.append((g,v,E[:]))
 return out
def ref(p,r):return {'path':str(p),'sha256':sha(p),'receipt':r}
prior={r['receipt']['j']:r for r in read('goldbach-r73-final-joined.json')['new']['rank6_marksplit']}
out={'scope':[1000,1112,16],'scale':str(10**24),'marksplit':[]}
for j in range(16):
 q=D/f'marksplit6-top300-r76-s{j}.json'
 if not q.exists():continue
 a=read(D/f'merged-s{j}.json');assert a['hist']==A['shards'][j]['hist'];rows=a['rows']
 if q.exists():
  x=read(q);rr=sorted(rows,key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))[:800];rrank={z[0]:i for i,z in enumerate(rr)}
  assert x['j']==j and x['sortedRowInterval']==[0,800] and len(x['selected'])==x['rows']<=x['limit'] and x['limit']==300 and x['rows']>0
  old=prior[j];assert sha(old['path'])==old['sha256']; y=old['receipt']; assert x['selected'][:y['rows']]==y['selected']
  seen=set();bl=bu=nl=nu=0;last=-1
  for r in x['selected']:
   hex=r['hex'];assert hex not in seen and hex in rrank and rrank[hex]>last;seen.add(hex);last=rrank[hex]
   gg=rowgaps(hex);assert len(gg)==1 and gg[0]==(r['g'],r['v'],r['E']) and len(r['E'])<=6
   # Exactly complementary split of original marked intervals, not overcounted independent ANY marks.
   lo=[];hi=[];cut=(r['E'][0][0]+r['E'][-1][0])//2
   for i in range(0,len(r['E']),2):
    l,u=r['E'][i][0],r['E'][i+1][0]
    if l<min(u,cut):lo.extend([[l,-1],[min(u,cut),1]])
    if max(l,cut)<u:hi.extend([[max(l,cut),-1],[u,1]])
   assert r['cut']==cut and r['lo']==lo and r['hi']==hi and lo and hi
   f,h,l=(list(map(int,r[k])) for k in ('fullMoment','highMoment','lowMoment'))
   assert Fraction(f[0],f[1])==Fraction(h[0],h[1])+Fraction(l[0],l[1])
   assert Fraction(f[2],f[3])==Fraction(h[2],h[3])+Fraction(l[2],l[3]) and min(h[2],l[2])>0
   L,U=map(int,r['baseline']);nL,nU=map(int,r['new']);assert L<=nL<=nU<=U and [nL-L,U-nU]==delta(r,('incrementalLowerIncrease','incrementalUpperDecrease'));bl+=L;bu+=U;nl+=nL;nu+=nU
  assert [bl,bu]==list(map(int,x['baseline'])) and [nl,nu]==list(map(int,x['new'])) and [nl-bl,bu-nu]==delta(x,('incrementalLowerIncrease','incrementalUpperDecrease'))
  inc=[sum(int(z[k]) for z in x['selected'][y['rows']:]) for k in ('incrementalLowerIncrease','incrementalUpperDecrease')]; assert inc==[int(x[k])-int(y[k]) for k in ('incrementalLowerIncrease','incrementalUpperDecrease')]; out['marksplit'].append(dict(ref(q,x),old_path=old['path'],old_sha256=old['sha256'],incrementalLowerIncrease=str(inc[0]),incrementalUpperDecrease=str(inc[1])))
out['total']=list(map(str,sumv(out['marksplit'],('incrementalLowerIncrease','incrementalUpperDecrease'))))
print(json.dumps(out,separators=(',',':')))
