import pathlib,json,hashlib,re
P=pathlib.Path('.');D=P/'shards1000';Q=10**24
def read(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def pack(p):return dict(path=str(p),sha256=sha(p),receipt=read(p))
def pair(x,keys=('lowerIncrease','upperDecrease')):return [int(x[k]) for k in keys]
A=read('goldbach-r56-independent-audit.json');R59=read('goldbach-r59-correction-joined.json');R64=read('goldbach-r64-joined.json')
assert R64['selected']==['-57698832793269357828016','8525866971454441286238']
assert R64['r59sha256']==sha('goldbach-r59-correction-joined.json')
for group in R64['new'].values():
 for r in group:
  assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt'],r['path']
  if 'volume_path'in r:assert sha(r['volume_path'])==r['volume_sha256'] and read(r['volume_path'])==r['volume_receipt']
out={'scope':[1000,1112,16],'scale':str(Q),'r64sha256':sha('goldbach-r64-joined.json'),'baseSelected':R64['selected'],'new':{}}
scope={}
for r in R59['rank6']+R64['new']['rank6_base']:
 scope.setdefault((r['receipt']['j'],r['predicate']),[]).append(tuple(r['sorted_row_interval']))
for z in scope.values():
 for i,(a,b) in enumerate(z):
  assert all(b<=c or a>=d for c,d in z[:i])
def rowgaps(hex):
 E=[];out=[];bits=bin(int(hex,16))[2:];top=1000+len(bits)
 for m in re.finditer('1+|0+',bits):
  v=top-m.start();g=v-len(m[0])
  if m[0][0]=='1':E.extend([[g,-1],[v,1]]);continue
  v=min(v,1112)
  if v>g and E:out.append((g,v,E[:]))
 return out
def shard(j):
 a=read(D/f'merged-s{j}.json')
 assert a['hist']==A['shards'][j]['hist'] and a['hist']['rows']==len(a['rows'])
 return a['rows']
def sorted_rank6(rows):return sorted(rows,key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
def support6(rows,predicate):
 gaps=eligible=mx=0
 for row in rows:
  for g,v,E in rowgaps(row[0]):
   gaps+=1
   if not predicate(len(E)):continue
   mx=max(mx,len(E));E0=[]
   for i in range(0,len(E),2):
    l=E[i][0];u=min(E[i+1][0],10000-5*g)
    if l<u:E0.extend(((l,-1),(u,1)))
   if E0:
    M1=-sum(c*(max(10000-5*g-x,0)**5-max(10000-5*v-x,0)**5) for x,c in E0)
    eligible+=M1>0
 return gaps,eligible,mx
chord=[];new_chord_paths=sorted(list(D.glob('chord6-next5000-r67-s*.json'))+list(D.glob('chord6-tail5000-o5800-r67-s*.json')))
for p in new_chord_paths:
 c=read(p);j=c['j'];a=c['offset'];b=a+c['rows'];rows=sorted_rank6(shard(j))
 assert c['cut']==6 and c['offset'] in [800,5800] and c['limit']==5000 and c['rows']==min(5000,len(rows)-a)
 for l,h in scope.setdefault((j,'chord-E<=6'),[]):assert b<=l or a>=h,(j,a,b,l,h)
 scope[(j,'chord-E<=6')].append((a,b));counts=support6(rows[a:b],lambda n:n<=6)
 assert counts==(c['gaps'],c['exactUsed'],c['maxE']),(p,counts,c['gaps'],c['exactUsed'],c['maxE'])
 L,U=map(int,c['six']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==pair(c)
 chord.append({**pack(p),'predicate':'chord-E<=6','sorted_row_interval':[a,b],'verified_scope':list(counts)})
out['new']['rank6_chord']=chord
linear=[];linscope={}
for r in R64['new']['linear_rank6']:
 c=r['receipt'];linscope.setdefault(c['j'],[]).append((c['offset'],c['offset']+c['rows']))
lp=P/'goldbach-r67-linear6-final.json'
if lp.exists():
 x=read(lp)
 for r in x['receipts']:
  p=r['path'];c=read(p);j=c['j'];a=c['offset'];b=a+c['rows'];assert c==r['receipt'] and sha(p)==r['sha256']
  assert sha(r['volume_path'])==r['volume_sha256'];v=read(r['volume_path']);assert c['six']==v['six'] and c['volumeOnlySix']==v['newSix']
  for l,h in linscope.setdefault(j,[]):assert b<=l or a>=h
  assert any(l<=a and b<=h for l,h in scope[(j,'volume-E>6')]),(j,a,b)
  linscope[j].append((a,b));L,U=map(int,c['volumeOnlySix']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==pair(c,('incrementalLowerIncrease','incrementalUpperDecrease'))
  linear.append(r)
out['new']['linear_rank6']=linear
oldprod={r['receipt']['j']:r for r in R64['new']['product_rank5']}
oldcaps={r['receipt']['j']:r for r in R59['rank5']+R64['new']['cap5']}
neg={r['receipt']['j']:r for r in R64['new']['negative_excess']}
prod=[];newprod=[];multiprod=[];seen=set()
def eligible_rank5(rows,pred,multi=False):
 e=[]
 for row in rows:
  hex,el,eu,ol,ou=row;hl=int(el)-int(ou);hu=int(eu)-int(ol)
  if not(hl>0 or hu<0):continue
  z=rowgaps(hex)
  if multi:
   if len(z)<2:continue
   options=[(-max(abs(hl),abs(hu))*(v-g)*sum(x*k for x,k in E),hex,g,v,E) for g,v,E in z if pred(len(E))]
   if options:e.append(min(options,key=lambda x:(x[0],x[2])))
  else:
   if len(z)!=1 or not pred(len(z[0][2])):continue
   g,v,E=z[0];rank=max(abs(hl),abs(hu))*(v-g)*sum(x*k for x,k in E)
   e.append((-rank,hex,g,v,E))
 return sorted(e,key=lambda x:(x[0],x[1]))
def verify_product(p,j,rows,pred,multi=False):
 c=read(p);assert c['j']==j and c['scope']==[1000,1112,16] and c['rows']==len(c['selected']) and c['rows']==min(c['limit'],c['candidates']) and c['caps']==oldcaps[j]['receipt']['caps']
 assert j in neg
 e=eligible_rank5(rows,pred,multi)
 assert len(e)==c['candidates']
 bl=bu=nl=nu=0
 for z,r in zip(e[:c['limit']],c['selected']):
  _,hex,g,v,E=z;assert (hex,g,v,E)==(r['hex'],r['g'],r['v'],r['E'])
  L,U=map(int,r['baseline']);mL,mU=map(int,r['moment']);l,u=map(int,r['replaced'])
  assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U and [l-L,U-u]==pair(r)
  bl+=L;bu+=U;nl+=l;nu+=u
 assert [bl,bu]==list(map(int,c['baseline'])) and [nl,nu]==list(map(int,c['new'])) and [nl-bl,bu-nu]==pair(c)
 return c
for j in range(16):
 p100=D/f'product5-top100-r67-s{j}.json';p200=D/f'product5-top200-r67-s{j}.json';p=p200 if p200.exists() else p100;q=D/f'product5-E6-top20-r67-s{j}.json';m=D/f'product5-multi-top30-r67-s{j}.json'
 if not(p.exists() or q.exists() or m.exists()):continue
 rows=shard(j)
 if p.exists():
  c=verify_product(p,j,rows,lambda n:n<=4);b=oldprod[j]['receipt']
  assert c['selected'][:len(b['selected'])]==b['selected'],j
  if p==p200:
   z=read(p100);assert c['selected'][:len(z['selected'])]==z['selected'],j
  for z in c['selected'][len(b['selected']):]:
   key=(j,z['hex']);assert key not in seen;seen.add(key)
  delta=[x-y for x,y in zip(pair(c),pair(b))];assert min(delta)>=0
  assert delta==[sum(int(z[k]) for z in c['selected'][len(b['selected']):]) for k in ['lowerIncrease','upperDecrease']]
  prod.append({**pack(p),'replaces_path':oldprod[j]['path'],'replaces_sha256':oldprod[j]['sha256'],'incrementalLowerIncrease':str(delta[0]),'incrementalUpperDecrease':str(delta[1])})
 if q.exists():
  c=verify_product(q,j,rows,lambda n:n==6)
  for z in c['selected']:
   key=(j,z['hex']);assert key not in seen;seen.add(key)
  newprod.append(pack(q))
 if m.exists():
  c=verify_product(m,j,rows,lambda n:n<=4,True)
  for z in c['selected']:
   key=(j,z['hex']);assert key not in seen;seen.add(key)
  multiprod.append(pack(m))
out['new']['product_rank5_extension']=prod;out['new']['product_rank5_E6']=newprod;out['new']['product_rank5_multigap']=multiprod
sums={}
for k,rs in out['new'].items():
 keys=('incrementalLowerIncrease','incrementalUpperDecrease') if k in ('linear_rank6','product_rank5_extension') else ('lowerIncrease','upperDecrease')
 vals=[r if k=='product_rank5_extension' else r['receipt'] for r in rs]
 sums[k]=[sum(int(r[key]) for r in vals) for key in keys]
lo,up=map(int,R64['selected']);lo+=sum(x[0] for x in sums.values());up-=sum(x[1] for x in sums.values());assert lo<=up
out['totalNew']={k:list(map(str,v)) for k,v in sums.items()};out['selected']=[str(lo),str(up)]
pathlib.Path('goldbach-r67-joined.json.tmp').write_text(json.dumps(out,separators=(',',':'))+'\n');pathlib.Path('goldbach-r67-joined.json.tmp').replace('goldbach-r67-joined.json')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('sums',sums);print('selected',out['selected'])
