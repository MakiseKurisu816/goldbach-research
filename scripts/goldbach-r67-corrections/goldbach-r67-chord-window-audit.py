import json,pathlib,hashlib,re,sys
D=pathlib.Path('shards1000')
A=json.load(open('goldbach-r56-independent-audit.json'))
b59=json.load(open('goldbach-r59-correction-joined.json'))
b64=json.load(open('goldbach-r64-joined.json'))
old={}
for rec in b59['rank6']+b64['new']['rank6_base']:
 if rec['predicate']!='chord-E<=6':continue
 j=rec['receipt']['j'];scope=tuple(rec['sorted_row_interval'])
 old.setdefault(j,[]).append(scope)
 assert hashlib.sha256(pathlib.Path(rec['path']).read_bytes()).hexdigest()==rec['sha256']
new=[]; already=set()
if len(sys.argv)>1:
 prev=json.load(open(sys.argv[1]))
 assert prev['scope']==[1000,1112,16] and prev['scale']==str(10**24)
 for rec in prev['new']:
  p=pathlib.Path(rec['path']);c=json.loads(p.read_text());assert c==rec['receipt']
  assert hashlib.sha256(p.read_bytes()).hexdigest()==rec['sha256']
  j=c['j'];off,stop=rec['sorted_row_interval']
  assert rec['predicate']=='chord-E<=6' and c['cut']==6 and off==c['offset'] and stop-off==c['rows']
  for lo,hi in old.setdefault(j,[]):assert hi<=off or lo>=stop
  assert hashlib.sha256((D/f'merged-s{j}.json').read_bytes()).hexdigest()==rec['input_sha256']
  old[j].append((off,stop));new.append(rec);already.add(str(p))
for p in sorted(list(D.glob('chord6-next5000-r67-s*.json'))+list(D.glob('chord6-tail5000-o*-r67-s*.json'))):
 if str(p) in already:continue
 c=json.loads(p.read_text());j=c['j'];assert c['cut']==6
 h=json.load(open(D/f'merged-s{j}.json'));assert h['hist']==A['shards'][j]['hist'] and h['hist']['rows']==len(h['rows'])
 rows=sorted(h['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 off=c['offset'];stop=min(len(rows),off+c['limit']);assert stop-off==c['rows']
 assert off>=800 and c['limit']==5000
 for lo,hi in old.setdefault(j,[]):assert hi<=off or lo>=stop,(j,lo,hi,off,stop)
 old[j].append((off,stop))
 seen=set();cnt=eligible=maxe=0;sp=hashlib.sha256()
 for r in rows[off:stop]:
  assert r[0] not in seen;seen.add(r[0]);bits=bin(int(r[0],16))[2:];e=0
  for b in re.finditer('1+|0+',bits):
   g=1000+len(bits)-b.end();v=min(1112,1000+len(bits)-b.start())
   if b[0][0]=='1':e+=2
   elif e and g<v:
    cnt+=1
    if e<=6:
     eligible+=1;maxe=max(maxe,e);sp.update(json.dumps([r[0],g,v,e],separators=(',',':')).encode()+b'\n')
 assert cnt==c['gaps'] and eligible==c['exactUsed'] and maxe==c['maxE'],(j,cnt,eligible,maxe,c)
 assert c['exactEvaluated']<=c['exactUsed']==c['counts'][0] and c['tightened']<=c['exactUsed']
 L,U=map(int,c['six']);l,u=map(int,c['newSix']);assert L<=l<=u<=U and [l-L,U-u]==[int(c['lowerIncrease']),int(c['upperDecrease'])]
 new.append(dict(path=str(p),sha256=hashlib.sha256(p.read_bytes()).hexdigest(),receipt=c,predicate='chord-E<=6',sorted_row_interval=[off,stop],support_sha256=sp.hexdigest(),input_sha256=hashlib.sha256((D/f'merged-s{j}.json').read_bytes()).hexdigest()))
print(json.dumps(dict(scope=[1000,1112,16],scale=str(10**24),new=new,total=[str(sum(int(r['receipt'][k]) for r in new)) for k in ['lowerIncrease','upperDecrease']]),separators=(',',':')))
