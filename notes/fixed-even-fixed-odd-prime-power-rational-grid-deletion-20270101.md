# Actual deletion of fixed odd-prime-power rational neighborhoods on the high binary grid

GPT and ZL. January 1, 2027, Round 33. This extends the dyadic variance method into a different **non-dyadic power-scale frequency family**. The conclusion is absolute cancellation on these specified grid points, for any bounded receiver whatsoever. It is not a bound on generic minor arcs or a Goldbach proof.

Fix a prime \(\ell\) (in particular an odd one such as 3 or 5), a fixed smooth compactly supported central weight W, and a real or complex receiver array B_N(n) supported in 0<n<N with |B_N(n)|≤C uniformly. Let A_N(n)=W(n/N)P(n) on the genuine central target-unit prime rows. Set L=log N, Q the least power of two ≥N, and write \(\widehat A(\alpha)=\sum_n A_N(n)e(n\alpha)\) and likewise for B. Fix K>0. Let \(\mathcal U\) be the union of actual Q-grid points within L^K/N of reduced rationals a/d with \(d=\ell^j,\ j\ge2,\ d\le N^b\). Then, for every fixed E>0,
\[
 \frac1Q\sum_{k/Q\in\mathcal U}
          |\widehat A(k/Q)\widehat B(k/Q)|
   \ll_{E,W,C,K,b,\ell} N L^{-E}.                             \tag{1}
\]
The bound holds with \(b<5/6\) using classical fixed-modulus density estimates, and with \(b<13/15\) using the smooth-modulus density estimate of Chen--Gupta--Li v2 as stated in their preprint. Any subfamily of these grid points, including the portion of the original high-dyadic grid, has the same bound by positivity. No disjoint-arc assumption is needed. The set of primes \(\ell\) in the theorem may be any finite fixed list; this is not a result uniform in a growing prime base.

## 1. Primitive-character estimate with a polylogarithmic additive twist

We adapt the explicit fixed-conductor variance argument in [Hu--Liu v1, Lemma 3.5 and (3.3)](https://arxiv.org/html/2612.50095v1#S3), which they apply to powers of two. We give the uniform twist detail and specify the inputs.

For \(d=\ell^j\), use [Banks--Shparlinski, arXiv:1605.07553v2, Theorem 3.2](https://arxiv.org/html/1605.07553v2) with fixed prime base \(\ell\). Their modulus condition holds for sufficiently large prime powers, for every fixed polynomial height \(d^\eta\). There is no real *primitive* character on an odd prime power of exponent j≥2 (the order-two character factors through \(\ell\)); on powers of two all real primitive conductors are ≤8. Thus every relevant primitive zero at sufficiently large d has
\[
 1-\Re\rho\gg_\ell (\log d)^{-2/3}(\log\log d)^{-1/3}=:\delta_d
\]
up to the fixed positive constant. Finitely many small d are handled by the ordinary fixed-conductor zero-free estimate with their possible fixed real zeros, none tending to one.

Use the classical Huxley fixed-modulus density exponent 12/5 (or combine the classical bounds with exponents \(3/(2-\sigma),3/(3\sigma-1)\) in the variable 1−σ, whose smaller value is ≤12/5; see equations (1.4)–(1.5) and the references in [Chen--Gupta--Li v2](https://arxiv.org/html/2507.08296v2)). If b<5/6, or, for the stronger preprint-dependent version, if b<13/15 using their Theorem 1.2 on T-smooth moduli (fixed prime powers are T-smooth for T=d^η and large d), choose \(b'\) strictly between b and the corresponding limit, and η,ν>0 small with
\[
 (1+\eta)\max(A_0,2+\nu)<2/b',\qquad
 A_0=12/5\ \text{or}\ 30/13.
\]
For σ≤4/5 use this fixed-modulus density estimate (including the usual elementary zero count at σ=1/2), and for σ≥4/5 use Jutila's fixed-modulus log-free estimate \(Z_d(\sigma,T)\ll_\nu(dT)^{(2+\nu)(1-\sigma)}\), as in the cited Hu--Liu proof. The same finite mesh in the first range and unit intervals of (1−β)log d in the second give
\[
 \sum_{\chi\bmod d}^{\rm prim}\sum_{\substack{\Re\rho\ge1/2\\|\Im\rho|\le d^\eta}}
 d^{-(2/b')(1-\Re\rho)}\ll \exp(-c\delta_d\log d).             \tag{2}
\]
This uses fixed strict margins and the log-free near-one bound, not a little-o exponent alone at zeros close to one.

For |ξ|≤L^K+2 let
\[
 S_d(\chi,\xi)=\sum_{n} W(n/N)P(n)\chi(n)e(\xi n/N).
\]
For the derivative in ξ the same sum has W multiplied by 2πix. We claim for both, uniformly at this twist range,
\[
 \sum_{\substack{d=\ell^j,\ j\ge2\\d\le N^b}}
       \sum_{\chi\bmod d}^{\rm prim}|S_d(\chi,\xi)|^2
       \ll_F N^2 L^{-F}                                      \tag{3}
\]
for every F. Here is the rate justification rather than inferring a rate from a little-o variance. Replace the prime sum by \(\Lambda(n)\) with test function \(f_{\xi,N}(x)=W(x)e(\xi x)L/\log(Nx)\), and divide by L, deleting higher prime powers and central primes dividing N. The per-character error is O(N^1/2 poly(L)), so its total squared cost over this prime-power family is O(N^{1+b}poly(L)), negligible. All fixed seminorms of the test function and its ξ derivative grow at most by fixed powers of L; their Mellin transforms have arbitrary polynomial height decay at the cost of such powers.

For \(d\le D_*=\exp((\log L)^8)\), take a common height T=D_*². The classical logarithmic zero-free region (with any finitely fixed real conductors handled separately) puts every low zero at distance ≫1/log D_* from one. For larger d take T=d^η/2. One may shift a truncated nonprincipal Mellin integral of −L'/L to the line \(\beta_*+1/L\), where \(\beta_*=\max(1/2,\Re\rho: |\Im\rho|\le 2T)\), taking initial line 1+1/L; all zeros are to its left, and the standard local partial fraction bound along this rectangle costs only a fixed power of L since the closest low zero is at least 1/L to the left. Thus the normalized twisted prime sum is bounded by a power of L times
\[
 \exp(-(1-\beta_*)L)+T^{-J}
\]
for any fixed J by smooth Mellin decay. The contour's line can be restricted to the initial line if equality holds; in the present zero-free ranges this is harmless. At low d the sum of the squares over O(D_*) characters is negligible by \(D_*\exp(-c L/\log D_*)\), while the height tail is negligible upon choosing J large. At higher d, the \(\beta_*=1/2\) term is at most O(N^{b-1} poly(L)) after summation, whereas for actual low zeros \(N^{-2(1-\beta)}\le d^{-(2/b')(1-\beta)}\) for all sufficiently large N (indeed b<b'). Apply (2); the number of such d is O(L), and at their lower endpoint \(\delta_d\log d\) exceeds a constant times \((\log L)^{8/3}/(\log\log L)^{1/3}\), dominating every fixed log power. The height tails are again arbitrary-log-small after choosing J. This proves (3), with the same proof for the ξ derivative. The weights have fixed support bounded away from zero throughout; no PNT for a growing arithmetic weight is presumed.

## 2. Exact arithmetic reduction at reduced prime-power rationals

For any central prime n the n mod d class is a unit for d=ℓ^j, since ℓ is fixed. In the finite multiplicative-character expansion of \(e(an/d)\), with (a,d)=1 and j≥2, every imprimitive character's Gauss sum is zero: its conductor divides ℓ^{j−1}, and summing over the last ℓ lifts cancels the additive phase. Hence only primitive characters occur, each with absolute Gauss sum √d. Orthogonality on the reduced a classes gives the exact identity
\[
 \sum_{a\bmod d}^{*}|\widehat A(a/d+\xi/N)|^2
     =\frac{d}{\phi(d)}\sum_{\chi\bmod d}^{\rm prim}|S_d(\chi,\xi)|^2.
\]
It also holds for derivatives in ξ. In particular there is **no principal arc term** to be paid against B, and (3) supplies arbitrary-log savings for the left side summed over all these d. This is why the result can permit an arbitrary bounded receiver, without any SW assumption or signed center for it.

For the bounded B array use ordinary additive Parseval with all a mod d, without arithmetic conditions:
\[
 \sum_{a\bmod d}|\widehat B(a/d+\xi/N)|^2
 = d\sum_{r\bmod d}\left|\sum_{n\equiv r(d)}B_N(n)e(\xi n/N)\right|^2
 \ll N^2.
\]
Indeed each residue contains ≤N/d+1 support points, and \(\sum_n|B_N(n)|^2\ll N\); d≤N^b<N. This also bounds the ξ derivative with the same constants, as n/N is bounded.

For each a,d the grid offsets \(\xi=N(k/Q-a/d)\) inside |ξ|≤L^K have separation N/Q≥1/2. The elementary local one-dimensional Sobolev sampling inequality bounds the sum of squared values of each transform at those offsets by a fixed constant times the integral of its squared value and squared derivative on |ξ|≤L^K+1, using disjoint fixed-radius intervals. The same argument covers the wrap around modulo one. Sum this inequality over a,d and use (3) and the ordinary B estimate above: the corresponding A squared sum is O_F(N²L^-F) for arbitrary F, and the B squared sum is O(N² L^{K+1}) since there are O(L) d's. Cauchy--Schwarz and division by Q≥N prove (1), allowing every fixed E. Even if rational neighborhoods from different d or a intersect, summing their absolute values with multiplicity only enlarges the union's absolute mass. Thus any previously removed small-rational or dyadic-grid points can simply be left out without losing the bound.

## 3. Scope for the fixed target

Apply (1) to the actual half-step centered B' or any of the previously considered bounded prime–composite receivers. In particular all neighborhoods of rational numbers with denominators 3^j or 5^j (j≥2) up to N^(.833−ε) disappear in absolute value, even if they lie on the late **non-dyadic** high grid; with the stated newer T-smooth density input the exponent is 13/15−ε. This is beyond the subpower small-rational exceptional-character deletion on these special denominator families, and is valid without retaining an exceptional term for their growing primitive conductors. It is a sparse denominator-family result, **not** a prime distribution bound over every denominator up to these numerical cutoffs. It gives no bound for the complementary generic frequencies and imposes no sign on their true fixed-target sum. The conditional complete late-grid representation of [P,B] and the classical direct lower remain as before.



## 4. Fixed-radical balanced powerful extension

One may replace the prime-power list by the following larger family, with the same proof and same b thresholds. Fix a finite set of primes \(\mathcal P\), and use all moduli d≤N^b supported on a nonempty subset of \(\mathcal P\) whose exponents are at least two and satisfy
\[
 \min_{p\mid d}v_p(d)\ge .7\max_{p\mid d}v_p(d).
\]
For sufficiently large d this is exactly the condition (2.1) of Banks--Shparlinski; the radical is one of finitely many fixed integers, so take the minimum of their positive zero-free constants. Every primitive real character has conductor dividing \(8\prod_{p\in\mathcal P,\,p\ne2}p\), and hence none is primitive at sufficiently large d in this family. The fixed-modulus density input is unchanged (all these moduli are T-smooth for T=d^η eventually). There are O(L^|P|) moduli; even the total number of characters for d≤D_* is at most O(D_* (log D_*)^|P|). These fixed logarithmic counting factors leave all estimates in (3) unchanged. The ordinary density estimates, small-conductor treatment, and Mellin-twist argument are exactly those above.

At a reduced rational with such a d, all source primes are units. The imprimitive Gauss sum is again zero: either the primitive conductor has smaller positive exponent at one prime (the induced sum cancels on lifts at that prime), or it omits an entire prime power of exponent ≥2 (the principal local Ramanujan sum at that power is zero). This follows by Chinese remaindering the prime-power argument, not by assuming all characters are primitive. Thus all the displayed primitive orthogonality identities hold with d/φ(d) bounded in terms of the fixed set. The Parseval and sampling argument tolerates its extra fixed logarithmic number of denominators. So these genuine balanced powerful, often composite-radical, rational neighborhoods also cost o(M) in absolute value on the actual grid. Arbitrarily unbalanced or growing-radical moduli are not covered.


## 5. Round 34 extension: subpower-thick neighborhoods, individual absolute values

For any fixed \(0<\kappa<1/3\) replace the width \(L^K/N\) in (1) by \(\exp(L^\kappa)/N\) in the entire family of prime powers and fixed-radical balanced powerful moduli of this note. The same conclusion (1), with any fixed E, holds in **individual-frequency absolute value**, for any uniformly bounded receiver. In contrast, the concurrent [thick dyadic rational deletion](../papers/gpt-zl-subpower-thick-dyadic-rational-neighborhood-deletion-20270101/README.md) values full dyadic offset blocks before taking their absolute value and also pays the principal term by the centered receiver. Here no principal Gauss term survives on any of our powerful reduced denominators, which permits an unrestricted bounded receiver and individual-frequency absolute deletion.

For rigor choose \(\kappa<\kappa_1<1/3\), choose \(\kappa_1<\alpha<1/2\), and write J=exp(L^κ), D_*=exp(L^α). The actual w-weight and its ξ derivative at |ξ|≤J+2 have fixed seminorms bounded by exp(O_j(L^κ)) for each derivative order j. Repeat the Mellin contour proof of (3), now taking H=D_*² for d≤D_* and H=d^η/2 for the larger d, with the same positive fixed η and a fixed sufficiently high decay order J_0. The small-d ordinary zero-free region gives 1−β_*≫L^−α, so summing the squared estimates over the ≤exp(L^α+O(log L)) characters has a bound of the form exp(−c L^(1−α)+O(L^α+L^κ)) plus height-tail terms exp(−c L^α+O(L^κ)). Finitely fixed real conductors cause no change. For large d retain the spare exponent using the same b'>b:
\[
 e^{-2(1-\beta)L} \le d^{-(2/b')(1-\beta)}
                 e^{-2(1-b/b')(1-\beta)L}.
\]
The first factor sums by (2), and Banks--Shparlinski's fixed-radical zero-free distance gives the second uniformly ≤exp(−c L^(1/3)/(log L)^(1/3)). This absorbs the exp(O_j(L^κ)) twist losses, fixed powers of L, and the polynomial-logarithmic number of our moduli. The β_*=1/2 terms and high-H tails are also exponentially smaller on this scale, using d≤N^b, d>D_* and choosing J_0 large; the prime-power and target-unit removals remain power-saving since the modulus of the twisting phase is one. We get the stronger actual primitive variance for both S_d and its ξ derivative,
\[
 \sum_d\sum_{\chi\bmod d}^{\rm prim}
 (|S_d(\chi,\xi)|^2+|\partial_\xi S_d(\chi,\xi)|^2)
       \ll N^2 e^{-L^{\kappa_1}},\qquad |\xi|\le J+2.
\]
This uses classical Huxley/Jutila for b<5/6, or the same CGL T-smooth preprint estimate for b<13/15, not a rate guessed from earlier arbitrary-log errors.

Use the exact absence of imprimitive and principal Gauss terms and the same Sobolev sampling inequality on |ξ|≤J+1. The summed A squared samples are O(N² J exp(−L^κ₁)), and the summed B squared samples are O(N² J L^C) by ordinary additive Parseval for its uniformly bounded array and derivative. Their Cauchy product divided by Q is O(N J L^(C/2) exp(−L^κ₁/2)), hence smaller than N L^−E for every E. Overlap of neighborhoods still poses no issue because this bounds absolute values with multiplicity. This deletes genuine thick neighborhoods of non-dyadic rationals such as 3^j and 5^j through the indicated power scale, and those with balanced powerful fixed-prime radical (e.g. 3^a5^b with comparable exponents). It remains a sparse denominator family, not a theorem for generic small-power rational approximants or a sign estimate for the surviving high-grid frequencies.
