import json,hashlib,re
from pathlib import Path
from fractions import Fraction as F
from functools import lru_cache
T=10**24
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
load=lambda p:json.loads(Path(p).read_text())
# R106 recovery: the actual merged shard files have been reconstructed from the
# immutable verified R61 archive families and match the original R67 hashes.
base100=Path("r100-compact-receipt-manifest.json")
base103=Path("r103-compact-receipt-manifest.json")
b67=Path("goldbach-r67-chord-audit.json")
assert sha(base100)=="02c90d276cd2a8bd55889c42586b6bbb3f81d7057a9b473d87219f6f9bf21d14"
assert sha(base103)=="3fae838a97bc00088cce7905dbf39b5511e70419652fe6ec05f758c5d4698d45"
assert sha(b67)=="3766e65f845e06cf91714923c1d848294c3da1e4e15d0739069b6473a06a2a64"
base=load(b67)["new"]
A=load("goldbach-r56-independent-audit.json")
c100,c103=load(base100),load(base103)
assert c100["scope"]==c103["scope"]==[1000,1112,16]
assert c100["selected"]==c103["baseSelected"]
assert c100["full_join_sha256"]==c103["r100sha256"]
assert c103["full_join_sha256"]=="2fa22188a5d1c637d787dcc5c94b5d8cec8de9feb62cb6430a998dbc0cabe279"
assert c103["selected"]==["-52878826504568555794667","3003371769121678376708"]
for c in (c100,c103):
 sums={k:[sum(int(z[t]) for z in rr) for t in ("incrementalLowerIncrease","incrementalUpperDecrease")] for k,rr in c["receipts"].items()}
 assert {k:list(map(str,v)) for k,v in sums.items()}==c["totalNew"]
 L,U=map(int,c["baseSelected"])
 assert [str(L+sum(x[0] for x in sums.values())),str(U-sum(x[1] for x in sums.values()))]==c["selected"]
# Check exact historical note pins and fixed sorted-window bounds. R73–R82
# marked keys belong to the original top-800 actual window; R85/R91/R94/R97
# then extend sorted windows through 4000. R94 trial minimum slice was unbooked;
# R97 first booked minimum slice occupies [6000,6300). R100 and R103 compact
# verified manifests give per-shard exact later scope and source input hash.
scopes={
 "fixed-even-raw-nested-mark-split-second-moment-r73-20270101.md":("9008ff441c1a25be9f4801fc52e6bad5b79177b95538e12a0080ba3da7edbd73","top800"),
 "fixed-even-raw-nested-mark-extension-r76-20270101.md":("c85d8ebc2a74c8773c6b9e296d17d3d5008dce96167371b5ae9cf0b1dc181822","top 300"),
 "fixed-even-raw-three-layer-exact-cubic-r79-20270101.md":("fea26a80b8b862d2412e39e3ac9347286a2ce5f973d74415cbdec2fb2be37cef","top500"),
 "fixed-even-raw-completed-mark-window-cubic-r82-20270102.md":("b464d93e87cf4f5a620330cbbbfe246dc49d63a1e29ca30717046ccd7191cede","sorted [0,800)"),
 "fixed-even-raw-second-mark-window-cubic-r85-20270102.md":("7824b0d3e782bf22fa98a8f181848963069a1ab596572a7d7f5717f93a989a83","[800,1600)"),
 "fixed-even-raw-third-mark-window-rank5-split-r91-20270102.md":("e53d5da6b227b406b3325e2ef9e36819e5cb854045c1ca17b7c1333df1fda489","[1600,2400)"),
 "fixed-even-raw-completed-short-chord-fourth-mark-window-r94-20270102.md":("966cb86f1f46984afb3983de7c8529cdd0be7cb867294e2cb5739f2ff2a5f046","[2400,3200)"),
 "r97-published-scope-note.md":("943542e24f0eeae39810d6e6a008ebee223eb83e70d45c4a3723bbf77052d647","[6000,6300)")}
for p,(h,tok) in scopes.items():
 p=Path("recovery")/p;assert sha(p)==h and tok in p.read_text()
assert "not booked here" in (Path("recovery")/"fixed-even-raw-completed-short-chord-fourth-mark-window-r94-20270102.md").read_text()
assert "[3200,4000)" in (Path("recovery")/"r97-published-scope-note.md").read_text()
byj={r["receipt"]["j"]:r for r in base if r["sorted_row_interval"]==[5800,10800]}
assert len(byj)==16
for j,b in byj.items():
 # Exact old R67 per-file receipt bytes, reconstructed from the published compact audit.
 assert hashlib.sha256(json.dumps(b["receipt"],separators=(",",":")).encode()+b"\n").hexdigest()==b["sha256"]
 assert b["predicate"]=="chord-E<=6"
 for c,mi,ma in ((c100,{(6300,6600),(6600,7000)},(4000,4800)),(c103,{(7000,7500),(7500,8500)},(4800,5600))):
  vr=[z for z in c["receipts"]["rank6_minslice"] if z["j"]==j]
  assert len(vr)==2 and {tuple(z["sorted_row_interval"]) for z in vr}==mi
  for z in vr:
   assert z["prior_sha256"]==b["sha256"] and z["prior_support_sha256"]==b["support_sha256"] and z["input_sha256"]==b["input_sha256"]
  vm=[z for z in c["receipts"]["rank6_marksplit"] if z["j"]==j]
  vt=[z for z in c["receipts"]["rank6_markthree"] if z["j"]==j]
  assert len(vm)==len(vt)==1 and tuple(vm[0]["sortedRowInterval"])==ma and vt[0]["sortedRowInterval"]==[800,1600]
  assert all(z["input_sha256"]==b["input_sha256"] for z in vm+vt)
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

seen=set();new=[]
def signed(hl,hu,p):
 z=[F(h*q,T) for h in (hl,hu) for q in p]
 return [min(z).__floor__(),max(z).__ceil__()]
def delta(rs,i):return sum(int(r['total'][i]) for r in rs)
for p in sorted(Path('r106-numeric').glob('minslice6-o*-n*-r106-s*.json')):
 if p.name.endswith('-original.json') or p.name.endswith('-pergap.json'):continue
 op=p.with_name(p.stem+'-original.json')
 pg=p.with_name(p.stem+'-pergap.json')
 if not op.exists() or not pg.exists():continue
 r,o=load(p),load(op)
 og=load(pg); assert {k:v for k,v in og.items() if k!='oldRows'}==o
 assert len(og['oldRows'])==len(r['receipts'])
 j=r['j'];lo,hi=r['sorted_row_interval']
 assert r['scope']==[1000,1112,16] and (lo,hi) in {(8500,9650),(9650,10800)} and o['offset']==lo and o['limit']==hi-lo and o['j']==j and o['cut']==6
 f=Path('shards1000')/f'merged-s{j}.json';x=load(f)
 assert sha(f)==r['input_sha256'] and x['hist']==A['shards'][j]['hist']
 rows=sorted(x['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 b=[rr for rr in base if rr['receipt']['j']==j and rr['predicate']=='chord-E<=6' and rr['sorted_row_interval']==[5800,10800]]
 assert len(b)==1 and b[0]['input_sha256']==r['input_sha256']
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
  assert key not in seen and k[0]>=8500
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
assert len(new)==32 and {(r["receipt"]["j"],tuple(r["sorted_row_interval"])) for r in new}=={(j,h) for j in range(16) for h in [(8500,9650),(9650,10800)]}
print(json.dumps(dict(scope=[1000,1112,16],scale=str(T),r103manifestsha256=sha(base103),r103fulljoinsha256=c103['full_join_sha256'],priorR67auditsha256=sha(b67),priorScopeNotes={k:v[0] for k,v in scopes.items()},new=new,total=[str(delta(new,i)) for i in (0,1)],n=sum(r['n'] for r in new),strict=sum(r['strict'] for r in new)),separators=(',',':')))
