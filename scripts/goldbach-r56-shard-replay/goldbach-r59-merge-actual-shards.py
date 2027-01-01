import sys,json,pathlib
P=pathlib.Path(sys.argv[1]);MOD=2**127-1
for j in range(16):
 p=P/f'merged-s{j}.json'
 if p.exists():continue
 m={}
 for f in ['even24','even6','even8','odd']:
  z=json.loads((P/f'{f}-s{j}.json').read_text())
  assert [z[k] for k in ['BASE','END','B','j']]==[1000,1112,16,j]
  for key,*v in z['rows']:
   a=m.setdefault(key,[0]*4)
   for i,w in enumerate(v):a[i]+=int(w)
 sums=[0]*4;hs=[0]*4;ab=0
 for key,a in m.items():
  x=int(key,16)%MOD
  for i,v in enumerate(a):sums[i]+=v;hs[i]=(hs[i]+v*x)%MOD
  ab+=max(abs(a[0]-a[3]),abs(a[1]-a[2]))
 hist=dict(rows=len(m),abs=str(ab),sum=list(map(str,sums)),hash=list(map(str,hs)))
 q=json.loads((P/f'price-s{j}.json').read_text());assert hist==q['hist'],j
 tmp=p.with_suffix('.tmp')
 tmp.write_text(json.dumps(dict(BASE=1000,END=1112,B=16,j=j,hist=hist,rows=[[key,*map(str,a)] for key,a in m.items()]),separators=(',',':')))
 tmp.rename(p);print('merged',j,len(m),flush=True)
