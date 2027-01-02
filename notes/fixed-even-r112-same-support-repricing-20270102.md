# R112 exact historical same-support reprice

Scope BASE=1000, END=1112, sixteen shards, Q=10^24. Sole base is R109 full joined selected raw interval [-52855905701510990461883,2973662984759073884536]/Q.

* 32 disjoint E<=6 minimum-slice receipts over [15800,16800), [16800,17800), all shards: 17,383 actual gaps; lower increment 2865017333551872357/Q; upper decrease 3792148555206426703/Q.
* 60 marked split receipts: twelve previously unbooked [14800,15800) windows (shards 4–15 only), and all sixteen shards for each of [17800,18800), [18800,19800), [19800,20800); 33,425 actual gaps. Lower increment 6224340960584801323/Q; upper decrease 8251632746467518912/Q. The historical chord support was already booked; no enlarged source union.
* Independent exact layer-volume checks: 240. Root verified hashes of all 92 actual receipt JSONs, both independent audit hashes, all category sums and selected endpoint arithmetic. Total lower increase 9089358294136673680/Q; upper decrease 12043781301673945615/Q.

Result: **[-52846816343216853788203,2961619203457399938921]/Q**, i.e. [-.0528468163432,+.00296161920346]M; still crosses zero. No unconditional reserve improvement.

[Compact hashed receipt manifest](../scripts/goldbach-r112-corrections/r112-compact-receipt-manifest.json) · [Replay instructions](../scripts/goldbach-r112-corrections/REPLAY.md) · [R76 historical excerpt](../scripts/goldbach-r112-corrections/goldbach-r76-extracted-chord-audit.json). The full lossless join was audited locally; gzip SHA256 f62fe81f85a88fb169d714ef072a476dd751e234d7fd6b34647fe4bf78171247; uncompressed SHA256 65a3e8b08c4cc48dafabc37f029d899006fdd4a6aa1f6f8fa2d8602484e9e27e. The public compact manifest plus deterministic replay is distinct from the full join.

The complete receiving-mask transfer in the companion R112 notes is a structural centered cancellation, not additional credit to these intervals. Full raw signed complement remains open.
