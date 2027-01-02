import json,pathlib,hashlib,gzip
from collections import defaultdict
P=pathlib.Path('r100-numeric')
sha=lambda p: hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p: json.loads(pathlib.Path(p).read_text())
base='goldbach-r97-final-joined.json';b=read(base);assert sha(base)=='346d9597bf7225ddd5e5f1b3f119b889230f24786049db41d06bd373a2125182'
a=read(P/'goldbach-r100-minslice-joined.json');assert sha(P/'goldbach-r100-minslice-joined.json')=='c33a96e9a28b820428e1e515b378fb3e718daf98fd3591f6b17a60f6da1932b9'
m=read(P/'audit_marks100.json');d=read(P/'audit_marks100_direct.json')
assert d['checked_exact_layer_volumes']==160
assert a['baseSelected']==b['selected'] and all(x['scope']==[1000,1112,16] for x in (a,m))
new={**a['new'],'rank6_marksplit':m['marksplit'],'rank6_markthree':m['markthree']}
assert {k:len(v) for k,v in new.items()}=={'rank6_minslice':32,'rank6_marksplit':16,'rank6_markthree':16}
old=[read(f'goldbach-r{i}-final-joined.json')['new'] for i in (73,76,79,82,85,91,94,97)]
prior_min={(r['receipt']['j'],z['hex'],z['g'],z['v']) for r in b['new']['rank6_minslice'] for z in r['receipt']['receipts']}
prior_marks={(r['receipt']['j'],z['hex']) for x in old for r in x.get('rank6_marksplit',[]) for z in r['receipt']['selected']}
prior_threes={(r['receipt']['j'],z['hex']) for x in old for r in x.get('rank6_markthree',[]) for z in r['receipt']['selected']}
new_minkeys=set()
for k,rs in new.items():
 for r in rs:
  assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt']
  c=r['receipt'];j=c['j']
  if k=='rank6_minslice':
   assert tuple(c['sorted_row_interval']) in ((6300,6600),(6600,7000))
   for z in c['receipts']:
    key=(j,z['hex'],z['g'],z['v'])
    assert key not in prior_min and key[:2] not in prior_marks
    prior_min.add(key);new_minkeys.add(key[:2])
  elif k=='rank6_marksplit':
   assert c['sortedRowInterval']==[4000,4800]
   for z in c['selected']:
    key=(j,z['hex'])
    assert key not in prior_marks and key not in new_minkeys
    prior_marks.add(key)
   # Exact chord baseline checked directly in the native worker and again in the audit
   assert sha(r['prior_chord_path'])==r['prior_chord_sha256']
  else:
   assert c['sortedRowInterval']==[800,1600] and c['offset']==300 and c['limit']==200
   for z in c['selected']:
    key=(j,z['hex']);assert key in prior_marks and key not in prior_threes and key not in new_minkeys
    prior_threes.add(key)
total={k:[sum(int(r[x]) for r in v) for x in ('incrementalLowerIncrease','incrementalUpperDecrease')] for k,v in new.items()}
assert total['rank6_minslice']==[int(i) for i in a['totalNew']['rank6_minslice']]
assert total['rank6_marksplit']==[int(i) for i in m['total']['marksplit']]
assert total['rank6_markthree']==[int(i) for i in m['total']['markthree']]
l,u=map(int,b['selected']);l+=sum(v[0] for v in total.values());u-=sum(v[1] for v in total.values());assert l<=u
o={'scope':[1000,1112,16],'scale':str(10**24),'r97sha256':sha(base),'baseSelected':b['selected'],'auditSha256':{p.name:sha(p) for p in (P/'audit_minslice_6300_6600.json',P/'audit_minslice_6600_7000.json',P/'audit_marks100.json',P/'audit_marks100_direct.json')},'directAudit':d,'new':new,'totalNew':{k:list(map(str,v)) for k,v in total.items()},'selected':[str(l),str(u)]}
data=(json.dumps(o,separators=(',',':'))+'\n').encode();z=gzip.compress(data,mtime=0)
(P/'goldbach-r100-final-joined.json').write_bytes(data);(P/'goldbach-r100-final-joined.json.gz').write_bytes(z)
print(total,o['selected'],len(data),len(z),hashlib.sha256(data).hexdigest(),hashlib.sha256(z).hexdigest())
