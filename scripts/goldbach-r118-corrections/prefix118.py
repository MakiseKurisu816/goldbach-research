from pathlib import Path
prefix=Path("r115-numeric/audit_minslice115.py").read_text().split("# Check the native replay")[0]
exec(compile(prefix,"r115-prefix","exec"))
p115=Path("r115-numeric/goldbach-r115-final-joined.json")
assert sha(p115)=="953d4c07a5ada796b69f426ba39c3171e564742710ae832f3c30c77fe6ae34b4"
b115=load(p115)
assert b115["scope"]==[1000,1112,16] and b115["baseSelected"]==b112["selected"] and b115["baseR112FullJoinSHA256"]==sha(p112)
tot115={k:[sum(int(r[t]) for r in v) for t in ("incrementalLowerIncrease","incrementalUpperDecrease")] for k,v in b115["new"].items()}
assert {k:list(map(str,v)) for k,v in tot115.items()}==b115["totalNew"]
L,U=map(int,b115["baseSelected"]);assert [str(L+sum(x[0] for x in tot115.values())),str(U-sum(x[1] for x in tot115.values()))]==b115["selected"]==["-52836772074762552462435","2953289328277256028641"]
old115=set();frozen115=set()
for k,v in b115["new"].items():
 for r in v:
  c=r["receipt"];j=c["j"];assert r["input_sha256"]==next115j[j]["input_sha256"]
  if k=="rank6_minslice":
   assert tuple(c["sorted_row_interval"]) in {(20900,21900),(21900,22800)}
   assert r["prior_sha256"]==next115j[j]["sha256"] and r["prior_support_sha256"]==next115j[j]["support_sha256"]
   old115.update((j,z["hex"]) for z in c["receipts"])
  else:
   lo,hi=c["sortedRowInterval"]
   assert (lo,hi) in ({(22800,23800),(23800,24800),(24800,25800)} if k=="rank6_marksplit" else {(20800,20900)})
   assert r["prior_chord_sha256"]==next115j[j]["sha256"]
   old115.update((j,z["hex"]) for z in c["selected"])
   if k=="rank6_marksplit":frozen115.add((j,lo,hi))
assert len(frozen115)==38
assert {j for j,l,h in frozen115 if (l,h)==(24800,25800)}==set(range(6))
f115=Path("r115-numeric/marksplit-frozen-paths.json")
assert sha(f115)=="d9986407db436971a4676c74074f5f9384debc3e8f030ec3e6ab93f0b8399410"
assert sorted(r["path"] for r in b115["new"]["rank6_marksplit"])==load(f115)
# Historical native exact chord support from R79/R82 fully hash-verified public archives.
p79c=Path("goldbach-r79-25800-extracted-chord-audit.json");p82c=Path("goldbach-r82-25800-extracted-chord-audit.json")
assert sha(p79c)=="60f2c513e11e32045e317f97773dc54fb0d3cc388a0cd0cb06e09ff694648dbb"
assert sha(p82c)=="5ae0904a8cee6baf9437f75eba507101b99da95672f11d239acb06c888eecccd"
c79c,c82c=load(p79c),load(p82c)
assert c79c["originalSha256"]=="35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac"
assert c79c["originalGzipSha256"]=="62e49ddea97941a411aaa5bb778c42c801c16caeb845b72aabd109df6e4edfb0"
assert c82c["originalSha256"]=="6396733bacc7656a34f4483c8b66c34ff4030a9bc03da631a5c0e8cb87471965"
assert c82c["originalGzipSha256"]=="31367559d1cd6d76ef8154eda17a7a0ca2922ea64bd68f0944c709611b71ac9e"
assert {r["receipt"]["j"] for r in c79c["new"]}=={0,1,2,3,4,5,6,7,11}
assert {r["receipt"]["j"] for r in c82c["new"]}=={8,9,10,12,13,14,15}
next118base=c79c["new"]+c82c["new"];next118j={r["receipt"]["j"]:r for r in next118base}
assert len(next118base)==len(next118j)==16
for j,r in next118j.items():
 assert r["predicate"]=="chord-E<=6" and r["sorted_row_interval"]==[25800,30800] and r["input_sha256"]==byj[j]["input_sha256"]
 assert hashlib.sha256(json.dumps(r["receipt"],separators=(",",":")).encode()+b"\n").hexdigest()==r["sha256"]
