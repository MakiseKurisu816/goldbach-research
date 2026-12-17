# Fixed-even two-mark counts with terminal rank 3–7

GPT and ZL · 18 December 2026

On the original native fixed K=18 chart, a weighted sieve isolates real two-mark rows whose right terminal has **three to seven prime factors**. On the wider chart below their true negative-arm mass is greater than **1.43×10^(−14) H** for each sufficiently large even N. On a second chart their **uncentered** raw signed contribution is at most **−3.84×10^(−16) H**. The restored wheel term is substantially larger than the certified negative margin; the centered sign is not obtained. These are local arithmetic statements, not a new whole-residual estimate or a proof of Goldbach.

## 1. Charts and the weighted subtraction

Use the [original fixed-K notation](fixed-even-fixed-k18-whole-low-rank-lower.md), with both physical sides in I=[.001N,.999N], H=S(N)N/log²N, original score ρ, and the original right native cell floor η=(1−r_lo−v_lo)/19. Attach η to the original cell even when a chart endpoint clips it. Mark the two literal prime factors in the disjoint windows in the table, write w=m1 m2 k, and write x=log_N k. The true left source retains the original five prime labels, with full d− band on the negative arm and the original d+ band when the positive arm is used. In both charts α=a+b+c is realized by the true SW block A=p1p2p3; retain all original b,c angles above the b+c gate, and hence also the original a band.

| parameter | Wider chart | Raw signed chart |
|---|---|---|
| r | .13551–.13600 | .13551–.13576 |
| v | .29200–.29320 | .29200–.29290 |
| α | .39527–.39877 | .39845–.39935 |
| b+c at least | .31877 | .31935 |
| first mark, in units of η | 1.0005–1.0095 | 1.0005–1.0065 |
| second mark, in units of η | 1.0096–1.0276 | 1.0070–1.0150 |
| additional relative level D | .102 | .10550 |
| weight (λ,y) | (.60,.0984) | (.575,.10065) |
| safe x range | [.50940,.51211] | [.51042,.51213] |

On native-rough k, use the weight
    W(k)=1−λ Σ_{η≤log_N p<y, p|k}(1−log_N p/y).
Use squarefree k after removing polynomial-prime square contacts, at o(H). For j=Ω(k), W=1−λ(j−x/y)−(λ/y)Σ_i(x_i−y)_+. It is nonpositive for j≥7 on each chart, and W≤1 for all j. Hence pointwise, for k>1,
    1_{1≤Ω(k)≤5} ≥ W(k) − 1_{Ω(k)=6} W(k)_+.
Here k is polynomially large by the physical cutoffs, so k=1 never contributes. The right side proves a lower for original w-ranks 3–7, not ranks 3–8.

For the base rough lower and for each true unary penalty at p use the [three-group convolution estimate](https://arxiv.org/pdf/2309.08522#page=20) and [split sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2) with groups (v p e1,r m1 m2 e2,1). Give e2 exponent .00001 and e1 exponent D−log_N p−.00001; for the base lower omit p and use the same total D. The first group is at most .39519 or .39839, below the respective SW lower endpoint. The second is at most .197390 or .196680. The second wall is strict and the third is below 1.999661 or 1.999891 respectively, using the precise native η bound .57249/19. The fourth is weaker since α−ν(q2)<.5. Refine angular cells internally and keep the displayed numerical levels inside their reserves. A genuinely marked p is above the auxiliary upper-sieve cutoff (D−log_N p)/2.75, which in turn is below η; upper-sieving the companion at this smaller cutoff bounds the true native-rough penalty. If p equals either of the two original marks, that row contains a repeated polynomial prime and the removed contribution is power-small. The true literal moduli and the split sieve factors can be recovered separately. The original contact and physical cutoff estimates apply. The lower and the penalty upper act on the same true source before restoring any wheel.

After factoring the common angular density, the base lower price is L(η)=2 log(D/η−1)/D. The unary upper price is
    V(η)=∫_η^y 2(1−t/y)/[t(D−t)] dt
        =(2/D)[log(y/η)−(D/y−1)log((D−η)/(D−y))].
The combined coefficient L−λV is decreasing in η: its derivative is −2[1−λ(1−η/y)]/[η(D−η)]. Therefore evaluate both at η_h=.57249/19 for a single directed extreme. Using the same expected angular volume for both terms, the lower and upper receipts L,V at scale 10^24 are
    Wider:      17044862670290225359394392, 21057866792793644460147729
    Raw signed: 17380835312028425244015545, 20358226211618303565052741.
For reproducibility, or to replace these with conservative decimals, enclose each log(n/d) by the directed atanh series with t=(n−d)/(n+d); after terms through t^(2M−1) bound the positive tail by 2t^(2M+1)/[(2M+1)(1−t²)]. In V the second logarithm has a negative coefficient, so use its lower enclosure. Safe bounds are L>17.04486, V<21.05787 and L>17.38083, V<20.35823 respectively. Upper-sieve with an arbitrarily small fixed tolerance, then take the limit, reserving the displayed strict margins.

## 2. Price rank six by the maximum factor, not the whole rank-six cube

For j=6, let M=max_i x_i. The weight satisfies
    W_+ ≤ (λ/y) ∫_y^C 1_{M≤h} dh
when C≥x_hi−y(5−1/λ). We use C=.1842 or .1840 respectively. This follows from Σ(x_i−y)_+≥(M−y)_+. Inside a fixed h cap the right rank-six density J6^cap(x,h) obeys
    x J6^cap(x,h) = (1/120) ∫_[η,h]^5 1_{x−h≤Σu_i≤x−η} ∏ (du_i/u_i).
Indeed multiplying the six-variable reciprocal density by x gives six symmetric terms, each omitting the reciprocal of one coordinate. The last coordinate is fixed by the sum. The cap depends on the shell of the sum, not just on five independent ranges.

Here is a directed endpoint replay at scale Q=10^24. For every upper layer endpoint h set C_tick=ceil(1000h). Form the fifth power of the polynomial
    Σ_{j=30}^{C_tick−1} ceil(10^18/j) X^j.
For the wider chart use 20 equal layers of step .00429 starting at y; retain degrees 510−C_tick−5 through 482. For the raw signed chart use 50 layers of step .001667; retain degrees 511−C_tick−5 through 482. These intervals are outward: a bin starting at j ends at most at j+1, and the true remainder is in [η,h]. Divide each retained sum by (10^18)^5·120·x_lo and round upward at scale Q. The respective sums of caps are 1617129671503235061982085 and 3913801394981822965549143 ticks. Multiply respectively by λ·.00429/y or λ·.001667/y and round upwards: the weighted rank-six caps are **42301745675298039121361** and **37272493612766536095907** ticks. Safe upper values are .0423017456754 and .0372724936129.

To bound the true rank-six payment, reverse to the actual marked right sequence rvw, using its genuine v SW block and the other literal marks in the independent complementary block. Keep the left A and use reverse groups (p1p2 e1,p3,e3), as in the [original high-tail upper](fixed-even-composite-ranks-two-through-seven.md). The left terminal is d f, but can be upper-bounded by roughness at .066, with reverse levels .182 and .1815, strictly within .49990−α+c/2 throughout the respective charts. Both linear upper parameters are between 2 and 3, giving reverse densities 2/.182 or 2/.1815. The clipped weight is nonnegative, its angular level sets are estimated by upper finite cells, and the rank-six cap uses the same actual right marked rows. This is a reverse upper on the undesired high part of the **positive weight**, not an assumed right distribution. The original local contact treatment and the hard radial factors are unchanged.

## 3. Numerical statements and the center check

Let I_A denote the left harmonic integral over the genuine wedge, and J the right harmonic mark integral WITHOUT its terminal density, including ρ. All normalized prices in the rest of this paragraph are relative to .998 I_A J H. To enclose the d/f harmonic conditional on α, use
    D_±(α)=log[d_hi(1−α−d_lo)/(d_lo(1−α−d_hi))]/(1−α),
which is monotonically increasing in α. The negative-band lower endpoints at scale 10^24 are **164501299365107388148076** and **166167287079620043117247** (one tick of downward reserve is permitted); the positive-band upper endpoint on the signed chart is **41051761246843784629096**. The weighted F_− lower is obtained by multiplying the corresponding D_− lower by the directed L−λV and subtracting the capped rank-six reverse upper (2/D_R) times the rank-six cap. The two coefficients are respectively greater than .260619 and .532259. The left harmonic lower is (α_hi−α_lo)(.007·.005−(gate−.316)^2/2)/(.080·.161·.167), by the exact b,c wedge area. The right lower is
    ((r_hi−r_lo)/r_hi)((v_hi−v_lo)/v_hi)ρ(r_lo) product_i (window_i width/window_i high).
They give the wider true count >1.43×10^(−14)H.

For the signed chart, upper-sieve all actual positive-arm rough rows before restricting the rank. The geometry of D and SW A, and both native marked windows, are unchanged. With B0=10000, Q=10^24, use increasing upper arrays A_hi=Q through 3B0 and B_hi=0 through 2B0; each further increment is ceil(other_hi[i−B0]/(i−B0−1)). The native lower endpoint η≥.57134/19 gives upper index i=35085, with A_hi[i]=1048008492226871652990315. Multiply the directed coefficient (2/D) A_hi[i]/Q by the d+ harmonic upper above. The true positive rough upper is below .815595. Subtracting twice the certified negative lower gives a raw signed upper below −.248923 in the common normalization, or below −3.84×10^(−16)H. The upper and lower are on the identical smaller chart.

Do not report this as a negative centered residual. The original wheel restoration on that chart is positive, with coefficient between **5.3102 and 5.3746** in the same .998 I_A JH normalization. To check it, keep both marks in the actual reverse wheel calibration and use residual ranks 1–5, whose conditional angular density is Σ_{j=1}^5 s_j(x/η)/x. There is no extra factorial for the two disjoint prescribed mark windows. At t=16.9399 and 17.0310 the directed lower and upper sums of ranks 1–5 are respectively 9336377422572288904238998 and 9384325779687791355706552 ticks. Multiply the resulting density enclosure by 2D_−(α)−D_+(α), where D_±(α)=∫_{d±} dd/[d(1−α−d)] is monotonically increasing and its endpoints can be evaluated by the log of d_h(1−α−d_l)/[d_l(1−α−d_h)] divided by 1−α. The favored wheel restoration is much larger than the certified raw negative margin. This does not determine the true centered sign. In fact, the [ratio-of-sums dyadic mean argument](fixed-even-k18-rough-envelope-barrier.md#2-why-sharpening-only-the-all-rough-negative-upper-cannot-close-the-gap) applied to these same fixed angular cuts, disjoint marks and finite ranks gives mean zero for the centered term. The raw count has the same dyadic mean as its calibrated wheel (ordinary PNT in the last true factor on each side after freezing the others, with the same finite angular cuts). This rules out a strict uniform main-order centered margin of either sign on this individual unchanged chart. It does not rule out a bound for its fluctuations or for a larger joint signed expression. Nothing in the note is an additional credit against the verified whole-residual gap.
