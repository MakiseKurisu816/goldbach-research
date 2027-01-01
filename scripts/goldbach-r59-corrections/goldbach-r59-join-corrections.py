import pathlib,json,hashlib
P=pathlib.Path('.');D=P/'shards1000'
def jread(p):return json.loads(p.read_text())
def receipt(p):
 x=jread(p);return dict(path=str(p),sha256=hashlib.sha256(p.read_bytes()).hexdigest(),receipt=x)
out={'scale':'1000000000000000000000000','scope':[1000,1112,16],'rank5':[],'rank6':[]}
capseen=set()
for p in sorted(list(D.glob('cap5-s*.json'))+list((P/'r59-other').glob('cap5-s*.json'))):
 c=jread(p);j=c['j'];assert j not in capseen; capseen.add(j)
 b=jread(D/f'price-s{j}.json');assert c['rows']==b['hist']['rows'] and c['gaps']==c['priced']==b['p0']['gapCount'];assert c['limit']==c['offset']==0
 assert min(int(c['lowerIncrease']),int(c['upperDecrease']))>=0
 out['rank5'].append(receipt(p))
q=P/'chord-r59-merged'
selected=list(D.glob('vol6-top5800-r59-s*.json'))+list(D.glob('chord6-top800-r59-s*.json'))+list(q.glob('chord6-top800-s*.json'))+list(q.glob('chord6-next5000-s*.json'))+list(q.glob('vol6-*.json'))
scopes={}
for p in sorted(selected):
 c=jread(p);j=c['j'];b=jread(D/f'price-s{j}.json')
 typ='volume-E>6' if p.name.startswith('vol6-') else 'chord-E<=6'
 start=c.get('offset',0);stop=start+c['rows'];assert stop<=b['hist']['rows']
 assert c['cut']==6
 if c['limit']>0: assert c['rows']==min(c['limit'],b['hist']['rows']-start)
 for a,z in scopes.setdefault((j,typ),[]):
  assert stop<=a or start>=z,(p,a,z)
 scopes[(j,typ)].append((start,stop))
 L,U=map(int,c['six']);l,u=map(int,c['newSix'])
 assert L<=l<=u<=U and l-L==int(c['lowerIncrease']) and U-u==int(c['upperDecrease'])
 out['rank6'].append({**receipt(p),'predicate':typ,'sorted_row_interval':[start,stop]})
for r in ['rank5','rank6']:
 out[r+'-total']={k:str(sum(int(x['receipt'][k]) for x in out[r])) for k in ['lowerIncrease','upperDecrease']}
b=jread(D/'complete.json');L,U=map(int,b['selected']);out['baseSelected']=b['selected'];out['replacedSelected']=[str(L+sum(int(out[r+'-total']['lowerIncrease']) for r in ['rank5','rank6'])),str(U-sum(int(out[r+'-total']['upperDecrease']) for r in ['rank5','rank6']))]
assert int(out['replacedSelected'][0])<=int(out['replacedSelected'][1])
(P/'goldbach-r59-correction-joined.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print(len(out['rank5']),len(out['rank6']),out['rank5-total'],out['rank6-total'],out['replacedSelected'])
