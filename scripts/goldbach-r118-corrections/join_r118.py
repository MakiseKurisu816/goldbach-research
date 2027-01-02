import pathlib,json,hashlib,gzip
P=pathlib.Path("r118-numeric")
sha=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p:json.loads(pathlib.Path(p).read_text())
base=pathlib.Path("r115-numeric/goldbach-r115-final-joined.json");b=read(base)
assert sha(base)=="953d4c07a5ada796b69f426ba39c3171e564742710ae832f3c30c77fe6ae34b4"
a=read(P/"audit_marks118.json");c=read(P/"audit_joint118.json")
assert all(x["scope"]==[1000,1112,16] and x["r115fulljoinsha256"]==sha(base) for x in (a,c))
for x,f in ((a,"marksplit"),(c,"joint")):
 assert sorted(r["path"] for r in x["new"])==read(P/(f+"-frozen-paths.json"))
new={"rank6_marksplit":a["new"],"rank6_joint_partition":c["new"]}
oldkeys={(r["receipt"]["j"],z["hex"]) for rr in b["new"].values() for r in rr for z in r["receipt"].get("receipts",r["receipt"].get("selected",[]))}
seen=set()
for k,v in new.items():
 for r in v:
  assert sha(r["path"])==r["sha256"] and read(r["path"])==r["receipt"]
  assert sha(r["baseline_path"])==r["baseline_sha256"] and sha(r["original_path"])==r["original_sha256"]
  d=r["receipt"];j=d["j"]
  if k=="rank6_marksplit":assert d["sortedRowInterval"]==[24800,25800] and 6<=j<=15
  else:assert d["sortedRowInterval"]==[25800,26100]
  for z in d["selected"]:
   key=(j,z["hex"]);assert key not in seen and key not in oldkeys;seen.add(key)
   if k=="rank6_joint_partition":assert 25800<=z["idx"]<26100
assert len(seen)==a["rows"]+c["rows"]
total={k:[sum(int(r[t]) for r in rr) for t in ("incrementalLowerIncrease","incrementalUpperDecrease")] for k,rr in new.items()}
assert total["rank6_marksplit"]==list(map(int,a["total"])) and total["rank6_joint_partition"]==list(map(int,c["total"]))
extra=[sum(int(r[t]) for r in c["new"]) for t in ("extraLowerIncrease","extraUpperDecrease")]
assert extra==list(map(int,c["extraTotal"]))
assert all(extra[i]<=total["rank6_joint_partition"][i] for i in (0,1))
L,U=map(int,b["selected"]);L+=sum(v[0] for v in total.values());U-=sum(v[1] for v in total.values());assert L<=U
o={"scope":[1000,1112,16],"scale":str(10**24),"baseR115FullJoinSHA256":sha(base),"baseSelected":b["selected"],"historicalR79ExtractSHA256":sha("goldbach-r79-25800-extracted-chord-audit.json"),"historicalR82ExtractSHA256":sha("goldbach-r82-25800-extracted-chord-audit.json"),"auditSHA256":{p.name:sha(p) for p in (P/"audit_marks118.json",P/"audit_joint118.json")},"frozenSHA256":{p.name:sha(p) for p in (P/"marksplit-frozen-paths.json",P/"joint-frozen-paths.json")},"directAudit":{k:a[k] for k in ("checked_exact_layer_volumes","direct_receipts_sha256")},"jointDirectAudit":{k:c[k] for k in ("checked_exact_layer_volumes","direct_receipts_sha256","strict","strictExtra")},"jointExtraVsSeparateNotAdditional":list(map(str,extra)),"new":new,"totalNew":{k:list(map(str,v)) for k,v in total.items()},"selected":[str(L),str(U)]}
data=(json.dumps(o,separators=(",",":"))+"\n").encode();z=gzip.compress(data,mtime=0)
(P/"goldbach-r118-final-joined.json").write_bytes(data);(P/"goldbach-r118-final-joined.json.gz").write_bytes(z)
print(total,extra,o["selected"],len(data),len(z),hashlib.sha256(data).hexdigest(),hashlib.sha256(z).hexdigest())
