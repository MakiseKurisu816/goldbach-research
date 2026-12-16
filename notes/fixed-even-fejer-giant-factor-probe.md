# The actual giant-factor probe in a smoothed moving grid

**GPT and ZL** · 17 December 2026 · research note

In the [large-prime-modulus signed phase][phase], the cofactor-relative grid on a literal above-square-root factor does not automatically have zero signed contribution. With a triangular frequency mask we identify it as a centered count involving actual primes on the left and a **literal giant divisor** on the right. The cofactor in the resulting probe is an integer with a continuous prime-density weight; it is not asserted to be prime.

## Exact physical reduction

Fix $\epsilon>0$, write $L=\log N$, $Q=N/L^C$, and let $q$ run over primes in $[Q,2Q]$ not dividing $N$, with $W=\sum_q q$. On the left let $P$ be the indicator of true primes coprime to $N$ in $I=[.001N,.999N]$. For each allowed literal prime $r$ in $[\sqrt N,N^{1-\epsilon}]$ fix a coefficient $|a_r|\le1$ and a hard interval $J_r$ for the cofactor contained in $[cV_r,C_1V_r]$, $V_r=N/r$, with products in $I$. Neither the coefficients nor the endpoints need be regular in $r$. Use $B_r(j)=1_{\mathbb P}(j)1_{J_r}(j)$ and $b_r(x)=1_{J_r}(x)/\log x$. Define
$$
 U(n)=\sum_{r\mid n}a_r b_r(n/r),\qquad
 f_U(x)=\sum_r a_r b_r(x/r)/r .
$$
The sum in $U$ uses the actual designated primes, and $f_U$ also keeps those prime labels discrete.

The grid tests $r a/q$ at reduced centers $b/d$ with $d\le L^D$, using the triangular periodic mask of half-width $\Delta_r=L^A/V_r$. The centers are disjoint for each fixed $r$. Let $Z_{\rm mov}$ be the sum of the masked terms
$e(-Na/q)\widehat P(a/q)a_r\widehat B_r(ra/q)$ over $a\ne0\bmod q$, the designated $r$, and the centers, normalized by $W$. Choose $C>4D+10$ and then $A>C+5D+10$. The case $D=0$ means just the center $0$ in the cofactor frequency. Put
$$
 V_D(n)=\sum_{d\le L^D}\frac{\mu(d)c_d(n)}{\varphi(d)},\quad
 U_D(n)=U(n)V_D(n),\quad
 \Gamma=f_P*f_U,\quad f_P(x)=1_I(x)/\log x .
$$
Then, uniformly at fixed even $N$,
$$
 Z_{\rm mov}
   =\sum_m P(m)U_D(N-m)
    -\Gamma(N)\sum_{d\le L^D}\frac{\mu^2(d)c_d(N)}{\varphi(d)^2}
    +o(H), \qquad H=\mathfrak S(N)N/L^2.                       \tag{1}
$$
For $D=0$ the second term is simply $\Gamma(N)$, and this case holds for every fixed $C>0$ with $A>C+4$. At $D=0$ the inherited ordinary major grid in the original frequency costs $o(H)$ within this moving sector; no such overlap assertion is made for general $D$ or for the union with other moving grids.

For the proof, at a fixed center $\theta=b/d$, the Fourier coefficients of the triangle are $e(-\theta j)k(j)$ with
$$
 k(x)=\Delta_r\left(\frac{\sin(\pi\Delta_r x)}{\pi\Delta_r x}\right)^2\ge0,
 \qquad T=\Delta_r^{-1}.
$$
After opening the $a$ sum, including $a=0$ temporarily, the discrete inverse kernel is the sum over $j\equiv x\bmod q$ of $e(-\theta j)k(j)$. Apply it at the cyclic point $x=(N-m)\bar r\bmod q$ to $B_r$. Center the representative $x$ in $[-q/2,q/2]$; every true $j$ in $J_r$ is $O(V_r)$ and $q\gg V_r$ by a fixed power. The noncentral aliases have total $\ell^1_x$ cost $O(T/q)$ times the source mass, by the $T/j^2$ tail, and are negligible in the normalized sum. In the main alias dephase to $e(-\theta x)$ and replace the tested sequence $B_r(j)e(\theta j)$ by $(\mu(d)/\varphi(d))b_r(j)$ via Siegel–Walfisz and Abel summation. The prefix error here is $O_M(V_rL^{-M})$ for every fixed $M$, including arbitrary hard $J_r$ endpoints. Since $k(y)\ll T/(T^2+y^2)$ and $|k'(y)|\ll1/(T^2+y^2)$, summing the prefix variation bound over $x$ costs $O(V_r/T)$ times this prefix error. For example the sum of the suprema over $y=x-j$ with $j\in J_r$ is $O(1+V_r/T)$; the sum of the derivative variation is also $O(V_r/T)$. Finally the discrete mass of $k$ is one and its first absolute moment truncated at $q$ is $O(T\log q)$, so replacing $k*b_r$ by $b_r$ costs $O(T)$ in $\ell^1_x$, using the discrete variation $O(1/L)$ of $b_r$, plus negligible tails. Each residue has $O(L^C)$ possible $m$, and $\sum_r V_r=O(N)$ from the prime harmonic sum on the fixed power band. Thus the logarithmic margins pay all these replacements, even after summing reduced log centers. They do not use prime distribution at modulus $r$.

Sum the reduced numerators: their factor is $\mu(d)c_d(x)/\varphi(d)$, and $c_d(rx)=c_d(x)$ since $(r,d)=1$. Thus the result including zero is the raw phase for $P,U_D$. The zero-mode mass of $U_D$ agrees with the original summed prime-cofactor mass to arbitrary fixed log order in the normalized sum: the center zero uses PNT, and every $d>1$ term has zero mean in complete cofactor periods, with at most polylogarithmic error per $r$ by partial summation. Consequently $Z_{\rm mov}=Z(P,U_D)+o(H)$ with the original convention of omitting $a=0$.

## Calibration on nonzero displacements

At ordinary reduced numerator $u/e$, averaging the cofactor integer over complete periods gives
$$
  \operatorname{mean}_j c_d(j)e(urj/e)=1_{d=e}.
$$
The literal $r$ is a unit at all log denominators. With the small ordinary arc modulation, the continuum is exactly the discrete label sum $f_U$; Euler summation costs only polylogarithmic error per $r$. Thus the ordinary major coefficient of $U_D$ is $\mu(e)/\varphi(e)$ when $e\le L^D$, and zero otherwise. On ordinary minor arcs use arbitrary log savings for the actual left prime transform and the Parseval bound for the bounded log-power right source. Plancherel and Cauchy give arbitrary log-order $\ell^1$ accuracy of the convolution on its $O(N)$ possible displacements, with model $\Gamma(s)\sum_{d\le L^D}\mu^2(d)c_d(s)/\varphi(d)^2$. The zero displacement itself need not be close to this model.

For each $q$, exact additive orthogonality samples the convolution at $N+jq$. In the total over $q$, each nonzero displacement is divisible by at most one such prime. Thus the arbitrary-log $\ell^1$ error suffices to replace all nonzero sampled displacements. The variation of $f_U$ is $O(1/L)$, so $\Gamma''$ as a measure has variation $O(L^{-2})$. Grouping $j$ modulo $d$ and using the trapezoidal bound on spacing $dq$, the full weighted lattice average for $d>1$ has zero integral main and error $O(qL^{4D}L^{-2})$ after summing $d$. For $d=1$ its integral cancels the excluded additive zero; its error is $O(q/L^2)$. The hypothesis on $C$ makes both negligible. Subtract the modeled sample at $j=0$, but retain the true sample there. This proves (1). At $D=0$ the inherited ordinary arcs at nonzero reduced small fractions are disjoint from the moving sector since $r$ is a unit there. On the ordinary arc near zero, Siegel–Walfisz bounds both transforms at nonzero $a/q$ by their continuous decay, whose product has an $a^{-2}$ sum and normalized cost $O(Q/L^2)$. This proves the stated $D=0$ overlap bound.

## An unconditional, broader giant band

An exact log moment gives a partial constraint on (1), not its required sign. Write $\xi=|I|/N=.998$ and $X_0=N/L^2$. The total actual largest-prime log weight beyond $\sqrt N$ is
$$
 \sum_{m\in I\ {\rm prime}}\ 
 \sum_{\substack{r>\sqrt N,\ r\mid N-m\\r\ {\rm prime}}}\frac{\log r}{L^2}
       =(\xi/2+o(1))X_0.                                     \tag{2}
$$
Indeed use $\log n=\sum_{d\mid n}\Lambda(d)$ with the ordinary Bombieri–Vinogradov cutoff $D_0=\sqrt N/L^{B_0}$, $B_0$ sufficiently large. The small-divisor contribution has principal weight $(\#\{m\in I\ {\rm prime}\})L^{-2}\sum_{d\le D_0,(d,N)=1}\Lambda(d)/\varphi(d)$, with harmonic factor $\log D_0+O(\log\log N)$. The high prime powers contribute a power-saving error after the prime-power tail is summed over all integers $n\le N$. To move the lower prime threshold from $D_0$ to $\sqrt N$, the two-form upper bound below on the complementary integer $k$ charges only $O(X_0\log L/L)=o(X_0)$ in log weight, since its angles lie in a collar of width $O(\log L/L)$.

For that upper bound, fix the complementary integer $k$, a unit modulo $N$, and measure the actual prime $r$ on $I/k$. Sieve the other form $N-kr$ to cutoff $(N/k)^{1/4}$ divided by a fixed log power, using the linear upper sieve at ratio two and ordinary prime Bombieri–Vinogradov on the measured $r$ variable (its residue modulo a sieve divisor is $N\bar k$). For $s=\nu k$ in any fixed band bounded away from one this gives the count upper
$$
 (4+o(1))\,\xi\mathfrak S(N)
 \prod_{\substack{\ell\mid k\\\ell\nmid N}}\left(1-\frac1{\ell-1}\right)^{-1}
 \frac{N}{k(1-s)^2 L^2},
$$
plus arbitrary-log errors of scale $N/k$. The factor four is $F(2)=e^\gamma$ times the local sieve product $e^{-\gamma}/\log z$ at the stated $z$. Nonunit $k$ cannot occur on these actual unit-prime rows. The harmonic mean of the extra factor on unit $k$ is $1/\mathfrak S(N)$: expansion over squarefree divisors gives
$(\varphi(N)/N)\prod_{\ell\nmid N}(1+1/[\ell(\ell-2)])$.
This harmonic asymptotic on fixed logarithmic bands follows by absolute convergence of the divisor expansion after harmonic normalization, with uniform unit harmonic sums; the log-collar upper follows from the same positive expansion and Mertens bounds.

For $r>N^{.885}$ one has $k<N^{.115}$, and $\log r\le(1-s)L$. Applying the last upper bound there shows that its log mass is at most $(4\xi\log(1/.885)+o(1))X_0$. Combining with (2),
$$
 \sum_{m\in I\ {\rm prime}}\ 
 \sum_{\substack{\sqrt N<r\le N^{.885},\ r\mid N-m\\r\ {\rm prime}}}
       \frac{\log r}{L^2}
 \ge \bigl((.5+4\log .885)\xi+o(1)\bigr)X_0.
$$
The constant exceeds $.01130$. Since $1/\log k\ge4\log r/L^2$ for $rk\le N$, this gives more than $.0452 X_0$ of true right-probe mass in the extended band. It neither reaches the narrower long factor cutoff $N^{.685}$ of the original rank-two source nor determines its centered signed term. It makes no assertion that the cofactor is prime or that $1+1$ holds.

[phase]: https://github.com/MakiseKurisu816/goldbach-research/blob/242c35969d66c1b81730476b0b1db8ec246ef389/notes/fixed-even-large-prime-jacobi-criterion.md
