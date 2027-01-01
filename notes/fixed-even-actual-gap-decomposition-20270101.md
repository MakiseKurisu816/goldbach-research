# Round 46: exact disjoint source-gap correction for arbitrary actual legal mark unions

Fixed setup and normalization are R43–45: true squarefree prime-factor source with all angles >a0=.0002, all actual source ranks, true reciprocal-wall AP on the exact legal mark union reconstructed from each real b-macro numerical box. The signed source principal is J(B)=∫_0^{1/2}F(t)h_{+,B}(t)h_{-,B}(1−t)dt, F=2t³−3t², measures H_{±,B}=exp_*(±1_B dt/t), possible atom at zero (F(0)=0; reflected atom is outside integration). The true raw source sign is (-1)^k J for k actual macro prime factors, times directed positive b-box harmonic. Write I(a)=J([a,1]); I(a)>0, strictly increasing until .25, by R45. Endpoints at fixed angular ticks are null at main-term scale.

Let U=∪_{i=0}^{r-1}[l_i,v_i) in ascending order be the actual disjoint merged legal marks, with l_0=2/10000. For any a≥a0 let B_a=[a,1]\U. Exact total marked source, whether or not its smallest factor is legal, is I(a0)−J(B_a0). Canonical minimum-legal source is C(U)=∑_i(I(l_i)−I(v_i)). R45 already evaluates the latter; it is *not* the entire physical marked union.

For each i≥1 take a=v_{i-1}, b=l_i. Define G_i to consist of actual source integers whose smallest prime angle lies in [a,b) and which also have at least one prime in the later legal union. Its signed principal is exactly
G_i=I(a)−I(b)−J(B_a)+J(B_b).
Indeed all sources of minimum angle in the gap have I(a)−I(b), and those having no mark anywhere have J(B_a)−J(B_b). Removing these latter sources leaves exactly G_i. The marker on surviving sources is a genuine legal prime, not their illegal minimum. AP transfer uses the same Ramaré factor 1/j for actual legal factors and the same uniform numerical mask partition as R43; the minimum gap restrictions and no-mark complement are finite fixed-prime-angle restrictions, so the transfer closes on them. One may use this identity purely at principal level; no transfer of unmarked source rows without the original genuine legal anchor is asserted. Each gap class is disjoint from canonical minimum legal and other gap classes, and every source having any legal mark falls in exactly one of these classes. Thus full J_mark=C(U)+∑G_i. No dependence on selected rank signs or giant parts. The region after v_last is empty for marked sources.

For numerical certification use R44 continuous DDE recurrence with N=10000, fixed degree 16, signed integer coefficients at Q=10^50, integral rounding at q=10^24. Recompute unrestricted floor and restricted complement at each endpoint. Precise directed lower and upper for I(a0) are 0 and 1/q from R43 Dickman factorial bound. Other floors use identical DDE. Each gap lower is I(a)_lo−I(b)_hi−J(B_a)_hi+J(B_b)_lo and upper reverses endpoints. No cancellation of correlated intervals assumed: summing bounds is outward. Independent direct J_mark−C interval must intersect sum of G_i intervals (checked). All source ranks included. Macro b bins are distinct (no repeat factorial required on these examples), harmonic ∏log((x+50)/x) enclosed in integer series, applied outward to signed source gap subtotal; raw parity for even k positive, odd k negative. The private standalone director is scripts/gap-decomposition-director-r46-20270101.js (all previous DDE exact residual checks retained), with exact G_i total and raw receipt assertions. It reconstructs masks by R44 physical inequalities before computing. Numerical examples overlap earlier R44/R45 atlases and are replacement or disjoint decomposition only, never additive to their own ANY or MIN subtotal.

All following source and raw integer endpoints use denominator 10^24 (raw additionally multiplied by common M). This gives fully separated actual gap source masks and both possible signs:
A. Even four macro [650,1150,1500,1950], U=[2,538)∪[702,2475).
- C=[−221759083922852865321060,−221759083922852864977562].
- Gap [538,702): G=[20042775164805926998800,20042775164805927473488].
- Raw C=[−580643013719615838,−580643013719615836]; raw G=[52479010866793573,52479010866793575]; whole raw remains negative.

B. Even four macro [250,1250,1450,2600], U=[2,138)∪[1302,1438)∪[1502,1538).
- C=[−19842349449444241175915,−19842349449444240658690].
- G[138,1302)=[19361101055930120957279,19361101055930121431079].
- G[1438,1502)=[490503906519619874631,490503906519620312850].
- G total=[19851604962449740831910,19851604962449741743929].
- Raw G=[91669008735663542,91669008735663548], raw C=[−91626269435533450,−91626269435533446]. Full raw >0.

C. Even four macro [150,1500,1700,2400], U=[2,13)∪[1552,1563)∪[2452,2463).
- C=[−4056552285367680251957,−4056552285357522991359].
- G[13,1552)=[4556114485812638806118,4556114485965322243696], strictly positive.
- G[1563,2452)=[−499299082624360316456,−499299082624359948526], strictly negative.
- G total=[4056815403188278489662,4056815403340962295170].
- Raw G=[22872944552692188,22872944553553044], raw C=[−22871461054252344,−22871461054195075]. Full raw >0.
Crucially the true gap-source itself need not be one-sided: even in a single actual macro box, two disjoint gaps have opposite signs! A universal nonnegative gap correction (or nonpositive) is false. This is stronger than merely showing whole merged union sign reversals.

D. Even four macro [550,600,1450,2900], U=[2,88)∪[602,638)∪[652,738)∪[1252,1288).
- C=[−2594550158909553879582,−2594550158909553046980].
- G[88,602)=[63483870626082110675,63483870626082623412].
- G[638,652)=[10293064694148695523,10293064694149241122].
- G[738,1252)=[2520865106093713192485,2520865106093713695916].
- G total=[2594642041413943998683,2594642041413945560450].
- Raw G=[10472480242040282,10472480242040289], raw C=[−10472109386370616,−10472109386370611]. Full raw >0.

E. Odd five macro [50,100,1150,1800,2150], U=[2,663)∪[1202,2475).
- C=[−215105436756911670995313,−215105436756911670665760].
- G[663,1202)=[65111529399604139897543,65111529399604140369188].
- Raw G=[−490567421130020459,−490567421130020455], raw C=[1620661046575361568,1620661046575361571]. Full raw remains adverse positive.

Summary: disjoint complete gap compensation is finite exact differences of restricted DDE kernels, and physical gaps exhibit both signs, so one cannot extend canonical minimum atlas by a monotonic sign theorem alone. These demonstrate genuine source arithmetic of the original comparator, not Type II root sign and not a whole R bound.
