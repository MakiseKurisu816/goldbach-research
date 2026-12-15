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
\sum_r r|b_r|^2\ll N^2/L^6=o(H^2).
~~~
In particular no average in $N$ is taken.

## Prime spectral mass on the thin arcs

Let $E_q$ be the maximal prime-count error in the reduced classes modulo $q$, also maximizing over endpoints $x\le N$, using $\pi(x)/\varphi(q)$ as the main term. The maximal form of [Bombieri–Vinogradov](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/72EAECCAFD5999EB571250462322EF91/S144678871800023X.pdf/on-values-taken-by-the-largest-prime-factor-of-shifted-primes.pdf#page=3) gives $\sum_{q\le\sqrt N/L^C}E_q\ll N/L^6$ for sufficiently large $C$. The trivial bound is $E_q\ll N/q$ in this range, using $\pi(x)\ll N/L$ and $q/\varphi(q)\ll\log\log(3q)$. Nonreduced classes contain no supported primes because the weight is on a fixed central interval and $q\le\sqrt N$.

For $\alpha=a/q+\gamma$ on the stated arc, partial summation preserves the $O(E_q)$ error in each reduced class: $|\gamma|N\le L^A/q=o(1)$. Its common main term is $V(\gamma)/\varphi(q)$ with $|V(\gamma)|\ll N/L$. Summing $e(ab/q)$ over reduced $b$ gives $\mu(q)$ for reduced $a$. The main term squared, summed across reduced numerators and integrated over their arcs, is thus
~~~math
 \ll NL^{A-2}\sum_{q>L^{A+4}}\frac{1}{q\varphi(q)}
 \ll N\log L/L^6.
~~~
For the errors, sum over all $a\bmod q$ by finite Parseval: the sum of squared errors for each $\gamma$ is $O(q\varphi(q)E_q^2)$. Integrating the arc widths gives
~~~math
 \ll \frac{L^A}{N}\sum_q q E_q^2 .
~~~
To absorb the factor $L^A$, take the maximal Bombieri–Vinogradov saving above to be $L^{-(A+6)}$ instead of $L^{-6}$, increasing $C$. Since $qE_q\ll N$, the error contribution is $O(N/L^6)$. Integrating over a union is bounded by the sum of the nonnegative individual arc integrals. Consequently $\|F1_\Omega\|_2^2\ll N/L^5$.

## Exact orthogonality of the actual rows

Different $r$ have disjoint integer Fourier supports because a squarefree rough composite has a unique least prime. Hence the functions $\overline{C_r}$ are orthogonal in $L^2(\mathbb R/\mathbb Z)$. The ordinary one-root upper sieve gives $r\|C_r\|_2^2\ll N/L$ uniformly, since each cofactor interval has length $O(N/r)$ with $r\le \sqrt N$. Bessel's inequality applied to $1_\Omega F e(-N\alpha)$ now gives the claimed estimate. It works for $\Omega$ intersected with any measurable complementary frequency set as well, so overlap with the already selected major arcs does not matter.

The actual full weighted row variance before this deletion is $O_{B,K}(H^2)$, by the uniform one- and two-root row bounds. Cauchy–Schwarz absorbs the cross term when replacing the projection. Finally identify the original far variance with the full one up to the already bounded near strip, taking its width to zero. There is no need for a pointwise formula for the new projection on the thin arcs.
