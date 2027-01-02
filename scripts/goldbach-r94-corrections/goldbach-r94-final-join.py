import json,pathlib,hashlib
from functools import lru_cache
P=pathlib.Path('.')
@lru_cache(maxsize=32)
def read(p):return json.loads(P.joinpath(p).read_text())
@lru_cache(maxsize=256)
def sha(p):return hashlib.sha256(P.joinpath(p).read_bytes()).hexdigest()
def delta(x,k=('incrementalLowerIncrease','incrementalUpperDecrease')):return [int(x[y]) for y in k]
def sumd(xs):return [sum(x[i] for x in xs) for i in range(2)]
def verify(x):assert sha(x['path'])==x['sha256'] and read(x['path'])==x['receipt']
base=read('goldbach-r91-final-joined.json');assert base['selected']==['-53135631205523639527551','3295329747117354885399'] and sha('goldbach-r91-final-joined.json')=='42a8135ac0e1fda64e95e691a45282130d429b53dc6d2ab085b36b300da44416'
out={'scope':[1000,1112,16],'scale':str(10**24),'r91sha256':sha('goldbach-r91-final-joined.json'),'baseSelected':base['selected'],'new':{}}
prior_files=['goldbach-r64-joined.json']+[f'goldbach-r{n}-final-joined.json' for n in [67,70,73,76,79,82,85,91]]
prior_all=[read(f)['new'] for f in prior_files]
def get(k):return [r for a in prior_all for r in a.get(k,[])]
seen={}
for r in read('goldbach-r59-correction-joined.json')['rank6']+get('rank6_base')+get('rank6_chord'):
 seen.setdefault((r['receipt']['j'],r['predicate']),[]).append(r['sorted_row_interval'])
p=P/'goldbach-r94-chord-audit.json'
if p.exists():
 a=read(str(p))['new']
 for r in a:
  verify(r);c=r['receipt'];j=c['j'];l,h=r['sorted_row_interval'];assert r['predicate']=='chord-E<=6'
  for lo,hi in seen.setdefault((j,r['predicate']),[]):assert h<=lo or l>=hi
  seen[(j,r['predicate'])].append([l,h]);L,U=map(int,c['six']);nL,nU=map(int,c['newSix']);assert L<=nL<=nU<=U and [nL-L,U-nU]==delta(c,('lowerIncrease','upperDecrease'))
  r.update(incrementalLowerIncrease=str(nL-L),incrementalUpperDecrease=str(U-nU))
 out['new']['rank6_chord']=a
p=P/'goldbach-r94-mark-audit.json'
if p.exists():
 a=read(str(p))['marksplit']; oldkeys={(r['receipt']['j'],z['hex']) for r in get('rank6_marksplit') for z in r['receipt']['selected']}
 for r in a:
  verify(r);c=r['receipt'];j=c['j'];assert c['sortedRowInterval']==[2400,3200]
  for z in c['selected']:assert (j,z['hex']) not in oldkeys;oldkeys.add((j,z['hex']))
  assert delta(r)==sumd([delta(z) for z in c['selected']])==delta(c)
 out['new']['rank6_marksplit']=a
 a=read(str(p))['markthree'];oldmark={r['receipt']['j']:r for r in read('goldbach-r85-final-joined.json')['new']['rank6_marksplit']};oldkeys={(r['receipt']['j'],z['hex']) for r in get('rank6_markthree') for z in r['receipt']['selected']}
 for r in a:
  verify(r);c=r['receipt'];j=c['j'];old=oldmark[j];verify(old);b=old['receipt'];assert old['sha256']==r['old_sha256']
  eligible={z['hex']:z for z in b['selected'][:100]}
  for z in c['selected']:
   key=(j,z['hex']);assert key not in oldkeys and z['old']==eligible[z['hex']]['new'];oldkeys.add(key)
   L,U=map(int,z['old']);l,u=map(int,z['new']);assert L<=l<=u<=U and [l-L,U-u]==delta(z)
  assert delta(r)==sumd([delta(z) for z in c['selected']])
 out['new']['rank6_markthree']=a
p=P/'goldbach-r94-exact-cubic-join.json'
if p.exists():
 a=read(str(p));assert a['scope']==[1000,1112,16]
 seen=set((x['receipt']['j'],*x['sorted_row_interval']) for x in get('rank6_exact_cubic'))
 for r in a['new']:
  verify(r);c=r['receipt'];j=c['j'];lo,hi=r['sorted_row_interval'];assert all(j!=k or hi<=l or lo>=h for k,l,h in seen);seen.add((j,lo,hi))
  assert sha(r['baseline_path'])==r['baseline_sha256'] and read(r['baseline_path'])==r['baseline_receipt'];assert min(delta(r))>=0
 out['new']['rank6_exact_cubic']=a['new']
p=P/'goldbach-r94-rank5-split-audit.json'
if p.exists():
 a=read(str(p));assert a['scope']==[1000,1112,16]
 prior_by_path={q['path']:q['sha256'] for v in prior_all for k,rs in v.items() if ('rank5' in k or 'product' in k) for q in rs if isinstance(q,dict) and 'path' in q}
 seen={(r['receipt']['j'],z['hex']) for r in get('rank5_split') for z in r['receipt']['selected']}
 for r in a['new']['rank5_split']:
  verify(r);c=r['receipt'];j=c['j'];p0=r['prior_path'];assert sha(p0)==r['prior_sha256']==c['prior_sha256']==prior_by_path[p0]
  prev={z['hex']:z for z in read(p0)['selected']}
  for z in c['selected']:
   k=(j,z['hex']);assert k not in seen;seen.add(k)
   L,U=map(int,z['baseline']);l,u=map(int,z['replaced']);assert z['baseline']==prev[z['hex']]['replaced'] and L<=l<=u<=U and [l-L,U-u]==delta(z,('lowerIncrease','upperDecrease'))
  assert delta(r)==sumd([delta(z,('lowerIncrease','upperDecrease')) for z in c['selected']])
 out['new']['rank5_split']=a['new']['rank5_split']
tot={k:sumd([delta(r) for r in rs]) for k,rs in out['new'].items()}
L,U=map(int,base['selected']);L+=sum(x[0] for x in tot.values());U-=sum(x[1] for x in tot.values());assert L<=U
out['totalNew']={k:list(map(str,v)) for k,v in tot.items()};out['selected']=[str(L),str(U)]
P.joinpath('goldbach-r94-final-joined.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('deltas',tot);print('selected',out['selected'])
