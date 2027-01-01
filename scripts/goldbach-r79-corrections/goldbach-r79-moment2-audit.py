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
base=rj('goldbach-r73-final-joined.json')
assert sha('goldbach-r73-final-joined.json')=='8b8aba310b8fde7dac41c60def5729445a12937bfc10fd5a74cb3791484245fc'
prior={}
for path in ['goldbach-r64-joined.json','goldbach-r67-final-joined.json','goldbach-r70-final-joined.json']:
 for r in rj(path)['new']['linear_rank6']:
  c=r['receipt']; key=c['j'],c['offset'],c['offset']+c['rows']
  assert key not in prior; prior[key]=r
prior2={(r['receipt']['j'],r['receipt']['offset'],r['receipt']['offset']+r['receipt']['rows']) for r in base['new']['rank6_second_moment']}
base76=rj('goldbach-r76-final-joined.json')
assert sha('goldbach-r76-final-joined.json')=='fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b'
assert base76['r73sha256']==sha('goldbach-r73-final-joined.json')
for r in base76['new']['rank6_second_moment']:
 assert sha(r['path'])==r['sha256'] and rj(r['path'])==r['receipt']
 c=r['receipt']; k=(c['j'],c['offset'],c['offset']+c['rows']); assert k not in prior2; prior2.add(k)
oldvolume=[r for r in rj('goldbach-r59-correction-joined.json')['rank6'] if r['predicate']=='volume-E>6']
result=[];total=[0,0]
seen=set()
inputs={}
for p in sorted(D.glob('moment2-6-*-r79-s*.json')):
 if p.stem.endswith('-vol'):continue
 c=rj(p);j,a,n=c['j'],c['offset'],c['rows'];b=a+n;k=(j,a,b)
 assert c['cut']==6 and c['mode']=='rank6' and c['limit']==n
 assert k not in prior2
 assert not any(j==jj and a<h and l<b for jj,l,h in seen|prior2)
 q=D/f'merged-s{j}.json'
 if j not in inputs:inputs[j]=(sha(q),sorted(rj(q)['rows'],key=sortkey))
 input_hash,rr=inputs[j];sub=support(rr[a:b]);assert sub[:3]==(c['gaps'],c['counts'][0],c['maxE'])
 prior_j=[r for (jj,l,h),r in prior.items() if jj==j]
 assert all(r['input_sha256']==input_hash for r in prior_j)
 if k in prior:
  old=prior[k];bp=old['path'];assert sha(bp)==old['sha256'] and rj(bp)==old['receipt']
  prev=old['receipt'];assert c['six']==prev['six'] and c['volumeOnlySix']==prev['volumeOnlySix'] and c['counts']==prev['counts'] and sub[3]==old['support_hash']
  baseline=prev['newSix'];kind='prior-linear-upgrade'; original=old
 else:
  assert not any(j==jj and a<h and l<b for jj,l,h in prior)
  v=p.with_name(p.stem+'-vol.json')
  if not v.exists():continue
  prev=rj(v);assert c['six']==prev['six'] and c['volumeOnlySix']==prev['newSix'] and c['counts']==prev['counts']
  basevol=next(r for r in oldvolume if r['receipt']['j']==j and r['sorted_row_interval'][0]<=a and b<=r['sorted_row_interval'][1]);assert sha(basevol['path'])==basevol['sha256']
  bp=str(v);baseline=prev['newSix'];kind='new-volume-upgrade'; original=basevol
 L,U=map(int,baseline);l,u=map(int,c['newSix']);assert L<=l<=u<=U
 d=[l-L,U-u];total=[x+y for x,y in zip(total,d)];seen.add(k)
 result.append(dict(path=str(p),sha256=sha(p),receipt=c,sorted_row_interval=[a,b],predicate='rank6-E>6',kind=kind,baseline_path=bp,baseline_sha256=sha(bp),baseline_receipt=prev,original_path=original['path'],original_sha256=original['sha256'],input_sha256=input_hash,support_hash=sub[3],incrementalLowerIncrease=str(d[0]),incrementalUpperDecrease=str(d[1])))
print(json.dumps(dict(scope=[1000,1112,16],scale=str(10**24),r76sha256=sha('goldbach-r76-final-joined.json'),new=result,total=list(map(str,total))),separators=(',',':')))
