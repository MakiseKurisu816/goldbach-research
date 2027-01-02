import json, hashlib, pathlib, re
D=pathlib.Path('shards1000')
def rj(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def sortkey(r):return (-abs(int(r[2])-int(r[3])),r[0])
def support(rr):
 hash=hashlib.sha256(); gaps=used=mx=0
 for row in rr:
  bits=bin(int(row[0],16))[2:]; E=[]
  for r in re.finditer('1+|0+',bits):
   v=1000+len(bits)-r.start(); g=1000+len(bits)-r.end()
   if r[0][0]=='1': E.extend(((g,-1),(v,1)));continue
   v=min(v,1112)
   if g>=v or not E: continue
   gaps+=1
   if len(E)<=6:continue
   mx=max(mx,len(E))
   # same feasible cap as rank6, cap=S−5g and positive null domains may skip
   E0=[]
   for i in range(0,len(E),2):
    l=E[i][0]; u=min(E[i+1][0],10000-5*g)
    if l<u:E0.extend(((l,-1),(u,1)))
   if not E0: continue
   # mark volume's one occurrence integral positive criterion
   M1=-sum(c*(max(10000-5*g-x,0)**5-max(10000-5*v-x,0)**5) for x,c in E0)
   if M1<=0:continue
   used+=1
   hash.update(json.dumps([row[0],g,v,E0],separators=(',',':')).encode()+b'\n')
 return (gaps,used,mx,hash.hexdigest())


# Verified receipt chain. Upgrade only the latest booked interval on the exact same support.
chains=[('goldbach-r73-final-joined.json','8b8aba310b8fde7dac41c60def5729445a12937bfc10fd5a74cb3791484245fc'),
 ('goldbach-r76-final-joined.json','fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b'),
 ('goldbach-r79-final-joined.json','35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac'),
 ('goldbach-r82-final-joined.json','6396733bacc7656a34f4483c8b66c34ff4030a9bc03da631a5c0e8cb87471965'),('goldbach-r85-final-joined.json','46f4f634c795696dddad69aeb08ef60258434d4d27069aa52a04d2f937630a4f'),('goldbach-r91-final-joined.json','42a8135ac0e1fda64e95e691a45282130d429b53dc6d2ab085b36b300da44416'),('goldbach-r94-final-joined.json','1c3a7c6c08731137e45442e8fefaca2eba60dd31699f5607a58450aa24b96267')]
prior_linear={};prior_second={};prior_exact={}
def key(r):
 c=r['receipt'];return c['j'],c['offset'],c['offset']+c['rows']
def add(d,r):
 k=key(r);assert k not in d;d[k]=r
linear_chain=[('goldbach-r59-correction-joined.json','09c7ab1b79491d11a1b219a346192c7844afe4be808f2f3265ba03aa33777f90'),('goldbach-r64-joined.json','2d82c2cbba76ac22889fb17ce4cc86385e37000793ebc3ac12d4c97f3fa0a79e'),('goldbach-r67-final-joined.json','2d050f427cb75a8a475031abd9d704ef9959dc8d3386268dbedeb081270fa955'),('goldbach-r70-final-joined.json','5724904db849fde850daad727ecb5d34a9c4af931395e8c87be4e90515366f35')]
for i,(p,h) in enumerate(linear_chain):
 assert sha(p)==h
 if i:
  doc=rj(p);assert doc['r'+linear_chain[i-1][0].split('-r')[1].split('-')[0]+'sha256']==linear_chain[i-1][1]
  for r in doc['new']['linear_rank6']:add(prior_linear,r)
assert rj(chains[0][0])['r70sha256']==linear_chain[-1][1]
prevhash={}
for p,h in chains:
 assert sha(p)==h;d=rj(p)
 if prevhash: assert d['r'+prevround+'sha256']==prevhash
 prevround=p.split('-r')[1].split('-')[0]
 prevhash=h
 for r in d['new'].get('rank6_second_moment',[]):add(prior_second,r)
 for r in d['new'].get('rank6_exact_cubic',[]):add(prior_exact,r)
# Verify exact booked R85 from SHA-pinned final join, no dependence on intermediate.
book=rj(chains[-1][0])['new']['rank6_exact_cubic']
assert [x['path'] for x in book]==rj('goldbach-r94-exact-cubic-frozen-paths.json')
assert all(sha(r['path'])==r['sha256'] and rj(r['path'])==r['receipt'] for r in book)
r97='goldbach-r97-final-joined.json';assert sha(r97)=='346d9597bf7225ddd5e5f1b3f119b889230f24786049db41d06bd373a2125182'
for r in rj(r97)['new']['rank6_exact_cubic']:add(prior_exact,r)
r100='r100-numeric/goldbach-r100-final-joined.json';assert sha(r100)=='244146fefb6f953ac63817a1bbaf0e8c9daddceb40a17bf4c9b697d3b9268f11';assert not rj(r100)['new'].get('rank6_exact_cubic')
oldvolume=[r for r in rj('goldbach-r59-correction-joined.json')['rank6'] if r['predicate']=='volume-E>6']
result=[];total=[0,0];seen=set();inputs={}
def overlap(k,keys):
 j,a,b=k;return any(j==jj and a<h and l<b for jj,l,h in keys)
frozen=pathlib.Path('r103-numeric/exactcubic-frozen-paths.json')
paths=[pathlib.Path(p) for p in rj(frozen)] if frozen.exists() else sorted(pathlib.Path('r103-numeric').glob('exactcubic-6-*-r103-s*.json'))
for p in paths:
 if p.stem.endswith('-vol'):continue
 if not frozen.exists() and '-direct' in p.stem and p.with_name(p.stem.replace('-direct','')+'.json').exists():continue
 c=rj(p);j,a,n=c['j'],c['offset'],c['rows'];b=a+n;k=(j,a,b)
 assert c['cut']==6 and c['mode']=='rank6' and c['limit']==n
 assert not overlap(k,prior_exact.keys())
 if overlap(k,seen):continue
 q=D/f'merged-s{j}.json'
 if j not in inputs: inputs[j]=(sha(q),sorted(rj(q)['rows'],key=sortkey))
 ih,rr=inputs[j];sub=support(rr[a:b]);assert sub[:3]==(c['gaps'],c['counts'][0],c['maxE'])
 assert c['exactUsed']==c['exactEvaluated']==sub[1]
 prior_j=[r for (jj,l,h),r in prior_linear.items() if jj==j]
 assert prior_j and all(r['input_sha256']==ih for r in prior_j)
 if k in prior_second:
  r=prior_second[k];bp=r['path'];kind='second-to-exact-cubic'
  prev=rj(bp);assert sha(bp)==r['sha256'] and prev==r['receipt']
  if 'support_hash' not in r:
   # R73's single second-moment [400,600), s0 used exactly R64 linear receipt support.
   old=prior_linear[k]
   assert sha(r['old_path'])==r['old_sha256']==old['sha256'] and r['old_path']==old['path'] and rj(old['path'])==old['receipt']
   assert sub[3]==old['support_hash'] and ih==old['input_sha256']
  else: assert sub[3]==r['support_hash'] and ih==r['input_sha256']
 elif k in prior_linear:
  assert not overlap(k,prior_second.keys())
  r=prior_linear[k];bp=r['path'];kind='linear-to-exact-cubic'
  prev=rj(bp);assert sha(bp)==r['sha256'] and prev==r['receipt']
  assert sub[3]==r['support_hash'] and ih==r['input_sha256']
 else:
  assert not overlap(k,prior_second.keys()) and not overlap(k,prior_linear.keys())
  v=p.with_name(p.stem+'-vol.json');assert v.exists();prev=rj(v)
  assert c['volumeOnlySix']==prev['newSix'] and c['six']==prev['six'] and c['counts']==prev['counts']
  r=next(r for r in oldvolume if r['receipt']['j']==j and r['sorted_row_interval'][0]<=a and b<=r['sorted_row_interval'][1]);assert sha(r['path'])==r['sha256']
  bp=str(v);kind='volume-to-second-moment' if p.stem.startswith('moment2') else 'volume-to-exact-cubic'
 for f in ('six','counts','gaps','maxE'):assert c[f]==prev[f]
 if not kind.startswith('volume-to-'):
  for f in ('volumeOnlySix','exactEvaluated','exactUsed'):assert c[f]==prev[f]
 L,U=map(int,prev['newSix']);l,u=map(int,c['newSix']);assert L<=l<=u<=U
 d=[l-L,U-u];total=[x+y for x,y in zip(total,d)];seen.add(k)
 result.append(dict(path=str(p),sha256=sha(p),receipt=c,verification=('R73 exact first/second moments' if p.stem.startswith('moment2') else 'direct native R59 exact score (same formula as audited worker)' if '-direct' in p.stem or kind=='volume-to-exact-cubic' else 'paired pointwise R59 exact and R73 score bracket'),sorted_row_interval=[a,b],predicate='rank6-E>6',kind=kind,baseline_path=bp,baseline_sha256=sha(bp),baseline_receipt=prev,original_path=r['path'],original_sha256=r['sha256'],input_sha256=ih,support_hash=sub[3],incrementalLowerIncrease=str(d[0]),incrementalUpperDecrease=str(d[1])))
print(json.dumps(dict(scope=[1000,1112,16],scale=str(10**24),r100sha256=sha(r100),new=result,total=list(map(str,total))),separators=(',',':')))
