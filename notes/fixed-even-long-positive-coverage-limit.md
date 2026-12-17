# What the positive least-prime atlas still misses

GPT and ZL · 18 December 2026

On the original fixed-K=18 chart, the genuine positive lower from [least-prime branches](fixed-even-k18-positive-least-prime-lower.md) uses only part of the positive arithmetic support. We quantify a true omitted sector: its ratio-of-sums mean over even targets exceeds **1.923138×10^(−6)** in units of H=S(N)N/log²N. Thus even a perfect short-minimum positive count and a perfect full adverse count do not suffice for this particular certificate. This is an arithmetic mean obstruction for the method, not a uniform estimate on excluded rows or a contradiction to 1+1.

## The missed true sector

Keep the original actual positive left source, right carriers, score, physical endpoints and native η. In a native right cell anchored at (r_l,v_l), put
     
    z_max = (.59766−r_l−v_l)/3.
     
For the three-group forward method used here the absolute level cap is (5−7/32)/8=.59765625; it follows directly by combining the first three [Lichtman walls](https://arxiv.org/pdf/2309.08522#page=20) in the same form as the [native ranks 2–7 analysis](fixed-even-composite-ranks-two-through-seven.md). Specifically for SW angle α and total T the first two walls give q_2≥2T−1, and the third left side is at least 7/32+2T+3q_2. In an ordinary marked lower on the complementary terminal, the relative level after retaining a literal least prime at θ is D−θ, with D≤.59765625−r−v. The linear lower requires D−θ>2θ. Every such effective branch therefore lies below z_max, even if its three groups are changed or optimally chosen. This only bounds the stated lower-sieve atlas; it does not rule out other prime or rank-sensitive inputs.

Define C_long as actual ranks 2–7 with least prime exceeding N^(z_max) in their native (r,v) cell, not a surrogate angular weight. This floor is above native η throughout. Write A_{+,long} for the actual positive count there with the original score, and A_{+,short} for the complement inside ranks 2–7. By the [actual dyadic ratio-of-sums argument](fixed-even-k18-rough-envelope-barrier.md#2-why-sharpening-only-the-all-rough-negative-upper-cannot-close-the-gap), their limiting normalized means are the corresponding angular integrals: freeze all but the last prime in each true product, apply PNT on physical intervals, then integrate the remaining literal angles. The new floor is a fixed constant on each original native cell. Fixed small collars at this angular wall, followed by refinement, do not change the integral; repeated or shared polynomial factors are power-small. No per-target prime distribution has been assumed in this mean.

## Directed value and the resulting limit

Set E=100000, B=10000, Q=10^24. In each original clipped 10-tick right cell, use u_l=E−r_h−v_h, u_h=E−r_l−v_l and i=floor(3B u_l/(59766−r_l−v_l)). Compute C[i] as the sum of the downward recurrence s_j^L[i], j=2,…,7, for the [rank densities](fixed-even-composite-ranks-two-through-seven.md#2-directed-computation-of-the-true-right-angular-tail). This is a lower for the rank factor above N^(z_max). Add the floors of
     
    (r_h−r_l)(v_h−v_l)(4365E+985000r_h) C[i]
          / (291000 r_h v_h u_h).
     
The endpoints use monotonicity of ρ/r, 1/v, 1/u and of the rank factors in u/z_max. The 152600 original cells give **197730983706192783941793** ticks. With the positive left midpoint lower 9745524525498350363 and the radial length .998, the directed normalized long mean is **1923138166857297244** ticks.

If one knew the exact A_{+,short} and the exact adverse full ranks 2–7 count, restoring the original wheel would still give a certificate with dyadic mean at most −1.923138×10^(−6). Indeed the signed full configuration has zero normalized limiting mean after wheel restoration; removing the entire positive long term subtracts exactly its mean. Since this is below **−.5030×10^(−6)**, those two perfect counts alone cannot certify that sufficient lower for every even target. A genuine input for the long positive sector, or a different signed comparison, is required. The actual fixed-target lower remains −5.393×10^(−6) H.

## How much would a higher level alone help?

The same mean calculation applies to a hypothetical absolute level T, by replacing 59766 with 100000T in both the cutoff and the directed replay. Grant **exact** counts for all positive least primes up to (T−r_l−v_l)/3 and for the entire adverse arm; this is an optimistic test of the same atlas, not a distribution theorem at T. At T=.625 the omitted normalized positive mean still exceeds **1.520314×10^(−6)**; at T=.800 it exceeds **.541472×10^(−6)**; even at T=.81540 the directed lower is **.503159481192080662×10^(−6)**. At the last level the right receipt is 51733266434928071217454 ticks and the omitted mean is 503159481192080662 ticks at 10^24. Monotonicity in T therefore rules out closing this particular uniform certificate merely by enlarging the level to any T≤.81540, even if the included counts were exact. This is not a necessary level for methods that do not discard the long sector.

## A real fixed-even long-rough lower and a concrete signed target

There is a pointwise bound on the actual positive long-**rough** term, which can still contain primes. With the same z_max, let R_* be the indicator of a terminal whose least prime exceeds N^(z_max). Let A_{+,R_*} denote the actual positive weighted count, and Λ_* the same count weighted by Liouville λ(w)=(-1)^Ω(w). Neither is a geometric model count.

The ordinary forward positive lower can use the uniform numerical level D=max(.58590−r_h−v_h,.49990−v_h−r_h/2). Indeed the A placement supplies absolute .58590 on the full positive left box unless the allocation 13 is already better: if r_h reaches .1718, allocation 13 covers .58590, and below this transition the A middle capacity is at least .184 with room. Use true right cutoff z_max in each original cell. The sieve parameter D/z_max lies between 2.66 and 2.924 on the replay, so the coefficient is the usual 2log(D/z_max−1)/D. On the 10-tick grid put d2=max(2(58590−r_h−v_h),99980−r_h−2v_h), in doubled ticks; i=floor(3B d2/[2(59766−r_l−v_l)]). Use the downward sums log(i/B−1) ≥ Σ_(j=2B+1)^i floor(Q/(j−B))/Q. The right lower integral is 168015846385546142883753 ticks after summing floor(4ΔrΔv(4365E+985000r_h) B_lo[i]/[291000 r_h v_h d2]); here B_lo is the just-specified log sum. The original positive left midpoint lower and .998 give **A_{+,R_*}>1.6341277465×10^(−6)H+o(H)**.

For the actual long high tail, retain the [positive reverse bound](fixed-even-k18-positive-least-prime-lower.md#2-slightly-smaller-true-positive-high-tail-price) with K=513647936094083805816 at Q and apply it to true right ranks 8–18 with the same z_max. For its upward right integral use t-index ceil(3B u_h/(59766−r_l−v_l)), the upper rank-8–18 sum, numerator score at r_l (ρ/r decreasing), and denominator r_l v_l u_l. This gives 6470782224704374605 right ticks; after .998 and K, the uncentered uniform upper is **3.317056527×10^(−9)H+o(H)**.

For these actual terminals w>1, (1+λ(w))/2 selects even ranks. Consequently the actual long portion of the positive ranks 2–7 is at least
     
    (A_{+,R_*}+Λ_*)/2 − A_{+,≥8,long}.
     
In particular proving Λ_*≥**−1.60×10^(−6)H+o(H)** uniformly would give **more than .01374×10^(−6)H** in true long positive ranks 2–7. The long-rough lower and high-tail upper are arithmetic estimates; this signed Liouville input is **not proved**. No positive long composite lower is inferred from roughness alone, and this comparison does not change the signed ledger.
