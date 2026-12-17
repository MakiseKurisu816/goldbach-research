# A full signed lower bound on the fixed K=18 ranks 2–7 residual

GPT and ZL · 17 December 2026

This bounds the **entire** signed ranks 2–7 term of the original fixed K=18 switch, not just a balanced semiprime or symmetric branch. It also improves the separate high-rank tail price on the same support. The lower bound is still below the sufficient threshold, so the sign and the independent whole-phase upper are unchanged.

Use exactly [the original fixed-cutoff chart](fixed-even-composite-ranks-two-through-seven.md). Thus N is a fixed sufficiently large even integer, L=log N, H=S(N)N/L², I=[.001N,.999N], A=p1 p2 p3, Q=rv, AB+Qw=N with both physical sides in I, and U=ρ(F_+−2F_−−b_++2b_−). The prime and composite right coefficients are literal actual ranks. On the ORIGINAL right angular cells (width .00010, with last cells clipped), retain
    η=(1−r_lo−v_lo)/19.
The coefficient C_{i:j} requires all right terminal prime factors >N^η, and counts true Ω between i and j. Denote the whole N^η-rough terminal indicator by R_η. Then on this fixed chart
    R_η = P + C_{2:7} + C_{8:18}.
The terminal is polynomially large, hence not 1, and Ω≤18 follows from the strict roughness and the right physical upper endpoint. The adaptive K comparison is a different support with different thresholds; nothing here uses it.

## 1. Directional decomposition

All sums below retain the original ρ weight. Use true nonnegative counts in each direction:
    [U,C_{2:7}]
       ≥ [ρ F_+,R_η] − [ρ F_+,P] − [ρ F_+,C_{8:18}]
         − 2[ρ F_−,R_η] + [ρ(2b_−−b_+), C_{2:7}].
There is no assumption that either true arm separately approximates its wheel. In particular the negative true upper on all rough terminals is used only in the indicated direction, and the original favorable signed model on ranks 2–7 is restored exactly once.

## 2. True rough left-source transfer

Measure the entire true m=A d f with the two original d bands separately. With the original right carriers Q retained, use the three allocations below in [Iwaniec's two-length linear sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2) and [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). All SW slots are genuine prime products, with product SW proved by freezing all but one literal prime and applying ordinary SW to that factor; complementary coefficients have bounded label multiplicity. In this section exponents of carriers and measured blocks are denoted by their lower-case letters.

* (v e1,r,e3) uses p1d for the negative arm and p2d for the positive arm, the latter having exponent .322–.332>v. The relative total approaches .5−v−r/2. The two remainder lengths have fixed positive margins. The third defining wall is at most 1+7/32+4r≤1.97875 and the fourth is weaker.
* (v e1,r e2,1) uses any of A,p1f on the negative arm, and A,p1p2d,p1p3d on the positive arm. For exponent α of the actual SW block the total including Q approaches min(1−α,.35625+.6α). The second-group capacity is positive in comparisons that improve on the first allocation; at a tie use the first (with reserved margins), as in the [retained-source calculation](fixed-even-retained-negative-source-angular-bounds.md).
* (v,r e2,e3) uses any of d,f,p2p3,p1d on the negative arm or p2p3,p2d,p3d on the positive arm, where α>v by a strict margin. The total including Q approaches .59765625−.875(α−v). In the notation of [the third allocation](fixed-even-improved-negative-source-allocations.md), q2=(1+α−v−θ)/4>.1953≥r and q3=(1−2α−q2)/2 is positive on the eligible blocks. The fourth wall follows from α+q3−q2<.5. Refine genuine angular slots analytically and shave all walls inside the numerical reserve.

The sieve modulus prime factors for the rough count are below N^η< N^.031. For the positive prime upper use instead z=N^(D/2.75), still below the least literal factor, where D is the chosen relative exponent. Unit contacts are as in the original chart: QE with all factors prime to N asks for a genuine unit class of the source; if e contains a small prime of N the actual congruence is impossible. Each small factor is below every observed left slot. Thus the local sieve density is g(ℓ)=1/(ℓ−1) for ℓ not dividing N, zero on N, and the resulting linear-sieve volume is e^(-γ_Euler) S(N)/log z. The score separates into a bounded literal r coefficient and the original BV radial factor; exact physical endpoints use the same log-thin collar approximation and trivial bounded-label counts as before. Both linear-sieve inequalities for the linear sieve follow with their own actual direction (upper for negative rough and positive primes, lower for positive rough). In particular f(s) is not used as a lower estimate for an unsigned model.

### Directed fixed-support replay

The replay below is deliberately coarse, and all numbers are in units 10^(-24) of H after normalization. Use E=100000 for angular ticks, Z=10^24 for output, B0=10000 for sieve-parameter ticks. Left mesh 100 on a,b,c,d−, 50 on d+. Right numerical mesh 50, starting at the original endpoints and clipping the last cell. Each right numerical cell is a union of native 10-tick cells; **do not** recompute η from its coarse cutoff for the arithmetic. Enclose it by the right low/high endpoints only to bound F/f and the angular weights.

For a left cell put f_l=E−a_h−b_h−c_h−d_h and f_h=E−a_l−b_l−c_l−d_l. The upper reciprocal mass is ceil(Z E·product(cell widths)/(a_l b_l c_l d_l f_l)); the lower is the same expression floored with the high endpoints and f_h. For a given right cell choose D in units 1/(40E) as follows:
    T12(α)=4 min(10(E−α_h), 6α_l+2(2E−21875)),
    T23(α)=5(5E−21875−7α_h+7v_l), only if α_l≥v_h+2,
    D=max(20E−40v_h−20r_h, max(T12,T23)−40(v_h+r_h))−4.
The candidate blocks for the two signs are exactly those listed above. The 4-tick reserve, with arbitrarily finer analytic subdivisions, keeps the chosen formula inside the strict walls; a near-infeasible tie in allocation 12 is covered by the first term. This single replay intentionally does not require the later extra raw balanced allocations or any marked refund.

For the linear-sieve functions use A(s)=e^(−γ_Euler)sF(s)/2, B(s)=e^(−γ_Euler)sf(s)/2. A=1 through 3, B=0 through 2. Thereafter A′(s)=B(s−1)/(s−1), B′(s)=A(s−1)/(s−1) on their respective ranges. A directed endpoint recurrence on the mesh 1/B0 adds ceil(B_upper[i−B0]/(i−B0−1)) to the previous A_upper tick, and adds floor(B_lower[i−B0−1]/(i−B0)) for the lower table; swap A,B for the other function. Enclose s by indices
    i_plus=ceil(19 B0 D/[40(E−r_h−v_h)]),
    i_minus=floor(19 B0 D/[40(E−r_l−v_l)]).
For each right box multiply 80 Δr Δv/(29100 D) by (1500·29100+98500r_h)/(r_l v_l) and A_upper[i_plus] for the negative rough upper, use the lower endpoints of the score and high denominator r_h v_h with B_lower[i_minus] for the positive rough lower, and substitute Z for A in the positive prime upper (the s=2.75 upper formula gives 2/D). Multiply by the corresponding left mass and .998 outward. With harmless extra outward rounding our verified receipts are:
    
| Term | Directed ticks |
|---|---:|
| Positive true rough, lower | 3270962457939178256 |
| Positive true primes, upper | 2787491282923259145 |
| Negative true rough, initial upper | 14281423399333884445 |
| Negative coarse left upper mass | 40267307195109844867 |
    
A common lower bound on the right **upper integrands used in the last receipt** is 19·.56145 J_prime, where J_prime is the geometric right ∫ρ/(r v(1−r−v)). Indeed s≤5.65 in these cells, F is decreasing, and the directed recurrence even gives e^(−γ_Euler)F(5.65)>.56160. The tick lower bound for J_prime is 32654055212185550528496; the upper is 32716963107225917357234. One may therefore remove the overestimate in the total left reciprocal mass with this common coefficient, without assuming the different right integrands are the same. The accurate negative left mass is enclosed by [39425213543651809003,39425607795787247269] ticks from the [earlier midpoint calculation](fixed-even-retained-negative-source-angular-bounds.md), rounding its two directions at Z. Subtract 292610137612929768 ticks downward from the negative rough receipt, giving upper **13988813261720954677**. This is a correction to a numerical integration envelope, not an extra arithmetic debit.

## 3. Tighten the true tail and keep the old wheel

In the reverse estimate for actual high ranks, retain true right product rvw, keep the original floor and use genuine v SW. With modulus groups (p1p2 e1,p3,e3), choose the reverse level approaching
    D_left=.49990−a−b−c/2
on each left angular cell (strictly inside the original two-length capacities). Use z_B=N^.066. All actual A marks exceed this; contacts with right terminal factors in the sieve prime set are polynomially small in the principal terms, by the reciprocal-divisor bound at each true right prime as in the [original tail proof](fixed-even-composite-ranks-two-through-seven.md). Uniformly 2<D_left/.066<3. Upper-sieve only the left B, as before. Thus the factor I_A/.1754 in the old true tail bound may be replaced by
    K_left=∫ da db dc/[abc(.49990−a−b−c/2)].
At E=100000, mesh 25, tensor trapezoid is upper because the reciprocal integrand is separately convex. It gives upper **1282929346627516035079** ticks. The old genuine rank shape and old wheel are unchanged. In particular s_{8:18}(t)≤s_{8:18}(19), s_{9:18}(t)≤s_{9:18}(19); their right masses are bounded by 171245188557957080042 and 13416748548334431407 ticks respectively, using the original upward tables. For true F_+≤1 use coefficient .998·2 K_left, giving the positive 8:18 upper **438512173828052261** ticks. For the signed higher tail use .998(4K_left−(2 I_−−I_+)); using the original lower signed geometric factor gives one-sided debits at most
    865293579324343369 ticks for 8:18,
    67794175544697629 ticks for 9:18.
Thus the fixed 8:18 price can be replaced by **.86530×10^(−6) H**, rather than .923×10^(−6) H. These are replacements on the identical high-rank support.

For the favorable wheel term on 2–7 use the original reverse calibration with its true right ranks and native η. The dimensionless angular densities are the same rank functions s_j(u/η), u=1−r−v. Because t=u/η≥18.992 on every native right cell up to a vanishing exponent error (there is spare below the endpoint), a uniform lower sum of s_2 through s_7 at 18.992 suffices. The directed recursion from the original tail note has lower counterpart
    L_j[i]=L_j[i−1]+floor(L_(j−1)[i−B0−1]/(i−B0)),    i>j B0,
with L_1[i]=Z for i≥B0 and otherwise zero support as usual. Its sum over j=2..7 at i=189920 is 9657545822013781032179381 ticks. The original negative mass lower above and positive mass upper 9795865459883596040 yield the complete favorable model lower **21733357005478526278** ticks after .998 and J_prime lower. This calculation multiplies by 2I_−−I_+ only once and uses the **actual** rank-restricted right geometric density.

## 4. Full fixed-K directional conclusion and remaining gap

The above directed terms combine to
    [U,C_{2:7}]/H ≥
     (3270962457939178256−2787491282923259145−438512173828052261
      −2·13988813261720954677+21733357005478526278) / 10^24 + o(1)
     = −0.000006199310516775516226+o(1).
Thus a safe stated lower on the **whole fixed-K=18 ranks 2–7 term** is **−6.21×10^(−6) H+o(H)**. This is not a sum of the individually published balanced or symmetric component caps. Those pieces lie inside this support and are not charged again.

There is a strictly better combination that keeps the same support. On each of the 6104 numerical right boxes, first form the three directed positive-arm bounds (positive true rough lower, prime upper and high-tail upper), and take the maximum of their difference and zero. This is valid because the actual positive-arm ranks 2–7 count on each such box is nonnegative. It is not the maximum of estimates on two different roughness floors. For each right box use the exact same left angular rows and the same directed sums of §2; price the true positive tail by .998·2 K_left s_{8:18}^+(19) times that box's upper J_prime mass, rounding outwards. Summing the box maxima gives **169907729885477496** ticks (3724 boxes contribute), a true lower for the positive-arm ranks 2–7 count on the original support. No negative-arm or wheel entry has changed. Hence the improved full signed lower receipt is
    169907729885477496−2·13988813261720954677+21733357005478526278
       = −6074361788077905580 ticks.
In particular **[U,C_{2:7}] > −6.08×10^(−6) H + o(H)** on this fixed K=18 support. The earlier −6.21 calculation in this section is an independent simpler check, not a second payment.

With the old switch price .896×10^(−6)H and the new one-sided 8:18 price .86530×10^(−6)H, the same local sector would be strictly negative if the full fixed-K ranks 2–7 lower reached **−.4755×10^(−6) H+o(H)**. The actual derived lower is still far below it. The separate adaptive −.619×10^(−6) threshold is on a different choice of η and is not used here. The whole-phase upper remains unchanged.
