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
prior=read('goldbach-r73-parent-audit.json');out={'scope':[1000,1112,16],'scale':str(10**24),'product_E8E10':prior['product_E8E10'],'marksplit':[]}
for j in range(16):
 p=D/f'product5-E8E10-top20-r73-s{j}.json';q30=D/f'marksplit6-top30-r73-s{j}.json';q100=D/f'marksplit6-top100-r73-s{j}.json';q=q100 if q100.exists() else q30
 if not(p.exists() or q.exists()):continue
 a=read(D/f'merged-s{j}.json');assert a['hist']==A['shards'][j]['hist'];rows=a['rows']
 if False:
  x=read(p);eligible=[]
  for row in rows:
   hex,el,eu,ol,ou=row;hl=int(el)-int(ou);hu=int(eu)-int(ol)
   if not(hl>0 or hu<0):continue
   z=rowgaps(hex)
   if len(z)!=1 or len(z[0][2]) not in (8,10):continue
   g,v,E=z[0];rank=max(abs(hl),abs(hu))*(v-g)*sum(t*c for t,c in E);eligible.append((-rank,hex,g,v,E))
  eligible.sort(key=lambda z:(z[0],z[1]));assert j>=10 and x['j']==j and x['candidates']==len(eligible) and x['rows']==len(x['selected'])==min(len(eligible),20)
  bl=bu=nl=nu=0
  for z,r in zip(eligible,x['selected']):
   assert z[1:]==(r['hex'],r['g'],r['v'],r['E'])
   L,U=map(int,r['baseline']);mL,mU=map(int,r['moment']);l,u=map(int,r['replaced']);assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U and [l-L,U-u]==delta(r)
   bl+=L;bu+=U;nl+=l;nu+=u
  assert [bl,bu]==list(map(int,x['baseline'])) and [nl,nu]==list(map(int,x['new'])) and [nl-bl,bu-nu]==delta(x)
  out['product_E8E10'].append(ref(p,x))
 if q.exists():
  x=read(q);rr=sorted(rows,key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))[:800];rrank={z[0]:i for i,z in enumerate(rr)}
  assert x['j']==j and x['sortedRowInterval']==[0,800] and len(x['selected'])==x['rows']<=x['limit'] and x['limit'] in (30,100) and x['rows']>0
  if q==q100:assert x['selected'][:read(q30)['rows']]==read(q30)['selected']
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
  out['marksplit'].append(ref(q,x))
out['productTotal']=list(map(str,sumv([r['receipt'] for r in out['product_E8E10']])))
out['marksplitTotal']=list(map(str,sumv([r['receipt'] for r in out['marksplit']],('incrementalLowerIncrease','incrementalUpperDecrease'))))
print(json.dumps(out,separators=(',',':')))
