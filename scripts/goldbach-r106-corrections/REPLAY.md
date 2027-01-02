# R106 recovered actual same-support replay

This round reuses the **R103 same-support selected raw interval**, NOT any enlarged selected union. BASE=1000, END=1112, B=16, directed integer Q=10^24. The scratch workspace reset; the 16 merged actual histograms were reconstructed from the two hash-verified R61 archive families, with R56 independent histogram checks and exact input SHA256 for every shard matching the historical R67 chord receipt. No numerical work was credited while inputs were missing.

## Reproducibility inputs

Use the same original R56 actual family replay, previously published in `scripts/goldbach-r56-shard-replay/`, and merge as in R61. The verified archived family inputs used here had SHA256 37d090c848cb7296b5bc9eaa6b3c805d270bcee1acdaee8a190ffaa5922e62b6 and 4ffb01fc8cc75f9491f8bb918929766bbad4fa28a1c38af84df725ee19ac23b0. If regenerated rather than restored, the final 16 merged inputs must match **all** actual per-shard historical hashes in the R67 chord audit and the R56 independent histogram audit before any repricing. If they do not match, stop.

From repository reference ef4db638, copy the relevant source files by basename into the replay working directory. See exact hashes in `r106-compact-receipt-manifest.json`:
- R56 odd combination driver and independent audit;
- R59 original rank6 correction selected offset worker and joined receipt;
- R64 joined receipt and R67 chord-audit JSON;
- R94 original minimum-slice replay and R97 minimum-slice worker/per-gap instrumented replay;
- R85 two-layer worker `goldbach-r82-marksplit-window.js`;
- R100 and R103 compact receipt manifests.

Place the prior note files under `recovery/`, names and SHA256 as given in the manifest. These are exactly the pinned repository files under `notes/`; the last is `notes/fixed-even-raw-minimum-slice-fifth-mark-window-r97-20270102.md`, copied as `recovery/r97-published-scope-note.md`. R73–R82 scope proof covers the original marked top-800 window. R85 through R97 extend disjoint mark windows to row 4000, then R100 and R103 compact manifests extend them through 5600. R94 minimum-slice trial was not booked. R97's first booked minimum-slice window [6000,6300) is followed by the R100 and R103 exact compact manifest windows through 8500. The historical selected endpoints are independently rejoined from those pinned R100/R103 compact per-receipt directed increments. The full large R100/R103 raw receipt files are not reconstructed; the new support-disjointness check instead uses the immutable same-input sorted ranges and published prior manifests. This is a same-support correction of previously booked base R67 chord gaps, not a recomputation or enlargement of the old selected ledger.

## Commands

Run from the same replay working directory containing `shards1000/merged-s0.json` ... `merged-s15.json` and source files above, keeping the R106 scripts in `r106-numeric/`.

```sh
mkdir -p r106-numeric
for j in $(seq 0 15); do
  for o in 8500 9650; do
    n=1150; p=r106-numeric/minslice6-o${o}-n${n}-r106-s${j}
    node goldbach-r97-minslice-worker.js "$j" "$o" "$n" >"$p.json"
    OUT_DIR=shards1000 SHARD=$j MODE=rank6 CUT=6 LIMIT=$n OFFSET=$o node goldbach-r97-minslice-original-pergap.js >"$p-pergap.json"
    OUT_DIR=shards1000 SHARD=$j MODE=rank6 CUT=6 LIMIT=$n OFFSET=$o node goldbach-r94-minslice-original-replay.js >"$p-original.json"
  done
  for o in 5600 5800; do
    OUT_DIR=shards1000 SHARD=$j ROW_OFFSET=$o ROW_WINDOW=200 LIMIT=200 node goldbach-r82-marksplit-window.js >"r106-numeric/marksplit6-o${o}-n200-r106-s$j.json"
  done
done
python r106-numeric/audit_minslice106.py >r106-numeric/audit_minslice106.json
python r106-numeric/audit_marks106.py >r106-numeric/audit_marks106.json
python r106-numeric/join_r106.py
python r106-numeric/compact_receipt106.py
```

The new minimum-slice audit matches the exact reconstructed original R67 booked [5800,10800) sorted support SHA256 and count on all 16 shards, reconstructs the exact per-file prior receipt JSON bytes from the R67 published compact audit, checks native old per-gap price and signed endpoint equality and independently matches the aggregate original price. The new [8500,10800) actual gaps are disjoint by sorted index from every earlier minimum-slice and marked row scope, on byte-identical inputs. The 19,555 eligible actual gaps all have strict directed interval improvements. Both exact rational moments partition additively. 

The two new marked windows [5600,5800) and [5800,6000) straddle the original chord baseline boundary, so are audited separately against exact booked historical [800,5800) R59/R64/R67 and [5800,10800) R67 receipts. The original two-layer worker compares the old native chord price row by row. Independent audit reconstructs full historical eligibility count and matching digest where published, checks complement exact moments and signed interval arithmetic, and validates 128 sample layer volumes by direct endpoint inclusion–exclusion. Earlier mark windows stop at 5600; earlier minima begin at 6000. The join checks no actual new overlap.

The result only modifies the selected same-support interval in the original ledger. No credit is claimed for an unbooked cubic baseline, a separate analytic source bank, a new support union, an unconditional reserve, or a strong Goldbach proof.
