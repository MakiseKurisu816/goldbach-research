import json,pathlib,hashlib
P=pathlib.Path('.');D=P/'shards1000'
def read(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def delta(r,keys=('lowerIncrease','upperDecrease')):return [int(r[k]) for k in keys]
def sumdy(aa):
 aa=list(aa);return [sum(z[i] for z in aa) for i in range(2)]
r59=read('goldbach-r59-correction-joined.json');r64=read('goldbach-r64-joined.json');p=read('goldbach-r67-joined.json')
assert p['r64sha256']==sha('goldbach-r64-joined.json') and r64['selected']==p['baseSelected']
out={'scope':[1000,1112,16],'scale':str(10**24),'r64sha256':p['r64sha256'],'baseSelected':r64['selected'],'new':{}}
scope={}
for r in r59['rank6']+r64['new']['rank6_base']:
 scope.setdefault((r['receipt']['j'],r['predicate']),[]).append(tuple(r['sorted_row_interval']))
def actual(r):
 assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt'];return r['receipt']
def addscope(key,ab):
 a,b=ab
 for l,h in scope.setdefault(key,[]):assert b<=l or a>=h,(key,ab,l,h)
 scope[key].append((a,b))
ch=read('goldbach-r67-chord-audit.json')
for r in ch['new']:
 c=actual(r);assert r['predicate']=='chord-E<=6';addscope((c['j'],r['predicate']),r['sorted_row_interval'])
 L,U=map(int,c['six']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==delta(c)
out['new']['rank6_chord']=ch['new']
li=read('goldbach-r67-linear6-final.json');lscope={}
for r in r64['new']['linear_rank6']:
 c=r['receipt'];lscope.setdefault(c['j'],[]).append((c['offset'],c['offset']+c['rows']))
for r in li['receipts']:
 c=actual(r);j=c['j'];a,b=c['offset'],c['offset']+c['rows'];assert sha(r['volume_path'])==r['volume_sha256'];v=read(r['volume_path'])
 assert c['six']==v['six'] and c['volumeOnlySix']==v['newSix'];assert any(l<=a and b<=h for l,h in scope[(j,'volume-E>6')])
 for l,h in lscope.setdefault(j,[]):assert b<=l or a>=h
 lscope[j].append((a,b));L,U=map(int,c['volumeOnlySix']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==delta(c,('incrementalLowerIncrease','incrementalUpperDecrease'))
out['new']['linear_rank6']=li['receipts']
orig={z['receipt']['j']:z for z in r64['new']['product_rank5']}
p100=read('goldbach-r67-product5-top100-audit.json');p200=read('goldbach-r67-product5-top200-audit.json')
P100={r['j']:r for r in p100['receipts']};P200={r['j']:r for r in p200['receipts']};assert len(P100)==16
prod=[];seen=set()
def verify_prod_row(r):
 L,U=map(int,r['baseline']);mL,mU=map(int,r['moment']);l,u=map(int,r['replaced']);assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U and [l-L,U-u]==delta(r)
for j,r in sorted(P100.items()):
 assert r['old_sha256']==orig[j]['sha256'] and r['old_path']==orig[j]['path'] and sha(r['new_path'])==r['new_sha256'];a=orig[j]['receipt'];b=read(r['new_path']);assert b['selected'][:25]==a['selected']
 assert [x-y for x,y in zip(delta(b),delta(a))]==delta(r)
 c=b;f=r
 if j in P200:
  v=P200[j];assert v['old_sha256']==r['new_sha256'] and v['old_path']==r['new_path'] and sha(v['new_path'])==v['new_sha256'];c=read(v['new_path']);assert c['selected'][:100]==b['selected'];assert [x-y for x,y in zip(delta(c),delta(b))]==delta(v);f=v
 inc=[x-y for x,y in zip(delta(c),delta(a))];extra=c['selected'][25:]
 assert inc==sumdy(delta(z) for z in extra)
 for z in extra:
  verify_prod_row(z);k=(j,z['hex']);assert k not in seen;seen.add(k)
 prod.append({'path':f['new_path'],'sha256':f['new_sha256'],'receipt':c,'replaces_path':orig[j]['path'],'replaces_sha256':orig[j]['sha256'],'incrementalLowerIncrease':str(inc[0]),'incrementalUpperDecrease':str(inc[1])})
out['new']['product_rank5_extension']=prod
for group in ['product_rank5_E6','product_rank5_multigap']:
 rr=p['new'][group];assert len(rr)==16
 for r in rr:
  c=actual(r);j=c['j'];assert delta(c)==sumdy(delta(z) for z in c['selected'])
  for z in c['selected']:
   verify_prod_row(z);k=(j,z['hex']);assert k not in seen;seen.add(k)
 out['new'][group]=rr
sums={}
for k,rs in out['new'].items():
 keys=('incrementalLowerIncrease','incrementalUpperDecrease') if k in ('linear_rank6','product_rank5_extension') else ('lowerIncrease','upperDecrease')
 vals=[r if k=='product_rank5_extension' else r['receipt'] for r in rs]
 sums[k]=sumdy(delta(r,keys) for r in vals)
lo,up=map(int,r64['selected']);lo+=sum(x[0] for x in sums.values());up-=sum(x[1] for x in sums.values());assert lo<=up
out['totalNew']={k:list(map(str,v)) for k,v in sums.items()};out['selected']=[str(lo),str(up)]
pathlib.Path('goldbach-r67-final-joined.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('sums',sums);print('selected',out['selected']);print('rows',sum(len(x['receipt']['selected'])-25 for x in prod),'priced chord',sum(x['receipt']['exactUsed'] for x in out['new']['rank6_chord']))
