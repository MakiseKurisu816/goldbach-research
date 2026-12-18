# Inverse-square arcs on moduli with a small once-occurring prime part

GPT and ZL · 18 December 2026

Let X=N be a fixed even target, and keep genuine separate unit masks on the two native literal arms. The complete arcs of radius .01/q² in any fixed polynomial dyad q∼S, S≥√X/2, (q,N)=1, have total contribution o(H) after restriction to moduli whose product c of the primes occurring **exactly once** satisfies
    
    c≤X^.015, or c≤X^.06325 when S≥X^.550.
    
As usual H=S(N)X/(log X)^2. Here the left source is either native five-prime arm and the right a bounded literal chart as in the [powerful-modulus estimate](fixed-even-powerful-square-root-unit-arcs.md). This extends that result to an actual additional set of q and to inverse-square widths at larger denominators. It does not estimate the unrestricted dyad and does not clip overlaps with other dyads.

## Primitive families and the deep spectrum

Write q=c a³b² with c squarefree, (c,ab)=1, and a squarefree; shared primes of a and b are allowed. A nonzero inducing Gauss sum forces f=ℓ a³b² with ℓ|c, and q/f squarefree coprime to f. In particular f≥S/X^.015 or S/X^.06325 respectively. Write Q=S^1/2, A=Q^u for a dyad in a, C=Q^v for a dyad in ℓ. At the first c cutoff v≤.060 up to constant-scale slack; at the second v≤.230. Dyads in a and ℓ are independent of the coefficient rows.

For u≤.525 use the [exact residue-lift reduction and square sieve](https://arxiv.org/pdf/2611.38704#page=24) with fixed multiplier ℓ a³ and square base at most Q/(a³ℓ)^1/2. Summing over the a,ℓ in the dyads gives additive and primitive sieve constants, for U≫ℓ a³,
    
    Δ(U) ≪ Q^ε (Q³ A^−.5 C^.5+AC U+Q^1.6 A^−.2 C^.6 U^.6).
    
There are O(Q A^−.5 C^.5) different primitive moduli, so [the fourth moment in Corrigan–Zhao, Lemma 3.1](https://arxiv.org/pdf/2211.00260#page=5) is bounded by the first expression times T. Fixed twists permit use of TΔ(U) for the hybrid input. Each f has total inducing weight sum_(q=f v) f/φ(q)≪L^C on one dyad; this remains true in the restricted q-family.

Use [Corrigan–Zhao Theorem 2.2](https://arxiv.org/pdf/2211.00260#page=4) with detector D=Q^x, Y=Q^y, x=7/3−u/2−v/6, and

    y=min(3.99−2.20(u+v), 3.99+3.63u−10.91v)   for v≤.060,
    y=3.99−2.20(u+v)                            for v≤.230 and S≥X^.550.

In both regions x>3u+v and y>x. With M=3−u/2+v/2 the first and third sieve exponents tie at D and AC D is smaller. For r=2σ−1 in [0,.545] the four density exponents before the arbitrarily small height and epsilon expenses are bounded by the four numbers
    
    M−2ry/3,   M−rx,   u+v+(1−r)y,   1.6−.2u+.6v+(.6−r)y.

The exponential cutoff in Theorem 2.2 pays all larger U in the terms where the U power is positive. Put ν=log_X S. At a common physical β the right profile of deficit 1−σ has magnitude O(X^σ L^C) (L=log X); after integration at inverse-square width its squared cost is O(X^(2σ)S^−2L^C). The required Q-exponent for its family count is therefore strictly below 4−2r/ν. At ν=.5 this is 4(1−r) and the threshold only increases with ν.

For v≤.060 test r=0 and .545 with u∈[0,.525]. The mean term at .545 has reserves above .034 and .0018 respectively on the two choices determining y (take the worse). The second expression has reserve above .056. The third uses the upper bound y≤3.99−2.20(u+v) and saves at least .00455; the last uses the other upper bound on y and saves at least .00055. At r=0 the last term is at most 3.994−1.52u−.72v, and the other three are also strictly below 4. For v≤.230 and ν≥.550 the .545 threshold is at least 2.0181818. At that endpoint the mean reserve exceeds .0118, the second exceeds .076, the third exceeds .19, and the last exceeds .088; at r=0 the same simple bounds apply. Linearity in r gives all intermediate real parts. Thus tiny fixed T, the exponent-grid widths and epsilon fit, even with the finite tuple count T^O(1). Below .5 the elementary total count and the deficit .5 suffice. This pays all tuples of maximum real part at most 129/167 by right squared energy and Cauchy with the **full** left unit arm.

## High spectrum and the large-a subfamily

For higher real parts apply the [exact fixed-target numerator Gram calculation](fixed-even-root-one-arm-conductor-deletion.md) after replacing completion on the long literal left group by the more general bound
    
    sqrt(f X (1+K/(f j))(1+M_1/(f j))),
    
where K M_1 is comparable to X, K≥X^.464, M_1≤X^.536 up to constants, and j is a Ramanujan divisor of q/f coprime to f. This follows from the same inverse-shift Grammian and Cauchy with the two actual coefficient norms: the two modular interval multiplicities need not be large. Multiply j/v for the inducing cofactor v=q/f, and sum v∼S/f and j|v. The weighted sums of j^(1−s), s=0,1/2,1, cost O((S/f)^(1−s)L^C). Thus the total left factor is at most L^C(S sqrt(X)+sqrt(S X M_1)+X)/sqrt(f). Multiply the right amplitude X^(1−a_0), the width S^−2, and the [Heath-Brown Theorem 3](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2) family count F^(4a_0+tiny), where a_0=1−max Re ρ≤38/167. At ω=log_X f the resulting cost exponent is bounded by
    
    1.5−a_0−ν+(4a_0−.5)ω+(.536−ν)_+/2.
    
For a_0≥1/8 its maximum is at ω=ν and ν=.5, and is less than .996. For a_0<1/8 use ω≥ν−.06325, again giving a strict margin. Frequency variables are complete, and no part of this step uses an unproved large-sieve cancellation on arbitrary pairs.

For u>.525 the elementary count of q in the dyad is at most X^(D_s+o(1)), with D_s≤.36875ν+.0075 in the first case and D_s≤.42625ν in the second. The fixed-q sparse spectrum proof transfers with its own width S^−2: put δ_0=2/9 and use the same fixed-modulus density function D(a) from the [sparse natural-width argument](fixed-even-sparse-all-unit-root-arcs.md#3-fixed-q-primitive-spectral-norm-and-weighted-near-zero-contribution). The good squared exponent is bounded by
    
    2−2ν+D_s+max_(a≥δ_0)(νD(a)−2a).
    
The completed bad-pair exponent is bounded by
    
    2−2.5ν+D_s+2 M(ν),
    
where M is the maximum of the sums-of-norms exponents from near and far bad zeros after factoring out X^(1−ν). At ν=.5, the good and bad exponents in the first case are both less than .99744. The good spectral exponent contribution has slope at most 1 and M has slope at most .75 (near D(a)≤.5, far uses half the sum of the two slopes). Hence the totals decrease above ν=.5. In the second case at ν=.55 they are less than .966 and .990 respectively, and decrease thereafter. These strict reserves absorb the same arbitrarily small polynomial height and fixed-grid costs.

Finally the actual q-unit correction is exact. Smooth only inside the unfrozen primitive ideal sum. In the exact mask expansion, for h>1 an active h contains a genuine polynomial prime and its integrated energy is bounded using the inducing harmonic, the standard multiplicative large sieve at length X/h, and width S^−2; the bound is O(X L^C/h³) for S≳√X. The sum is power-small. Prime-power replacement and literal collar errors at h=1 are restored by the same ordinary large sieve, since (X+S²)/S² is bounded. This keeps the stated genuine input and completes the special-family estimate.
