# R85 — Actual second marked window completed and exact-cubic continuation

January 2, 2027. Same selected actual raw carrier as R82. Only incremental directed interval improvements, not a proof of the full raw remainder or a credit in the ordinary/conditional ledgers.

In Q=10^24 units previous interval [-53406405353043135088705, 3600389552974410415661]/Q; now [-53234857448368634878656, 3411009346749269129141]/Q. Upper endpoint decreases by 5.2600% to .003411009346749269129141M; interval still crosses zero.

- Rank6 E<=6: 39,675 eligible gaps across eleven repair windows. All sixteen shards through min(35800,actual EOF), four already at EOF.
- Rank6 two-layer ANY: all sixteen disjoint sorted row windows [800,1600), 9,187 further eligible single-gap rows. The previous full [0,800) layer windows are not counted again. Old exact chord interval replayed per row using the unchanged R59 worker; partition geometry, exact complementary J,V, directed interval intersection and earlier chord coverage verified independently.
- Rank6 three-layer ANY: 455 additional eligible rows inside the original marked eligible indices [300,500), with no overlap with R79 [0,100), R82 [100,300), or the new sorted [800,1600) layer windows. Direct endpoint inclusion-exclusion independently checked 160 complementary layer volumes across two- and three-layer windows.
- Rank5 product: 580 new rows, fifteen disjoint cumulative replacements. All sixteen E6 top100 now complete. E8/10 s1,2 top45, s3,4 top35,s7 top25; short s1 top550,s2 top500,s3 top475,s4 top545,s5 top500,s6 top475,s10 top435. Native/direct/fast independent checks 30/30.
- Rank6 E>6 exact cubic: 30 windows, 4,329 eligible gaps. All sixteen now exact [0,800). Old second→exact [400,600) s0–11 (618 gaps); linear→exact [600,800) s5–15 (682); volume→exact s0 [4000,4800), s1,2,4,5 [3800,4800), s3 [3800,4400) (3029). Old linear/second pointwise checks and direct native exact volume comparisons, frozen receipt hash reproducible.

Exact increments (lower increase, upper decrease):
- rank6_chord: [55737751150160128594, 55105107824303251025]
- rank6_marksplit: [48095477078550132067, 55201000161743350987]
- rank6_markthree: [433646990449324801, 529508451726456882]
- rank5_E6: [5172913134336392035, 5439845506025005831]
- rank5_E8E10: [5096825445652352318, 5968465232421362346]
- rank5_short: [13679350244354037952, 14479990462925652325]
- rank6_exact_cubic: [43331940630997842282, 52656288585996207124]

[Deterministic compressed exact receipt](../scripts/goldbach-r85-corrections/goldbach-r85-final-joined.json.gz), SHA256 gzip `1f47b39dc946123645a1c29d1d61f3dafea620a39d31421dc73c3cb10df67a6f`, uncompressed `46f4f634c795696dddad69aeb08ef60258434d4d27069aa52a04d2f937630a4f`. [Machine-readable summary](../scripts/goldbach-r85-corrections/goldbach-r85-summary.json). See R79 and R82 prior workers and exact support receipts. Strong Goldbach remains open.
