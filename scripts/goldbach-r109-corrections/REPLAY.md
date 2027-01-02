# R109 exact same-support reprise

This is a correction to the **R106 same-support selected interval** (base raw full archive SHA256 2e52a79c6c0fbc67066222b7305d0b3473eae56007ce338d6b5f209b764e8134), not an enlarged union. Actual BASE=1000, END=1112, 16 shards, directed integer Q=10^24. The R106 full raw archive persisted. R109 uses the original booked [10800,15800) chord interval; all 15 R70 original receipts and the R73 shard12 repair are verified against R67 original input hashes on every shard. No new support is introduced.

## Inputs and exact reproducibility

Use the R106 exact recovered replay directory (as described in R106 REPLAY.md), the R106 full joined decompressed JSON, public pinned compact manifests and historical note files, and the new historical `goldbach-r70-chord-audit.json` and `goldbach-r73-chord-audit.json` copied from the repository's pinned reference 3484396. The expected precise hashes of all scripts and historical input files are in `r109-compact-receipt-manifest.json`. The same exact native worker scripts were reused.

The eligible R109 minimum-slice windows are [10800,11800) and [11800,12800). The additional marked windows are [12800,13800), [13800,14800), [14800,15800), entirely disjoint both from R109 minimum slices and all earlier booked minimum-slice and mark windows. Only the explicitly frozen completed/audited receipts in the two provided frozen path lists receive credit. Reproduce precisely those receipts from the baseline; do not append later worker outputs into this ledger.

Run from the same `goldbach-r54-replay` working directory:
```sh
mkdir -p r109-numeric
python - <<'PY'
import json,subprocess,os,re,pathlib
for p in json.load(open('r109-numeric/minslice-frozen-paths.json')):
 o,n,j=map(int,re.search(r'minslice6-o(\d+)-n(\d+)-r109-s(\d+)',p).groups())
 path=pathlib.Path(p)
 with path.open('w') as f:subprocess.run(['node','goldbach-r97-minslice-worker.js',str(j),str(o),str(n)],stdout=f,check=True)
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),MODE='rank6',LIMIT=str(n),OFFSET=str(o),CUT='6')
 for suffix,worker in [('pergap','goldbach-r97-minslice-original-pergap.js'),('original','goldbach-r94-minslice-original-replay.js')]:
  with path.with_name(path.stem+'-'+suffix+'.json').open('w') as f:subprocess.run(['node',worker],stdout=f,env=env,check=True)
for p in json.load(open('r109-numeric/marksplit-frozen-paths.json')):
 o,n,j=map(int,re.search(r'marksplit6-o(\d+)-n(\d+)-r109-s(\d+)',p).groups())
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),ROW_OFFSET=str(o),ROW_WINDOW=str(n),LIMIT=str(n))
 with open(p,'w') as f:subprocess.run(['node','goldbach-r82-marksplit-window.js'],stdout=f,env=env,check=True)
PY
python r109-numeric/audit_minslice109.py >r109-numeric/audit_minslice109.json
python r109-numeric/audit_marks109.py >r109-numeric/audit_marks109.json
python r109-numeric/join_r109.py
python r109-numeric/compact_receipt109.py
```

Minimum-slice audit reconstructs exact original R70/R73 full booked [10800,15800) sorted eligible support digest and count, and checks the original receipt's reconstructed exact JSON bytes against its published hash. Native old per-gap tariff is independently replayed and compared to the old interval in each receipt, with exact additive rational moment and signed endpoint arithmetic. New marks use the unchanged native original chord reference, compare prior price per row and check complementary exact moments, full old support, and directed interval arithmetic; independent direct inclusion-exclusion volumes are sampled. Exact base R106 endpoints are independently rejoined from the pinned old R106 receipts. The join checks actual new keys against all R106 raw keys and against the other R109 scope. Earlier R73–R103 historical scope proof and identical input hashes are validated by the inherited R106 checked prefix. The audit is confined to the previous selected raw support and does not prove unconditional Goldbach or change the reserve.
