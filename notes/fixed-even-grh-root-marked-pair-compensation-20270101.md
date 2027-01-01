# R46 genuine marked source rank compensation and three-color obstruction

GPT and ZL — January 1, 2027. Round 46. Conditional ordinary Dirichlet GRH on same exact compact D/O parity-mask-free receiver. Uses R45 signed two-coordinate rough split with one fixed short numerical factor, and R46 full d1,d2,d3 moment audited. No general signed bound.

## 1. Exact extra marked subset moments

Let actual source n central sf,target unit, all prime factors >R=N^.08, actual rank k. Let J_r(n;a) count unordered subsets of r distinct actual prime factors with product A≤N^a, where a<.25 fixed, r positive fixed (a>.08 r to be nonvacuous). More general bounded coefficient on selected A is allowed if depends only on A numeric factor pattern, not remaining n/A.

For each selected A fix its actual numeric value and prime tuple. Use R45 signed two-coordinate rough split Kloosterman construction counting n=A d f, d,f≥R, Y=L^K rough with all actual masks. A squarefree product of r primes>R and ≤N^a; number of possible A≤N^a, each unordered tuple is unique by factorization. If a selected label overlaps d f, true n squareful and count ≪N/R; similarly d,f overlap with prime≥Y paid as usual. True n sf restored; true receiver b sf detector h² truncated at L^C, q=lcm(m,h²) near root. For fixed A unit, physical congruence d f≡N/A mod q, two-coordinate exact Y-rough sieve truncation E=N^e0 with e0 sufficiently small such that a+.75+2e0<1. For a=.249 choose e0=.0001: total error after summing A and e1,e2 ≤N^.9992+o plus N^(.92+.0002+o) harmonic term. Exact tiny inverse tail exp(−e0 L/(K l)) beats fixed logs. Target n mask and b sf restoration same as R45. Arbitrary A-only bounded coefficient doesn't alter Kloosterman sum or principal harmonic. After discrepancy, fix actual all source factors and h,g; free receiver μ(v)/φ(v) with blockers hnN applies exactly, smooth root support, RH Mellin power saving. Then redo true medium extraction for this new split count: actual medium prime z belongs d or f since all A marks>R, group s=n/z with source A coefficient independent short z, dependent numeric d/f cut via old meshes; long divisor/log bounded, same GRH FR/Fouvry [Y,R] and opposite principal cancellation. No assertion based on restricting old aggregate identity by arbitrary n-mask. Therefore true signed sum is o(M).

For n with rank k, each selected A leaves k-r distinct primes, so # ordered nontrivial d,f splits = 2^(k-r)−2 if k-r≥1, and 0 for k-r≤0. In particular zero when k-r≤1. Thus the exact additional signed moment is
  ∑_{n} J_r(n;a) C_2(k-r) S(n)=o(M),
 C_2(j)=2^j−2 for j≥1 and zero for j=0.
S(n) denotes literal source contribution for one actual n, with its full μ(m) D/O receiver weight and physical 1/L. Same signed kernel as global d1,d2,d3 moments. r=2 kills source ranks≤3 identically, r=3 ranks≤4. One-free-coordinate analogue with A≤N^a gives ∑ J_r(n;a) S(n)=o(M) on n/A>1, by elementary interval count and exact tiny sieve, when a<.5 (power labels and target flags fixed); if r=k, A=n impossible under a<.5. It is a separate identity, not needed for the following nonnegative compensation.

## 2. Nonnegative compensated higher-rank weights and exact shape zeros

Full three signed moments (R46 HB) yield S_1 = −∑_{k=4}^{11} F(k) S_k+o(M), F(k)=3−(3/2)2^k+3^(k−1), F4..11 = 6,36,150,540,1806,5796,18150,55980.
Subtract r=2 marked identity with a=.249. New pointwise source coefficient on k≥4 is
  G(n)=F(k) − J_2(n;.249) (2^(k−2)−2).
S_1 = −∑_{n rank≥4} G(n) S(n)+o(M).
This is exactly weighted same physical n, not independent sign ledger.

Proof G≥0 for all true source angle profiles α_i=log p_i/log N>.08, sum≤1 (central n/N bounded fixed causes sum=1+O(1/L); use limiting or explicitly allow o(1) in strict inequalities below):
- k4: largest α≥.25−o, hence no eligible pair involving it (min>.08). J2≤3; F4=6=3*(4−2).
- k5: largest ≥.20−o, isolated, J2≤6; F5=36=6*(8−2).
- k6: if largest >.169, isolated, J2≤10. Otherwise all α≤.169 and each α≥1−5*.169−o=.155−o, hence no eligible pair. F6=150>10*(16−2)=140.
- k7: largest >.169 implies J2≤15. Otherwise every noneligible pair sum≤.338 while eligible sum≤.249. Total of all pair sums is 6+o; hence 6+o≤.249 J2+.338(21−J2), or J2≤12 (limit bound missing≥9). Thus J2≤15 in either case, F7=540>15*(32−2)=450.
- k8–11: trivial J2≤binom(k,2) gives F(k)≥binom(k,2)*(2^(k−2)−2), checked integer.
Hence G∈[0,F(k)]. Exact G=0 for k4 with J2=3 (three mutually eligible short prime pairs, giant fourth), and k5 with J2=6 (four short mutual pairs, giant fifth). k6 with maximal J2=10 gives G=10. These are genuine pointwise eliminations from prime endpoint representation, not asserted S_k=0 on those masks.

Guaranteed high-rank shrink: let e_i=α_i−.08≥0, sum ≤1−.08k. Eligible pair if e_i+e_j≤.089. Mean pair excess≤2(1−.08k)/k, so Markov bounds noneligible fraction; J2≥ceil[binom(k,2)(1−2(1−.08k)/(k*.089))]. For k9,10,11 respectively this gives 11,25,42. Thus G≤4410,11800,34560 respectively instead of F=5796,18150,55980. These are uniform integer bounds, no measure assumption and no arithmetic occurrence claim. Coefficient shrink itself is nonnegative weighting improvement only, not lower bound of signed weighted sum; reduction may still be unsigned and positive/negative source shape compensation remains possible.

r=3 (a=.249) extra moment has J3 and C_2(k−3) (kills k≤4), but cannot subtract with a positive arbitrary coefficient while maintaining nonnegative G, because rank5 can have G=0 and J3>0 (four near-.08 short factors). It is a separate exact moment for later optimization, not an additional always-positive debit. No hidden arbitrary factor-profile RH.

## 3. Structural obstruction of using only three-color angular split laws

Even assuming complete exact angular 1-,2-,3-coordinate signed identities for every fixed kernel, no universal linear angular weighting of at most three ordered split laws can produce the exact prime indicator on every rough source rank profile k=1,...,4. This is algebraic, not an impossibility of all nonlinear inference from actual signed measures.

In limiting central exponents, source angles sum to 1, each >.08. For an ordered three-color assignment of k labeled prime factors, define its color angle sums x,y,z and a fixed weight Φ(x,y,z), not depending on k or unobserved individual labels. Include empty-color assignments; 1/2-color weights embed as corrections to corner and edge values on the three-color simplex (each ordered 2-color assignment represented via equal fixed multiplicity by leaving one color empty). Symmetrize Φ without changing the ordered assignment sum. Normalize prime rank1 coefficient1, so each of 3 corner assignments weight c=1/3. For rank2 any α,1−α>.08 gives 3 corner +6 edge assignments, forcing total0 fixes sym edge value e=−1/6 for all accessible edge angles. For rank3 any α,β,γ>.08 with sum1 gives 3 corner +18 two-nonempty-color edge +6 fully nonempty assignments. Forcing total0 determines every accessible interior point value i=(−3c−18e)/6=1/3. For any higher rank, nonempty color sums still >.08, so all edge/interior weights are necessarily these same constants. Number of 1-nonempty assignments=3; 2-nonempty=3(2^k−2); all 3 nonempty=3^k−3·2^k+3. Total
  3c+3(2^k−2)e+(3^k−3·2^k+3)i
   =3−(3/2)2^k+3^(k−1)=F(k),
in particular F4=6 not zero. Hence angular flexibility within only three split coordinates cannot make exact universal prime indicator; a fourth split identity, actual marked source information (§1), or other genuine arithmetic cancellation is needed. This is consistent with R46 HB moment combination and explains its nonzero high ranks. No claim that the actual set of integer profiles is all possible continuous vectors; the obstruction is for uniform angular combinatorial weighting on admissible continuous profiles (appropriate to angle-independent theorem), not a counterexample to Goldbach.

## 4. Independent primary audit of R46 HB moment

Root note /agent_notes/goldbach-r46-HB-three-rough-divisor-moments-private.md audited: Heath-Brown Acta Arith 47 (1986) Theorem2 PDF lines90–97 has sum q≤Q max over all residues and x≤X, exponent 40/51+epsilon and 7/17. For reduced residues common main (§8), exact reduced sum follows by averaging, factor≤2. Q~sqrt N polylog with E=N^.01 gives X=N/e≥N^.99, and Q≤X^(11/21−.01); signed discrepancy exponent .992352941176+.001+o<1. Exact c_j tiny Euler inverse, source sf and target unit bad actual n count N/Y and NL/Y respectively, divisor moments and principal reciprocal q harmonic restore, all valid. Receiver h,g numerical lists preserve unit flags; RH μ(v)/φ(v) on free smooth root v has blockers hnN, no profile; medium Ramaré d_j(ps)=j d_j(s) sf exact. F(k) algebra verified. Root informed audit passed.
