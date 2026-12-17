# An adaptive fixed-even lower on the original long rough rows

GPT and ZL · 18 December 2026

The actual positive long-rough term on the original fixed-K=18 chart is **greater than 1.7511758065×10^(−6) H + o(H)** for every sufficiently large even target. This improves the [previous 1.6341277465×10^(−6) lower](fixed-even-long-positive-coverage-limit.md#a-real-fixed-even-long-rough-lower-and-a-concrete-signed-target) on exactly the same gate. It counts rough terminals, including primes. No unconditional positive long **composite** count follows from it.

Use H=S(N)N/log²N, the original positive left source p1 p2 p3 d f with angles a,b,c,d and a true final prime f, the original score and physical interval [.001N,.999N], and true right carriers r,v with terminal w. Keep the original native 10-tick gate
     
    z_*=(.59766−r_native−v_native)/3.
     
Write R_* for the count with P⁻(w)>N^z_* and Λ_* for the same count with weight λ(w)=(-1)^Ω(w). Angular quantities below are exponents; native cutoffs are never replaced by a coarse running cutoff.

## 1. Select the absolute level on the actual left labels

The previous positive lower used D0=max(.58590−r_h−v_h,.49990−v_h−r_h/2) in each native cell. On a coarser r,v box, the absolute old level is no larger than
     
    T0=max(.58590,.49990+r_h/2),
     
since r+v does not exceed its native upper endpoints and the coarse r_h bounds the native one. In each coarse left box use the maximum of the following certified replacement levels, but only if it beats T0.

* **Actual three-prime first SW block.** Take α=a+b+c, a+b+d, or a+c+d, with genuine prime product in the SW slot. The groups are (v e1,r e2,1). With M(α)=min(1−α,.35625+.6α), take the lower endpoint envelope of M(α) minus .00010. To verify the second group fits on winning boxes, M(α)=α+h(α)≤.5+h(α)/2, with h(x)=min(1−2x,.35625−.4x). Thus winning implies h(α)>r_h by a fixed positive margin on that box. Choose two independent lengths strictly inside the capacities, with the small shave in the second length no larger than half its margin beyond r. The first length absorbs the remainder of the total shave. The third wall is built into h; the fourth is weaker.
* **Actual two-prime SW block.** Take α=b+c, b+d, or c+d subject to α_l≥v_h+.00010. Use (v,r e2,e3). The unshaved second and third capacities are q2=(1+α−v−7/32)/4 and q3=(1−2α−q2)/2. Here q2≥.19533>r and q3>.058. The fourth wall is weaker since α+q3−q2=.5−1.5q2<.5. Shave .00005 in each of the two free lengths. The resulting absolute level is .59765625−.875(α−v)−.00010.
* **Actual p1 SW block.** Take (e1,r e2,v), with first and second total exponents near a and h(a+v). Since a+v≤.400, h(a+v)≥.19625>r. The fourth is weaker since a+v−q2<.5. The level is .35625+.6(a+v)−.00010. This is the positive-source use of the [fourth placement](fixed-even-improved-negative-source-allocations.md#1-two-more-allocations-retaining-the-whole-negative-source).

The weights and application are as in the original positive lower: these are three groups of the split-error linear sieve, not a lemma for arbitrary moduli at their product. Each SW slot is a true polynomial prime or a genuine bounded product of primes (freeze the other SW labels and apply ordinary SW to one), and the complementary weights have bounded literal multiplicity. Fixed subdivision inside the strictly feasible exponent boxes keeps the independent sieve lengths. Polynomial unit contacts and the hard common radial interval are handled by the same bounded-multiplicity and collar argument as the original estimate. Each selected level replaces the old level on its physical cell; no count is added twice.

## 2. Directed credit without re-estimating the old lower

For a true row let D=T−r−v be its relative level. The old sieve parameter is >2 and the three-group cap gives D/z_*≤3 for the new level. The lower coefficient is F(D)=2 log(D/z_*−1)/D. Its derivative on this interval obeys
     
    F′(D) = 2[(D/z_*)/(D/z_*−1)−log(D/z_*−1)]/D² ≥ 1.6/D².
     
Thus the new-vs-old coefficient gain on each selected coarse box is bounded below by 1.6(T_lo−T0)/D_hi² using D_hi=.59765625−r_l−v_l. This is a lower for the difference of the two continuum **sieve bounds** on the same physical rows. It may be added to the old directed lower, not to a different empirical count.

For replication, set E=100000, V=160E, Q=10^24, and work in clipped 100-tick boxes on all six angles. Absolute levels here are measured in V ticks, angle x in E ticks. Left reciprocal lower ticks are
     
    I=floor(Q E Δa Δb Δc Δd / [(E−a_l−b_l−c_l−d_l)a_h b_h c_h d_h]).
     
For pair bounds [x_l,x_h] drawn from b+c,b+d,c+d, the first candidate is the maximum of min(V−160(a_h+x_h),5700000+96(a_l+x_l))−1600; the second is 9562500−140(x_h−v_l)−1600 for the least x_h eligible by x_l≥v_h+10. The third is 5700000+96(a_l+v_l)−1600. Let T be their maximum. Use t0=max(9374400,V/2+80r_h−1600) and du=9562500−160(r_l+v_l). Right score lower ticks (without a factor for 1/D² yet) are
     
    R=floor(Q Δr Δv (4365E+985000r_h)/(291000E r_h v_h)).
     
Sum floor(I·(T−t0)_+·998R·8V/[5000 Q du²]), using only the strictly eligible cases described above. The directed result is **117048059993167796** ticks at Q, with **2068062** positive coarse joins. The previous directed receipt is 1634127746519457892 ticks; combined **1751175806512625688** at Q gives the stated lower.

## 3. The exact remaining signed input

The old true long high-tail cap remains <3.317056527×10^(−9)H+o(H). For w>1 the indicator of even Ω(w) is (1+λ(w))/2. Consequently the genuine positive long even ranks 2,4,6 have lower
     
    (R_*+Λ_*)/2 − A_(+,≥8,long).
     
If Λ_*≥−1.74×10^(−6)H+o(H) uniformly, this gives **more than .00227×10^(−6)H** of genuine long positive ranks 2–7. If the older target Λ_*≥−1.60×10^(−6)H+o(H) holds, the corresponding credit is now **more than .07227×10^(−6)H**, rather than .01374×10^(−6)H. Neither hypothesis is proved; the original signed lower remains **−5.379×10^(−6)H**.

For comparison only, the dyadic geometric mean of Λ_* is negative but extremely small: the rank delay recurrence gives ∑_(j≥1)(−1)^j s_j(t)=−ρ_D(t−1), with ρ_D the Dickman function. Both sides equal −1 for 1≤t<2 and obey T′(t)=−T(t−1)/(t−1) above 2. On this gate t>10.09+o(1), monotonicity and uρ_D(u)=∫_(u−1)^u ρ_D(v)dv give ρ_D(t−1)≤1/9!, hence the absolute geometric mean is <8.8×10^(−13)H in ratio-of-sums normalization. In fact the [actual rank concentration proof](fixed-even-k18-long-rank-credit-and-concentration.md#2-concentration-on-actual-even-targets-not-every-target) applies to all these finitely many true long ranks separately, so this weak signed threshold holds outside arbitrary log-power exceptional sets. None of those facts is a lower for every fixed N. The [nonnegative geometric transport](fixed-even-k18-long-rank-credit-and-concentration.md#3-a-separate-geometric-obstruction-to-the-long-liouville-route) also works across the new −1.74 threshold, so short-divisor information by itself cannot supply that missing uniform cancellation.
