# R115 native same-support exact replay

Base R112 full raw joined archive SHA256 65a3e8b08c4cc48dafabc37f029d899006fdd4a6aa1f6f8fa2d8602484e9e27e. The scratch reset; raw inputs were reconstructed from the exact existing R61 archived family pair and R106/R109/R112 private checkpoint chain. All 16 actual fused input SHA256 match the historical original R67 booked receipts and independent R56 histograms. No result was credited before this restoration.

The new actual historical rank-six E≤6 chord support is the original [20800,25800) window: nine R76 receipts and seven R79 repair receipts. Both public compressed source receipts were fully decoded and verified against their pinned original compressed and uncompressed SHA256. The compact exact historical excerpts are goldbach-r76-20800-extracted-chord-audit.json and goldbach-r79-20800-extracted-chord-audit.json. To independently reconstruct these, retrieve the original pinned public files scripts/goldbach-r76-corrections/goldbach-r76-final-joined.json.gz and scripts/goldbach-r79-corrections/goldbach-r79-final-joined.json.gz from repository ref 40894fc355f98217223b4dd087d009faffc40369, then run python r115-numeric/extract_historical_chords115.py 76 <r76-gzip> and the analogous 79 command. The extractor checks both original compressed and decompressed hashes before selecting exact historical receipts. All inherited source hashes and exact earlier selected base archives are in the compact manifest.

New joint min×complementary-ANY partition actual fresh windows [20800,20900) are disjoint from ordinary minimum-slice windows [20900,21900),[21900,22800) and marked windows [22800,23800),[23800,24800),[24800,25800). Only completed receipts in the final frozen path lists receive credit. See JOINT-METHOD.md for the exact four-cell proof and no-double-credit formula.

## Commands

Run from the restored goldbach-r54-replay directory, retaining original actual shards, previous full joined archives, compact manifests, historical scope notes and frozen lists.
```sh
mkdir -p r115-numeric
python - <<'PY'
import json,subprocess,os,re,pathlib
for p in json.load(open('r115-numeric/minslice-frozen-paths.json')):
 o,n,j=map(int,re.search(r'minslice6-o(\d+)-n(\d+)-r115-s(\d+)',p).groups())
 path=pathlib.Path(p)
 with path.open('w') as f:subprocess.run(['node','goldbach-r97-minslice-worker.js',str(j),str(o),str(n)],stdout=f,check=True)
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),MODE='rank6',LIMIT=str(n),OFFSET=str(o),CUT='6')
 for suffix,worker in [('pergap','goldbach-r97-minslice-original-pergap.js'),('original','goldbach-r94-minslice-original-replay.js')]:
  with path.with_name(path.stem+'-'+suffix+'.json').open('w') as f:subprocess.run(['node',worker],stdout=f,env=env,check=True)
for p in json.load(open('r115-numeric/marksplit-frozen-paths.json')):
 o,n,j=map(int,re.search(r'marksplit6-o(\d+)-n(\d+)-r115-s(\d+)',p).groups())
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),ROW_OFFSET=str(o),ROW_WINDOW=str(n),LIMIT=str(n))
 with open(p,'w') as f:subprocess.run(['node','goldbach-r82-marksplit-window.js'],stdout=f,env=env,check=True)
for p in json.load(open('r115-numeric/joint-frozen-paths.json')):
 o,n,j=map(int,re.search(r'joint6-o(\d+)-n(\d+)-r115-s(\d+)',p).groups())
 path=pathlib.Path(p)
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),ROW_OFFSET=str(o),ROW_WINDOW=str(n),LIMIT=str(n))
 with path.open('w') as f:subprocess.run(['node','r115-numeric/joint-moment115.js'],stdout=f,env=env,check=True)
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),MODE='rank6',LIMIT=str(n),OFFSET=str(o),CUT='6')
 for suffix,worker in [('pergap','goldbach-r97-minslice-original-pergap.js'),('original','goldbach-r94-minslice-original-replay.js')]:
  with path.with_name(path.stem+'-'+suffix+'.json').open('w') as f:subprocess.run(['node',worker],stdout=f,env=env,check=True)
PY
python r115-numeric/audit_minslice115.py >r115-numeric/audit_minslice115.json
python r115-numeric/audit_marks115.py >r115-numeric/audit_marks115.json
python r115-numeric/audit_joint115.py >r115-numeric/audit_joint115.json
python r115-numeric/join_r115.py
python r115-numeric/compact_receipt115.py
```

All historical original chord receipts are reconstructed to their exact original JSON bytes and hashes. Every source shard is byte-identical to the historical actual input. Independent audit checks the prior entire booked sorted support hash/count, exact native baseline, old actual key exclusion, rational moment partition and directed interval arithmetic. Joint direct volume checks independently sample full/high moments for all three minimum intervals and exact low complementary differences. The joint extra gain over intersection of both separate one-partition prices is informational only, already included in its old-native-to-joint improvement. No enlarged support union, other source bank, unconditional reserve, or strong Goldbach conclusion.
