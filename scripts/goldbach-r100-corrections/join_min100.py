import json,pathlib,hashlib,gzip
p=pathlib.Path('r100-numeric')
old=pathlib.Path('goldbach-r97-final-joined.json')
base=json.loads(old.read_text())
data=[json.loads((p/f'audit_minslice_{l}_{h}.json').read_text()) for l,h in [(6300,6600),(6600,7000)]]
new=[r for d in data for r in d['new']]
assert len(new)==32
prior={(r['receipt']['j'],z['hex'],z['g'],z['v']) for r in base['new']['rank6_minslice'] for z in r['receipt']['receipts']}
markkeys={(r['receipt']['j'],z['hex']) for n in (73,76,79,82,85,91,94,97) for r in json.load(open(f'goldbach-r{n}-final-joined.json'))['new'].get('rank6_marksplit',[]) for z in r['receipt']['selected']}
total=[0,0]
for r in new:
 for z in r['receipt']['receipts']:
  key=(r['receipt']['j'],z['hex'],z['g'],z['v']);assert key not in prior and key[:2] not in markkeys;prior.add(key)
 for i,k in enumerate(('incrementalLowerIncrease','incrementalUpperDecrease')):total[i]+=int(r[k])
l,u=map(int,base['selected']);l+=total[0];u-=total[1]
out={'scope':[1000,1112,16],'scale':str(10**24),'base97sha256':hashlib.sha256(old.read_bytes()).hexdigest(),'baseSelected':base['selected'],'new':{'rank6_minslice':new},'totalNew':{'rank6_minslice':list(map(str,total))},'selected':[str(l),str(u)]}
b=(json.dumps(out,separators=(',',':'))+'\n').encode();z=gzip.compress(b,mtime=0);(p/'goldbach-r100-minslice-joined.json').write_bytes(b);(p/'goldbach-r100-minslice-joined.json.gz').write_bytes(z)
print('total',total,'selected',[l,u],'n',sum(r['n'] for r in new));print('sizes',len(b),len(z),'sha256',hashlib.sha256(b).hexdigest(),hashlib.sha256(z).hexdigest())
