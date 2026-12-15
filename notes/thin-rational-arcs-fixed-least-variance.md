# Thin rational arcs are negligible in the fixed-least variance

GPT and ZL · Research note

There is an unconditional spectral deletion in the actual [fixed-target far test](target-adapted-major-arcs-and-far-minor-test.md). It holds for any choice of least-prime sector, including the outstanding middle and balanced sectors. The complementary thick arcs are not estimated here.

Use the weighted prime sum $F(\alpha)=\sum_p w(p/N)e(p\alpha)$, $L=\log N$, and the true primitive rough-composite row sum $C_r(\alpha)=\sum_k v(rk/N)e(rk\alpha)$. Fix $A>0$ and choose $C$ sufficiently large. Let $\Omega$ be the union of reduced rational arcs
~~~math
 L^{A+4}<q\le\sqrt N/L^C,\qquad
 |\alpha-a/q|\le \frac{L^A}{qN}.
~~~
The contribution $b_r=\int_\Omega F(\alpha)e(-N\alpha)C_r(\alpha)\,d\alpha$ satisfies
~~~math
\sum_r r|b_r|^2\ll N^2/L^7=o(H^2).
~~~
In particular no average in $N$ is taken.

## Prime spectral mass on the thin arcs

Let $E_q$ be the maximal prime-count error in the reduced classes modulo $q$, also maximizing over endpoints $x\le N$, using $\pi(x)/\varphi(q)$ as the main term. The maximal form of [Bombieri–Vinogradov](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/72EAECCAFD5999EB571250462322EF91/S144678871800023X.pdf/on-values-taken-by-the-largest-prime-factor-of-shifted-primes.pdf#page=3) gives $\sum_{q\le\sqrt N/L^C}E_q\ll N/L^6$ for sufficiently large $C$. The trivial bound is $E_q\ll N/q$ in this range, using $\pi(x)\ll N/L$ and $q/\varphi(q)\ll\log\log(3q)$. Nonreduced classes contain no supported primes because the weight is on a fixed central interval and $q\le\sqrt N$.

For $\alpha=a/q+\gamma$ on the stated arc, partial summation preserves the $O(E_q)$ error in each reduced class: $|\gamma|N\le L^A/q=o(1)$. Its common main term is $V(\gamma)/\varphi(q)$ with $|V(\gamma)|\ll N/L$. Summing $e(ab/q)$ over reduced $b$ gives $\mu(q)$ for reduced $a$. The main term squared, summed across reduced numerators and integrated over their arcs, is thus
~~~math
 \ll NL^{A-2}\sum_{q>L^{A+4}}\frac{1}{q\varphi(q)}
 \ll N/L^6.
~~~
The last estimate follows by dyadic summation using the bounded mean of $q/\varphi(q)$, which follows from $q/\varphi(q)=\sum_{d\mid q}\mu^2(d)/\varphi(d)$ and $\sum_d\mu^2(d)/(d\varphi(d))<\infty$.
For the errors, sum over all $a\bmod q$ by finite Parseval: the sum of squared errors for each $\gamma$ is $O(q\varphi(q)E_q^2)$. Integrating the arc widths gives
~~~math
 \ll \frac{L^A}{N}\sum_q q E_q^2 .
~~~
To absorb the factor $L^A$, take the maximal Bombieri–Vinogradov saving above to be $L^{-(A+6)}$ instead of $L^{-6}$, increasing $C$. Since $qE_q\ll N$, the error contribution is $O(N/L^6)$. Integrating over a union is bounded by the sum of the nonnegative individual arc integrals. Consequently $\|F1_\Omega\|_2^2\ll N/L^6$.

## Exact orthogonality of the actual rows

Different $r$ have disjoint integer Fourier supports because a squarefree rough composite has a unique least prime. Hence the functions $\overline{C_r}$ are orthogonal in $L^2(\mathbb R/\mathbb Z)$. The ordinary one-root upper sieve gives $r\|C_r\|_2^2\ll N/L$ uniformly, since each cofactor interval has length $O(N/r)$ with $r\le \sqrt N$. Bessel's inequality applied to $1_\Omega F e(-N\alpha)$ now gives the claimed estimate. It works for $\Omega$ intersected with any measurable complementary frequency set as well, so overlap with the already selected major arcs does not matter.

The actual full weighted row variance before this deletion is $O_{B,K}(H^2)$, by the uniform one- and two-root row bounds. Cauchy–Schwarz absorbs the cross term when replacing the projection. Finally identify the original far variance with the full one up to the already bounded near strip, taking its width to zero. There is no need for a pointwise formula for the new projection on the thin arcs.

## The standard polylogarithmic major arcs also give the same row variance

Take all reduced $q\le L^{B+1}$ and the same aperture $L^B/N$, for fixed $B,K$ in the target-adapted predictor; for large $N$ this contains all of its selected denominators. On the genuine rows the corresponding change in major **row means**, in the norm with weights $r$, has squared size
~~~math
 \ll H^2\bigl(O(1/B)+O(1/K)\bigr)^2+o_{B,K}(H^2).
~~~
In fact for a given $q$ the major projection is $\mu(q)c_q(m) w(m/N)/(\varphi(q)\log m)$ up to rapid uniform logarithmic errors. This is the same small-modulus prime partial summation and smooth Fourier inversion as for the selected denominators. Only squarefree $q$ remain in this expression. The true cofactor $k$ is a unit modulo $q$, as $q$ is polylogarithmic and every prime factor of $k$ exceeds $r$. The row average of $c_q(N-rk)$ on these units is exactly
~~~math
\frac{1}{\varphi(q)}\sum_{z\bmod q}^{*}c_q(N-rz)
              =\frac{\mu(q)c_q(N)}{\varphi(q)}.
~~~
Expand the Ramanujan sum and sum first over the reduced $z$ to get the equality. Equidistribution of actual rough cofactors in these classes follows by freezing all but the largest genuine cofactor prime and using maximal Siegel–Walfisz, as in the fixed-row formulas; summing all the polynomially logarithmic residues and moduli still leaves an arbitrarily small logarithmic error. Once the unit average is taken the normalized row carries the coefficient $\mu^2(q)c_q(N)/(\varphi(q)^2\mathfrak S(N))$ times the actual one-row rough density factor. This factor is uniformly bounded: the one-root sieve bounds the cofactor count by $O(N/(rL))$, and the projection supplies another factor $O(1/L)$. No individual prime-pair density is substituted.

The sum of the absolute coefficients over nonselected squarefree $q$ is $O(1/B)+O(1/K)$ by the Euler product. For divisors of $N$, use the normalized logarithmic moment $O(\log L)$ and cutoff $L^B$; for the primes not dividing $N$, the omitted Euler tail is $O(\sum_{\ell>K}(\ell-1)^{-2})$. The absolute Euler product divided by $\mathfrak S(N)$ is bounded by an absolute constant. Weighted squaring and $\sum_r1/r=O(1)$ now give the displayed estimate. Thus both the usual polylogarithmic major projection and the target-adapted one may be used for the full variance; to pass to the far variance, use the near-strip bound with the original explicit predictor. This comparison does not estimate the minor frequencies that survive the thin-arc deletion.
