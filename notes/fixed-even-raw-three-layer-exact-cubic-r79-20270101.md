# R79 — Actual selected raw three-layer ANY refinement and exact cubic continuation

January 1, 2027. Same selected raw carrier as R76. Exact incremental directed replacements only. Not an entire raw bound, ordinary reserve, or conditional spectral credit.

In Q=10^24 units previous interval [-53993862107465485793816, 4120001827975281785254]/Q; now [-53592539147641550587441, 3765327549594497291121]/Q. Upper endpoint decreases by 8.6086% to .003765327549594497291121 M. The selected interval still crosses zero.

## Three nested mark layers

Partition legal marked interval runs E into three disjoint bands E1,E2,E3 at the two integer trisection cuts of the enclosing interval. For a genuine angle configuration let A_i denote ANY marked coordinate in the union E_i through E3. Then A1 ⊇ A2 ⊇ A3, and A1\A2, A2\A3, A3 partition the original ANY support. Exact uniform volume V and signed score integral J on each layer equal differences of the cumulative exact moments. Every angle configuration in A_i\A_(i+1) has at least one coordinate marked by E_i, so the original R59/R73 mark-specific density and score bracket for ANY E_i is a valid enclosure on that disjoint layer. Apply the same directed chord formula on each exact (J,V), sum the three enclosures, then multiply by the directed harmonic row weight and intersect with the previous two-layer row interval. Only the increment is credited. No independence of marks assumed. Direct independent endpoint tuple enumeration checked 96 exact cumulative layer volumes.

## Actual verified extensions
- Rank6 E<=6: 67,086 further exact chord gaps. All16 through sorted row 25,800; s0–7 and s11 through 30,800.
- R76 top300 two-layer rows expanded to top500 across all16, 3,200 incremental rows. Three-layer replacement of 844 qualifying previously priced top100 rows, all16; exact old intervals and geometry checked separately, disjoint from new two-layer rows.
- Rank5 product: 314 new rows, ten cumulative replacements, sample direct/native/fast moment checks 20/20. E6 s14/15 top100, s7/11/12 top40, s10 top30; short s1 top500,s2 top410; E8/10 s1/s2 top30.
- Rank6 E>6: six exact volume to second-moment windows s8–13 [2800,3800), plus all16 earlier linear [200,400), s1–11 prior-linear [400,600). Total 4,276 eligible gaps; disjoint earlier R73/R76 upgrades.
- Rank6 E>6 exact cubic upgrade: s0–10 [0,200) (previously second-moment priced by R76), 134 actual gaps. Exact native R59 score formula and R73 interval pipeline byte-identical; pointwise exact score contained in R73 second-moment bracket, same sorted support and old receipt hashes. Only residual tightening.

Exact contributions (lower increase, upper decrease):
- rank6_chord: [245842288056949359245, 175723548532675393513]
- rank6_marksplit: [28626559040285707014, 31379835557620943119]
- rank6_markthree: [38191820761591940174, 42388079830659250661]
- rank5_E6: [24323746735618176880, 26427321431761202412]
- rank5_E8E10: [1640925131036399676, 1900156457486039771]
- rank5_short: [3163310674456679596, 3366186857943784658]
- rank6_second_moment: [59522327393224840291, 73404695987044057035]
- rank6_exact_cubic: [11982030772103499, 84453725593822964]

[Deterministic compressed exact receipt](../scripts/goldbach-r79-corrections/goldbach-r79-final-joined.json.gz), SHA256 gzip `62e49ddea97941a411aaa5bb778c42c801c16caeb845b72aabd109df6e4edfb0`, decompressed `35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac`. [Summary](../scripts/goldbach-r79-corrections/goldbach-r79-summary.json). Audits reproduce support order, previous exact hashes, directed intersections and nonoverlap. Still no positive literal-prime pair lower or proof of Goldbach.
