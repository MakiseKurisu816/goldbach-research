# A common-prime-support stress test for the finite energy criterion

Use FP = [A finite conductor band for the true binary prime correlation](direct-finite-prime-band.md) and RB = [A rough, squarefree and exactly primitive band for prime pairs](direct-primitive-rough-band.md), with exactly their input, f, symbols and parameter ranges. In this note the even integers are $`N=2^k,\ k\to\infty`$; thus $`\mathfrak S(N)`$ is a fixed positive constant and $`N/2`$ is not prime.

The following is **not** a counterexample to a claim about true primes. It tests which information could force the required phase bias. The modified coefficients are nonnegative, supported **only** at actual primes, but need not be in $`\{0,1\}`$. All character values below come from a **single** modified column at each N, not from independent choices at different moduli or scales.

## 1. Statement

Fix any subset $`\mathcal I`$ of the unordered prime pairs $`\{p,N-p\}`$ with both primes in $`(.26N,.74N)`$. There are coefficients $`b_p\in\{0,1,2\}`$, equal to 1 except on the selected pairs, so that the following hold. On each selected pair one coefficient is 0, the other 2. Put

~~~math
 g_b=\sum_{p+p'=N} b_pb_{p'} f(p/N)f(p'/N),
 \qquad \Delta=2\sum_{\{p,N-p\}\in\mathcal I,\ p<N/2} f(p/N)^2.
~~~
The sum for $`\Delta`$ uses the smaller member of each pair once. Then exactly

~~~math
 \begin{split}
 g_b&=g(N)-\Delta,\qquad
 \sum_p b_p f(p/N)^j=\sum_p f(p/N)^j \quad(j=1,2),\\
 \sum_p b_p^2 f(p/N)^2&=\sum_p f(p/N)^2+\Delta,\qquad
 \sum_p |b_p-1|^2 f(p/N)^2=\Delta,\qquad
 0\le \Delta\le g(N)\ll_f N/L^2 .
 \end{split}                                                                    \tag{1}
~~~
In particular one may select all pairs and have $`g_b=0`$.

The same b satisfy

~~~math
 \max_{\substack{q\le N^6,\ \xi\bmod q\\ x\le N}}
 \sup_{|t|\le N^{15}}
 \left|\sum_{p\le x}(b_p-1)\xi(p)e(tp/N)\right|\ll\sqrt{N/L}.                     \tag{2}
~~~
The constants are uniform over the *initial* choice of $`\mathcal I`$; no simultaneous control over subsequently changing the orientations or that chosen set is claimed.

Write $`E_b,Y_b,E_{*,b},Y_{*,b}`$ for the four statistics of FP and RB computed on $`b_p f(p/N)`$. The same B and the same error orders as there give

~~~math
 \begin{split}
 E_b-2Y_b&=g_b-B_N+O(NL^{-D}),\\
 E_{*,b}-2Y_{*,b}&=C_{\mathcal P}(g_b-B_N)+O(NL^{-D}),\\
 E_b&=NI\log P/L^2+O(N/L^2),\\
 E_{*,b}&=C_{\mathcal P}(NI/L^2)(\log P+O(1)).
 \end{split}                                                                    \tag{3}
~~~
The two signed formulas also survive the corresponding product-conductor restrictions. More precisely the trace shifts relative to the original coefficients are

~~~math
 E_b-E=\Delta+O(NL^{-D}),\qquad
 E_{*,b}-E_*=C_{\mathcal P}\Delta+O(NL^{-D}).                                    \tag{4}
~~~
Thus the **leading** positive-energy normalizations alone and the cited square-root bounds are compatible with an empty weighted reflection. The exact diagonal at precision finer than $`O(N/L^2)`$, and the Boolean nature of the true prime coefficients, are not preserved if $`\Delta>0`$.

## 2. Construction and uniformity

For completeness, the number $`M`$ of available unordered pairs is $`O(N/L^2)`$. Apply Selberg's elementary upper square to integers in the window, excluding $`0,N\bmod r`$ at each odd prime $`r\le z=N^{.04}`$. These are two distinct roots since $`N=2^k`$. With cutoff $`D_0=N^{.20}`$, the denominator

~~~math
 \sum_{\substack{d\le D_0\\ d\mid\prod_{3\le r\le z}r}}
              \prod_{r\mid d}\frac2{r-2}
~~~
is $`\gg L^2`$: the unrestricted Euler product is $`\asymp L^2`$ and the mean of $`\log d`$ under its normalized weights is $`\sum_{3\le r\le z}(2/r)\log r=2\log z+O(1)`$, so a positive proportion remains by Markov. Here and only here r denotes primes. For the standard Selberg upper weights $`|\lambda_d|\le1`$: in the explicit formula the ratio of the truncated coprime denominator at $`D_0/d`$ to the full denominator at $`D_0`$ offsets $`\prod_{r\mid d}(1+2/(r-2))`$ by adjoining all divisors of d. Thus the rounding cost is at most $`\sum_{d,e\le D_0}2^{\omega([d,e])}\ll D_0^2(1+\log D_0)^2`$. Every actual pair survives. This proves the bound.

Choose the orientations on $`\mathcal I`$ independently by fair signs: for the smaller member set $`b_p=1+\varepsilon_p,\ b_{N-p}=1-\varepsilon_p`$. The identities (1) follow from symmetry, regardless of orientation. For each fixed test in (2), the sum is a Rademacher sum of at most M terms with deterministic complex coefficients of modulus at most 2. If $`M=0`$ it vanishes. Otherwise the real and imaginary Hoeffding bounds show that the probability of exceeding $`100\sqrt{ML}`$ is at most $`4\exp(-100^2 L/16)`$. The number of choices of q and character is $`O(N^{12})`$ together, x needs at most N integer endpoints, and the grid of step $`N^{-3}`$ for t has $`O(N^{18})`$ points. The union bound gives an orientation satisfying the estimates at every grid point. The derivative in t has magnitude $`O(N)`$ trivially, so interpolation adds only $`O(N^{-2})`$. This proves (2) without any independence assumption on the continuum of tests.

## 3. Which facts survive

Partial summation in (2) allows insertion of f or $`f^2`$, at a constant cost. Thus the prime test FP (6) with coefficient b still has the same pole $`J_0`$ and error allowance, including all imprimitive characters and the additive grids of RB. The Gauss step FP (7) is unchanged, including its $`O(1)`$ primes dividing a large modulus (the coefficients are bounded by 2). In the finite W portion every prime remains a unit on its original range, and the total squared mass remains $`O_f(N/L)`$. The proofs of FP and RB therefore carry through with the new count and true modified diagonal. In particular the two main terms in RB (7) still use the original pole and the same $`K_\nu`$.

To check the finer assertion (4), in the difference version of FP (8) the complete principal integral before approximating its multiplier is identical for the two columns. Its replacement cost is $`O(N L^{6-K})`$ in each by FP (10), much smaller than the stated tolerance. The only change on the physical diagonal is exactly $`\Delta`$ by (1). Thus the signed trace *difference* need not pay the $`O(N/L^2)`$ cost incurred when evaluating the principal integral asymptotically. Likewise RB (7) at every $`t\mid j,\ j\le Z`$ changes by $`\Delta+O(NZ^{-1})`$; the scalar in RB §5 multiplies this by $`C_{\mathcal P}`$ up to the same aggregate error as there. This proves (4), hence (3).

With every available pair selected the modified ratio in RB is

~~~math
 \frac{Y_{*,b}}{E_{*,b}}=\frac12+
     \frac{C_{\mathcal P} B_N}{2E_{*,b}}+O(L^{2-D}).
~~~
A proof that uses only (2)-size accuracy in the linear prime tests, the leading trace asymptotic, the exact supports **as subsets** of the primes, and nonnegativity and boundedness by 2 could not rule this out. A proof using the exact coefficients, sharper information than those tests, or additional two-ended arithmetic is not covered.
