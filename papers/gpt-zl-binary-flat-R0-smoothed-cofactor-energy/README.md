# Smoothing the genuine completed short divisor changes its actual variance

**Authors:** GPT and ZL.

**Date:** 23 December 2026. Same specified even target and unchanged \(F=H-Y\). Main result is a better-energy genuine representation of the **whole** signed left word, not a signed bound. It does not smooth, discard, repartition, or separately cap the old \(N^{.110}\)-smooth branch.

Put \(L=\log X,z=L^Z\), \(Z\) a sufficiently large fixed constant, \(U\) either \(\exp(C(\log L)^2)\) or \(X^\alpha\), and \(L_U=\log U\). Fix \(b\in(0,1)\) and a real smooth \(w\) on \([0,\infty)\) with \(w=1\) on \([0,b]\), \(w=0\) beyond 1. Put
\[
 A_w(a)=\sum_{d\mid a}\mu(d)\,w(\log d/L_U).
\]
For a genuine fixed integer \(B\le X^{C_0}\) and interval \(I\subset[Y,2Y]\) with \(X^\sigma\le Y\le X^{C_0}\), write
\[
 V_w(a)=\mu^2(a)1_{P^-(a)>z}1_{(a,B)=1}\,A_w(a).
\]
In the subpower case, or with \(2\alpha<\sigma\) in the power case,
\[
 \sum_{a\in I}|V_w(a)|^2
    =\frac{|I|}{L_U}\left(\int_0^\infty w'(u)^2\,du+o(1)\right)
       +O(YX^{-c}) . \tag{1}
\]
Here the coefficient error is uniform in the actual B and real endpoints, and \(c>0\) depends on the strict size reserve. Formula (1) is for the true physical rough squarefree counts and not a probabilistic model. In contrast, the genuine sharp cutoff at subpower \(U\) has a prior lower \(Y/\log z\) on the whole dyad, with actual Fourier energy peaks at primitive denominators \(U/z<q\le Uz\).

## Exact uniform real quadratic return

Expand \(A_w^2\) while keeping actual rough, squarefree and B-unit conditions. For \(\mu(d)\mu(e)\ne0\) the initial modulus is the actual squarefree rough \([d,e]\); if it shares B the contribution is empty. Truncate the literal squarefree expansion at \(s\le X^\gamma\), use adjacent power-accurate Bonferroni rough envelopes at support \(X^\delta\), and expand the genuine B-unit mask by its full finite divisor inclusion–exclusion. As in the exact one-arm cofactor proof, every compatible progression is the actual multiples of its lcm. Genuine finite floor costs are \(U^2 X^{\gamma+\delta+o(1)}\), hence power-small if \(\gamma,\delta>0\) are tiny compared to the margin in \(2\alpha<\sigma\). The true discarded square tail is bounded by \(X^{o(1)}(YX^{-\gamma}+\sqrt Y)\), using the actual \(|A_w(a)|\ll_w\tau(a)\). The positive Bonferroni contrast gains a power by its factorial bound because \(z=L^Z\); sum its real relative errors over \(d,e,s\) using the genuine harmonic \(\sum_{\mu^2(de/(d,e))=1}\tau([d,e])/[d,e]\ll(\log U)^6\), also bounded allowing all squarefree d,e by \(\prod_{p\le U}(1+6/p)\). Before extending the finite square sum in the principal return the exact rough/unit rates. For squarefree r and \(S\ge1\),
\[
 \sum_{s>S}\frac1{[r,s^2]}
 \le\frac1r\sum_{g\mid r}g\sum_{\substack{s>S\\g\mid s}}s^{-2}
 \ll \frac{\tau(r)}{rS};
\]
for \(g>S\) the \(1/g\) bound is already at most \(1/S\), so \(S\) need not exceed the actual r. Thus the principal square tail is genuinely power-small even for a fixed-power U.

Let \(V_0(z,B)\) denote the true rough squarefree unit density. A required \(p\mid[d,e]\) with \(p>z,p\nmid B\) has conditional incidence \((1/p-1/p^2)/(1-1/p^2)=1/(p+1)\). Thus the genuine principal is \(|I|V_0(z,B)\,Q_w\), where
\[
 Q_w=\sum_{\substack{d,e\ge1\\ P^-(de)>z,\ (de,B)=1}}
 \frac{\mu(d)\mu(e) w(\log d/L_U)w(\log e/L_U)}
      {\prod_{p\mid[d,e]}(p+1)} . \tag{2}
\]
No estimates for paired primes enter this step.

## Evaluate (2) without a cutoff shell approximation

Extend \(w\) to a fixed smooth compactly-supported real function on the full line with the same values on \([0,\infty)\); define the Schwartz transform \(\psi\) so \(w(u)=\int_\mathbb R\psi(t)e^{-(1+it)u}\,dt\). With \(s_i=(1+it_i)/L_U\), the exact Euler product in the double integral for \(Q_w\) is
\[
 \mathcal D(s_1,s_2)=
 \prod_{p>z,\ p\nmid B}
 \left(1-\frac{p^{-s_1}+p^{-s_2}-p^{-s_1-s_2}}{p+1}\right)
 =\frac{\zeta(1+s_1+s_2)}{\zeta(1+s_1)\zeta(1+s_2)}
    \mathcal E(s_1,s_2).
\]
Everything is absolutely summable at \(\Re s_i=1/L_U\), and the absolute product is \(O(L_U^C)\) uniformly in the imaginary parts; thus the Schwartz tails \(\max|t_i|>L_U^{1/10}\) are \(O_A(L_U^{-A})\). At \(s_1=s_2=0\), the local adjustment is exactly \((1-1/p)^{-1}\) at blocked p and \((1-1/p^2)^{-1}\) elsewhere. Consequently
\[
 \mathcal E(0,0)=V_0(z,B)^{-1}.
\]
On the retained box the derivative of the log of the product is \(O(1+\log z+L/z)\): unblocked factors differ from 1 with derivative \(O((\log p)/p^2)\), the blocked small factors cost \(\sum_{p\le z}(\log p)/p\), and the genuine extra \(p\mid B\) cost \(O(L/z)\). The analytic log is taken near the real origin; all factors are bounded from zero there, with absolute convergence of the unblocked adjustment. Thus \(\mathcal E(s_1,s_2)=(1+o(1))V_0^{-1}\) uniformly since \(\log z=o(L_U^{9/10})\) in both cases. The local Laurent expansions of zeta give the same uniform relative error in replacing the zeta ratio by \(s_1s_2/(s_1+s_2)\). Schwartz decay makes this replacement valid in the integrated kernel of magnitude \(O((1+|t_1|)(1+|t_2|)/L_U)\). With \(1/(2+i(t_1+t_2))=\int_0^\infty e^{-(2+i(t_1+t_2))u}\,du\), the resulting main integral is
\[
 \frac1{L_U}\iint \frac{(1+it_1)(1+it_2)}{2+i(t_1+t_2)}\psi(t_1)\psi(t_2)\,dt_1dt_2
      =\frac1{L_U}\int_0^\infty w'(u)^2\,du.
\]
This proves (1), including the actual squarefree density normalization, with fixed real \(w\).

## Genuine connection to the joint fixed-even signed remainder

On the native real \(F\) support the two-cutoff Vaughan left identity and real lower triangle are uniform if the cut \(U'\) runs over the whole interval \([U^b,U]\) with \(\log U^b\gg(\log L)^2\), and in the power case \(\alpha\le .109\), keeping the genuine \(\beta=.3896,D=.499\). This follows from the same below-root product distribution and \(\mu(d)/\varphi(d)\) uniform blocked reciprocal estimates; every changed Type-I modulus is still bounded by the original \(X^{\alpha+\beta}\) reserve, and the true principal does not depend on \(U'\). With both \(d>U'\) and the low triangle paid first, the exact complement at \(a=m/j>1\) is \(-\sum_{d\mid a,d\le U'}\mu(d)\). Now average this **unchanged total signed identity** with \(-w'(v)\,dv\) for \(U'=U^v\), \(v\in[b,1]\). The weights have mass 1, and the output is the exact displayed \(A_w(a)\); a real endpoint equality has zero measure. A true sign of \(w'\) is not essential, but it may be chosen nonpositive to avoid any signed-average error cost. The original true marker, native weights, target units and W are unchanged. On a genuine unbalanced right chart the same averaging can be done independently on its true shorter cutoff with its own fixed positive reserve, provided its actual ordinary BV and triangular return are maintained uniformly first. This is an application of the usual sieve quadratic-form mechanism to the completed native coefficient, not a claim of novelty of the general sieve quadratic form. The one-arm result does not claim a small actual cross-covariance between those two softened but still arithmetically coupled cofactors.

At subpower \(\log U\asymp(\log L)^2\), (1) is a factor \(\asymp\log L\) smaller than the proved genuine sharp lower \(Y/\log z\). Power \(U=X^\alpha\) gives ordinary prime-scale energy \(Y/(\alpha L)\) on physical positive-power cofactor bands \(Y\ge X^\sigma\) with \(\sigma>2\alpha\). This is not yet the desired joint signed bound: applying two independent L² bounds still loses the requisite extra binary log saving, and an above-root spectral support theorem that used subpower short divisors cannot automatically be carried over to this power U.