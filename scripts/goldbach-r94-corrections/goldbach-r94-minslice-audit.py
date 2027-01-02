import json,hashlib,re
from pathlib import Path
from fractions import Fraction as F
T=10**24
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
load=lambda p:json.loads(Path(p).read_text())
f='shards1000/merged-s0.json'
x=load(f);r=load('goldbach-r94-minslice-s0.json');o=load('goldbach-r94-minslice-original-s0.json')
assert r['scope']==[1000,1112,16] and r['j']==0 and r['sorted_row_interval']==[3200,3300]
assert sha(f)==r['input_sha256']
assert x['hist']==load('goldbach-r56-independent-audit.json')['shards'][0]['hist']
rows=sorted(x['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
keys=[]
for idx,row in enumerate(rows[3200:3300],3200):
 bits=bin(int(row[0],16))[2:];E=[]
 for b in re.finditer('1+|0+',bits):
  l=1000+len(bits)-b.end();u=1000+len(bits)-b.start();v=min(u,1112)
  if b[0][0]=='1':E.extend([[l,-1],[u,1]])
  elif E and len(E)<=6 and v-l>=2:keys.append((idx,row[0],l,v,tuple(map(tuple,E))))
assert len(keys)==r['n']==len(r['receipts'])==o['exactUsed']
sums=[0,0];oldsum=[0,0];strict=0
def signed(hl,hu,p):
 z=[F(h*q,T) for h in (hl,hu) for q in p]
 return [min(z).__floor__(),max(z).__ceil__()]
for k,z in zip(keys,r['receipts']):
 assert k==(z['idx'],z['hex'],z['g'],z['v'],tuple(map(tuple,z['E'])))
 assert z['m']==(z['g']+z['v'])//2
 p=list(map(int,z['oldPrice']));a,b=[list(map(int,y)) for y in z['slices']]
 # Exact native score/volume partition.
 for i in (2,4):assert F(p[i],p[i+1])==F(a[i],a[i+1])+F(b[i],b[i+1])
 assert all(t[0]<=t[1] and t[4]>=0 and t[3]>0 and t[5]>0 for t in (p,a,b))
 i=[max(p[0],a[0]+b[0]),min(p[1],a[1]+b[1])]
 assert i==list(map(int,z['intersect'])) and i[0]<=i[1]
 hex,el,eu,ol,ou=rows[z['idx']];hl,hu=int(el)-int(ou),int(eu)-int(ol)
 so=signed(hl,hu,p[:2]);sn=signed(hl,hu,i)
 assert so==list(map(int,z['oldSigned'])) and sn==list(map(int,z['newSigned']))
 d=[sn[0]-so[0],so[1]-sn[1]]
 assert min(d)>=0 and d==list(map(int,z['delta']))
 strict+=any(d)
 for j in (0,1):sums[j]+=d[j];oldsum[j]+=so[j]
assert strict==r['strict'] and sums==list(map(int,r['total']))
assert oldsum==list(map(int,o['newSix']))
# R59 covers all selected rows using chord-E<=6 and later R79/R82/R85/R91 mark windows end below 3200.
b59=load('goldbach-r59-correction-joined.json')
base=[rr for rr in b59['rank6'] if rr['receipt']['j']==0 and rr['predicate']=='chord-E<=6' and rr['sorted_row_interval']==[800,5800]]
assert len(base)==1 and sha(base[0]['path'])==base[0]['sha256'] and base[0]['input_sha256']==r['input_sha256'] if 'input_sha256' in base[0] else len(base)==1 and sha(base[0]['path'])==base[0]['sha256']
# R94 mark work ends at 3200 as stipulated; future mark work must intersect these exact gap receipts.
out=dict(scope=r['scope'],j=0,sorted_row_interval=r['sorted_row_interval'],support_sha256=hashlib.sha256(json.dumps(keys,separators=(',',':')).encode()).hexdigest(),input_sha256=r['input_sha256'],trial_sha256=sha('goldbach-r94-minslice-s0.json'),original_replay_sha256=sha('goldbach-r94-minslice-original-s0.json'),n=r['n'],strict=strict,total=r['total'],old_signed_sum=list(map(str,oldsum)),booked=False)
print(json.dumps(out,separators=(',',':')))
