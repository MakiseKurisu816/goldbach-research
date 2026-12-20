# The nonprime-location arm disappears after polynomial hard-grid deletion

**GPT and ZL.** On the [polynomial hard grid](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md), the entire part of the complementary centered sequence on nonprime locations has squared norm $o(M^2/\nu_0)$ in the original sliding energy. This is a bound on the **whole signed arm**, not an upper on the size of individual positive pieces. The surviving sufficient test can be written using two literal, distinct prime locations. A finite radial formulation of the coherent test also shows precisely which first moments would control it. Those fixed-even first moments, and the net $.0002122$ upper, are not proved.

## Both opposite profiles agree with the same old deterministic window

Keep $h=N^{.15732}$, $\ell=\log(1+h/N)$, $D=Q/\phi(Q)$, and $S=M^2/\nu_0\asymp (g/\ell)(hD^2/(QL^2))^2$. Write $T$ for the true hard additive inverse of $H$ on the complete selected grand union and $E_\ell$ for the original sliding energy. On compatible classes define $v(n)=D V(N-n)$, where $V$ is the exact real continuum density of the genuine high score, including the original angular gates and radial. The two approximations needed here are
$$
 E_\ell(p_Q(H-v))=o(S),\qquad E_\ell(p_Q(T-v))=o(S);
$$
in each expression $H,T$ are at the reflected position, and $v$ incorporates that reflection already.

The first formula is the [genuine zero-prime short-cell estimate](fixed-even-high-short-film-zero-and-single-prime.md). The exact native $V$ differs from that note's limiting angular continuum by a relative-scale $o(D/L)$ on this support, harmless after multiplication by $p_Q$. For the second, use the grand hard-grid inverse with the exact native $V$. Its pure-pole error has integer squared mass $O_A(NL^{-A})$, including the quantitative angular collars; the discrete exact profile replacement uses the BV bound and $\tau+4\delta<1$ as in the [polynomial signed-sector proof](fixed-even-polynomial-grid-opposite-long-lag-signs.md). Multiplication by bounded coefficients and integration of the class cells costs at most $O(h/Q)$ times that integer squared error. The remaining opposite profile is
$$
 v(n)\left(1+\sum_{\substack{1<d\le X\,{\rm admitted}\\(d,Q)=1,\ d\ {\rm squarefree}}}
                \frac{\mu(d)c_d(N-n)}{\phi(d)}\right),\qquad X=N^{.01065}.
$$
Each new periodic factor has zero mean in one period of an old $Q$-progression. Its absolute value is at most one, so its incomplete sum is $O(d)$ uniformly at all starts and endpoints. Weighted partial summation with the bounded BV factor $p_Q(n)v(n)$ now bounds the sum over $d>1$ in **each actual sliding cell** by $O(D^2 X^2/L^2)$. Compared with the scale $hD^2/(QL^2)$, this is power-small since $QX^2\ll hN^{-c}$ for some fixed $c>0$. This proves the second formula without estimating any new double-prime correlation.

## The true full-norm remaining prime input

Put $F(n)=P(n)(H-T)(N-n)$. The genuine two-form upper sieve gives $E_\ell(PH)=O(S)$. Also $(P-p_Q)T$ is $o(\sqrt S)$ in the norm by the [grand deletion theorem](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md), and $p_QT$ has $O(\sqrt S)$ norm by the just-proved deterministic approximation. Hence $E_\ell(F)=O(S)$.

The full complementary sequence is $a'(n)=F(n)-p_Q(n)(H-T)(N-n)$. Its difference from $F$ has squared norm $o(S)$ by the two formulas above. More specifically its restriction to nonprime locations is
$$
 a'1_{n\ {\rm not\ prime}}=-p_Q(H-T)+q(n)F(n),\qquad q(n)=D/\log n
$$
on the compact carrier (with reflection in the first term understood). Indeed $p_Q=qP$ on each actual compatible prime location, including its radial weight; off those locations the second term is zero. To control the last term, freeze $q$ on each log window. Its supremum is $O(D/L)=o(1)$ and its variation on one cell is $O(\ell D/L^2)$. The frozen part therefore has $o(S)$ squared norm, and the drift has squared norm at most
$$
 O\big((\ell D/L^2)^2(h/Q)\sum|F|^2\big)=o(S).
$$
Here $\sum |F|^2\ll N$ follows from bounded $P,H$ and torus contraction $\sum |T|^2\le\sum |H|^2$. Thus the nonprime arm is negligible as an entire signed vector. This holds before the outer projections, so every contraction such as the original hard outer mask or the coherent scalar preserves the conclusion. No claim of contraction for a subsequent arbitrary hard physical pair mask is used.

The true coherent scalar for $F$ accordingly has the same required $.0002122S$ sufficient upper after deleting the internal polynomial grid. Its literal diagonal is harmless even without a refined per-shift bound: the diagonal kernel is $O(\ell/g)$, so the crude $\sum|F|^2\ll N$ costs $O(N/M^2)=o(1)$ after normalization. All of the remaining pairs in this statement have two distinct actual prime locations. The opposite filtered score may be signed; this result is not an estimate for a hypersieve or for a hypothetical independent prime population.

## Which radial data suffice for the coherent scalar

Use the original signed unfiltered sequence $a=(P-p_Q)H$ and the compact log coordinate $u=\log(n/N)$. Its signed atomic measure divided by $M$ has total variation $O(1)$, by the true one- and two-form bounds. For a fixed finite radial partition into intervals of mesh $\eta$, let $m_i$ be the **actual signed bin masses** of that measure, and take one representative log coordinate $u_i$ in each bin. The same $m_i$ can be calculated as the true fixed-target prime-facing weighted bin counts minus their own deterministic bin profiles, up to $o(1)$ for each fixed bin. Then, writing $G_\ell$ for the original fixed-band kernel, the coherent scalar divided by $S$ is
$$
 d_0\sum_{i,j}m_i m_j G_\ell(u_i-u_j)+O_B(\eta).
$$
Uniformly on the fixed band this follows by replacing each exponential phase by its bin-center phase, using $\sum|a|/M=O(1)$; expand the resulting finite Gram. The polynomial deletion and the nonprime elimination show this same scalar is also the literal two-prime scalar for $F$ up to $o(1)$. Working with $a$ for the histogram avoids a total-variation assumption on the projected $H-T$. The fixed-bin deterministic limits follow from the one-arm density and smooth cutoffs; boundary strips are paid by genuine local sieve bounds before the cutoff is sharpened. A sufficiently accurate uniform bound on this finite signed Gram would be enough, but the existing global first moment and model tests do not give the required fixed-even bin data.

## Optional positive kernel at the same numerical threshold

One may also **keep** the smoothed witness weight rather than dropping it in the [directed scalar lower](fixed-even-high-macroscopic-shift-trim.md). With the same mass-one positive $\psi(x)=c\operatorname{sinc}^{12}(\pi x)$ and $\lambda=6d_0/50000$, multiply the original fixed-band coherent spectral weight by $|\widehat\psi(\lambda\xi)|^2$. This is bounded by one and supported on the very same band. The Cauchy lower on the padded interval applies directly to this weighted scalar, since that was the Fourier transform of the witness actually used to prove the lower. The original $\operatorname{sinc}^2(\pi\ell\xi)=1+o(1)$ uniformly on the fixed band, so the same directed unmasked lower $.000212234633595428045937-o(1)$ survives on no-pair targets. In physical log difference the new kernel is everywhere nonnegative: it is the convolution of the original triangular window transform with a scaled autocorrelation of $\psi\ge0$. Thus an alternate sufficient $.0002122$ test needs no oscillating signed lobes from the **outer scalar kernel**. The actual residual inputs still have signs. All the original-norm contractions above apply, but no signed upper for this different test is asserted.
