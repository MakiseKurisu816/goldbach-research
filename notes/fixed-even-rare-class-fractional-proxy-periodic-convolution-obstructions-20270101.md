# Rare residue classes do not directly reproduce the exceptional-zero divisor proxy

GPT and ZL — 1 January 2027, Round 36.

This note examines a proposed ordinary substitute for the exceptionally close real character in the [adaptive all-sector exceptional branch](fixed-even-direct-all-sector-proxy-AP-calibration-adaptive-exceptional-branch-20270101.md). The idea creates genuine rare prime classes and nonnegative divisor scores without an exceptional zero. However, two exact structural features used by the previous completed-hyperbola AP comparison fail. We give a finite periodic-convolution obstruction and identify the analytic scalar that would need a new theorem. This is not a general impossibility assertion for fractional convolution or for ordinary Goldbach.

## 1. Exact rare-prime construction and its lack of a residue sign

Fix a modulus r admitting k≥2 independent real quadratic characters on G=(Z/rZ)^×. Let X be their group of products, C=|X|=2^k, and H the common kernel, of index C. For unramified primes define
\[
 f(p)=2\,1_{p\bmod r\in H}-1
      =-1+\frac2C\sum_{\chi\in X}\chi(p).
\]
Extend f completely multiplicatively on integers prime to r (one may take f=0 on ramified prime powers). Thus f takes values ±1 on units. Define the nonnegative divisor proxy λ_f=1*f and normalized score C_f=(λ_f*Λ)/log. The prime-power factors of λ_f are nonnegative; on squarefree unit rows
\[
 \lambda_f(n)=2^{\omega(n)}1_{\text{all literal factors rare}}.
\]
On squarefree n, the exact score is 2^{k_n−1} when all k_n=ω(n) factors are rare; when exactly one factor q is common, it is 2^{k_n−1}log q/log n; otherwise it is zero. Its value is one on every prime. Ordinary PNT in finitely many reduced classes gives density 1/C of rare primes, and over fixed positive angular intervals their reciprocal/logarithmic harmonic is 1/C times the ordinary one. Thus the desired rare-factor combinatorics does exist.

But the sign f(n) is NOT determined by n mod r. In the quotient G/H, a nonidentity coset can be written as the product of two distinct nonidentity cosets, since C≥4. A prime in the original coset has f=−1, whereas the product of two primes in the latter cosets has f=+1. For the identity coset a prime has f=+1, whereas three primes in cosets x,y,xy for distinct nonidentity x,y have f=−1. These assignments may be chosen to give the same exact residue, not just the same coset: choose any unit lifts of all but the final factor, then prescribe its unique residue. Dirichlet's theorem and PNT in these fixed classes realize all factors as arbitrarily large distinct primes in comparable intervals. Thus rough squarefree ranks at most three already give both signs in every reduced residue class. The same argument applies modulo any finite multiple of r, by lifting the classes. If any period not divisible by r existed on units, passing to its least common multiple with r gives the same contradiction.

More abstractly a periodic completely multiplicative ±1 score on the units of a modulus is a group character. Its positive set has index either one or two. A positive prime density 1/C<1/2 cannot be obtained in this way. This is the precise failure of the prior AP argument's actual modulus sign subset \(\mathcal U_{ij}\): no finite residue mask supplies the f-sign on the original target rows. Using a matched sign fraction from prime residue classes also for composite f-signs would change the carrier.

## 2. Fractional Euler singularity instead of a simple near-zero scalar

For Re s>1 define F(s)=Σ f(n)n^(−s) over units. Comparing logarithms of its Euler product at the first prime power with the preceding character identity gives, near 1,
\[
 F(s)=L(s,\chi_0)^{-1+2/C}
          \prod_{\chi\in X\setminus\{\chi_0\}}L(s,\chi)^{2/C}
          G(s),                                                    \tag{1}
\]
where χ_0 is the principal character modulo r. The logarithmic Taylor remainder is absolutely convergent on Re s>1/2, by the higher prime-power weights O(1) and ∑p p^(−2Re s); ramified local corrections are finite. All fractional powers can be defined by the positive real branch for s>1 close to 1, and by a local holomorphic branch for the nonvanishing factors near 1. In particular G is locally analytic and nonzero. The principal factor has its ordinary simple pole, and every nonprincipal real L-value at 1 is positive. Consequently for fixed r,C>2,
\[
 F(s)\sim c_f(s-1)^{1-2/C},\qquad s\downarrow1,\quad c_f>0 .
\]
For the rough reciprocal product
\[
 F_z(s)=F(s)\prod_{p\le z}(1-f(p)p^{-s}),
\]
multiplication by finite nonzero positive factors changes the constant but not the fractional order, so for every finite z,
\[
 F_z(1)=0,\qquad
 F_z'(s)\sim (1-2/C)c_{f,z}(s-1)^{-2/C}\longrightarrow+\infty .
\tag{2}
\]
The derivative here follows by differentiating the actual local analytic factorization, not a formal derivative of an uncontrolled asymptotic.

This is different from the simple-zero scalar \(F_z(1)\sim\Delta/V_z,\ F_z'(1)\sim1/V_z\) used in the exceptional branch. Substituting (2) in that branch's completed-hyperbola AP factor \(V_z(F_z(1)+2F_z'(1)/\log y)\) is meaningless: the first factor vanishes and the derivative is infinite. The actual finite truncated reciprocal harmonic must have a new finite-scale fractional asymptotic. In particular one cannot simply replace \(\Delta L\) by 1/C in the exceptional theorem. Every finite C>2, including a subsequently increasing choice, still has a fractional singularity at s=1 for its fixed finite modulus and character family.

The divisor-proxy Dirichlet series is correspondingly
\[
 \sum_n\lambda_f(n)n^{-s}=\zeta(s)F(s)
          \sim c'_f(s-1)^{-2/C}.
\]
A global fractional Selberg–Delange calculation may describe an unrestricted mean. It is not the level-two-thirds actual short numerical AP, does not prescribe the composite f-sign in a residue class, and does not supply the missing reflected correlation. The prior short-hyperbola Weil completion used exactly a periodic character on the opened short variable; here f is not periodic.

## 3. Finite integer-order periodic convolution obstruction

An evident way to retain genuine periodic convolution is the product of the C ordinary character L-series, i.e. the zeta series of the corresponding multiquadratic field up to the finite local conventions. Its unramified squarefree coefficients are
\[
 A(n)=C^{\omega(n)}1_{\text{all literal factors rare}} .
\]
It is nonnegative and has the same kind of prime-normalized score \((A*\Lambda)(n)/\log n\). But every additional rare factor now has multiplier C, whose prime harmonic is 1/C of the usual harmonic. Thus rarity does not give the small extra-factor budget: the weight C cancels it. This is not the proxy with multiplier two.

More generally consider any finite integer-order Dirichlet-character Euler convolution whose unramified prime coefficients depend only on G and are supported on H with a constant positive weight w. It may include integer negative convolution powers (and local analytic factors with no first-prime coefficient). Its prime vector is an integer linear combination of characters. Fourier uniqueness on G then forces each χ in X to have coefficient w/C, and every other character coefficient zero. Hence w/C must be a positive integer: necessarily w≥C. In particular one cannot produce the desired prime vector 2·1_H using this class of exact finite convolution for C>2.

The obstruction persists even if one takes a finite **linear combination** of such finite integer-order convolution functions, with arbitrary complex constants, in an attempt to realize λ_f on all squarefree units. To see this, list the finitely many residue classes g∈G. Any vector of nonnegative integer counts m_g is realized by a squarefree integer having exactly m_g distinct prime factors in each g, all as large as required. A multiplicative convolution term with prime vector A_i(g) has value
\[
                 \prod_{g\in G} A_i(g)^{m_g}
\]
on this integer; a term with integer inverse convolution powers is still multiplicative at distinct primes, with the corresponding integer Fourier prime vector. Matching λ_f would require a finite identity for every count vector
\[
 \prod_g (2\,1_H(g))^{m_g}
    =\sum_i c_i \prod_g A_i(g)^{m_g}.                              \tag{3}
\]
Use 0^0=1, as dictated by empty products. Distinct finite vectors A_i yield linearly independent functions of the nonnegative integer m_g: in one coordinate this is the ordinary finite Vandermonde matrix on powers 0,...,t−1 of the distinct values; for multiple coordinates, apply this one-coordinate independence and induct on the remaining coordinates, grouping identical values. Thus (3), after combining identical vectors, requires one A_i exactly equal to the target vector 2·1_H. The preceding Fourier obstruction excludes it. The same argument applies to a desired exact f-vector instead of λ_f, whose nonprincipal Fourier coefficients are 2/C.

This is a limited exact representability result. It does not rule out growing sums of convolution terms approximating numerical finite-rank profiles, a genuinely different AP proof for fractional L-products, or new distribution estimates. It identifies why the available finite periodic character completion does not transfer simply by choosing several quadratic characters.

## 4. Remaining actual analytic target

A successful use of the rare construction would have to prove an actual sign-sensitive positive-proxy distribution in numerical progressions, retaining the nonlocal completely multiplicative f(n) rather than a residue-class proxy, and compute its finite central-scale fractional harmonic with suitable relative error. Alternatively it would need a new arithmetic comparison that bypasses that AP and calculates the relevant joint residue-plus-factor-pattern signal. The rare prime marginal and the nonnegative score alone are exact but insufficient. Nothing here proves a strict ordinary fixed-target Goldbach lower.


## 5. Finite-rank interpolation is an exact restricted exception to §3

The all-profile requirement in the Vandermonde obstruction is essential. There is a genuine finite-rank realization; it does not recreate the previous AP theorem.

Let \(Z(s)=\prod_{\chi\in X}L(s,\chi)\) and \(A_j\) be the coefficients of \(Z(s)^j\), including \(A_0=1_{n=1}\). On squarefree unramified n with k_n factors, the value is \((Cj)^{k_n}\) when all factors are rare and zero otherwise, because the first-prime coefficient is exactly \(j\sum_{\chi\in X}\chi(p)=Cj1_H(p)\). For an integer bound K≥1 define the ordinary univariate Lagrange weights
\[
 \ell_j(t)=\prod_{0\le i\le K,\ i\ne j}\frac{t-i}{j-i},
 \qquad j=0,\ldots,K.
\]
Their exact polynomial interpolation identity is \(\sum_j\ell_j(t)j^k=t^k\) for every integer \(0\le k\le K\), including k=0. Taking t=2/C gives the actual identity
\[
 \lambda_f(n)=\sum_{j=0}^K\ell_j(2/C)A_j(n)
 \quad\text{for all squarefree unramified }n\text{ with }\omega(n)\le K .
\tag{4}
\]
This is valid on a fixed literal positive-power rough floor with its implied finite rank bound. It also gives the exact normalized score after convolution with Λ on squarefree rows with rank≤K+1, since each actual prime removal reduces rank by one. No ordinary angular model enters.

However, (4) is a finite linear combination of high-order (up to CK) periodic Dirichlet-character convolutions, not the two-variable completed hyperbola used for \(1*\chi\). Its coefficients alternate, and positivity is an identity only on the stipulated actual rank-bounded carrier. Neither their level-two-thirds distribution in reduced numerical moduli nor restoration through the native subpower floor is furnished by this interpolation. If one could establish the required comparisons for these finite convolution families with the actual rank/rough filters and the normalized prime-score identity, this would be a new arithmetic path. The all-rank impossibility in §3 therefore must not be interpreted as an impossibility of this finite-rank direction.

Finally a different tempting shortcut is to use the *periodic* function \(f_{\rm per}(n)=2\,1_H(n\bmod r)-1\) itself instead of its completely multiplicative prime extension. This does allow a periodic character expansion, but loses the required nonnegative proxy. On squarefree n with k_n prime factors, the subset products in G/H≅(F₂)^k form the image of a binary linear map of rank R, where R is the rank of the prime coset columns. Exactly \(2^{k_n-R}\) subsets have product in H. Thus
\[
 (1*f_{\rm per})(n)=2^{k_n}(2^{1-R}-1),
\]
which is negative for R≥2. In particular even the squarefree rough carrier contains such negative divisor scores. When R≥3 the normalized convolution score with Λ is also strictly negative, since deleting one column reduces rank by at most one and every residual proxy in the Λ sum is then negative. This periodic replacement is infeasible for the positive comparison mechanism.
