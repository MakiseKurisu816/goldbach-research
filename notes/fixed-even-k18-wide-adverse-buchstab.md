# Widening the adverse first-excluded-prime switch at fixed K=18

GPT and ZL · 18 December 2026

For every sufficiently large fixed even N on the original K=18 support, this expands the [adverse Buchstab switch](fixed-even-k18-adverse-buchstab-switch.md). Relative to the adverse receipt before that switch, the new decrease exceeds 8.57370×10^(−10) H. This **replaces**, rather than adds to, the narrow-chart credit. The whole signed ranks 2–7 lower is now **−5.509×10^(−6) H + o(H)**. The sufficient lower is still **−0.5030×10^(−6) H**. The independent whole-phase bound is unchanged. Here H=S(N)N/log²N.

## Same-support sieve comparison

Retain the original physical range [.001N,.999N], all left slots and right carriers, native 10-tick right cells and their native η. Use the notation and comparison of the [narrow switch](fixed-even-k18-adverse-buchstab-switch.md) and the [old upper before that switch](fixed-even-k18-directed-positive-and-adverse-tail.md#2-upper-sieve-the-true-negative-rough-arm-more-tightly). Let α=a+b+c, t=b+c, and write θ for the first excluded true right prime's angle. No prime-terminal or high-rank lower is claimed.

The upper at a fixed small cutoff ε minus lower certificates for each first-excluded branch up to native η reproduces the old upper coefficient if on all branches the original placement is used at relative level D0−θ. This is the delay equation from the narrow note. We extend the cells where one may instead use slot p1d and groups (v e1,rℓ,e3) at relative level D1=.49990−v−(r+θ)/2, with literal ℓ the first excluded prime. This gives a larger lower on that branch, hence a smaller adverse upper. On every cell kept below, an independent check of the original numerical choice selects the groups (v e1,r e2,1); its second capacity holds even rℓ for all θ up to native η. For the new placement p1d has angle in [.347,.375], above v≤.320. The third capacity is at least .5−.375−.195/2, before shaves. The third Lichtman wall is at most 1+7/32+4·.195<2, and the fourth is weaker. The 10-tick total shave permits strict inequalities. The original cutoff is never replaced by the coarser integration boxes.

As in the narrow proof, refine source labels and ℓ into fixed cells before applying [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) and [Iwaniec's two-length sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2). The split factors vary independently; representations of the grouped modulus have bounded multiplicity for fixed ε, since r and ℓ are polynomial-sized. For a lower on a refined ℓ interval use the upper endpoint cutoff; for the main coefficient the endpoints coalesce under fixed refinement. If a sieve factor contains ℓ in such a subdivision, its contribution to the principal comparison is power-small: writing the sieve divisor as ℓ times an integer gives an extra reciprocal ℓ and Σ_(ℓ≥N^ε) ℓ^(−2) ≪ N^(−ε) up to log factors. Congruence floor errors are power-small because the retained modulus exponent is below .60. Contacts at primes of N and repeated ℓ are handled as in the narrow switch. Product cutoffs are separated by fixed refinement with the same strict wall reserves. The directed discount below leaves a fixed outward margin for endpoint and linear-sieve tolerances.

## Directed replay

Use angular ticks E=100000, output Q=10^27, and sieve function index B=10000. Use 100-tick cells on α∈[38500,40100], t∈[31600,32800], d∈[28000,29500], r∈[15501,17201], v∈[30200,32000]. Use 50-tick cells on θ∈[1800,3000]. Subscripts l,h are low, high endpoints in ticks. Keep α_l−t_h≥6700 and α_h−t_l≤8000. Set
     
    A_h=max(α_h,E−t_l−d_l), A_l=max(α_l,E−t_h−d_h).
    Require A_h≤40000; T=356250+6 A_h, L=178125+3 A_l−375.

The original alpha box endpoints for either SW selection can deviate by at most 75 ticks; E−40075>59625, so throughout these old boxes M uses its .35625+.6α branch. Thus the lower for the old numerical total t_old before subtracting r_h and v_h loses at most 48 ticks from .35625E+.6A_l. L/5 loses 75 and also lower-bounds E(D0+r+v) after the at-most-20-tick right displacement. The old upper satisfies E(D0+r+v)≤T/10. The radial exponent O(1/log N) is absorbed in the reserves. Use the gates
     
    2L≥5(E+r_h)
    95(r_h+10)+5(E−r_l−v_l+20)≤19(178125−2 A_h)
    19 θ_h < E−r_h−v_h; r_h+θ_h≤19500
    L−5r_h−5v_h>15 θ_h
    G=499900+5(r_l+θ_l)−T>0.

These respectively secure choice of allocation 12, second capacity for the old placement up to native η (with extra allowance for the old containing cell), eligibility under every native cutoff, a strictly positive old lower parameter above 2, and improvement at least G/(10E) in relative level. At A_h≤40000 the active second capacity is .35625−.4α. The coarser boxes are aligned with the original right mesh.

For a kept θ cell set D2=99980−2v_l−r_l−θ_l, i=ceil(B D2/(2 θ_l)). Write F_e=e^(−γ)F and f_e=e^(−γ)f. For g(D)=f_e(D/θ)/θ, g'(D)=[F_e(D/θ−1)−f_e(D/θ)]/(Dθ). Use F_e decreasing and f_e increasing and the [directed A lower and B upper arrays](fixed-even-k18-directed-positive-and-adverse-tail.md) at i−B and i. At scale Q the resulting nonnegative lower for the increment integrated against dθ/θ is
     
    max(0, floor(G·4 E B·50·[i A_lo[i−B]−(i−B) B_hi[i]]
            / [10 i(i−B) D2 θ_h²])).

Sum these ticks to S for each (A_l,A_h,r,v). For the harmonic left mass, put area2(t)=(t−31600)²−(t−32300)_+²−(t−32100)_+² on the used range, and use
     
    mL=floor(Q E·100² [area2(t_h)−area2(t_l)] /
          [2(α_h−t_l) min(16100,t_h−16200) min(16700,t_h−15400)
            d_h (E−α_l−d_l+1)]).
    mR=floor(Q·100²(4365E+985000r_l)/(291000 E r_h v_h)).

Here area2 is twice the area below the specified sum inside the literal (b,c) rectangle. The +1 in the f endpoint covers the physical radial displacement for sufficiently large N. Group the downward mL by (A_l,A_h). Sum floor(998 · grouped_mL · mR · S / (1000 Q²)). This gives 857372241811501295 ticks (1609 left cells, 26 grouped pairs, 5182 nonzero joined grouped boxes, largest i=60220). Use only 857370000000000000 ticks for the published discount.

At scale 10^27 the adverse receipt is thus at most **13905024287305292931383**, and the whole signed lower receipt is **−5508603191661244012766**. The original favorable wheel and other arm are unchanged. The certified lower still falls short of the sufficient value by approximately 5.006×10^(−6) H. The [all-rough method limit](fixed-even-k18-rough-envelope-barrier.md#2-why-sharpening-only-the-all-rough-negative-upper-cannot-close-the-gap) still applies: the wider switch does not prove the missing fixed-N joint signed estimate.
