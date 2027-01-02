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
# R109 same-support base: the full private R106 receipt, not any other union.
p106=Path("r106-numeric/goldbach-r106-final-joined.json")
assert sha(p106)=="2e52a79c6c0fbc67066222b7305d0b3473eae56007ce338d6b5f209b764e8134"
b106=load(p106)
assert b106["scope"]==[1000,1112,16] and b106["baseSelected"]==c103["selected"]
assert b106["baseR103FullJoinSHA256"]==c103["full_join_sha256"]
tot106={k:[sum(int(r[t]) for r in v) for t in ("incrementalLowerIncrease","incrementalUpperDecrease")] for k,v in b106["new"].items()}
assert {k:list(map(str,v)) for k,v in tot106.items()}==b106["totalNew"]
L,U=map(int,b106["baseSelected"])
assert [str(L+sum(x[0] for x in tot106.values())),str(U-sum(x[1] for x in tot106.values()))]==b106["selected"]==["-52868254705122195134029","2990412851343406210373"]
for j,b in byj.items():
 m=[r for r in b106["new"]["rank6_minslice"] if r["receipt"]["j"]==j]
 a=[r for r in b106["new"]["rank6_marksplit"] if r["receipt"]["j"]==j]
 assert len(m)==len(a)==2
 assert {tuple(r["receipt"]["sorted_row_interval"]) for r in m}=={(8500,9650),(9650,10800)}
 assert {tuple(r["receipt"]["sortedRowInterval"]) for r in a}=={(5600,5800),(5800,6000)}
 assert all(r["input_sha256"]==b["input_sha256"] for r in m+a)
 assert all(r["prior_sha256"]==b["sha256"] and r["prior_support_sha256"]==b["support_sha256"] for r in m)
# The entire next booked chord support is in 15 R70 receipts and the R73 repair.
p70=Path("goldbach-r70-chord-audit.json");p73=Path("goldbach-r73-chord-audit.json")
assert sha(p70)=="29bf02f646c03bc790f0bfbe6a8934dc65053fb7c35d1185b4ea84705c32e09a"
assert sha(p73)=="2aeb430fe340e234f9bb0355d2676067d7b0d7a27158b6bf0d82a9122b5cbf80"
nextbase=[r for rr in (load(p70)["new"],load(p73)["new"]) for r in rr if r["sorted_row_interval"]==[10800,15800] and r["predicate"]=="chord-E<=6"]
nextj={r["receipt"]["j"]:r for r in nextbase};assert len(nextj)==len(nextbase)==16
for j,r in nextj.items():
 assert r["input_sha256"]==byj[j]["input_sha256"]
 assert hashlib.sha256(json.dumps(r["receipt"],separators=(",",":")).encode()+b"\n").hexdigest()==r["sha256"]
# R112 exact same-support base: full R109 archive, verify directed endpoints.
p109=Path("r109-numeric/goldbach-r109-final-joined.json")
assert sha(p109)=="8cb6b47fac3b559555832fcc3aaacfd45c4f57f57a6fe9677fd778a8a08eceff"
b109=load(p109)
assert b109["scope"]==[1000,1112,16] and b109["baseSelected"]==b106["selected"]
assert b109["baseR106FullJoinSHA256"]==sha(p106)
tot109={k:[sum(int(r[t]) for r in v) for t in ("incrementalLowerIncrease","incrementalUpperDecrease")] for k,v in b109["new"].items()}
assert {k:list(map(str,v)) for k,v in tot109.items()}==b109["totalNew"]
L,U=map(int,b109["baseSelected"]);assert [str(L+sum(x[0] for x in tot109.values())),str(U-sum(x[1] for x in tot109.values()))]==b109["selected"]==["-52855905701510990461883","2973662984759073884536"]
old109=set();frozen109_mark=set()
for k,v in b109["new"].items():
 for r in v:
  c=r["receipt"];j=c["j"];assert r["input_sha256"]==nextj[j]["input_sha256"]
  if k=="rank6_minslice":
   assert tuple(c["sorted_row_interval"]) in {(10800,11800),(11800,12800)}
   assert r["prior_sha256"]==nextj[j]["sha256"] and r["prior_support_sha256"]==nextj[j]["support_sha256"]
   old109.update((j,z["hex"]) for z in c["receipts"])
  else:
   assert tuple(c["sortedRowInterval"]) in {(12800,13800),(13800,14800),(14800,15800)}
   assert r["prior_chord_sha256"]==nextj[j]["sha256"]
   old109.update((j,z["hex"]) for z in c["selected"])
   frozen109_mark.add((j,*c["sortedRowInterval"]))
assert len(b109["new"]["rank6_minslice"])==32 and len(frozen109_mark)==36
assert {j for j,l,h in frozen109_mark if (l,h)==(14800,15800)}=={0,1,2,3}
# R73 covered 12 of the next historical chord windows; R76 repaired the other 4.
# R76 full public gzip was decoded under CRC32 and uncompressed SHA checks;
# retain just its four exact old receipts and their source digest.
p76=Path("goldbach-r76-extracted-chord-audit.json")
assert sha(p76)=="356837dfb830d1df2976c2ef6c71a02c3d6f0e705aec1bdbde0e7d4036a45c77"
b76=load(p76)
assert b76["scope"]==[1000,1112,16]
assert b76["originalSha256"]=="fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b"
assert b76["originalGzipSha256"]=="8ec0505b63b1a0f703bc5abada2f41bdebd73509c0630cae0efe5bcd12b861f8"
next112base=[r for rr in (load(p73)["new"],b76["new"]) for r in rr if r["sorted_row_interval"]==[15800,20800] and r["predicate"]=="chord-E<=6"]
next112j={r["receipt"]["j"]:r for r in next112base};assert len(next112base)==len(next112j)==16
assert {r["receipt"]["j"] for r in b76["new"]}=={8,12,14,15}
for j,r in next112j.items():
 assert r["input_sha256"]==byj[j]["input_sha256"]
 assert hashlib.sha256(json.dumps(r["receipt"],separators=(",",":")).encode()+b"\n").hexdigest()==r["sha256"]
# R115 exact same-support base R112 full archive.
p112=Path("r112-numeric/goldbach-r112-final-joined.json")
assert sha(p112)=="65a3e8b08c4cc48dafabc37f029d899006fdd4a6aa1f6f8fa2d8602484e9e27e"
b112=load(p112)
assert b112["scope"]==[1000,1112,16] and b112["baseSelected"]==b109["selected"] and b112["baseR109FullJoinSHA256"]==sha(p109)
tot112={k:[sum(int(r[t]) for r in v) for t in ("incrementalLowerIncrease","incrementalUpperDecrease")] for k,v in b112["new"].items()}
assert {k:list(map(str,v)) for k,v in tot112.items()}==b112["totalNew"]
L,U=map(int,b112["baseSelected"]);assert [str(L+sum(x[0] for x in tot112.values())),str(U-sum(x[1] for x in tot112.values()))]==b112["selected"]==["-52846816343216853788203","2961619203457399938921"]
old112=set();frozen112=set()
for k,v in b112["new"].items():
 for r in v:
  c=r["receipt"];j=c["j"];assert r["input_sha256"]==next112j[j]["input_sha256"]
  if k=="rank6_minslice":
   assert tuple(c["sorted_row_interval"]) in {(15800,16800),(16800,17800)}
   assert r["prior_sha256"]==next112j[j]["sha256"] and r["prior_support_sha256"]==next112j[j]["support_sha256"]
   old112.update((j,z["hex"]) for z in c["receipts"])
  else:
   lo,hi=c["sortedRowInterval"];assert (lo,hi) in {(14800,15800),(17800,18800),(18800,19800),(19800,20800)}
   assert r["prior_chord_sha256"]==(nextj[j] if lo==14800 else next112j[j])["sha256"]
   old112.update((j,z["hex"]) for z in c["selected"]);frozen112.add((j,lo,hi))
assert len(b112["new"]["rank6_minslice"])==32 and len(frozen112)==60
assert {j for j,l,h in frozen112 if (l,h)==(14800,15800)}==set(range(4,16))
# Old [20800,25800) exact chord support: R76 9 shards + R79 7 repairs.
p76b=Path("goldbach-r76-20800-extracted-chord-audit.json")
p79b=Path("goldbach-r79-20800-extracted-chord-audit.json")
assert sha(p76b)=="916c5ec26a933e2daf1b106218cae70fc7c53f3701560246cfb0b5ec0d549cf8"
assert sha(p79b)=="0b074e7af1649444af7bd591dd317a6428950b396f5f8384b07e712964ee6b0c"
c76b,c79b=load(p76b),load(p79b)
assert c76b["originalSha256"]=="fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b"
assert c76b["originalGzipSha256"]=="8ec0505b63b1a0f703bc5abada2f41bdebd73509c0630cae0efe5bcd12b861f8"
assert c79b["originalSha256"]=="35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac"
assert c79b["originalGzipSha256"]=="62e49ddea97941a411aaa5bb778c42c801c16caeb845b72aabd109df6e4edfb0"
next115base=c76b["new"]+c79b["new"];next115j={r["receipt"]["j"]:r for r in next115base}
assert len(next115j)==len(next115base)==16
assert {r["receipt"]["j"] for r in c76b["new"]}=={0,1,2,3,4,5,6,7,9}
assert {r["receipt"]["j"] for r in c79b["new"]}=={8,10,11,12,13,14,15}
for j,r in next115j.items():
 assert r["predicate"]=="chord-E<=6" and r["sorted_row_interval"]==[20800,25800] and r["input_sha256"]==byj[j]["input_sha256"]
 assert hashlib.sha256(json.dumps(r["receipt"],separators=(",",":")).encode()+b"\n").hexdigest()==r["sha256"]
# Every native/repricing source is identical to the prior independently audited R100 manifest.
for name in ("goldbach-r59-rank6-correction-selected-offset-worker.js","goldbach-r97-minslice-worker.js","goldbach-r97-minslice-original-pergap.js","goldbach-r94-minslice-original-replay.js"):
 assert sha(name)==c100["scripts_sha256"][name]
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
frozen=load('r115-numeric/minslice-frozen-paths.json')
assert frozen==sorted(set(frozen)) and frozen
for p in map(Path,frozen):
 if p.name.endswith('-original.json') or p.name.endswith('-pergap.json'):continue
 op=p.with_name(p.stem+'-original.json')
 pg=p.with_name(p.stem+'-pergap.json')
 assert op.exists() and pg.exists()
 r,o=load(p),load(op)
 og=load(pg); assert {k:v for k,v in og.items() if k!='oldRows'}==o
 assert len(og['oldRows'])==len(r['receipts'])
 j=r['j'];lo,hi=r['sorted_row_interval']
 assert r['scope']==[1000,1112,16] and (lo,hi) in {(20900,21900),(21900,22800)} and o['offset']==lo and o['limit']==hi-lo and o['j']==j and o['cut']==6
 f=Path('shards1000')/f'merged-s{j}.json';x=load(f)
 assert sha(f)==r['input_sha256'] and x['hist']==A['shards'][j]['hist']
 rows=sorted(x['rows'],key=lambda r:(-abs(int(r[2])-int(r[3])),r[0]))
 b=[next115j[j]]
 assert len(b)==1 and b[0]['input_sha256']==r['input_sha256']
 # Reconstruct old booked 5000-row support, checking its exact digest.
 sp=hashlib.sha256();keys=[];booked=0
 for idx,row in enumerate(rows[20800:25800],20800):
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
  assert key not in seen and 20900<=k[0]<22800 and key[:2] not in old109 and key[:2] not in old112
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
assert len(new)==len(frozen) and [r["path"] for r in new]==frozen and len({(r["receipt"]["j"],tuple(r["sorted_row_interval"])) for r in new})==len(new)
print(json.dumps(dict(scope=[1000,1112,16],scale=str(T),r112fulljoinsha256=sha(p112),priorR76extractsha256=sha(p76b),priorR79extractsha256=sha(p79b),priorScopeNotes={k:v[0] for k,v in scopes.items()},new=new,total=[str(delta(new,i)) for i in (0,1)],n=sum(r['n'] for r in new),strict=sum(r['strict'] for r in new)),separators=(',',':')))
