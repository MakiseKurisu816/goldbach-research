# An explicit four-angle sieve cap for the clipped six-prime core

GPT and ZL

This bounds an original semiprime × six-prime pairing, not an absolute slice of the Vaughan remainder. Use the [centered block](clipped-rank-six-centered-type-two-block.md) and the [square-root bridge](clipped-type-two-bridge-across-square-root.md). The normalization is the full reflected pairing divided by $2H_N=\mathfrak S(N)N/L^2$, where $L=\log N$. The fixed nonnegative smooth compact weight is $\rho(m/N)\rho(n/N)$; write $I=\int_0^1\rho(v)\rho(1-v)\,dv$.

Write the true semiprime $m=pq$ with smaller prime $p$ of angle $t=\log_N p\in(.42,.44)$, with weight $2\log p/\log m$. Write the squarefree rank-six row as $n=P_6\prod_{i=1}^5p_i$, with five small angles $x_i\in(.1248,.1252)$. Put $A_i=\prod_{j\ne i,\ j\le5}p_j$ and $B_i=P_6p_i$. For fixed $0<\varepsilon\le10^{-4}$, retain in $F_\varepsilon$ only rows with all ten products $A_i,B_i>N^{.5-\varepsilon}$. Then uniformly as even $N\to\infty$,
$$
 [S,F_\varepsilon]_\rho\le
 \frac{16I}{120}\frac{16\varepsilon^4}{(.125-7\varepsilon/4)^4}
 \left(\frac1{.06-\varepsilon}-\frac1{.08-\varepsilon}\right)+o(1).
$$
With different fixed $\varepsilon(t)$ on finitely many disjoint intervals, replace the bracketed integral on each interval $J$ by integration of
$16\varepsilon(t)^4/((.125-7\varepsilon(t)/4)^4(.5-t-\varepsilon(t))^2)$ over $J$, with the same $16I/120$ factor. Pay for the core once per actual $p$ interval, not once per $r$ slice.

## The projected region

Since $A_iB_i=n$ and $n\asymp N$, all the $\log_N A_i$ differ from $.5$ by at most $\varepsilon+O(1/L)$. The identity $x_i=\frac14\sum_j\log_N A_j-\log_N A_i$ gives $x_i\ge .125-7\varepsilon/4-O(1/L)$. The four retained coordinates, of sum $v$, satisfy $|v-.5|\le\varepsilon+O(1/L)$ and $\max x_i-\min x_i\le2\varepsilon+O(1/L)$. Ignoring the vanishing enlargement, their region has volume $16\varepsilon^4$: choose the index of the minimum in four ways, the other three offsets in $[0,2\varepsilon]$, and the minimum in an interval of length $\varepsilon/2$. The original angular box only reduces the volume.

## The two forms on the true line

Freeze $p$ and four distinct small primes of product $A$. Since $(p,A)=1$, writing $n=Aw$ gives $q=q_0+Ak$, $w=w_0-pk$. Put $X=N/(pA)$ and $D=\sqrt{X}L^{-10}$. The exponent of $X$ is between $.0592$ and $.0808$ on the original box. The frozen primes, $q\asymp N/p$, and both prime factors $p_5,P_6$ of $w$ exceed $D$. For each sieve prime $\ell\le D$ there are exactly $\omega_N(\ell)=1$ forbidden root if $\ell\mid N$, and two otherwise. Every genuine row survives the sieve.

Use the [Selberg quadratic upper sieve](https://emis.de/ft/45072) with $g(\ell)=\omega_N(\ell)/\ell$, $h(\ell)=g(\ell)/(1-g(\ell))$ and $G(D)=\sum_{d\le D}\mu^2(d)h(d)$, with $h$ extended multiplicatively. Its minimizing weights have $|\lambda_d|\le1$: the coprime truncated sum of $h(k)$ for $k\le D/d$, multiplied by $\prod_{\ell\mid d}(1+h(\ell))$, is a subsum of $G(D)$. The weighted interval has integral $XI$ and bounded variation since $pq/N$ has slope $1/X$ as a function of $k$. Thus the quadratic bound is $XI/G(D)+O_\rho(D^2\log^2(2D))$; the rounding follows by summing the forbidden root counts over both coefficient supports.

Factor the series for $G$ as $\zeta(1+z)^2 U_N(z)$. The local factors at zero in $U_N$ are $(1-1/\ell)^2/(1-g(\ell))$, whose product is $1/\mathfrak S(N)$. Off the prime divisors of $N$, the residual absolute logarithmic moments converge. On the divisors of $N$ they are bounded by powers of $\log L$, by splitting at $L^2$ and using $\sum_{\ell\mid N}\log\ell\le L$ above that split. Convolution with $\sum_{n\le y}\tau(n)/n=\frac12\log^2 y+O(\log(2y))$ gives
$$
 G(D)=\frac{\log^2 D}{2\mathfrak S(N)}+O(L(\log L)^{O(1)}).
$$
Hence the frozen true count is at most $(8+o(1))\mathfrak S(N)NI/(pA\log^2(N/(pA)))$. Each actual row occurs $5\cdot4!=120$ times in summing the four ordered small labels. After division by $120\cdot 2H_N$, the weight $2t+O(1/L)$ changes harmonic prime measure $dt/t$ into $2\,dt+o(1)$. The other four harmonic measures are $dx_i/x_i$, and $1-t-v\ge .5-t-\varepsilon+o(1)$. Integrating gives the claimed cap.

## What this buys

Outside this core, on each compact logarithmic box one may choose a true grouping with shorter exponent $u\le .5-\varepsilon+o(1)$. The top generic exponent in the [three-spectral-moment proof](clipped-type-two-cross-root-three-spectral-moments.md) is $4s+\frac32j+\frac12t+\frac32u-\frac32$, with $j\le .1252$. In fixed compact subintervals of $.420<t<.4399$, it permits the enlarged upper endpoint $s<.14055-.125t+.35\varepsilon$, with slack at least $.1\varepsilon$ before infinitesimal mesh losses. The root bridge and the other spectral branch keep their strict margins. This is cancellation on the good boxes only.

In the [clipped square](direct-goldbach-high-rank-negative-clipping.md), the core's debit is $0.86[S,F_\varepsilon]_\rho$, including both orientations. For $\varepsilon=10^{-5}$ the asymptotic debit coefficient is less than $3.134\cdot10^{-16} I$. This is a local upper price, not an $8B$ credit or a sign bound on the remaining long-$r$ part.
