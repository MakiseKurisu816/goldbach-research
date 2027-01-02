import hashlib,json,pathlib,re
P=pathlib.Path('.');D=P/'shards1000'
def read(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
A=read(P/'goldbach-r56-independent-audit.json')
old={}
assert sha(P/"goldbach-r79-final-joined.json")=="35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac"
assert sha(P/"goldbach-r82-final-joined.json")=="6396733bacc7656a34f4483c8b66c34ff4030a9bc03da631a5c0e8cb87471965"
for n in [67,70,73,76,79,82]:
 for k,v in read(P/f'goldbach-r{n}-final-joined.json')['new'].items():
  if 'product' in k or k.startswith('rank5_'):
   for r in v:old[r['path']]=r
def gaps(hex):
 E=[];out=[];bits=bin(int(hex,16))[2:];top=1000+len(bits)
 for m in re.finditer('1+|0+',bits):
  v=top-m.start();g=v-len(m[0])
  if m[0][0]=='1': E.extend([[g,-1],[v,1]]);continue
  v=min(v,1112)
  if v>g and E:out.append((g,v,E[:]))
 return out
def sums(c):
 bl=bu=nl=nu=0
 for r in c['selected']:
  L,U=map(int,r['baseline']);mL,mU=map(int,r['moment']);l,u=map(int,r['replaced'])
  assert [l,u]==[max(L,mL),min(U,mU)] and L<=l<=u<=U
  assert [l-L,U-u]==[int(r['lowerIncrease']),int(r['upperDecrease'])]
  bl+=L;bu+=U;nl+=l;nu+=u
 assert [bl,bu]==list(map(int,c['baseline'])) and [nl,nu]==list(map(int,c['new']))
 assert [nl-bl,bu-nu]==[int(c['lowerIncrease']),int(c['upperDecrease'])]
 return [nl-bl,bu-nu]
results={};totals={};newseen=set()
latest={}
for p in D.glob('product5-*-r85-s*.json'):
 q=read(p);j=q['j'];mode=re.fullmatch(r'product5-(E6|short|E8E10)-top(\d+)-r85-s(\d+)\.json',p.name)[1]
 key=(mode,j)
 if key not in latest or read(latest[key])['limit']<q['limit']:latest[key]=p
for (mode,j),p in sorted(latest.items()):
 q=read(p)
 if mode=='E6':
  form={10:'product5-E6-top80-r82',11:'product5-E6-top85-r82',12:'product5-E6-top75-r82'}[j]
  test=lambda n:n==6
  assert j in [10,11,12]
 elif mode=='E8E10':
  form='product5-E8E10-top40-r82' if j==6 else 'product5-E8E10-top30-r79' if j in [1,2] else 'product5-E8E10-top20-r73' if j>=10 else 'product5-E8E10-top20-r70';test=lambda n:n in [8,10]
  assert j>0
 elif mode=='short':
  form='product5-short-top505-r82' if j==1 else 'product5-short-top485-r82' if j==4 else 'product5-short-top425-r82' if j==5 else 'product5-short-top410-r79' if j==2 else 'product5-top480-r76' if j==13 else 'product5-top400-r73' if j>=12 else 'product5-top400-r70';test=lambda n:n<=4
  assert j>0
 else:raise ValueError(mode)
 p0=D/f'{form}-s{j}.json';c=old[str(p0)];b=read(p0);assert sha(p0)==c['sha256'] and b==c['receipt']
 n=b['rows'];m=q['rows']
 assert q['scope']==b['scope']==[1000,1112,16] and m==q['limit'] and n==b['limit'] and m>n
 assert q['caps']==b['caps'] and q['candidates']==b['candidates']
 assert q['selected'][:n]==b['selected'],(j,'prefix mismatch')
 a=read(D/f'merged-s{j}.json');assert a['j']==j and a['hist']==A['shards'][j]['hist']
 eligible=[]
 for row in a['rows']:
  hex,el,eu,ol,ou=row;hl=int(el)-int(ou);hu=int(eu)-int(ol)
  if not(hl>0 or hu<0):continue
  z=gaps(hex)
  if len(z)!=1 or not test(len(z[0][2])):continue
  g,v,E=z[0];rank=max(abs(hl),abs(hu))*(v-g)*sum(x*k for x,k in E)
  eligible.append((-rank,hex,g,v,E))
 eligible.sort(key=lambda x:(x[0],x[1]));assert len(eligible)==q['candidates']
 assert len({x['hex'] for x in q['selected']})==m
 for z,r in zip(eligible[:m],q['selected']):
  _,hex,g,v,E=z;assert (hex,g,v,E)==(r['hex'],r['g'],r['v'],r['E'])
 prev=sums(b);now=sums(q);dl=now[0]-prev[0];du=now[1]-prev[1]
 assert [dl,du]==[sum(int(r[k]) for r in q['selected'][n:]) for k in ('lowerIncrease','upperDecrease')]
 assert min(dl,du)>=0
 for z in q['selected'][n:]:
  assert (j,z['hex']) not in newseen and j!=0
  newseen.add((j,z['hex']))
 total=totals.setdefault(mode,[0,0]);total[0]+=dl;total[1]+=du
 rs=results.setdefault(mode,[])
 rs.append({'path':str(p),'sha256':sha(p),'receipt':q,'replaces_path':str(p0),'replaces_sha256':sha(p0),'input_sha256':sha(D/f'merged-s{j}.json'),'newly_priced':m-n,'incrementalLowerIncrease':str(dl),'incrementalUpperDecrease':str(du)})
 print('verified',mode,j,dl,du,flush=True,file=__import__('sys').stderr)
print(json.dumps({'scope':[1000,1112,16],'scale':str(10**24),'new':results,'totalNew':{k:list(map(str,v)) for k,v in totals.items()}},separators=(',',':')))
