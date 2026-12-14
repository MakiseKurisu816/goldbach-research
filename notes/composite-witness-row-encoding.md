# A row-encoding test on two unequal divisor rectangles

This note uses [A nonnegative, bounded-rank composite test and its square-root witness obstruction](composite-square-witness.md) (SC) and the **model** notation of [Past the square-root witness cutoff](composite-witness-beyond-half.md) (SX). It is an explicit separation between two norms. It is not an independent lower estimate exceeding the Goldbach threshold.

## 1. Statements and normalization

Let $`N`$ tend to infinity through even integers, $`L=\log N,\ l=\log L,\ D=N^{1/4}\exp(-L/\sqrt l)`$. Use SC's smooth nonnegative symmetric weight w supported in $`(.26,.74)`$, $`I=\int w>0`$, $`m+n=N`$, $`dm_*=w(m/N)1_{(m,N)=1}`$,

~~~math
 [F,G]=\sum_{m+n=N} w(m/N)F(m)G(n),\quad
 P=1_{\rm prime},\quad g=[P,P],\quad B=\mathfrak S(N) NI/L^2 .
~~~
Here $`A_D`$ is the signed Selberg linear form of SC §2, $`U=A_D(m)A_D(n)`$, $`W(m)=1_{(m,N)=1}A_D(m)^2`$. Take $`Q=\sqrt N`$; $`J=W1_{P^-\le Q}`$ is now W on all composites of the support, zero on primes. The elementary calculation SC (10) gives

~~~math
                      [J,J]=8B+g+o(B).                           \tag{1}
~~~
For T in the following witness space, define $`\mathcal L(T)=\sum dm_*\,U\overline T`$, $`\mathcal V(T)=\sum dm_*\,|T|^2`$, $`\mathcal R=|\mathcal L|^2/\mathcal V`$, and $`\mathcal L_0,\mathcal V_0,\mathcal R_0`$ by replacing these sums by the CRT main terms as in SX §3. Omit zero denominators.

For fixed $`0<\theta\le .03`$, set $`a=1-\theta`$ and use

~~~math
 T=\sum b_{d,e}1_{d\mid m}1_{e\mid n},\qquad
 \begin{cases}
      d,e>1,\quad \mu^2(de)=1,\quad(de,N)=1,\\
      d\le N^a,\ e\le\sqrt N\qquad\text{or}\qquad
      e\le N^a,\ d\le\sqrt N .
 \end{cases}                                                     \tag{2}
~~~
Every witness is supported on actual pairs of composites for sufficiently large N. The **model** satisfies

~~~math
          \sup_T\mathcal R_0(T)/B\le 8-4\theta/(1-\theta)+o(1).    \tag{3}
~~~
In contrast there are **actual** T with

~~~math
 \begin{split}
 8+g/B-128\big(-\theta-\log(1-\theta)\big)-o_\theta(1)
      &\ \le\ \mathcal R(T)/B\ \le\ 8+g/B+o(1),\\
 \mathcal L(T)&=\mathcal V(T)=\mathcal R(T),\\
 |\mathcal L_0(T)|+\mathcal V_0(T)&\ll_{A,\theta} N L^{-A}
                           \qquad\text{for every fixed A}.          \tag{4}
 \end{split}
~~~
At $`\theta=.03`$, the model ceiling is less than $`7.877`$ eventually whereas $`\mathcal R(T)>7.941 B`$ eventually, using only $`g\ge0`$. There is no assertion that $`\mathcal R(T)>8B`$. The witness is chosen using actual rows of the line: neither its coefficients nor its true norm can be estimated by pretending those rows were independently resampled. In fact the construction uses only indices with

~~~math
                   N\exp(L/\sqrt l)<de\le N^{1.5-\theta}.          \tag{5}
~~~
Thus it does not contradict an estimate restricted to $`de\le N`$; the lower endpoint is $`N^{1+o(1)}`$, **not** a claim that the entire support is under $`N^{1+\epsilon}`$ for each fixed $`\epsilon>0`$.

For (3), in the independent Bernoulli space use

~~~math
      R_1=A_D-A_{\sqrt N},\qquad R_2=A_{\sqrt N}-A_{N^a}.
~~~
The orthogonal tensor terms $`R_1\otimes R_1,\ R_1\otimes R_2,\ R_2\otimes R_1`$ account for the entire independent inner product of U against (2). This follows by the one-leg orthogonality in SC §2: the omitted product $`R_2\otimes R_2`$ is perpendicular on the smaller index, while $`A_{N^a}`$ is perpendicular on either. As in SX (5) the independent zero of the remaining terms against T becomes $`o(\mathfrak S/L)\|T\|_\nu`$ in the conditioned law $`\nu`$, uniformly in T. Apply Cauchy to the three displayed products **as a sum**, bounding the conditioned squared norm by the independent one divided by the probability of no common hit. Their independent squared norm in units $`(\mathfrak S/L)^2`$ is
$`2^2+2\cdot2(2-1/a)+o(1)`$. This gives (3) after the CRT normalization.

## 2. The large-prime tail

An admissible small divisor of a composite m will mean $`u\mid m`$ with $`N^\theta\le u\le\sqrt m`$. If there is none, consider the largest prime factor. When it exceeds $`\sqrt m`$, its complement must be $`<N^\theta`$. Otherwise all prime factors must be $`<N^\theta`$; multiply the prime factors successively until the product first reaches $`N^\theta`$. It is then below $`N^{2\theta}<\sqrt m`$, a contradiction. Thus every missing composite has the form

~~~math
                      m=a_0 p,\quad 1<a_0<N^\theta,\quad p\text{ prime}. 
~~~
The large p is unique for sufficiently large N. Let H be W restricted to this form. We claim

~~~math
                 [H,W]\le (64(-\theta-\log(1-\theta))+o(1))B .     \tag{6}
~~~

First evaluate the Selberg form on the small cofactor. With $`g_p=1/(p-1),h_p=1/(p-2)`$ as in SC, for squarefree $`d\le N^\theta`$ with $`(d,N)=1`$, the defining truncated sum in $`\lambda_d(D)`$ has expansion

~~~math
 \sum_{\substack{k\le D/d\\(k,dN)=1}}\mu^2(k)h_k
   =\frac{g_d}{\mathfrak S h_d}
       \left(\log(D/d)+\gamma_E+\sum_{p\mid dN}\frac{\log p}{p-1}\right)
          +O\big((D/d)^{-1/4}N^{o(1)}\big).                         \tag{7}
~~~
Indeed factor out $`\zeta(1+s)`$ as in SC (6), excluding also the primes of d. The remaining product at zero is $`g_d/(\mathfrak S h_d)`$; its logarithmic derivative there is the displayed prime sum, since the two derivatives at every allowed prime cancel. The absolute coefficient moment of order $`1/4`$ is $`N^{o(1)}`$, uniformly for $`dN\le N^2`$: the allowed primes give a convergent product, the forbidden primes cost $`\exp(O(\sum_{p\mid dN}p^{-3/4}))=N^{o(1)}`$. The harmonic expansion with $`O(1/x)`$ remainder gives (7), bounding its extended tail with $`\log t\ll t^{1/4}`$ for $`t\ge1`$.

Since $`p>D`$, $`A_D(m)=A_D(a_0)`$. Substituting (7) and summing over the divisors of $`a_0`$ gives, on $`(a_0,N)=1`$,

~~~math
 A_D(a_0)=
 \frac{1_{a_0=r^j,\ j\ge1}\log r}{\mathfrak S G(D)}
                      \left(1-\frac1{r-1}\right)+O(N^{-.05}),       \tag{8}
~~~
where r denotes a prime on the power branch and the main term is read as zero otherwise. The constant terms vanish, $`\sum_{d\mid a_0}\mu(d)\log(1/d)=\Lambda(a_0)`$, and the remaining prime sum survives with a minus sign only on a prime power. The exponent in (7) has room since $`(.25-.03)/4=.055`$. The error, even on opening both forms on the line and allowing divisor multiplicities, contributes $`o(B)`$ in (6).

**Power and short-prime pollution.** Uniformly for $`a_0=r^j<N^\theta`$, $`(a_0,N)=1`$, the sum over large p of $`w(a_0p/N)W(N-a_0p)`$ is bounded by

~~~math
                    \ll_w \frac{N}{a_0G(D)}+O_w(D^2 L^C).
~~~
Enlarge p to all positive integers and drop coprimality on the other endpoint by positivity, retaining $`A_D^2`$. In its square expansion a modulus k with $`r\mid k`$ is impossible since $`(k,N)=1`$. Otherwise the density is $`1/k`$. Thus the main average is that of $`A_D^2`$ with independent prime success rates $`1/s`$ for primes $`s\nmid N`$ and rate zero at r. This law is dominated by an absolute constant times the SC one-leg law: at $`s\ne r`$ the larger likelihood ratio is $`(s-1)^2/(s(s-2))`$, with bounded product, and at r the cost is at most 2. This proves the bound by (4) of SC and ordinary rounding.

Fix a sufficiently large constant C₀. The terms $`j\ge2`$ and those with $`j=1,r\le L^{C_0}`$ contribute $`o(B)`$ by (8), since

~~~math
       \sum_{r,\ j\ge2}\frac{\log^2r}{r^j}=O(1),\qquad
       \sum_{r\le L^{C_0}}\frac{\log^2r}{r}\ll_{C_0}l^2,
       \qquad D^2 N^\theta L^C\ll N^{.54}.
~~~
In particular no unproved progression bound at scale $`\sqrt{N/a_0}`$ for each individual cofactor is invoked.

**The remaining two-prime convolution.** Use $`L^{C_0}<r<N^\theta`$ and replace the squared first factor by $`(\log r)^2/(\mathfrak S G(D))^2`$ for an upper bound, apart from the errors already paid. The weights are bounded. Open $`A_D(N-rp)^2`$ at $`k\le D^2`$ as in SC §3. Nonunit original rows may be included for an upper bound before the expansion. The residue $`N\bmod k`$ is a unit. In the principal count divided by $`\varphi(k)`$ the product $`rp`$ must be a unit. The p slot is automatically a unit; restoring the terms with $`r\mid k`$ costs $`O(N L^{C-C_0})`$, since the count of these products at that k is $`\ll\sum_{r\mid k,r>L^{C_0}}N/r`$, and $`\sum_{k\le D^2}\tau_3(k)/\varphi(k)\ll L^C`$.

For the nonprincipal error repeat the two-leg large-sieve proof of SC (9). On each dyad $`UV\asymp N`$, now $`\min(U,V)\gg L^{C_0}`$. When grouping the conductor c by $`k=hc`$, the coprimality with h must be put into each group coefficient; it is fixed during the large-sieve step. At small conductor the **long** prime p alone suffices for Siegel–Walfisz, since $`p\gg N^{.97}`$; the other sum can be bounded absolutely. At larger conductor $`c\asymp T`$, the three terms apart from the $`1/\varphi(h)`$ and log factors are $`N/T+N/\sqrt{\min(U,V)}+\sqrt N T`$. Choose the low-conductor cutoff and $`C_0`$ sufficiently large for the fixed saving $`o(B)`$, including the Cauchy cost of $`\tau_3(k)`$. This proves the required replacement of the progression by its principal model. There is no factor $`1/2`$ here.

By the prime number theorem and partial summation the result is bounded by

~~~math
 \frac{NI}{(\mathfrak S G(D))^2G(D)}
   \sum_{L^{C_0}<r<N^\theta,\ r\ {\rm prime}}
                           \frac{\log^2 r}{r\log(N/r)}+o(B).
~~~
Replacing $`\log(Ny/r)`$ by $`\log(N/r)`$ costs a uniform relative $`O(1/L)`$. The prime sum is $`L\int_0^\theta t/(1-t)\,dt+o(L)`$; use $`G(D)\sim L/(4\mathfrak S)`$. This proves (6).

## 3. Repeated primes and near-equal divisors

**Repeated primes.** Rows with either arm not squarefree cost $`o(B)`$ in the full nonnegative mass $`\sum dm_* U^2`$. For $`p>L^{C_1}`$, the integer count with $`p^2\mid m`$ for any such p is $`\ll N/L^{C_1}`$; Cauchy and fixed divisor moments apply as $`A_D`$ is bounded by the divisor function. For $`p\le L^{C_1},p\nmid N`$, impose $`p^2\mid m`$ in SC (7)'s calculation. This costs a factor $`1/p`$ relative to the congruence $`p\mid m`$ in the main term, even if the monomial already includes p, since all its divisors are squarefree. The incompatible case $`p\mid n`$ still contributes zero. The sum of main terms is $`\ll B\sum_{p\le L^{C_1}}\pi_p(D)/p=o(B)`$, summing only primes not dividing N, by SC (5)–(6). The total rounding is $`O(D^4\tau(N)L^{C_1})=o(B)`$. The other arm is identical.

**Near equality.** We may discard all rows with a pair of admissible divisors $`u\mid m,v\mid n`$ satisfying

~~~math
                        |\log(u/v)|\le 2L/\sqrt l.                \tag{9}
~~~
Their weighted cost in $`\sum dm_*U^2`$ is $`o_\theta(B)`$. Here is a proof with the order of limits explicit. Fix $`0<\delta<\min(\theta,.01)`$. Removing rows having a prime at most $`N^\delta`$ on either arm costs at most $`(\Xi_\delta+o_\delta(1))B`$ by SC §4 applied to the **full** square. On the remaining rows $`|U|^2`$ is bounded by a constant depending only on $`\delta`$. It suffices now to count rough integers.

We use two elementary upper estimates. For an interval of length $`X_0\ge N^\beta`$ with fixed $`\beta>0`$, the number avoiding two root classes at every prime $`p\le N^\delta`$, one class instead at $`p\mid N`$, is $`\ll_{\beta,\delta}\mathfrak S X_0/L^2`$. The analogous one-root bound is $`O_{\beta,\delta}(X_0/L)`$. For a direct verification sieve only to $`z=N^{\min(\beta,\delta)/1000}`$ with a Selberg square through $`D_0=N^{\beta/5}`$. The rates are $`g_p'=\#\text{roots}/p<1`$, with $`2\mid N`$. In the unrestricted sum of squarefree products with weights $`g_p'/(1-g_p')`$, the expected logarithm of the product is $`\sum_{p\le z}g_p'\log p\le2\log z+O(1)`$, so the cutoff retains at least half the total. Diagonalization as in SC §2 gives cost at most twice the product survival. This is $`O_{\beta,\delta}(\mathfrak S/L^2)`$ in the two-root case by Mertens and $`O_{\beta,\delta}(1/L)`$ in the one-root case. Rounding costs $`O(D_0^2 N^{o(1)})`$ by the number of root classes on least common multiples. In particular the reciprocal mass of rough integers in $`[N^\theta,\sqrt N]`$ in any interval of logarithmic length b is $`\ll_{\theta,\delta}(1+b)/L`$, by covering with dyads.

Fix $`0<\lambda<.05`$. If $`u,v\le N^{.5-\lambda}`$, then $`(u,v)=1`$ by the true coprimality with N. On the progression $`m=0\bmod u,\ m=N\bmod v`$, the length in the new variable is $`\asymp N/(uv)\gg N^{2\lambda}`$. Since both divisors are rough through $`N^\delta`$, the step is a unit at the sieve primes, with precisely the indicated two-root pattern for m and n. Thus the count for fixed u,v is
$`\ll_{\lambda,\delta}\mathfrak S N/(uvL^2)`$. Condition (9) confines the v reciprocal sum at fixed u to $`O_{\theta,\delta}(1/\sqrt l+1/L)`$, and u has bounded reciprocal sum. This part is $`o_{\theta,\lambda,\delta}(B)`$ after paying the fixed weights.

If $`u>N^{.5-\lambda}`$, fix only u and apply the two-root bound to $`m/u`$ and $`N-m`$ at length $`\gg \sqrt N`$, ignoring v. The reciprocal u sum is $`O_{\theta,\delta}(\lambda+1/L)`$; the case of v at the top is identical. Hence the upper limit of the total loss divided by B is at most $`\Xi_\delta+C_{\theta,\delta}\lambda`$. Let $`\lambda\downarrow0`$ and then $`\delta\downarrow0`$. This proves the stated negligible cost of (9).

## 4. Unique decoding, true mass and tiny model cost

On each remaining ordered pair of composites choose the least admissible divisor of each arm, denoted u,v. If $`v>u`$, assign the two divisor indices $`d=m/u,\ e=v`$. Otherwise take $`d=u,\ e=n/v`$. Equality was discarded in (9). The selected indices satisfy (2), since both endpoints are squarefree and have gcd one, and the quotient by the admissible divisor is at most $`N^{1-\theta}`$. They also satisfy (5): in the first case $`de=m v/u`$, in the second $`de=n u/v`$, and each endpoint exceeds $`.26N`$.

For fixed indices there is **at most one** integer m in the support of w with $`d\mid m,\ e\mid N-m`$: their conditions form a single progression of spacing $`de>N`$, whereas the support interval has length $`<.48N`$. Thus no two selected rows have the same ordered indices, and no unselected row can receive a selected term. Set $`b_{d,e}=U`$ on the assigned indices of each retained row, zero elsewhere. Then T equals U exactly on the retained rows and vanishes elsewhere on the weighted line. In particular its quotient is its squared norm there. Equations (1), (6), (9) and the repeated-prime bound give the asserted lower and upper estimates by charging each missing arm through (6). This is a construction of the coefficients by true row selection, not a deduction of the joint mass from independently predicted counts.

For the model, if $`I_{d,e}`$ denotes one monomial, its independent probability is $`g_d g_e\le\exp(O(L/l))/(de)`$. Conditional on that monomial in the **independent** two-arm model,

~~~math
  \mathbb E_i\left[\sum_{d',e'\ {\rm selected}} I_{d',e'}
                  \,\middle|\, I_{d,e}=1\right]
   \le 2^{\omega(de)}
          \prod_{\substack{p\le N^2\\p\nmid N}}(1+g_p)^2
   \le \exp(O(L/l)).
~~~
Indeed enlarge the sum to all squarefree pairs of divisors of the two random prime sets. The two arms have independent local successes and each forced prime has been counted at most once among the forced variables. There are at most N selected monomials, with coefficients bounded by $`\tau(m)\tau(n)\le\exp(O(L/l))`$. By (5), the independent second moment is at most $`\exp(-L/\sqrt l+O(L/l))`$. Conditioning on no simultaneous hits costs only an absolute factor. The assertion for $`\mathcal V_0`$ follows; that for $`\mathcal L_0`$ follows by Cauchy and the SC full-square main value.

This proves (4). Explicitly the upper limit of the **lost** true mass in units B at fixed $`\theta`$ is at most $`128(-\theta-\log(1-\theta))`$, tending to zero as $`\theta\downarrow0`$ after N. This separation does not place the missing arithmetic gain on the right side of the Goldbach threshold: replacing (1) by a positive lower bound strictly above 8 in units of B would require new information.
