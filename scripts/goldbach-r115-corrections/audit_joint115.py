import pathlib,json,hashlib,re,itertools,math
from fractions import Fraction as F
# Use exact prior history and source pins from the independent minimum audit.
prefix=pathlib.Path('r115-numeric/audit_minslice115.py').read_text().split('# Check the native replay')[0]
exec(compile(prefix,'r115-joint-prefix','exec'))
# Source inheritance: every function before the new joint loop is byte-identical
# to the previously audited R82 worker, including the pointwise density/score price.
p=pathlib.Path('r115-numeric/joint-moment115.js');source=p.read_text()
oldsrc=pathlib.Path('goldbach-r82-marksplit-window.js').read_text()
assert sha('goldbach-r82-marksplit-window.js')==c100['scripts_sha256']['goldbach-r82-marksplit-window.js']
assert source.split('\nfunction fullPrice')[0]==oldsrc.split('let rows=a.rows.slice().sort(sort)')[0]
# Verify historical per-gap instrumentation has no arithmetic changes.
native=pathlib.Path('goldbach-r59-rank6-correction-selected-offset-worker.js').read_text()
orgsrc=pathlib.Path('goldbach-r94-minslice-original-replay.js').read_text()
pgsrc=pathlib.Path('goldbach-r97-minslice-original-pergap.js').read_text()
assert native.replace('if(g<v){gaps++','if(g+1<v){gaps++')==orgsrc
def decode_src(s):
 m=re.search(r'\bchord=("(?:\\.|[^"\\])*")',s)
 return s[:m.start(1)]+'CHORD'+s[m.end(1):],json.loads(m.group(1))
w,c=decode_src(orgsrc);v,d=decode_src(pgsrc);assert w==v
expected=c.replace('let Z=[[0n,0n]', 'let oldRows=[];let Z=[[0n,0n]').replace('let zz=signed(hl,hu,l,u);new6[0]+=zz[0];new6[1]+=zz[1];','let zz=signed(hl,hu,l,u);new6[0]+=zz[0];new6[1]+=zz[1];oldRows.push({hex,g,v,E:E.map(x=>x.slice()),oldPrice:[String(l),String(u)],oldSigned:zz.map(String)});').replace('return {gaps,maxE,counts,','return {oldRows,gaps,maxE,counts,')
assert d==expected
D=pathlib.Path('shards1000');W=pathlib.Path('r115-numeric')
def gaps(h):
 bits=bin(int(h,16))[2:];top=1000+len(bits);E=[];out=[]
 for m in re.finditer('1+|0+',bits):
  v=top-m.start();g=v-len(m[0])
  if m[0][0]=='1':E.extend([[g,-1],[v,1]]);continue
  v=min(v,1112)
  if v>g and E:out.append((g,v,E[:]))
 return out
n=5;S=10000;den=math.factorial(n)**2*60*S**n
def direct(E,g,v):
 result=0
 for r in range(1,n+1):
  a=0
  for z in itertools.product(E,repeat=r):
   tot=sum(t[0] for t in z);c=math.prod(t[1] for t in z)
   a+=c*(max(0,S-(n+1-r)*g-tot)**n-max(0,S-(n+1-r)*v-tot)**n)
  result-=math.comb(n,r)*(60//(n+1-r))*a
 return F(result,den)
def moment(q,k):a=list(map(int,q[k]));return F(a[0],a[1]),F(a[2],a[3])
def price(q,k):a=list(map(int,q[k]));assert len(a)==2 and a[0]<=a[1];return a
def sumI(*arr):return [sum(a[i] for a in arr) for i in (0,1)]
def intersect(*arr):r=[max(a[0] for a in arr),min(a[1] for a in arr)];assert r[0]<=r[1];return r
def signed(h1,h2,r):
 z=[F(h*x,T) for h in (h1,h2) for x in r]
 return [min(z).__floor__(),max(z).__ceil__()]
frozen=load(W/'joint-frozen-paths.json');assert frozen==sorted(set(frozen)) and frozen
seen=set();out=[];total=[0,0];extTotal=[0,0];directReceipts=[];numDirect=0
for p0 in frozen:
 p=pathlib.Path(p0);x=load(p);j=x['j'];assert x['scope']==[1000,1112,16] and x['sortedRowInterval']==[20800,20900] and x['limit']==100
 pg=p.with_name(p.stem+'-pergap.json');op=p.with_name(p.stem+'-original.json')
 orig=load(op);pergap=load(pg);assert {k:v for k,v in pergap.items() if k!='oldRows'}==orig
 assert orig['offset']==20800 and orig['limit']==100 and orig['j']==j and orig['cut']==6
 oldgap={(z['hex'],z['g'],z['v']):z for z in pergap['oldRows']}
 assert len(oldgap)==len(pergap['oldRows'])==orig['exactUsed']
 assert [sum(int(z['oldSigned'][i]) for z in pergap['oldRows']) for i in (0,1)]==list(map(int,orig['newSix']))
 f=D/f'merged-s{j}.json';doc=load(f);ih=sha(f)
 assert ih==byj[j]['input_sha256']==next115j[j]['input_sha256'] and doc['hist']==A['shards'][j]['hist']
 rows=sorted(doc['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 prior=next115j[j];sp=hashlib.sha256();booked=0
 for row in rows[20800:25800]:
  for g,v,E in gaps(row[0]):
   if len(E)>6:continue
   booked+=1;sp.update(json.dumps([row[0],g,v,len(E)],separators=(',',':')).encode()+b'\n')
 assert booked==prior['receipt']['exactUsed'] and sp.hexdigest()==prior['support_sha256']
 sums={k:[0,0] for k in ('baseline','separateSigned','new','delta','extra')};strict=extraStrict=0;last=-1
 for z in x['selected']:
  idx=z['idx'];assert 20800<=idx<20900 and idx>last;last=idx
  row=rows[idx];h=z['hex'];key=(j,h);assert row[0]==h and key not in seen and key not in old109 and key not in old112
  seen.add(key)
  E=z['E'];g,m,v=z['g'],z['m'],z['v'];assert gaps(h)==[(g,v,E)] and len(E)<=6 and g<m<v and m==(g+v)//2
  cut=(E[0][0]+E[-1][0])//2;lo=[];hi=[]
  for i in range(0,len(E),2):
   a,b=E[i][0],E[i+1][0]
   if a<min(b,cut):lo.extend([[a,-1],[min(b,cut),1]])
   if max(a,cut)<b:hi.extend([[max(a,cut),-1],[b,1]])
  assert z['cut']==cut and z['lo']==lo and z['hi']==hi and lo and hi
  A0,B,C=z['whole'],z['left'],z['right']
  for q in (A0,B,C):
   f0,h0,l0=map(lambda k:moment(q,k),('fullMoment','highMoment','lowMoment'))
   assert f0==tuple(h0[i]+l0[i] for i in (0,1)) and min(h0[1],l0[1])>=0
  for k in ('fullMoment','highMoment','lowMoment'):
   a,b,c=moment(A0,k),moment(B,k),moment(C,k);assert a==tuple(b[i]+c[i] for i in (0,1))
  old=oldgap[(h,g,v)];assert old['E']==E and old['oldPrice']==A0['fullPrice'] and old['oldSigned']==z['baseline']
  mark=sumI(price(A0,'highPrice'),price(A0,'lowPrice'));mini=sumI(price(B,'fullPrice'),price(C,'fullPrice'))
  sep=intersect(price(A0,'fullPrice'),mark,mini)
  joint=sumI(price(B,'highPrice'),price(B,'lowPrice'),price(C,'highPrice'),price(C,'lowPrice'));inter=intersect(sep,joint)
  for k,q in [('markPrice',mark),('minPrice',mini),('separatePrice',sep),('jointPrice',joint),('intersect',inter)]:assert list(map(int,z[k]))==q
  hl,hu=int(row[1])-int(row[4]),int(row[2])-int(row[3]);oldS=signed(hl,hu,price(A0,'fullPrice'));sepS=signed(hl,hu,sep);newS=signed(hl,hu,inter)
  delta=[newS[0]-oldS[0],oldS[1]-newS[1]];extra=[newS[0]-sepS[0],sepS[1]-newS[1]]
  assert min(delta+extra)>=0
  for k,q in [('baseline',oldS),('separateSigned',sepS),('new',newS),('delta',delta),('extra',extra)]:
   assert list(map(int,z[k]))==q;sums[k]=sumI(sums[k],q)
  strict+=any(delta);extraStrict+=any(extra)
 assert len(x['selected'])==x['rows'] and strict==x['strict'] and extraStrict==x['strictExtra']
 for k in ('baseline','separateSigned','new'):assert sums[k]==list(map(int,x[k]))
 assert sums['delta']==[int(x['incrementalLowerIncrease']),int(x['incrementalUpperDecrease'])]
 assert sums['extra']==[int(x['extraLowerIncrease']),int(x['extraUpperDecrease'])]
 for z in (x['selected'][0],x['selected'][-1]) if x['rows'] else ():
  for name,a,b in [('whole',z['g'],z['v']),('left',z['g'],z['m']),('right',z['m'],z['v'])]:
   f0=direct(z['E'],a,b);h0=direct(z['hi'],a,b)
   q=z[name];assert f0==moment(q,'fullMoment')[1] and h0==moment(q,'highMoment')[1] and f0-h0==moment(q,'lowMoment')[1]
   directReceipts.append([j,z['hex'],name,str(f0),str(h0)]);numDirect+=2
 total=sumI(total,sums['delta']);extTotal=sumI(extTotal,sums['extra'])
 out.append(dict(path=str(p),sha256=sha(p),receipt=x,input_sha256=ih,baseline_path=str(pg),baseline_sha256=sha(pg),baseline_receipt=pergap,original_path=str(op),original_sha256=sha(op),original_receipt=orig,prior_chord_path=prior['path'],prior_chord_sha256=prior['sha256'],prior_chord_support_sha256=prior['support_sha256'],prior_chord_support_count=booked,incrementalLowerIncrease=str(sums['delta'][0]),incrementalUpperDecrease=str(sums['delta'][1]),extraLowerIncrease=str(sums['extra'][0]),extraUpperDecrease=str(sums['extra'][1])))
assert len(out)==len(frozen)
print(json.dumps(dict(scope=[1000,1112,16],scale=str(T),r112fulljoinsha256=sha(p112),new=out,total=list(map(str,total)),extraTotal=list(map(str,extTotal)),rows=sum(r['receipt']['rows'] for r in out),strict=sum(r['receipt']['strict'] for r in out),strictExtra=sum(r['receipt']['strictExtra'] for r in out),checked_exact_layer_volumes=numDirect,direct_receipts_sha256=hashlib.sha256(json.dumps(directReceipts,separators=(',',':')).encode()).hexdigest()),separators=(',',':')))
