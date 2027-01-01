import hashlib,json,pathlib,re,sys
P=pathlib.Path('.'); D=P/'shards1000'
def read(p):return json.loads(pathlib.Path(p).read_text())
def sha(p):return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
A=read(P/'goldbach-r56-independent-audit.json')
R=read(P/'goldbach-r67-final-joined.json')
old={r['receipt']['j']:r for r in R['new']['product_rank5_E6']}
assert set(old)==set(range(16))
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
total=[0,0];rs=[]
for p in sorted(D.glob('product5-E6-top100-r73-s*.json')):
 if len(sys.argv)>1 and p.name!=f'product5-E6-top100-r73-s{int(sys.argv[1])}.json':continue
 q=read(p);j=q['j'];c=old[j];p0=P/c['path'];b=read(p0);assert sha(p0)==c['sha256']
 assert q['scope']==b['scope']==[1000,1112,16] and q['limit']==100 and q['rows']==100 and b['limit']==20 and b['rows']==20
 assert q['caps']==b['caps'] and q['candidates']==b['candidates']
 assert q['selected'][:20]==b['selected'],(j,'shared E6-top20 mismatch')
 a=read(D/f'merged-s{j}.json');assert a['j']==j and a['hist']==A['shards'][j]['hist']
 eligible=[]
 for row in a['rows']:
  hex,el,eu,ol,ou=row;hl=int(el)-int(ou);hu=int(eu)-int(ol)
  if not(hl>0 or hu<0):continue
  z=gaps(hex)
  if len(z)!=1 or len(z[0][2])!=6:continue
  g,v,E=z[0];rank=max(abs(hl),abs(hu))*(v-g)*sum(x*k for x,k in E)
  eligible.append((-rank,hex,g,v,E))
 eligible.sort(key=lambda x:(x[0],x[1]));assert len(eligible)==q['candidates']
 assert len({x['hex'] for x in q['selected']})==100
 for z,r in zip(eligible[:100],q['selected']):
  _,hex,g,v,E=z;assert (hex,g,v,E)==(r['hex'],r['g'],r['v'],r['E'])
 prev=sums(b);now=sums(q);dl=now[0]-prev[0];du=now[1]-prev[1]
 assert [dl,du]==[sum(int(r[k]) for r in q['selected'][20:]) for k in ('lowerIncrease','upperDecrease')]
 assert min(dl,du)>=0
 total[0]+=dl;total[1]+=du
 rs.append({'j':j,'scope':'same ranked single-gap E=6 rows [20,100), established E6-top20 preserved','old_path':str(p0),'old_sha256':sha(p0),'new_path':str(p),'new_sha256':sha(p),'input_sha256':sha(D/f'merged-s{j}.json'),'old_rows':20,'new_rows':100,'newly_priced':80,'newly_tightened':sum(any(int(r[k])>0 for k in ('lowerIncrease','upperDecrease')) for r in q['selected'][20:]),'lowerIncrease':str(dl),'upperDecrease':str(du),'oldTotal':list(map(str,prev)),'newTotal':list(map(str,now))})
 print('verified E6-top100',j,dl,du,flush=True,file=sys.stderr)
print(json.dumps({'scope':[1000,1112,16],'scale':str(10**24),'kind':'rank5 product E6-top100 extension of R67 E6-top20; only incremental difference','receipts':rs,'total':list(map(str,total))},separators=(',',':')))
