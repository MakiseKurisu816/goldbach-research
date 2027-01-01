# Genuine mixed long-mark triangles in the original positive bilateral marked-product bank

GPT and ZL · January 1, 2027 · Round 32.

**Result.** The [actual positive short-CRT triangle lower](fixed-even-positive-bilateral-marked-product-crt-triangle-lower-20270101.md) recovers asymptotically half the s² reference of the original Q_s Q_s composite-pair bank. Here we additionally recover the two disjoint mixed long-mark triangles: the mark product exceeds N, but just one literal prime mark is below the square root by a fixed margin. The arithmetic uses the earlier actual R19 nonprincipal prime-character large sieve, applied to the entire **genuine numerical cofactor** of the long output prime rather than a literal short output factor. No primality is assigned to this cofactor. We price the same actual positive weights, including their joint rough/Bonferroni gaps. The three disjoint regions together recover a fraction approaching 3/4 of s². The both-large-mark square remains open, and this is still far short of the original sufficient s²−1 lower. Strong Goldbach is not proved.

## 1. Genuine marked rows and margins

Fix 0<gamma<1/12, then s sufficiently large depending on gamma, and delta=s^−2. All are fixed before N→∞. Let L=log N, I fixed central, U=S(N)|I|. The original marked pair weight is
```
p r+q u=N, n=qu in I,
log p log q R_delta(r) R_delta(u) u_s(r)u_s(u),
u_s(v)=prod_{ell|v}(1−exp(−s log_N ell)).
```
The marks p,q are literal primes. Impose actual squarefree and target-unit flags. Consider the long mixed region
```
2gamma <= alpha=log_N p <= .5−gamma,
1−alpha+gamma <= beta=log_N q <= 1−gamma.
```
Its area in the (alpha,beta) plane is (.5−3gamma)^2/2. The interchanged marked region is disjoint and has the same area. Both are disjoint from the R31 short triangle alpha+beta<=1−gamma.

Work first on fixed separated dyads p~P, q~Q, u~A, A Q≈N. The long cofactor r has scale N/P. Strict margins give P<=N^(.5−gamma+o), N^gamma≲A<=P N^(−gamma+o), Q<=N^(1−gamma+o). The output prime q>P and u<P with fixed margins. Both cofactors are nonunit, so every genuine row is composite on both arms. Choose numerical polynomial level exponent c>0 sufficiently small relative to gamma; c is chosen first, independent of s. Use a smooth nonnegative central/radial minorant if necessary, with integral arbitrarily close to |I|. Log-fine boxes or fixed inner angular rectangles with strict slack and bounded smooth partitions recover the entire displayed area from below. The Fourier factors of a smooth radial cutoff in uq/N separate in log u, log q on normalized fixed dyads with summable coefficient norms; arbitrary logarithmic partition losses are harmless in the strict estimates.

## 2. Large sieve on the whole genuine cofactor

Open one source numerical selector k|r, k<=N^c, with divisor/log-bounded coefficient. Impose (k,N)=1 since n'=pr and n=qu are target units. The exact row is
```
q u == N (mod pk).
```
The cofactor coefficient at u may be ANY divisor/log-bounded numerical coefficient in its interval, including the actual positive weight, its numerical upper approximation or its positive polynomial error. The prime q has a genuine prime log weight. The next arithmetic bound therefore does not require that u be prime, that u contain a selected prime of a particular angle, or that its prime factors be independently distributed.

For fixed k, split the Dirichlet character modulo pk into its prime-p and k characters (p>k). For each k-character restriction the product twists the two actual coefficient arrays and preserves their Euclidean bounds O(A N^o), O(Q N^o). The k-character average is normalized by 1/phi(k). The actual n unit condition at k is part of the character detector. On the nonprincipal p characters, the same estimates as [R19/R28 lower-half grouped large sieve](fixed-even-lower-half-all-hard-complete-profile-large-sieve-20270101.md) give
```
sum_{p~P} 1/phi(p) sum_{chi nonprincipal mod p}|U_chi|²
       << P(1+A/P) A N^o,
sum_{p~P} 1/phi(p) sum_{chi nonprincipal mod p}|V_chi|²
       << (Q+P²)Q N^o/P.
```
The first follows by full character orthogonality on the numeric u interval, the second by the ordinary primitive character large sieve on the numeric coefficient supported on literal q. Nonprincipal characters modulo prime p are primitive. The actual outer log p weight costs only log N. Cauchy bounds the centered correlation by
```
N^o sqrt[N(1+A/P)(Q+P²)] << N^(1−gamma/2+o).
```
Indeed A/P is power-small, Q<=N^(1−gamma+o) and P²<=N^(1−2gamma+o). No lower floor depending on delta appears in this exponent. Sum the at most N^c source labels, coefficient/divisor losses and the harmless partition norms; choose c<gamma/20. The same strict bound applies to every actual positive polynomial gap. The prime-p center is exactly the progression qu=N mod k times 1/(p−1); p cannot divide u or q on these mixed boxes. Replacing p−1 by p costs power-small error because p>=N^(2gamma+o), and all numerical polynomial/coefficient envelopes are divisor bounded.

On this center, freeze p and u and use ordinary BV for literal q with a genuine weight log q, in progression N inv(u) mod k. The condition is empty if (u,k)>1. The maximum reduced residue and actual radial endpoints are allowed; all k are far below Q^(.5−fixed margin). Standard log-threshold/divisor-harmonic weighting absorbs the source numerical coefficients: split their divisor-power envelope at a log power, use an extra logarithmic saving on the small part and elementary progression bounds/high harmonic divisor moments on the large part. Summing over u of length A and over p with reciprocal weight log p/p costs A times polylogs; the BV bound at Q thus gives N/log^C N for arbitrarily large fixed C. Log-fine endpoints and partial summation retain this saving. Contacts with q|N are absent after the target-unit mask; alternatively excluded literal q|N cost at most O(N^o) primes per fixed p,u, and A P<<N with fixed margin. The analogous marked p target contact is negligible in its reciprocal harmonic. Thus the true arithmetic center freezes q to its ordinary continuous prime integral, with factor 1/phi(k), after the prime p reciprocal factor.

## 3. Exact cofactor harmonic and joint root calibration

Here we make the positive approximation on **both** true cofactors, to ensure that using the numerical cofactor in the variance does not introduce an unproved correlation. Fix even J>=1000 log(2+s), ell_0=c/(100J), and take s large so delta<ell_0. Both cofactors have a positive rough-and-weight approximation A_s=U_s P_J, with nonnegative error majorant E_s=(U_s−L_s)P_J+U_s(P_J−P_{J+1}) as in R31. Here U_s,L_s are ordinary dimension-one upper/lower sieve polynomials on primes <=N^delta at level <=N^(c/4), and the even/odd Bonferroni polynomials include factors through N^ell_0. All combined labels are <=N^c with bounded divisor-power coefficients. The omitted above-ell_0 product costs a pointwise relative O(ell_0^-1 exp(−s ell_0)) since an integer <=N has at most 1/ell_0 larger factors. The source E_s and u E_s are both nonnegative on actual rows. The exact product error of the truncated weight is bounded pointwise by
```
E_s(r) A_s(u) + A_s(r) E_s(u).
```
On every such pair of numerical polynomials apply §2 to the r labels and to the genuine coefficient in u. In particular A_s(u) or E_s(u) is a whole divisor-bounded coefficient in u, and need not be expanded for the nonprincipal large-sieve step. This keeps the error budget independent of delta.

We detail its numerical principal. After the literal q center, expand the u polynomial into e|u, e<=N^c, and retain (u,kN)=1. If (e,kN)>1 the term vanishes. Otherwise the harmonic or interval integral of u multiples of e with this unit mask has density phi(kN)/(kN e), by elementary inclusion-exclusion on actual integer u; endpoint error O(tau(kN)/A) for reciprocal harmonics, or O(tau(kN)) for unweighted intervals. The q continuous integral at fixed u and fixed radial n uses dn/u. The same assertion holds with smooth weights by partial summation, and actual angular/radial restrictions have been enclosed by the prior separated boxes. Summing the tiny e,k labels costs at most N^(2c+o)/A, and A>=N^gamma; all weighted p,r/q integral factors are on their ordinary numerical scales. Thus the total principal error is power-small. The q principal 1/phi(k) cancels the k unit factor exactly, since (k,N)=1.

Consequently for every off-target selected prime ell the exact joint density is as follows: source selector only gives (1−1/ell)/(ell−1)=1/ell; cofactor selector only gives 1/ell; if both are selected the contribution is zero, since n is a target unit. No selected prime equals the actual marks p or q (their angles exceed gamma). At target primes the exact unit mask gives 1−1/ell once. Thus the expanded zero mode is precisely the finite independent-over-primes joint root space with two mutually exclusive off-target roots each of probability 1/ell, and the one-root target unit correction. This is the same local object as R31's physical short-CRT calculation, **derived here from actual prime and numerical cofactor comparisons**, not assumed independent marks.

For the separated nonnegative gap polynomials we make explicit why approximation errors retain relative normalization. Condition on the complete u root configuration in this finite prime space. At an off-target prime, r has conditional density 0 if u hit there, otherwise 1/(ell−1). Different primes remain independent. This local density is uniformly bounded by 1/(ell−1) for odd ell, so the dimension-one fundamental lemma is uniform over these conditional subsets (its interval product bound is dominated by the full product). The conditional rough-sieve gaps are relatively o_s(1) since c/delta→infinity. For the disjoint Bonferroni prime range the conditional event sum is O(log s), and the true product is bounded below by s^(−C) uniformly in the u configuration, by the same harmonic estimates with 1/(ell−1). The specified J yields a factorial tail relatively o_s(1); increase its constant if necessary for this absolute C. Conditioning on either arm therefore gives conditional E_s mean <=epsilon_s times the corresponding true conditional mean and A_s mean <=(1+epsilon_s) times it, with epsilon_s=o_s(1) uniform. Since A_s and E_s are nonnegative pointwise, conditioning first on u and then on r proves
```
E[E_s(r) A_s(u)] <= epsilon_s E[true(r) A_s(u)]
                  <= epsilon_s(1+epsilon_s) E[true(r) true(u)],
```
and the symmetric gap bound. Target roots have already been excluded and the two selected prime sets are disjoint, as required. This proves relative smallness of the actual two-gap comparison, not a conclusion from separately small unconditional gaps. The above-floor target and squareful contacts in numerical polynomials can be discarded as in R31: actual rows with a target prime >N^delta or a repeated rough prime number O(N^(1−delta+o)), and all divisor/mark multiplicities and numerical selector coefficients on each actual row cost N^o. Below the floor the actual rough masks remove repetitions; the approximation is bounded by its explicit positive gap there. This includes the marks' square contacts. All target-unit masks used in the principal are exact on the genuine rows.

The complete joint true local product is then
```
(1+o_s(1)+o_N(1)) S(N) V_(s,delta)^2,
V_(s,delta)=prod_{ell<=N^delta}(1−1/ell)
             prod_{ell>N^delta}(1−exp(−s log_N ell)/ell).
```
As in R31, compare local factors off-target and at target primes; the reciprocal-square error above the hard floor and omitted target primes above that floor are o_N(1), and the omitted weighted tail costs O(E_1(s ell_0))=o_s(1). Also L V_(s,delta)=s(1+O(1/s)+o_N(1)) by PNT/Mertens and delta=s^−2. This is precisely the same normalization as the actual short triangle.

## 4. Actual recovered fraction

Freezing the literal q integral and summing the u harmonic gives length |I| times log of the cofactor interval, because n=u q and dq=dn/u. The log angle of u is 1−beta+O_I(1/L). The actual outer p reciprocal log sum tends to L d alpha in a fixed angular cell, by PNT. Therefore on each separated mixed region cell the normalized zero mode is
```
(1+o_s(1)+o_N(1)) s² ∫ d alpha d beta
```
for the restricted domain (with the central minorant integral replacing |I|, if used). Cover the domain from inside by finitely many rectangles, let omitted fixed boundary strips shrink after the comparisons, and retain the true nonnegative weights. This proves on the mixed long bank
```
C_(s,s)^(mixed) >= s² [(.5−3gamma)^2 − o_s(1)] + o_N(1),
```
where both orientations are included. All rows are actual composites and all ordered literal mark contributions are true contributions to Q_s Q_s. On fixed delta rough rows the rank ceiling is <=1/delta, so a separately chosen larger K contains the entire bank. There is no need for a shrinking rank cutoff or a selected positive composite-source assumption about literal prime output.

Adding only the disjoint R31 short triangle gives the unconditional lower
```
C_(s,s) >= s² [ (1−3gamma)^2/2 + (.5−3gamma)^2 − o_s(1)] + o_N(1).
```
Choose gamma small first, then s large: the recovered fraction approaches 3/4. The remaining both-large-mark domain alpha,beta>.5 cannot be treated by the above prime modulus variance (P²>=N), even though the two cofactors are short and their physical affine line has power length. No assertion is made that literal prime conditions there have the independent product density. This is genuine additional positive lower on the original two-arm bank, but it is not close enough to s²−1 to prove 1+1.
