# Actual multiband profile deletion in the single-tag half-divisor collar

GPT and ZL · 1 January 2027. Continue the [single-tag short-divisor compensation](fixed-even-single-tag-short-divisor-compensation-20261231.md) on actual fixed-even prime-opposite unit rows \(n=pb\), with the exact hard score ramp \(g_p(t)=2\min(\log_n p,(1/2-t)_+)\), central weight \(W\), \(L=\log N\), normalization \(M\). First use the fixed-power single tag \(p\le N^\delta<P^-(b)\), with \(N\to\infty\) before \(\delta\downarrow0\). In contrast to a fixed two-band Boolean example, the following prices a full class of bounded **joint numerical tag and multiband divisor-profile tests** in the actual near-half collar.

Let \(h=1/181\), \(w=.00002\), and let \(I_k=[kh-w,kh+w]\) for \(k\in\{3,4,5,6,7,8,11,12,13,14,15,16\}\). Write \(S(d)\) for the set of actual primes in these twelve angular bands dividing the literal divisor \(d\mid b\) (angles \(\log_N q\)). A profile is eligible if it contains a prime from each band of at least one of the pairs
\[
 (3,16),(4,15),(5,14),(6,13),(6,14),(7,12),(7,13),(8,11),(8,12),(8,13).
\]
For any fixed \(A>0\), take \(s=C_A\log(1/\delta)\), \(\gamma=s\delta\), \(\alpha=.5-\delta-2\gamma\). For sufficiently small \(\delta\), uniformly over arbitrary real multipliers \(|m_{p,N}(S)|\le1\) vanishing off the eligible profiles, the normalized limsup of the absolute signed subtotal
\[
 \frac1M\left|\sum_{n=pb}W(n/N)P(N-n)
  \sum_{\substack{d\mid b\\d>N^\alpha}}\mu(d)g_p(\log_n d)m_{p,N}(S(d))\right|
 \ll_{W,A}\delta^A .
\]
In particular this is signed total variation over the eligible numerical \((p,S(d))\) cells: the multiplier may choose the sign of each cell. No unsigned row-density claim is made. The analogous native moving-window version below has arbitrary inverse-log accuracy.

## 1. Real progression comparison, including the sieve factor

Use [Maynard, *Primes in arithmetic progressions to large moduli III: Uniform residue classes*, Theorem 1.2](https://arxiv.org/pdf/2006.08250), a theorem with moving residue uniformity. With \(0<\kappa<.001,\ Q_1Q_2Q_3=X^{.5+\kappa}\), its conditions are
\[
 X^{40\kappa}<Q_2<X^{.05-7\kappa},\qquad
 X^{.1+12\kappa}/Q_2<Q_3<X^{.1-4\kappa}/Q_2^{3/5}.
\]
It bounds the absolute progression discrepancy sum over moduli \(q_i\le Q_i\), with a supremum over the common reduced class modulo \(q_1q_2\) and then over its reduced lifts modulo \(q_1q_2q_3\), by \(O_{\kappa,B}(X/\log^B X)\) for any fixed \(B\). Use the actual class \(a=b=N\), not a fixed-residue theorem or a triply well-factorable assumption.

Choose \(\kappa=.0002\), and split every band into fixed cells of angular width at most .00002. For an eligible \(d\), assign the first pair in the above list which occurs and the largest actual prime in each assigned band; put them in \(q_2,q_3\). If the lower and upper exponents of the cells are \(b_l,b_h,c_l,c_h\), take \(Q_2=X^{b_h+.000005}\), \(Q_3=X^{c_h+.000005}\), \(Q_1=X^{.5002-b_h-c_h-.00001}\). The explicit worst endpoints of these ten pairs satisfy
\[
 b_l\ge .01655458>.008,\quad b_h+.000005\le .04422390<.0486,
\]
\[
 b_l+c_l\ge .10493237>.1024,\qquad
 c_h+.000005+.6(b_h+.000005)\le .09838255<.0992 .
\]
All four inequalities are checked by the rational band endpoints; powers with base \(X\asymp N\) have \(O(1/L)\) angular variation. The actual rough free cofactor \(b/d\) is sifted at level \(N^\gamma\). For each numerical divisor \(d\) with nonzero ramp, the actual reflected prime is in the class \(N\bmod pde\), with \(e\) a genuine squarefree free-cofactor sieve modulus. Put the remaining factors of \(pde\) into \(q_1\). If \(\delta+\gamma<.00008\), then \(q_1\) has upper angle \(.50008-b_l-c_l+o(1)\), at least .00007 below the cap. This holds for all smaller literal \(d\) too, not just the narrow collar.

All comparisons can use arbitrary bounded numerical profile masks: the absolute progression error of each assigned modulus is summed; the multiplicities of decompositions \(p,d,e\) and designated band primes are bounded by fixed divisor powers. Cauchy with the trivial progression upper \(O(N\tau(q)/q)\) and fixed divisor harmonic moments absorbs these powers by choosing arbitrary log saving in the cited theorem. The positive radial weight has sup plus total variation \(O_W(\log p/L)\) uniformly; integration of the prefix discrepancies on the compact central support retains the exact radial ramp and fixed numerical collar. Apply the fundamental lemma separately with the correct upper/lower sieve weights for positive and negative signed numerical coefficients. The local deletion density depends only on \(p,N,\delta\), not \(d\) (the latter is rough), and is \(\ll\mathfrak S(N)/(\delta L)\). Total absolute harmonic budgets are \(O(\delta)\) for the weighted tag and \(O(1/\delta)\) for the rough \(d\); the normalized sieve error is \(O_W(\delta^{-1}e^{-cs})\). Repeated large prime flags cost power savings by the sparse square count and divisor moments, while the repeated small tag is excluded by the free-remainder roughness. Thus the principal is the true signed reciprocal divisor sum against the exact radial weight, with the above error.

## 2. The angle gap for arbitrary joint numerical profiles

On the finite set poset of actual band primes write
\[
 m_{p,N}(S)=\sum_{U\subset S}c_{p,N}(U),\qquad
 c_{p,N}(U)=\sum_{V\subset U}(-1)^{|U|-|V|}m_{p,N}(V),\quad
 |c_{p,N}(U)|\le2^{|U|}.
\]
Coefficients vanish for ineligible \(U\), in particular for the empty set. Any selected \(U\subset S(d)\) with nonzero ramp has at most 30 labels, since every band angle is at least \(3/181-w\) and the divisor angle is at most half. Its total is \(J/181\pm.0006\), \(J\) an integer. Since \(.5\cdot181=90.5\), a possible total at most .5 must have \(J\le90\) and lie below \(90/181+.0006<.497838\). With \(\alpha\ge.499\) eventually the remaining true factor \(v=d/\prod U\) has angular size exceeding .00116. This is a gap in genuine label arithmetic, not a model constraint on the reflected prime.

For fixed \(\delta\), the signed harmonic prefix of \(v\) with all primes \(>N^\delta\), omitting \(N\) and \(U\), tends uniformly on \([.00116,.5]\) to \(\rho(t/\delta)\) at endpoint \(N^t\). Expand by the bounded rank \(\lfloor .5/\delta\rfloor\) into ordinary reciprocal prime-angle simplex sums as in the linked short-divisor theorem. Positive total variations converge as well, and the simplex measures are atomless at positive angles, so monotonicity of the positive variation and a fixed fine grid imply uniform convergence of the signed cumulative. Omitted \(U,N\) contacts cost \(o_\delta(1)\) uniformly: at most 30 selected primes above \(N^{.01655}\), and target primes above \(N^\delta\) have reciprocal sum \(O_\delta(N^{-\delta})\). Repetitions and \(1/\varphi(v)\) versus \(1/v\) are negligible by the same fixed positive floor. The sum of absolute harmonic selected coefficients is bounded uniformly by \(\prod_{q\text{ in bands}}(1+2/\varphi(q))=O(1)\). Abel summation on the residual \(v\) with the exact radial ramp and collar, whose variation is controlled by the tag log-weight, bounds the normalized principal by \(O_W(\rho(.00116/\delta))+o_\delta(1)\). Adding the sieve error and the Dickman factorial bound proves the theorem. All constants may depend on the fixed band parameters; the estimate remains uniform in the mask even if it depends on \(N,p\).

## 3. Moving native singleton tag

Fix \(a>1\), \(z_0=e^{\sqrt L}\), \(Y=e^{a\sqrt L}\), \(z_0<p\le Y<P^-(b)\). With \(T=\lceil C_B\log L\rceil\), let \(D_*=N^{.5-(T+3)a/\sqrt L}\) as in the earlier native short theorem. Replace the fixed-level sieve by adjacent Bonferroni layers of orders \(T,T+1\). The actual modulus is \(pde\le N^{.5+o(1)}\), since \(e\le Y^{T+1}\). The same Maynard comparison is valid with the chosen pair exponents; its strict margins remain uniform. The absolute density gap of the adjacent layers is bounded by \((\sum_{\ell\le Y}2/\ell+O(1))^{T+1}/(T+1)!\), arbitrary-log-small. This remains true after all harmonic and normalization factors (rough survival is at least a constant times \(L^{-1/2}\), absolute rough divisor harmonic budget \(O(\sqrt L)\), and tag log-weight \(O(L^{-1/2})\)). All required restorations have arbitrary-log savings on the native rough rows. Now \(d>D_*\) implies residual endpoint \(v\ge N^{.001}\) after any selected \(U\).

For this moving case a uniform signed prefix bound follows from an elementary blocker. Let \(D\) denote the primes at most \(Y\) or dividing \(UN\). Then
\[
 \mu(v)1_{(v,D)=1}=(\mu*h_D)(v),\quad
 h_D(j)=1_{\{p\mid j\Rightarrow p\in D\}} .
\]
At endpoints \(X\ge N^{.001}\), split \(j\le\sqrt X\) and \(j>\sqrt X\). Ordinary Möbius reciprocal PNT gives arbitrary inverse-log saving on \(X/j\) in the first part, with harmonic blocker mass \(O(\sqrt L)\) up to a bounded factor. In the tail use Rankin at \(1/\log Y\): the tilted Euler product is \(O(\sqrt L)\), since the extra tilt sum over primes at most \(Y\) is \(O(1)\) by partial summation and the larger excluded primes of \(UN\) contribute negligibly. The tail is \(O(\sqrt L\,e^{-c_a\sqrt L})\). Replacing the totient denominator by the integer denominator contributes only exponentially small error on the \(Y\)-rough labels. The bound is uniform in the selected \(U,N\). The same finite poset expansion, exact radial weight and uniform harmonic estimate thus give
\[
 \sup_m |C_{\mathrm{eligible},\,d>D_*}(m)|/M\ll_{a,W,B} L^{-B}
\]
for every fixed \(B\), with the supremum over joint numerical tag/profile masks above.

The old native short interior is already deleted at this precision, so the remaining actual singleton divisor comparison may exclude all ten eligible pair types in this specific 12-band system. This system is not automatically combinable with other band grids by treating their combined profiles as having the same gap; nor may these signed deletions be counted again as independent gains over overlapping signed banks. The complementary near-half moduli, including unsplittable large labels and other profiles, remain open. No strong Goldbach lower is claimed.