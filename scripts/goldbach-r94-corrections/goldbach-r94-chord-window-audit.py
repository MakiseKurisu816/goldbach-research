import json,pathlib,hashlib,re,sys
D=pathlib.Path('shards1000')
def load(p):return json.loads(pathlib.Path(p).read_text())
shacache={}
def sha(p):
 p=str(p)
 if p not in shacache: shacache[p]=hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
 return shacache[p]
A=load('goldbach-r56-independent-audit.json')
b59=load('goldbach-r59-correction-joined.json')
b64=load('goldbach-r64-joined.json')
b67=load('goldbach-r67-final-joined.json')
b70=load('goldbach-r70-final-joined.json')
b73=load('goldbach-r73-final-joined.json')
b76=load('goldbach-r76-final-joined.json')
assert sha('goldbach-r76-final-joined.json')=='fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b'
b79=load('goldbach-r79-final-joined.json')
assert sha('goldbach-r79-final-joined.json')=='35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac'
b82=load('goldbach-r82-final-joined.json')
assert sha('goldbach-r82-final-joined.json')=='6396733bacc7656a34f4483c8b66c34ff4030a9bc03da631a5c0e8cb87471965'
b85=load('goldbach-r85-final-joined.json')
assert sha('goldbach-r85-final-joined.json')=='46f4f634c795696dddad69aeb08ef60258434d4d27069aa52a04d2f937630a4f'
assert sha('goldbach-r59-correction-joined.json')=='09c7ab1b79491d11a1b219a346192c7844afe4be808f2f3265ba03aa33777f90'
assert sha('goldbach-r64-joined.json')=='2d82c2cbba76ac22889fb17ce4cc86385e37000793ebc3ac12d4c97f3fa0a79e'
assert sha('goldbach-r67-final-joined.json')=='2d050f427cb75a8a475031abd9d704ef9959dc8d3386268dbedeb081270fa955'
assert sha('goldbach-r70-final-joined.json')=='5724904db849fde850daad727ecb5d34a9c4af931395e8c87be4e90515366f35'
assert sha('goldbach-r73-final-joined.json')=='8b8aba310b8fde7dac41c60def5729445a12937bfc10fd5a74cb3791484245fc'
b91=load('goldbach-r91-final-joined.json')
assert sha('goldbach-r91-final-joined.json')=='42a8135ac0e1fda64e95e691a45282130d429b53dc6d2ab085b36b300da44416'
old={}
for rec in b59['rank6']+b64['new']['rank6_base']+b67['new']['rank6_chord']+b70['new']['rank6_chord']+b73['new']['rank6_chord']+b76['new']['rank6_chord']+b79['new']['rank6_chord']+b82['new']['rank6_chord']+b85['new']['rank6_chord']+b91['new']['rank6_chord']:
 if rec['predicate']!='chord-E<=6':continue
 j=rec['receipt']['j'];scope=tuple(rec['sorted_row_interval'])
 assert sha(rec['path'])==rec['sha256']
 if 'input_sha256' in rec: assert sha(D/f'merged-s{j}.json')==rec['input_sha256']
 assert load(rec['path'])==rec['receipt']
 for lo,hi in old.setdefault(j,[]):assert hi<=scope[0] or lo>=scope[1]
 old[j].append(scope)
for j in range(16):
 end=0;missing=[]
 for lo,hi in sorted(old[j]):
  assert end<=lo
  if end<lo: missing.append([end,lo])
  end=hi
 n=A['shards'][j]['hist']['rows']
 if end<n:missing.append([end,n])
 assert missing==({5:[[35800,40800]],7:[[35800,40800]],9:[[35800,40658]],11:[[35800,40138]]}.get(j,[])),(j,missing)
new=[];already=set()
if len(sys.argv)>1:
 prev=load(sys.argv[1])
 assert prev['scope']==[1000,1112,16] and prev['scale']==str(10**24)
 for rec in prev['new']:
  p=pathlib.Path(rec['path']);c=load(p);assert c==rec['receipt']
  assert sha(p)==rec['sha256']
  j=c['j'];off,stop=rec['sorted_row_interval']
  assert rec['predicate']=='chord-E<=6' and c['cut']==6 and off==c['offset'] and stop-off==c['rows']
  for lo,hi in old.setdefault(j,[]):assert hi<=off or lo>=stop
  assert sha(D/f'merged-s{j}.json')==rec['input_sha256']
  old[j].append((off,stop));new.append(rec);already.add(str(p))
paths=[p for p in sorted(D.glob('chord6-tail5000-o*-r94-s*.json')) if str(p) not in already]
by={}
for p in paths:
 c=load(p);by.setdefault(c['j'],[]).append((p,c))
for j,choices in sorted(by.items()):
 f=D/f'merged-s{j}.json';h=load(f);inputsha=sha(f)
 assert h['hist']==A['shards'][j]['hist'] and h['hist']['rows']==len(h['rows'])
 rows=sorted(h['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 for p,c in choices:
  assert c['cut']==6
  off=c['offset'];stop=min(len(rows),off+c['limit']);assert stop-off==c['rows']
  assert (off==35800 and j in (5,7,9,11)) and c['limit']==5000 and off<stop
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
  new.append(dict(path=str(p),sha256=sha(p),receipt=c,predicate='chord-E<=6',sorted_row_interval=[off,stop],support_sha256=sp.hexdigest(),input_sha256=inputsha))
coverage={}
for j in range(16):
 end=0;missing=[]
 for lo,hi in sorted(old[j]):
  assert lo>=end,(j,end,lo,hi)
  if lo>end:missing.append([end,lo])
  end=hi
 n=A['shards'][j]['hist']['rows']
 assert end<=n
 if end<n:missing.append([end,n])
 coverage[str(j)]=missing
new.sort(key=lambda r:(r['sorted_row_interval'][0],r['receipt']['j']))
print(json.dumps(dict(scope=[1000,1112,16],scale=str(10**24),new=new,uncovered=coverage,total=[str(sum(int(r['receipt'][k]) for r in new)) for k in ['lowerIncrease','upperDecrease']]),separators=(',',':')))
