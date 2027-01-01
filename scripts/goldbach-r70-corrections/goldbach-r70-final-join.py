import json,pathlib,hashlib
P=pathlib.Path('.');D=P/'shards1000'
def read(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def delta(r,keys=('lowerIncrease','upperDecrease')):return [int(r[k]) for k in keys]
def sums(aa):
 aa=list(aa);return [sum(z[i] for z in aa) for i in range(2)]
def actual(r):
 assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt'];return r['receipt']
r59=read('goldbach-r59-correction-joined.json');r64=read('goldbach-r64-joined.json');r67=read('goldbach-r67-final-joined.json')
assert r67['selected']==['-55307244368660162720963','5748672190601744649399'] and r67['r64sha256']==sha('goldbach-r64-joined.json')
out={'scope':[1000,1112,16],'scale':str(10**24),'r67sha256':sha('goldbach-r67-final-joined.json'),'baseSelected':r67['selected'],'new':{}}
scope={}
for r in r59['rank6']+r64['new']['rank6_base']+r67['new']['rank6_chord']:
 scope.setdefault((r['receipt']['j'],r['predicate']),[]).append(tuple(r['sorted_row_interval']))
def addscope(key,ab):
 a,b=ab
 for l,h in scope.setdefault(key,[]):assert b<=l or a>=h,(key,ab,l,h)
 scope[key].append((a,b))
ch=read('goldbach-r70-chord-audit.json')
for r in ch['new']:
 c=actual(r);assert r['predicate']=='chord-E<=6';addscope((c['j'],r['predicate']),r['sorted_row_interval'])
 L,U=map(int,c['six']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==delta(c)
out['new']['rank6_chord']=ch['new']
lp='goldbach-r70-linear6-final.json' if pathlib.Path('goldbach-r70-linear6-final.json').exists() else 'goldbach-r70-linear6-audit.json'
li=read(lp);lscope={}
for r in r64['new']['linear_rank6']+r67['new']['linear_rank6']:
 c=r['receipt'];lscope.setdefault(c['j'],[]).append((c['offset'],c['offset']+c['rows']))
for r in li['receipts']:
 c=actual(r);j=c['j'];a,b=c['offset'],c['offset']+c['rows'];assert sha(r['volume_path'])==r['volume_sha256'];v=read(r['volume_path'])
 assert c['six']==v['six'] and c['volumeOnlySix']==v['newSix'];assert any(l<=a and b<=h for l,h in scope[(j,'volume-E>6')]) or (a>=5800 and any(l<=a and b<=h for l,h in scope[(j,'volume-E>6')]))
 for l,h in lscope.setdefault(j,[]):assert b<=l or a>=h
 lscope[j].append((a,b));L,U=map(int,c['volumeOnlySix']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==delta(c,('incrementalLowerIncrease','incrementalUpperDecrease'))
out['new']['linear_rank6']=li['receipts']
orig={r['receipt']['j']:r for r in r67['new']['product_rank5_extension']}
oldE6={r['receipt']['j']:r for r in r67['new']['product_rank5_E6']}
p400=read('goldbach-r70-product5-top400-audit.json')
prod=[];seen=set()
def check_rows(z):
 L,U=map(int,z['baseline']);mL,mU=map(int,z['moment']);l,u=map(int,z['replaced']);assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U and [l-L,U-u]==delta(z)
for r in p400['receipts']:
 j=r['j'];b=orig[j]['receipt'];assert r['old_sha256']==orig[j]['sha256'] and sha(r['new_path'])==r['new_sha256'];c=read(r['new_path']);assert c['selected'][:200]==b['selected']
 inc=[x-y for x,y in zip(delta(c),delta(b))];assert inc==delta(r)==sums(delta(z) for z in c['selected'][200:])
 for z in c['selected'][200:]:
  check_rows(z);k=(j,z['hex']);assert k not in seen;seen.add(k)
 prod.append({'path':r['new_path'],'sha256':r['new_sha256'],'receipt':c,'replaces_path':orig[j]['path'],'replaces_sha256':orig[j]['sha256'],'incrementalLowerIncrease':str(inc[0]),'incrementalUpperDecrease':str(inc[1])})
out['new']['product_rank5_extension']=prod
par=read('goldbach-r70-parent-scope-audit.json')
E6=[]
for r in par['E6']:
 c=actual(r);j=c['j'];b=oldE6[j]['receipt'];assert r['old_sha256']==oldE6[j]['sha256'] and c['selected'][:20]==b['selected']
 inc=[x-y for x,y in zip(delta(c),delta(b))];assert inc==list(map(int,r['incremental']))==sums(delta(z) for z in c['selected'][20:])
 for z in c['selected'][20:]:
  check_rows(z);k=(j,z['hex']);assert k not in seen;seen.add(k)
 E6.append({**r,'incrementalLowerIncrease':str(inc[0]),'incrementalUpperDecrease':str(inc[1])})
out['new']['product_rank5_E6_extension']=E6
for r in par['E8E10']:
 c=actual(r);j=c['j'];assert delta(c)==sums(delta(z) for z in c['selected'])
 for z in c['selected']:
  check_rows(z);k=(j,z['hex']);assert k not in seen;seen.add(k)
out['new']['product_rank5_E8E10']=par['E8E10']
for r in par['lowcap']:
 c=actual(r);assert c['skipRows']>=0 and c['skipGaps']>=c['skipRows'] and all(x>=0 for x in delta(c))
out['new']['rank5_lowcap']=par['lowcap']
su={}
for k,rs in out['new'].items():
 keys=('incrementalLowerIncrease','incrementalUpperDecrease') if k in ('linear_rank6','product_rank5_extension','product_rank5_E6_extension') else ('lowerIncrease','upperDecrease')
 vs=[r if k in ('product_rank5_extension','product_rank5_E6_extension') else r['receipt'] for r in rs]
 su[k]=sums(delta(r,keys) for r in vs)
lo,up=map(int,r67['selected']);lo+=sum(z[0] for z in su.values());up-=sum(z[1] for z in su.values());assert lo<=up
out['totalNew']={k:list(map(str,v)) for k,v in su.items()};out['selected']=[str(lo),str(up)]
pathlib.Path('goldbach-r70-final-joined.json.tmp').write_text(json.dumps(out,separators=(',',':'))+'\n');pathlib.Path('goldbach-r70-final-joined.json.tmp').replace('goldbach-r70-final-joined.json')
print('counts',[(k,len(v)) for k,v in out['new'].items()]);print('sums',su);print('selected',out['selected'])
