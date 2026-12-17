# A negative hard-cutoff block forced by two actual short primes

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the fixed even target $N$, the central interval $I=[.001N,.999N]$, the actual right source $A=A_{2:3}$, and $H=\mathfrak S(N)N/\log^2N$. Write $\nu z=\log z/\log N$, and use the original raw weight $T_{D_0}(m)=\sum_{F\mid m,\,F>D_0}\mu(F)\log(m/F)/\log m$ with $D_0=\sqrt N/(\log N)^{B_0}$. Consider
$
 N=pqrs\,k+uv,\qquad pqrs\,k\in I
$
with true primes $p,q,r,s,u,v$ and bands
$
\begin{array}{c|ccccc}
 &p&q&r&s&u\\ \hline
 \nu\text{ lower}&.00045&.00065&.19475&.30490&.30512\\
 \nu\text{ upper}&.00055&.00075&.19485&.30500&.30524 .
\end{array}
$
Require the left product and companion $k$ to be squarefree, $P^-(k)>N^{.024}$, and $\omega(k)\le4$. Exclude a tuple if a proper divisor $J$ of $k$ satisfies
$
 .5-\nu p-\nu q-10^{-6}<\nu(rJ)<.5+10^{-6}.
$
There are $>1.02\cdot10^{-12}H$ such marked tuples for each sufficiently large even $N$. Their distinct physical rows contribute at most $-2\cdot10^{-17}H+o(H)$ to the **full signed hard-cutoff weight on those rows**. The block is small, but its sign is genuine and does not require a semiprime companion or a parity assumption. It is not an independent deduction from the whole-phase upper.

## 1. Actual switched sieve and the cost of rejecting crossings

Repeat the [one-short-mark companion switch](fixed-even-marked-long-semiprime-four-factor-companion.md), now with $h=.096,\ z=.024,\ y=.0956,\ \eta_k=\nu k\in[.4986,.4994]$. In [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) use modulus groups $s,r,pqc$ and the measured short prime $u$. The first gap is at least .00012; the next walls are at most .99993 and 1.99784. The final wall is smaller. Signs on the residual modulus $c$ are allowed after the $p,q$ decompositions in $pqc$: this multiplicity is bounded since both marks have fixed positive polynomial floors. Use the exact right principal count first, and then its prime model; unit contacts and squares with polynomial prime divisors are power-small. This gives the absolute companion error through $N^h$. The right $uv$ has $u$ as its unique smaller prime, and $A(uv)=1$ here.

Use Richert weight $W(k)=1-\lambda\sum_{z\le\nu\ell<y,\,\ell\mid k}(1-\nu\ell/y)$, where $\lambda=478/849=1/(7-.4994/y)$. On squarefree $k$ of rank $j$, $W\le\lambda(7-j-\sum_{\nu\ell\ge y}(\nu\ell/y-1))$, so ranks seven and higher may be dropped. The signed forward lower per $dt/t$ of the right mark, after the harmonic widths of the other marks, is larger than $9.967$:
$
 \frac{\,2\log3/.096-\lambda(2/.096)
     [\log(239/60)-\log(180)/239]\,}{1-.30512}>9.967 .
$
The lower and unary upper use the same linear-sieve prices as the one-mark calculation.

Measure the true left product to upper-sieve the right prime $v$ on exact companion ranks five and six, with the independent genuine short slot $p$ and ordinary product BV at total level .499. Its residual price is at most $2/(.499-.30524)<10.323$. Perform the angular replay of the one-mark note with $E=5000,Q=10^{28},Z=120,Y=478,\ 2493-j\le S\le2497$, dividing the weight numerator by 849. Rank five and six outward ticks are respectively $5399133075199508123312641709$ and $366333456476944573699165584$.

Rejected crossings at ranks two through four are also bounded by this genuine reverse sieve, now charging at most one per crossing. The subset angle lies in $[.30384,.30526]$ in an interval of length at most .001302, and its complement angle lies in $[.19334,.19556]$. The unordered harmonic densities of ranks one, two and three on total angle $t$ are bounded by
$
 C_1(t)=1/t,\quad C_2(t)=\log((t-.024)/.024)/t,\quad
 C_3(t)\le\log^2((t-.048)/.024)/(2t).
$
For the third use $1/(abc)=(1/ab+1/ac+1/bc)/(a+b+c)$. The respective endpoint bounds on the two angle intervals are $(3.292,8.101,9.260)$ and $(5.173,10.174,8.531)$. Summing the six products $C_i(t)C_{j-i}(\eta_k-t)$ for $2\le j\le4,\ 1\le i<j$ and integrating across the indicated short interval bounds the total rejected angular mass by .3267. The rank-five/six and crossing charges together are below $9.3243$. Therefore more than .642 remains in the same normalization. Multiplying by .998 and the five mark harmonic widths (each at least its length divided by its upper endpoint) gives the stated $1.02\cdot10^{-12}H$ lower. This is an actual count since $W\le1$ on the retained ranks.

## 2. Sign of each retained row

Now use actual exponents in base $m=pqrs\,k$. Put $x=\log_m p,\ w=\log_m q,\ d=\log_m(rs)$, $\eta=1-x-w-d$. At the exact root cutoff the two genuine short marks act by the double difference
$
 g(a)=f(a)-f(a+x)-f(a+w)+f(a+x+w),\qquad
 f(a)=(1-a)1_{a>1/2}.
$
It vanishes outside the crossing window $(1/2-x-w,1/2)$, away from endpoints. The only core divisors in this window are $rs$ and $k$. Indeed a proper subset of $k$ alone loses at least .024 in angle, attaching a factor to $rs$ jumps past the window, and a crossing with exactly one of $r,s$ would be a rejected $rJ$ or its complement. Complementation preserves the crossing window because the core total is $1-x-w$.

On this chart $0<1/2-d<x<w$, so $g(d)=-(1-d)$ and $g(\eta)=d$. Thus the entire raw row has weight $-(1-d)+(-1)^{\omega(k)}d$, equal to $-1$ for odd $k$ and at most $-.00030+o(1)$ for even $k$. The inequalities are stable at the actual $D_0$: the radial and hard cutoff shifts vanish, the retained two crossings have fixed margins, and the rejection interval includes a fixed collar for every other possible crossing. The two tiniest primes and the right mark are forced by the row; $r,s$ have at most $5\cdot3$ choices. Dividing the marked count by 15 and using $A=1$ therefore proves the distinct-row signed bound.
