import pathlib,json,hashlib,gzip
P=pathlib.Path('r112-numeric')
sha=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p:json.loads(pathlib.Path(p).read_text())
base=pathlib.Path('r109-numeric/goldbach-r109-final-joined.json');b=read(base)
assert sha(base)=='8cb6b47fac3b559555832fcc3aaacfd45c4f57f57a6fe9677fd778a8a08eceff'
m=read(P/'audit_minslice112.json');a=read(P/'audit_marks112.json')
assert all(x['scope']==[1000,1112,16] and x['r109fulljoinsha256']==sha(base) for x in (m,a))
assert sorted(r['path'] for r in m['new'])==read(P/'minslice-frozen-paths.json')
assert sorted(r['path'] for r in a['new'])==read(P/'marksplit-frozen-paths.json')
new={'rank6_minslice':m['new'],'rank6_marksplit':a['new']}
oldkeys={(r['receipt']['j'],z['hex']) for rr in b['new'].values() for r in rr for z in r['receipt'].get('receipts',r['receipt'].get('selected',[]))}
seen=set();seenrows=set();markkeys=set()
for k,v in new.items():
 for r in v:
  assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt']
  c=r['receipt'];j=c['j']
  if k=='rank6_minslice':
   l,u=c['sorted_row_interval'];assert (l,u) in {(15800,16800),(16800,17800)}
   assert sha(r['baseline_path'])==r['baseline_sha256'] and sha(r['original_path'])==r['original_sha256']
   for z in c['receipts']:
    key=(j,z['hex'],z['g'],z['v']);assert key not in seen and key[:2] not in markkeys and key[:2] not in oldkeys and l<=z['idx']<u
    seen.add(key);seenrows.add(key[:2])
  else:
   assert tuple(c['sortedRowInterval']) in {(14800,15800),(17800,18800),(18800,19800),(19800,20800)}
   for z in c['selected']:
    key=(j,z['hex']);assert key not in markkeys and key not in seenrows and key not in oldkeys
    markkeys.add(key)
assert len(seen)==m['n']==m['strict'] and len(markkeys)==a['rows']
total={k:[sum(int(r[t]) for r in rr) for t in ('incrementalLowerIncrease','incrementalUpperDecrease')] for k,rr in new.items()}
assert total['rank6_minslice']==list(map(int,m['total'])) and total['rank6_marksplit']==list(map(int,a['total']))
L,U=map(int,b['selected']);L+=sum(v[0] for v in total.values());U-=sum(v[1] for v in total.values());assert L<=U
o={'scope':[1000,1112,16],'scale':str(10**24),'baseR109FullJoinSHA256':sha(base),'baseSelected':b['selected'],'priorR76ExtractSHA256':m['priorR76extractsha256'],'priorR73AuditSHA256':m['priorR73auditsha256'],'priorScopeNotesSHA256':m['priorScopeNotes'],'auditSHA256':{p.name:sha(p) for p in (P/'audit_minslice112.json',P/'audit_marks112.json')},'frozenSHA256':{p.name:sha(p) for p in (P/'minslice-frozen-paths.json',P/'marksplit-frozen-paths.json')},'directAudit':{k:a[k] for k in ('checked_exact_layer_volumes','direct_receipts_sha256')},'new':new,'totalNew':{k:list(map(str,v)) for k,v in total.items()},'selected':[str(L),str(U)]}
data=(json.dumps(o,separators=(',',':'))+'\n').encode();z=gzip.compress(data,mtime=0)
(P/'goldbach-r112-final-joined.json').write_bytes(data);(P/'goldbach-r112-final-joined.json.gz').write_bytes(z)
print(total,o['selected'],len(data),len(z),hashlib.sha256(data).hexdigest(),hashlib.sha256(z).hexdigest())
