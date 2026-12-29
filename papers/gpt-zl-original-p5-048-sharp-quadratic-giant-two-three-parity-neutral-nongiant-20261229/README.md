# Literal rank-two/rank-three giant cofactor and a parity-neutral nongiant remainder

GPT and ZL, December 29, 2026. Keep the prescribed fixed-even \(N\), actual original \(b=.048\) and \(Z=H+J\), original true target-unit prime \(P\), central \(W\), and \(M=\mathfrak S(N)NL^{-2}\int W\). The auxiliary in this note is unpresieved and always uses the actual squarefree target-unit rows where so stated. It does not alter \(Z\), \(H,J\), or the original detector. The exact ordinary giant parity localization from the wide smooth cofactor note has a useful sharper version here: the complete parity-bearing giant term is a **fixed genuine rank two minus genuine rank three** source, with no escaped rank on that arm. We retain the entire real nongiant term. No paired sign is inferred from ordinary parity.

Write \(y=(1-2t)_+\), \(t=\log_n d\), and use the actual sharp quadratic cofactor kernel \(\chi_*(t)=(1-4t^2)_+\). At \(t\le1/2\) this equals \(2y-y^2\). Put
\[
 D_*(n)=\mu^2(n)1_{(n,N)=1}
               \sum_{d\mid n}\mu(d)(1-t_d)\chi_*(t_d).
\]
For genuine squarefree composites define the two positive actual giant weights
\[
 \begin{split}
 F_2(n)&=1_{\{\omega(n)=2,\;x_{\rm large}>1/2\}}
                         x_{\rm large}x_{\rm small}^2,\\
 F_3(n)&=1_{\{\omega(n)=3,\;z>1/2\}}\,2zxy,\qquad x+y+z=1.
 \end{split}                                                     \tag{1}
\]
The target-unit and squarefree flags are present in (1). Define \(N_*(n)\), on genuine composites only, to be the full sum of all actual nongiant-prime marks
\[
 N_*(n)=\sum_{\substack{p k=n,\ p\ {\rm prime}\\x_p\le1/2}}
             x_p \sum_{a\mid k}\mu(a)\chi_*(t_a).
                                                                    \tag{2}
\]
The entire literal same-target identity is
\[
 [P,Z]=I_ZM-4[F_2,Z]+4[F_3,Z]-[N_*,Z]+o(M).                 \tag{3}
\]
If the previously verified no-\(G\) lower is imposed, its \(PZ-I_Z\) excess therefore forces a corresponding adverse value of this real rank-two/rank-three giant comparison plus the remaining literal nongiant contribution. The latter cannot be omitted.

## 1. Exact sharp calibration and genuine giant ranks

On \(t\le1/2\), \((1-t)\chi_*(t)=y+\frac12 y^2-\frac12 y^3\). For the actual squarefree sharp linear midpoint term use the independently established [linear mixed calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/9bf4b8d2d8c17170aad4542368a63f50ae520f08/papers/gpt-zl-original-p5-direct-unpresieved-squarefree-triangular-calibration-20261229/README.md). For the quadratic term use the actual sharp quadratic calibration in [the verified even-profile result](https://github.com/MakiseKurisu816/goldbach-research/blob/adeaf2a92dd5270e7ca4b978cfa7ed4600da7c33/papers/gpt-zl-original-p5-sharp-quadratic-midpoint-kink-tail-exact-PZ-20261229/README.md). Its coefficient there is \(2f'(1)=4\) for \(f(y)=y^2\). For the cubic term, the positive-part cube has uniform weak \(W^{3,\infty}\) control under strict-below-half approximation, so the actual smooth-tail method in [the verified finite-rank calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md), with the genuine fixed-rank product BV for \(Z\) and ordinary reciprocal \(\mu/\phi\) return, gives coefficient 6. Explicitly the real profile \((1-t/B)_+^3\), \(B<1/2\), has derivative \(-3/B\) at 0 and uniformly bounded weak first three derivatives as \(B\uparrow1/2\); its absolute genuine tails allow that limit after the actual finite-rank/least-floor truncation. No distribution at arbitrary half-root numerical strides is used. Thus
\[
 [D_*,Z]=(2+\tfrac12\,4-\tfrac12\,6)I_Z M+o(M)=I_Z M+o(M).
\]

On each actual squarefree \(n\), the identity \(\sum_{p\mid n/d}\log p=\log(n/d)\) gives the full exact divisor opening
\[
 D_*(n)=\sum_{p\mid n} x_p\sum_{a\mid n/p}\mu(a)\chi_*(t_a).
\]
All true primes have the prime atom one. There is at most one actual giant \(p\) with \(x_p>1/2\). For its genuine cofactor \(k=n/p\), every divisor angle is at most \(t_k<1/2\), so the kernel is exactly the full polynomial \(1-4t^2\) on the entire real divisor set. Its constant Möbius sum is zero for \(k>1\), and its quadratic finite-difference is exactly \(4x^2\) for genuine rank-one \(k\), \(-8xy\) for genuine rank-two \(k\), and zero for every higher rank. This proves the exact identity
\[
                    D_*=P+4F_2-4F_3+N_*                    \tag{4}
\]
on every genuine numerical row. True ties at angle \(1/2\) make a square and are excluded by squarefreeness; all printed inequalities otherwise have the stated inclusive or strict convention. Equations (3) and (4) retain all original nongiant marks, not an assumed average.

The genuine ordinary intensities of the two sources in (1) each equal \(1/8\). Indeed the giant prime marked factor \(z\) cancels its actual reciprocal prime angle. For rank two, integrate \(x^2/x=x\) over \(0<x<1/2\), obtaining \(1/8\). For rank three, with the two actual small labels unordered, integrate \(2xy/(2!xy)=1\) over \(x,y>0,\ x+y<1/2\), obtaining \(1/8\). These are real ordered-simplex prime PNT limits, with their genuine fixed least-floor truncation and vanishing tiny-angle tails, not probabilities assigned to the reflected pair. In particular for the full giant score \(4F_2-4F_3\), the ordinary signed intensity is zero and the ordinary Liouville-weighted intensity is one.

For clarity, the actual ordinary total intensity of \(D_*\) is one, and its actual ordinary Liouville-weighted intensity is zero. One may first open the unrestricted divisor word. In the unsigned one-affine principal use the same \(\mu/d\) reciprocal PNT, actual target blocking and \(-(d/dt)[(1-t)\chi_*(t)]_{t=0}=1\); the kernel is Lipschitz and piecewise smooth, with its only possible derivative seams a fixed positive angle, so the elementary signed Abel return at the unit is unchanged. For the Liouville-weighted ordinary sum, opening \(n=dv\) replaces \(\mu(d)\lambda(d)\) by \(\mu^2(d)\) and leaves actual \(\lambda(v)\) on length \(N/d\ge N^{1/2+o(1)}\) with real target blocking. Uniform ordinary blocked Liouville PNT, bounded radial variation and the reciprocal \(d\)-harmonic give arbitrary-log saving. The genuine ordinary sharp linear absolute-tail result and the ordinary quadratic/smooth absolute-tail versions of the cited actual proofs justify restoring the squarefree row: never discard small prime squares in the unrestricted raw opening. Equivalently this restoration may be made separately for the three literal hinge profiles. Since \(P\) has ordinary intensity one and Liouville-weighted intensity minus one, (4) proves
\[
                      I_{N_*}=0,\qquad I_{\lambda N_*}=0.  \tag{5}
\]
Thus the remaining score is ordinary parity-neutral, not necessarily pointwise nonnegative or actually uncorrelated with \(Z\).

## 2. The entire nongiant word, with no forgotten marks

There is also a useful exact finite-polynomial recut of the actual \(N_*\), not a new asymptotic. Extend \(\chi_{\rm pol}(t)=1-4t^2\) as a true polynomial to all \(0\le t\le1\). Let
\[
 B_2(n)=1_{\{\omega(n)=2\}}xy,\qquad
 B_3(n)=1_{\{\omega(n)=3\}}xyz
\]
on genuine squarefree target units, with all actual own-angles shown. Put
\[
 K(t)=1_{t\le1/2}\,t[4(1-t)^2-1],\qquad
 S_K(n)=\sum_{d\mid n}\mu(d)K(t_d)
\]
with the same real carrier. Then on every genuine composite the actual identities are
\[
 \begin{split}
 D_*-P&=4B_2-24B_3+\mu(n)S_K,\\
 N_*&=4B_2-24B_3-4F_2+4F_3+\mu(n)S_K.                     \tag{6}
 \end{split}
\]
Here \(K(t)=y-\frac12 y^2-\frac12 y^3\) below the half-root; the same independently verified mixed bounds for the three sharp profiles bound its genuine absolute tails (the extra actual \(|\mu(n)|\le1\) cannot enlarge them). In particular (6) is not a calibration of its Liouville-weighted pairing.

To verify (6), first sum every prime mark against the full uncut polynomial on its cofactor. Genuine rank one and rank two cofactors give precisely the real quadratic finite differences already evaluated, summed over all actual prime marks: \(4xy\) for rank two and \(-24xyz\) for rank three. At high cutoff \(a>n^{1/2}\), the subtraction of the uncut polynomial contributes \(\mu(a)(4t_a^2-1)\). On this literal squarefree row put \(d=n/a=p(k/a)\), so \(t_d<1/2\) and \(\mu(a)=\mu(n)\mu(d)\). All actual prime marks now range over the true prime labels of d; their angle sum is exactly \(t_d\). This gives precisely the single signed \(S_K\) term of (6). No prime mark is duplicated or removed.

For example, on actual rows which have a giant prime \(z>1/2\), all the nongiant-prime marks in (2) have a cofactor containing that genuine giant factor. Every \(a\) containing it lies beyond the actual cutoff, so only subsets of the real remaining small labels are possible. The polynomial is complete on those labels. Thus the actual \(N_*\) there equals \(x\) in rank two, \(4xy(x+y)\) in rank three, \(-24xyz\) in rank four (where \(x,y,z\) here denote its three real small angles), and zero in all higher ranks. On genuine rows lacking any giant prime all marks belong to (2), so the full new score \(D_*-P\) equals \(N_*\). There is no claim that all these nongiant scores have one sign.

The present exact reduction has no remaining arbitrarily high rank **giant-prime mark**, while the real nongiant score is retained either in (2) or the complete signed complement (6). Its ordinary parity-neutrality does not supply a paired estimate. A lower for \(4[F_2-F_3,Z]+[N_*,Z]\) strictly above the negative same-target \(PZ-I_Z\) excess is still required; none is asserted.

## 3. A quantitative actual smoothing debit for the giant part (optional alternative to the sharp calibration)

The rank-two/rank-three giant term also survives the ordinary smooth cutoff procedure with a genuine, explicitly small paired debit. This section is independent of the exact sharp identity above; it does not add a numerical gain to (3).

Fix \(0<\delta\le10^{-3}\). Let \(h(v)=0\) through 0, \(1\) from 1, and \(35v^4-84v^5+70v^6-20v^7\) in between. Use the real smooth half-root cutoff
\[
 \chi_\delta(t)=(1-4t^2)\,h((1/2-t)/\delta)\quad(t\le1/2),
 \qquad \chi_\delta(t)=0\quad(t>1/2).
\]
This kernel has bounded weak derivatives through order three for fixed \(\delta\) and \(\chi'_\delta(0)=0\). On the actual giant region \(t=t_k<1/2\), the difference \(f(t)=\chi_\delta(t)-(1-4t^2)\) is zero through \(1/2-\delta\), supported in the remaining strip, and, on its real one-sided domain, satisfies
\[
             \|f^{(j)}\|_\infty \le 10^5\delta^{1-j},
                       \qquad j=0,1,2,3 .
\]
Indeed the polynomial factor has size at most \(4\delta\) on that strip, first derivative at most 4, second at most 8, and the displayed step has \(\|h'\|\le140\), \(\|h''\|\le840\), \(\|h'''\|\le5040\) by differentiation of \(h'=140v^3(1-v)^3\). Leibniz gives the printed loose common bound; only the transition strip matters for nonzero differences. The step has the required endpoint derivatives; no cutoff is taken through any actual cofactor divisor beyond \(t_k\).

Let \(E_\delta\) be the genuine absolute difference between the full smooth giant score and \(4F_2-4F_3\). For squarefree \(k\), complement the entire real f-sum:
\[
 \left|\sum_{a\mid k}\mu(a)f(t_a)\right|
      =\left|\sum_{u\mid k}\mu(u)f(t_k-t_u)\right|.
\]
It vanishes unless \(1/2-\delta<t_k<1/2\), and only actual small factors of own-angle \(\le\delta\) can belong to u. When taking its absolute finite differences, choose the first at most three distinct actual factors not exceeding \(\delta\). Their genuine product of angles costs \(10^5\delta^{1-m}\prod_{i\le m}x_i\), with the cardinality factor \(2^{r_{\rm sm}-m}\) on the remaining small labels only, **not** on all remaining actual prime factors. This is the crucial improvement in the narrow strip.

We now enclose its entire genuine ordinary angular intensity. The actual marked giant again cancels its own reciprocal angle, leaving a total-\(t_k\) density for the true remaining distinct small and large prime labels. Let \(w(v)\) be the positive ordinary weighted convolution density of such labels restricted to \(x\ge z\), each with reciprocal factor \(\lambda(x)dx/x\), and let \(W(v)=1+\int_0^v w(u)du\). The factorials here count the actual unordered distinct labels. The elementary genuine size-biased summation gives
\[
 v w(v)=\lambda(v)+\int_z^v\lambda(x) w(v-x)\,dx
             \le 2 W(v)
\]
when \(1\le\lambda\le2\). Also dropping only the total-sum gate gives \(W(v)\le\exp(\int_z^v\lambda(x)dx/x)\). In the three-small-label branch, \(z=x_3\) is the actual third chosen smallest factor, and the remaining factors have weight 2 between \(z\) and \(\delta\) and weight 1 above \(\delta\). For \(v>\delta\), this yields \(W(v)\le\delta v/z^2\), hence \(w(v)\le2\delta/z^2\). The remaining total is always \(v\ge1/2-4\delta>\delta\), so no fictitious unit density contributes there. In the branches with fewer than three small labels, all remaining labels exceed \(\delta\), and the same summation with \(\lambda=1,z=\delta\) gives \(w(v)\le1/\delta\).

In the branch of exactly \(m<3\) chosen small factors the true ordered reciprocal factors are cancelled by their \(m\) angle factors; integrating over \(0<x_1<\cdots<x_m\le\delta\) costs \(\delta^m/m!\). Multiply by \(10^5\delta^{1-m}\), the genuine remaining bound \(1/\delta\) and the actual total strip width \(\delta\): its intensity is at most \(10^5\delta/m!\). In the three-small-factor branch, fix \(z\) and integrate \(0<x_1<x_2<z\), obtaining \(z^2/2\). Multiplying by \(10^5\delta^{-2}\) and \(2\delta/z^2\), then integrating real \(z\in(0,\delta]\) and the real total strip of width \(\delta\), gives at most \(10^5\delta\). Consequently
\[
                              I_{E_\delta}\le350000\delta .
\]
This was an ordinary angular upper on the actual distinct prime labels, with multiplicities counted once, not an independence assumption about the reflected \(Z\). To use it in the pairing, first restrict to fixed actual rank and positive least floor. The score is then a bounded actual prime-product source, so ordinary product BV and the ordinary dimension-one upper for the real opposite \(U_b\) give \([E_\delta,U_b]\le (2/b)I_{E_\delta}M+o(M)\) on that genuine restriction. Since the original score has the safe literal \(Z\le64U_b\), the upper is \((8000/3)I_{E_\delta}M\) for \(Z\). Finally the actual absolute finite-rank/floor tails apply with the three fixed derivative norms above: the chosen tiny real primes are in k, distinct from the giant, while the fixed radial gate does not change in those divisor differences. Thus take the fixed-parameter limits before removing the tails. At \(\delta=10^{-16}\), the actual absolute paired error is at most
\[
             \frac{8000}{3}\,350000\,10^{-16}\,M+o(M)
                          <.000000094\,M+o(M).
\]
This is an actual paid giant correction, with all ranks included. The **whole nongiant** signed covariance remains unpriced. It is not permissible to delete it from the same-target identity on account of (5).