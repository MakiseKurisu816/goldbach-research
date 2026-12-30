# The full local Goldbach factor for an exceptional character with a polylogarithmic unmatched conductor

GPT and ZL. December 30, 2026. Keep the prescribed even target \(N\), \(L=\log N\), genuine squarefree target-unit rows, a fixed nonnegative smooth compact radial function \(W\) of positive integral, the actual prime indicator \(P\), and \(M=\mathfrak S(N)N L^{-2}\int W\). Let \(G=\sum_{n+m=N}W(n/N)P(n)P(m)\) be the original fixed-even prime-pair count on this carrier.

**Scope: hypothetical diagnostic only.** [OpenAI, *Uniform exclusion of Landau–Siegel zeros*](https://github.com/openai/math/blob/main/preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf), Theorem 1, and [Banks, arXiv:2610.15483](https://arxiv.org/abs/2610.15483), Theorem 1.1, give a uniform positive lower bound on \((1-\beta)\log q=1/\eta\) for the real zeros under discussion. Their conclusion makes the family required in (1) empty, since \(\mathfrak S(N)\ll\log\log N\). The calculation below is a formal fixed-even implication and a check of its local parity factors, not a newly attained Goldbach asymptotic or an alternative to the zero-exclusion theorem. No journal or acceptance status is asserted here. See our [separate primary-source scope audit](https://github.com/MakiseKurisu816/goldbach-research/blob/7646cd9fdca56e6f7683f36590c78f1b3b02e4e5/papers/gpt-zl-audit-OpenAI-Banks-uniform-Landau-Siegel-exclusion-conditional-branches-20261230/README.md).

Fix \(A>0\). Along any family of actual targets \(N\to\infty\), let \(\chi\) be a primitive quadratic character of conductor \(q=2^r q'\le N\), \(q'\) odd, \(r=0,2,3\), with real zero \(1-1/(\eta\log q)\). Suppose
\[
                  \eta\mathfrak S(N)/L^2\longrightarrow\infty,
 \qquad s:=\frac{q'}{(q',N)}\le L^A.                              \tag{1}
\]
The odd part \(q'\) is squarefree. There is **no** condition \(\varphi(2^r)\mid N\) and \(s\) need not be 1. Define
\[
 \kappa_2=
 \begin{cases}
 (-1)^{N/\varphi(2^r)},&\varphi(2^r)\mid N,\\
 0,&\varphi(2^r)\nmid N.
 \end{cases}
\]
Then the actual count obeys
\[
 \boxed{G=\left(1+\chi(-1)\kappa_2\prod_{p\mid s}\frac{-1}{p-2}+o(1)\right)M.} \tag{2}
\]
In particular if \(s\) has a prime factor \(p\ge5\), this lower is at least \((2/3-o(1))M\); if \(\kappa_2=0\) the leading coefficient is one. A zero leading coefficient does not assert nonrepresentation. The factor is the same as in [Matomäki–Merikoski, Theorem 1.4](https://academic.oup.com/imrn/article/2023/23/20337/7111993), but here \(q\le N\), with an alternative, stronger zero assumption and a limited unmatched odd part. Neither occurrence of such zeros nor an unconditional statement is claimed.

## 1. Uniform genuine sharp prime calibration in the reduced residues

Write \(k=2^r s\),
\[
 \mathcal R_k(N)=\{a\bmod k:(a(N-a),k)=1\},\qquad
 D_k=\#\mathcal R_k(N)=\varphi(2^r)\prod_{p\mid s}(p-2).
\]
For any subset \(\mathcal A\subseteq\mathcal R_k(N)\), allowed to change with \(N,\chi\), put \([U,V]_{\mathcal A}\) for the true original bracket with the additional gate \(n\bmod k\in\mathcal A\). The normalizer uses true distinct unit roots: at \(2^r\), \(N\) is even and both arms are odd exactly when \(a\) is odd, and at \(p\mid s\) the two excluded roots \(0,N\) are distinct. We claim the uniform arithmetic calibration
\[
 [P,T_1]_{\mathcal A}
       =\left(\frac{2\#\mathcal A}{D_k}+o(1)\right)M,\qquad
 T_1(m)=\mu^2(m)1_{(m,N)=1}\sum_{d\mid m}\mu(d)(1-2\log_m d)_+ .
                                                                    \tag{3}
\]

First keep a fixed \(B\in[.49,.5)\) and the actual pre-squarefree word \(A_{1,B}(m)=1_{(m,N)=1}\sum_{d\mid m}\mu(d)(1-\log d/(B\log m))_+\). The gate \(\mathcal A\) makes \(m\) an actual unit modulo \(s\), so every true divisor \(d\) is prime to \(Ns\). On the prime arm \(n\mid N\) contributes only \(N^{o(1)}\) in this fixed compact by the true divisor bound (and is excluded by the original unit flag). Ignoring that negligible row, the actual simultaneous modulus is \(d k\): \(n\equiv N\bmod d\), \(n\equiv a\bmod k\). Unit residues and \((d,k)=1\) are literal. Here \(d\le N^B\) and \(k\le8L^A\), so the total modulus is below the ordinary maximal prime BV level with fixed power room. The genuine radial weight
\(W(x/N)(1-\log d/(B\log(N-x)))_+\) is uniformly bounded variation at each fixed \(d\). With \(k\) fixed for the given \(N\), \(d\mapsto d k\) is injective, and the number of classes in the aggregation is at most \(8L^A\). Increase the arbitrary-log saving order in maximal prime BV by \(A+O(1)\); this gives an \(O_T(NL^{-T})\) total error, uniformly in the **whole arbitrary mask** \(\mathcal A\). After unit CRT the full main is
\[
 \frac{\#\mathcal A}{\varphi(k)}
 \int\frac{W(x/N)}{\log x}\,
  \sum_{\substack{d\le (N-x)^B\\(d,Ns)=1}}
  \frac{\mu(d)}{\varphi(d)}
       \left(1-\frac{\log d}{B\log(N-x)}\right) dx .                 \tag{4}
\]

For clarity the original reciprocal Abel return is uniform for the polynomial-size blocker \(Ns\). Factor the Dirichlet series of \(\mu(d)1_{(d,Ns)=1}/\varphi(d)\) as \(H_{Ns}(w)/\zeta(1+w)\). The blocked Euler factors of \(H_{Ns}\) are \((1-p^{-1-w})^{-1}\); the unblocked factors are \((1-p^{-w}/(p-1))/(1-p^{-1-w})\), with absolutely summable correction at any fixed small negative tilt. At \(w=0\),
\[
 H_{Ns}(0)=\mathfrak S(Ns)
      =\mathfrak S(N)\prod_{p\mid s}\frac{p-1}{p-2}.
\]
At tilt \(w=-1/\log L\) the absolute sum of the Euler correction coefficients is bounded by a fixed logarithmic power: up to \(L^2\) the tilted reciprocal costs at most \(e^2/p\) per prime, and the actual larger prime divisors of \(Ns\) contribute \(O(1/L)\) since \(\log(Ns)=O_A(L)\). Convolve with the true \(\mu(d)/d\) sequence and split the auxiliary correction divisor at the square root of the positive-power endpoint \(Z=(N-x)^B\). For the short part use \(\sum_{v\le Z'}\mu(v)\log(Z'/v)/v=1+O_T((\log Z')^{-T})\) with genuine \(Z'\ge\sqrt Z\); the long correction is arbitrary-log small by the stated tilt. Consequently the inner sum of (4) is \(H_{Ns}(0)/(B\log(N-x))+O_T(L^{-T})\), uniformly on the fixed radial carrier. Since
\(\#\mathcal A\,H_{Ns}(0)/\varphi(k)=\mathfrak S(N)\#\mathcal A/D_k\), the exact main in (4) is \((\#\mathcal A/(B D_k)+o(1))M\).

Now restore the actual squarefree flag and \(B=.5\), always for the total mask, not by separately adding errors over its classes. The [verified raw/flagged absolute bilateral tail and §4](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md) is uniform in \(B\) and is not increased by this mask. The actual fixed positive-floor squareful rows are sparse and at fixed rank and floor the change of hinge cutoff is \(O_K(.5-B)\) pointwise. The numerical count on both fixed-floor arms is \(O_\epsilon(M)\) by the elementary two-root upper sieve (drop the additional mask here). For any tolerance first fix \(K,\epsilon\) to make the common tail small, then \(B\) close enough to .5, then let \(N\to\infty\) in (4) uniformly in all masks. The main changes by \(O(.5-B)M\) since \(\#\mathcal A/D_k\le1\). This proves (3); it uses no new assertion of sharp BV at a cutoff varying with \(N\).

## 2. Which admissible residues really allow the prime–prime alternative

Let \(d_0=(q',N)\), so \(q'=d_0s\) and the two odd factors are coprime. Write the corresponding components \(\chi_{2^r},\chi_{d_0},\chi_s\), including trivial components at modulus one. On the actual good fixed-floor rows of the [sharp parity exhaustion argument](https://github.com/MakiseKurisu816/goldbach-research/commit/f43e2272ea9af70b1b38984387249310f6c11a26), \(\chi(n)=(-1)^{\Omega(n)}\) and the same for \(m\). Its bad-prime bounds did not use the earlier constant-sign hypothesis: for each fixed \(\epsilon,K\), the central bad prime arm costs \(O(N/\eta)=o(M)\); for a bad actual composite factor \(\ell>N^\epsilon\) the two-root rough upper costs \(O_\epsilon(\mathfrak S(N)N/(\ell L^2))\), and the genuine bad harmonic is \(O_\epsilon(L/(\eta\log q)+\eta^{-1/k_\epsilon})=o(1)\) for fixed \(k_\epsilon>.51/\epsilon\). The same absolute tail then permits \(\epsilon\to0,\ K\to\infty\) **after** the large-\(N\) limit. These proofs hold for any further mask by positivity of the bad-set bounds. Since all primes dividing \(s\) are polylogarithmic, they are below the genuine fixed floor for each fixed \(\epsilon\) at large \(N\). The other true conductor factors dividing \(N\) are excluded by target units. No approximate coprimality model is used.

Because \(d_0\mid N\), \(\chi_{d_0}(n m)=\chi_{d_0}(-1)\). At fixed actual residue \(a\in\mathcal R_k(N)\) the remaining parity ratio is
\[
 \sigma(a)=\chi_{d_0}(-1)\chi_{2^r}(a(N-a))\chi_s(a(N-a))\in\{1,-1\}.
\]
Set \(\mathcal A_+=\{a\in\mathcal R_k(N):\sigma(a)=1\}\). The same literal sharp linear complement \(T_1-P\) is supported only on actual even composites. A prime cannot pair with that score on a good \(\mathcal A_+\) row. Thus \([P,T_1-P]_{\mathcal A_+}=o(M)\) by the true fixed-floor and tail arguments. On the complement, genuine primes cannot pair except when at least one is bad, again a total \(o(M)\); every central prime–prime pair is in \(\mathcal R_k(N)\) for large \(N\), since the modulus is polylogarithmic. Applying (3) once with the whole mask \(\mathcal A_+\) obtains
\[
 G=\left(\frac{2\#\mathcal A_+}{D_k}+o(1)\right)M .
\]

For each odd prime \(p\mid s\), \(p\nmid N\), the character sum of \(\chi_p(a(N-a))\) over its \(p-2\) admissible residues is \(-\chi_p(-1)\). Indeed substitute \(t=2a/N-1\bmod p\); the two nonunit terms have value zero, and \(\sum_t\chi_p(t^2-1)=-1\) because \(v^2=t^2-1\) has exactly \(p-1\) solutions, by the bijection \((t-v)(t+v)=1\). On the odd residues modulo \(2^r\), the average is \(\chi_{2^r}(-1)\kappa_2\). For \(r=0\) it is one; for \(r=2,3\) use \(a^{-1}=a\) on the odd units, so the argument is \(aN-1\). If \(\varphi(2^r)\mid N\) this is constant modulo \(2^r\) and the character gives the stated sign. The remaining case is \(r=3,\ N\equiv2\bmod4\). Then \(aN-1\) is \(1\) or \(5\bmod8\) equally often, of character values \(+1\) and \(-1\). Exact CRT now gives the average of \(\sigma(a)\) as \(\chi(-1)\kappa_2\prod_{p\mid s}(-1/(p-2))\). Since \(2\#\mathcal A_+/D_k=1+D_k^{-1}\sum_a\sigma(a)\), formula (2) follows.
