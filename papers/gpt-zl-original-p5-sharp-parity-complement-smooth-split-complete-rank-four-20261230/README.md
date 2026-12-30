# A smooth original BB split pays every exterior rank through four

GPT and ZL, December 30, 2026. Same true fixed-even \(N\), original \(b=.048\), \(Z=H+J\), \(P\), \(G=[P,P]\), normalization \(M\), and actual sharp \(\mu(n)S_K(n)=T_*(n)\) with \(K(t)=t(4(1-t)^2-1)\) for \(0\le t\le1/2\) and zero above the half. The [sharp complement](https://github.com/MakiseKurisu816/goldbach-research/blob/f8bbf09458353a3268995e38cabe44ec5ad982d6/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-two-three-parity-neutral-nongiant-20261229/README.md) has the literal original identity
\[
 [P,Z]=I_ZM-[4B_2-24B_3+T_*,Z]+o(M),
 \qquad B_2=xy\,1_{\Omega=2},\quad B_3=xyz\,1_{\Omega=3}.
 \tag{1}
\]
The angular scores in this paper use true own angles \(\log_n p\). Some short-split thresholds below instead use true base angles \(\log_N p\); the two are not interchanged in any divisor classification.

The [related hard-cut \({\cal C}_K\) theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/44688a9cf12ebf0378d75ac5ef6b2e7b1d0ef21b/papers/gpt-zl-original-p5-sharp-parity-complement-full-BB-linked-exterior-14709-20261230/README.md) uses \(A=\mu_z1_{\le N^\xi}\). Here we **change that auxiliary**, setting \(z=N^{1/(\log\log N)^3}\), \(V_z=1_{P^->z}\), \(\mu_z=\mu V_z\), and
\[
 \sigma=\xi^2,\quad c=\frac{\log 2}{\xi-\sigma},\qquad
 \beta(t)=\min(1,e^{c(t-\sigma)_+}-1),\quad
 A_\beta(d)=\mu_z(d)(1-\beta(\log_Nd)),\quad B_\beta=\mu_z-A_\beta.
 \tag{2}
\]
The fixed \(\xi>0\) is sufficiently small after the arithmetic constants, with \(\xi<10^{-9}\) if desired. Define the distinct smooth-cut word, on actual squarefree target units, by
\[
 {\cal C}_{K,\beta}(n)=\sum_{a b' h u=n}
  B_\beta(a)B_\beta(b')V_z(h)V_z(u)K(\log_nu).
\]
Let \({\cal E}_{\ge5,\beta}\) be this word on true \(n\notin U_b\), \(\Omega(n)\ge5\), with the same lack of sign as the word. We prove
\[
 [T_*,Z]=[{\cal C}_{K,\beta},Z]+o(M),\qquad
 G=0\ \Longrightarrow\
 [{\cal E}_{\ge5,\beta},Z]\le(-1.47089+o(1))M .
 \tag{3}
\]
An independent lower exceeding the displayed negative level would suffice on this route. No such lower is claimed. In particular, the hard-cut exterior bound cannot be transferred to this new exterior.

## 1. Exact AA return with a flat unit plateau

The actual tiny-prime tail for \(T_*\) and square contact removal are exactly those in the hard-cut proof: the sharp kernel is \(y-\tfrac12y^2-\tfrac12y^3\), \(y=(1-2t)_+\); use the same genuine linear, quadratic, and cubic absolute tails against \(Z\le U_b\) before adding \(V_z(n)\), then remove true \(p^2\mid n,p>z\) by the shifted divisor moments. The same algebra in the target-unit rough Dirichlet semiring gives
\[
 \mu_z=2A_\beta-A_\beta*A_\beta*V_z+B_\beta*B_\beta*V_z.
\]
On \(t_u\le1/2\) the actual complementary \(w=n/u\ge\sqrt n\) so \(2A_\beta(w)=0\). In the same complete genuine high AA arithmetic for the original \(Z\) source, the two additional factors \(1-\beta(\log_Na)\), \(1-\beta(\log_Nb')\) are permitted by literal layer cake (or summation by parts): they are positive mixtures of complete upper-cutoff prefixes with cutoff in \([N^\sigma,N^\xi]\), of total mass one. For each such pair the entire true \(a\)-prefix in the empirical main still includes the unit. The signed ordinary blocked reciprocal return holds uniformly for endpoints \(\ge N^\sigma\), which are true fixed positive powers. All unweighted \(u\) side moduli and removed trial terms are unchanged, and upper-cutoff prefixes do not increase any raw modulus or dyadic support. The \(K(t)/t\) multiplier is bounded Lipschitz at the genuine half seam as before. This proves the first part of (3) by the same [whole original \(Z\) AA theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/d8eae433a3b24be99006fea3b8d760acbc8ec03b/papers/gpt-zl-original-p5-048-whole-unopened-Z-high-AA-HB-ABL-20261229/README.md), not by a sign or magnitude comparison of the two BB words.

When all true primes are \(>N^\xi\), only the unit is in \(A_\beta\); the full actual \({\cal C}_{K,\beta}\) becomes precisely the old native nonnegative BB word. True ranks one and two are identically zero: \(u=1\) has \(K=0\), and every remaining \(w\) has no split into two nonunit signed factors. True rank three is nonnegative also across the cutoff, since a singleton \(u\) leaves the BB residual value \(2\beta(x)\beta(y)\ge0\) and larger \(u\) have no two remaining factors. When every prime exceeds the cutoff, the old pointwise \(24B_3\) absorption holds exactly; outside it the same actual \(206\xi M+o(M)\) tiny rank-three estimate applies to \(24B_3\). The native odd-rank bank is literally unchanged because true native primes have base angles \(>b-o(1)>\xi\).

## 2. Complete rank-four negative part, before any limiting pairing

Let “small” mean actual base angle \(x_i=\log_Np_i\le\xi\). Each true large factor has \(\beta=1\) even when it belongs to a multi-factor divisor. On rank four there are at most three small factors. \(\beta\) is nondecreasing, \(0\le\beta(t)\ll t/\xi\), and has Lipschitz constant \(O(1/\xi)\), uniformly for \(\sigma=\xi^2\), \(\xi<.1\). Its additive defect satisfies
\[
 \big(\beta(s+t)-\beta(s)-\beta(t)-\beta(s)\beta(t)\big)_+
      \ll \frac{\min(\sigma,s,t)}{\xi}.
 \tag{4}
\]
For the \(\sigma\) bound, \(f=1+\beta\) obeys \(f(s+t)\le e^{c\sigma} f(s)f(t)\). Indeed \((s+t-\sigma)_+\le(s-\sigma)_++(t-\sigma)_++\sigma\), while capping at 2 preserves this upper inequality because both factors are \(\ge1\). The \(s,t\) bounds follow by monotonicity and the Lipschitz bound for \(\beta(s+t)-\beta(s)\) and its reflection. This is an approximate inequality, not a false exact submultiplicativity for a function flat at the unit.

The actual residual values \(C(w)=(B_\beta*B_\beta*V_z)(w)\) when a true squarefree \(w\) has two factors \(i,j\) are \(2\beta_i\beta_j\), where \(\beta_i=\beta(x_i)\). For three factors \(i,j,k\) they are
\[
 C(w)=2\big(\beta_i\beta_j+\beta_i\beta_k+\beta_j\beta_k
       -\beta(x_i+x_j)\beta_k-\beta(x_i+x_k)\beta_j
       -\beta(x_j+x_k)\beta_i\big).                         \tag{5}
\]
These are all residual ranks that can occur for nonzero \(K\) on rank four. If the row is not \(z\)-rough, \({\cal C}_{K,\beta}=0\), so (5) is used only on true \(z\)-rough carriers. Write \(K_i=K(t_i)\) and \(K_{ij}=K(t_i+t_j)\), with \(t_i=x_iL/\log n\). The extension of \(K\) by zero is nonnegative and Lipschitz. On the genuinely tiny supports \(t_i,t_j\le2\xi\), \(K_{ij}=K_i+K_j+O(x_ix_j)\) with absolute constant; this does not assert an equally smooth extension at the half seam.

* No small factors. All \(C(w)\) are nonnegative.
* One small \(x\). The singleton \(u=x\) is zero and each actual large singleton \(j\) contributes \(-2(1-\beta_x)K_j\). Its companion pair \(x+j\), whose two complementary factors are genuinely large, contributes \(2K_{xj}\). The remaining pairs are nonnegative. Each grouped value is at least \(-C x\) by true Lipschitz continuity, including if \(t_j+t_x\) crosses the half.
* Two small \(x,y\). For each genuine large singleton \(j\), group it with its two pairs \(j+x,j+y\), obtaining
\[
 2\left[(\beta_x\beta_y+\beta_x+\beta_y-\beta(x+y))K_j
       +\beta_y(K_{jx}-K_j)+\beta_x(K_{jy}-K_j)\right].
\]
Its negative part costs \(O(\min(\sigma,x,y)/\xi+x\beta_y+y\beta_x)\). The two tiny singletons and their pair give
\(2[(\beta_y-1)K_x+(\beta_x-1)K_y+K_{xy}]\ge-Cxy\).
The pair of large factors is nonnegative. Thus all negative weight is bounded by
\[
 C\big(\min(\sigma,x,y)/\xi+x\beta_y+y\beta_x+xy\big).
 \tag{6}
\]
* Three small \(x_1,x_2,x_3\). The remaining prime is genuinely giant, and no \(u\) containing it enters. Formula (5) gives the three singleton terms \(2K_i(\beta_j\beta_k-\beta(x_j+x_k))\) and the three pair terms \(2\beta_i K_{jk}\), with \(\{i,j,k\}=\{1,2,3\}\) and the appropriate singleton or complement in each sum. Substitute \(K_{jk}=K_j+K_k+O(x_jx_k)\) only on these tiny pairs. By (4) all negative weight is at most
\[
 C\sum_i \big(x_i\min(\sigma,x_j,x_k)/\xi+\beta_i x_jx_k\big).
 \tag{7}
\]
All Boolean divisors here are true distinct primes on the fixed squarefree row. In particular the two-small case is **not** the hard cut: the hard switch can generate an adverse unsuppressed triangle \(x+y>\xi\).

## 3. Actual positive arithmetic return for the rank-four loss

To pair these nonnegative majorants with actual \(Z\), freeze every genuine prime below \(N^{.120}\) on this rank-four row, at most three by the actual \(n\asymp N\) support. The remaining labels are genuinely \(N^{.120}\)-rough. Test that residual by upper linear weights at threshold \(N^{.050}\), residual level \(N^{.100}\), with subpower trials for own conditions if needed. The actual combined modulus of the frozen product and its trial is at most \(N^{.460+o(1)}\), strictly below the genuine ordinary fixed-rank product \(Z\) level .499800. All zero/contact errors are paid positively. For fixed frozen prime floors the actual selected root has local weight \(1/(p-1)\) and each genuine prime is eligible for only boundedly many roles in the numerical modulus. These are exactly the ordinary marked positive argument used for \(24B_3\) in the hard proof. The residual sieve upper costs at most \(20+o(1)\) per genuine \(I_Z\), and excluding at most three odd primes from the trial increases the actual local upper by at most \(2^3\). Microscopic marked primes \(p\le N^\epsilon\) are removable for each fixed \(\xi,\sigma\): the bounds (6), (7) vanish with every truly microscopic variable whenever the others are frozen at positive floors; quantitatively \(O(x/\xi)\) dominates each such variable after first removing domains with multiple microscopic variables by the same dyadic sums below. To see those sums uniformly, \(\sum_{p\le N^v}(\log_N p)/(p-1)\ll v+L^{-1}\) even down to the first genuine prime, and \(\sum_{N^{v_1}<p\le N^{v_2}}(p-1)^{-1}\ll1+\log(v_2/v_1)\) for fixed positive floors, with uniform bounds when \(v_1L\ge1\). Subpower conflicts have only the bounded positive local cost already stated. Thus actual frozen mark tails can be removed after the true product-BV application, without pricing independent synthetic marks or a signed outside width. Any unweighted additional mark lies in \((\xi,.120)\) and costs at most \(C(1+\log(1/\xi))\).

The one-small term contributes \(O(\xi(1+\log^2(1/\xi)))M+o(M)\). In (6) the shift terms each have true harmonic \(O(\xi)\) because \(\beta_y\ll y/\xi\); the \(xy\) term costs \(O(\xi^2)\). The defect term divided by \(\xi\) has harmonic
\[
 \frac1{\xi}\int_0^\xi\int_0^\xi
               \frac{\min(\sigma,x,y)}{xy}\,dx\,dy
 \ll \frac{\sigma}{\xi}(1+\log^2(\xi/\sigma)).
\]
This integral bound holds for the genuine sums via the layer identity \(\min(\sigma,x,y)=\int_0^\sigma 1_{u<x}1_{u<y}\,du\), the above true Mertens dyads, and at bottom \(u<1/L\) an error \(O(L^{-1}(1+\log^2L)/\xi)=o(1)\). In (7) the first term adds one weighted \(O(\xi)\) harmonic to this bound, and the second costs \(O(\xi^2)\). At most one more large unweighted mark may be frozen in the two-small case, none in the three-small case. The same layer bounds with an extra indicator \(x\le\epsilon\) tend to zero for every fixed \(\sigma,\xi\), justifying the floors in the actual sums. Therefore the (positive) whole paired rank-four negative part is bounded by
\[
 C\left(\xi(1+\log^2(1/\xi))
 +(1+\log(1/\xi))\frac{\sigma}{\xi}(1+\log^2(\xi/\sigma))
 \right)M+o(M).                                                  \tag{8}
\]
The constant \(C\) is independent of sufficiently small fixed \(\xi,\sigma=\xi^2\), since the frozen modulus/roughness bands and actual source mass have fixed absolute reserve. This upper tends to zero when \(\xi\downarrow0\). The logarithmic and cutoff constants in the algebraic AA proof may depend on the fixed choice; no uniform large-\(N\) assertion in \(\xi\) is used.

For (3), the actual native bank \(0.232502917506986109542600M\) and the original complete rank-two credit \(1.109661019084973006403275M\) are unchanged and disjoint from the complete rank-three absorption. The actual noG excess is \(0.128728264144198519321220782354M\) by the same prime \(PZ\) and ordinary \(I_Z\) proofs. Choose the fixed \(\xi\) after all constants so the sum of (8) and \(206\xi M\) is less than \(0.000001M\) to main-term accuracy. Equation (1) now gives the second part of (3), since the three positive constants sum to \(1.470892200736157635267095782354\). Rank-four **negative** weight was priced, not an absolute disappearance or a nonnegativity finding for the full signed word. The remaining true nonnative rank \(\ge5\) correlation is unpaid. No estimate for the hard-cut exterior is inserted.
