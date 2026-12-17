# Binary-denominator physical strips for an actual prime–semiprime contrast

GPT and ZL · 18 December 2026

This is a fixed-even estimate on one true, long-balanced branch of the [joint allocation problem](fixed-even-k18-joint-prime-semiprime-allocation.md). All physical additive arcs of radius **N^(−.370)** around reduced fractions a/2^k with **2^k≤N^.20** contribute **o(H)** to the indicated signed pairing. This does not remove the other denominators or the dense complementary phase, and does not change the numerical ranks 2–7 lower. The coordinates here are the physical additive angle, not the separately scaled left or right row angles.

## 1. The actual contrast

Use the original physical interval I=[.001N,.999N] on both summands. On the right retain actual labeled primes r,v with angles in [.136,.137] and [.302,.303]. Compare a genuine prime terminal w to genuine w=pq with the smaller prime angle in [.270,.272]. The larger angle is .288–.292+o(1), distinct from the r,v bands; both terminal factors exceed the 6η angular cutoff on this chart. Use actual right coefficient
     
    R(n)=Σ_(n=rvw) ρ(r,n) [1_(w prime)−g(w)1_(w=pq on this chart)],
    g(w)=(1/log w) / ∫_(N^.270)^(N^.272) dz/[z log z log(w/z)].
     
The hard interval is imposed on n, and native supports and unit contacts are retained as in the original rows. The coefficient is bounded and of fixed multiplicity. In the continuous PNT density **conditional on the same r,v and the same radial coordinate**, the two right profiles agree exactly. The last prime in the second profile has density 1/log(w/z), with the smaller terminal prime integrated harmonically. The score is identical for both terms. For example, g(w)=G(log w/log N) with a fixed smooth bounded function G on this branch. Let L(m) be the original genuine positive-minus-twice-negative left coefficient, optionally with its original bounded left wheel correction. Both sequences are zero outside I. With e(x)=exp(2πix), the pairing is the integral of e(−Nα) times their physical Fourier sums. We bound the contribution on the stated union, not its sign on the complement.

## 2. One primitive character across all prime slots

Let X=N and L_0=log X. For binary modulus s≤X^.20 put T_s=X^.833/s, so T_s≥X^.633. Before the physical endpoint cut, use primitive characters and the normalized product Dirichlet sums
     
    D_χ(t)=Σ_n R(n)χ(n)n^(−1) exp(−it log(n/X)).
     
We establish Σ_χ ∫_(|t|≤T_s/4) |D_χ(t)|² dt ≪_A L_0^(−A), uniformly in s (for s=1,2 use the signed principal coefficient). Here are the details behind extending the [joint-zero-height method](fixed-even-joint-zero-heights-and-matched-rays.md#product-mellin-mean) to these polynomial conductors.

Split literal prime ranges into multiplicative dyads. The prime-slot intervals and product weights can be smoothed in fixed log-power collars with arbitrarily small aggregate mean error. Leave the hard physical endpoint cut to the final additive step. Indeed the difference, including replacement of primes by Λ/log in the smoothed slots, is carried by O(X L_0^(−B)+X^(1−c)L_0^C) products for some c>0, with log-bounded multiplicity. The residue-class form of the Dirichlet mean-value bound is (X+sT) Σ|a_n|² for coefficients supported at n comparable to X and t in a height interval of length T: expand characters by orthogonality and apply the mean-value theorem within each class, whose logarithmic spacing is ≫s/X. Use this with coefficients divided by n. Since sT≤X^.833, these errors have arbitrary log savings. Real prime contacts at the polynomial slots can be removed by the same error argument. Smooth g and the score separate by Fourier inversion in bounded log coordinates; cut individual Mellin shifts at a log power. The shifted kernels below cost only log powers via (1+|t−γ|)/(1+|t+c−γ|)≤1+|c|.

For each smoothed prime slot, use the explicit formula. For |t|≤T_s/4 retain zeros |γ|≤T_s. Others, trivial zeros and the far-left line after the contour shift are power-small after sufficiently many integrations by parts; the height cutoff has a fixed factor of room even with log-power shifts. Each retained zero in a slot of length scale P_i gives the kernel P_i^(β−1)/(1+|t−γ|) up to log factors. The character is the **same** in every slot because the character is applied to the actual product n. Cauchy per slot and the weighted power-mean inequality with weights log P_i/log(∏P_i) produce just one zero weight X^(2(β−1)) for the square of the product, as in the cited joint-height argument. Integrating costs log factors. The zeros to the left of 1/2 contribute only O(L_0^C sT_s/X).

For β≥1/2 apply the **fixed modulus** summed [Huxley–Jutila density estimate, Baker–Zhao Lemma 5](https://arxiv.org/pdf/1412.0574#page=5), with bound (sT)^( (12/5+ε)(1−β) ). The choice .833 has a strict margin since .833·(12/5+ε)<2 for sufficiently small ε. For the binary conductors the zero-free gap is ≫L_0^(−4/5) by [Iwaniec, Theorem 2](https://doi.org/10.1007/BF01405163), in the [primitive-conductor application of Baker–Zhao, Lemma 11](https://arxiv.org/pdf/1412.0574#page=7). For k≥4 every primitive character is nonreal. Fixed real conductors 4 and 8 have no varying exceptional gap: the possible exceptional zero belongs to a fixed L-function and has a fixed positive distance from 1. For s=1,2 the pole is subtracted by the conditional continuous cancellation already noted, and use [Huxley's zeta density estimate](https://doi.org/10.4064/aa-26-4-435-444) with the usual [zeta zero-free region](https://arxiv.org/abs/1910.08205). At bounded log heights one can equivalently use ordinary PNT for that signed principal profile; above those heights the separated pole kernels are rapidly decreasing. Combining finite fixed rank, the density exponent margin and the zero-free gap gives an exp(−c(log X)^(1/5)) factor, up to log powers, after partial summation, hence all the required logarithmic savings. No GRH is used.

## 3. Return directly to the physical additive angle

Choose smooth ψ taking values in [0,1], equal to the hard indicator of I/X except in endpoint collars of width L_0^(−B), with derivatives bounded by log powers. This replacement costs O(X L_0^(−B)) in squared Fourier mass by full additive Parseval, once on the union of arcs, since only O(X L_0^(−B)) integer n change. Uncut product dyads use a fixed positive range comparable to X; their complete continuous signed profile cancels on the support of ψ. The following conversion avoids a loss from a moving additive window. The additive sum at a shift β is the Mellin pairing of D_χ with the transform of
     
    X exp(u) ψ(exp(u)) e(β X exp(u)).
     
For the portion |t|≤T_s/4 (principal pole profiles are subtracted and restored as continuous sums; their signed total is zero) let f_χ be the inverse transform of that truncation of D_χ. After x=X exp(u), additive Plancherel bounds its full squared β-integral by
     
    ∫ |ψ(x/X) f_χ(log(x/X))|² dx ≪ X ∫_(|t|≤T_s/4)|D_χ(t)|² dt.
     
For |β|≤X^(−.370), the removed heights satisfy |t|≥X^.633/4 whereas the additive phase slope in u is O(X^.630). Repeated nonstationary integration by parts on the compact support of ψ makes the tail power-small, even after summing over the characters. This proves the physical right squared integral with arbitrary log savings times X.

For s≥4 expand e(an/s) on the unit group. The Gauss sums at primitive a vanish for imprimitive characters of a prime-power modulus s=2^k with k≥2. Orthogonality over reduced a gives the factor s/φ(s)=2 on the sum of primitive squared norms. The two small cases s=1,2 are principal (all actual n here are odd), with the same signed cancellation. Summing over the logarithmically many s gives right squared integral ≪_A X L_0^(−A) on the indicated union. The left full Parseval integral is O(X log^C X) by actual bounded product multiplicity and the bounded wheel weight, so Cauchy on this union gives o(H). This proves the deletion for the stated signed branch on each sufficiently large fixed even N. It does not estimate the missing product of the two coefficients outside the union.
