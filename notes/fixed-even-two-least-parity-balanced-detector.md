# Matching the two parities after fixing the two true least primes

GPT and ZL · 18 December 2026

Two different statements are proved below. In the **long** part of the original chart, a score supported on true terminal ranks 3–7 has a fixed-target **projected** contribution exceeding **.6488×10^(−6)H**, even when its second least prime is restricted to exponent at most 3.20 z_*. The isolated real exceptional diagonal cancels exactly for this score. In a separate **short-minimum** part of the original native chart, the actual score count, **not** a projection, exceeds **3.5×10^(−13)H** for each sufficiently large fixed even N. The second bound is small, and it cannot be used as a lower in the first chart. Neither statement gives the missing long dense sign or a proof of 1+1. Here H=S(N)N/log²N.

## 1. Condition on literal least primes, not arbitrary divisor marks

Retain the real products m=p1p2p3df and n=rvw on the original fixed-even positive arm, with the original score, radial interval and chart. For a terminal with Ω(w)≥3, mark its two actual least distinct primes ℓ1<ℓ2. Discard repeated polynomial primes at power-small cost. Write k=w/(ℓ1ℓ2) and t′=log k/log ℓ2. The variable k is composed of literal primes exceeding ℓ2. With the [usual normalized rank densities](fixed-even-composite-ranks-two-through-seven.md#2-directed-computation-of-the-true-right-angular-tail), use
     
    g₂(t′) = (s₂(t′)+s₄(t′))/(1+s₃(t′)+s₅(t′)).
     
Give score 1 to w of ranks 4 and 6, score g₂(t′) to ranks 3, 5 and 7, and score zero otherwise. One can impose any further condition on the two marked prime angles. This is a nonnegative score bounded by the actual indicator of ranks 3–7. In both charts below, t′≤16.22. To verify the upper one for g₂, the delay recurrence gives for j≥6
     
    s_(j+1)(t′) = ∫_j^(t′−1) s_j(u) du/u
                  ≤ s_j(t′) log((t′−1)/j) ≤ s_j(t′)
     
when the interval is nonempty. The identity Σ_(j≥1)(−1)^j s_j(t′)=−ρ_D(t′−1) and grouping the higher even/odd pairs now give s₂+s₄≤1+s₃+s₅. At the actual endpoints the limiting rank values are used. The same inequality would also follow globally from the alternating partial-sum delay equation.

For fixed r,v,ℓ1,ℓ2 and physical k, the even residual ranks 2 and 4 have continuous density (s₂+s₄)/log k. The odd residual ranks 1,3,5, after weighting by g₂, have exactly this same density. The sum is twice that density. If all remaining k slots select the same zero β₀+iγ₀ in a primitive explicit-formula product, their weight relative to the ordinary densities is k^(β₀+iγ₀−1) times the parity sign. Therefore their paired conditional density is identically zero. This argument allows independent weights, or differing zero selections, on the four marked slots themselves. It is not a cancellation for mixed zeros among the unmarked factors of k, nor need it hold after freezing an arbitrary unmarked prime. In the physical strip proof the nontrivial contact pieces are paid separately by the complete CRT numerator sums.

## 2. Directed principal on the original long gate

Use the unchanged native gate z_*=(.59766−r_native−v_native)/3 and t=log w/(z_*log N). For b≥1 let D_b be the score just defined restricted to ℓ2≤N^(b z_*); D_∞ has no extra cutoff. In the limiting angular integrals u=1−r−v and t=u/z_*. The unrestricted density in units of 1/log w is 2(s₄(t)+s₆(t)): the score doubles the even rank mass after integrating the conditional equality of Section 1. For a cutoff b only the even rank-4 and rank-6 tuples with **at most one** visible angle ≤b (in units of z_*) are lost before doubling. Their exact rank densities are:
     
    zero visible:     s₄(t/b)+s₆(t/b);
    one visible:     ∫_1^b t [s₃((t−x)/b)+s₅((t−x)/b)]/[x(t−x)] dx .
     
The one visible prime is the unique least label, so no extra factorial occurs. Collars which delimit the least labels and right boxes can be made arbitrarily thin. In particular the spectral score is an actual finite literal-rank sequence, not a surrogate which only depends on a factorization count model.

Here are directed rounded lower coefficients before the singular-series tail from the arc projection:
     
    C_∞ > .68956×10^(−6),    C_3.20 > .64907×10^(−6),
    C_3.40 > .66662×10^(−6).
     
A reproducible enclosure uses E=100000, Q=10^24, B=10000. For each j use s₁=1 for t≥1 and s_j=0 through j for j>1. Integrate s'_j(t)=s_(j−1)(t−1)/(t−1) by endpoint trapezoids at scale Q, subtracting/adding ceil(Q/(3B³)) per active step and clipping the lower increments at zero. In index i>jB the trapezoid uses the values of s_(j−1) at i−B−1,i−B divided by i−B−1,i−B respectively, and averages them. This is the directed recurrence justified in the [native long-rank replay](fixed-even-k18-long-rank-credit-and-concentration.md#1-actual-ranks-and-a-necessary-credit). Subdivide each original ten-tick right cell into two-tick subcells (clipped at its upper boundary). For a lower bound on the unrestricted radial rank kernel use the downward table at floor(3B u_l/(59766−r_native−v_native)). The right lower shell is
     
    Δr Δv (4365E+985000r_h)/(291000 r_h v_h u_h)
     
multiplying the rank ticks, rounded down. Reverse endpoints for upper shells. For the losses use whole native cells; put lo=10 floor(300u_l/(59766−r_native−v_native)), hi=lo+20, so t is between lo/1000 and hi/1000. For b=p/1000, p=3200 or 3400, use the upward zero-visible table at ceil(B hi/p). For the one-visible upper use x=1000,1010,…,p−10; each bin contributes at most the ceiling of
     
    10 lo (U₃[i]+U₅[i]) / [x(lo−x−10)],       i=ceil(B(hi−x)/p).
     
Here U_j are the upward rank ticks; t/(t−x) decreases in t and increases in x. Sum the upper shells times those right rank bounds. To reproduce the last conversion use the original positive left integral between 9745524525498350363/Q and 9745621980743955317/Q, and the radial length .998. Multiply the unrestricted even lower downward, subtract the two upper losses upward, then double. Rounding the final quantities down gives the displayed conservative capped coefficients. As an independent conservative replay, replace the trapezoids by the monotone endpoint recurrence on B=20000 and keep the same physical/angular boxes. The resulting capped lower ticks are at least 649117228389195384 and 666660390362384136, respectively, using also the smaller of the two one-tick edge alignments at r=.13551. A separate simpler check without the cap uses only the downward endpoint rank recurrence on the native ten-tick grid, with the same shell and 2(s₄+s₆) from Section 1: its right integral lower is 70898424376157455854591 ticks. Multiplication by .998 and the original positive left lower gives 689560448909878501 ticks at Q, or 689351512093858807 after the safe singular-series factor 999697/1000000.

## 3. Projected contribution and the coherent real term

Apply the [adaptive physical-strip proof](fixed-even-adaptive-rational-strips-polynomial-range.md) to the left arm and D_b, retaining both principal modes. Each literal factor remains polynomial, the supports and g₂ are piecewise smooth in log coordinates, and finite log-small collars at comparisons with a live label are permitted. A comparison of two frozen labels is evaluated exactly. The weight does not create a new additive residue or change the outside Gauss coefficients. The ordinary principal contribution on the union of all thin coprime strips up to any fixed polynomial bound (greater than N^.100) and the thin q≤(log N)^10000 strips is C_b H with an Euler-series relative loss at most 3.03/10000 and an o(H) error. This follows from the absolute singular-series log moment and the β extension for q≤N^.100 in that proof. Thus for b=3.20 the actual projection is **>.6488×10^(−6)H**. It is not a lower bound on the full unprojected count. A fixed-target lower of −.00361×10^(−6)H on its complementary integral would suffice to exceed .645184×10^(−6)H for this one score; that complementary lower is unproved. The unrestricted projected coefficient is >.68935×10^(−6)H, with a correspondingly wider but still unestimated complementary allowance.

For the **full thin union including noncoprime denominators**, the dyadic exceptional-target refinement from the same proof leaves, outside O(X exp(−c log X/loglog X)) even targets in X<N≤2X, at most one possible simple real low zero on the diagonal. Its entire contribution on this right score vanishes by the conditional calculation in Section 1. On those targets the projected integral is therefore C_b H+o(H), with the full singular series. There is also a pointwise target class for the full thin union: with Q_max=N^.416, if the product of primes p≤Q_max dividing N is at most exp((log N)^α) for a fixed α<1, all remaining primitive conductors have radical at most that quantity times a fixed log power. Indeed the conductor lcm divided by its gcd with N is already log-small. The [Iwaniec zero-free region, Theorem 2](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104) excludes nonreal zeros from the required near-one low-height window on these conductors: its inverse width is O(log rad(f)+(log(f(|γ|+3)) loglog(f(|γ|+3)))^.75). The logarithm of the maximal possible real primitive conductor is sublinear of order at most L^α+O(log L), because such a conductor is at most eight times its radical. [Landau–Page](https://doi.org/10.1112/plms/s2-39.1.116) allows at most one real zero in the retained window. The same exact cancellation applies, giving C_b H+o(H) on the full thin union for these targets as well. More general noncoprime low mixed-zero modes are not removed.

There is also a nearby actual-count consequence, not at shift zero. The positive q=1 mask of the [short-window calculation](fixed-even-short-window-long-rank-count.md#1-a-positive-physical-average-concentrated-near-n) applies to D_3.20 with the same literal gates: inner collars retain a coefficient >.648×10^(−6), and the score varies by o(1) across the true nearby physical windows after normalization. For this comparison one may multiply the inner score by 1−o(1) or first lower it by a fixed tolerance clipped at zero, since g₂ can approach zero. The weighted singular normalization, bounded actual D_3.20 upper by the rough count, and tail proof are unchanged. It follows that each window of radius O_ε(N^(2/15+ε)) about a large even N contains a positive proportion of even M on **their own charts** with actual D_3.20>.646×10^(−6)H(M). This extends the nearby calculation to this same detector but does not identify M=N.

## 4. An actual fixed-N short-minimum count with a matching score

This part uses the original native η floor, **not** z_*. Choose the following true subchart:
     
    a in [.071,.076],  b+c in [.318,.321],
    b in [.154,.161], c in [.162,.167], d_positive in [.168,.171];
    r in [.13551,.13950], v in [.292,.29650];
    θ1=log ℓ1/log N in [.03020,.03150],
    θ2=log ℓ2/log N in [.03200,.03300].
     
The left final prime exponent is ≤.443+o(1). Both marks are above native η, but below z_* on this chart. Require k to be θ2-rough. Then ℓ1,ℓ2 are exactly the two least prime factors in w; repeated primes and polynomial contacts can be removed at a power-small cost. Exclude a bounded number of factors dividing N as usual. All arithmetic remainders below are at the **same fixed even N**.

**Lower on all such rough k.** Use genuine SW p2p3 of exponent α∈[.318,.321] and groups (v e1, r e2, ℓ1ℓ2) with first two total lengths q1=α−.00005, q2=.20200, and q3=θ1+θ2≤.06450. The first wall is strict; the second and third [Lichtman walls](https://arxiv.org/pdf/2309.08522#page=20) are bounded by .973 and .21875+.321+.32095+1.010+.129=1.99970 respectively, and the fourth is weaker since 2(α+q3−q2)<1. The first two groups have sieve capacities q1−v and q2−r with sum at least .08395; use relative level D=.08390. In the SW product freeze one true mark and use ordinary SW on the other in its clipped angular interval. The angular gate on their product defines a genuine SW block, not a prior on the residue. Fine subdivisions can keep all split lengths fixed strictly inside the allowed capacities. The true two least labels form the third, unsieved group and are not recovered from a sifted integer. Here s=D/θ2 lies in (2,3); the lower factor, after the sieve volume, is at least 2 log(D/.033−1)/D>10.33028. The split remainder and singular normalization are as in the [native forward bound](fixed-even-k18-whole-low-rank-lower.md#2-true-rough-left-source-transfer). The small sieve primes are separated from the left marks. Polynomial contacts, including a divisor at one of the fixed right labels, are removed at power-small aggregate cost by the usual reciprocal-prime bounds; an actual repetition in the polynomial right factors can also be removed by counting multiples of the square. No artificial coprimality of every actual measured term with every sieve divisor is assumed.

**Upper on the actual ranks of k at least six.** Switch direction and retain all four genuine left marks p1,p2,p3,d_positive. The SW input is now the true right product vℓ1 of exponent α_R∈[.32220,.32800]; freeze ℓ1 and use SW on v. The remaining r,ℓ2 and the true ranks of k enter the complementary actual coefficient with bounded literal multiplicity. Use groups (p2p3 e1,d_positive e2,p1), as in the [four-label reverse allocation](fixed-even-k18-four-label-and-dynamic-least.md#1-use-the-fourth-actual-left-prime). Set the first two total lengths at α_R−.00005 and h(α_R+a)−.00005 with h(x)=min(1−2x,.35625−.4x), and the third at a. The two retained groups fit strictly since b+c≤.321<α_R−.00005 and d_positive≤.171<h(α_R+a)−.00005. The four walls hold by the same h bounds, with α_R+a≤.404. The sum α_R+h(α_R+a) is at least min(1−.3280−2·.076,.35625+.6·.3222−.4·.076)=.51917. After subtracting b+c+d_positive≤.492 and the two shaves, the relative level is at least .02707. Use D_R=.02700 and cutoff D_R/2.75 for an upper on the true left final prime. Sieve primes lie below all retained labels. The principal local sieve density, contact corrections and singular normalization are the same as in the native reverse estimate. The upper factor for the prime is 2/D_R; relative to the original true left harmonic integral with that final density retained, there is a further factor at most .443.

For the residual k, its physical angle u′ satisfies u′≥.4995+o(1), and 15.1363≤t′≤15.9470 for large N with strict reserve in the t′ endpoints. The simple left/right endpoint rank arrays (increment floor of previous rank at the low endpoint over the high denominator, and ceiling in reverse) with B=10000, Q=10^24 give
     
    Σ_(j≥6) s_j(15.9470) ≤ 134116247907249868049582/Q < .135,
    g₂ ≥ 4154750262765436422348898 / 4461412342401783592485997 > .92.
     
The second line uses s₂+s₄ downward at 15.1363 and 1+s₃+s₅ upward at 15.9470. Thus the reverse actual high-rank cost in units of the same true left and marked-right harmonic integrals is at most 2·.443·.135/(.02700·.4995)<8.86887. The forward lower minus this genuine tail upper counts only residual ranks 1,…,5, i.e. true w ranks 3,…,7, with their two actual least labels. The score is at least .92 there.

For an independent final check the (b,c) wedge area is .0000105, and the left common integral is at least .005·.0000105·.003/(.076·.161·.167·.171·.443)>1.01747×10^(−6). The marked-right integral with the original score is at least
     
    (.015+.985·.13551/.291)·.00399·.00450·.00130·.00100
        /(.13950·.29650·.03150·.03300) > 2.57155×10^(−7).
     
Multiply the difference (10.33028−8.86887), those two harmonic factors, .92, and the radial .998. The result exceeds **3.5×10^(−13)H+o(H)** for the genuine short-minimum score count.

On the long chart the same lower-sieve mechanism is blocked: if both marked angles are at least z_* and the final residual floor is θ2, a direct nonzero lower factor would require absolute level greater than (r+v)+θ1+3θ2≥(r+v)+4z_* (above .62688 throughout the chart), whereas the native three-group cap is .59765625. Merely applying the successful short-minimum proof to the long rows is therefore invalid. Those long rows still need different arithmetic or a signed bound outside the calibrated strips.

## 5. A genuine calibrated long-anchor lower

One can pair the uncapped detector with an auxiliary actual rough population to obtain a direct signed reduction for the missing long count. This lower is on the **anchor**, not on D_∞ itself. Let v(t)=2(s₄(t)+s₆(t)) be the ordinary normalized long density from Section 2. On the same carriers and physical interval allow an auxiliary true floor z₀=.005, set τ=log w/(z₀ log N), A(τ)=τω(τ), and R=ρ_D(τ−1). Define the auxiliary score
     
    R_bal(w) = 1_(w z₀-rough, Ω even)
               + (A−R)/(A+R) · 1_(w z₀-rough, Ω odd).
     
True even and odd rough densities are (A−R)/(2 log w) and (A+R)/(2 log w) respectively. Therefore the ordinary density of R_bal is (A−R)/log w, and its alternating density is exactly zero. Put b(t,τ)=v(t)/(A−R), and define the genuine positive anchor and signed remainder by
     
    B = [ρF_+, b R_bal],
    Z = [ρF_+, D_∞ − b R_bal].
     
On the right, D_∞ and bR_bal match both the ordinary product density and the coherent exceptional parity profile (both alternating profiles vanish). Every score is still on fixed finite-rank products with literal prime factors. The narrow frequency calculation transfers to the combined centered observable; the total remainder may nevertheless receive the dense and, on general targets, mixed low-height contributions.

Pointwise, bR_bal≥v(t)/(A+R) times the true z₀-rough indicator. The [actual .005 weighted lower-sieve method](fixed-even-direct-prime-terminal-anchor.md#3-a-fixed-smaller-polynomial-floor-gives-a-near-center-scalar) applies to this nonnegative weight without any odd-rank lower. Use the original genuine SW blocks, relative level at least .08490 and the ratio f(D/z₀)/(exp(γ_E)ω(τ))>1−10^(−11) from the same proof. Since τ≥97, R/A is smaller than the remaining 10^(−11) reserve by the elementary Dickman factorial bound. Thus B≥(1−2·10^(−11))C_∞ H+o(H). The directed endpoint lower 689560448909878501/Q of Section 2 gives
     
    B > .68955×10^(−6)H+o(H).
     
The actual long ranks 3–7 count is at least D_∞, and exactly [ρF_+,D_∞]=B+Z. So a uniform **Z≥−.04436×10^(−6)H+o(H)** would yield more than .645184×10^(−6)H of true long ranks 3–7 at this same N. That signed bound on Z is open. The displayed scalar does not by itself earn any unconditional long-rank credit, and the original full signed ledger is unchanged.
