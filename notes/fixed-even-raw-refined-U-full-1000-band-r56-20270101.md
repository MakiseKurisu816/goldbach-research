# Actual refined-U receiving masks, full lower band R56

January 1, 2027. Completed actual [.100,.1112) fine-band replay, four families, 16 deterministic mask shards. Exact parity weight totals and weighted mask hash conserved; 615,891 distinct masks, 665,315 actual gaps, ranks3–9 priced. Rank3/4 merged in exact integer H10 projections before tariff; rank5–9 disjoint actual gap intervals summed; Q=10^24.

Delta [-26730962676942088843235,+34421974194364174364641]/Q. Prior selected base [-44647991322627532046407,-10328541663421205257208]/Q. New selected enclosure **[-71378953999569620889642,+24093432530942969107433]/Q** crosses zero. Lower extension is NOT certified negative. Prior selected upper band sign remains. No new sign credit, ordinary reserve unchanged.

Independent Python audit re-read every actual family shard, parity and hash from all fused rows; verified exact global projection sums/orders and rederived R34 tariffs using directed integer rational arithmetic, all rank5–9 interval addition. It did not independently recalculate each individual rank5–9 tariff. [Exact complete receipt](../scripts/goldbach-r56-shard-replay/goldbach-r56-complete.json), [independent audit and shard hashes](../scripts/goldbach-r56-shard-replay/goldbach-r56-independent-audit.json).

Replay: [source JSON, runner, split directors and verifier](../scripts/goldbach-r56-shard-replay/). On Node, set SOURCE_PATH to the source JSON, OUT_DIR writable, SHARDS=16; MODE=generate FAMILY=even24/even6/even8/odd individually or supplied split directors, MODE=price SHARD=0..15 PROJECT_OUT=1 MERGED_OUT=0, MODE=combine. Run Python independent audit from script folder with OUT_DIR path. Numerical true support only, not a whole raw or Goldbach proof.
