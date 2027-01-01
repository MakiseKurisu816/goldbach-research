import json,hashlib,pathlib,re
P=pathlib.Path('.');D=P/'shards1000';rows=[];seen=set();total=[0,0]
for p in sorted(D.glob('product5-E6-top100-r73-s*.audit.json')):
 q=json.loads(p.read_text());assert len(q['receipts'])==1
 r=q['receipts'][0];j=r['j'];assert p.name==f'product5-E6-top100-r73-s{j}.audit.json' and j not in seen;seen.add(j)
 assert hashlib.sha256(pathlib.Path(r['new_path']).read_bytes()).hexdigest()==r['new_sha256']
 assert hashlib.sha256(pathlib.Path(r['old_path']).read_bytes()).hexdigest()==r['old_sha256']
 for i,k in enumerate(('lowerIncrease','upperDecrease')):total[i]+=int(r[k])
 rows.append({**r,'audit_path':str(p),'audit_sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
print(json.dumps({'scope':[1000,1112,16],'scale':str(10**24),'kind':'rank5 product E6-top100 extension of R67 E6-top20; incremental difference only, independently audited completed shards','receipts':rows,'total':list(map(str,total))},separators=(',',':')))
