import json,pathlib,re,hashlib
from fractions import Fraction
D=pathlib.Path('shards1000');W=pathlib.Path('r103-numeric');A=json.load(open('goldbach-r56-independent-audit.json'))
from functools import lru_cache
@lru_cache(maxsize=12)
def read(p):return json.loads(pathlib.Path(p).read_text())
@lru_cache(maxsize=256)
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
prior={r['receipt']['j']:r for r in read('goldbach-r82-final-joined.json')['new']['rank6_marksplit']}
base97=read('goldbach-r97-final-joined.json')
assert sha('goldbach-r97-final-joined.json')=='346d9597bf7225ddd5e5f1b3f119b889230f24786049db41d06bd373a2125182'
markkeys=set()
for n in (73,76,79,82,85,91,94,97):
 for r in read(f'goldbach-r{n}-final-joined.json')['new'].get('rank6_marksplit',[]):
  assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt']
  for z in r['receipt']['selected']:markkeys.add((r['receipt']['j'],z['hex']))
minkeys={(r['receipt']['j'],z['hex']) for r in base97['new']['rank6_minslice'] for z in r['receipt']['receipts']}
base100=read('r100-numeric/goldbach-r100-final-joined.json')
assert sha('r100-numeric/goldbach-r100-final-joined.json')=='244146fefb6f953ac63817a1bbaf0e8c9daddceb40a17bf4c9b697d3b9268f11'
for r in base100['new']['rank6_marksplit']:
 assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt']
 for z in r['receipt']['selected']:markkeys.add((r['receipt']['j'],z['hex']))
minkeys|={(r['receipt']['j'],z['hex']) for r in base100['new']['rank6_minslice'] for z in r['receipt']['receipts']}
out={'scope':[1000,1112,16],'scale':str(10**24),'marksplit':[]}
for j in range(16):
 q=W/f'marksplit6-o4800-n800-r103-s{j}.json'
 if not q.exists():continue
 a=read(D/f'merged-s{j}.json');assert a['hist']==A['shards'][j]['hist'];rows=a['rows']
 if q.exists():
  x=read(q);rr=sorted(rows,key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))[4800:5600];rrank={z[0]:i for i,z in enumerate(rr,4800)}
  assert x['j']==j and x['sortedRowInterval']==[4800,5600] and len(x['selected'])==x['rows']<=x['limit'] and x['limit']==800 and x['rows']>0
  base=next(z for z in read('goldbach-r59-correction-joined.json')['rank6']+read('goldbach-r64-joined.json')['new']['rank6_base']+read('goldbach-r67-final-joined.json')['new']['rank6_chord'] if z['receipt']['j']==j and z['predicate']=='chord-E<=6' and z['sorted_row_interval'][0]<=4800 and z['sorted_row_interval'][1]>=5600);assert sha(base['path'])==base['sha256'] and read(base['path'])==base['receipt'];old=next(z for z in read('goldbach-r85-final-joined.json')['new']['rank6_marksplit'] if z['receipt']['j']==j);assert sha(old['path'])==old['sha256']; y=old['receipt'];assert not {z['hex'] for z in x['selected']}&{z['hex'] for z in y['selected']};assert not {z['hex'] for z in x['selected']}&{z['hex'] for z in prior[j]['receipt']['selected']}; old91=next(z for z in read('goldbach-r91-final-joined.json')['new']['rank6_marksplit'] if z['receipt']['j']==j);assert sha(old91['path'])==old91['sha256'] and not {z['hex'] for z in x['selected']}&{z['hex'] for z in old91['receipt']['selected']}
  old94=next(z for z in read('goldbach-r94-final-joined.json')['new']['rank6_marksplit'] if z['receipt']['j']==j);assert sha(old94['path'])==old94['sha256'] and not {z['hex'] for z in x['selected']}&{z['hex'] for z in old94['receipt']['selected']}
  # Reconstruct every historical chord-eligible gap on the entire booked [800,5800) support.
  booked=sorted(rows,key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))[800:5800]
  supp=hashlib.sha256();nbook=0
  for row in booked:
   for g,v,E in rowgaps(row[0]):
    if len(E)>6:continue
    nbook+=1;supp.update(json.dumps([row[0],g,v,len(E)],separators=(',',':')).encode()+b'\n')
  assert nbook==base['receipt']['exactUsed']
  if 'support_sha256' in base:assert supp.hexdigest()==base['support_sha256']
  if 'input_sha256' in base:assert sha(D/f'merged-s{j}.json')==base['input_sha256']
  assert x['scope']==[1000,1112,16]
  seen=set();bl=bu=nl=nu=0;last=-1
  for r in x['selected']:
   hex=r['hex'];assert (j,hex) not in markkeys and (j,hex) not in minkeys;assert hex not in seen and hex in rrank and rrank[hex]>last;seen.add(hex);last=rrank[hex]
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
  inc=[sum(int(z[k]) for z in x['selected']) for k in ('incrementalLowerIncrease','incrementalUpperDecrease')]; assert inc==[int(x[k]) for k in ('incrementalLowerIncrease','incrementalUpperDecrease')]; out['marksplit'].append(dict(ref(q,x),input_sha256=sha(D/f'merged-s{j}.json'),old_path=old['path'],old_sha256=old['sha256'],prior_chord_path=base['path'],prior_chord_sha256=base['sha256'],prior_chord_support_sha256=supp.hexdigest(),prior_chord_support_count=nbook,incrementalLowerIncrease=str(inc[0]),incrementalUpperDecrease=str(inc[1])))

old3={r['receipt']['j']:r for r in read('goldbach-r79-final-joined.json')['new']['rank6_markthree']}
out['markthree']=[]
def fr(z):return (Fraction(int(z[0]),int(z[1])),Fraction(int(z[2]),int(z[3])))
def clip(E,a,b):
 z=[]
 for i in range(0,len(E),2):
  l,u=max(a,E[i][0]),min(b,E[i+1][0])
  if l<u:z.extend([[l,-1],[u,1]])
 return z
T=10**24
for j in range(16):
 q=W/f'markthree6-o500-n200-r103-s{j}.json'
 if not q.exists():continue
 x=read(q);o=next(z for z in read('goldbach-r85-final-joined.json')['new']['rank6_marksplit'] if z['receipt']['j']==j);assert x['old_sha256']==o['sha256']==sha(o['path']) and x['old_path']==o['path']
 a=read(D/f'merged-s{j}.json');assert a['hist']==A['shards'][j]['hist']
 rr=sorted(a['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))[800:1600];rd={z[0]:(i,z) for i,z in enumerate(rr,800)}
 old={r['hex']:r for r in o['receipt']['selected'][500:700]};seen=set();bl=bu=nl=nu=0;previous=-1
 assert x['scope']==[1000,1112,16] and x['j']==j and x['limit']==200 and x['offset']==500 and x['sortedRowInterval']==[800,1600] and len(x['selected'])==x['rows'];assert sha(old3[j]['path'])==old3[j]['sha256'];assert not set(old)&{z['hex'] for z in old3[j]['receipt']['selected']}
 prior82=next(z for z in read('goldbach-r82-final-joined.json')['new']['rank6_markthree'] if z['receipt']['j']==j);assert sha(prior82['path'])==prior82['sha256'];assert not set(old)&{z['hex'] for z in prior82['receipt']['selected']}
 prior85=next(z for z in read('goldbach-r85-final-joined.json')['new']['rank6_markthree'] if z['receipt']['j']==j);assert sha(prior85['path'])==prior85['sha256'];assert not set(old)&{z['hex'] for z in prior85['receipt']['selected']}
 prior91=next(z for z in read('goldbach-r91-final-joined.json')['new']['rank6_markthree'] if z['receipt']['j']==j);assert sha(prior91['path'])==prior91['sha256'];assert not set(old)&{z['hex'] for z in prior91['receipt']['selected']}
 prior94=next(z for z in read('goldbach-r94-final-joined.json')['new']['rank6_markthree'] if z['receipt']['j']==j);assert sha(prior94['path'])==prior94['sha256'];assert not set(old)&{z['hex'] for z in prior94['receipt']['selected']}
 prior97=next(z for z in base97['new']['rank6_markthree'] if z['receipt']['j']==j);assert sha(prior97['path'])==prior97['sha256'];assert not set(old)&{z['hex'] for z in prior97['receipt']['selected']}
 prior100=next(z for z in base100['new']['rank6_markthree'] if z['receipt']['j']==j);assert sha(prior100['path'])==prior100['sha256'];assert not set(old)&{z['hex'] for z in prior100['receipt']['selected']}
 for r in x['selected']:
  hex=r['hex'];assert hex in old and hex not in seen;seen.add(hex);p=old[hex];i,row=rd[hex];assert i==r['sortedRowIndex'] and i>previous;previous=i
  E=r['E'];assert rowgaps(hex)==[(r['g'],r['v'],E)] and E==p['E']
  f,l=E[0][0],E[-1][0];cuts=[f,(2*f+l)//3,(f+2*l)//3,l];assert r['cuts']==cuts and len(r['layers'])==3
  rem=fr(p['fullMoment']);priceL=priceU=0
  for k,z in enumerate(r['layers']):
   lo,hi=cuts[k:k+2];assert z['left']==lo and z['right']==hi and z['E']==clip(E,lo,hi) and z['E']
   m,t=fr(z['moment']),fr(z['tail']);assert fr(z['remaining'])==rem and m[1]>=0 and (m[1]!=0 or m[0]==0)
   assert tuple(m[h]+t[h] for h in range(2))==rem;rem=t
   l0,u0=map(int,z['price']);assert l0<=u0;priceL+=l0;priceU+=u0
  assert rem==(0,0)
  hl=int(row[1])-int(row[4]);hu=int(row[2])-int(row[3]);zz=[hl*priceL,hl*priceU,hu*priceL,hu*priceU]
  cand=[min(zz)//T,-((-max(zz))//T)];assert cand==list(map(int,r['rawCandidate']))
  L,U=map(int,p['new']);assert r['old']==p['new'];nL,nU=max(L,cand[0]),min(U,cand[1]);assert [nL,nU]==list(map(int,r['new'])) and L<=nL<=nU<=U
  assert [nL-L,U-nU]==delta(r,('incrementalLowerIncrease','incrementalUpperDecrease'));bl+=L;bu+=U;nl+=nL;nu+=nU
 assert [bl,bu]==list(map(int,x['baseline'])) and [nl,nu]==list(map(int,x['new'])) and [nl-bl,bu-nu]==delta(x,('incrementalLowerIncrease','incrementalUpperDecrease'))
 out['markthree'].append(dict(ref(q,x),input_sha256=sha(D/f'merged-s{j}.json'),old_path=o['path'],old_sha256=o['sha256'],incrementalLowerIncrease=str(nl-bl),incrementalUpperDecrease=str(bu-nu)))
assert len(out['marksplit'])==len(out['markthree'])==16
out['total']={k:list(map(str,sumv(out[k],('incrementalLowerIncrease','incrementalUpperDecrease')))) for k in ('marksplit','markthree')}
print(json.dumps(out,separators=(',',':')))
