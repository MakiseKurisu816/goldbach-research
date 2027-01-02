# R112 exact same-support replay

The full R109 same-support selected raw ledger is the sole base, exact uncompressed SHA256 8cb6b47fac3b559555832fcc3aaacfd45c4f57f57a6fe9677fd778a8a08eceff. This is not an enlarged selected source union. BASE=1000, END=1112, 16 shards, Q=10^24. The actual R106/R109 replay input workspace persisted.

## Pinned historical source

The final twelve R109 late [14800,15800) mark workers (shards 4–15) were previously unbooked. The four R109 frozen shards 0–3 are explicitly excluded. Their native baseline is the original R70/R73 [10800,15800) chord receipt. 

New [15800,20800) chord support was historically booked in twelve R73 compact audit receipts and four missing shards repaired in R76 (8,12,14,15). Use the pinned R73 old compact and the extracted `goldbach-r76-extracted-chord-audit.json` SHA256 356837dfb830d1df2976c2ef6c71a02c3d6f0e705aec1bdbde0e7d4036a45c77. To reconstruct the latter, obtain the public pinned R76 gzip at `scripts/goldbach-r76-corrections/goldbach-r76-final-joined.json.gz` from repository ref 1c09ad85 and run `python r112-numeric/extract_r76_chords.py <pinned-gzip-path>`. Its original gzip SHA256 8ec0505b63b1a0f703bc5abada2f41bdebd73509c0630cae0efe5bcd12b861f8 and decompressed SHA256 fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b were verified before extracting the four original receipts. All 16 input SHA256 match the original reconstructed R67 actual input hashes; each historical R73/R76 receipt's exact JSON bytes are rehashed against its published receipt digest.

New minimum slices occupy portions of [15800,17800); new marked scopes occupy portions of [17800,20800), not previously repriced. Only the exact final frozen completed receipt paths are credited. Input and source hashes in the compact manifest refer to the original replay workspace and prior exact full R106/R109 receipts.

## Exact frozen reproduction

Run from the existing replay directory, preserve historical input files, and put these scripts and frozen lists under `r112-numeric/`.
```sh
mkdir -p r112-numeric r109-numeric
python - <<'PY'
import json,subprocess,os,re,pathlib
for p in json.load(open('r112-numeric/minslice-frozen-paths.json')):
 o,n,j=map(int,re.search(r'minslice6-o(\d+)-n(\d+)-r112-s(\d+)',p).groups())
 path=pathlib.Path(p)
 with path.open('w') as f:subprocess.run(['node','goldbach-r97-minslice-worker.js',str(j),str(o),str(n)],stdout=f,check=True)
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),MODE='rank6',LIMIT=str(n),OFFSET=str(o),CUT='6')
 for suffix,worker in [('pergap','goldbach-r97-minslice-original-pergap.js'),('original','goldbach-r94-minslice-original-replay.js')]:
  with path.with_name(path.stem+'-'+suffix+'.json').open('w') as f:subprocess.run(['node',worker],stdout=f,env=env,check=True)
for p in json.load(open('r112-numeric/marksplit-frozen-paths.json')):
 o,n,j=map(int,re.search(r'marksplit6-o(\d+)-n(\d+)-r(?:109|112)-s(\d+)',p).groups())
 env=dict(os.environ,OUT_DIR='shards1000',SHARD=str(j),ROW_OFFSET=str(o),ROW_WINDOW=str(n),LIMIT=str(n))
 with open(p,'w') as f:subprocess.run(['node','goldbach-r82-marksplit-window.js'],stdout=f,env=env,check=True)
PY
python r112-numeric/audit_minslice112.py >r112-numeric/audit_minslice112.json
python r112-numeric/audit_marks112.py >r112-numeric/audit_marks112.json
python r112-numeric/join_r112.py
python r112-numeric/compact_receipt112.py
```

The independent audit reconstructs original whole booked sorted support hashes and counts, compares exact native historical per-gap original price and aggregate replay, checks exact additive rational moments and directed signed interval containment, and excludes all prior R109 actual keys and sorted scopes. Marked windows use unchanged original worker's per-row native chord reference, exact complementary moments and independent direct inclusion–exclusion sampled volumes. The late twelve R109 windows are verified explicitly against their old R70/R73 booked baseline and R109 frozen-key exclusions, rather than treated as fresh support. Exact original R106 and R109 selected endpoints are independently rejoined. No extra unverified worker, distinct source bank, enlarged union, unconditional reserve or strong Goldbach conclusion enters this ledger.
