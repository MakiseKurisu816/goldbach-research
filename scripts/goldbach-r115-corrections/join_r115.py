import pathlib,json,hashlib,gzip
P=pathlib.Path('r115-numeric')
sha=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p:json.loads(pathlib.Path(p).read_text())
base=pathlib.Path('r112-numeric/goldbach-r112-final-joined.json');b=read(base)
assert sha(base)=='65a3e8b08c4cc48dafabc37f029d899006fdd4a6aa1f6f8fa2d8602484e9e27e'
m=read(P/'audit_minslice115.json');a=read(P/'audit_marks115.json');c=read(P/'audit_joint115.json')
assert all(x['scope']==[1000,1112,16] and x['r112fulljoinsha256']==sha(base) for x in (m,a,c))
for x,f in ((m,'minslice'),(a,'marksplit'),(c,'joint')):
 assert sorted(r['path'] for r in x['new'])==read(P/(f+'-frozen-paths.json'))
new={'rank6_minslice':m['new'],'rank6_marksplit':a['new'],'rank6_joint_partition':c['new']}
oldkeys={(r['receipt']['j'],z['hex']) for rr in b['new'].values() for r in rr for z in r['receipt'].get('receipts',r['receipt'].get('selected',[]))}
seen=set();seenrows=set();markkeys=set();jointkeys=set()
for k,v in new.items():
 for r in v:
  assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt']
  d=r['receipt'];j=d['j']
  if k=='rank6_minslice':
   l,u=d['sorted_row_interval'];assert (l,u) in {(20900,21900),(21900,22800)}
   assert sha(r['baseline_path'])==r['baseline_sha256'] and sha(r['original_path'])==r['original_sha256']
   for z in d['receipts']:
    key=(j,z['hex'],z['g'],z['v']);assert key not in seen and key[:2] not in oldkeys and l<=z['idx']<u
    seen.add(key);seenrows.add(key[:2])
  elif k=='rank6_marksplit':
   assert tuple(d['sortedRowInterval']) in {(22800,23800),(23800,24800),(24800,25800)}
   for z in d['selected']:
    key=(j,z['hex']);assert key not in markkeys and key not in seenrows and key not in oldkeys
    markkeys.add(key)
  else:
   assert d['sortedRowInterval']==[20800,20900]
   assert sha(r['baseline_path'])==r['baseline_sha256'] and sha(r['original_path'])==r['original_sha256']
   for z in d['selected']:
    key=(j,z['hex']);assert key not in jointkeys and key not in markkeys and key not in seenrows and key not in oldkeys
    assert 20800<=z['idx']<20900
    jointkeys.add(key)
assert len(seen)==m['n']==m['strict'] and len(markkeys)==a['rows'] and len(jointkeys)==c['rows']
total={k:[sum(int(r[t]) for r in rr) for t in ('incrementalLowerIncrease','incrementalUpperDecrease')] for k,rr in new.items()}
assert total['rank6_minslice']==list(map(int,m['total'])) and total['rank6_marksplit']==list(map(int,a['total'])) and total['rank6_joint_partition']==list(map(int,c['total']))
extra=[sum(int(r[t]) for r in c['new']) for t in ('extraLowerIncrease','extraUpperDecrease')]
assert extra==list(map(int,c['extraTotal']))
# Extra improvement versus the two separate partitions is informational only;
# it is already contained in the full original-to-joint incremental correction.
assert all(extra[i]<=total['rank6_joint_partition'][i] for i in (0,1))
L,U=map(int,b['selected']);L+=sum(v[0] for v in total.values());U-=sum(v[1] for v in total.values());assert L<=U
o={'scope':[1000,1112,16],'scale':str(10**24),'baseR112FullJoinSHA256':sha(base),'baseSelected':b['selected'],'priorR76ExtractSHA256':m['priorR76extractsha256'],'priorR79ExtractSHA256':m['priorR79extractsha256'],'priorScopeNotesSHA256':m['priorScopeNotes'],'auditSHA256':{p.name:sha(p) for p in (P/'audit_minslice115.json',P/'audit_marks115.json',P/'audit_joint115.json')},'frozenSHA256':{p.name:sha(p) for p in (P/'minslice-frozen-paths.json',P/'marksplit-frozen-paths.json',P/'joint-frozen-paths.json')},'directAudit':{k:a[k] for k in ('checked_exact_layer_volumes','direct_receipts_sha256')},'jointDirectAudit':{k:c[k] for k in ('checked_exact_layer_volumes','direct_receipts_sha256','strict','strictExtra')},'jointExtraVsSeparateNotAdditional':list(map(str,extra)),'new':new,'totalNew':{k:list(map(str,v)) for k,v in total.items()},'selected':[str(L),str(U)]}
data=(json.dumps(o,separators=(',',':'))+'\n').encode();z=gzip.compress(data,mtime=0)
(P/'goldbach-r115-final-joined.json').write_bytes(data);(P/'goldbach-r115-final-joined.json.gz').write_bytes(z)
print(total,extra,o['selected'],len(data),len(z),hashlib.sha256(data).hexdigest(),hashlib.sha256(z).hexdigest())
