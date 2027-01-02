import json,hashlib,re
from pathlib import Path
from fractions import Fraction as F
from functools import lru_cache
T=10**24
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
load=lambda p:json.loads(Path(p).read_text())
base97=Path('goldbach-r97-final-joined.json')
assert sha(base97)=='346d9597bf7225ddd5e5f1b3f119b889230f24786049db41d06bd373a2125182'
base100=Path('r100-numeric/goldbach-r100-final-joined.json')
assert sha(base100)=='244146fefb6f953ac63817a1bbaf0e8c9daddceb40a17bf4c9b697d3b9268f11'
r94=Path('goldbach-r94-final-joined.json')
assert sha(r94)=='1c3a7c6c08731137e45442e8fefaca2eba60dd31699f5607a58450aa24b96267'
b67=Path('goldbach-r67-final-joined.json')
assert sha(b67)=='2d050f427cb75a8a475031abd9d704ef9959dc8d3386268dbedeb081270fa955'
base=load(b67)['new']['rank6_chord']
A=load('goldbach-r56-independent-audit.json')
markkeys=set()
for n in (73,76,79,82,85,91,94,97):
 pn=f'goldbach-r{n}-final-joined.json'
 b=load(pn)
 for r in b['new'].get('rank6_marksplit',[]):
  j=r['receipt']['j']
  assert sha(r['path'])==r['sha256'] and load(r['path'])==r['receipt']
  for z in r['receipt']['selected']:markkeys.add((j,z['hex']))
for r in load(base100)['new']['rank6_marksplit']:
 assert sha(r['path'])==r['sha256'] and load(r['path'])==r['receipt']
 for z in r['receipt']['selected']:markkeys.add((r['receipt']['j'],z['hex']))
# Check the native replay differs only by excluding width-one gaps and adding receipts.
native=Path('goldbach-r59-rank6-correction-selected-offset-worker.js').read_text()
orgsrc=Path('goldbach-r94-minslice-original-replay.js').read_text()
pgsrc=Path('goldbach-r97-minslice-original-pergap.js').read_text()
assert native.replace('if(g<v){gaps++','if(g+1<v){gaps++')==orgsrc
def decode_src(s):
 m=re.search(r'\bchord=("(?:\\.|[^"\\])*")',s)
 return s[:m.start(1)]+'CHORD'+s[m.end(1):],json.loads(m.group(1))
w,c=decode_src(orgsrc);v,d=decode_src(pgsrc)
assert w==v
expected=c.replace('let Z=[[0n,0n]', 'let oldRows=[];let Z=[[0n,0n]').replace('let zz=signed(hl,hu,l,u);new6[0]+=zz[0];new6[1]+=zz[1];','let zz=signed(hl,hu,l,u);new6[0]+=zz[0];new6[1]+=zz[1];oldRows.push({hex,g,v,E:E.map(x=>x.slice()),oldPrice:[String(l),String(u)],oldSigned:zz.map(String)});').replace('return {gaps,maxE,counts,','return {oldRows,gaps,maxE,counts,')
assert d==expected

prior103=Path("r103-numeric/audit_minslice_7000_7500.json")
assert sha(prior103)=="318adfce3a34100e4b3aee906722fb35163c5cd489043b7c8e31630b90ee5fe5"
seen={(r["receipt"]["j"],z["hex"],z["g"],z["v"]) for r in load(base97)["new"]["rank6_minslice"]+load(base100)["new"]["rank6_minslice"]+load(prior103)["new"] for z in r["receipt"]["receipts"]};new=[]
def signed(hl,hu,p):
 z=[F(h*q,T) for h in (hl,hu) for q in p]
 return [min(z).__floor__(),max(z).__ceil__()]
def delta(rs,i):return sum(int(r['total'][i]) for r in rs)
for p in sorted(Path('r103-numeric').glob('minslice6-o7500-n1000-r103-s*.json')):
 if p.name.endswith('-original.json') or p.name.endswith('-pergap.json'):continue
 op=p.with_name(p.stem+'-original.json')
 pg=p.with_name(p.stem+'-pergap.json')
 if not op.exists() or not pg.exists():continue
 r,o=load(p),load(op)
 og=load(pg); assert {k:v for k,v in og.items() if k!='oldRows'}==o
 assert len(og['oldRows'])==len(r['receipts'])
 j=r['j'];lo,hi=r['sorted_row_interval']
 assert r['scope']==[1000,1112,16] and (lo,hi)==(7500,8500) and o['offset']==lo and o['limit']==hi-lo and o['j']==j and o['cut']==6
 f=Path('shards1000')/f'merged-s{j}.json';x=load(f)
 assert sha(f)==r['input_sha256'] and x['hist']==A['shards'][j]['hist']
 rows=sorted(x['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 b=[rr for rr in base if rr['receipt']['j']==j and rr['predicate']=='chord-E<=6' and rr['sorted_row_interval']==[5800,10800]]
 assert len(b)==1 and sha(b[0]['path'])==b[0]['sha256'] and load(b[0]['path'])==b[0]['receipt'] and b[0]['input_sha256']==r['input_sha256']
 # Reconstruct old booked 5000-row support, checking its exact digest.
 sp=hashlib.sha256();keys=[];booked=0
 for idx,row in enumerate(rows[5800:10800],5800):
  bits=bin(int(row[0],16))[2:];E=[]
  for z in re.finditer('1+|0+',bits):
   l=1000+len(bits)-z.end();u=1000+len(bits)-z.start();v=min(u,1112)
   if z[0][0]=='1':E.extend([[l,-1],[u,1]])
   elif E and len(E)<=6 and v>l:
    booked+=1
    sp.update(json.dumps([row[0],l,v,len(E)],separators=(',',':')).encode()+b'\n')
    if lo<=idx<hi and v-l>=2:keys.append((idx,row[0],l,v,tuple(map(tuple,E))))
 assert sp.hexdigest()==b[0]['support_sha256'] and booked==b[0]['receipt']['exactUsed']
 assert len(keys)==r['n']==len(r['receipts'])==o['exactUsed']
 sums=[0,0];oldsum=[0,0];strict=0
 for k,z,zz in zip(keys,r['receipts'],og['oldRows']):
  assert all(zz[k]==z[k] for k in ('hex','g','v','E','oldSigned')) and zz['oldPrice']==z['oldPrice'][:2]
  assert k==(z['idx'],z['hex'],z['g'],z['v'],tuple(map(tuple,z['E'])))
  key=(j,k[1],k[2],k[3])
  assert key not in seen and (j,k[1]) not in markkeys
  seen.add(key)
  assert z['m']==(z['g']+z['v'])//2
  pp=list(map(int,z['oldPrice']));a,c=[list(map(int,y)) for y in z['slices']]
  for i in (2,4):assert F(pp[i],pp[i+1])==F(a[i],a[i+1])+F(c[i],c[i+1])
  assert all(t[0]<=t[1] and t[4]>=0 and t[3]>0 and t[5]>0 for t in (pp,a,c))
  i=[max(pp[0],a[0]+c[0]),min(pp[1],a[1]+c[1])]
  assert i==list(map(int,z['intersect'])) and i[0]<=i[1]
  hx,el,eu,ol,ou=rows[z['idx']];hl,hu=int(el)-int(ou),int(eu)-int(ol)
  so=signed(hl,hu,pp[:2]);sn=signed(hl,hu,i)
  assert so==list(map(int,z['oldSigned'])) and sn==list(map(int,z['newSigned']))
  d=[sn[0]-so[0],so[1]-sn[1]]
  assert min(d)>=0 and d==list(map(int,z['delta']))
  strict+=any(d)
  for k0 in (0,1):sums[k0]+=d[k0];oldsum[k0]+=so[k0]
 assert strict==r['strict'] and sums==list(map(int,r['total'])) and oldsum==list(map(int,o['newSix']))
 new.append(dict(path=str(p),sha256=sha(p),receipt=r,predicate='chord-E<=6-minslice',sorted_row_interval=[lo,hi],input_sha256=r['input_sha256'],support_sha256=hashlib.sha256(json.dumps(keys,separators=(',',':')).encode()).hexdigest(),baseline_path=str(pg),baseline_sha256=sha(pg),baseline_receipt=og,original_path=str(op),original_sha256=sha(op),original_receipt=o,prior_path=b[0]['path'],prior_sha256=b[0]['sha256'],prior_support_sha256=b[0]['support_sha256'],incrementalLowerIncrease=str(sums[0]),incrementalUpperDecrease=str(sums[1]),n=r['n'],strict=strict,old_signed_sum=list(map(str,oldsum)),total=r['total']))
assert len(new)==16 and {r["receipt"]["j"] for r in new}==set(range(16))
print(json.dumps(dict(scope=[1000,1112,16],scale=str(T),r100sha256=sha(base100),new=new,total=[str(delta(new,i)) for i in (0,1)],n=sum(r['n'] for r in new),strict=sum(r['strict'] for r in new)),separators=(',',':')))
