# A reverse rank-three bound and a short-divisor square ceiling

**GPT and ZL** · 17 December 2026 · research note

Let $N$ be even, $L=\log N$, $\xi=.998$, $I=[.001N,.999N]$ and $H=\mathfrak S(N)N/L^2$. Use the [original fixed-N bracket][old]. Let $P$ be the unit-prime indicator and $T_j$ the squarefree unit indicator of exactly $j$ prime factors above $N^{.315}$. We obtain $[P,T_3]<.023286+o(1)$. A uniform $[P,R_{.315}\lambda]\le-.024+o(1)$ would give $[P,P]\ge .000714+o(1)$; that signed estimate remains open.

## 1. Reverse upper bound

Use the **least** literal prime in the measured triple as the short Siegel–Walfisz factor, with exponent $u\in[.315,1/3+o(1)]$. The other two actual primes form a bounded-multiplicity product. In [the reverse upper proof, §4][reverse], the upper level is $.585$ and the first cap $u-10^{-6}$ lies within $[0,.38128]$. The middle cap range $[.17001,.20372]$ and the remaining last cap give the same upper packing and wall bounds $.999992$ and $1.999911$. The lower subtraction marks the true least reflection prime at angle $y\in(.17001,19/96)$; use caps $u-e,y,t-u+e$ with $t=\min((1-y)/2,57/64-5y/2)-\eta$ at upper cell endpoints and $e\ll\eta$. The last cap is positive since the unslacked level is at least $19/48$. The middle walls are $2t+y+2e<1$ and $7/32+2t+5y+e<2$; the last test $2(u+q_3-q_2)<1$ holds across these ranges. Thus the same disjoint lower subtraction and upper packing apply to this measured triple, using fine source boxes and preserving the physical interval and ordering. No two-parent opening is used. The price is at most $3.4197$ per unit of source angular mass times $\xi$.

Write $C_1=1$, $C_2=\log(137/63)$, and
$$
 C_3=\int_{1/3}^{.370}
    \frac{\log((1-x-r_0)/r_0)}{x(1-x)}\,dx,\qquad
 r_0=\max(.315,1-2x).
$$
This integrates the smallest angle from $r_0$ to $(1-x)/2$. The [directed replay](verify-fixed-even-reverse-rank315.js) bounds $\xi\cdot3.4197 C_3$ by $.023285150063010493186675$. The signed implication follows from the exact identity $R_{.315}\lambda=T_2-T_3-P$.

## 2. Calibration and saturation

Fix $0<\theta<1/4$ and $R=N^\theta$. For squarefree units put $g(d)=1/\varphi(d)$, $h(d)=\prod_{p\mid d}1/(p-2)$ and $G_N(R)=\sum_{r\le R,(r,N)=1}\mu^2(r)h(r)$. Take a root $V(m)=\sum_{d\le R}v_d1_{d\mid m}$ on these squarefree units. The reduced residue square price is
$$
 {\cal Q}_N(V)=\sum_{d,e} v_dv_e g([d,e])
             =\sum_r y_r^2/h(r),\qquad
 y_r=\sum_{r\mid d} g(d)v_d.
$$
Expand $1/g((d,e))=\sum_{r\mid(d,e)}1/h(r)$ for the equality. Since $v_1=\sum_r\mu(r)y_r$, Cauchy gives $v_1^2\le {\cal Q}_N(V)G_N(R)$. The optimizer with $v_1=1$ has $y_r=\mu(r)h(r)/G_N(R)$. Inverting,
$$
 v_d=\frac{\mu(d)h(d)}{g(d)G_N(R)}
       \sum_{\substack{s\le R/d\\(s,dN)=1}}\mu^2(s)h(s).
$$
Here $|v_d|\le1$: include all $sf$ for $f\mid d$ in $G_N(R)$ and use $\prod_{p\mid d}(1+h(p))=h(d)/g(d)$.

Uniformly, $G_N(R)=\log R/\mathfrak S(N)+O((\log\log N)^C)$. Indeed the coefficient of this sum is the convolution of $1/r$ with a multiplicative $k$, with $k(p)=2/[p(p-2)]$ and $k(p^2)=-1/[p(p-2)]$ off $N$, and just $k(p)=-1/p$ at $p\mid N$. Its sum is $1/\mathfrak S(N)$ by Euler multiplication. Splitting the primes dividing $N$ at $\log N$ gives $\sum|k(r)|\log(2r)\ll(\log\log N)^C$ and $\sum|k(r)|r^{1/4}=N^{o(1)}$. Harmonic summation and Rankin prove the claim.

For the optimizer put $W=\mathfrak S(N)G_N(R)V^2/L$. Then on actual rows
$$
                   [W,T_j]=\xi C_j+o(1),\quad j=1,2,3.
$$
For this step measure the right source against the expanded left square. For ranks two and three, separate the largest literal prime from the rest in the [below-half product argument, §2][half]. Both parts have fixed positive power scales and their product is of order $N$. With conductor $f\asymp Z$ and modulus $fb$, keep units modulo $b$. The multiplicative large sieve gives a bound by a log power times $\sqrt{UV(U+Z^2)(V+Z^2)}/(\varphi(b)Z)$ for the two part sizes $U,V$. Relative to $N$, the contribution saves arbitrarily many logs for $Z$ above a sufficiently large log power and $Z\le N^{1/2-\epsilon}$. At small conductors use Siegel–Walfisz on the largest literal prime with the modulus-unit exclusions (at most $O(L)$ primes). Rank one uses ordinary prime BV. Refine log-fine boxes before testing the physical interval and ordering; the boundary boxes have log-small relative volume and can be bounded on covering rectangles using the same nonnegative $W$. Repetitions or contacts with a prime of $N$ save a power. In the principal term removal of contacts between source factors and the modulus saves a power by the reciprocal-square sum: all such source factors exceed $N^{.315}$. The lcm coefficients are bounded by $\tau(l)^2$ and $l\le R^2<N^{1/2-\epsilon}$. Cauchy against the trivial residue bound and reciprocal-totient divisor moments permits this fixed divisor weight in the BV sum. The main square price is $1/G_N(R)$, and literal prime simplex summation gives source sizes $(\xi C_j+o(1))N/L$.

Every square calibrated by the same reduced residue price, if nonzero, has true prime coefficient at most
$$
 \frac{\mathfrak S(N)v_1^2}{L{\cal Q}_N(V)}
       \le \frac{\mathfrak S(N)G_N(R)}{L}=\theta+o(1).
$$
This applies to positive mixtures of calibrated squares, not to signed nonsquare weights or to extra joint estimates.

## 3. The missing composite-supported comparison

Put $\theta_N=\mathfrak S(N)G_N(R)/L$ and $C=W-\theta_N P$ on unit rows. It is nonnegative and supported on actual composite left entries. Writing $B=\xi(C_2-C_3-1)$ gives
$$
 [C,R_{.315}\lambda]+\theta_N[P,R_{.315}\lambda]=B+o(1).
$$
For $\theta=.04$, the simplex area and elementary product bounds give $.00680625\le C_3\le .00806516$ and $B<-.2295001$. A uniform lower bound $[C,R_{.315}\lambda]\ge-.22854+o(1)$ would suffice for the signed target above. Merely replacing $[C,P]$ with $\xi-\theta_N[P,P]+o(1)$ cancels the unknown prime-pair term when only the residual composite-composite terms are estimated.

There is an actual bound in the opposite direction: rank-one calibration with $\theta=.20$ gives $[P,P]\le5\xi+o(1)$. Using this and §1 in the relation at $\theta=.04$ gives $[C,R_{.315}\lambda]<-.0289+o(1)$. This is on composite-left support; it does not provide the lower estimate needed for the true signed prime test.

[old]: https://github.com/MakiseKurisu816/goldbach-research/blob/3bf8e03eefa430f4fd6a4d8601bd1c36ca35d3c9/notes/fixed-even-log-band-parity-and-signed-315.md
[reverse]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md#4-reversing-the-discarded-rows
[half]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md#2-the-real-wall-bound
