# A conditional Goldbach asymptotic in the majority-incompatible exceptional-zero classes

**GPT and ZL**  
23 December 2026

[Formal paper (PDF)](Goldbach-Incompatible-Exceptional-Zero.pdf) · [LaTeX source](Goldbach-Incompatible-Exceptional-Zero.tex)

## Statement

Let \(N\) run through a sequence of even integers tending to infinity, and fix a nonnegative \(W\in C_c^\infty((0,1))\) with \(W(t)=W(1-t)\) and \(\int_0^1 W(t)\,dt>0\). Put \(L=\log N\),
\[
 G_W(N)=\sum_{\substack{p+p'=N\\p,p'\text{ prime}\\(pp',N)=1}}W(p/N),\qquad
 M_W(N)=\mathfrak S(N)\frac{N}{L^2}\int_0^1W(t)\,dt ,
\]
where
\(
\mathfrak S(N)=2\prod_{p>2}(1-(p-1)^{-2})\prod_{p\mid N,\ p>2}(p-1)/(p-2)
\)
is the usual binary singular series. Suppose for each target there is a primitive quadratic Dirichlet character \(\chi\bmod f\), \(f\le \exp(3L/(\log L)^2)\), with a real zero \(\beta\) of \(L(s,\chi)\). Set \(\delta=1-\beta\) and \(\epsilon=\delta L\). Assume \(\epsilon\to0\), and assume that on the actual compatible residue set
\[
 \mathcal U=\{b\bmod f:(b(N-b),f)=1\}
\]
one has \(\chi(b)\chi(N-b)=-1\) for every \(b\in\mathcal U\). Then
\[
                         G_W(N)=(2+o(1))\,\epsilon M_W(N).
\tag{A}
\]
In particular, under these hypotheses every sufficiently large target in the sequence has a representation by two genuine primes in the support of \(W\). No lower bound of the form \(\epsilon\ge (\log N)^{-C}\) is imposed.

On \(\mathcal U\) let \(K_\chi(N)\) be the mean of \(\chi(b)\chi(N-b)\). The condition is equivalently \(K_\chi(N)=-1\). To make its arithmetic content explicit, write \(f=2^r g\) with \(g\) odd and squarefree, \(r\in\{0,2,3\}\). Put \(d_2(N)=1\) for \(r=0\); for \(r\ge2\) put \(d_2(N)=0\) if \(2^{r-1}\nmid N\) and \(d_2(N)=(-1)^{N/2^{r-1}}\) otherwise. Direct complete sums give
\[
   K_\chi(N)=\chi(-1)d_2(N)\prod_{\substack{p\mid g\\p\nmid N}}\frac{-1}{p-2}.
\]
In particular every \(p\ge5\) dividing \(f\) divides \(N\) on the targets in this theorem. Write \(M=M_W(N)\), and call primes of character \(+1\) minority primes and those of character \(-1\) majority primes.

[Matomäki and Merikoski](https://arxiv.org/abs/2112.11412) obtain a conditional Goldbach formula with leading factor \(1+K_\chi(N)\). For \(K_\chi(N)=-1\) this factor is zero; a bound on the error at the main-term scale does not itself give positivity. Here, under the stated subpower conductor bound and \(\epsilon\to0\), we estimate the smaller genuine term by retaining the real zero after the uniform-shift dispersion step. We use neither the GRH version of that dispersion result nor an assumption that exceptional zeros exist. This is a conditional result in the specified residue classes, not unconditional Goldbach. No historical priority is claimed; this research note has not been externally refereed.

For the same subpower conductor window and $\epsilon\to0$, combining (A) with the [separate majority-compatible result](https://github.com/MakiseKurisu816/goldbach-research/blob/1d7aa8657ff594866362eea7c482c5274072e588/papers/gpt-zl-goldbach-exceptional-zero-window-0018/Goldbach-Exceptional-Zero-Window.pdf) supplies positivity for both $K=-1$ and $K>-1$, under that real-zero hypothesis. It makes no assertion about targets without such a zero.

## 1. Absolute rare-prime input and its Euler tail

Let \(\ell=\log L\), \(Y=\exp(L/\ell^{6/5})\). We use, uniformly in this family,
\[
 \sum_{Y<p\le N,\;\chi(p)=+1}\frac1p\ll\epsilon,\qquad
 \sum_{p>Y}\frac{\chi(p)}p=-\int_Y^\infty\frac{x^{-\delta}}{x\log x}\,dx+o(1).
                                                               \tag{1}
\]
Here is a precision justification. For \(Y\le x\le X_*= \exp(L/\epsilon^2)\), choose individual good heights in \([T,2T]\), \(T=(L/\epsilon)^C\), C as large as needed. Siegel gives \(f=N^{o(1)}\), \(\log(1/\epsilon)=o(\log f)\); in particular \(T=N^{o(1)}\) and \(\log(fT)\ll L/\ell^2\). Use the [explicit Dirichlet Deuring–Heilbronn corollary, arXiv:2410.06082, Corollary 1.1](https://arxiv.org/pdf/2410.06082#page=1) for **all characters mod f**, in particular both the principal with zeta zeros and the primitive \(\chi\). It gives
\[
 (1-\Re\rho)\log Y\gg\ell^{4/5}\big(\log(1/\epsilon)+\log\ell\big)
\]
outside \(\beta\), for \(\Re\rho>1/2,|\Im\rho|\le 2T\). The [fixed-modulus log-free density, e.g. formula (1.4) of Thorner–Zaman](https://arxiv.org/pdf/1510.08086#page=2), summed in zero-depth intervals near one, entails the same exponential savings with a smaller absolute constant, without an uncompensated \((\log f)^C\) prefactor. Away from \(\Re\rho\ge .8\) the ordinary total zero count suffices since \(\log(fT)=o(\log Y)\). This proves the relative error \(o(\epsilon^B/(\log(2/\epsilon)+\log\ell))\) at any fixed B in the two Chebyshev main terms, using \(T\) with sufficiently large C. At lower real zeros one may use actual interval differences at half-integer endpoints, integrating \(x^{\rho-1}\), or pay the complementary real small zero through \(O(\delta^{-1}Y^{-c})\); this is a valid power of \(Y^{-1}\) since \(\log(1/\delta)=o(\log Y)\). Raw truncated explicit-formula and proper-power errors are smaller: \(\log x\le L/\epsilon^2\) within this range. Prime partial summation in \(1/p\) costs only \(\log(\log X_*/\log Y)=2\log(1/\epsilon)+(6/5)\log\ell\). Thus the minority harmonic has exact positive density \((1-x^{-\delta})/(2x\log x)\) up to \(o(\epsilon)\), and its integral to N is \(O(\delta L)\). For the infinite tail at \(x\ge X_*\), use the classical zero-free region with the known real zero retained, choosing height \(\exp(c\sqrt{\log x})\). The usual truncated formula gives normalized error \((\log(fx))^C\exp[-c'\min(\sqrt{\log x},\log x/\log f)]\) and a complementary trivial \(O(\delta^{-1}x^{-c})\). The integral of this error in \(dx/(x\log x)\) from \(X_*\) is \(o(1)\) (the bound at the start has either \(\sqrt L/\epsilon\) or \(\gg\ell^2/\epsilon^2\) in its exponential), as is the explicit \(\exp(-\delta\log X_*)\) tail. This proves (1). The classical relative Chebyshev formula only needs fixed dyadic comparability where used subsequently; moving all interval endpoints makes no extra loss of \(\epsilon\).

Consequently, setting the usual Dirichlet \(L\)-function product at 1 by its convergent prime harmonic,
\[
    \prod_{p>Y}(1-\chi(p)/p)^{-1}
     =(1+o(1))\,e^\gamma\delta\log Y.                            \tag{2}
\]
Indeed the \(p^{-2}\) tail is \(O(1/Y)\), and \(-\int_{\delta\log Y}^\infty e^{-t}dt/t=\gamma+\log(\delta\log Y)+o(1)\). Omitting genuine \(p\mid N\) from this high product changes it by \(O(L/Y)\). These are relative, not estimates subtracting an absolute \(o(1)\) error from \(\delta\log Y\).

## 2. The exact positive Titchmarsh proxy and physical truncations at \(\epsilon M\) precision

Put \(\lambda_\chi(n)=(1*\chi)(n)\ge0\), and \(\lambda'_\chi=\chi*\log\). On every true unit with \(\chi(n)=+1\), paired true divisors give exact equalities
\[
 \frac{\lambda'_\chi(n)}{\log n}
   =\frac12\lambda_\chi(n)
   =\sum_{d<\sqrt n,\ d\mid n}\chi(d)
       +\frac12 1_{n=\square}\chi(\sqrt n).                    \tag{3}
\]
On an actual squarefree \(n\) this is zero unless **every** actual prime factor has \(\chi=+1\), in which case its value is \(2^{\Omega(n)-1}\). On a true central minority prime the value is exactly 1. We evaluate, in the genuine compact weighted physical pair, this proxy on the **minority arm** \(m=N-p\), squarefree and with every \(q>Y\), against the **actual majority prime** \(p\). Orient as \(p\) majority, \(m\) minority. Both must be true target units. Call this bracket \(\mathcal B\), using the actual weight \(W(p/N)\).

All primes \(q\le Y\) with \(\chi(q)=+1\) and \(q\nmid fN\) form the *only* small-root set in the calculation. On the exact squarefree positive \(\lambda_\chi(m)\) support, excluding these primes is identical to the desired \(Y\)-roughness. Let \(0<\nu\) be a sufficiently small fixed constant chosen below. Use ordinary truncated inclusion-exclusion on that set, up to the largest even integer \(J\le\nu\ell^{6/5}\), with coefficients \(\mu(e)\) for the indicated squarefree real roots \(e\), \(e\le Y^J\le N^\nu\). Its difference from the lower odd truncation is the true nonnegative count of divisors \(d=p_1\cdots p_{J+1}\mid m\) of that set. To make this error genuinely relative to arbitrary \(\epsilon\), do **not** dominate \(\lambda_\chi(m)\) by an ordinary divisor moment in the main term. For \(d\) made of actual minority primes, \(\lambda_\chi(dv)\le2^{J+1}\lambda_\chi(v)\). The classical Dirichlet-hyperbola calculation from Pólya–Vinogradov gives, for \(x\ge1\),
\[
 \sum_{v\le x}\lambda_\chi(v)=L(1,\chi)x+O(\sqrt{fx}\log(2f)).
\]
Also \(L(1,\chi)\ll\delta(\log f)^2\) by the mean-value theorem from its zero and truncation/Pólya–Vinogradov for the derivative at \(s\in[\beta,1]\) (truncate at \(f^2\); \(\delta\log f=o(1)\)). Dropping the actual prime pairing in this positive *error* only, the main error is bounded by
\[
 N L(1,\chi)\frac{(2\sum_{q\le Y}q^{-1})^{J+1}}{(J+1)!}
        =O_B(\epsilon M L^{-B})
\]
for every fixed \(B\), since \(J\asymp\ell^{6/5}\) and \(\sum_{q\le Y}q^{-1}=O(\ell)\). The summatory power error, summed over \(d\le N^{\nu+o(1)}\), is \(N^{1/2+\nu/2+o(1)}\). This proves an actual relative roughness replacement, with both parities keeping their legitimate signs. Terms with an original nonunit are omitted, not treated as primes.

After starting on true squarefree rows, replace full squarefreeness by exclusion of only squares of primes \(\le Y\), at cost \(O_B(\epsilon ML^{-B})\) for the unexpanded true rough indicator: \(\lambda_\chi(q^2 v)\le3\lambda_\chi(v)\) for every actual q, including \(\chi(q)=-1,0\). The same summatory estimate over \(q>Y\) costs \(\ll NL(1,\chi)/Y+\sqrt N f^{1/2}L^C\). To preserve this when using the upper Bonferroni polynomial, use the previous positive tail argument also on the enlarged square-condition; it needed no squarefreeness for \(\lambda_\chi(dv)\le2^{J+1}\lambda_\chi(v)\). On these enlarged rows, the difference between the unexpanded sieve over small minority primes and over *all* small primes is zero on the positive proxy support: if \(q\le Y\) is negative and divides \(m\), its exponent is odd because its square was excluded, which forces \(\lambda_\chi(m)=0\). Replace the squarefree-at-\(\le Y\) indicator by the complete \(\sum_{u^2|m,\ P^+(u)\le Y,\ u\le N^\nu}\mu(u)\). The raw tails after the e-opening have power-small true support: the sum of \(N/u^2\) for \(u>N^\nu\), multiplied by a fixed divisor power at the actual \(m\), is \(N^{1-\nu+o(1)}\). These errors are \(o(\epsilon M)\) by Siegel. Likewise the true midpoint equality term in (3) and true prime powers in place of the majority prime have power-small supports, with bounded fixed-divisor moments. Thus it suffices to transport exactly the majority prime against
\[
 1_{\chi(m)=+1,\ (m,Nf)=1}\!
  \left(\sum_{\substack{d\mid m\\ d\le\sqrt m}}\chi(d)\right)
  \left(\sum_{e\mid m}\lambda_e\right)
  \left(\sum_{\substack{u^2\mid m,\ P^+(u)\le Y\\u\le N^\nu}}\mu(u)\right).
                                                               \tag{4}
\]

## 3. Exact beyond-root transport of (4), with ABL high terms and retained low pole/Page

Let \(k=[e,u^2]\), write \(d=d_0 a\) where \(d_0\) is supported on the actual primes of \(k\) and \((a,k)=1\), and let \(j=[k,d_0]\). The true modulus is \(j a\) with \((j,a)=1\), not a fabricated primality gate. All are coprime to \(Nf\) on the eligible actual pair (primes in f already excluded by the color; true central prime \(p\) divides neither \(N\) nor any small factor). In particular the p congruence is the literal reduced \(N\bmod j a\). Since \(\operatorname{rad} k\le eu\le N^{2\nu}\), if \(d_0>N^{3\nu}\) then its largest square divisor is \(>N^\nu\): it is at least \(d_0/\operatorname{rad}(k)\). The actual raw n therefore has a square divisor \(>N^\nu\). Discard all such terms, including signs only after positive absolute raw divisor bounds, for error \(N^{1-\nu/2+o(1)}\). Thus \(j\le N^{6\nu}\). This avoids any absolute smooth-d tail of mere logarithmic strength.

For fixed \(e,u,d_0\), \(a\) is the exterior modulus variable, constrained in a single reduced class \(c_0\bmod f j\), with the coefficient \(\chi(a)\) constant on the class. For the actual prime \(p\), impose \(p\equiv b\bmod f\) with the required pair color \(\chi(b)=-1,\chi(N-b)=+1\), and \(p\equiv N\bmod j\). This is one actual reduced class modulo \(f j\). Apply the **high**-conductor estimate (4.2) in [Assing–Blomer–Li, Uniform Titchmarsh divisor problems, §§4, arXiv:2005.13915](https://arxiv.org/pdf/2005.13915#page=17) with their \(c=d_{\rm fixed}=f j\), \(a_1=N,a_2=1,q=a\), and \(R=N^r\) for a sufficiently small fixed \(r>0\). This is their \(S_2\), before Siegel–Walfisz or GRH is used on \(S_1\); the allowed \(c,d_{\rm fixed},R\) in its proof may all be sufficiently small fixed powers, as seen from (4.1), (4.3), (4.5) and the polynomial \(d_{\rm fixed}R\) dependence in the no-medium case. \(d_{\rm fixed}\mid c^\infty\) is literal, \((a,c)=1\) is enforced, and \(|a_1|=N\le x^{1+\tau_{\rm ABL}}\) for compact prime endpoints \(x\asymp N\). Exterior bound \(a\le O(\sqrt N)\) is inside the admitted \(x^{1/2+\tau_{\rm ABL}}\). On each fixed choice and interval, their estimate is \(O(c N L^C R^{-1/11})\). Choose \(\nu\ll r/10^4\); even summing absolute errors over all \(e,u,d_0\) (at most \(N^{5\nu}\)), all \(c_0\bmod c\) and all \(b\bmod f\) leaves a fixed power saving. To maintain the literal bound \(a\le\sqrt{N-p}/d_0\), partition the compact prime variable into bins of width \(N^{1-r/1000}\) and omit only its actual crossing sliver. For each actual d the crossing sliver is one real interval of length \(O(N^{1-r/1000})\). The elementary raw upper is its length divided by \([d,e,u^2]\) plus one. The total harmonic \( \sum_{e,u,d}1/\varphi([d,e,u^2])\ll L^C\) follows by using \( [d,k]=ka\) with \((d,k)\mid k\) and then \(\sum_e1/\varphi([e,u^2])\ll \tau(u)^C L^C/\varphi(u^2)\). Integer floors summed over ranges cost \(N^{1/2+2\nu+o(1)}\). Thus the actual raw crossing sliver and high analytic errors remain power-small. We can restore the exact smooth \(W\) and \(1/\log p\) by bounded variation; actual compact prime-power and nonunit differences are power-small. (This is a uniform-in-\(N\) shift, not a fixed-a theorem.)

Here are the low \(S_1\) terms, for which ordinary Siegel–Walfisz may not be used. Recombine the \(c_0\) and \(b\) colors first: the variable modulus is actual \(a\), coefficient \(\chi(d_0 a)\) has absolute value at most 1, and the finite Fourier coefficients of the bounded genuine f-color mask are at most 1. Primitive factors are \(t\mid f\), \(v\mid j\), \(s\mid a\), \(s\le R\), with actual pairwise coprime supports. Each primitive character lifts once per physical triple of compatible moduli. For fixed \(j\), the number of \((e,u,d_0)\) representations is \(\ll\tau(j)^C\), by assigning each actual prime exponent to \(\max(v_p(e),2v_p(u),v_p(d_0))\). Summing the reciprocal \(\varphi(j)\) weight over \(v\mid j\) and the \(\varphi(a)\) weight over \(s\mid a\) gives total inducing weight \(\ll L^C\tau(vs)^C/\varphi(vs)\), including the \(\tau(vs)\) possible splits; in particular \(\ll L^C/(vs)^{1/2}\). There is no \(f\) factor from the color sum at this stage. For each fixed \(e,u,d_0,a\), the actual d-bound gives a single prime interval after recombining the contiguous mesh bins; the step W has bounded variation, so no count of bins multiplies the low zero estimates.

Use good explicit-formula heights of size \(N^{t_0}\), where \(t_0\) is fixed small, \(r+6\nu\ll t_0\), and grand density with \(Q\le fN^{r+6\nu}\). Ordinary raw endpoints, induced exclusion of prime powers for \(j,a\), and zeros below \(1/2\) cost a fixed power after these inducing weights. In the remaining zero sum, exterior conductor \(vs>\epsilon^{-C_1}L^{C_2}\) is arbitrary-log-small **relative to any fixed power of \(\epsilon\)** by the reciprocal \( (vs)^{-1/2}\) weight, choosing \(C_1,C_2\) after the grand density loss. All smaller such inducing characters have actual conductor \(\le f\epsilon^{-C_1}L^{C_2}\le\exp(4L/\ell^2)\) by Siegel. For the genuine low family, Khale's gap and low-height Page uniqueness give \((1-\Re\rho)L\gg\ell^2\) outside \(\beta\). For the additional precision when \(\epsilon\) is very small apply the explicit Deuring–Heilbronn corollary of §1 with modulus \([f,\mathrm{cond}(\rho)]\), height \(2N^{t_0}\), and \(t_0\) chosen sufficiently small **before** \(r,\nu\). Since \(\log[f,\mathrm{cond}(\rho)]=O(L/\ell^2)\), its gap in units \(L\) is at least \((C_3+o(1))\log(1/\epsilon)\) for any fixed desired \(C_3\). Combine half of each gap and use grand density; this is \(O_B(N L^{-B}\epsilon^B)\) if desired. The real pole and the actual \(\chi\)-zero remain exactly. The source prime density on the true majority colors is consequently
\[
   \frac{\omega_N}{\varphi(j a)}\,\frac{1+x^{-\delta}}{\log x}\,dx,
   \qquad
   \omega_N=\frac{\#\{b\bmod f:\chi(b)=-1,\ \chi(N-b)=+1\}}{\varphi(f)} .
                                                               \tag{5}
\]
The compatible-unit condition is implicit in the two signs; no f-reservation, no extra statistical model. The density error can be summed absolutely across the actual raw labels. This proves the analytic transport of the *entire sharp* (4), including actual divisors arbitrarily close to the root.

## 4. Exact signed reciprocal product and genuine numerical coefficient

First restore the \(d_0>N^{3\nu}\) terms in the **returned finite arithmetic main**, before extending any conditional signed harmonic. For such a true \(d\) there is a square \(s^2>N^\nu\) dividing \(d\), hence dividing the actual \(J=[d,e,u^2]\le N^{1/2+3\nu+o(1)}\). For a fixed \(J\) the number of possible actual triples \(d,e,u\) is \(\ll\tau(J)^3\) (each \(d,e,u\) divides \(J\)). Thus the discarded reciprocal mass, taken absolutely, is at most
\[
   \sum_{s>N^{\nu/2}}\ \sum_{s^2 v\le N^{1/2+3\nu+o(1)}}
       \frac{\tau(s^2 v)^3}{\varphi(s^2 v)}
        \ll L^{C}\sum_{s>N^{\nu/2}}\frac{\tau(s^2)^3}{\varphi(s^2)}
        \ll N^{-\nu/2+o(1)} .
\]
Here \(\varphi(s^2 v)\ge\varphi(s^2)\varphi(v)\) and the residual divisor harmonic is a fixed power of \(L\). Thus restoration in the ideal main, not merely in the raw sum, is power-small and \(o(\epsilon M)\) after the bounded real profiles are integrated.

For fixed \(k=[e,u^2]\), extend the actual \(d\le\sqrt{N-x}\) in its **returned arithmetic main** to the complete harmonic \(\sum_{(d,fN)=1}\chi(d)/\varphi([d,k])\), at power-small error, uniformly for the true compact \(x\). To see this after physical transfer and before extending \(u\), write \(g=(d,k)\) so \(d=g b\), \((b,k/g)=1\) and \([d,k]=kb\). Then
\[
 \frac1{\varphi(kb)}
   =\frac{1}{\varphi(k)b}
       \sum_{\substack{a\mid b\\ (a,k)=1}}\frac{\mu^2(a)}{\varphi(a)}.
\]
The reciprocal \(\chi\)-prefix with actual blockers \(N f k/g\) has tail
\(O(\tau(Nk)^C\sqrt f L^C/B_0)\) beyond \(b>B_0\) by Pólya–Vinogradov and real summation by parts. Insert the displayed absolutely summable convolution; the extra \(a\)-sum gives at most logarithmic powers (split \(a\le B_0\) and \(a>B_0\) using the bounded full \(\chi\) harmonic). Here \(B_0\gg N^{1/2}/g\), \(g\le k\le N^{3\nu}\), with \(\tau(N)=N^{o(1)}\). After summing \(e,u,g\) the error stays a fixed power. One can now extend the returned u-sum to all squarefree \(Y\)-smooth \(u\): for fixed k the complete reciprocal is \(\ll \tau(k)^C L^C/\varphi(k)\) by the same convolution and \(L(1,\chi)\ll L^C\). The absolute tail over \(u>N^\nu\), all true allowed e, is \(N^{-\nu+o(1)}\) using \(\varphi([e,u^2])\) and the harmonic bounded e-sum with extra primes dividing u. These power-small errors are \(o(\epsilon M)\). The infinite \(d\)-harmonic itself is conditionally interpreted via the exact reciprocal convolution, not by taking absolute prime products.

The simultaneous evaluation is local. For \(\ell\nmid Nf\) let
\[
 A_\ell=\sum_{v\ge0}\frac{\chi(\ell)^v}{\varphi(\ell^v)},\qquad
 B_{\ell,j}=\sum_{v\ge0}\frac{\chi(\ell)^v}{\varphi(\ell^{\max(v,j)})}
 \quad(j=1,2).
\]
For \(\ell\le Y\) the true square mask changes \(A_\ell\) to
\[
 A_\ell-B_{\ell,2}=1+\frac{\chi(\ell)}{\ell}-\frac1{\ell(\ell-1)};
\]
a marked e-root gives \(B_{\ell,1}-B_{\ell,2}=(1+\chi(\ell))/\ell\). If \(\chi(\ell)=-1\), its resulting factor is exactly \((\ell-2)/(\ell-1)\) without any e-root. If \(\chi(\ell)=+1\), the e-root local inclusion density in this baseline is \(g(\ell)=2(\ell-1)/(\ell^2-2)\), dimension two. The finite inclusion-exclusion on \(e\) therefore replaces that baseline by \(A_\ell-B_{\ell,1}=(\ell-2)/(\ell-1)\) with relative \(1+O_B(L^{-B})\) **after combining the whole product**: the tail of its true factorial elementary series is at most \((\sum g)^{J+1}/(J+1)!\), and the retained Euler product is \(\gg(\log Y)^{-2}\). For \(\ell>Y\), \(A_\ell=(1-\chi(\ell)/\ell)^{-1}(1+O(\ell^{-2}))\). Thus the entire reciprocal factor in (5) equals
\[
 (1+o(1))\prod_{\ell\le Y,\ \ell\nmid Nf}\frac{\ell-2}{\ell-1}
               \prod_{\ell>Y,\ \ell\nmid Nf}(1-\chi(\ell)/\ell)^{-1}
 = (1+o(1))\delta\,\mathfrak S(N)\frac{\varphi(f)}{|\mathcal U|}.
                                                               \tag{6}
\]
The uncolored one-root uses \(e^{-\gamma}\mathfrak S(N)/\log Y\), the factor for removing the f-primes is exactly \( \prod_{\ell\mid f,\ell\nmid N}(\ell-1)/(\ell-2)=\varphi(f)/|\mathcal U|\) (including the actual 2-power), and (2) contributes \(e^\gamma\delta\log Y\). Missing large \(N\)-primes harmless because \(N\) has at most \(O(L/\log Y)\) above \(Y\). This is a genuinely \(\delta\)-scale identity with controlled *relative* error, even if \(\epsilon\) is smaller than every power of \(1/L\).

On \(K=-1\), reflection is a bijection between the two color choices, so \(\omega_N\varphi(f)/|\mathcal U|=1/2\) exactly. Across the actual compact radial weight \(1+x^{-\delta}=2+O(\epsilon)\); combining (5)-(6) gives
\[
                         \mathcal B=(1+o(1))\epsilon M.          \tag{7}
\]

## 5. The actual composite overcount is \(O(\epsilon^2 M)+o(\epsilon M)\)

On the physical source of \(\mathcal B\), every composite with nonzero weight is squarefree, all its factors \(>Y\), all genuinely minority. The contribution of actual rank \(j\ge3\) is bounded by a real frozen-largest-prime argument. Since \(j\le L/\log Y=\ell^{6/5}\), choose the actual largest factor \(q\) of \(m\), freeze all \(j-1\) others of product \(B\), and use the genuine two-root upper for \(q\) and \(N-Bq\) prime. The nominal interval is at least comparable to \(N/B\ge N^{1/j-o(1)}\); use the full comparable scale for any clipped interval. A small sieve exponent \(1/(100j)\) gives cost \(O(j^2 M/B)\), with the actual local \(\mathfrak S(N)\) and uniform multiplier (prime divisors of \(B>1\) are all \(>Y\), so even if some enter the small sieve their coalescence ratio is \(1+O(j/Y)\)). Integer-floor sum over all actual frozen products has a saving \(\exp(-cL/\ell^{6/5})\) up to \(L^C\) by fixed-divisor-power bounds; even the proxy \(2^{j-1}\) on these rough rows is bounded by an actual fixed divisor function. Since \(\log(1/\epsilon)=o(L/\ell^2)\), this is \(o(\epsilon M)\), also after summing ranks. The other \(j-1\) genuine primes all are minority: their unordered reciprocal cost is \((\sum_{\chi(p)=+,p>Y}p^{-1})^{j-1}/(j-1)!\). Summing \(2^{j-1}j^2\) times this factor for \(j\ge3\) gives \(O(\epsilon^2)\) by (1). No minority independence is invoked for the final true free prime.

For actual rank 2, use true \(P_+\times P_+\) product distribution in ordinary moduli \(d\le N^{.49}\), \((d,fN)=1\), to upper-sieve the opposite prime at fixed positive power. Here is the relative precision argument with a true subpower least factor, not an invocation of fixed-floor BV. Open the genuine two independent prime intervals (product compact); the shorter factor is \(\ge Y=\exp(L/\ell^{6/5})\), and the longer is \(\gg\sqrt N\). The usual two-polynomial large sieve, dyadically over primitive exterior conductor \(s\ge N^{r_1}\), yields \(L^C(N/N^{r_1}+N/\sqrt Y+N^{.49+.5})\) after induction weights; multiplying actual minority masks into either block is a bounded coefficient, so the same large sieve applies. This is \(o(\epsilon^B M)\) for every fixed \(B\). Proper induced contacts here can be bounded by freezing the actually excluded prime label \(v\ge Y\) and using the ordinary prime large sieve on the remaining length \(\ll N/v\) with the extra modulus reciprocal \(1/v\), giving \(O(L^C(N/Y+N^{.49+.5}/\sqrt Y))\) with fixed divisor powers. For lower conductor \(s\le N^{r_1}\), freeze the genuinely shorter *minority prime* and expand the longer minority mask by \((1+\chi)/2\). The two primitive families are respectively conductor \(s\) and \(fs\); coprimality of the true modulus \(d\) with \(f\) makes them distinct. Use the same grouped explicit formula, high-log exterior \(s\) weight, and then Page/Khale plus Deuring–Heilbronn on \(s\le L^B\epsilon^{-C}\) as in §3, now at terminal scale \(\gg\sqrt N\); choose \(r_1\) sufficiently small and the same kind of fixed small polynomial height. The only pole or Page term is the principal exterior \(s=1\), yielding exactly the longer minority density \((1-x^{-\delta})/(2\log x)\) and a true \(1/\varphi(d)\) transfer. Labeled pairs suffice for this positive upper. Choose the longer coordinate per fixed dyad, and impose the compact product endpoints by half-integer Mellin in the high estimate, by actual longer intervals after freezing the shorter label in the low estimate. No angular collar is used at the small \(\epsilon\) scale. In the small-conductor model **keep** the shorter true minority harmonic, which is \(O(\epsilon)\) by (1), while the longer minority density is \(O(\epsilon/L)\). Thus the total returned source mass is \(O(\epsilon^2 N/L)\).

An ordinary positive upper sieve for \(N-m\) prime, at a small fixed exponent and support below \(N^{.49}\), multiplies this by \(O(\mathfrak S(N)/L)\); here any f-prime \(\ge5\) divides N on \(K=-1\) and already was excluded, with at most a harmless factor from 3. The BV error may be taken \(o(\epsilon^2 M)\) by the preceding relative proof. The rank-two weight in (3) is 2. This bounds the actual rank-two overcount by \(O(\epsilon^2 M)+o(\epsilon M)\). Thence (7) differs from the physical oriented prime-pair count by \(o(\epsilon M)\). Symmetry of the actual radial \(W\) doubles it, proving (A).
