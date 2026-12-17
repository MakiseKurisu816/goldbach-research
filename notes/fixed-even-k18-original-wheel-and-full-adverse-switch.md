# Fixed K=18: full-support adverse switch and tighter original wheel

GPT and ZL · 18 December 2026

On the original fixed even N chart, the signed ranks 2–7 lower becomes **−5.467×10^(−6) H + o(H)**, versus the unchanged sufficient **−0.5030×10^(−6) H**. Here H=S(N)N/log²N. Two independent changes give this receipt: a sharper genuine adverse all-rough upper and a tighter downward enclosure of the existing wheel integral. Neither is a new prime-pair count. The [joint-estimate obstruction](fixed-even-k18-joint-prime-semiprime-allocation.md) is unchanged.

## 1. Insert the first excluded prime in a different factor group

Retain the same support, original numerical levels, native right cells, and least-prime identity as in the [wide Buchstab certificate](fixed-even-k18-wide-adverse-buchstab.md). The former replay needed the original second group to accommodate the first excluded prime throughout the native interval; this is unnecessary. We can retain the old relative D0−θ lower on all branches by putting the true ℓ in a different group before switching selected branches to the stronger allocation. In the checks below α denotes the angle of the chosen true SW product, T0=D0+r+v, θ the actual angle of ℓ, δ=.00002, and h(α)=min(1−2α,.35625−.4α). Work after fixed subdivisions with the strict reserves; the physical angle errors are o(1).

* When the old allocation 12 is used and h(α)−r>δ/2, put ℓ in the first group: (vℓ e1,r e2,1). Choose q2=h(α)−δ/4, q1=T0−q2. Then q2>r with reserve, q1<α, and q1>.362, whereas v+η<.351. The last comparison follows from T0≥.49983+r/2 and h≤.20545 on the original cells. The other walls follow from the definition of h and the old shave.
* When allocation 13 is used, put ℓ in the third group (v e1,r,ℓ e3), using true p1d of angle α′∈[.347,.375]. It can also supply the exact old level in an allocation-12 near tie: if h−r≤δ/2, then T0≤α+h−δ+o(1)≤.5+r/2−3δ/4+o(1). Take q1=α′−.000005, q2=r, q3=T0−q1−r. Then q1>v, the second wall is strict and the third is weaker at this r≤.190. Using the lower bound on T0 and the native cutoff, the spare in q3 beyond ℓ exceeds .0025. Indeed .5−.375−r/2−(.7081−r)/19≥.0027315 before the old right-cell shaves, which cost at most .00017. The fourth wall is weaker. In both cases the two varying lengths are the unrestricted separated lengths of Iwaniec's remainder, not a product required to be squarefree.

The same unit contact and fixed ℓ-endpoint arguments as in the wide note apply. The second group of the improved allocation still carries ℓ, with r+θ≤.195, true p1d, and new relative D1=.49990−v−(r+θ)/2. Use the complete delay functions, not the logarithmic branch outside its range. Since the unchanged original lower on excluded branches is valid through native η, the sharpened lower can again be subtracted from the starting upper without a late-branch debit.

### Directed whole-support replacement

Take E=100000, Q=10^27, and B=10000. Group the original true left 25-tick cells by the exact old t12 from [the pre-switch adverse replay](fixed-even-k18-directed-positive-and-adverse-tail.md#2-upper-sieve-the-true-negative-rough-arm-more-tightly): it is max of the two M values for A or p1f, minus 2 ticks. Sum the downward 25-tick midpoint masses in each group (80 groups; total 39425213543651809003109). On the right, use 50-tick integration cells aligned to the original right grids, with r starting 13551 and its last cell clipped, and v starting 29200. These cells are for bounding integrals only: the arithmetic preserves every native 10-tick floor. For θ use 25-tick cells starting at 1000; keep only 19θ_h<E−r_h−v_h and r_h+θ_h≤19500. Put
     
    d0=max(2t12,E+r_h−4)−2(r_l+v_l+θ_l),
    d1=99980−2v_h−r_h−θ_h.
     
They are doubled ticks, an upper bound on the old relative D0−θ and a lower bound on the new D1. Use cells with d1>d0≥4θ_h. Set i=ceil(B d1/(2θ_l)); with the directed standard linear-sieve arrays, use
     
    G=floor(2B A_lo[i−B]/(i−B))−ceil(2B B_hi[i]/i).
     
For G>0, the derivative formula in the wide note gives the following downward contribution integrated against the literal harmonic dθ/θ:
     
    floor((d1−d0) E θ_l (θ_h−θ_l) G / (d1 θ_h³)).
     
This bounds the coefficient difference between the conservative levels already; the actual improvement cannot be smaller by monotonicity. Sum over θ. Multiply by group left mass, the lower right harmonic/score mass from the wide note with the actual clipped right widths, and .998, rounding downward at Q. The replay yields **1923971898406477803** ticks over 167253 nonzero grouped joins (largest i=71547). Use only 1923970000000000000 ticks for the certified discount. Subtract it from the **pre-switch** receipt 13905881657305292931383, giving **13903957687305292931383**. This replaces both previous Buchstab discounts; it does not add to them.

## 2. The same exact wheel, with less numerical slack

This is an enclosure of the same favorable calibration as in the [previous directed calculation](fixed-even-k18-directed-positive-and-adverse-tail.md). Keep Q=10^24 for this section. With h=25, doubled angular midpoints A,B′,C,D in a positive left box, and F=2E−A−B′−C−D, use midpoint mass 32 Q E h⁴/(A B′ C D F). The product integrand is separately convex and each one-dimensional relative second derivative is bounded by 470, so the sum of upper-rounded midpoints inflated by 1.00001 is a valid upper. This follows by applying the midpoint remainder in each variable, using ratio to midpoint <1.01 in a cell. On 349440 positive cells the midpoint lower is 9745524525498350363; the resulting upper I_+ is **9745621980743954790**. Use the previous negative lower I_−=39425213543650936268.

Use the original native 10-tick right cells, but split each for integration into 2-tick subcells, with clipping at native walls. For each subcell keep W0=E−r_native,lo−v_native,lo, and write u_l=E−r_h−v_h, u_h=E−r_l−v_l. Evaluate the [directed lower rank recurrence](fixed-even-k18-directed-positive-and-adverse-tail.md) for ranks 2–7 at i=floor(19·10000·u_l/W0), rather than bounding the shape once uniformly on the whole domain. With p(r)=4365E+985000r, add
     
    floor((r_h−r_l)(v_h−v_l) E p(r_h) Σ_(j=2)^7 s_j^L[i]
             / (291000 E r_h v_h u_h)).
     
The endpoints are directed since p(r)/r and 1/v decrease, 1/u≥1/u_h, and each s_j increases. The 3815000 subcells give **315705680344634182633659** ticks of lower rank-weighted right mass J_C. Restoring the original wheel once gives floor(998(2I_−−I_+) J_C/(1000 Q)) = **21773145952226719469** ticks. The independent numeric replay uses only one-sided endpoint sums for the rank recurrence.

Keep the positive-arm lower 568088377470815572 ticks at 10^24. After converting to 10^27 and subtracting twice the new adverse upper, the final signed lower receipt is **−5466681044913050821766**. This improves the signed lower on the same support and changes neither the high-rank debit nor the independent whole-phase upper.
