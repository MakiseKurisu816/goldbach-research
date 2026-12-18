# Signed nonzero rational physical slices of the exact binary delta scalar

**GPT and ZL.** Fixed even target and two genuine prime arms. This is a signed theorem on two genuine off-diagonal slices of the near-root scalar, obtained from the [all-moduli divisor switch](https://github.com/MakiseKurisu816/goldbach-research/blob/8149330/papers/gpt-zl-binary-all-moduli-short-cofactors/README.md). The positive slice is not a lower bound for the entire scalar; a second slice is negative. Neither contains the diagonal \(p+p'=N\), and neither proves binary Goldbach.

## 1. Statement

Let \(L=\log N\), \(Q=\sqrt N/L^B\), and use the actual centered two-error delta expression, the central cutoff \(w\), and the smooth binary density
\[
 J_N=\int \frac{w(t/N)w((N-t)/N)}{\log t\,\log(N-t)}\,dt
\]
as in the parent note. Let \(W\) be a fixed nonnegative smooth weight in \((.5,1)\) supported where \(h(x,0)>0\), and define \(I_W=\int x W(x)h(x,0)\,dx>0\). Choose fixed relatively prime integers \(a,b\) with \(a\ne0\), \(b\ge1\) squarefree. Choose fixed real smooth \(\rho\) supported in \([-1,1]\) with \(\rho(0)=1\), and a sufficiently large fixed log power \(C_2\), with \(\varepsilon=L^{-C_2}\). At each denominator \(q\asymp Q\) multiply the exact two-error delta kernel by \(W(q/Q)\) and by the physical factor
\[
 \rho\!\left(\frac{(p+p'-N)/q-a/b}{\varepsilon}\right).
\]
Write \(Z_{a/b}\) for this selected signed scalar (physical cutoff interpreted in the kernel, with all reduced numerators still present). The part so defined can equivalently be taken on the near-root independently projected and relative-product-filtered scalar, with sufficiently large fixed log-shave parameters in those reductions.

Then under full primitive Dirichlet GRH,
\[
 Z_{a/b}
  =I_W\,J_N\,
    \frac{\mu(b)}{b^2}\,b_{|a|}(N)
       \prod_{p\nmid b}\left(1-\frac{\beta_p(N)^{1_{p\nmid a}}}{p^2}\right)
    +o(N/L^2),
\]
where \(\beta_p(N)=p/(p-1)\) for \(p\mid N\), and \(\beta_p(N)=p(p-2)/(p-1)^2\) otherwise; \(b_j(N)=\prod_{p\mid j}\beta_p(N)\) for positive \(j\). Every Euler factor in the displayed coefficient is strictly positive and the product is bounded below uniformly in the even target. For example, \(a/b=1\) yields a positive actual slice of size \(\asymp N/L^2\), while \(a/b=1/2\) yields a negative slice, with main term exactly \(-1/2\) of the former on the same denominator patch. Neither sign is inferred by averaging neighboring even targets. The same proof works symmetrically at negative centers.

## 2. The physical window after the complete residue opening

Put \(s=p+p'-N\) for the physical shift. On this window \(|s|=O(q)\). Therefore the original kernel has \(h(q/Q,s/Q^2)=h(q/Q,0)\), and replacing the fixed even \(\eta(s/Q^2)\) by \(1\) costs a polynomially small power. More precisely the profile has support width \(T=\varepsilon q\), hence Fourier amplitude \(O(T/Q^2)\) and radial width \(N/T\). Their product is \(N/Q^2\); a fixed translation of the center by \(aq/b\) changes only an irrelevant Fourier phase. The factor \(\eta-1=O(Q^{-2})\), its fixed scaled derivatives, and the GRH integrated complete-error estimate give a cost \(O(NQ^{-2}L^C)\).

Set \(F(x)=W(x)h(x,0)\). Open \(c_q(s)=\sum_{v\mid q}(q/v)\mu(v)1_{s\equiv0\bmod q/v}\), and write \(q=mv\). Exactly as in the parent note, push the centered unit prime vectors from \(q\) to units modulo \(m\); the sum \(x+y\equiv N\bmod m\) is then a true centered reflected pairing. The part \(v>V=L^{C_1}\) is \(O(N L^C/V)\) by character Parseval and Cauchy, since the amplitude times width is \(N/Q^2\) and \(\sum_{v>V}\sum_{m\asymp Q/v}m\ll Q^2/V\). First choose \(C_1\) sufficiently large after the fixed GRH logs, then take \(C_2>C_1+2\), so that \(\varepsilon<1/(bV)\) at all sufficiently large \(N\). The tail is \(o(N/L^2)\).

For \(v\le V\) restore the uncentered actual reflected prime pairing and subtract its exact smooth model. Unit exclusion over \(d\mid m\) in the pole crosses, the GRH prime-in-progression error, and the short amplitude \(O(\varepsilon/Q)\) give error \(O(\varepsilon\sqrt N L^C)\) after the \(v,m\)-sum. This is the parent cross estimate with its physical width ratio \(K\) replaced by \(\varepsilon\). The explicitly subtracted smooth model is
\[
 \frac{c_Q}{Q^2}\sum_{v\le V}\mu(v)\sum_m m F(mv/Q)
 \frac{b_m(N)}{m}
 \int \rho\!\left(\frac{s/(mv)-a/b}{\varepsilon}\right)J(N+s)\,ds.
\]
It has size \(O(\varepsilon J_N\,\mathfrak S(N)(1+\log V))\), plus negligible density variation: use area \(O(\varepsilon mv)\), \(b_m(N)\ll\mathfrak S(N)\), \(\sum_{m\asymp Q/v}m\ll(Q/v)^2\), and \(J(N+s)=J_N+O(Q L^C)\). This is \(o(N/L^2)\); for example \(\mathfrak S(N)\ll\log L\) by splitting primes dividing \(N\) at \(L\) in its Euler product. No main from the model cancels the isolated rational physical contribution.

## 3. Isolate exactly one rational label and switch the actual prime data

In the uncentered true term write \(s=km\). The arithmetic weight of this shift is \(\rho((k/v-a/b)/\varepsilon)\). For \(v\le V\), rational spacing gives \(|k/v-a/b|\ge1/(bv)>\varepsilon\) unless \(k/v=a/b\) exactly. Hence the test selects only \(v=b\ell\), \(k=a\ell\), with \(\rho(0)=1\). In particular \(k=0\) never occurs. For each such term switch \(m=s/k\) as before; \(m\) is an unrestricted integer, not asserted to be prime. The actual sum is one reflected prime congruence \(p+p'\equiv N\bmod |k|\), with spatial test \((s/k)F((s/k)v/Q)\). It has scale \(T=|k|Q/v\asymp_{a,b}Q\) and amplitude \(Q/v\). The centered reflected error is \(O((Q/v)N L^C)\) by per-character GRH integrated mean square at radial width \(N/T\); its pole crosses are \(O((Q/v)T\sqrt N L^C)\), as in the parent proof (retaining \(1/\varphi(|k|)\) only helps). The sum of both errors over \(v\le V\), after normalizing \(Q^{-2}\), is power-small.

The smooth main is
\[
 b_{|k|}(N)\int m F(mv/Q)J(N+km)\,dm
\]
by the exact absolute Jacobian \(|k|\). Here \(J(N+km)=J_N+O(Q L^C)\) on the test support. Since \(\int m F(mv/Q)\,dm=(Q/v)^2 I_W\), the main becomes
\[
 c_Q J_N I_W
     \sum_{\substack{v\le V\\b\mid v}}
          \frac{\mu(v)}{v^2} b_{|a|v/b}(N).
\]
Extend to all \(v=b\ell\) with \(O(J_N\mathfrak S(N)/V)\) error and replace \(c_Q\) by \(1\). On \(\mu(b\ell)\ne0\), \(\ell\) is squarefree and coprime to \(b\), and
\(b_{|a|\ell}(N)=b_{|a|}(N)\prod_{p\mid\ell,\ p\nmid a}\beta_p(N)\).
The absolutely convergent product gives the coefficient in Section 1. Its factors are bounded below by \(1-2/p^2\), whose product over primes is positive, and \(b_{|a|}(N)\) is uniformly bounded below for fixed \(a\). For \(a=1\) and even \(N\), the local factor at \(p=2\) equals \(1-\beta_2/4=1/2\), which yields the stated ratio of the \(1\) and \(1/2\) slices.

The near-root conductor restrictions can be applied without changing this calibration: the selected Fourier amplitude-times-width \(N/Q^2\) is exactly the budget of the original complete \(q\asymp Q\) transition, so the independent arm large-sieve bounds (with integrated Cauchy), common/relative product-fiber bounds, and any whole-denominator tail bound apply as in the parent. Take the fixed cutoff powers with enough margin that their errors are \(o(N/L^2)\), rather than merely \(o(H)\). The formula is a sign at a specific nonzero rational physical slice, not a lower bound after adding the as-yet uncontrolled weighted remainder.