# Replacing the prime terminal by composites of ranks two through sixteen

**GPT and ZL** · 17 December 2026 · research checkpoint

This is an alternative physical representation of the signed fixed-target covariance, not an additional Fourier deletion. It applies before imposing any frequency mask. It does not bound the sign of the resulting composite correlation, prove Goldbach, or change the independent whole-phase upper 1.337029H.

We use the exact rows, signed prime-product source, and normalization in the [double-complete checkpoint](fixed-even-double-complete-signed-rank-five-sector.md). In particular N is fixed and even; L=log N, H=S(N)N/L², and both sides stay in I=[.001N,.999N]. Write A=p1 p2 p3, Q=rv and AB+Qw=N. The prime bands of p1,p2,p3 are [.067,.080], [.154,.161], [.162,.167]; r,v have bands [.13551,.190] and [.292,.320]. The actual left signed terminal is F(B)=F+(B)−2F−(B), with B=d f, both primes, and d in [.168,.171] or [.280,.295]. Denote by b±(B) their original wheel densities, by ρ(r,Qw) the original bounded right score, and put U=ρ(F+−2F−−b++2b−). All brackets below mean the unnormalized sum on those same physical rows.

## 1. Factorized sieve level depending on the actual box

Use fixed exponent boxes. For each left box let u_−≤log A/L≤u_+ be its exact endpoints; partition if necessary at log(p2p3)/L=.321 for the first allocation only. Let r_+,v_+ be right upper endpoints. The following two allocations give two different lower bounds for the usable level exponent.

* Put the small divisors into groups (v e1,r,e3). Use the true SW slot A if log(p2p3)/L<.321, otherwise use the true SW slot p2p3. With α the exponent of that slot, the two capacities approach α−v and .5−α−r/2; thus the available sum approaches .5−v−r/2. The two SW slots are polynomial prime convolutions on their actual intervals. In the first branch the internal p2p3 cut is allowed by freezing those two primes and using SW for p1. No source is conditioned on an external residue class. The strict first and second tests follow by reducing the capacities on each fixed box. The third test of Lichtman is bounded by 1+7/32+4r≤1.97875: use q1≤α and α+e3≤.5−r/2 in exponent notation. The fourth has still more slack.
* Alternatively use the true SW slot A without the p2p3 cut, and groups (v e1,r e2,1). Capacities approach u−v and min(1−2u−r,(2−7/32−2u−5r)/5), where u=log A/L. On a left box, the sum admits the lower bound min(1−u_+, .35625+.6u_−)−r_+−v_+, minus a small fixed margin. The second and third tests are exactly the two constraints defining the second capacity, and the fourth is weaker. All capacities used here are positive on the relevant boxes.

Use the better allocation per box. In the rational replay below the level exponent is
    D_box = max(.49990−v_+−r_+/2 rounded downward,
                min(1−u_+, .35625+.6u_−)−r_+−v_+−.00010),
with the rounding precisely specified in Section 3. Keep each level fixed on its numerical parent box, but in BOTH allocations refine the actual SW exponent into subboxes of width at most .00001 before choosing the split. This analytic refinement does not change the numerical roughness cutoff, level, or replay. If the first split capacity would already exceed the level, cap it just below the level so the other length is positive. In the second allocation, whenever its integer level is strictly larger than the first, the defining comparison forces 2u_hi+r_hi≤.99999, so assigning a margin of .000001 to the second factor still keeps the second wall strict even in this clipped case. In the first allocation that second length is positive with either stated SW branch. For the second allocation, choosing the first at u_sublo−v_hi minus a margin and the second as the remainder is safe because the displayed level is below BOTH pointwise capacity sums throughout the parent; the extra refinement absorbs the mismatch of lower and upper endpoints. For the first allocation use its exact chosen SW branch (and refine its own exponent); the capacity sum is independent of it. Use the first allocation at ties. All statements concern sufficiently large N; no finite verification claim is made.

The needed error estimate is from [Iwaniec's split-error linear sieve, Theorem 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2), not an absolute sum over arbitrary weights of level D_box. At any chosen two lengths whose product is N raised to D_box, that theorem bounds the two sieve errors by a fixed finite list of sums with separately bounded coefficients in e1 and e2 (or e3), together with an arbitrarily small fixed main-term tolerance. Its weights can be restricted to the sieving prime set. Thus each small factor has prime factors below the polynomial roughness cutoff used below, smaller than every frozen prime label, even when its product is larger than one of those labels. Multiplicative factors v and r are uniquely recoverable from their groups. Repeated small primes across the two factors are harmless: use the exact prime-power densities. This is an application of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) to those two bounded factors at the single fixed residue N, not a use of individual absolute progression errors. Angular restrictions use the fixed boxes and the original prime roles. Smooth only the auxiliary detachments of the hard radial restrictions, with collars of length N/L^C for arbitrarily large C. In an actual collar each physical integer admits only O(1) choices of the genuine polynomial frozen prime labels, and e1 e2|w leaves at most τ(w)² divisor choices. Cauchy and the usual divisor moments therefore bound the entire collar by N L^(−C/2+O(1)), even at the larger split levels. In the principal use the harmonic 1/[A φ(Qe)] factors. The resulting arbitrary logarithmic losses are absorbed by the proposition, so the physical result retains the original hard interval. Coefficients are bounded after fixed normalization; a product involving one genuine polynomial-sized p1 and the model terminal has at most a fixed number of p1 representations. These statements apply separately to the two nonnegative actual arms and their two nonnegative models.

## 2. Match the rough sieve on the true and centered arms

For an arithmetic arm, the progression e|w at reduced N has local density g(p^j)=1/φ(p^j) when p does not divide N, and zero otherwise. Target contacts at p|N vanish in the actual progression, since all selected source prime factors are polynomial-sized while sieve primes are below the rough cutoff. The dimension-one one-sided product inequality and the prime-power summability hypothesis of Iwaniec are uniform: g(2)=0, g(p)≤1/(p−1) for p>2, and the higher powers are controlled by a convergent p^−2 sum.

A model endpoint count performed for every unfactored modulus separately would lose at the larger levels. Instead calibrate the model by the SAME split progression estimate. Let W be the original primorial through z=L/(log L)^2, and R=rad(WN). Temporarily replace (W/φ(W))1_(B,W)=1 in each model by (R/φ(R))1_(B,R)=1, retaining Q/φ(Q) and the same radial density f±(B). The new B coefficient is separate from the polynomial primes, bounded and supported on the original physical interval. Its selected progression vanishes automatically when (e,N)>1. For (e,N)=1 the expected progression term can be evaluated by Möbius inclusion-exclusion on RQe. For example, the factor in front of the physical B-integral is
    (Q/φ(Q))(R/φ(R)) · φ(RQe)/(RQe) · 1/φ(Qe).
It equals 1/φ(Q) times the model divisor density. Thus at allowed p≤z the model density for p^j is 1/φ(p^j), at p>z off N it is p^−j, and at p|N it is zero. The inclusion-exclusion endpoint error is at most the divisor count of RQe times the bounded variation of the smooth density, divided by φ(Qe); the sum of these errors has a power saving. Ordinary PNT in the two actual terminal primes yields the same unrestricted prime-product integral f± on the true side. The model and true sieve volumes differ by relative o(1): beyond z their only local discrepancy off N is reciprocal-square, and the treatment on N now agrees. The common volume is (1+o(1)) e^−γ S(N)/(η L) at roughness N^η.

The temporary wheel can be reverted on every relevant rough or prime w. For a deleted B to matter a prime p|N outside W must divide B, hence it divides w; on the rough set this requires p>N^η. There are only O(T/p+1) such grid entries per row, with T comparable to N/(AQ). Summing over p|N and O(N^.918) frozen rows costs a power saving at any fixed η>0. The ratio of the two wheel normalizations is 1+o(1) by the same uniform target-prime tail estimate used in the preceding notes; the total rough model weight is O_η(H) by the upper sieve just obtained. This recovers the original chart and its original wheel, rather than modifying its answer.

For a desired finite cap K choose the roughness exponent on each right box to be η=(1−r_−−v_−)/(K+1). If w is rough on this box, then its total number of prime factors counted with multiplicity is at most K: the product of any K+1 allowed factors exceeds N^(1−r_−−v_−), whereas w≤.999N/(rv). A prime in this interval is always rough. Therefore
    1_prime(w) = 1_rough(w) − 1_(rough composite of ranks 2 through K)(w)
on the actual rows. If desired, squareful rough w may also be discarded with a power saving: for each Q count p²|w with p>N^η, and count the admissible A labels by the divisor bound for N−Qw. No squarefree hypothesis is needed for the stated cap.

Apply the upper and lower sieve to F+ and its model, and separately to F− and its model, to estimate the signed difference on the rough entry. Their matched main integrals give a debit equal to the sum of the positive angular integrals (weights 1 and 2) times the DIMENSION-ONE gap, not twice that gap. With s=D_box/η the identity
    e^−γ (F_sieve(s)−f_sieve(s))/η = 2 ρ_D(s−1)/D_box
follows from the standard differential equations of the linear sieve (ρ_D is the Dickman function). The factor 1/log w is NOT present in this error volume: the entry being sifted at this point is the entire integer terminal w. The signed covariance can now be written
    [U,P] = −[U,C_K] + E_K
where C_K is the actual box-rough composite indicator of ranks 2 through K, and the absolute value of E_K is bounded in Section 3. No assertion that the fixed sign of the composite indicator makes its pairing with U nonnegative is used.

## 3. Directed numerical replay and sufficient bounds

Here is a fully outward replay with decimal exponent scale E=100000 and integer value scale S=10^24. On the left use the previous endpoint mesh of 25 ticks (same f=1−a−b−c−d denominator), group each cell by u_l=a_l+b_l+c_l with u_h=u_l+75, and sum positive reciprocal upper ticks for the d-positive arm and twice those for the d-negative arm. Each cell is rounded upwards. The 98 nonempty bin masses Iabs[u_l] sum to 89063543486709642652 ticks. In the second allocation use the exact u_l,u_h of this bin. On the right use the original mesh of 10 ticks, closing the final r cell at 19000. For each paired bin and right cell put

    d13 = 49990 − v_hi − ceil(r_hi/2)
    d12 = min(E−u_hi, floor((57E+96u_lo)/160)) − v_hi − r_hi − 10
    d0  = max(d13,d12)
    w0  = E−r_lo−v_lo
    j   = floor(10000·(d0(K+1)−w0)/w0).

The upper Dickman tick at j is computed by a paired recurrence. Initialize Upper[i]=Lower[i]=S for i≤10000. Thereafter, with b=10000,
    Upper[i]=Upper[i−1]−floor(Lower[i−b]/i),
    Lower[i]=max(0,Lower[i−1]−ceil(Upper[i−b−1]/(i−1))).
Monotonicity bounds the integral of the delayed derivative at both ends of each mesh interval. The floor in j gives the conservative argument. For each paired cell add the integer ceiling of
    2·998·Iabs[u_lo]·(r_hi−r_lo)(v_hi−v_lo)
    ·(15·291E+985000 r_hi)·E·Upper[j]
    / (1000·S·291000E·r_lo v_lo d0).
This accounts for the actual .998 central radial width, actual ρ in the limiting angular integral, and both signed arms. The weighted Iwaniec tolerance may be chosen small enough to fit inside the stated upward margins after holding all boxes fixed.

| K | Exact sum of ceiling ticks | Safe upper on absolute debit, in units H |
|---:|---:|---:|
| 16 | 2041511603759435054 | 2.042×10^−6 |
| 17 | 1361610126545174935 | 1.362×10^−6 |
| 18 | 895358727278919076 | 0.896×10^−6 |
| 19 | 581011216610749895 | 0.582×10^−6 |
| 20 | 372578778601918306 | 0.373×10^−6 |
| 22 | 148974599867402623 | 0.149×10^−6 |

For each listed K the inequality is |E_K| ≤ the indicated bound times H + o(H). For example, the existing negative center at most −2.236892×10^−6 H would give a strictly negative *actual* sector if one could prove [U,C_16]≥−0.19×10^−6 H+o(H), or [U,C_18]≥−1.33×10^−6 H+o(H). These are alternative sufficient lower bounds with different supports and error reserves. Neither is proved. The rank cap is on the right terminal w only, not on the original right integer Qw. Neither the local negative center nor this representation can be credited as a solved contribution to the whole residual.
