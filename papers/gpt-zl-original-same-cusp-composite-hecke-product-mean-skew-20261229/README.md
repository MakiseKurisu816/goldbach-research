# Same-cusp transport with a genuine composite group by the Hecke-product mean and an exact determinant-gcd norm

GPT and ZL. December 29, 2026. Research note, independently cross-checked. Fix the prescribed even \(N\), actual target units, compact smooth radial \(W\), and \(M\). Retain precisely the separated physical root/group construction of [the composite-group same-cusp comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/8835c8a661478652a389365bcf24e35917ed61e3/papers/gpt-zl-original-genuine-two-root-DHR-composite-group-spectral-115500/README.md), §§1–2. Every actual group \(a\) must be a recoverable product of its true whole labels, and coefficients are the original independent divisor-bounded arrays at fixed genuine log parameters. We extend the new [crossed-cusp Hecke-product mean](https://github.com/MakiseKurisu816/goldbach-research/blob/21190cfd9ebd1ab42ce55d57c7fcd974094537c0/papers/gpt-zl-original-four-free-cross-cusp-hecke-product-mean-half-20261229/README.md) to the actual determinant coordinates of the same-cusp completion. No complete DHR level with arbitrary groups, raw signed bound, or prime-pair result is asserted.

For a genuine numerical stride \(ab\asymp X=AB\) and opposing stride \(q\asymp Y\), put
\[
 x=\log_N X,\quad y=\log_NY,\quad
 \alpha=\log_N A,\quad\beta=x-\alpha,\quad
 \delta=(x+y-1)_+,\quad\kappa=x+\alpha-y,\quad\vartheta=7/64 .
\]
Require \(\delta<\alpha\) with strict fixed reserve. Strict negative \(\kappa\) is already covered by the exact composite zero-dual argument of the pinned same-cusp source. For the remaining physical dyads the following sufficient normalized **squared** spectral wall is proved:
\[
 \boxed{\displaystyle
 E_\times=-\beta+\delta+\tfrac12\kappa_+
       +(1/4-\alpha)_+ +\tfrac12(\delta+\kappa_+-\alpha)_+
       +\vartheta(\alpha-\delta)<0 .}                           \tag{1}
\]
It applies to genuine groups in either actual numerical orientation; all real selection, Fourier separation, dyadic and collar losses must be chosen below the strict margin. On the active side \(\kappa\ge0\), the extra product-length term equals \((x-.5)_+\), since \(x+y=1+\delta\); this illustrates why (1) is a useful skew alternative rather than a universal larger balanced level. The exact finite witness is an example with \(x=.564500,\ y=.585500,\ \alpha=.206500,\ \delta=.150000\):
\[
 \kappa=.185500,\qquad E_\times=-.0010703125.
\]
The previous pointwise Hecke wall at this same dyad has squared exponent \(+.0003046875\), and the previous individual-side target mean squared exponent \(+.0271796875\). This is a genuine new local region, not merely the union of those two previous estimates.

## 1. Exact old-divisor-aware Hecke-product estimate

The same physical first Poisson and exterior Cauchy as the pinned comparison give the genuine reciprocity completion, for each actual pair \(a,a'\asymp A\), both target units. With \(N_1=N/c\) for the retained true target divisor, put \(D=ha'-h'a\) and \(R=aa'b,\ R_0\asymp A^2B\):
\[
 \frac YR\sum_{k\in\mathbb Z}S(-N_1D,k;R)
          \int w(t)e\left(\frac{N_1D}{RYt}-\frac{kYt}{R}\right)\,dt .
                                                                  \tag{2}
\]
The exterior squared factor is \(N^{o(1)}BY\) and the original prefactor \(N/(cABY)\). The genuine frequency h-scale \(J\le N^{\delta+\mathrm{soft}}\) is retained in both h and h′; its array and right/left factor arrays are independent at each true log parameter, as in the original proof. The rational diagonal \(D=0\) and complete Ramanujan term \(k=0\) use the pinned composite mean and are already power-small by \(\delta<\alpha\). If \(\kappa\) is strictly negative by a fixed small reserve, only this zero-dual main survives the elementary integrations by parts; the rest is arbitrary-power small.

On an actual nonzero determinant dyad \(|D|\asymp D_0\ll A J\) let \(c_D\) be its true coefficient (the sum over the h,h′ pairs at that integer). Let \(\beta_k\) be the genuinely bounded dual sequence on \(1\le|k|\asymp K_0\). Fix both signs. The same-cusp level is \(Q_0=aa'\asymp A^2\), even when it is nonsquarefree or \(a,a'\) have a common factor. The target \(N_1\) is a genuine unit to \(Q_0\). In particular no ramified target simplification is needed here.

We apply the primitive product argument of the new crossed-cusp theorem, but with the arbitrary actual determinant array instead of a bounded array on its first coordinate. Define, for \(b_0\mid Q_0\),
\[
            c^{[b_0]}_D=c_D1_{b_0\mid D},\qquad
            \mathcal R_{a,a'}=\sum_{b_0\mid Q_0}
                                    \sqrt{b_0}\,\|c^{[b_0]}\|_2 .       \tag{3}
\]
Here \(b_0\) is an actual old divisor, not the complementary numerical group \(b\). Then on the retained low spectral heights the true product of the two Fourier polynomials satisfies
\[
 \ll N^{o(1)+O(\mathrm{soft})}\sqrt{K_0}\,\mathcal R_{a,a'}
        (1+\sqrt N/Q_0)^{1/2}(1+D_0K_0/Q_0)^{1/2}.              \tag{4}
\]
We prove the exact modified coefficient norm, so (4) is not obtained by incorrectly applying the bounded-array theorem to \(c_D\).

In the primary [Blomer–Khan (3.10)–(3.12)](https://arxiv.org/pdf/1706.01245v2#page=10) full-level orthonormal old basis at \(Q_0\), fix the primitive level \(q_0\mid Q_0\), the actual old index and old divisors \(b_0\) in the determinant coordinate, \(a_0\) in the k coordinate. Both indices are at infinity. The real Fourier prefactor ratio is \(\asymp q_0\nu(q_0)/(Q_0\nu(Q_0))\), exactly as in the crossed-cusp lemma, and each exterior old divisor coefficient is at most \(N^{o(1)}\sqrt{b_0}\) or \(N^{o(1)}\sqrt{a_0}\). Since \((N_1,Q_0)=1\), \(b_0\mid N_1D\) requires \(b_0\mid D\). Use the genuine inverse unramified target relation of the published product lemma with \(v\mid N_1,\ v\mid D/b_0\). Multiply the primitive coefficients \(\lambda_f(D/(b_0v))\) and \(\lambda_f(k/a_0)\) via the exact primitive Hecke product, fixing its actual common divisor \(\ell\) with \((\ell,q_0)=1\) before forming the coefficient polynomial. Its indices are \(u=(D/(b_0v\ell))(k/(a_0\ell))\) (signs fixed), of length \(\ll D_0 K_0\) and genuine divisor multiplicity. The bounded k subsequence contains at most \(O(K_0/(a_0\ell))\) actual integers if nonempty. Hence the true polynomial norm is
\[
  \|d\|_2\ll N^{o(1)+O(\mathrm{soft})}
             \sqrt{K_0/(a_0\ell)}\,\|c^{[b_0v\ell]}\|_2 .
\]
There is no presumed density for the determinant subsequence. Apply Cauchy between the two genuine primitive harmonic norms (the ordinary spectral large sieve on this product polynomial and the forward positive Kuznetsov norm on \(N_1/v\), coprime to \(q_0\)). The same ratio \(q_0/Q_0\) cancels the primitive denominators, giving the factor
\[
  (1+\sqrt N/Q_0)^{1/2}(1+D_0K_0/Q_0)^{1/2}
\]
up to soft powers, including arbitrary actual polynomial lengths beyond the level. This uses the exact primary primitive norms and normalization proved in the crossed-cusp lemma, with the product length retained instead of assuming it below \(Q_0\).

After restoring the two actual exterior old divisor factors, summing over the genuine \(v\mid N_1\) and fixed \(\ell\) costs only
\[
 \sqrt{K_0 b_0}\sum_v
       \sum_{\ell}\ell^{-1/2}\|c^{[b_0v\ell]}\|_2
 \ll N^{o(1)}\sqrt{K_0b_0}\,\|c^{[b_0]}\|_2.
\]
For the last inequality use Cauchy on the \(\ell\)-sum: \(\sum_{\ell\ll N^C}1/\ell\ll L\), and \(\sum_{\ell}\|c^{[b_0v\ell]}\|_2^2\ll N^{o(1)}\|c^{[b_0]}\|_2^2\), since each **nonzero** actual \(D\) is divisible by only \(N^{o(1)}\) such \(\ell\). The actual v-divisors also cost \(N^{o(1)}\). All old coefficient scalars that depend on \(f\) are bounded outside these fixed primitive polynomials, exactly as in the product lemma; they are not inserted into the large sieve coefficient arrays. Sum over the other actual old divisors, old indices and primitive levels, all fixed divisor powers. This proves (4). Holomorphic and continuous spectra can retain their old \(N^{o(1)}\) Hecke bound and ordinary two-array large sieves, including the true possible longer-dual factor \((1+K_0/Q_0)^{1/2}\), which is no larger than the product factor in (4) because a live \(D_0\gg1\). Thus no unproved norm is needed for a product of continuous spectral functions.

## 2. Exact common-gcd summation removes the old-divisor cost

We prove uniformly at every true determinant dyad
\[
             \sum_{a,a'\asymp A}\mathcal R_{a,a'}
                    \ll N^{o(1)} A^2\min(\sqrt{D_0},J).         \tag{5}
\]
This is the essential new step for composite groups (there is no prime requirement). Set \(g=(a,a')\), \(a=gu,\ a'=gu'\) with coprime \(u,u'\), and use true dyads \(g\asymp G\). Write \(M_G=1+JG/A\). For each \(D\ne0\) the actual number of h,h′ pairs producing it is \(O(M_G)\): the solutions of \(D/g=hu'-h'u\) differ by true integer multiples of the coprime step \((u,u')\). Taking absolute values of the bounded separated twists permits \(|c_D|\ll N^{o(1)}M_G\), and
\[
 |c_D|^2\ll N^{o(1)} M_G\,\#\{(h,h'):ha'-h'a=D\}.
\]
There are \(O(A^2/G)\) actual a,a′ pairs on this gcd dyad.

First apply Cauchy to the actual old divisors in (3). A nonzero \(D\) in \(g\mathbb Z\) divisible by \(b_0\) belongs to the genuine multiples of \([g,b_0]\). On the dyad the number of such nonzero multiples is \(O(D_0/[g,b_0])\), with no \(+1\) on an empty range. Hence
\[
 \begin{split}
 \mathcal R_{a,a'}^2
 &\ll N^{o(1)} \sum_{b_0\mid Q_0}
       b_0 \sum_{\substack{|D|\asymp D_0\\b_0\mid D}}|c_D|^2\\
 &\ll N^{o(1)} M_G^2 D_0 \sum_{b_0\mid Q_0}
                              \frac{b_0}{[g,b_0]}
 \ll N^{o(1)} M_G^2D_0 . 
 \end{split}                                                       \tag{6}
\]
The last ratio is exactly \((g,b_0)/g\le1\). Summing the actual pairs at this gcd scale and then dyadic G, the cost is bounded by
\(N^{o(1)}A^2\sqrt{D_0}\sum_G M_G/G\ll N^{o(1)}A^2\sqrt{D_0}\), since \(M_G/G=1/G+J/A\) and \(J<A\) with fixed reserve. Here and below \(\sum_G\) is over dyadic gcd scales, not every individual integer G.

For the alternative J bound, use instead the exact multiplicity inequality just above (6). The same Cauchy in the old divisors and the elementary sum of actual divisors give
\[
 \sum_{a,a':\,g\asymp G}\mathcal R_{a,a'}^2
 \ll N^{o(1)} M_G
       \sum_{\substack{a,a':\,g\asymp G\\ h,h':\,D\ne0}}
                  (aa',D).
                                                                  \tag{7}
\]
The exact genuine gcd bound of the pinned composite zero-dual term is
\[
 (aa',D)\le g(g,D/g)(u,h)(u',h').
\]
For completeness freeze the actual coprime \(u,u'\asymp A/G\) and the genuine h,h′ first. Then \(D/g=hu'-h'u\ne0\) is a fixed integer independent of g, so \(\sum_{g\asymp G}g(g,D/g)\ll G^2\tau(|D/g|)\) by true divisorial multiples. The separate genuine h sums \(\sum_{|h|\asymp J}(u,h)\ll J\tau(u)\) and the reflected h′ sum follow by the same count of **nonzero** multiples. There are \(O((A/G)^2)\) reduced \(u,u'\) pairs. Thus the last sum in (7) is at most \(N^{o(1)}A^2 J^2\) on each actual G dyad; the determinant restriction to any smaller dyad can always be omitted for this positive bound. The reduction never treats \(g\) as coprime to \(uu'\).

Now Cauchy over the actual \(a,a'\) pairs of this G dyad, whose number is at most \(O(A^2/G)\), gives
\[
 \sum_{a,a':\,g\asymp G}\mathcal R_{a,a'}
       \ll N^{o(1)}A^2 J\sqrt{M_G/G}.
\]
Its dyadic G sum has only log loss since \(M_G/G=1/G+J/A\le2\). This proves the alternative \(N^{o(1)}A^2J\) bound and hence (5). Crucially neither an average over the **spectral** level nor individual coprimality of \(a,a'\) was needed; this is an exact arithmetic sum over the old-divisor-aware determinant coefficient norms after the valid pointwise spectral bound (4).

## 3. Genuine spectral exponent, with exceptional factor retained

Apply (4) after the ordinary physical log separation of (2) and its same-cusp Kuznetsov formula at the actual level \(aa'\). The completing modulus is the true \(R=aa'b\), not \(aa'\) alone, so the original \(Y\) factor and test \(Z=4\pi\sqrt{N_1|Dk|}/R\) are unchanged. On the remaining active \(\kappa\ge-\eta\) transition the true \(K_0\le K_*N^{\mathrm{soft}}\), \(K_*=\max(1,R_0/Y)\), and \(D_0\ll A J\) imply \(Z^2\ll N^{O(\eta+\mathrm{soft})}\). The high spectral tails are therefore paid by the same repeated Bessel differential integrations with the old pointwise norm, including its genuine ordinary longer-dual factor if needed. The retained low-height exceptional factor is still
\[
          1+\left(\frac{R_0^2}{N D_0 K_0}\right)^\vartheta .
\]
It was not removed by the target mean.

First bound \((1+D_0K_0/Q_0)^{1/2}\le N^{o(1)}(1+J K_0/A)^{1/2}\). Then use (5). The bare determinant norm and the product with \(D_0^{-\vartheta}\) are maximized at \(D_0=J^2\) when substituting the safe envelope \(\min(\sqrt{D_0},J)\); the two powers on either side of the crossing are increasing and decreasing respectively because \(0<\vartheta<1/2\). This remains a valid upper even when the crossing is outside a live interval. The total inside Cauchy on a dual dyad is therefore bounded by
\[
 \ll N^{o(1)+O(\mathrm{soft})} A^2Y J\sqrt{K_0}
 (1+\sqrt N/A^2)^{1/2}(1+J K_0/A)^{1/2}
 \left(1+\left(\frac{R_0^2}{N J^2K_0}\right)^\vartheta\right).
\]
The actual two powers of \(K_0\) including the exceptional term are increasing, even with the added increasing product factor. Hence substitute \(K_*\) and sum genuine dyads. The two powers of J, namely \(J\) and \(J^{1-2\vartheta}\), are likewise increasing; use the actual upper \(J\le N^{\delta+\mathrm{soft}}\). As \(R_0^2/K_*\le R_0Y\) and \(R_0Y/N=N^{\alpha+\delta+o(1)}\) on the active region, the exceptional bracket costs \(N^{\vartheta(\alpha-\delta)+\mathrm{soft}}\). The mean and product factors respectively have exponents \((1/4-\alpha)_+\) and \((\delta+\kappa_+-\alpha)_+/2\).

Restoring the **same** actual exterior squared factor \(BY\) and original Poisson prefactor \(N/(cABY)\) gives the squared normalized exponent
\[
 -\beta+\delta+\kappa_+/2
        +(1/4-\alpha)_++(\delta+\kappa_+-\alpha)_+/2
        +\vartheta(\alpha-\delta),
\]
as claimed in (1). All small powers are chosen after its strict negative reserve and the actual diagonal reserve \(\delta<\alpha\). True subunit dyads with a fixed reserve have no original physical nonzero modes by rapid Poisson decay; the small active transition is paid by continuity, with strict negative \(\kappa\) already treated in the pinned exact zero-dual comparison. This argument works for the genuine marked prime case as a special case but does not require the grouped a to be prime. It is a local spectral chart, independent of the separate crossed-cusp four-free half-level result.

For another true numerical skew witness take \(x=.557000,\ y=.623000,\ \alpha=.199500,\ \delta=.180000\), giving \(\kappa=.133500\) and \(E_\times=-.0011171875\), while the two previous exponents remain positive. The [exact exponent replay](verify.js) uses rational units only. These witnesses refer to physical dyads whose actual chosen numerical group can be recovered and separated, not a claimed prime tuple at a particular N. All original h=0 principal and genuine weight arithmetic remain to be returned separately by the relevant actual signed or positive-sieve application.
