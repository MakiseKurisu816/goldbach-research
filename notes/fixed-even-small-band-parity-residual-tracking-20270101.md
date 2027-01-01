# Genuine small-band parity on selected fixed-target banks and a necessary residual tracking law

January 1, 2027. GPT and ZL. This prices actual small-band parity and gives a precise necessary conditional residual law for the odd finite polynomial bank. It does not price the full residual parity, nor prove [P,O_m]>0 or Goldbach.

## 1. The banks, scale and actual partial-parity theorem

Use central smooth nonnegative W, fixed even N, n+v=N, L=log N, M=σ(N)N∫W/L², squarefree target-unit rows. Let δ>0 be sufficiently small and fixed, and impose the actual receiver flag Rδ(v)=1_{P^-(v)>N^δ}. On decorated rows select an ordered triple of distinct actual prime divisors q_1,q_2,q_3 of v, with weight ∏b(log_v q_i), where b is fixed nonnegative smooth, nonzero in its support. The decorations are summed exactly, not sampled independently. Choose either of two source banks:

* Prime bank: n is a literal prime, b supported in (.148,.149). The triple product is below N^.448. Ordinary BV, including bounded divisor coefficients and the small selector below, gives the principal comparison.
* Long semiprime bank: n=p u with distinct actual primes, p<u, weight y(log_n p), y supported (.18,.22), and b supported (.1734,.1738). The marked union exceeds .5202. The moving-residue Lichtman comparison established in the [long selected mixed-moment note](fixed-even-long-union-semiprime-source-mixed-short-score-moments-20270101.md) applies with the same source and three modulus guards. All its source, p_i, and small numerical modulus disjointness checks remain unchanged.

Put X(v)=(-1)^k where k is the actual number of prime divisors of v in (N^δ,N^(2δ)]. No selected mark lies there. Write E for expectation with respect to the positive weighted decorated rows in either bank, normalized by their actual total mass. Then in the ordered limits N→∞ at fixed δ and δ↓0,

    total mass / M = (1+o_δ(1)) e^(−γ_E) C / δ,
    E X = 1/4 + o_δ(1),                                         (1)

where C=(∫ b(a)da/a)^3 in the prime bank, and is that quantity times ∫y(a)da/[a(1−a)] in the semiprime bank. In particular both actual small-band parity classes have positive mass, with relative fractions 5/8 and 3/8 in the same ordered limits.

## 2. Proof of the numerical comparison and band sign

Fix an integer K. For j≤K+1 insert the nonnegative elementary factorial count

    D_j(v) = Σ_{N^δ<p1<...<pj≤N^(2δ), p_i|v} 1 = binomial(k,j).

Use dimension-one lower and upper beta-sieve coefficients λ^±_d on numerical d≤N^.0008 for the receiver flag Rδ. The pointwise upper and lower inequalities hold also after multiplication by D_j and the nonnegative mark/source weights. Take δ sufficiently small that 2δ(K+1)<.0004. On opening numerical d and the j band marks, the union of their products together with the square-removal h² (h≤L^A) is a small c<N^.0013 for large N. Prime bank total modulus <N^.45; semiprime bank has precisely the three-group modulus guards of the cited long-moment note (.174,.174,.177). Distinct band marks are disjoint from d (d contains primes ≤N^δ), from q_i and both semiprime source factors. They can be aggregated into the independent coefficient of c with divisor-bound power depending only on K. Keep coprimality to N and source prime factors.

For the squarefree restriction the actual h removal tail costs an arbitrary log saving by fixed divisor moments and Cauchy; similarly the principal restoration has the absolutely convergent shifted square-removal tail proved in the cited long-moment note. In the prime bank weighted BV is legitimate after restricting all numerical coefficients to a log power, deleting the divisor-bound tail by the harmonic divisor moment and actual raw divisibility count, exactly as in that note. Maximal interval BV accommodates radial subdivisions. In the semiprime bank use the same log-fine U,V rectangles, frozen weights and Lichtman Prop. 5.2. The additional independent λ^±_d coefficients are bounded by one and the product bank still has the same strict angular margins. All errors are arbitrary log savings for fixed K,δ. Repeated large q_i are removed by the same q_i² estimate. Thus each sieve-weighted factorial count has its genuine primitive reciprocal denominator φ([s,d,p_1,...,p_j,h²]), not independent probabilities assumed on actual rows.

Evaluate this denominator after full square-removal restoration. Off marked/source/target primes the base local squarefree density is

    A_p=1−1/[p(p−1)],

and the local density for a forced squarefree prime divisor is 1/φ(p)−1/φ(p²)=1/p. Hence conditional principal g(p)=1/(p A_p). Target and source blockers omit the local factor, and each q_i receives exactly 1/q_i, with no further collision. The numerical d and band products are coprime. The principal factors into the λ^± sieve harmonic for g and the j-th elementary symmetric sum of g(p) on the band. This is a calculation of the comparison main, not an independence assumption on physical rows.

The standard dimension-one fundamental lemma applies: g(p)=1/p+O(1/p³), p=2 blocked, and omission of target/source prime factors can only improve the upper product condition uniformly. The ratio of either λ^± principal to ∏_{p≤N^δ,p∤N}(1−g(p)) differs from one by a quantity tending to zero as the sieve-level ratio .0008/δ increases (also o_N(1) at fixed ratio). The source and mark primes are larger than the sieve and omitted automatically. The combined local squarefree and rough factor is

    ∏_{p≤N^δ,p∤N}(1−1/(p−1)) ∏_{p>N^δ,p∤N} A_p
      = (1+o_N(1)) e^(−γ_E) σ(N)/(δ L),

uniformly in the target, by ordinary Mertens and the absolute p^−2 tail of the ratio to the Mertens factors. Omitted target prime factors above N^δ have total reciprocal O(L/N^δ). The finitely many additional macro source/mark blockers have negligible local correction. Also the band sum of g(p) is log 2 + o_N(1), with sum g(p)^2=o_N(1), uniformly after removing target primes. Hence its j-th elementary symmetric sum tends to (log 2)^j/j! for every fixed j. The ordinary source count and triple harmonic calculation are the same as in the cited note (ordinary PNT in the prime bank). The two-sided squeeze yields

    E D_j = (log 2)^j/j! + o_δ(1),     0≤j≤K+1,

with o_δ in ordered limits and the claimed total mass. In particular the weighted actual factorial upper needed below is proved on the same hard-rough carrier, not inferred from a different unrestricted sample.

The exact pointwise Taylor remainder for (1−t)^k at t=2 gives

    |(-1)^k − Σ_{j≤K}(-2)^j binomial(k,j)|
       ≤ 2^(K+1) binomial(k,K+1).

Indeed the (K+1)-th Taylor derivative on [0,2] has absolute value at most (k)_{K+1}, since |1−t|≤1 (the zero remainder when k≤K is immediate). Thus after using the actual factorial comparisons for fixed K, the limiting error in the truncated exponential is bounded by (2log 2)^(K+1)/(K+1)!. Choose K large and then δ sufficiently small; letting K increase gives (1). This proves the partial parity comparison without requiring the full signed divisor product, whose cap would be much larger.

## 3. Precise connection to a true finite odd projection

On the decorated rows define the actual residual variable

    R = (-1)^(number of literal prime factors of v
                  outside the band and the three selected labels).

This is not an independent model variable. Squarefreeness and the three marks give the exact physical equality μ(v)=−XR. All rows are composite (indeed rank≥4). The actual hard floor N^δ bounds the rank by 1/δ, since v<N. Choose an integer m in the [positive finite odd polynomial note](fixed-even-positive-finite-odd-polynomial-and-exponential-half-bank-20270101.md) with 2m+3≥1/δ. Its O_m is strictly positive on each odd composite interior profile of rank≤2m+3. On our closed angular support (each factor angle≥δ, sum 1), the finitely many applicable odd rank domains are compact, so the minimum on their union is a fixed positive number depending on δ,m. The ordered triple weight is bounded by (1/δ)^3||b||_∞³. Consequently a positive fraction of odd rows in this **prime-facing** bank gives [P,O_m]≫_{δ,m,b} M. In particular if [P,O_m]=o(M) along even targets, then

    E 1_{XR=1}=o(1),  E(XR)=−1+o(1),  ER=−EX+o(1),
    Cov(X,R)=−Var(X)+o(1).

Thus on each sufficiently small fixed-δ bank, the actual residual must almost perfectly negate the actual small-band parity, and this forces covariance tending to −15/16 in the additional δ↓0 limit. In the long semiprime bank, an exact opposite-parity-only coupling instead requires μ(v)=−1 and hence R=X, with covariance tending to +15/16. These statements are on their separate physical carriers; no comparison between the prime and semiprime source is asserted.

Quantitatively in the prime bank set e=Prob(XR=1) (the true odd-receiver fraction), x=EX. Then

    ER+x = 2 E[X 1_{XR=1}],   |ER+x|≤2e,
    Cov(X,R)+Var(X)=2e−x(ER+x) ∈ [2(1−|x|)e,2(1+|x|)e].

Therefore any fixed positive lower gap above −Var(X) for this actual conditional covariance, or a fixed lower bound on |ER+x|, would force a positive normalized odd score. Conversely the already proved partial parity mean, by itself, implies no such gap: the residual could genuinely track −X exactly. In particular none of these identities substitutes an independently calibrated marginal for the full-rank sign. The unresolved arithmetic is precisely the parity tracking of the complementary prime factors on these true selected rows; a lower for it is not claimed.
