import pathlib,json,hashlib,re
P=pathlib.Path('.');D=P/'shards1000'
def read(p):return json.loads(pathlib.Path(p).read_text())
def pack(p):return dict(path=str(p),sha256=hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest(),receipt=read(p))
A=read('goldbach-r56-independent-audit.json'); B=read('goldbach-r56-complete.json')
old=read('goldbach-r59-correction-joined.json')
for group in ['rank5','rank6']:
 for r in old[group]:
  p=pathlib.Path(r['path']);assert hashlib.sha256(p.read_bytes()).hexdigest()==r['sha256'] and read(p)==r['receipt']
def adds(rec,keys=('lowerIncrease','upperDecrease')):
 return [int(rec[k]) for k in keys]
def tot(rs,keys=('lowerIncrease','upperDecrease')):
 return [sum(int(r['receipt'][k]) for r in rs) for k in keys]
out=dict(scope=[1000,1112,16],scale=str(10**24),r59Selected=old['replacedSelected'],baseSelected=B['selected'],r59sha256=hashlib.sha256(pathlib.Path('goldbach-r59-correction-joined.json').read_bytes()).hexdigest(),new={})
caps=[];capseen={r['receipt']['j']:r for r in old['rank5']}
for p in sorted(D.glob('cap5-s*.json')):
 c=read(p);j=c['j']
 if j in capseen:
  assert str(p)==capseen[j]['path'];continue
 assert j in (9,10,11,15) and c['rows']==A['shards'][j]['hist']['rows'] and c['gaps']==c['priced']==A['shards'][j]['gaps'] and c['limit']==c['offset']==0
 assert min(adds(c))>=0;cap=pack(p);caps.append(cap);capseen[j]=cap
out['new']['cap5']=caps
scope={}
for r in old['rank6']:scope.setdefault((r['receipt']['j'],r['predicate']),[]).append(tuple(r['sorted_row_interval']))
r6=[]
for p in sorted(list(D.glob('chord6-next5000-r60-s*.json'))+list(D.glob('vol6-tail-r64-s*.json'))):
 c=read(p);j=c['j'];typ='volume-E>6' if p.name.startswith('vol6') else 'chord-E<=6'
 st=c['offset'];stop=st+c['rows'];n=A['shards'][j]['hist']['rows']
 assert c['cut']==6 and 0<=st<stop<=n
 if c['limit']:assert c['rows']==min(c['limit'],n-st)
 else:assert stop==n
 for a,z in scope.setdefault((j,typ),[]):assert stop<=a or st>=z,(p,a,z)
 scope[(j,typ)].append((st,stop))
 L,U=map(int,c['six']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==adds(c)
 r6.append({**pack(p),'predicate':typ,'sorted_row_interval':[st,stop]})
out['new']['rank6_base']=r6
neg=[];negseen={}
for p in sorted(D.glob('negexcess-r64-s*.json')):
 c=read(p);j=c['j'];assert j not in negseen;negseen[j]=c
 b=A['shards'][j];assert [c['BASE'],c['END'],c['B']]==[1000,1112,16] and c['hist']==b['hist'] and c['rows']==b['hist']['rows'] and c['gaps']==b['gaps'] and c['priced']+c['uncertain']<=c['gaps']
 assert min(adds(c))>=0
 neg.append(pack(p))
out['new']['negative_excess']=neg
linear=[];linscope={}
lp=P/'goldbach-r64-linear6-audit.json'
if lp.exists():
 q=read(lp)
 for r in q['receipts']:
  p=pathlib.Path(r['path']);c=read(p);j=c['j'];a=c['offset'];b=a+c['rows'];assert r['receipt']==c
  assert hashlib.sha256(p.read_bytes()).hexdigest()==r['sha256'] and hashlib.sha256(pathlib.Path(r['volume_path']).read_bytes()).hexdigest()==r['volume_sha256']
  assert any(l<=a and b<=h for l,h in scope[(j,'volume-E>6')]),(j,a,b)
  for l,h in linscope.setdefault(j,[]):assert b<=l or a>=h
  linscope[j].append((a,b));v=read(r['volume_path']);assert c['six']==v['six'] and c['volumeOnlySix']==v['newSix']
  L,U=map(int,c['volumeOnlySix']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==adds(c,('incrementalLowerIncrease','incrementalUpperDecrease'))
  linear.append(r)
out['new']['linear_rank6']=linear
product=[];productseen=set()
for p in sorted(D.glob('product5-top25-r64-s*.json')):
 c=read(p);j=c['j'];assert j in capseen and j in negseen and c['caps']==capseen[j]['receipt']['caps']
 assert c['scope']==[1000,1112,16] and c['rows']==len(c['selected']) and c['rows']==min(c['limit'],c['candidates'])
 a=read(D/f'merged-s{j}.json');assert a['hist']==A['shards'][j]['hist']
 eligible=[]
 def gaps(hex):
  E=[];out=[];bits=bin(int(hex,16))[2:];top=1000+len(bits)
  for m in re.finditer('1+|0+',bits):
   v=top-m.start();g=v-len(m[0])
   if m[0][0]=='1':E.extend([[g,-1],[v,1]]);continue
   v=min(v,1112)
   if v>g and E:out.append((g,v,E[:]))
  return out
 for row in a['rows']:
  hex,el,eu,ol,ou=row;hl=int(el)-int(ou);hu=int(eu)-int(ol)
  if not(hl>0 or hu<0):continue
  z=gaps(hex)
  if len(z)!=1 or len(z[0][2])>4:continue
  g,v,E=z[0];rank=max(abs(hl),abs(hu))*(v-g)*sum(x*k for x,k in E)
  eligible.append((-rank,hex,g,v,E))
 eligible.sort(key=lambda x:(x[0],x[1]));assert len(eligible)==c['candidates']
 bl=bu=nl=nu=0
 for z,r in zip(eligible[:c['limit']],c['selected']):
  _,hex,g,v,E=z;assert (hex,g,v,E)==(r['hex'],r['g'],r['v'],r['E']);assert (j,hex) not in productseen;productseen.add((j,hex))
  L,U=map(int,r['baseline']);mL,mU=map(int,r['moment']);l,u=map(int,r['replaced']);assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U and [l-L,U-u]==adds(r)
  bl+=L;bu+=U;nl+=l;nu+=u
 assert [bl,bu]==list(map(int,c['baseline'])) and [nl,nu]==list(map(int,c['new'])) and [nl-bl,bu-nu]==adds(c)
 product.append(pack(p))
out['new']['product_rank5']=product
sums={k:tot(v,('incrementalLowerIncrease','incrementalUpperDecrease') if k=='linear_rank6' else ('lowerIncrease','upperDecrease')) for k,v in out['new'].items()}
lo,up=map(int,old['replacedSelected']);lo+=sum(x[0] for x in sums.values());up-=sum(x[1] for x in sums.values());assert lo<=up
out['totalNew']={k:list(map(str,v)) for k,v in sums.items()};out['selected']=[str(lo),str(up)]
pathlib.Path('goldbach-r64-joined.json.tmp').write_text(json.dumps(out,separators=(',',':'))+'\n');pathlib.Path('goldbach-r64-joined.json.tmp').replace('goldbach-r64-joined.json')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('sums',sums);print('selected',out['selected'])
