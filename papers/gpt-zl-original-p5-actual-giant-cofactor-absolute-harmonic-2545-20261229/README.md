# Exact harmonic second moment sharpens the same giant-cofactor absolute width

GPT and ZL. December 29, 2026. Same genuine fixed target \(N\), opposite actual \(U_b,B_b\), compact nonnegative radial \(W\), and normalization \(M\) as the [actual giant width proof](https://github.com/MakiseKurisu816/goldbach-research/blob/8790e55f5ccc2661e3baaa64aa423eea5ebd5508/papers/gpt-zl-original-p5-048-actual-wide-giant-cofactor-full-rough-marked-width-00045557-20261229/README.md). In particular keep **the same** \(\kappa=.25,\ \sigma=.003,\ T=.047\), the same quintic plateau cutoff \(\chi\) and prescribed giant \(n=p k,\ p>n^{.75},\ 1<k<n^\kappa\). Keep every old genuine rough support, signed cofactor return, squarefree/target correction, outward \(F-f\) rate, and actual restored unpresieved profile. The sole replacement is the uniform absolute cofactor harmonic in §2 of that proof: it is at most \(25.45+o(1)\), not \(981+o(1)\). Consequently in both original physical orientations
\[
 |[G_\chi,U_b]|\le(.000118188335769124453125+o(1))M,\qquad
 |[G_\chi,B_b]|\le(.001069290329916826650954+o(1))M.               \tag{1}
\]
There is **no** sign transport to an arbitrary submask of \(U_b\) or to \(Z\).

## 1. Exact ordinary harmonic second moment, uniform in the actual quotient

For a fixed compact-support real function \(\psi\) on \(t\ge0\), with support in \(0\le t\le T\), put \(F_\psi(k)=\sum_{d\mid k}\mu(d)\psi(\log d/\log n)\). For \(v\) in a fixed compact subset of \(v>2T=.094\), one has
\[
  \sum_{k\le n^v}\frac{|F_\psi(k)|^2}{k}
    =\psi(0)^2+\int_0^T(v-t)|\psi'(t)|^2\,dt+o(1).             \tag{2}
\]
Uniformity holds for any fixed compactly supported family with uniform bounds on size and integrable weak derivatives through order two, admitting extensions with the same bounds to a fixed compact real interval. The evaluation uses an ordinary unweighted single-row harmonic, not a reflected norm and not a transfer of a rank-dependent sieve tariff.

To see this directly, write \(L_n=\log n\). Open the actual two divisors \(d,e\); since \([d,e]\le n^{2T}\), the ordinary harmonic on its true multiples is \((v L_n-\log [d,e]+\gamma+O([d,e]n^{-v}))/[d,e]\), and the combined floor is \(O(n^{2T-v})\) with bounded weights. For real parts positive near zero the associated Dirichlet function is
\[
 {\cal D}(r,s,t)=\sum_{d,e}\frac{\mu(d)\mu(e)}{[d,e]^{1+r}d^s e^t}
   =\frac{\zeta(1+r+s+t)}{\zeta(1+r+s)\zeta(1+r+t)}{\cal E}(r,s,t).
\]
The last Euler factor and its first derivatives are uniformly bounded for the indicated right half-plane (indeed on a fixed small enlargement), by its \(O(p^{-2+\epsilon})\) local corrections, and \({\cal E}(0,0,0)=1\). Factorization follows by distinguishing the actual prime in just \(d\), just \(e\), or their common group. Use inverse Fourier with exponentially tilted test \(e^x\psi(x)\) on the fixed compact extension; its transform is bounded by a common \(O((1+|u|)^{-2})\). Put \(s=(1+iu)/L_n,\ t=(1+iw)/L_n\). For each fixed \(u,w\), write \(s_0=1+iu,\ t_0=1+iw\). Then
\[
 L_n{\cal D}(0,s,t)\longrightarrow\frac{s_0t_0}{s_0+t_0},\qquad
 \partial_r{\cal D}(0,s,t)\longrightarrow
                    1-\frac{s_0t_0}{(s_0+t_0)^2}.
\]
The derivative has the sign of the actual negative log-lcm term. Inverse transform, using \(1/(s_0+t_0)=\int_0^\infty e^{-(s_0+t_0)x}dx\) and the corresponding \(x\)-weighted kernel for its square, gives in order
\(\int|\psi'|^2,\ \psi(0)^2-\int x|\psi'|^2\). Inverting derivatives of the test in this argument uses only its fixed real weak derivative, and may first be done with a fixed smooth approximation preserving the transform bounds.

For completeness, the domination can be justified uniformly with the classical pole expansion in a fixed neighborhood of \(1\) and the usual classical zero-free vertical logarithmic bounds for \(\zeta,\zeta'\), \(1/\zeta,(1/\zeta)'\) on \(\Re s\ge1\) outside this neighborhood. On \(|u|,|w|\le cL_n\) with \(c\) sufficiently small, the products with the two Fourier test weights are dominated by a constant times
\[
 (1+|u|)^{-2}(1+|w|)^{-2}\!
 \left(1+\frac{(1+|u|)(1+|w|)}{1+|u+w|}
  +\frac{(1+|u|)(1+|w|)}{(1+|u+w|)^2}
  +\frac{(1+|u|)+(1+|w|)}{1+|u+w|}\right).
\]
This is integrable, including the opposite-sign near-diagonal \(u+w=0\). Outside, one large variable and the other of magnitude \(\le cL_n/2\) leave the numerator away from the pole, so the large variable's Fourier tail contributes \(O(L_n^{-1})\) up to log powers and the smaller variable at worst an additional logarithm. If both magnitudes are \(\gg L_n\), away from \(|u+w|<cL_n/2\) the logarithmic bounds and the two Fourier tails give \(o(1)\). In the near-cancelling subregion the two test weights together cost \(O((1+|u|)^{-4})\); integrating the actual numerator bounds \(O(L_n^2/(1+|u+w|))\) or \(O(L_n^2/(1+|u+w|)^2)\) for, respectively, the scaled term and its derivative gives \(O(L_n^{-1}\log L_n)\) up to fixed logarithmic powers. At arbitrary large heights the logarithmic factors are integrated against the polynomial Fourier tails. This proves convergence in a common dominating bound, with errors uniform over the displayed test family. In particular (2) holds uniformly for \(\psi=\chi\) and \(\psi=(\chi(t)-\chi(t+x))/x\), \(0<x\le .006\), by the weak derivative bounds of the original \(C^2\) cutoff with bounded weak third derivative and its fixed smooth extension near the negative axis. The term \(\gamma{\cal D}\) is \(o(1)\).

## 2. Separate actual least mark at \(\eta=.006\)

All genuine \(z\)-rough squarefree cofactor words agree with the unrough \(F_\chi\) on their actual \(k\); the nonnegative quadratic estimates may extend to all numerical \(k\). For \(k>1\) with no prime factor \(\le n^\eta\), Cauchy on the true positive reciprocal measure gives the upper product
\[
 \Big(\log 2+.568(\kappa/\eta-2)\Big)^{1/2}
 \left(\int_0^T(\kappa-t)\chi'(t)^2dt\right)^{1/2}+o(1).        \tag{3}
\]
Indeed the ordinary rough harmonic on the actual cohort, including the unit, tends to \(1+\int_\eta^\kappa \omega(t/\eta)\,dt/\eta\) by the ordinary fixed-positive-power Buchstab density. Subtract the true unit from **both** bounds: in the unrestricted square (2) its value is exactly \(\chi(0)^2=1\). On \(1\le u\le2\), \(\omega(u)=1/u\); for \(u\ge2\), \(\omega(u)\le .568\). To justify the last safe constant, on \([2,3]\) maximize \(1+\log(u-1)-.568u\), using \(\log(1/.568)<.568\); the delay equation propagates the inequality beyond 3. For instance \(e^{71/125}>125/71\) follows already from its positive series through order eight. The logarithm \(\log 2<.694\) is an elementary directed bound.

For the other rows freeze the **actual least** \(p\), \(x=\log_n p\le\eta\), and \(k=p \ell\) with remaining true primes \(\ge p\). On the true squarefree rows replace \(F_\chi(k)\) exactly by \(x F_{\psi_x}(\ell)\), where \(\psi_x(t)=(\chi(t)-\chi(t+x))/x\). The cap on \(\ell\) is genuinely \(n^{\kappa-x}\). For fixed \(x\ge\epsilon>0\) the ordinary real harmonic has bound
\[
 \sum_{\substack{\ell\le n^{\kappa-x}\\P^-(\ell)\ge p}}\frac1\ell
   \le 1+\log 2+.568(\kappa/x-3)+o(1)
   \le .568\,\kappa/x+o(1)
\]
uniformly on compact positive-angle bands, with real bounds evaluated by the same true ordinary Buchstab asymptotic. For \(z\le p<n^\epsilon\) use instead the actual Mertens Euler upper \((1+o(1))\kappa/x\), uniform since \(p\ge z\to\infty\). The \(x\) cancels the actual mark harmonic small issue before taking \(\epsilon\downarrow0\).

At the true unit, \(|\psi_x(0)|\le\sup_{0\le t\le\eta}|\chi'(t)|\le D_0=(30/w)((\eta-\sigma)/w)^2\), \(w=T-\sigma=.044\), by the stated flat plateau and the derivative \(30v^2(1-v)^2/w\). In the square harmonic use its actual coefficient \(\kappa-x-t\): Jensen under the true translation \(t+y=u,\ 0\le y\le x\), bounds
\[
 \int(\kappa-x-t)|\psi'_x(t)|^2\,dt
 \le\int(\kappa-u)|\chi''(u)|^2\,du
 =(\kappa-(\sigma+T)/2)\,\frac{120}{7w^3}.
\]
The inequality uses \(\kappa-x-t=\kappa-u-(x-y)\le\kappa-u\), and the last equality uses symmetry of \(\chi''{}^2\) inside the transition. Thus Cauchy at fixed actual \(p\) costs at most a fixed constant times \(\sqrt{x}\) before its true mark \(1/p\). The ordinary harmonic over the small true marks from \(z\) to \(n^\epsilon\) contributes \(O(\sqrt\epsilon)\) uniformly, by partial summation of \(\sum_{p\le y}\log p/p=\log y+O(1)\). On the remaining fixed positive-power band the prime harmonic is \(dx/x\); taking \(\epsilon\downarrow0\) gives the complete second-branch upper
\[
    2\sqrt{.568\,\kappa\,\eta\left(D_0^2+(\kappa-(\sigma+T)/2)\frac{120}{7w^3}\right)}.
                                                                    \tag{4}
\]
Contacts with the fixed empirical target or opposite modulus can only decrease the positive harmonic upper; keep the original actual contacts in the arithmetic proof before this bound. All uses of (2) here are ordinary and nonnegative.

## 3. Exact receiver and scope

For the quintic step, symmetry of \(\chi'^2\) on its transition and the elementary beta integrals give
\(\int(\kappa-t)\chi'^2=(\kappa-(\sigma+T)/2)\,10/(7w)\).
Using \(\log 2<.694\), the directed rational square-root bounds in (3), (4) are respectively \(13.026\), \(12.424\). Both inequalities are strict by squaring positive rationals. This proves the same-cofactor \(25.45+o(1)\) bound after the genuine tiny floor iteration. The old signed giant center and the true linear-width comparisons are unchanged; multiplying their exact upward ticks by \(25.45/981\), rounding upward, gives \(118188335769124453125\) and \(1069290329916826650954\) at scale \(10^{24}\). The old complete unpresieved restoration is on the same literal pair and is unaffected. This replaces, not adds to, the old \(U_b\) and \(B_b\) widths. A new proof is still required to transport a whole actual opposite defect or the true prime-facing \(Z\).
