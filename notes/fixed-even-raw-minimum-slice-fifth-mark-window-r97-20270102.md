# R97 — Actual fifth marked window, complete [4800,5800) cubic coverage and minimum-slice refinement

The R97 computations began in the 02:30 UTC round; a service usage interruption prevented that round from finishing its publication. The completed receipt files were independently re-audited in this continuation. Unverified rows and failed or unfinished tasks have no ledger credit. Same fixed selected actual replay (BASE=1000, END=1112, B=16; Q=10^24).

Previous selected interval [-52975196498217078002769,3113055514803405637003]/Q, R94 base SHA256 1c3a7c6c08731137e45442e8fefaca2eba60dd31699f5607a58450aa24b96267.

- Rank-six complementary two-layer ANY, all 16 shards, sorted [3200,4000), 6678 eligible rows: [12648787166691117259,13385864508930447115]/Q directed lower increase, upper decrease. All previous raw mark keys excluded.
- Rank-six three-layer, same earlier R85 sorted [800,1600) eligible list offset 100 limit 200, all 16 shards, 402 rows: [223770825841079459,195140957093025854]/Q. Same-row exact intersection. Mark audit SHA256 933c651f6f5b04738b4f201dd0dfad6f92c904cfc7d0063c189661fa8fd0e59e. Independent direct exact layer volume checks: 160.
- Rank-six E>6 exact cubic, six windows s10–15 [4800,5800), 6000 sorted rows, 3640 eligible gaps: [40634294818114966262,46409334893692328289]/Q. Audit SHA256 d425423673d19fcf74d69bc91b75065b1ccf48687520e34612fc50055c69663d. This completes [4800,5800) on all 16 shards. There are 11 completed cubic worker outputs beyond 5800, but those lack a proved old booked volume baseline for this join. They are NOT included; a new prior-hash reconciliation against the original price is needed before any addition from them.
- Rank-five complementary ANY, 450 short E<=4, 225 E=6, 93 E=8/10 actual rows, total 768 new unique keys (all 705 earlier split keys excluded). [11021498619259917910,11879377612333641536]/Q. Exact replay audit SHA256 0d625c3a1efcbcb664c4bb44cbfdd456ad67e8b8c4b7f0a2e763854a90037ec6.
- Rank-six E<=6 minimum-slice exact repricing, all 16 shards sorted [6000,6300), outside all prior marked row windows. 2464 actual gaps width >=2, all strict. Exact raw prior per-gap replay matches the earlier R67 chord pricing and support; intersection with independently partitioned signed prices, not an additive overlap. [1658940622676540688,1909694407386234381]/Q. Audit SHA256 c447a8086c3028adabf9012eaa932e66dba8b63cb4bc1ec0ada292553ed12c17. Future mark windows overlapping these row keys must intersect/reprice against the minimum-slice interval, never add twice.

Directed final exact selected interval

    [-52909009206164494381191,3039276102423969959828]/Q
      = [-.052909009206164494381191, .003039276102423969959828] M.

The selected upper decreased 2.37% since R94; still strictly positive. The selected support is not a full raw remainder, and the actual fixed-N joint signed gap and unconditional reserve remain open/unchanged. [Compressed receipt](../scripts/goldbach-r97-corrections/goldbach-r97-final-joined.json.gz), gzip SHA256 198c900232b5e2480dba31850592289df21dff0dc3ef5ae0410eefb2c396386d, uncompressed 346d9597bf7225ddd5e5f1b3f119b889230f24786049db41d06bd373a2125182.

Additional unbooked half-tick price test: on 26 actual gaps (six one-tick, twenty broad), exact homogeneity, prior native tariff and directed repricing agree; all strict, gains [298408275123872451,424656232825755397]/Q on their test scopes. No ledger credit because these overlap other booked scopes.

Concurrently retrieved main 1214cce contains a different [five-macro reciprocal-wall subtotal](../papers/gpt-zl-five-macro-whole-source-mark-negative-bank-100287-20270101/README.md) whose pinned finite verifier reproduces magnitude floor 100287172083436621645494/Q and 493289 accepted boxes; the note asserts <=(-.100287+o(1)) M on its explicitly selected support. This verifies the finite coefficient, not all analytic assumptions or progression transfer. No overlap reconciliation with this selected ledger or complete remainder; do not subtract the subtotal from the R97 interval or claim a reserve gain. No proof of 1+1.
