import json, hashlib, pathlib, re, sys
D=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'shards1000')
def rj(p): return json.loads(p.read_text())
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def sortkey(r): return (-abs(int(r[2])-int(r[3])),r[0])
aud=rj(D.parent/'goldbach-r56-independent-audit.json')
base_receipts={r['path']:r['sha256'] for r in rj(D.parent/'goldbach-r59-correction-joined.json')['rank6']}
prior=rj(D.parent/'goldbach-r64-linear6-final-all.json')
assert prior['receipts']==rj(D.parent/'goldbach-r64-joined.json')['new']['linear_rank6']
prior_ranges={}; prior_input_hash={}
for r in prior['receipts']:
 c=r['receipt']; a,b=c['offset'],c['offset']+c['rows']; prior_ranges.setdefault(c['j'],[]).append((a,b))
 if c['j'] in prior_input_hash: assert prior_input_hash[c['j']]==r['input_sha256']
 prior_input_hash[c['j']]=r['input_sha256']
 assert sha(pathlib.Path(r['path']))==r['sha256'] and sha(pathlib.Path(r['volume_path']))==r['volume_sha256']
assert set(prior_ranges)==set(range(16)) and all(sorted(z)==[(0,200),(200,400),(400,600),(600,800)] for z in prior_ranges.values())
r67=rj(D.parent/'goldbach-r67-linear6-final.json')
assert r67['receipts']==rj(D.parent/'goldbach-r67-final-joined.json')['new']['linear_rank6']
for r in r67['receipts']:
 c=r['receipt']; a,b=c['offset'],c['offset']+c['rows']; ranges=prior_ranges[c['j']]
 assert not any(max(a,l)<min(b,h) for l,h in ranges); ranges.append((a,b))
 assert prior_input_hash[c['j']]==r['input_sha256']
 assert sha(pathlib.Path(r['path']))==r['sha256'] and sha(pathlib.Path(r['volume_path']))==r['volume_sha256']
for j,rr in prior_ranges.items():
 assert sorted(rr)==[(0,200),(200,400),(400,600),(600,800),(800,1800)]+([(1800,2800)] if j<6 else [])
total=[0,0]; receipts=[]
for j in range(16):
 if not any(x for x in D.glob(f"linear6-1000-o*-r70-s{j}.json") if not x.name.endswith("-vol.json")): continue
 p=D/f'merged-s{j}.json'; z=rj(p)
 assert z['hist']==aud['shards'][j]['hist'] and len(z['rows'])==z['hist']['rows']
 rows=sorted(z['rows'],key=sortkey)
 bp=(D.parent/'chord-r59-merged'/f'vol6-top5800-s{j}.json') if j<4 else (D/f'vol6-top5800-r59-s{j}.json'); b=rj(bp)
 assert (b['j'],b['limit'],b['offset'],b['rows'],b['cut'])==(j,5800,0,5800,6)
 assert sha(bp)==base_receipts[str(bp)],(bp,sha(bp))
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
 base_hash=hashlib.sha256((''.join(r[0]+'\n' for r in rows[:5800])).encode()).hexdigest()
 input_hash=sha(D/f'merged-s{j}.json'); assert input_hash==prior_input_hash[j]
 # Exact prior worker scope is confirmed by published baseline SHA, deterministic sort, cutoff and all subwindow counters.
 ranges=prior_ranges[j].copy()
 for p1 in sorted(D.glob(f'linear6-1000-o*-r70-s{j}.json')):
  if p1.name.endswith('-vol.json'):continue
  r=rj(p1); bv=p1.with_name(p1.stem+'-vol.json'); old=rj(bv)
  off,limit=r['offset'],r['limit']; assert 1800<=off<off+limit<=5800 and limit==1000
  assert not any(max(off,l)<min(off+limit,h) for l,h in ranges); ranges.append((off,off+limit))
  assert (r['j'],r['cut'],r['rows'])==(j,6,limit)
  sub=support(rows[off:off+limit]); assert sub[:3]==(r['gaps'],r['counts'][0],r['maxE']),(j,sub,r)
  assert r['six']==old['six'] and r['volumeOnlySix']==old['newSix']
  assert [r[k] for k in ('j','cut','rows','offset','limit','gaps','maxE','counts')]==[old[k] for k in ('j','cut','rows','offset','limit','gaps','maxE','counts')]
  dx=int(r['incrementalLowerIncrease']);dy=int(r['incrementalUpperDecrease'])
  assert dx==int(r['newSix'][0])-int(old['newSix'][0])>=0
  assert dy==int(old['newSix'][1])-int(r['newSix'][1])>=0
  total[0]+=dx;total[1]+=dy
  receipts.append(dict(path=str(p1),sha256=sha(p1),volume_path=str(bv),volume_sha256=sha(bv),baseline_path=str(bp),baseline_sha256=sha(bp),support_hash=sub[3],baseline_row_support_hash=base_hash,input_sha256=input_hash,receipt=r,volume_receipt=old))
print(json.dumps(dict(scale=str(10**24),scope=[1000,1112,16],kind='R70 E>6 linear first moment incremental only, offset>=1800; already-applied R59 exact volume support, disjoint R64/R67',receipts=receipts,total=list(map(str,total))),separators=(',',':')))
