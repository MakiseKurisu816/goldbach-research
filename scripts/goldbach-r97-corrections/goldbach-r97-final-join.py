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
base=read('goldbach-r94-final-joined.json');assert base['selected']==['-52975196498217078002769','3113055514803405637003'] and sha('goldbach-r94-final-joined.json')=='1c3a7c6c08731137e45442e8fefaca2eba60dd31699f5607a58450aa24b96267'
out={'scope':[1000,1112,16],'scale':str(10**24),'r94sha256':sha('goldbach-r94-final-joined.json'),'baseSelected':base['selected'],'new':{}}
prior_files=['goldbach-r64-joined.json']+[f'goldbach-r{n}-final-joined.json' for n in [67,70,73,76,79,82,85,91,94]]
prior_all=[read(f)['new'] for f in prior_files]
def get(k):return [r for a in prior_all for r in a.get(k,[])]
seen={}
for r in read('goldbach-r59-correction-joined.json')['rank6']+get('rank6_base')+get('rank6_chord'):
 seen.setdefault((r['receipt']['j'],r['predicate']),[]).append(r['sorted_row_interval'])
p=P/'goldbach-r97-mark-audit.json'
if p.exists():
 a=read(str(p))['marksplit']; oldkeys={(r['receipt']['j'],z['hex']) for r in get('rank6_marksplit') for z in r['receipt']['selected']}
 for r in a:
  verify(r);c=r['receipt'];j=c['j'];assert c['sortedRowInterval']==[3200,4000]
  for z in c['selected']:assert (j,z['hex']) not in oldkeys;oldkeys.add((j,z['hex']))
  assert delta(r)==sumd([delta(z) for z in c['selected']])==delta(c)
 out['new']['rank6_marksplit']=a
 a=read(str(p))['markthree'];oldmark={r['receipt']['j']:r for r in read('goldbach-r85-final-joined.json')['new']['rank6_marksplit']};oldkeys={(r['receipt']['j'],z['hex']) for r in get('rank6_markthree') for z in r['receipt']['selected']}
 for r in a:
  verify(r);c=r['receipt'];j=c['j'];old=oldmark[j];verify(old);b=old['receipt'];assert old['sha256']==r['old_sha256']
  eligible={z['hex']:z for z in b['selected'][100:300]}
  for z in c['selected']:
   key=(j,z['hex']);assert key not in oldkeys and z['old']==eligible[z['hex']]['new'];oldkeys.add(key)
   L,U=map(int,z['old']);l,u=map(int,z['new']);assert L<=l<=u<=U and [l-L,U-u]==delta(z)
  assert delta(r)==sumd([delta(z) for z in c['selected']])
 out['new']['rank6_markthree']=a
p=P/'goldbach-r97-exact-cubic-join.json'
if p.exists():
 a=read(str(p));assert a['scope']==[1000,1112,16]
 seen=set((x['receipt']['j'],*x['sorted_row_interval']) for x in get('rank6_exact_cubic'))
 for r in a['new']:
  verify(r);c=r['receipt'];j=c['j'];lo,hi=r['sorted_row_interval'];assert all(j!=k or hi<=l or lo>=h for k,l,h in seen);seen.add((j,lo,hi))
  assert sha(r['baseline_path'])==r['baseline_sha256'] and read(r['baseline_path'])==r['baseline_receipt'];assert min(delta(r))>=0
 out['new']['rank6_exact_cubic']=a['new']
p=P/'goldbach-r97-rank5-split-audit.json'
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
p=P/'goldbach-r97-minslice-audit.json'
if p.exists():
 a=read(str(p));assert a['scope']==[1000,1112,16] and a['r94sha256']==sha('goldbach-r94-final-joined.json')
 prior_by_path={r['path']:r for r in get('rank6_chord')}
 markkeys={(r['receipt']['j'],z['hex']) for r in get('rank6_marksplit')+out['new'].get('rank6_marksplit',[]) for z in r['receipt']['selected']}
 seen=set()
 for r in a['new']:
  verify(r);c=r['receipt'];j=c['j'];lo,hi=r['sorted_row_interval'];assert 6000<=lo<hi<=7000
  prior=prior_by_path[r['prior_path']];verify(prior);assert r['prior_sha256']==prior['sha256'] and r['prior_support_sha256']==prior['support_sha256'] and prior['sorted_row_interval']==[5800,10800] and prior['receipt']['j']==j
  assert sha(r['baseline_path'])==r['baseline_sha256'] and read(r['baseline_path'])==r['baseline_receipt']
  assert sha(r['original_path'])==r['original_sha256'] and read(r['original_path'])==r['original_receipt'];assert len(c['receipts'])==len(r['baseline_receipt']['oldRows'])
  olds=[];ds=[]
  for z,zz in zip(c['receipts'],r['baseline_receipt']['oldRows']):
   assert all(zz[k]==z[k] for k in ('hex','g','v','E','oldSigned')) and zz['oldPrice']==z['oldPrice'][:2]
   key=(j,z['hex'],z['g'],z['v']);assert key not in seen and (j,z['hex']) not in markkeys and lo<=z['idx']<hi;seen.add(key)
   L,U=map(int,z['oldSigned']);l,u=map(int,z['newSigned']);assert L<=l<=u<=U and [l-L,U-u]==list(map(int,z['delta']));ds.append([l-L,U-u]);olds.append([L,U])
  assert sumd(olds)==list(map(int,r['original_receipt']['newSix'])) and sumd(ds)==delta(r)
 out['new']['rank6_minslice']=a['new']
tot={k:sumd([delta(r) for r in rs]) for k,rs in out['new'].items()}
L,U=map(int,base['selected']);L+=sum(x[0] for x in tot.values());U-=sum(x[1] for x in tot.values());assert L<=U
out['totalNew']={k:list(map(str,v)) for k,v in tot.items()};out['selected']=[str(L),str(U)]
P.joinpath('goldbach-r97-final-joined.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('deltas',tot);print('selected',out['selected'])
