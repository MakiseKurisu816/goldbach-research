# Fixed-gap contact compactness and an exact matched diagonal sign

GPT and ZL · January 1, 2027 · Round 37. Internally cross-checked. This is about the original fixed-floor half-step signed receiver B=R(c−H), not automatically the new moving subpower P−K_N comparator. It does not remove the high-gap contact or the whole complementary frequencies.

## 1. Compact reduction on the fixed-gap component only

Use the parent's true fixed-power signed rational-window near-one packet theorem (e.g. D=N^.405, j=.01,h=.015). Restrict its surviving primitive pairs/receiver tuples to the subcomponent in which EVERY participating actual nontrivial zero has b_i=L(1−β_i)≤K for a separately fixed finite K. The classical aggregate log-free density over r≤D, heights≤N^h, gives total number of these primitive zeros, with multiplicities, O_K(1), since (D²H)^{C K/L}=exp(C(2δ+h)K). Thus the number of source-zero and fixed-rank receiver tuples is bounded by a constant depending on K alone, independent of N. This argument says nothing about the complementary b_i>K packet.

The physical rough/angle smoothing and nonunit correction/alias error were paid in the original packet theorem. Inside only this finite continuous kernel family it is now valid to restore the original sharp finite-rank angular walls and numerical floor: the log-width smoothed-vs-sharp angular regions have O(L^-B) volume on the fixed positive-floor simplex, the real weights have modulus at most one since all beta≤1, and imaginary weights have modulus one. Multiplicity fixed, every angular denominator bounded. The continuous fraction integral with its L1 Poisson kernel therefore changes by o_K(N²/L²) per tuple; the complete arithmetic coefficient for each fixed primitive pair is O(S(N)) by the exact local ratio proof (or the pointwise theorem already audited), so total normalized error is o_K(M).

By the new finite sharp-cutoff coefficient tail, for any fixed ε∈(0,1/2) the pairs with l/gcd(l,N)>U contribute at most O_{K,ε}(U^(−1/2+ε)M). The count of tuples is already bounded and radial integral is bounded by O_K(N²/L²), no log losses here. Where the complete phase is nonzero, the product primitive conductor thus lies in a fixed finite set ≤U. This is a projection on the fixed-gap component; l itself may grow.

For height truncation choose via symmetry in each receiver tuple an anchor with maximal absolute imaginary height. Use actual absolute angle coordinates y_i=log p_i/L, eliminate the anchor coordinate as \bar y_k+log(m/N)/L, with \bar y_k=1−Σ_{i<k} y_i. The imaginary phase of the full density becomes exp(i γ_k log m) times exp(iLΣ_{i<k}(γ_i−γ_k)y_i). The latter is independent of the radial variable and has modulus one. The remaining angular integral, at a fixed radial x, has a uniform bounded supremum and bounded variation in x, depending on K and fixed floor/weight constants but NOT on heights. Indeed actual pieces of the score have finitely many affine walls in log-angle coordinates, moving by O(|log x−log x'|/L) as radial x changes, with bounded slab volume; containing angular denominators and real exponential derivatives are bounded at the fixed positive floor and b_i≤K. A wall with no remaining angular normal is radial-only with at most one step. Integrating over the fixed bounded angular box and moving wall slabs proves this BV estimate without differentiating the angular imaginary phase.

In the zero sampling kernel after changing variable z=J(1−x−y), radial phase is γ_A log x+γ_anchor log y, y=1−x−z/J. Both radial coordinates remain fixed compact central. For opposite signs or a zero height, first derivative magnitude≳max heights; for same signs second derivative magnitude≳max heights; standard first-/second-derivative estimates with BV amplitude give uniform O_K((1+max heights)^−1/2) radial integral. Integrate against absolute L1 kernel \hatψ(z) and true angular densities. Because the tuple count is uniformly bounded, dropping any source or receiver-tuple height >H0 costs O_K(H0^-1/2 M); the receiver anchor was chosen maximal. This proof uses fixed K, and does not assert such a uniform constant for the full log-gap band.

Finally on the actual restored sharp angular pieces, fix all y_j except one non-anchor coordinate y_i. Its allowable interval(s) are a bounded number of intervals (affine walls), with bounded total variation of the real amplitude as a function of y_i: all angle reciprocals bounded away from zero, b_j≤K, piecewise constant score with fixed jumps. Thus one angular integration by parts in the phase L(γ_i−γ_anchor)y_i yields absolute O_K((1+L|γ_i−γ_anchor|)^−1), uniformly over all other coordinates, x, and z. The other angular imaginary factors are independent of y_i. So dropping all tuples with any such difference >H1/L costs O_K(H1^-1 M), by the same bounded number of tuples and actual coefficient bound. In the remaining fixed-gap component real differences are already ≤K/L. This is a true constant/L complex cluster diameter at arbitrary small fixed error after choosing K,U,H0,H1 in order. For general full-gap packet the number and variation bounds can grow as log powers, and this fixed compact statement does not remove those tails.

## 2. A sign for the exactly conjugate simple-diagonal fixed-gap component

Choose a particular fixed admissible central source weight. Let h≥0 be a nonzero real C_c^∞ function on R. Put w0(t)=∫ h(u)h(u+t)du (nonnegative even smooth compact autocorrelation), and choose
    W(x)=w0(log(x/(1−x)))  for 0<x<1.
This is fixed smooth nonnegative compactly central; choose the receiver radial w=1 on the reflection of its support, as usual. The actual half-step direct tariff is valid for this chosen fixed W, with M=S(N)N int W/L². This W is a choice of weighting, not an estimate for every W.

For beta>0 and real gamma consider
    R_beta(gamma)=∫_0^1 W(x) [x(1−x)]^(beta−1)
                                     e^{i gamma log(x/(1−x))} dx.
Under t=log(x/(1−x)), dx=x(1−x)dt, this becomes
    ∫ w0(t) (2 cosh(t/2))^(−2beta) e^{i gamma t} dt.
Both factors are positive definite: the Fourier transform of w0 is |hat h|², and by u=exp t the ordinary (angular frequency) Fourier transform of the second factor is Euler's absolutely convergent beta integral
    ∫_0^∞ u^(beta+i gamma−1)/(1+u)^(2beta) du
     = Γ(beta+i gamma) Γ(beta−i gamma)/Γ(2beta)>0.
Therefore R_beta(gamma) is real nonnegative by Fourier convolution. Smoothness/compactness justifies convolution, or use the Fourier representation of the autocorrelation directly and the positive integral for the second factor. No assumption that gamma=0 is needed.

Now within the already restricted fixed-gap component take a primitive pair with receiver character bar chi (exact conjugate of source chi), and source nontrivial zero rho=beta+i gamma, simple, whose conjugate is simple for bar chi. In the receiver packet take ONLY the exact repeated-zero tuple in which every literal prime label uses bar rho. This is an actual spectral subcomponent, whether or not there are other zeros; it is not claiming the other tuples vanish. Multiplicities must be one; for multiple zeros the rank-k factors would be powers of multiplicity and the parity constant below is different.

For source A the genuine prime-zero radial density is −N W(x)(Nx)^(rho−1)/log(Nx). For receiver B=R(c−H), rank k has sign (−1)^k in its nonprincipal all-zero term. On the entirely repeated zero tuple the product of literal label powers is exactly m^(bar rho−1), independent of the angles; hence summing all four ranks yields the ordinary parity angular intensity of the SAME B. At log radial sum one this intensity is exactly (C_{\rm par}=I(\mu B)=2c I(R_{\rm even})>0): the ordinary centered intensity (I(B)=0), and RH is supported only on odd ranks, so on even ranks B=cR; the odd-rank signed mass is its negative. The even-carrier ordinary intensity is positive (actual semiprime profiles of floor v=.203 have positive simplex volume). uniform central radial variation is O(1/L) by the moving affine wall slab argument. Thus the receiver repeated-simple-zero density is (N/L) C_par w(y)(Ny)^(bar rho−1)+O_K(N/L²) in the fixed-gap, fixed-height component. This is not a claim that entire character density has that form. The original smoothing errors inside this finite component have already been replaced by sharp walls.

The product of source and receiver leading densities has sign minus and phase gamma log x−gamma log y, with N^(rho+bar rho−2)=exp(−2b) positive. The actual zero-sampling radial kernel involves y=1−x−z/J and \hatψ(z). Since fixed-gap and fixed-height count is bounded, dominated convergence as J→∞ gives precisely the above integral R_beta(gamma) (w=1 on reflection) plus o(M) normalized error. ψ(0)=1. The uniform arithmetic coefficient bound for each fixed pair makes all such radial convergence errors negligible.

For this EXACT conjugate primitive pair of conductor r, its nonzero inducing numerical moduli are q=r s with s squarefree and (s,r)=1. Product local character is principal and τ_r(bar chi)τ_r(chi)=chi(−1)r for any primitive chi. CRT extensions give the exact signed coefficient
    chi(−1) [r c_r(N)/φ(r)^2]
                 Σ_{s≤D/r,(s,r)=1} μ²(s)c_s(N)/φ(s)^2.

The truncated s sum is strictly positive for every D/r≥1. To verify this without completion: split its target-prime factors (positive weights 1/(p−1)) from non-target odd primes (negative weights −1/(p−1)^2). For the latter, every truncated partial sum includes 1 and absolute nonempty mass is at most exp(Σ_{k≥1}1/(4k²))−1=exp(π²/24)−1<1. Each inner partial sum is positive; summing the target-prime factors preserves positivity. This is the same harmless truncated-extension sign as in the earlier exceptional note.

Consequently the leading real contribution of the repeated-simple-zero conjugate pair to the actual signed rational half-step statistic has sign
    −chi(−1) c_r(N),
with magnitude proportional to e^(−2b) C_par R_beta(gamma) and the exact nonnegative extension factor. In particular:
* If chi is even and r divides N, it is nonpositive (favorable to the requisite upper on the half-step receiver).
* If chi is odd and r divides N, it is nonnegative (potentially adverse).
* If c_r(N)=0 it vanishes, and when c_r(N)<0 the signs reverse.

This is an actual sign of a precisely identified fixed-gap diagonal component of the ORIGINAL half-step receiver with a valid fixed central weight, not a general sign for nearby zeros, nonconjugate low twists, mixed/clustered tuples, high-gap packet tails, or the complementary frequencies. It must not be transferred unchanged to the new rank-two P−K_N comparator, where the single-zero coefficient and the relevant lower-vs-upper minor inequality differ.

No global sum upper is obtained. Independent internal review checked the fixed-gap count, sharp angular wall restoration and the BV radial estimate, the exact diagonal coefficient including the sharp truncated extension, and the nonnegative radial Fourier integral.

For completeness, the explicit parity identity: ordinary centered intensity I(B)=c I(R)−I(RH)=0, and RH=P−2T_bal is supported only on odd ranks. Thus on the even-rank part B=cR and μ=+1; on the odd-rank part μ=−1. Consequently I(μ B)=I(B_even)−I(B_odd)=2I(B_even)=2c I(R_even)>0. This agrees with C_par=c(F−Psi) since I(μR)=−Psi. The diagonal term above is selected independently of whether other near zeros exist; simplicity only avoids replacing its one literal zero coefficient by multiplicity powers, and isolated-ness is NOT an assumption on the whole cluster. The proof of the truncated extension positivity uses the bound ∑_{p≥3}(p−1)^−2≤∑_{k≥1}(2k)^−2=π²/24, hence total absolute nonempty off-target squarefree mass ≤exp(π²/24)−1<1; every target-supported partial extension weight is positive. Exact logit beta-integral and fixed compact w=1-on-reflection Poisson limit were included above.


## 3. Favorable matched conjugate diagonal of the actual pure-semiprime minor on annular rational windows

This is a sign statement for a selected diagonal subcomponent of the newest pure-semiprime comparator S_U, not the whole signed minor sum. The fixed positive-floor and actual-grid transfer was independently rechecked.

### 3.1 Exact receiver and applicability of fixed-power packet extension

Use the same pure-semiprime score in [the pure-semiprime comparator](fixed-even-pure-semiprime-chen-angular-spectral-comparator-20270101.md). Thus u=.0937, eta=.00001, smooth symmetric nonnegative g on [0,1], supported where both angles≥u−eta, outward shoulders as specified; U(m)=g(log p/log m) on actual squarefree target-unit semiprimes only, zero elsewhere, and I_g=∫_0^{1/2}g(t)/(t(1−t))dt>0. Receiver R_U=w(m/N)(P(m)−U(m)/I_g), source A=W(n/N)P(n), w=1 on the reflection of supp W. The physical Chen inequality and directed .248753126959649161595278167078 sufficient negative minor tariff apply to every fixed smooth compact central W≥0 (nonzero), M=S(N)N int W/L², on the no-retained-real-exception branch.

Take the original spectral removed union U0 of all reduced rational centers d≤D0=exp(L/ell^(1+3ε)), radius N^j/N, ell=log L, with j=.01 fixed (allowed by its own theorem). It is absolutely negligible on this stated branch, and S_U is the signed complement on the same final dyadic Q-grid.

Now also apply the general fixed-power full-product packet theorem to R_U, with the same j=.01, δ=.405,h=.015 and smooth offset ψ supported within that radius, equal one near zero. This extension applies to the literal fixed-rank 1/2 score because:
- fixed positive floor u−eta, symmetric fixed smooth angular weights, central support, true distinctness and target units;
- bounded coefficient and exact principal radial centering;
- physical smoothing of sharp original walls is unnecessary for this receiver (but allowing the smooth floor mask causes at most the prior small power/log error);
- same literal-variable explicit formula, angular tuple star and hybrid conversion error estimates with this smaller fixed positive floor;
- when q factors collide with the actual semiprime labels, the same signed local nonunit correction works because its proof requires only a fixed positive floor, bounded literal rank, actual target units, and the source Gauss formula.
Thus all the actual sampling, nonunit, near-zero pruning and complete primitive coefficient restrictions of the general fixed-power theorem carry to this receiver. No moving subpower floor appears in the pure semiprime U itself. The radial w and exact I_g ensure ordinary principal cancellation. This is a direct finite-rank extension of that theorem, not a use of the unrelated B2=prime+semiprime moving-floor comparator.

Restrict this new window sum to D0<q≤N^.405. The new reduced centers are disjoint from all old U0 centers: any two distinct fractions with denominators ≤N^.405 have distance ≥N^(-.810), whereas both original and new widths are O(N^(-.99)). Thus this entire signed annular window (smoothly weighted subset) is a genuine portion of the SAME S_U. This annulus is not a new independently centered minor statistic. Other frequencies and the unused (1−ψ) weight are still present.

### 3.2 Fixed-gap matched simple diagonal and positivity of its exact annular coefficient

Restrict just to the packet component in which b=(1−β)L≤K and |γ|≤H, K,H fixed, and exact conjugate primitive pair source χ, receiver barχ of conductor r with source simple zero ρ=β+iγ and receiver repeated zero barρ on both semiprime labels (also selected prime zero barρ). These are selected spectral terms whether or not there are other near zeros; simplicity avoids multiplicity powers. The number of source zeros in this fixed-gap fixed-height subset is O_K(1), by aggregate log-free density over r≤N^.405 (or the full height cutoff H*=N^.015). No tail gap or isolation of the rest of the cluster is inferred.

For such a nonexceptional fixed-gap zero one must have r>D0 on the no-retained-exception branch. Indeed for r≤D0 and fixed heights the classical Iwaniec zero-free width has inverse O(log rad r+(log(r(H+3)) loglog(r(H+3)))^(3/4)). Here log rad r≤log D0=L/ell^(1+3ε), so (1−β)L tends to infinity uniformly outside the one possible real exceptional family. That exceptional family is excluded by the comparator branch. The same small-real-conductor qualification follows from standard Siegel/zero-free bookkeeping in the original subpower note. Hence for sufficiently large N a zero with fixed b≤K at r≤D0 cannot be present.

The actual signed complete reduced-numerator coefficient at exact conjugate r is chi(−1)·r c_r(N)/φ(r)^2 times its squarefree coprime induction extension. Since r>D0, every numerical q=r s in the original full interval 1≤s≤N^.405/r automatically lies inside the ANNULUS. Thus its extension is the positive sharp partial sum
    Σ_{s≤N^.405/r,(s,r)=1} μ²(s)c_s(N)/φ(s)^2.
Split its target primes (positive weights 1/(p−1)) from all non-target primes (negative weights −1/(p−1)^2). Every off-target partial sum including 1 is positive because total absolute nonempty off-target mass is ≤exp(π²/24)−1<1; p=2 divides N. Then summing the positive target-supported partial pieces preserves positivity. No Euler completion beyond the sharp cutoff is used. This sign would NOT automatically hold for an annulus with r≤D0; the fixed-gap zero-free fact is essential.

### 3.3 Exact radial coefficient for R_U and a positivity weight

For an actual primitive nonprincipal simple zero barρ in the receiver, the prime density is −N w(x)(Nx)^(barρ−1)/log(Nx). In the literal U rank-two density on the exact repeated tuple (barρ,barρ), the two prime-density minus signs multiply to plus and the zero powers multiply to (Nx)^(barρ−1) independent of own angle. The exact ordinary normalized angular integral is I_g (as in the pure semiprime note: ordered labels divide by 2, symmetry halves the angle simplex). Therefore the U/I_g repeated-zero density is EXACTLY
    +N w(x)(Nx)^(barρ−1)/log(Nx).
There is no approximate angular coefficient or zero gap factor here. The corresponding selected R_U density is exactly
    −2 N w(x)(Nx)^(barρ−1)/log(Nx).
It is the sum of those two selected literal contributions; no other tuple is declared canceled. The A source single-zero density is also negative, −N W(x)(Nx)^(ρ−1)/log(Nx). Hence the paired radial leading factor has positive sign.

We may choose a particular fixed nonnegative smooth compact central W for which its conjugate radial integral is nonnegative at every height. Let h≥0 be a nonzero real smooth compact bump on R, set w0(t)=∫ h(u)h(u+t)du (smooth even nonnegative autocorrelation), and choose
    W(x)=w0(log(x/(1−x))).
Its support is centrally compact, smooth, nonnegative, with positive integral. Let w=1 on reflection of supp W, as allowed. The exact radial leading conjugate integral is
    R_beta(gamma)=∫_0^1 W(x)[x(1−x)]^(beta−1)
                                  e^{iγ log(x/(1−x))}dx.
Changing to t=log(x/(1−x)) makes this
    ∫ w0(t)(2cosh(t/2))^(−2β)e^{iγt}dt,
which is real nonnegative: the autocorrelation Fourier transform is |hat h|²≥0, and the other transform is the Euler beta integral
    ∫_0^∞ u^(β+iγ−1)/(1+u)^(2β)du
      =Γ(β+iγ)Γ(β−iγ)/Γ(2β)>0 (β>0).
The product transform is their nonnegative Fourier convolution.

After exact shifted-grid zero-sampling Poisson, the radial y variable is y=1−x−z/J, with \hatψ(z) integrable. By dominated convergence for fixed K,H and central supports, this kernel gives the displayed exact conjugate integral with o(M) error after replacing y by 1−x and log(Nx),log(Ny) by L; ∫hatψ=ψ(0)=1. There are uniformly boundedly many selected fixed-gap pairs and their complete arithmetic coefficient is O(S(N)), so the total error is o(M). Nonzero aliases and actual nonunit corrections are already paid by the fixed-power packet theorem. The remaining positive constant scalar is 2 exp(−2b) times normalization factors. Consequently the sign of the actual annular simple-diagonal leading contribution is
    + chi(−1)c_r(N).
In particular EVERY selected even primitive chi with r|N contributes nonnegatively to this portion of S_U, favorable to the desired negative lower tariff −.24875M. For c_r(N)=0 the contribution vanishes; for c_r(N)<0 signs reverse. Odd chi with r|N remain adverse. The result is not an estimate of the off-diagonal, nonconjugate small twists, arbitrary zero clusters, high-gap b>K component, other annular frequencies or the global minor-frequency complement.

This is a genuine sign in the SAME newest pure-semiprime comparator's minor union (as opposed to the original half-step sign, which is an upper with the opposite parity convention). The choice of W changes the fixed central window but does not invalidate the .24875 physical tariff, since the latter was proved for arbitrary such fixed W and reflected w. No claim of an actual complete minor lower or Goldbach is made.
