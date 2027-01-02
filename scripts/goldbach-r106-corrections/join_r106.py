import pathlib,json,hashlib,gzip
P=pathlib.Path('r106-numeric')
sha=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p:json.loads(pathlib.Path(p).read_text())
base='r103-compact-receipt-manifest.json';b=read(base)
assert sha(base)=='3fae838a97bc00088cce7905dbf39b5511e70419652fe6ec05f758c5d4698d45'
m=read(P/'audit_minslice106.json');a=read(P/'audit_marks106.json')
assert sha(P/'audit_minslice106.json')=='869b3860930469fc6124cf222275604dbc4ea40424e7b0dc2eff94e04d3831b4'
assert sha(P/'audit_marks106.json')=='2743908355dd85763e27e9af1cb3f1cc83f37edf462a4aa85d2b705e666f21c3'
assert all(x['scope']==[1000,1112,16] and x['r103manifestsha256']==sha(base) for x in (m,a))
assert len(m['new'])==len(a['new'])==32
new={'rank6_minslice':m['new'],'rank6_marksplit':a['new']}
seen=set();seenrows=set();markkeys=set()
for k,v in new.items():
 for r in v:
  assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt']
  c=r['receipt'];j=c['j']
  if k=='rank6_minslice':
   l,u=c['sorted_row_interval'];assert (l,u) in {(8500,9650),(9650,10800)}
   assert sha(r['baseline_path'])==r['baseline_sha256'] and sha(r['original_path'])==r['original_sha256']
   for z in c['receipts']:
    key=(j,z['hex'],z['g'],z['v']);assert key not in seen and key[:2] not in markkeys and l<=z['idx']<u
    seen.add(key);seenrows.add(key[:2])
  else:
   assert tuple(c['sortedRowInterval']) in {(5600,5800),(5800,6000)}
   for z in c['selected']:
    key=(j,z['hex']);assert key not in markkeys and key not in seenrows
    markkeys.add(key)
assert len(seen)==m['n']==m['strict']==19555 and len(markkeys)==a['rows']==2970
total={k:[sum(int(r[t]) for r in rr) for t in ('incrementalLowerIncrease','incrementalUpperDecrease')] for k,rr in new.items()}
assert total['rank6_minslice']==list(map(int,m['total'])) and total['rank6_marksplit']==list(map(int,a['total']))
L,U=map(int,b['selected']);L+=sum(v[0] for v in total.values());U-=sum(v[1] for v in total.values());assert L<=U
o={'scope':[1000,1112,16],'scale':str(10**24),'baseR103CompactSHA256':sha(base),'baseR103FullJoinSHA256':b['full_join_sha256'],'baseSelected':b['selected'],'priorR67AuditSHA256':m['priorR67auditsha256'],'priorScopeNotesSHA256':m['priorScopeNotes'],'auditSHA256':{p.name:sha(p) for p in (P/'audit_minslice106.json',P/'audit_marks106.json')},'directAudit':{k:a[k] for k in ('checked_exact_layer_volumes','direct_receipts_sha256')},'new':new,'totalNew':{k:list(map(str,v)) for k,v in total.items()},'selected':[str(L),str(U)]}
data=(json.dumps(o,separators=(',',':'))+'\n').encode();z=gzip.compress(data,mtime=0)
(P/'goldbach-r106-final-joined.json').write_bytes(data);(P/'goldbach-r106-final-joined.json.gz').write_bytes(z)
print(total,o['selected'],len(data),len(z),hashlib.sha256(data).hexdigest(),hashlib.sha256(z).hexdigest())
