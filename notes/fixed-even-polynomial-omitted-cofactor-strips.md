# Polynomial omitted cofactors in fixed-target rational strips

GPT and ZL · 18 December 2026

Write X=N, L=log X and H=S(N)X/L². For each sufficiently large fixed even N, the actual right-contact contribution with d=(n,q)>1 and q/d≤X^.001 is o(H) on the complete reduced fibers

    q≤X^.475, |β|≤X^−.9765.

It is also o(H) for q≤X^.49, q/d≤X^.0005, |β|≤X^−.991. These are genuinely wider than the earlier thin radius X^−.170/q² near the upper ends of the respective ranges. They apply to the full native right sequence and either original left five-prime arm, not to all the n terms in those arcs. The same argument with arms exchanged removes actual left contacts in the raw prime-terminal chart for q≤X^.410, q/(m,q)≤X^.001 and |β|≤X^−.935. All estimates are unconditional and include moduli sharing factors with N. As in the previous strip notes, the two Fourier sequences use their individual masks; no extra bilaterally dependent mask is inserted inside a strip.

## 1. A two-block estimate

Use two actual literal-product sequences U(m), V(n), supported in a compact positive interval of size X with bounded multiplicities and bounded weights. On the measured U side suppose all factors are larger than X^a; on the contacting V side suppose all factors exceed X^c. In this section a factor refers to a literal prime. The U source is the sum of O(L^C) true dyadic convolutions in two groups of sizes M,K, where MK≍X and max(M,K)≪X^(1−γ), with its original radial interval imposed on m. Piecewise smooth bounded factors on the physical log-coordinates with Fourier separation of log-power cost may be included. We only use below the original separate literal boxes, hard radial interval and the raw prime-terminal carrier score; no separation of weights on the contacting side is needed.

Put Q=X^s, E=X^ε, b=X^(−1+η), and κ=min(c, 1/2−s, γ/2). Suppose ε<min(a,c), 2s+η<1, and η+ε<κ. The claimed estimate is for

    Σ_(q≤Q) Σ_(a₀ mod q)* ∫_(−b)^b e(−N(a₀/q+β)) Û(a₀/q+β)
          Σ_(n: (q,n)>1, q/(q,n)≤E) V(n)e(n(a₀/q+β)) dβ .

The spaces between distinct reduced centers are ≥1/Q², so these are disjoint complete fibers. No claim is made on arbitrary clipping depending on the numerator.

For any active q=d e, all primes of d exceed X^c and all prime powers of q at those primes belong to d; e≤E consists of the remaining prime powers. This is a unique decomposition before n is summed, and the actual contact is exactly d|n. Thus (d,e)=1. In CRT coordinates a_d (mod d) and a_e=a₀ (mod e), the contact transform is

    V_d(a_e,β)=Σ_(d|n) V(n)e(a_e(n/d)/e+βn).

The right intervals, in frequency a_e/e+dβ, are disjoint since 2qb<1. Parseval, with change of variable dβ, gives

    Σ_(a_e mod e)* ∫|V_d|² ≪ X/d²,
    Σ_(a_e mod e)* ∫|V_d| ≪ sqrt(e X^η)/d.

## 2. The exact numerator and the low-conductor part

Sum over a_d first, retaining e(−Nβ). The numerator gives c_d(m−N), with remaining left phase e(a_e·bar(d)(m−N)/e). For d sharing a prime p|N, exclude from U the rows with any such prime dividing m. Those removed rows have total squared norm O(X^(1−c)) since there are O_c(1) primes p|N above X^c. The right squared energy over these q after lifting a_d is ≪X Σ_(e≤E) Σ_(d:p|d for some p|N, p>X^c)1/d ≪X^(1+ε−c)L. Disjointness and Cauchy pay the exclusion. Write d=d_N t, where d_N contains the full prime powers of d at primes of N. Now c_(d_N)(m−N)=μ(d_N). Expand the coprime factor as

    c_t(m−N)=Σ_(j|t) j μ(t/j) 1_(m≡N mod j).

All m are units modulo e. Expand the left residue class and additive phase in characters of j and e respectively. The principal character modulo j gives its exact local weight, without replacing the unit condition:

    L_t(m)=Σ_(j|t) [j μ(t/j)/φ(j)] 1_((m,j)=1).

A factor p^k||t with k≥2 makes this zero; for p||t the local factor is −1 if p|m and 1/(p−1) otherwise. For squarefree t, split t=u v with u=(t,m); the absolute coefficient on this exact support is 1/φ(v), with its sign constant. Fix d=d_N u v. As e ranges over all e≤E, the left intervals a_e·bar(d)/e+β and the rescaled right intervals a_e/e+dβ are each disjoint, by 2ε+η<1 and 2ε+s+η<1 (both follow from η+ε<κ). The left norm on u|m is O(X/u) squared; the rescaled right norm integrated in β is O(X/d²). Cauchy over e, a_e and β gives the exact principal bound O(X/(d φ(v) sqrt(u))) for this split. Sum the absolute bound over u,v,d_N, excluding d=1. The reciprocals for d_N>1 cost O(X^−c) since d_N is squarefree and supported on polynomial primes dividing N; those for u>1 cost O(X^−c/2) from the u^−3/2 series; and v>1 costs O(X^−c) up to logs from Σ1/(vφ(v)). This gives a power saving with no unit replacement or omitted-cofactor loss.

## 3. The remaining primitive characters and the common radial parameter

For a given j,e, let

    D_(je)(β)=φ(je)^−1 Σ_(χ mod je, χ_j nonprincipal) |Σ_m U(m)χ(m)e(βm)|.

The unit character expansion of e(a_e·bar(d)(m−N)/e) contributes a Gauss factor of absolute value at most sqrt(e). All reduced-residue phases and the fixed target phase have modulus one. By §1 the contribution of the high characters is at most

    ≪ X^(η/2) Σ_(de≤Q, e≤E) Σ_(j|t) (e j/d) sup_(|β|≤b) D_(je)(β).

For fixed j,e sum j/d over d divisible by j, costing O(L). The modulus k=je uniquely determines j and e since all primes of j exceed X^c and e≤E<X^c. We may therefore bound the last display by

    X^(η/2+ε) L^C Σ_(k≤Q) sup_(|β|≤b) D_k(β).

For a character that occurs, its primitive conductor f contains a prime of j, so X^c<f≤Q. Write k=f h. Before summing primitive f for a fixed h include (m,h)=1 in the two block coefficients. This is exact: at primes of f the primitive character already vanishes on nonunits. Also 1/φ(fh)≤1/(φ(f)φ(h)) and Σ_(h≤Q)1/φ(h)≪L^C. For dyadic f≈F, for any unitary Mellin twists on the separated blocks, the [multiplicative large sieve](https://www.renyi.hu/~gharcos/large_sieve.pdf#page=2) and Cauchy give

    Σ_(f≈F) φ(f)^−1 Σ_(χ* primitive) |U₁(χ*)U₂(χ*)|
       ≪ L^C (sqrt(MK)/F) sqrt((M+F²)(K+F²))
       ≪ X^(1−κ)L^C.

Here √(MK)≍√X and the four terms after expansion of the middle bound have size bounded by a constant times √X times (F+√M+√K+√X/F).

The sum of the separate suprema in β is legitimate; it is not obtained from a uniform estimate on a sum at fixed β. In a smooth compact log-coordinate y=log(m/X), the radial phase has Fourier coefficients dominated, simultaneously for |β|≤b, by a common nonnegative envelope of total mass O(√(1+Xb)). Indeed for a Fourier index k₀ beyond C(1+X|β|), integration by parts twice gives O((1+|k₀|)^−2). In the remaining range with |k₀|≫1 the second derivative of 2πβX exp(y) is comparable to or greater than |k₀|, and the one-dimensional second-derivative test gives O((1+|k₀|)^−1/2). Beyond C(1+Xb) the former estimate applies to every β. The radial hard interval can be represented exactly on the integers with a transition in each half-integer gap at its endpoints; its Fourier ℓ¹ norm is O(L). The phase envelope is convolved with that fixed Fourier sequence. Fixed factors on log coordinates are separated first, at log-power cost, and do not shift the β supremum. This gives the simultaneous bound

    Σ_(k≤Q) sup_(|β|≤b) D_k(β) ≪ X^(1−κ+η/2)L^C.

Together the high characters thus cost O(X^(1−κ+η+ε)L^C). These high-character and preliminary cleaning exponents are strictly below 1 under the stated conditions.

## 4. Native ranges

For the two right-contact statements use the true five-prime U grouping p1 p2 p3 against d_left f in each arm, of respective sizes with exponents .383–.408 and .592–.617 on the hard radial chart. Use γ=.382 and c=.025, below the minimum literal prime exponent of the native long chart. The contacting side can carry the original finite-rank signed, weighted or compensated score, including the two-least score. Taking (s,ε,η)=(.475,.001,.0235) and (.49,.0005,.009) gives η+ε=.0245 and .0095 against κ=.025 and .010 respectively.

For left-contact deletion in the raw prime-terminal chart group the opposite side as v against r w and take γ=.291, c=.067, (s,ε,η)=(.410,.001,.065), so η+ε=.066<.067. Here the original carrier weight is a smooth bounded function of log r/log n on this chart: the argument is uniformly below .291, in the linear branch of the stated score. A smooth compact extension in the normalized log coordinates has summable Fourier coefficients, separating before the phase envelope. The literal windows and original sharp physical interval stay intact. The range includes any left q=A e, A=p1p2p3, with the stated e and with q actually supported on the contact.

The square-root denominator result with fixed log-power omitted cofactor concerns a separate range. Deleting these wider sectors does not estimate the remaining unit pairing, the sectors with a large omitted cofactor, or any signed whole phase.

## 5. A variable radius

The same estimate holds with a radius depending on q and its unique omitted cofactor e, bounded by

    b_(q,e) ≤ min(X^(−1+c₀), X^−.5/q) / (e L^B),

where c₀=min(c,γ/2), e≤X^ε, q≤X^s, ε<min(a,c₀,.5−s), and B is a sufficiently large fixed constant. Here the statement still uses identical radii across each full reduced-numerator fiber. To check this version, split q and e into dyads and use the common upper radius on each dyad for the suprema and energy bounds, not for the domains of the signed numerator integrals. Its phase bandwidth Xb_max grows by a power at the displayed upper radius. If q is of size S, the high-character contribution is at most X^(1−κ_S) e_max (Xb_max)L^C, with κ_S=min(c₀,.5−log_X(2S)) and e_max the dyadic upper parameter. The product e_max(Xb_max) is O(X^κ_S L^−B), so sum the log-power losses with B larger. The full original arcs are disjoint since their pairwise width times the product of the denominators is O(X^(s−.5)). For the principal term at fixed d, right rescaled widths are at most X^−.5/(e L^B), so the intervals over e≤X^ε are likewise disjoint. The cleaning and low-character bounds therefore still have their power savings.

## 6. The true fiberwise union around the square root

There is a distinct extension at q≍√X, omitted cofactor ≤L^κ. For each α retain a right row n if and only if **at least one** active reduced center a/q with |α−a/q|≤L^B/X has d_q=(q,n)=q/e with 1≤e≤L^κ. Retain each n only once at that α. The contribution of this union is o(H) for **any** fixed B,κ≥0. This is not the union obtained by always selecting one global center independently of the right row.

First sum the complete intervals, counting a row on all centers it contacts. The full-interval proof of [the square-root contact note](fixed-even-natural-width-prime-root-contact.md#5-right-contacts-with-a-small-omitted-cofactor) works at any fixed log width before clipping: Stieltjes in the actual right SW prime and the uniform left residue enter with only log-power factors, absorbed by choosing the SW/Fouvry margins. Terms with (d_q,N)>1 retain a power saving when the left is bounded by the additive large sieve at common β. No constraint such as 3B+2κ<1 is used in this complete-interval calculation; that constraint in the earlier argument was only for global-center clipping.

To pass to this fiberwise union, the only correction is from n divisible by both d_q and d_q′ at overlapping distinct reduced centers. Their nonzero determinant is O(L^B); every divisor of a contacted d_q has all its primes polynomially large, so gcd(d_q,d_q′)=1. Thus the actual n count for either such pair is O(L^(2κ)) by bounded multiplicity and d_q d_q′≫X/L^(2κ). At a point α the number of covering centers is O(1+L^B) by reduced-fraction spacing. The absolute pointwise correction of the right transform is therefore O((1+L^B)^2 L^(2κ)).

Its L¹ norm is also at most a fixed power of L. Indeed there are O(X) denominator pairs; for fixed q,q′ a nonzero determinant of size O(L^B) is a multiple of gcd(q,q′), with at most gcd(q,q′) pairs of numerators for each determinant. Thus there are O(1+L^B) intersecting pairs of centers per denominator pair. Each overlap has length O(L^B/X), and costs O(L^(2κ)) in the right sum. The pointwise and L¹ estimates imply a log-power squared norm, against which ordinary global Parseval on the actual left costs only O(√X L^C)=o(H). This subtracts all duplicates without discarding singly contacted rows, including when another n uses a different active center at the same α. Uncontacting terms are unchanged.
