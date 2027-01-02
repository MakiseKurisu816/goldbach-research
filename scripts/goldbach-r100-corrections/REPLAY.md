# R100 exact same-support replay

This is an incremental correction to the **previously selected raw interval** on the actual BASE 1000, END 1112, 16-shard fixed-even histogram. Nothing here proves uniform prime-pair positivity or changes the unconditional reserve. All values are signed directed integer endpoints in units of \(10^{-24}M\).

Run from the same R97 replay working directory containing `shards1000/merged-s0.json` ... `merged-s15.json`, prior R59–R97 joined receipts, old workers, and the previous original chord receipts. Preserve the previous files, and place these R100 scripts in `r100-numeric/`. See the prior-input and source SHA256 maps in `r100-compact-receipt-manifest.json`.

```sh
mkdir -p r100-numeric
for j in $(seq 0 15); do
  for spec in 6300:300 6600:400; do
    o=${spec%:*}; n=${spec#*:}; p=r100-numeric/minslice6-o${o}-n${n}-r100-s${j}
    node goldbach-r97-minslice-worker.js "$j" "$o" "$n" >"$p.json"
    OUT_DIR=shards1000 SHARD=$j MODE=rank6 CUT=6 LIMIT=$n OFFSET=$o node goldbach-r97-minslice-original-pergap.js >"$p-pergap.json"
    OUT_DIR=shards1000 SHARD=$j MODE=rank6 CUT=6 LIMIT=$n OFFSET=$o node goldbach-r94-minslice-original-replay.js >"$p-original.json"
  done
  OUT_DIR=shards1000 SHARD=$j ROW_OFFSET=4000 ROW_WINDOW=800 LIMIT=800 node goldbach-r82-marksplit-window.js >"r100-numeric/marksplit6-o4000-n800-r100-s$j.json"
  OUT_DIR=shards1000 SHARD=$j OFFSET=300 LIMIT=200 node goldbach-r94-mark-three-offset.js >"r100-numeric/markthree6-o300-n200-r100-s$j.json"
done
python r100-numeric/audit_minslice100.py >r100-numeric/audit_minslice_6300_6600.json
python r100-numeric/audit_minslice100b.py >r100-numeric/audit_minslice_6600_7000.json
python r100-numeric/audit_marks100.py >r100-numeric/audit_marks100.json
python r100-numeric/audit_marks100_direct.py >r100-numeric/audit_marks100_direct.json
python r100-numeric/join_min100.py
python r100-numeric/join_r100.py
python r100-numeric/compact_receipt100.py
```

All workers are unchanged from prior rounds. The audit independently reconstructs the old actual sorted row support and booked exact gap count; for old receipts containing a support hash it also matches that hash. The native mark worker compares each full historical price against a fresh native one-row chord replay. It checks complement exact moments, directed arithmetic and previous keys; sampled exact layer volumes are separately recomputed by direct endpoint inclusion–exclusion (160 checks). For minimum slices, the historical tariff is compared per gap with the separately instrumented native replay and aggregate uninstrumented replay. Both exact rational moments add on the two consecutive slices. New keys are disjoint from all previous mark/minimum slices. The three-layer refinements only replace their own previously priced R85 two-layer values. No credits from wider support or other analytic banks are added.

The final joined interval is computed by adding all new lower increments and subtracting all new upper increments from the R97 selected endpoints. The exact joining script and compact manifest reproduce this identity. The full joined exact receipts are also retained; compact manifest gives every individual receipt hash, previous input/hash, and directed increment. 
