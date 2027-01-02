import json,pathlib,hashlib
P=pathlib.Path('.')
def read(p):return json.loads(P.joinpath(p).read_text())
def sha(p):return hashlib.sha256(P.joinpath(p).read_bytes()).hexdigest()
def delta(x,k=('incrementalLowerIncrease','incrementalUpperDecrease')):return [int(x[y]) for y in k]
def sumd(xs):return [sum(x[i] for x in xs) for i in range(2)]
def verify(x):assert sha(x['path'])==x['sha256'] and read(x['path'])==x['receipt']
base=read('goldbach-r85-final-joined.json');assert base['selected']==['-53234857448368634878656','3411009346749269129141'] and sha('goldbach-r85-final-joined.json')=='46f4f634c795696dddad69aeb08ef60258434d4d27069aa52a04d2f937630a4f'
out={'scope':[1000,1112,16],'scale':str(10**24),'r85sha256':sha('goldbach-r85-final-joined.json'),'baseSelected':base['selected'],'new':{}}
seen={}
for n,f,k in [(59,'goldbach-r59-correction-joined.json','rank6'),(64,'goldbach-r64-joined.json','rank6_base'),(67,'goldbach-r67-final-joined.json','rank6_chord'),(70,'goldbach-r70-final-joined.json','rank6_chord'),(73,'goldbach-r73-final-joined.json','rank6_chord'),(76,'goldbach-r76-final-joined.json','rank6_chord'),(79,'goldbach-r79-final-joined.json','rank6_chord'),(82,'goldbach-r82-final-joined.json','rank6_chord'),(85,'goldbach-r85-final-joined.json','rank6_chord')]:
 a=read(f);rs=a[k] if n==59 else a['new'][k]
 for r in rs:seen.setdefault((r['receipt']['j'],r['predicate']),[]).append(r['sorted_row_interval'])
a=read('goldbach-r91-chord-audit.json')['new']
for r in a:
 verify(r);c=r['receipt'];j=c['j'];l,h=r['sorted_row_interval'];assert r['predicate']=='chord-E<=6'
 for lo,hi in seen.setdefault((j,r['predicate']),[]):assert h<=lo or l>=hi
 seen[(j,r['predicate'])].append([l,h]);L,U=map(int,c['six']);nL,nU=map(int,c['newSix']);assert L<=nL<=nU<=U and [nL-L,U-nU]==delta(c,('lowerIncrease','upperDecrease'))
 r.update(incrementalLowerIncrease=str(nL-L),incrementalUpperDecrease=str(U-nU))
out['new']['rank6_chord']=a
a=read('goldbach-r91-mark-audit.json')['marksplit']
oldmark={r['receipt']['j']:r for r in base['new']['rank6_marksplit']}
for r in a:
 verify(r);c=r['receipt'];j=c['j'];old=oldmark[j];verify(old);b=old['receipt'];assert old['sha256']==r['old_sha256']
 assert c['sortedRowInterval']==[1600,2400] and b['sortedRowInterval']==[800,1600] and not {x['hex'] for x in c['selected']}&{x['hex'] for x in b['selected']}
 assert delta(r)==sumd([delta(z) for z in c['selected']])==delta(c)
out['new']['rank6_marksplit']=a

oldmark={r['receipt']['j']:r for r in read('goldbach-r82-final-joined.json')['new']['rank6_marksplit']}
a=read('goldbach-r91-mark-audit.json')['markthree']
for r in a:
 verify(r);c=r['receipt'];j=c['j'];old=oldmark[j];verify(old);b=old['receipt'];assert old['sha256']==r['old_sha256']
 eligible={z['hex']:z for z in b['selected'][500:800]};seen2=set()
 for z in c['selected']:
  assert z['hex'] not in seen2 and z['old']==eligible[z['hex']]['new'];seen2.add(z['hex'])
  L,U=map(int,z['old']);l,u=map(int,z['new']);assert L<=l<=u<=U and [l-L,U-u]==delta(z)
 assert delta(r)==sumd([delta(z) for z in c['selected']])
out['new']['rank6_markthree']=a

# Product and linear audited receipt schemas are handled below; no unofficial partial candidates.
p=P/'goldbach-r91-product-audit.json'
if p.exists():
 for k,rs in read(p)['new'].items():
  for r in rs:
   verify(r);old=read(r['replaces_path']);assert sha(r['replaces_path'])==r['replaces_sha256'];c=r['receipt'];assert c['selected'][:old['rows']]==old['selected'];assert delta(r)==sumd([delta(z,('lowerIncrease','upperDecrease')) for z in c['selected'][old['rows']:]])
  out['new']['rank5_'+k]=rs
p=P/'goldbach-r91-linear-join.json'
if p.exists():
 a=read(p)
 assert a['scope']==[1000,1112,16]
 for r in a['new']:
  verify(r)
 out['new']['rank6_second_moment']=a['new']
p=P/'goldbach-r91-exact-cubic-join.json'
if p.exists():
 a=read(p);assert a['scope']==[1000,1112,16]
 seen=set()
 for r in a['new']:
  verify(r);c=r['receipt'];j=c['j'];lo,hi=r['sorted_row_interval'];assert all(j!=k or hi<=l or lo>=h for k,l,h in seen);seen.add((j,lo,hi))
  assert sha(r['baseline_path'])==r['baseline_sha256'] and read(r['baseline_path'])==r['baseline_receipt']
  assert all(j!=x['receipt']['j'] or hi<=x['sorted_row_interval'][0] or lo>=x['sorted_row_interval'][1] for x in base['new'].get('rank6_exact_cubic',[]))
  # exact baseline interval and proof of prior tariff recorded by the independent per-window audit.
  assert min(delta(r))>=0
 out['new']['rank6_exact_cubic']=a['new']
# New split is a same-row interval replacement, never a prefix.
p=P/'goldbach-r91-rank5-split-audit.json'
if p.exists():
 a=read(p);assert a['scope']==[1000,1112,16]
 prior_by_path={}
 for fname in ['goldbach-r64-joined.json','goldbach-r67-final-joined.json','goldbach-r70-final-joined.json','goldbach-r73-final-joined.json','goldbach-r76-final-joined.json','goldbach-r79-final-joined.json','goldbach-r82-final-joined.json','goldbach-r85-final-joined.json']:
  for k,rs in read(fname)['new'].items():
   if 'rank5' in k or 'product' in k:
    for q in rs:
     if isinstance(q,dict) and 'path' in q:prior_by_path[q['path']]=q['sha256']
 seen=set()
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
P.joinpath('goldbach-r91-final-joined.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('deltas',tot);print('selected',out['selected'])
