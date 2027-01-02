import json,pathlib,hashlib,gzip
P=pathlib.Path('r103-numeric')
sha=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p:json.loads(pathlib.Path(p).read_text())
base='r100-numeric/goldbach-r100-final-joined.json';b=read(base)
assert sha(base)=='244146fefb6f953ac63817a1bbaf0e8c9daddceb40a17bf4c9b697d3b9268f11'
old=[read(f'goldbach-r{i}-final-joined.json')['new'] for i in (73,76,79,82,85,91,94,97)]+[b['new']]
audit_files=[P/'audit_minslice_7000_7500.json']
if (P/'audit_minslice_7500_8500.json').exists() and (P/'audit_minslice_7500_8500.json').stat().st_size:
 audit_files.append(P/'audit_minslice_7500_8500.json')
mins=[read(f) for f in audit_files];assert all(x['r100sha256']==sha(base) and len(x['new'])==16 for x in mins)
new={'rank6_minslice':[r for x in mins for r in x['new']]}
m=read(P/'audit_marks103.json');d=read(P/'audit_marks103_direct.json')
assert len(m['marksplit'])==len(m['markthree'])==16
expected_d=sum(2*2 for r in m['marksplit'] if r['receipt']['rows'])+sum(3*2 for r in m['markthree'] if r['receipt']['rows'])
assert d['checked_exact_layer_volumes']==expected_d
new.update(rank6_marksplit=m['marksplit'],rank6_markthree=m['markthree'])
audit_files.extend([P/'audit_marks103.json',P/'audit_marks103_direct.json'])
ca=P/'audit_cubic103.json'
c=read(ca);assert c['r100sha256']==sha(base)
new['rank6_exact_cubic']=c['new'];audit_files.append(ca)
assert [r['path'] for r in c['new']]==read(P/'exactcubic-frozen-paths.json')
prior_min={(r['receipt']['j'],z['hex'],z['g'],z['v']) for x in old for r in x.get('rank6_minslice',[]) for z in r['receipt']['receipts']}
prior_marks={(r['receipt']['j'],z['hex']) for x in old for r in x.get('rank6_marksplit',[]) for z in r['receipt']['selected']}
prior_threes={(r['receipt']['j'],z['hex']) for x in old for r in x.get('rank6_markthree',[]) for z in r['receipt']['selected']}
prior_cubic={(r['receipt']['j'],*r['sorted_row_interval']) for x in old for r in x.get('rank6_exact_cubic',[])}
new_minkeys=set()
for k,rs in new.items():
 for r in rs:
  assert sha(r['path'])==r['sha256'] and read(r['path'])==r['receipt']
  rec=r['receipt'];j=rec['j']
  if k=='rank6_minslice':
   assert tuple(rec['sorted_row_interval']) in ((7000,7500),(7500,8500))
   for z in rec['receipts']:
    key=(j,z['hex'],z['g'],z['v']);assert key not in prior_min and key[:2] not in prior_marks
    prior_min.add(key);new_minkeys.add(key[:2])
  elif k=='rank6_marksplit':
   assert rec['sortedRowInterval']==[4800,5600]
   for z in rec['selected']:
    key=(j,z['hex']);assert key not in prior_marks and key not in new_minkeys
    prior_marks.add(key)
   assert sha(r['prior_chord_path'])==r['prior_chord_sha256']
  elif k=='rank6_markthree':
   assert rec['sortedRowInterval']==[800,1600] and rec['offset']==500 and rec['limit']==200
   for z in rec['selected']:
    key=(j,z['hex']);assert key in prior_marks and key not in prior_threes and key not in new_minkeys
    prior_threes.add(key)
  else:
   lo,hi=r['sorted_row_interval'];assert (lo,hi) in ((800,1800),(1800,2800),(2800,3800))
   assert not any(j==jj and lo<h and l<hi for jj,l,h in prior_cubic)
   prior_cubic.add((j,lo,hi))
   assert sha(r['baseline_path'])==r['baseline_sha256'] and read(r['baseline_path'])==r['baseline_receipt']
   L,U=map(int,r['baseline_receipt']['newSix']);l,u=map(int,rec['newSix'])
   assert L<=l<=u<=U and [l-L,U-u]==[int(r['incrementalLowerIncrease']),int(r['incrementalUpperDecrease'])]
total={k:[sum(int(r[x]) for r in v) for x in ('incrementalLowerIncrease','incrementalUpperDecrease')] for k,v in new.items()}
assert total['rank6_minslice']==[sum(int(x['total'][i]) for x in mins) for i in range(2)]
assert total['rank6_marksplit']==list(map(int,m['total']['marksplit'])) and total['rank6_markthree']==list(map(int,m['total']['markthree']))
assert total['rank6_exact_cubic']==list(map(int,c['total']))
l,u=map(int,b['selected']);l+=sum(v[0] for v in total.values());u-=sum(v[1] for v in total.values());assert l<=u
o={'scope':[1000,1112,16],'scale':str(10**24),'r100sha256':sha(base),'baseSelected':b['selected'],'auditSha256':{p.name:sha(p) for p in audit_files},'directAudit':d,'new':new,'totalNew':{k:list(map(str,v)) for k,v in total.items()},'selected':[str(l),str(u)]}
data=(json.dumps(o,separators=(',',':'))+'\n').encode();z=gzip.compress(data,mtime=0)
(P/'goldbach-r103-final-joined.json').write_bytes(data);(P/'goldbach-r103-final-joined.json.gz').write_bytes(z)
print(total,o['selected'],len(data),len(z),hashlib.sha256(data).hexdigest(),hashlib.sha256(z).hexdigest())
