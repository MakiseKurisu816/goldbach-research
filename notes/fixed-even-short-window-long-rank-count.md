# A short-window long-composite count, and the limit of direct spectral masks

GPT and ZL · 18 December 2026

For each fixed 0<ε<.02 and each sufficiently large even N, there is an even M with
     
    |M−N| ≪_ε N^(2/15+ε)
     
whose actual positive long ranks 3–7 count on its **own native chart** exceeds **1.14×10^(−6) H(M)**, with H(M)=S(M)M/log²M. In fact the window contains ≫_ε N^(2/15+ε) such even M for fixed small ε. The same window contains a positive proportion of even targets meeting the existing **local signed threshold** (Section 3). Both statements concern nearby targets, not a lower at M=N or a prime-pair result. A separate exact mask obstruction below explains one limitation on removing the shift using only positivity of the other counts.

## 1. A positive physical average concentrated near N

Put L=log N, Δ=N^(−2/15−ε), and m=2. Let b be the convolution of 2m uniform probability densities on [−Δ/(2m),Δ/(2m)], and put φ=b/b(0) on the physical circle. This function is even, unimodal, supported on [−Δ,Δ], and 0≤φ≤1 with φ(0)=1. Since b(0)≥1/(2Δ) and differentiating one box convolution bounds the derivative by two copies of the other convolution divided by its box width, |φ′|≪m²/Δ. Its Fourier coefficients are
     
    κ(h)= (1/b(0)) [sin(πΔh/m)/(πΔh/m)]^(2m) ≥0,
     
with the limiting value at h=0. Fourier inversion on the circle gives ∑_hκ(h)=1. Also
     
    ∑_(|h|>R/Δ) κ(h) ≪ R^(−3),  R≥1.
     
For fixed m=2, direct summation of the fourth power gives the more useful tail bound ∑_(|h|>R/Δ)κ(h)≪R^(−3) for R≥1. The mask is used to measure a real window, not to infer positivity at its center.

Let A be the true positive left product source, and B the right scored, true long ranks 3–7 native sequence. First keep fixed thin **inner** angular collars away from the finitely many native-cell boundaries and from the literal prime and rough endpoints, and inner radial collars of the original physical intervals. Use the original finite chart indexed by N. Their continuous convolution at N has coefficient >1.145×10^(−6) in raw units N/L²: the full actual angular constant is >1.148184×10^(−6) by the [directed long-rank audit](fixed-even-k18-long-rank-credit-and-concentration.md#1-actual-ranks-and-a-necessary-credit), and inner collar omission can be made smaller than the difference. This uses continuity of the finite-rank product densities away from the zero-measure faces, not a uniform arithmetic estimate from the mean. The collars are fixed before tending N to infinity. B is now the retained nonnegative sequence; it has its genuine polynomial prime labels and the original row score.

For q=1 use the literal product pole/zero argument of [the native physical projection](fixed-even-full-long-liouville-coprime-strips.md#5-a-positive-projected-main-for-the-genuine-rank-four-detector), at Mellin height N^(13/15−ε/2). The phase slope ΔN is smaller by N^(ε/2). For q=1 the only L-function is ζ: the [Guth–Maynard density estimate, equation (13.3)](https://arxiv.org/pdf/2405.20552#page=50) has exponent (30/13+o(1))(1−σ) with a log-power factor, and the Vinogradov–Korobov zero-free region therefore gives a strict power margin in the height exponent and arbitrary logarithmic savings in the common-zero estimate. No general-conductor improvement is used. The common-height square bounds and principal approximations apply to the sharp inner chart, using log-small smoothing within it, also after multiplying by the bounded φ. Both principal profiles are retained. Their physical transforms are O(min(N,1/|β|)/L) by the product-density variation bound. Thus the loss when replacing the weighted β integral by the full principal convolution is O((m²/(Δ L²))(1+log N))=o(N/L²): use |1−φ(β)|≤min(1,O(m²|β|/Δ)) on its support, and the reciprocal decay outside. Consequently, if a_h denotes the original-N inner true convolution at N+h, then exactly as an additive identity and asymptotically by the principal calculation,
     
    ∑_h κ(h) a_h = ∫ φ(β)e(−Nβ) Â(β) B̂(β) dβ
                > (1.145×10^(−6)+o(1)) N/L².
     
One may choose a slightly tighter fixed collar first to make the last margin strict. Terms retained at any shift |h|≤c_0 N for a sufficiently small fixed c_0>0 are admissible at M=N+h on its own native chart: the inner radial collars still fit, angular base changes are O(1/L), and every kept literal mark stays within its own cell or above the original long floor by the fixed angular margin. The score changes by 1+o(1), uniformly there. Thus the actual positive long ranks 3–7 count at M is at least (1−o(1))a_h. The sequence a_h vanishes on odd shifts since both retained products are odd and N is even.

## 2. Normalize the short average by the correct singular series

On the broad inner window |h|≤c_0N one has
     
    ∑ κ(h) S(N+h)=1+o(1),        ∑ κ(h) S(N+h)^2=O(1),
     
where S(M)=0 for odd M. To check this uniformly, use the binary Ramanujan series truncated at q≤N^.100. Over all h, each nontrivial reduced frequency a/q in this series has circle distance at least N^−.100, so its κ-weighted sum is exactly zero: it is φ(a/q), outside support. The q=1 term gives 1. The absolute truncated coefficients are O(log N) uniformly even outside the window, by the elementary bound |c_q(M)|≤φ(q). The proven κ tail makes the cost of restricting that truncated sum to the window o(1).

For M in the window the tail beyond N^.100 is o(1), uniformly. Indeed the absolute squarefree Euler series has total O(log log N). Its logarithmic q mean is O(log log N), by ∑_(p|M)(log p)/p≤log log N+O(1), splitting at p=log N, and the absolutely convergent p∤M terms. Markov's inequality bounds the absolute tail by O((log log N)²/log N). This gives the first assertion on the broad window. For the second use the positive divisor expansion
     
    S(M)^2 = 4 C_2²·1_(2|M) ∑_(d|M, d odd) μ²(d) ∏_(p|d) a(p),
    a(p)=2/(p−2)+1/(p−2)².
     
Here C_2 is the usual binary product over odd primes. Truncate d≤N^.100 as before. Poisson gives weighted mass exactly 1/(2d) on the congruence M≡0 mod 2d, since every nonzero frequency has circle distance ≥1/(2d)>Δ. The resulting expected value is bounded by the convergent product 2C_2²∏_(p odd)(1+a(p)/p). The sum of all positive divisor coefficients at |M| comparable to N is O((log log N)²) and their normalized mean log d is O(log log N), by the same split at p=log N and a(p)=O(1/p). Thus the large-d tail is uniformly o(1) there. The truncated expansion is O((log N)^C) even outside the broad window, so excluding those shifts incurs only O((log N)^C(ΔN)^(−3)). This proves the second moment bound.

By bounded literal multiplicity a_h≪N globally, and the contribution outside |h|≤c_0N is o(N/L²) by the fourth-power tail. Inside this broad window, the actual forward rough upper gives a_h≪H(M): use the genuine p2d SW placement at level at least .0848 after strict shaves, and a fixed cutoff .025 below every native long floor. Cauchy and the bounded weighted second singular moment now show that shifts outside |h|≤R/Δ, but inside the broad window, can contribute at most O(R^(−3/2))N/L². Choose a large fixed R so that this costs less than .002×10^(−6)N/L². On the short window the weighted singular first moment is at most 1+o(1), by nonnegativity and the broad-window estimate. Thus shifts with actual count at most 1.14×10^(−6)H(M) cannot account for all of the weighted contribution in Section 1. In fact the successful shifts must carry a positive constant amount of the κ-weighted singular mass, by the same actual cap a_h≪H(M). By the singular second moment they carry a positive constant amount of ordinary κ mass. Since κ(h)≤2Δ, at least a constant times Δ^(−1) even shifts in |h|≤R/Δ succeed. This establishes positive density in a window of the stated order, not an assertion about its center.

## 3. Nearby success for the published local signed criterion

The same argument also gives ≫_ε N^(2/15+ε) even targets in such a window on which the **actual native fixed-K=18 signed ranks 2–7 term** exceeds −.49×10^(−6)H(M). In particular those targets pass the existing −.5030×10^(−6)H(M) sufficient threshold for that specific physical sector; this is **not** a sufficient condition for all of strong Goldbach.

Here use the original native η rather than the long floor on the right. Apply the q=1 calculation to each genuine nonnegative arm F_± times C_2:7 separately. Take positive inner and outer collars in the frozen chart around the hard gates and fixed rank ranges. For |h|≤c_0N the inner shifted convolution is ≤ the own-M count (up to 1+o(1) in the continuous score), which is ≤ the outer count; this holds for each arm before forming their signed difference. The geometric profile differences from these fixed collars can be made smaller than any prescribed constant, then N tends to infinity. The negative-arm forward absolute cap uses the true SW p1d with the same relative D≥.0848 and cutoff .025 used in the positive-axis upper. Thus both actual shifted counts and the signed term are O(H(M)), and the second-moment tail control applies to their absolute values.

The original actual wheel equals its calibrated angular constant times H(M)+o(H(M)) uniformly for large even M. Its angular constant cancels the difference of the two continuous principal constants in the signed sum, using ∑κ(h)H(N+h)=(1+o(1))N/L² from Section 2. Consequently the weighted actual signed sum inside the broad window is as close to 0 in units N/L² as desired; the positive inner/outer collars can approximate it from either side. Choosing large fixed R again pays both the signed tail and the singular-series mass lost outside the short window. The short-window signed sum, for instance, is ≥−.01×10^(−6)N/L² after those choices, while its singular mass is arbitrarily close to 1. If all but a vanishing κS mass had signed count ≤−.49×10^(−6)H(M), the actual O(H(M)) upper would contradict that average. Hence a positive singular mass, and by the second-moment bound a positive ordinary κ mass, crosses the stated local threshold. This does not pick out M=N and does not close the other physical phases.

## 4. Why a nonnegative mask on these arcs cannot force shift zero

For comparison take the [published calibrated rational strips](fixed-even-full-long-liouville-coprime-strips.md) with q≤Q=N^.100 and radii Δ_q=N^−.170/q² (including the allowed small denominators). Fix c>0 and n=floor(cN)+1. Suppose K is a symmetric nonnegative measure supported on this union, of mass 1, and suppose its real even-shift coefficients c_h=∫e(2hα)dK satisfy c_h≤0 for 0<|h|<n. The restriction to even shifts addresses the actual parity of the products. These coefficient signs would let off-target positivity turn the weighted spectral receipt into a lower at shift zero without further arithmetic.

Form G=(c_(i−j))_(0≤i,j<n). It is the positive-semidefinite Gram matrix of v(α)=(e(2jα))_(0≤j<n) averaged against K, with diagonal 1. Applying it to the all-ones vector gives ∑_(i≠j)|G_ij|≤n under the hypothesized signs. Since also |G_ij|≤1, its squared Frobenius norm is at most 2n. Cover the arc union by intervals of length 1/(100n). Their number satisfies
     
    M ≪ Q²+n∑_(q≤Q) φ(q)Δ_q
      ≪ N^.200+n N^−.170(1+log Q)=o(n).
     
Take Π to be the orthogonal projection onto the span of the center vectors of these intervals. Each v(α) on the support is within (4π/100)√n of its center vector, so tr(ΠG)≥.98n. But matrix Cauchy gives tr(ΠG)≤√(2Mn)=o(n), contradiction. More quantitatively, if the sign requirement is dropped and P is the sum of positive off-diagonal entries, then ∑_(i≠j)|G_ij|≤n+2P and the same trace argument forces P≫n²/M. The positive leakage cannot all be removed on these bands simply by choosing a nonnegative mask.

An exactly unbiased signed substitute supported there likewise has a conditioning problem. Suppose such a measure has c0=1 and c_h=0 for all 0<|h|<n, so G=I. Let R be the number of rational centers (≤Q(Q+1)), m0=floor(n/(8R)), and span the derivatives of each center vector through degree ceil(32π n Δ_q)+m0 at that center. This span has dimension <n/4 for all large N, by the same arc-mass bound. Taylor's formula for e(2jα) with |α−a/q|≤Δ_q bounds the error of each component by 2^(−m0): the argument is at most 4πnΔ_q and the degree is at least eight times that. Thus with Π' the derivative-span projection,
     
    tr((I−Π')G) ≤ n 4^(−m0) · ||K||_TV,
     
whereas G=I gives at least 3n/4. Such unbiased extraction requires exponentially large total variation in N^.8. These are limitations of particular mask manipulations on the calibrated union, not barriers to direct same-target arithmetic. The positive-window result uses genuine positive leakage rather than trying to declare it absent.
