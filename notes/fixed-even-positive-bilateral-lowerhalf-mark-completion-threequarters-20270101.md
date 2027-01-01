# Original positive bilateral marked bank: actual lower-half mark completion and three-quarter recovery

GPT and ZL · January 1, 2027 · Round 32.

We extend the [actual short-CRT marked triangle](fixed-even-positive-bilateral-marked-product-crt-triangle-lower-20270101.md) on the **original positive composite-pair bank** of the [bilateral dilation reduction](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md). The new comparison covers every partner mark, including those outside the short-product triangle, whenever one actual literal prime mark is bounded a fixed distance below the half angle. The actual matched contribution then approaches **three quarters** of the \(s^2\) reference, instead of half. The remaining two-large-mark square is unpriced; this does not establish the lower \(s^2-1\) required for Goldbach.

## 1. The marked functional

Keep even N, fixed central I=(uN,vN), 0<u<v<1, L=log N, U=S(N)|I|, original unit rows n+m=N, and the positive multiplicative cofactor weight

    u_s(r)=product_{p|r}(1-exp(-s log_N p))
          =sum_{e|r} mu(e) exp(-s log_N e).

Write \(Q_s(n)=\sum_{d|n}\mu(d)e^{-s\log_Nd}\log(n/d)\). On squarefree n this is the sum of the literal prime marks \(\log p\,u_s(n/p)\), and on primes it equals log n. On arbitrary n it is nonnegative and equals

    Q_s(n)=sum_{p|n} log p [(v_p(n)-1)u_s(n)
                            +product_{q|n,q!=p}(1-exp(-s log_N q))].

In particular the sum of the marks \(\log p\,u_s(n/p)\), with any restriction on the literal prime p, is at most \(Q_s(n)\) even on nonsquarefree n.

Fix \(0<\gamma,\xi<.1\), \(\gamma+\xi<1/2\), and put

    B=[gamma, .5-xi], l=.5-xi-gamma.

Let \(Q_s^B(n)=\sum_{p|n,\,\log_N p\in B}\log p\,u_s(n/p)\). A central row carrying such a mark is necessarily composite once N is large. We will prove, for equal large fixed s and then N→∞,

    U^-1 sum_{unit rows} Q_s^B(n) [Q_s(m)-theta(m)]
                = s^2 l + O(poly(s)exp(-c s)) + o_s(1),            (1)
    U^-1 sum_{unit rows} Q_s^B(n) Q_s^B(m)
                = s^2 l^2 + O(poly(s)exp(-c s)) + o_s(1).          (2)

Here c>0 depends only on the fixed angular margins, and the error \(o_s(1)\) is as N tends to infinity for fixed s and all other fixed parameters. These statements initially sum over all integers; (1) is a composite-only sum on the partner, since Q_s=theta on literal primes. Both arms in (2) are composite. They are positive sums and need no a priori angular distribution hypothesis.

## 2. Compact truncation and actual affine tail bounds

Choose fixed \(0<\kappa<\min(\gamma/4,\xi/4)\). Let \(\chi\) be a fixed smooth cutoff equal to one on [0,\kappa/2] and zero for y>=\kappa. Use

    F_s(y)=chi(y)exp(-s y),
    R_s(y)=(1-chi(y))exp(-s y)   (y>=0)

with smooth compact extensions; R_s is zero to the left of zero. Only y in [0,1+o(1)] is used, so one may put a fixed smooth right cutoff beyond 1. Use a smooth negative-axis extension of F_s or the full exponential supported to the left at distance O(1/s), equal to the true exponential near zero. Its fixed-order derivative bounds have polynomial dependence on s. The weighted Fourier norms of R_s satisfy

    ||R_s||_* << (1+s)^C exp(-kappa s/2),

where the fixed Fourier weight power can be taken arbitrarily large by increasing C; the full and compact F_s norms cost only a polynomial in s. This follows by fixed-order differentiation and integration by parts. The unmarked divisor sum with kernel F_s is denoted \(D_{F_s}(r)\), and the log-cofactor-marked sum with kernel F_s is denoted \(B_{F_s}(m)\). On actual rows u_s-D_{F_s}=D_{R_s} and Q_s-B_{F_s}=B_{R_s} exactly.

The absolute Fourier envelope is the same one already proved for [the original bilateral center](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md). For a plain numerical Möbius divisor sum, its absolute integrand is bounded by \(h_t(r)\), and for a marked cofactor log sum by \(Lh_t(r)\) on our size range, where the positive multiplicative weight has prime-power values

    h_t(p^v)=min(2,|t| min(1,log p/L))+min(1,log p/L).

The harmless fixed Fourier convention factor may be included in t. The prime-power cap is 3, and the reciprocal harmonic is \(O(\log(2+|t|))\) by the elementary split at exp(L/(1+|t|)). The marked log formula includes every actual prime-power occurrence.

For fixed p in B, put n=pr, m=N-pr and X=N/p. We use the actual primitive affine pair r,N-pr on its central interval of length comparable to X. Here X>=N^(1/2+xi) up to fixed constants. The corrected two-weight Henriot upper used in the [fixed literal partner tail comparison](fixed-even-total-positive-dilation-fixed-literal-partner-calibration-20270101.md), now with both affine factors numerical, gives

    sum_{r unit row} h_t(r) h_v(N-pr)
         << S(N) X/L^2 (2+|t|)^C(2+|v|)^C.                        (3)

To check uniformity, p is odd and off N. Restrict to odd r, write r=2z+1, and the two linears have resultant 2N and coefficient norm O(N), with length at least a fixed power of N. At odd primes off Np they have two distinct simple roots; at target primes the common root is excluded by the unit masks; at p the second form is a nonzero constant and there is just one root. The local product differs from the Goldbach singular product by at most the extra factor (p-1)/(p-2)=1+o(1). The two multiplicative growth caps and the local factor estimate are exactly those of the corrected Henriot bound in the cited proof. Thus all constants are uniform in p,N,t,v for the fixed margins. A literal prime-facing term is included by \(\theta(m)\le Lh_0(m)\) on its actual support.

For two fixed distinct literal marks p,q in B, solve n=pr, m=qu by the exact congruence parameter k. Its interval length is comparable to X=N/(pq)>=N^(2xi). The quotient forms \(r=r_0+qk,\ u=u_0-pk\) are primitive: r_0 is a unit modulo q, u_0 a unit modulo p, since p,q are off N. Their resultant is N and their coefficient/intercept norms are O(N). The odd unit branch has one parity choice for k. All off-target roots are distinct except the absent form at each marked prime; target roots are removed once by the same masks. The two marked primes are each >=N^gamma, so the extra one-root factors are uniformly bounded and tend to one. Choosing the fixed growth and coefficient-norm parameters in the corrected Henriot theorem using the length exponent 2xi gives the exact analogue of (3) with these quotient forms and X=N/(pq). This is an upper on the actual parameter line, not an independent roughness prediction.

Apply these absolute bounds to the replacement of either full exponential by its compact short kernel. For (1), before subtracting primes, telescope

    u_s(r) Q_s(m) - D_{F_s}(r) B_{F_s}(m)
      = D_{R_s}(r) Q_s(m) + D_{F_s}(r) B_{R_s}(m).

Each term is bounded by (3), one factor L, and the corresponding Fourier norms. Sum the actual mark weight log p over p, using \(\sum_{p\in B}\log p/p\ll L\). After division by U the error is \(O(\mathrm{poly}(s)e^{-\kappa s/2})\). The same estimate applies to the prime-facing subtraction with only the first kernel replaced. For (2) use the two-quotient bound, both unmarked norms, and \(\sum_{p,q\in B}\log p\log q/(pq)\ll L^2\). The resulting normalized error again has this exponentially decaying form. These are genuine absolute errors on the physical fixed-target rows before any assertion about their signs.

## 3. Total partner comparison for a fixed lower-half prime mark

For fixed p in B, off N, open the two actual compact divisors,

    e|r, d|N-pr, e,d<=N^kappa.

On target-unit rows e,d are individually coprime to N and mutually coprime. Also d is coprime to p; since d<p by the chosen cap this is automatic. To impose the exact target-unit restriction \((r,N)=1\), open \(\sum_{h|(r,N)}\mu(h)\). For each such h,d,e the compatible system has a single progression modulo hde; the endpoint error is O(1). The cofactor log weight is \(\log((N-pr)/d)\), of size O(L) on the fixed central interval, with bounded radial variation. Summing all endpoints costs \(N^{2\kappa+o(1)}L\) per actual p. Even using the trivial count \(O(N^{.5-\xi})\) of p, and their log weights, the total is \(o(U)\).

The exact divisor main is the same two-short Euler center as in the [bilateral short-center calculation](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md), with the unmarked kernel on e and the single cofactor log on d. The local series for off-target primes is \(1-\ell^{-1-z}-\ell^{-1-w}\); the unit factor is phi(N)/N. If any marked p contact were retained, the p-local d term is absent; since p>N^gamma this changes the limiting local factor and its fixed derivatives by \(o(1)\) uniformly. Equivalently, the actual numerical d cap already excludes every such contact.

For clarity, the common local value after the two inverse-zeta factors is S(N). The unmarked slot has mean \(-F_s'(0)/L=s/L\). The cofactor-log slot has mean \(F_s(0)-F_s'(0)=1+s\), since its central log ratio is 1+O(1/L). These are exactly the single-slot and derivative evaluations in the cited compact-center proof; they remain valid uniformly over p because the only extra local label has log p/L bounded and reciprocal p a fixed-power small quantity. All Schwartz kernels and angular margins are fixed before N. With the actual r interval of length |I|/p, we obtain

    sum_{r unit row} D_{F_s}(r) B_{F_s}(N-pr)
      = S(N) |I|/p * s(1+s)/L + o_s(S(N)N/(pL))
        + endpoint error.                                       (4)

The Euler error is uniform in p, and the endpoint errors have already been summed. Consequently the actual marked-total partner comparison, after reinstating both exponential kernels by section 2, is

    U^-1 sum_{unit rows} Q_s^B(n) Q_s(m)
         = s(1+s) l + O(poly(s)e^(-kappa s/2)) + o_s(1).

Here the log-weighted outer reciprocal sum divided by L tends to l by ordinary PNT, with the off-target mark omissions negligible.

## 4. Exact literal-prime partner subtraction

For the same lower-half p range, the **actual** compact unmarked first slot against a literal prime output is handled by BV. Open e<=N^kappa in the r variable; on its progression m=N-pr varies in the central reflected interval with

    m = N mod pe.

Since (pe,N)=1 on unit rows this is reduced. The modulus \(pe\le N^{.5-\xi+\kappa}\) is strictly below the ordinary BV level. Each pe has p as its unique largest prime factor because p>N^gamma and e<p, so the sum of absolute BV errors over actual p,e is bounded by BV with only fixed logarithmic weights, absorbed by arbitrary log savings. Removing the O(log N) potential target-divisor prime contacts contributes negligibly after the actual mark multiplicities. The distinction between theta and Lambda in BV is also negligible: central prime powers of exponent at least two are \(O(N^{1/2}\log N)\), each with only divisor-many p,e labels and log weights.

The main is

    S(N) |I| s/L * sum_{p in B} (log p)/p + o_s(U).

Indeed the inner reciprocal-totient series \(\sum_{(e,pN)=1}\mu(e)F_s(\log_N e)/\phi(e)\) gives \(S(pN)s/L\) by the same short-center inverse-zeta evaluation, and \(S(pN)/S(N)=1+o(1)\), \(\phi(p)=p(1+o(1))\), uniformly p. The compact-to-exponential difference was paid in section 2 by the true affine prime-facing bound. Therefore

    U^-1 sum_{unit rows} Q_s^B(n) theta(m)
         = s l + O(poly(s)e^(-kappa s/2)) + o_s(1).

Subtracting this actual literal-prime contact from the total comparison establishes (1). No upper or lower for the true prime-pair count was assumed. In particular we do not claim that the part of (4) with m prime is negligible; it is explicitly calibrated by BV at the lower-half p scale.

## 5. The both-lower overlap

For literal distinct marks p,q both in B, n=pr, m=qu on the actual CRT parameter line. The simultaneous quotient weights are now **both unmarked**. Open their compact short divisors e|r,d|u, e,d<=N^kappa. They are mutually coprime and coprime to N on unit rows; their sizes are below p,q. The two affine congruences each have a unique reduced linear solution at their own moduli. The exact CRT parameter therefore has a single progression modulo hde for each target-unit mask label h|N, with density phi(N)/(Ned). Endpoint errors summed over both numerical short labels are \(N^{2\kappa+o(1)}\) per actual p,q. The number of mark pairs is at most \(N^{1-2\xi+o(1)}\), so the combined endpoint errors with log weights are \(o(U)\).

The unmarked-unmarked double inverse-zeta center is now \(S(N)s^2/L^2\); each short slot contributes s/L. This multiplies the actual interval length |I|/(pq). The outer double log-weighted reciprocal prime harmonic is \(l^2L^2+o(L^2)\), with p=q (impossible on units) and target primes omitted at negligible cost. The two-quotient affine tail bound in section 2 justifies removal of both exponential cutoffs. This proves (2), including an actual upper as well as a lower on the overlap.

## 6. Disjoint union and the original retained bank

On actual squarefree composite pairs, include every literal mark pair for which p or q lies in B. Inclusion-exclusion is exact on the **mark pairs**, not on the rows:

    Q_s^B(n) Q_s(m) + Q_s(n) Q_s^B(m) - Q_s^B(n)Q_s^B(m).

Its prime-facing exclusions are exactly those of (1) and the reflected version of (1); the overlap consists solely of composites. Each marked pair is counted once. The resulting actual positive composite-pair subbank equals

    s^2 (2l-l^2) + O(poly(s)e^(-kappa s/2)) + o_s(1)   (in units U).

The two estimates were first made without a hard floor or rank cutoff; they can be inserted into the actual retained bank of the original dilation reduction. Indeed the marked sums on all rows are nonnegative and bounded by the full Q_s product, as in section 1. Thus the already established true two-arm Fourier/Henriot small-factor and high-rank removals apply to these subbanks, after fixing s and then choosing the independent rank cutoff and the hard floor. On the complement of the small-factor rows, squareful rows are removed by the actual square-multiple count, as in R31. Their weights are covered by the full divisor/Fourier bounds. The total removal cost can be made arbitrarily small in units U for these fixed parameters. On retained squarefree rows the mark identities are exact and Q_s-θ is precisely the nonnegative composite-only score.

Consequently choose the fixed margins gamma,xi small first and then large fixed s. The recovered normalized contribution divided by s^2 tends to

    2*(1/2) - (1/2)^2 = 3/4

as both angular margins decrease to zero in the appropriate nested order. This portion includes every long-product mark pair with at least one mark in the stipulated lower-half band, so it is **not** merely the old short triangle. It should not be added again to that triangle: they overlap.

The missing main region is now essentially the square where **both marks are above half**. Its reference mass is one quarter, plus controllably narrow endpoint strips. There fixing both literal primes has insufficient CRT length, and fixing their smaller cofactors instead leaves two literal prime conditions on the same affine parameter. Ordinary BV on one lower mark no longer subtracts the prime partner there. This genuinely advances the original positive bank but is still far from the strict \(s^2-1\) lower required for strong Goldbach.
