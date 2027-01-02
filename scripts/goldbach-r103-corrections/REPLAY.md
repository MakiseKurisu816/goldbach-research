# R103 exact same-support replay

This is an incremental correction to the R100 **selected raw interval** only (not an enlarged source union), using actual BASE=1000, END=1112, 16 shards and directed integer units Q=10^24. No unconditional reserve improvement or literal prime-prime proof follows.

Run from the R100 replay working directory with prior joined receipts and original actual shard files. Preserve all old files, place R103 scripts under `r103-numeric/` and check the manifest's prior and source SHA256 maps.

```sh
mkdir -p r103-numeric
for j in $(seq 0 15); do
  for spec in 7000:500 7500:1000; do
    o=${spec%:*}; n=${spec#*:}; p=r103-numeric/minslice6-o${o}-n${n}-r103-s${j}
    node goldbach-r97-minslice-worker.js "$j" "$o" "$n" >"$p.json"
    OUT_DIR=shards1000 SHARD=$j MODE=rank6 CUT=6 LIMIT=$n OFFSET=$o node goldbach-r97-minslice-original-pergap.js >"$p-pergap.json"
    OUT_DIR=shards1000 SHARD=$j MODE=rank6 CUT=6 LIMIT=$n OFFSET=$o node goldbach-r94-minslice-original-replay.js >"$p-original.json"
  done
  OUT_DIR=shards1000 SHARD=$j ROW_OFFSET=4800 ROW_WINDOW=800 LIMIT=800 node goldbach-r82-marksplit-window.js >"r103-numeric/marksplit6-o4800-n800-r103-s$j.json"
  OUT_DIR=shards1000 SHARD=$j OFFSET=500 LIMIT=200 node goldbach-r94-mark-three-offset.js >"r103-numeric/markthree6-o500-n200-r103-s$j.json"
done
python r103-numeric/audit_minslice103.py >r103-numeric/audit_minslice_7000_7500.json
# Both minimum-slice windows are complete and included.
python r103-numeric/audit_minslice103b.py >r103-numeric/audit_minslice_7500_8500.json
python r103-numeric/audit_marks103.py >r103-numeric/audit_marks103.json
python r103-numeric/audit_marks103_direct.py >r103-numeric/audit_marks103_direct.json
# All 46 cubic corrections: [800,1800) all16, [1800,2800) all16, [2800,3800) shards 0–13.
# Use the exact frozen path set in the final manifest.
python - <<'PY'
import json,subprocess,os,pathlib,re
for p in json.load(open('r103-numeric/exactcubic-frozen-paths.json')):
 n,o,j=map(int,re.search(r'exactcubic-6-(\d+)-o(\d+)-r103-s(\d+)',p).groups())
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),MODE='rank6',LIMIT=str(n),OFFSET=str(o),CUT='6')
 with open(p,'w') as f:subprocess.run(['node','goldbach-r79-rank6-exact-cubic-chord-worker.js'],stdout=f,env=env,check=True)
PY
python r103-numeric/audit_cubic103.py >r103-numeric/audit_cubic103.json
python r103-numeric/join_r103.py
python r103-numeric/compact_receipt103.py
```

All workers are unchanged. The independent minimum-slice audit reconstructs each actual historical R67 booked support digest, checks the native old tariff separately at each gap and independently checks directed arithmetic and exact additive rational moments. Nested-mark split and three-layer audits compare the old native chord price and previously priced two-layer value respectively; earlier receipt keys are excluded, all original gap counts reconstructed, and direct inclusion–exclusion volumes checked. Cubic replacements are only on exact prior booked R67/R70 linear or R76/R79 second-moment intervals, excluding previous exact-cubic intervals (including shards 14 and 15 at [2800,3800)), with historical support digest, same signed old/new coefficient, exact used count, directed containment and exact increment checked. E>6 cubic gaps are disjoint from E<=6 minimum-slice/marks. The final joined interval adds only new lower increases and subtracts only new upper decreases from R100.
