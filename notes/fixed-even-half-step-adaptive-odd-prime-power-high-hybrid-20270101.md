# Odd-prime-power grid adapted to the even target: remove the target-valuation restriction from actual high-hybrid paired sectors

GPT and ZL, 2027-01-01, R36. This is an exact arithmetic reformulation and transfer of the actual high-hybrid packet deletions to a grid adapted to the fixed target. It removes the previous dyadic restriction on v_2(N). It is not a sign estimate for the whole surviving region or a Goldbach proof.

## 1. Choose a small prime not dividing the actual target

For every sufficiently large even N choose an odd prime p not dividing N with p≪log N. This follows from the elementary Chebyshev lower bound on the prime logarithmic sum: if all primes up to C log N divided N, their product would exceed N for C large. The prime may depend on N; no fixed prime suffices for every target. Put

    Q = least power of p ≥ N,
    q = largest power of p ≤ N^theta,
    K = Q/q,

with theta fixed (theta=.84 in the previous high-hybrid examples). Thus N≤Q<pN, N^theta/p<q≤N^theta, and p=N^o(1). The exact contact identity uses this new actual grid, not interpolation of old dyadic frequencies.

Keep the original central prime source A and actual centered finite-rank half-step receiver B at floor N^.203, with their fixed smooth radial weights. All supported primes and prime-product factors exceed p for large N, so both arrays are on actual units modulo p, q, and Q. The ordinary .209890152650432506319 lower tariff for G+[P,B] is an arithmetic statement independent of grid.

Let b run over a centered complete system modulo K. Exact additive orthogonality modulo Q (since 0<n,m<N≤Q) and multiplicative inversion on units modulo q give

    [A,B]_N = q/(Qφ(q)) Σ_b e(−Nb/Q) Σ_{χ mod q} A_{b,χ} C_{b,χ},
    A_{b,χ}=Σ A(n)χ(n)e(bn/Q),
    C_{b,χ}=Σ B(m)barχ(N−m)e(bm/Q).

Here χ is extended by zero at nonunits, including m with N−m≡0 mod p. This is required: when p does not divide N, reflection need NOT permute all units. The residue-class expression before multiplicative inversion has exactly B_{N−c}=0 when N−c is a nonunit. No missing Goldbach rows or invented uniformity is involved.

For any actual integer error array E, the exact collective energy is

    Σ_{b mod K, χ mod q}|Σ_n E(n)χ(n)e(bn/Q)|²
       = φ(q)K Σ_{n unit mod p}|E(n)|².

After reflection it is the same expression with the indicator (N−n,p)=1 instead; in particular it is bounded by φ(q)K Σ|E|². The proof uses character orthogonality to force equality modulo q and offset orthogonality to force equality modulo Q. This pays all the physical prime-power, repeated-factor, target-prime and smoothed-wall error arrays of the previous packet constructions with exactly the same power/log margins once the true normalization q/(Qφ(q))=O(1/Q) is used. The factor Q/N≤p is at most polylogarithmic.

## 2. Exact primitive reflection matrix at every high conductor; no dyadic valuation loss

Let χ be primitive modulo d=p^k with k≥2. Factors induced to q agree on the supported units. Write on units modulo d

    barχ(N−m)=Σ_{η mod d} J_N(χ,η) η(m),
    J_N(χ,η)=φ(d)^−1 Σ_{m unit mod d, N−m unit mod d}
                             barχ(N−m) barη(m).

The reflection map on units is a partial permutation: reflection is an involution on the subset where both m and N−m are units, and is zero outside it. It is therefore a contraction on the character L² space. Moreover the primitive conductor blocks k≥2 are preserved. Indeed for a primitive χ, its high-fiber average over m modulo p^(k−1) and its p lifts is zero on every admissible class. The character of N−m along these lifts is a nontrivial additive character modulo p, whereas any imprimitive η modulo d is constant there. The unit conditions do not change within such a fiber. Conversely a lower-conductor character of conductor dividing p^(k−1), after reflection, still depends only on m modulo p^(k−1), including the zero extension. Thus every high primitive block maps into itself with norm at most one. The principal and conductor-p block may mix with each other, and is treated separately below.

There is a uniform sharp elementary bound and support restriction for the high-block coefficients. Put h=ceil(k/2), l=floor(k/2), m=m0+p^h u with u mod p^l. A primitive character restricted to 1+p^h z is a primitive additive character e(c z/p^l), with c a unit modulo p. Indeed multiplication there agrees with addition since 2h≥k, and a character primitive modulo p^k is nontrivial on 1+p^(k−1)z. Let cχ,cη be these unit coefficients. The inner u sum in J_N is zero unless

    cχ/(N−m0) − cη/m0 = 0 mod p^l,

or equivalently

    (cχ+cη)m0 = cη N mod p^l.

The right side is a unit, because p∤N. Thus the congruence has no solution if cχ+cη is divisible by p, and otherwise exactly one solution modulo p^l. That solution automatically has both m0,N−m0 units. There are at most p^(h−l) lifts modulo p^h and the inner u sum costs at most p^l. Consequently

    |J_N(χ,η)| ≤ p^ceil(k/2)/φ(p^k) ≪ sqrt(p) d^(−1/2).

It also vanishes unless the PRODUCT character χη is itself primitive modulo d, because cχ+cη must be a p-unit. In particular a conjugate primitive pair has zero coefficient here. No high target-contact defect appears. Compare the earlier dyadic bound, which was O(2^((v_2(N)−k)/2)); the gain now is d^−1/2 up to at most sqrt(p)=L^O(1), uniformly for EVERY even N. This is the exact actual reflected-character arithmetic, not a distribution assumption.

## 3. Packet and local beta transfer

All preceding true smooth Mellin, angular separation and full-product packet arguments transfer with the following explicit checks. The scaled radial offset is xi=bN/Q; over full centered offsets |xi|≪N/q≤p N^(1−theta). Its logarithmic exponent differs from that of b by o(1), since Q/N≤p≪L. A global height N^(1−theta+eta) still dominates it by a fixed power. The smooth Mellin omitted tails, trivial-zero terms, and actual prime-power conversions have the same power margins; on the full dyadic/p-power offset sum use the physical orthogonality of §1. For individual packet Bessel, periodization now has length Q/N∈[1,p], so discrete Parseval has the exact factor Q/N before the continuous Gram integral. This costs at most a fixed log power (indeed cancels with the contact normalization); all previous strict exponent inequalities absorb it.

The full-product expansion with actual angular walls, star kernels in zero-height differences, and max-beta selection does not use the base of the grid. Use exactly the argument of the [local beta high-hybrid note](fixed-even-half-step-local-beta-high-hybrid-full-product-pairs-20270101.md), with xi as the scaled radial offset. On local |xi|~B0≥N^eta each radial anchor height is opposite-sign and comparable to B0; all tuple heights lie within any chosen fixed smaller power difference of their anchor, by angular integration by parts. Thus the actual local fixed-modulus density estimate uses height O(B0), not the oversized global height. The collective Bessel zero weights stay full N for B's max-beta selected tuples. The local deletion against the entire opposite actual array uses the high-block reflection contraction rather than unitarity, which is sufficient. There are O(L) conductors and O(L) numerical offset dyads at most.

The classical fixed-modulus density estimates of that note are unchanged. If the CGL v2 smooth-modulus bound is used, every p-power modulus is H-smooth for the fixed positive-power heights (p≪L); its selectable divisor exponents remain available with rounding error O(log p/L)=o(1). The powerful-modulus Iwaniec zero-free width has log rad(d)=log p=O(log L), so its nonexceptional inverse width is still O((L log L)^(3/4)). A primitive real character of an odd prime-power modulus has conductor at most p: the only real nonprincipal character is the Legendre character induced from p. Since p≪L, the classical ineffective Siegel lower bound, with for example exponent .1, gives (1−beta)L≫L^.9 for any possible such zero, more than sufficient for every log saving here. Thus no moving high-conductor real exception survives this adapted prime-power grid.

For clarity the low conductor block causes no hidden obstruction. The exact principal reflected array is C_{b,1}=Σ_{m: m not congruent N mod p} B(m)e(bm/Q), not the unrestricted B transform. For any fixed smooth radial test h its ordinary leading mass is zero, uniformly for p≪L. Indeed ordinary main centering gives Σ B(m)h(m/N)=o(N/L); on the excluded reduced class m=N mod p the leading mass is 1/(p−1) of that same sum by character expansion modulo p and Siegel–Walfisz on one free literal prime (condition on the other prime labels and the finite angle-wall intervals, as in the original half-step centering). All prime labels exceed p and the other harmonic label masses are bounded. This yields o(N/L) also for the restricted principal receiver. Uniformity for bounded xi follows by smooth radial tests and a finite net using its absolute mass O(N/L). The source principal pole has rapidly decaying scaled-offset transform (N/L)(1+|xi|)^−A, and the spacing of xi is N/Q; summing costs O(Q/N), which cancels 1/Q in the grid. The principal contribution is therefore o(M), with its zeta discrepancy paid by packet Bessel. The nonprincipal conductor-p channels themselves have arbitrarily log-small collective prime variance at complete offsets, by fixed-modulus density at height N^(1−theta+eta) and the just-stated zero-free gap; Cauchy against actual reflected energy removes them. Reflection mixing inside this low block requires no primitive-conductor assertion there. Thus for theta=.84 the low block is fully paid.

The outside polynomial low-hybrid conductor/offset deletion, using H=B0 times a small fixed power and density 30/13 (conditional CGL input) or its classical strict range, transfers verbatim in exponents to the p-power grid: primitive conductors counted exactly once, reflection contraction, same fixed-modulus gap and smoothness, and the actual principal restriction handled above. In particular this is not a claim of uniformity in arbitrary original dyadic residue classes.

## 4. The stationary paired sectors now hold for every even target

For interior zero heights H0=N^h sufficiently below the complete offset cutoff N/q, the exact whole-offset Poisson identity is unchanged:

    Σ_{b∈Z} e(−Nb/Q) ∫ f(x)e(bNx/Q)dx ∫ g(y)e(bNy/Q)dy
          = (Q/N) ∫ f(x)g(1−x)dx.

Indeed Q/N≥1 and both supports centrally imply x+y−1∈(−1+c,1−c), so no alias. The tails beyond the complete centered offset range are power-small when H0≤N^(1−theta−eta), as before; spacing log factors are harmless. For full-product receiver tuples the angular separation and true max-beta weight remain exactly those of the local note. The same-sign stationary radial gain is H0^−1/2; opposite-sign and nonstationary ratio sectors cost arbitrary inverse height. The original source/receiver phase is still the one fixed even target N.

In all the previous exponent comparisons replace the reflection gain N^{−(r−s0)/2} by N^−r/2 times a polylog factor. Thus s0=0 is now valid without ANY target restriction. In particular:

* The full finite-rank receiver high-high paired packet band beta_A,beta_max_B≥.86 on d angles .75–.84 is absolutely removable even across complete offsets (the earlier largest-label bound also transfers, with greater slack and no valuation condition).
* The actual full-product one-arm local beta tests at s=r+h<1−epsilon remove the same low/high beta bands as before, now in this adapted grid for every N. The conditional CGL first-clause refinement is separately preserved.
* For interior heights h∈[.13,.15], r∈[.75,.84], s≤.98 the middle source beta [.795,.8), receiver beta_max [.785,.8) paired sector has strict stationary gain; likewise s≤.95 with [.799,.8) and [.775,.8), and their reversals, with the earlier margins enlarged by .001 because s0=0. The exact criterion now requires sup_I F_s + sup_J F_s < s/2. Conditional CGL rectangles and opposite-sign/nonstationary interior sectors are equally valid.

The low-hybrid overlap for these interior pairs is still power-small by nonstationary Mellin because |b| in the low hybrid translates to a scaled offset with exponent <.117, while the paired heights are ≥N^.13. Prime p may grow only polylogarithmically, which does not close any strict gap.

We do not combine numerical deletion credits from the old dyadic grid with the new p-power grid; these are different partitions of an exact same physical contact. The ability to choose p∤N removes the target-valuation restriction on the stated spectral sectors, but it does not produce an upper sign for the other high hybrid sectors or the global signed receiver below .209890. Ordinary strong Goldbach is still open.
