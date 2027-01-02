import json,re,hashlib,pathlib
from fractions import Fraction as F
def rd(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
scale=10**24
p='goldbach-r97-cubic-half-price.json';a=rd(p);native='goldbach-r97-cubic-half-price-native.json';n=rd(native)
q='shards1000/merged-s0.json';ih=sha(q);assert ih==a['input_sha256']
rows=sorted(rd(q)['rows'], key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
short=broad=strict=0;tot=[0,0];base=[0,0];seen=set()
def signed(hl,hu,lo,up):
 z=[F(x*y,scale) for x in [hl,hu] for y in [lo,up]]
 return [min(z).__floor__(),max(z).__ceil__()]
for x in a['receipts']:
 idx=x['idx'];hex,el,eu,ol,ou=rows[idx];assert hex==x['hex']; key=(idx,x['g'],x['v']);assert key not in seen;seen.add(key)
 bits=bin(int(hex,16))[2:];E=[];ok=False
 for m in re.finditer('1+|0+',bits):
  g=1000+len(bits)-m.end();v=1000+len(bits)-m.start()
  if m[0][0]=='1':E.extend([[g,-1],[v,1]])
  elif (g,min(v,1112))==(x['g'],x['v']):
   assert E==x['E'] and len(E)>6;ok=True;break
 assert ok
 assert x['mid']==x['g']+x['v'] 
 p,w,l,r=[list(map(int,x[k])) for k in ['whole','double','left','right']]
 assert p[:2]==w[:2] 
 for k in [2,4]:
  assert F(p[k],p[k+1])==F(w[k],w[k+1])==F(l[k],l[k+1])+F(r[k],r[k+1])
 L=max(p[0],l[0]+r[0]);U=min(p[1],l[1]+r[1]);assert L<=U and [L,U]==list(map(int,x['intersect']))
 hl,hu=int(el)-int(ou),int(eu)-int(ol);so=signed(hl,hu,*p[:2]);sn=signed(hl,hu,L,U)
 assert so==list(map(int,x['oldSigned'])) and sn==list(map(int,x['newSigned']))
 delta=[sn[0]-so[0],so[1]-sn[1]];assert min(delta)>=0 and delta==list(map(int,x['delta']))
 strict+=any(delta);tot=[x+y for x,y in zip(tot,delta)];base=[x+y for x,y in zip(base,so)]
 if x['v']==x['g']+1:short+=1
 else:broad+=1
assert strict==a['strict'] and short==a['short']==6 and broad==a['broad']==20
assert list(map(str,tot))==a['total'] and list(map(str,base))==n['newSix']
assert n['exactUsed']==n['exactEvaluated']==len(a['receipts'])
out=dict(scope=a['scope'],input_sha256=ih,receipt_sha256=sha('goldbach-r97-cubic-half-price.json'),native_sha256=sha(native),short=short,broad=broad,strict=strict,total=a['total'],baseline=list(map(str,base)),booked=False)
print(json.dumps(out,separators=(',',':')))
