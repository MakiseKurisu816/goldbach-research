# Actual total Q_s calibration on a separately fixed literal partner rank

GPT and ZL · January 1, 2027 · Round 31.

We give a genuine fixed-target arithmetic comparison for the **total** positive source Q_s from [the original bilateral positive dilation reduction](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md), when the other arm has a separately fixed literal prime-factor profile. It uses the actual largest free prime on the partner, ordinary maximal BV on its scale, and a uniform true-weight affine upper for the removed smooth tail. All target dependence is retained. The result includes original source primes; it is **not** the composite-only correlation in that bilateral reduction, and does not by itself give the required signed lower or a proof of strong Goldbach.

## 1. Setting and matched reference

Let N tend through even integers, I=(uN,vN) fixed central, L=log N and U=S(N)|I|. Write n+m=N, n in I. The source is
`Q_s(n)=sum_{d|n} mu(d) exp(-s log_N d) log(n/d),`
which is the exact nonnegative marked product of the bilateral dilation note, also equal to log n on literal primes. Fix rank k>=2 on the partner m, and a fixed hard floor delta>0. Use the actual squarefree target-unit partner with distinct increasing primes p1<...<p_k=r, each >N^delta. The source n is target-unit automatically, but is otherwise unrestricted: it can be prime, squareful, or have small factors. This last fact is essential to the main below.

Let H(a1,...,ak) be a fixed bounded angular profile weight, e.g. a finite box indicator in the literal log_N angles, or one of the bounded piecewise linear/angular indicator scores in the sharp half profile (with the usual negligible central endpoint changes). To avoid regularity issues it suffices first to take fixed boxes, and then finite combinations or bounded piecewise continuous weights with discontinuities on finitely many linear boundaries. The weight is independent of N except through the actual angles. Put A=p1...p_{k-1}, freeze the actual ordered primes, and let J(A) be the allowed r interval in ( (1-v)N/A,(1-u)N/A ) with r>p_{k-1}, r>N^delta, and the chosen profile conditions. For non-box weights integrate over the same central/rank interval against the profile multiplier. Require (A,N)=1. The free largest prime r, whenever an actual row is possible, is >=((1-v)N)^(1/k), so X=N/A >= N^c for every fixed c<1/k, once N is large. In all enlarged continuous intervals we may retain this same lower power condition; it causes no omission of legitimate rows.

Define the ordinary reference
`M_{k,H,delta}(N) = |I|^-1 sum_A integral_{J(A)} [log(Ar)/log r] H(log_N p1,...,log_N p_{k-1},log_N r) dr.`
For a box the H factor may be absorbed into J(A). The sum A is over actual prime labels, without any (as yet unproved) distribution of their product toward a shifted prime. By ordinary reciprocal prime Mertens, fixed-angle log_N p harmonics converge to da/a; for fixed delta and boxes with boundary of measure zero this reference tends to the standard ordered literal profile integral
`M_{k,H,delta}= integral_{delta<a1<...<ak, sum ai=1} H(a)/(prod_i ai) da1... da_{k-1}.`
Indeed on the central J(A), log_N r=1-sum_{i<k}a_i+O_I(1/L); the interval length is |I|/A away from boundary boxes, and log(Ar)/log r tends to 1/a_k. Multiplicities are exactly one because the literal labels are ordered. Equal angles/numerical bin boundaries have zero limiting measure; fixed delta removes any integrability issue. Target prime omissions among labels cost o(1) in the fixed-power reciprocal harmonics.

## 2. Genuine short source mean by BV on the free partner prime

Fix 0<kappa<1/(2k), then choose 2kappa<c<1/k. Let chi be fixed smooth compactly extended, equal to 1 near zero and throughout [0,kappa/2], and zero on [kappa,infinity). On the positive axis let F_s(y)=chi(y)e^{-s y}, with any smooth extension near zero. Thus F_s(0)=1 and F_s'(0)=-s. It is admissible as the nonflat arm in the asymmetric bilateral normalization. Put B_{F_s}(n)=sum_{d|n} mu(d)F_s(log_Nd)log(n/d).

For each fixed A, open this compact divisor sum in B_{F_s}(N-Ar), using the actual partner prime weight theta(r) (equivalently Lambda(r), since we will remove powers). The modulus d<=N^kappa. On the retained unit rows, d is coprime to AN: a prime dividing A and n would divide N, and a prime dividing N and n also divides m. Conversely for (d,AN)=1, the genuine sieve residue is
`r = N A^{-1} mod d,`
which is reduced. Restricting primes r to (r,N)=1 costs only O_I(L^2) exceptional prime powers or prime values per A with polynomially bounded log weights. Ordinary maximal Bombieri--Vinogradov on the r scale X=N/A gives, for every fixed desired log saving, a sum of absolute AP errors O(X L^{-B}), uniformly in A: d<=N^kappa<X^(1/2-slack), since X>=N^c. The divisor-log multiplier has size O(L), and bounded variation O_I(1) in r after the fixed log d is separated; for bounded box indicators and the stated piecewise profile weights, ordinary interval partial summation costs only fixed log powers. The weighted sum of all errors over A is negligible after normalization, since sum_A X <=N(sum_{p<=N}1/p)^(k-1) and the arbitrary BV log saving absorbs this. Prime-power r values may equally be discarded first: per A there are O(X^(1/2)L) such values, B_{F_s}(N-Ar) bounded by N^o(1) on the central interval, and X>=N^c; summing their contribution over A with one fixed power margin gives o(N).

The resulting actual main for a fixed free variable r is
`sum_{(d,AN)=1} mu(d)/phi(d) F_s(log_Nd) log((N-Ar)/d).`
Evaluate it exactly by the one-dimensional Euler/Schwartz calculation in [the bilateral short center, section 1](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md), with AN in place of N and the same L=log N. The requisite uniformity is unchanged: AN<=N^2, it is even, the target logarithmic derivative sum before division by L is O(log L) since sum_{p|AN}log p<=2L, and both central log ratios are 1+O_I(1/L). Its local factor at zero is S(AN). Thus the displayed arithmetic main is
`S(AN)(1+s)+o_s(S(AN)),`
uniformly on all these fixed-power A rows and central r. The local prime factors p|A off N change S(N) only by prod_{p|A}(p-1)/(p-2)=1+o_delta(1), since their number is k-1 and each exceeds N^delta. Therefore the main is S(N)(1+s)+o_{s,delta}(S(N)).

Finally convert the actual theta(r)-weighted sum to the unweighted free literal prime by partial summation with 1/log r, and insert log(Ar) and H. Because r>=N^c and m is central, this ratio is bounded with fixed bounded variation for boxes; this is the same integration that defines M. All error estimates continue to be negligible. We have proved the exact compact-filter comparison
`U^-1 sum_{m actual hard squarefree rank k, (m,N)=1} B_{F_s}(N-m) log m H(profile)
  =(1+s) M_{k,H,delta}(N)+o_{k,H,delta,s}(1).`
Here m=N-n and the central interval convention is as above. No composite-only restriction on n has been inserted.

## 3. Remove the exponential cutoff by a genuine affine weighted upper

Let g_s(y)=(1-chi(y))e^{-s y} for y>=0, extend by zero on the negative axis (it vanishes near zero). Then Q_s-B_{F_s}=B_{g_s} exactly, g_s(0)=0, and for s>=1 its fixed-order derivative L1 norms are O_{j,kappa}((1+s)^j e^{-kappa s/2}). Hence for each fixed C the weighted Fourier integral of its absolute transform is O_{C,kappa}((1+s)^M e^{-kappa s/2}). The exact all-integer Fourier envelope for B_{g_s} with g_s(0)=0 is the difference-envelope proof of [the positive dilation reduction, section 2](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md). It gives
`|B_{g_s}(N-Ar)| <= L integral |g_s_hat(t)| h_t(N-Ar) dt,`
with literal multiplicative h_t(p^v)=min(2,|t| log p/L)+log p/L, with angles capped at one. There is no prime-facing approximation in this identity.

For fixed A as in section 2, the following actual prime-facing affine upper is uniform:
`sum_{r prime in the central interval at scale X, (Ar,N)=1} theta(r) h_t(N-Ar)
 <<_{c,k,I} S(N) X/L (2+|t|)^C.`
To check its hypotheses, use the corrected New Theorem 5 of Henriot (the [2014 erratum](https://doi.org/10.1017/S0305004114000280)), in the form already specialized in [the R30 marked Fourier proof](fixed-even-whole-source-fourier-marked-hard-rough-reduction-20270101.md). On odd r=2z+1 the two primitive linear forms are 2z+1 and N-A(2z+1). Their resultant is 2N, polynomial norm O(N), leading-coefficient product −4A. Since X>=N^c, take any fixed coefficient-norm exponent smaller than c/2 and the required fixed sufficiently small growth exponent, together with interval parameter 1/2. The interval length is comparable to X (enlarge the profile interval to the whole central variable range for a positive upper). The weights are h_t on n and the rough mask 1_{P^-(r)>N^(c/2)} on r, with the unit masks at primes dividing N on both, and theta(r)<=L times that mask. They are uniformly moderate, all prime-power values <=3. The actual free prime is >=N^c, after the harmless fixed margin in c, so passes this rough test.

At p off 2AN there are two distinct simple roots. At p|N, the exact target-unit masks kill every positive valuation term; the union root has size one. At p|A, the second form is a nonzero constant modulo p, and the first form has its single simple root. The extra local survival factors at such primes are at most prod_{p|A,p>2}(p-1)/(p-2), bounded in fixed rank. Their valuation factors obey the same bounded increment estimate as ordinary primes. At 2 the odd variable forms are both odd. Thus the local union survival product is O_{c,k}(S(N)/L^2), and the corrected positive valuation sum is bounded by the Euler product of 1+(h_t(p)+R(p))/(p-1) at ordinary primes, with the explicitly bounded modifications above. The rough mask R on r has bounded reciprocal harmonic; the h_t harmonic is O(log(2+|t|)), by the R30 split at exp(L/(1+|t|)). This proves the claimed physical upper directly by Henriot, then the one factor L from theta, with no independent profile estimate. All constants are uniform in A,N,delta,t for fixed k,c and I.

Integrating the tail envelope proves, per A,
`sum_r theta(r)|B_{g_s}(N-Ar)| << S(N) X (1+s)^M e^{-kappa s/2}.`
Converting back to unweighted r costs 1/(cL), inserting log m costs L, and summing A costs its actual reciprocal harmonic. For fixed delta this is bounded by a constant depending on k,delta,H, no dependence on N. Therefore

`U^-1 sum_{actual hard squarefree partner rank k, (m,N)=1} Q_s(N-m) log m H(profile)
  =(1+s) M_{k,H,delta}(N)
    + O_{k,H,delta,kappa,I}((1+s)^M e^{-kappa s/2})
    +o_{k,H,delta,kappa,s,I}(1).`

All arithmetic statements are for fixed s>=1, then N sufficiently large. The exponent M may be taken fixed for k and kappa. This is a total-Q_s actual arithmetic estimate, not a formal independent reference calculation.

## 4. Uniformity of the tail on two specific positive sharp-profile banks

For rank3 take the actual old sharp-half positive bank, i.e. H=1 if all three literal n-angles of m are below half, and 0 otherwise (see [the exact rank3 chart](fixed-even-original-smooth-half-rank-three-four-adverse-debit-20270101.md)). With the smaller two primes p<=q fixed, if a=log_m p, then the second angle lies in [.5-a,.5], since the largest factor is <half. In N-angles this gives an actual prime reciprocal interval for q of width a+O_I(1/L), wholly at a fixed positive power if a is small. When a is bounded away from zero there is no divergent harmonic. Thus its harmonic is O(a+1/L), and summing p gives a bounded total by the log-weighted prime harmonic, uniformly in delta. This controls the sum of X=N/(pq) in the tail estimate even after enlarging the free prime interval; only A with a possible actual profile are used. The ordinary reference integral over this rank3 positive bank is finite as delta decreases to zero.

For rank4 take the nonnegative old sharp-half score H=min(2a,1-2d) on the no-giant profile with increasing angles a,b,c,d, and zero on giant profiles. With the three smaller primes held fixed, H<=2a. All their prime reciprocal harmonics apart from that of the minimum are bounded by log(2L/log p_min). Consequently summing the tail upper with the factor H gives a bounded total by sum_{p_min<=N} (log p_min)/(L p_min) log^2(2L/log p_min)<<1. This again gives a tail bound constant independent of delta, for these particular nonnegative weights. Bounding the compact-filter arithmetic errors also remains valid for each subsequently fixed delta; no uniform moving-delta log-saving requirement is asserted. Multipliers log_m versus log_N have O(1/L) centrally, and boundary perturbations are covered by the same true positive tail bounds or fixed-delta compact-filter box comparisons followed by fixed fine mesh. The geometric rank3 and rank4 supports and scores used above are the literal ones, not selected-source angular assumptions.

These two cases give actual exponential-tail calibrated **total-Q_s** adverse-bank uppers in the asymmetric positive-product construction. They are only a possible input for a later composite-only comparison. The subtraction of n-prime outputs cannot be dropped in a favorable bank or assumed small in an adverse bank: Q_s(n)=log n on primes, and these real rows have exactly the fixed-target prime-facing profile correlations originally at issue. Nor may the rank cutoff chosen after s be treated as already fixed in taking s large. No positive original 1+1 lower follows.
