import json, pathlib, re, hashlib,sys
P=pathlib.Path('.'); D=P/'shards1000'
def read(p): return json.loads(pathlib.Path(p).read_text())
def sha(p): return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
A=read(P/'goldbach-r56-independent-audit.json')
R=read(P/'goldbach-r64-joined.json')
old={r['receipt']['j']:r for r in R['new']['product_rank5']}
assert set(old)==set(range(16))
def gaps(hex):
 E=[];out=[];bits=bin(int(hex,16))[2:];top=1000+len(bits)
 for m in re.finditer('1+|0+',bits):
  v=top-m.start();g=v-len(m[0])
  if m[0][0]=='1': E.extend([[g,-1],[v,1]]);continue
  v=min(v,1112)
  if v>g and E: out.append((g,v,E[:]))
 return out
def sums(c):
 bl=bu=nl=nu=0
 for r in c['selected']:
  L,U=map(int,r['baseline']);mL,mU=map(int,r['moment']);l,u=map(int,r['replaced'])
  assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U
  assert [l-L,U-u]==[int(r['lowerIncrease']),int(r['upperDecrease'])]
  bl+=L;bu+=U;nl+=l;nu+=u
 assert [bl,bu]==list(map(int,c['baseline'])) and [nl,nu]==list(map(int,c['new']))
 assert [nl-bl,bu-nu]==[int(c['lowerIncrease']),int(c['upperDecrease'])]
 return [nl-bl,bu-nu]
total=[0,0]; receipts=[]
for p in sorted(D.glob('product5-top100-r67-s*.json')):
 q=read(p);j=q['j'];c=old[j];b=c['receipt'];p0=P/c['path']
 assert p.name==f'product5-top100-r67-s{j}.json'
 assert sha(p0)==c['sha256'] and read(p0)==b
 assert q['scope']==b['scope']==[1000,1112,16]
 assert q['limit']==100 and q['rows']==100 and b['limit']==25 and b['rows']==25
 assert q['caps']==b['caps'] and q['candidates']==b['candidates']
 assert q['selected'][:25]==b['selected'],(j,'shared top25 replay mismatch')
 p1=D/f'merged-s{j}.json';a=read(p1)
 assert a['j']==j and a['BASE']==1000 and a['END']==1112 and a['B']==16
 assert a['hist']==A['shards'][j]['hist'] and len(a['rows'])==a['hist']['rows']
 eligible=[]
 for row in a['rows']:
  hex,el,eu,ol,ou=row;hl=int(el)-int(ou);hu=int(eu)-int(ol)
  if not(hl>0 or hu<0):continue
  z=gaps(hex)
  if len(z)!=1 or len(z[0][2])>4:continue
  g,v,E=z[0];rank=max(abs(hl),abs(hu))*(v-g)*sum(x*k for x,k in E)
  eligible.append((-rank,hex,g,v,E))
 eligible.sort(key=lambda x:(x[0],x[1]))
 assert len(eligible)==q['candidates']
 assert len({x['hex'] for x in q['selected']})==100
 for z,r in zip(eligible[:100],q['selected']):
  _,hex,g,v,E=z;assert (hex,g,v,E)==(r['hex'],r['g'],r['v'],r['E'])
 prev=sums(b);now=sums(q);dl=now[0]-prev[0];du=now[1]-prev[1]
 extr=[sum(int(r[k]) for r in q['selected'][25:]) for k in ('lowerIncrease','upperDecrease')]
 assert [dl,du]==extr and min(extr)>=0
 total[0]+=dl;total[1]+=du
 receipts.append({'j':j,'scope':'same ranked single-gap E<=4 rows [25,100), top100 replacement of old top25','old_path':str(p0),'old_sha256':sha(p0),'new_path':str(p),'new_sha256':sha(p),'input_sha256':sha(p1),'old_rows':25,'new_rows':100,'newly_priced':75,'newly_tightened':sum(any(int(r[k])>0 for k in ('lowerIncrease','upperDecrease')) for r in q['selected'][25:]),'lowerIncrease':str(dl),'upperDecrease':str(du),'oldTotal':list(map(str,prev)),'newTotal':list(map(str,now))})
 print('verified',j,dl,du,flush=True,file=sys.stderr)
out={'scope':[1000,1112,16],'scale':str(10**24),'kind':'rank5 product exact first moment top100 replacement of R64 top25; only incremental difference','receipts':receipts,'total':list(map(str,total))}
print(json.dumps(out,separators=(',',':')))
