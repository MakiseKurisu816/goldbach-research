# Round 46 extension: explicit analytic two-sided bound for high-minimum genuine gap-source rows

Use the exact physical source-gap decomposition of the other R46 note. Let a be the least actual prime angle of a source row, a in an illegal gap of U, and let x be a genuine later legal prime angle in U. Take a≥.2376, x>a, x≤.2499 (all legal marks used in the banks below have this cap; ordinary three/five/seven/even banks cap .2475). All actual prime angles are ≥a, hence the actual source rank K≤4. K=1,2 cannot occur among these marked gap rows, as it requires two distinct primes with angles a,x and a+x<.5. For K=3, the residual c=1−a−x>.5 is the unique giant. By the exact native source finite difference X=6axc. Thus the source intensity for these rank-three rows is exactly +6 da dx: the harmonic denominator axc cancels and min a and actual legal x are unique. No factorial is needed, and Ramaré multiplicity is one.

For rank four all individual angles are in [a,1−3a]⊂[.2376,.2872]. There are four short singletons and exactly three short pairs, one from each complementary pair off the null angular tie seam. With φ(z)=3z²−2z³=−F(z), the native X=Σ_single φ−Σ_shortpairs φ. In particular
-X≤C(a)=3/2−4φ(a)=3/2−12a²+8a³
and
-X≥c0=3φ(.4752)−4φ(.2872)=.588200308736>.5882,
because φ is increasing on [0,.5], each short pair ≥2a, each individual ≤1−3a. Thus every here-selected rank-four row is negative, without deleting any physical rank-four subshapes.

Fix min a and mark occurrence x; other angles u,v≥a, u+v=1−a−x. Their unordered harmonic measure is du/(2 a x u v), residual integration interval length 1−3a−x. The product uv≥a(1−2a−x) (minimum of concave u⋅(1−a−x−u) at either endpoint), and axuv≤1/256 by AM-GM. Multiple later legal markers make this occurrence integral count a physical row j=1,2,3 times. Thus upper on absolute rank-four mass uses factor 1 (overcount), lower uses 1/3 (undercount); the unordered residual factor 1/2 remains in both. The true Ramaré once-per-row weighting lies between these. The exact signed complete source gap row on any high min gap G and corresponding later legal set V therefore has
∫_{a∈G,x∈V} L(a,x) da dx ≤ I_gap ≤ ∫_{a∈G,x∈V} U(a,x) da dx,
where
L(a,x)=6−C(a)(1−3a−x)/(2a²x(1−2a−x)),
U(a,x)=6−(c0·256/6)(1−3a−x).
If residual length were negative one would use its positive part; on actual cap a,x≤.2499 it is positive throughout. This is an integral inequality (pointwise tariff after occurrence over/undercount), not identification of a canonical legal mark in rank4. Rank3 and rank4 are the exhaustive source possibilities and retained with their actual signs. The factors and domain derive from genuine legal marker transport; no invalid AP on illegal minimum arm.

L increases in each coordinate: C positive decreasing, 1−3a−x decreases, and the denominator factor D=a²x(1−2a−x) has ∂aD=2ax(1−3a−x)≥0, ∂xD=a²(1−2a−2x)>0. At a=x=.2376 it has exact value 2136467668992/154093292863488>.01386. Hence every nonempty full source group of this form is strictly positive, with all ranks included and actual legal anchoring intact. This is a local sign theorem on a genuinely disjoint high part of ANY-minus-MIN; cannot extend to low gaps (exact mixed signs in other R46 note). Even macro parity gives adverse raw positive, odd macro parity favorable raw negative; both must be accounted for.

To compute directed price on tick lattice S=10000, for each merged gap [g,l) clip to a≥2400 ticks (.24), and retain all later legal intervals. For each a-cell [A/S,(A+1)/S), legal interval [X/S,Y/S), monotonic L evaluated at lower-left corner. Exact integer lower tariff at T=1e12:
num=3S³−24A²S+16A³, z=S−3A−X;
L_T=6T−ceil(T·num·z/(4A² X(S−2A−X))).
At .24 the sharper c0=3φ(.48)−4φ(.28)=.644864 exactly, so directed upper tariff at upper-right corner is
U_T=6T−floor(T·644864·256(S−3(A+1)−Y)/(6000000S)).
Multiply tariff by (Y−X) and sum over each a-cell. Multiply outward by true directed harmonic b-box ∏log(v_j/l_j)/repeat factorial at Q=1e24, then divide by T S². For even parity add [lo,hi], odd subtract [hi,lo]. This includes all actual rank3/4 source rows in the specified high gap subset on all retained macro boxes, not just selected negative terms. Different gaps and distinct b-boxes are disjoint; this region is disjoint from *entire canonical minimum legal atlas* but not from the full ANY marked source rows encompassing it in R44/R46 example boxes. No double counting across complete ANY, MIN and gap bills.

Numerical receipt to be appended on full replay.

## Full actual high-gap atlas receipt
The director scripts/high-gap-analytic-director-r46-20270101.js regenerates the prior full physical bank partition with distinct/repeated bins and exclusions (refined nine retains its specified restricted allocations and .2499 cap). All counts reproduced: odd3 882889; odd5 695531; odd7A 184495, 7B 40070; even2 209, even4 64173, even6 1316; refined9A 45925, 9B 3521. Of these complete boxes, nonempty high gap (minimum angle≥.24 AND illegal, at least one later legal mark) occurs on 31440 odd3, 76377 odd5, 5856 odd7A, 5440 even4, 498 even6; other tags none. Exact directed raw positive intensity endpoints on each parity, with sign still to apply to odd source, denominator 10^24 times M:
- odd3 [125962894680341814,276073190572291315];
- odd5 [1232549942690491479,2432993695479833301];
- odd7A [6948259408915869,18481285782229943];
- even4 [422523969237130683,835804017365489894];
- even6 [3803092453720345,14754355287273062].
Combined directed even [426327061690851028,850558372652762955]; combined odd [1365461096779749163,2727548171834354558]. Finally the **entire complete signed all-rank high-minimum illegal-gap source bank on these actual retained boxes** has raw R_highGap/M∈[−2301221110143503530,−514902724126986208]/10^24, hence a genuine favorable net of at least .000000514902724126986208M, including both physical parities and all ranks present. Disjoint from canonical MIN atlas even though both use same macro boxes, not disjoint from an earlier complete ANY estimate incorporating these same source rows. The other low-minimum illegal gaps remain unpriced; this is neither an unsigned subtotal nor the full original R.

Note that rank4 actually has at most TWO legal later primes (if three then all four angles <.25 contradict sum1). The above numerical upper used the weaker divisor3 deliberately, so remains valid; a future replay can strengthen divisor3 to2 or directly integrate sliced rank4 cells.
