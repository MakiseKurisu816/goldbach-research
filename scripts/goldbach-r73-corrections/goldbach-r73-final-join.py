import json,pathlib,hashlib
D=pathlib.Path('shards1000')
def read(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def delta(r,keys=('lowerIncrease','upperDecrease')):return [int(r[k]) for k in keys]
def sums(z):
 z=list(z);return [sum(x[i] for x in z) for i in range(2)]
def actual(r):
 assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt'];return r['receipt']
r59=read('goldbach-r59-correction-joined.json');r64=read('goldbach-r64-joined.json');r67=read('goldbach-r67-final-joined.json');r70=read('goldbach-r70-final-joined.json')
assert r70['selected']==['-54684048831873177801103','4912616675478494931614'] and r70['r67sha256']==sha('goldbach-r67-final-joined.json')
out={'scope':[1000,1112,16],'scale':str(10**24),'r70sha256':sha('goldbach-r70-final-joined.json'),'baseSelected':r70['selected'],'new':{}}
scope={}
for r in r59['rank6']+r64['new']['rank6_base']+r67['new']['rank6_chord']+r70['new']['rank6_chord']:
 scope.setdefault((r['receipt']['j'],r['predicate']),[]).append(tuple(r['sorted_row_interval']))
ch=read('goldbach-r73-chord-audit.json')
for r in ch['new']:
 c=actual(r);j=c['j'];a,b=r['sorted_row_interval'];assert r['predicate']=='chord-E<=6'
 for l,h in scope.setdefault((j,r['predicate']),[]):assert b<=l or a>=h
 scope[(j,r['predicate'])].append((a,b));L,U=map(int,c['six']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==delta(c)
out['new']['rank6_chord']=ch['new']
def verify(z):
 L,U=map(int,z['baseline']);mL,mU=map(int,z['moment']);l,u=map(int,z['replaced']);assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U and [l-L,U-u]==delta(z)
oldprod={r['receipt']['j']:r for r in r67['new']['product_rank5_extension']}
oldE6={r['receipt']['j']:r for r in r67['new']['product_rank5_E6']}
seen=set();prod=[];e6=[]
for n,vals,dest,allowed in [('top400',oldprod,prod,lambda j:j>=12),('E6-top100',oldE6,e6,lambda j:j>=4),('E6-top40',oldE6,e6,lambda j:j>=4)]:
 for r in read('goldbach-r73-product5-'+n+'-audit.json')['receipts']:
  j=r['j'];assert allowed(j) and r['old_sha256']==vals[j]['sha256'] and sha(r['new_path'])==r['new_sha256']
  b=vals[j]['receipt'];c=read(r['new_path']);assert c['selected'][:b['rows']]==b['selected']
  inc=[x-y for x,y in zip(delta(c),delta(b))];extra=c['selected'][b['rows']:];assert inc==delta(r)==sums(delta(z) for z in extra)
  for z in extra:verify(z);k=(j,z['hex']);assert k not in seen;seen.add(k)
  dest.append({'path':r['new_path'],'sha256':r['new_sha256'],'receipt':c,'replaces_path':vals[j]['path'],'replaces_sha256':vals[j]['sha256'],'incrementalLowerIncrease':str(inc[0]),'incrementalUpperDecrease':str(inc[1])})
out['new']['product_rank5_extension']=prod;out['new']['product_rank5_E6_extension']=e6
par=read('goldbach-r73-parent-final-audit.json')
for r in par['product_E8E10']:
 c=actual(r);assert c['j']>=10 and delta(c)==sums(delta(z) for z in c['selected'])
 for z in c['selected']:verify(z);key=(c['j'],z['hex']);assert key not in seen;seen.add(key)
out['new']['product_rank5_E8E10']=par['product_E8E10']
mark=[]
for r in par['marksplit']:
 c=actual(r);j=c['j'];assert c['sortedRowInterval']==[0,800] and c['rows']<=100 and [0,800] in [list(z) for z in scope[(j,'chord-E<=6')]]
 k=('incrementalLowerIncrease','incrementalUpperDecrease');assert delta(c,k)==sums(delta(z,k) for z in c['selected'])
 L,U=map(int,c['baseline']);l,u=map(int,c['new']);assert L<=l<=u<=U and [l-L,U-u]==delta(c,k);mark.append(r)
out['new']['rank6_marksplit']=mark
second=read('r73-second-shard0-o400.json');oldr=next(r for r in r64['new']['linear_rank6'] if r['receipt']['j']==0 and r['receipt']['offset']==400)
old=actual(oldr);assert sha('r73-second-shard0-o400.json')=='76f483bcb329e8ed154944f59723b5f806a7162b9918a81537199c5dd708c7ab' and read('r73-second-audit.json')=={'cases':28,'improved':28}
for k in ['j','limit','offset','cut','rows','gaps','maxE','counts','six','volumeOnlySix','exactUsed']:assert old[k]==second[k]
L,U=map(int,old['newSix']);l,u=map(int,second['newSix']);assert L<=l<=u<=U
out['new']['rank6_second_moment']=[{'path':'r73-second-shard0-o400.json','sha256':sha('r73-second-shard0-o400.json'),'receipt':second,'old_path':oldr['path'],'old_sha256':oldr['sha256'],'incrementalLowerIncrease':str(l-L),'incrementalUpperDecrease':str(U-u)}]
tot={}
for k,rs in out['new'].items():
 keys=('incrementalLowerIncrease','incrementalUpperDecrease') if k in ('product_rank5_extension','product_rank5_E6_extension','rank6_marksplit','rank6_second_moment') else ('lowerIncrease','upperDecrease')
 vals=[r if k in ('product_rank5_extension','product_rank5_E6_extension','rank6_second_moment') else r['receipt'] for r in rs]
 tot[k]=sums(delta(v,keys) for v in vals)
lo,up=map(int,r70['selected']);lo+=sum(v[0] for v in tot.values());up-=sum(v[1] for v in tot.values());assert lo<=up
out['totalNew']={k:list(map(str,v)) for k,v in tot.items()};out['selected']=[str(lo),str(up)]
pathlib.Path('goldbach-r73-final-joined.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('sums',tot);print('selected',out['selected']);print('mark rows',sum(r['receipt']['rows'] for r in mark))
