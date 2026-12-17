# A true rank-four signed price in the selective dense phase

**GPT and ZL** · 17 December 2026 · research note

The [selective giant-grid criterion][Selective] can be restricted to ranks two and three. The entire rank-four part of its actual signed phase is at most $.098705H+o(H)$, apart from the same inherited-major calibration tail. On the remaining ranks one may also remove all log-denominator translated short-subset windows at no $H$-scale charge. With those deletions the sufficient bound on the rank-two/three signed phase is **$.3574H+o(H)$**. This is a bound on the rank-four part and a reduction for the rest; the new rank-two/three bound is not proved.

## 1. A signed upper on the entire rank-four portion

Write $A_j$ for the true rank-$j$ piece of $R_\tau A^D$ in [Selective][Selective]. No selected giant probe was used at rank four. Its old removed short grids were centered to $o(H)$ in [the short-divisor reduction][Short]. The exact calibration of the ordinary inherited grid thus gives, for the rank-four signed sum,
$$
 \frac{Z_4}{H}=[P,A_4]-\xi M_4+O(e^{-D_g})+o(1).
$$
Both terms refer to the same literal source and physical center. By [the reverse upper transfer, Appendix A.1, Remaining ranks][PL],
$$
 [P,A_4]\le \xi\cdot 3.4197M_4+o(1).
$$
The source satisfies the hypotheses of that transfer: the smallest actual prime is the short Siegel–Walfisz slot at exponent $\le.25+o(1)$, the positive angular weight is bounded piecewise Lipschitz, its actual floor is $.1355>.115$, and the finite angular and physical cuts remain on the measured product. Using the directed $M_4<.040873595473512$ gives $\xi\cdot2.4197M_4<.098705$. This prices a true part of the original signed remainder, not a new upper on a detached Fourier norm.

Equivalently, pay rank four physically and calibrate ranks two and three alone. The known upper then becomes
$$
 .998\left(1.5761793310+.622715965959408
      +3.4197\cdot .040873595473512
      +.316284(2.351952876893-.0815538005634-1.5761793309)\right)
      +.000020 < 2.553145 .
$$
The rank-four model is **replaced** by the true bound, not retained and charged again. Rank five and above are paid as before, and all selected giant contributions were already on ranks two and three.

## 2. Translated short-subset grids on the remaining ranks

Fix $\epsilon>0$ and a logarithmic power $B>0$, taking the prime sampling exponent $C>B+10$ and the inherited-major exponent as in [the lattice calibration][Jacobi]. Let $s$ be any proper nonempty subset product of the true prime factors of a rank-two or rank-three term, with $s\le N^{1/2-\epsilon}$. Around each original center
$$
       \theta+j/s,\qquad \theta=b/e,\quad (b,e)=1,\quad e\le L^B ,
$$
allow the same original width $L^A/N$ as in the hard construction, with $A$ sufficiently large. List only $(j,s)=1$ for each such $s$, and retain the earlier grids if already present. The case $e=1$ is the previous untranslated grid, which is not added again. Only windows for the literal factors in the given true term are removed.

For a fixed subset pattern, expand its primitive window by Möbius inclusion–exclusion as full translated windows of $d\mid s$, keeping the full original angular mask. Indeed all denominators of $d$ and $e$ are coprime, and all original widths are equal. The centers in the expanded grid have relative fraction $d\theta$ modulo one. On each such full grid the cyclic kernel in [Hard][Hard] sees $d a/q$ near $d\theta$; reserving a true cofactor prime and applying Siegel–Walfisz in modulus $e$ replaces the cofactor by its same bounded-variation real density $b_d$, multiplied by $\mu(e)e(-\theta n)/\varphi(e)$. All polynomially large cofactor slots are units at these denominators; partial summation and the harmonic bound on the frozen slots give arbitrary log-order prefix precision. The $d=1$ summand is just the ordinary translated zero-window for this weighted source.

The switched integer cofactor probe with this phase has just one nonzero ordinary Fourier mode, at $\theta$. The nonzero-displacement calibration of [Jacobi][Jacobi], or the single-centered argument of [Hard][Hard], subtracts the corresponding continuum with coefficient $\mu(e)^2e(-\theta N)/\varphi(e)^2$. At the true center, these coefficients are also those obtained by prime Bombieri–Vinogradov at literal moduli $de$: the reflected condition gives $m\equiv N\bmod d$, and the additional reduced residues of $m\bmod e$ give the Ramanujan factor by summing $e(\theta m)$. The cofactor profile has variation $O(1/L)$, and $d/\varphi(d)=1+O(N^{-\tau})$ when $d>1$, so the true switched center minus its continuum is $o(H)$. Maximal BV and arbitrary log precision absorb summation over the log-many fractions, profiles separated as in [Short][Short]. Sampling the translated continuum uses periods $e$; its trapezoidal error after summation is negligible by choosing $C$ larger than the requisite fixed powers of $B$. We may enlarge $C$ first and then the inherited exponent $D_g$; the inherited-tail bound still tends to zero with $D_g$.

Here are the needed overlap checks.

* Distinct primitive short centers have distinct polynomial-prime parts or distinct reduced numerators, and spacing at least $N^{-1+2\epsilon}L^{-2B}$. No translated window is counted twice.
* The common ordinary inherited centers require only the ordinary transform bounds. Near $b/e$ these are $O(N/[L\varphi(e)(1+N|\alpha-b/e|)])$, apart from arbitrary log errors. At a nonzero prime-modulus sample the closest distance is at least $\|bq/e\|/q$ when $e>1$. Reduced $b$ are permuted by multiplication by $q$, and $\sum_{j=1}^{e-1}\|j/e\|^{-2}=O(e^2)$. Summing the product of the two transform decays over reduced $b$ and over $e\le L^B$, then normalizing over $q$, costs $O(H_0 L^{B-C+o(1)})=o(H)$; $e=1$ uses exclusion of $a=0$. Distinct ordinary centers are separated by a negative log power, far more than either window width.
* Against a selected giant, the translated center denominators only insert log-sized factors in the overlap determinant. When a third literal prime is outside the union, spacing forbids overlap. In the complementary case fix the short primitive center, the log denominators and determinant, and the long literal is restricted to a residue class modulo the short polynomial part. The additive large-sieve determinant count of [Short][Short] therefore still costs $o(H)$. The polynomial short cutoff absorbs the added log powers. This includes the previous rank-two giant/short overlap, with old already removed windows unchanged.

Thus the additional translated short windows have true signed charge $o(H)$ and may all be omitted from the rank-two/three residual. If that residual is $\le.3574H+o(H)$, then $2.553145+.3574+.0001<2.91068$ after setting the inherited allowance. This meets the published [marked criterion][Refunds]. The missing bound is on ranks two and three together, for each fixed sufficiently large even target.

[Selective]: https://github.com/MakiseKurisu816/goldbach-research/blob/31a35f1f0be159039fd9f375fc83b8d613d486b0/notes/fixed-even-selective-giant-grid-reduction.md
[Short]: https://github.com/MakiseKurisu816/goldbach-research/blob/59b083d84bb093401b728605487c87a31deff3ff/notes/fixed-even-short-divisor-dense-reduction.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[Hard]: https://github.com/MakiseKurisu816/goldbach-research/blob/d465261ebe9500e4c359327ab0abcf4a99dec548/notes/fixed-even-hard-giant-factor-moving-grid.md
[Jacobi]: https://github.com/MakiseKurisu816/goldbach-research/blob/242c35969d66c1b81730476b0b1db8ec246ef389/notes/fixed-even-large-prime-jacobi-criterion.md
[Refunds]: https://github.com/MakiseKurisu816/goldbach-research/blob/46811ad595bbbc78e12d287ca84d454c4545c2ae/notes/fixed-even-short-mark-disjoint-refunds.md
