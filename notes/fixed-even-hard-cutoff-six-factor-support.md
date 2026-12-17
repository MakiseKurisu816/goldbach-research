# A support restriction for the true hard-cutoff six-factor term

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the physical target $N$, the original interval $m\asymp N$, the nonnegative right weight $A=A_{2:3}$, and $D_0=\sqrt N/(\log N)^{B_0}$ with fixed $B_0>0$. Define the original raw weight
$
 T_d(m)=\sum_{\substack{F\mid m\\F>d}}\mu(F)\frac{\log(m/F)}{\log m}.
$
Among squarefree left rows with six prime factors the positive part, up to an aggregate $o(H)$ from the cutoff collar, is supported on $1/3<\log_m P^+(m)<1/2$. More precisely, the positive exact-root weight is at most $\max(0,\min(6f-2,1-2f))$ where $f=\log_m P^+(m)$ on non-giant rows, and is zero on giants. This is a genuine fixed-target support restriction, not a new lower for prime-pair mass or a separate credit in the current whole-phase upper.

## Exact six-factor identity

Let $x_1\le\cdots\le x_6$ be the six prime exponents in base $m$, with total one, and suppose $x_6<1/2$. At the exact root cutoff,
$
 T_{\sqrt m}(m)=-1+\sum_{1\le i<j<6}|x_i+x_j+x_6-1/2|
                 -2\sum_{1\le i<j\le 6}(x_i+x_j-1/2)_+ .
$
Indeed complementary pairs and quadruples contribute the small side of each split. Their total is the sum of all pair masses, namely 5, minus the displayed long-pair debit. The ten complementary triple splits each contribute the negative small side, giving $-5$ plus the displayed absolute values. The five-factor divisors give $-1$ and the full divisor contributes zero. If $x_6>1/2$, every selected divisor contains that largest prime. Its exact-root sum is instead $-\Lambda(m/P^+(m))/\log m=0$.

## Exact check for $x_6\le1/3$

Scale $Y_i=6x_i$. The formula is continuous and affine on each chamber cut out by the fifteen planes $Y_i+Y_j=3$ and the ten planes $Y_i+Y_j+Y_6=3$ for $i<j<6$, in the compact polytope $0\le Y_1\le\cdots\le Y_6\le2,\ \sum Y_i=6$. A maximum is attained at a vertex of one of those chambers. Take the 25 planes and the seven order/boundary planes, choose every five, append $\sum Y_i=6$, and discard singular systems and points outside the polytope. Any chamber vertex is included because its active constraints span the five-dimensional affine hyperplane. Exact elimination gives 201376 systems, 135448 nonsingular systems, and 6202 feasible labelled intersections. These give the following 25 distinct vertices. In the table $Y=n/q$; the final column is $6qT_{\sqrt m}$, computed as $-6q+\sum_{i<j<6}|n_i+n_j+n_6-3q|-2\sum_{i<j}(n_i+n_j-3q)_+$. Every value is nonpositive.

~~~text
n                   | q | 6qT
0 0 0 2 2 2  | 1 | 0
0 0 1 1 2 2  | 1 | 0
0 0 2 3 3 4  | 2 | 0
0 0 3 3 3 3  | 2 | 0
0 0 4 4 4 6  | 3 | 0
0 1 1 1 1 2  | 1 | 0
0 1 1 2 4 4  | 2 | 0
0 1 1 3 3 4  | 2 | 0
0 2 2 2 3 3  | 2 | 0
0 2 2 2 6 6  | 3 | 0
0 3 3 6 6 6  | 4 | 0
0 6 6 6 6 6  | 5 | 0
1 1 1 1 1 1  | 1 | -6
1 1 1 1 4 4  | 2 | -4
1 1 1 2 3 4  | 2 | -2
1 1 1 3 3 3  | 2 | 0
1 1 1 3 6 6  | 3 | 0
1 1 2 2 2 4  | 2 | 0
2 2 2 3 3 6  | 3 | 0
2 2 2 5 5 8  | 4 | -4
2 2 2 9 9 12  | 6 | 0
3 3 3 3 4 8  | 4 | 0
3 3 3 3 6 6  | 4 | -12
3 3 3 6 6 9  | 5 | -6
4 4 4 4 4 10  | 5 | 0
~~~

## The upper envelope on the remaining interval

On $1/3\le x_6\le1/2$ repeat the check, imposing both $Y_6\ge2$ and $Y_6\le3$. The quantities to maximize are $T_{\sqrt m}-(6x_6-2)$ and $T_{\sqrt m}-(1-2x_6)$. There are 33 cuts, hence 237336 systems, of which 154606 are nonsingular and 10761 are feasible labelled intersections. With the same notation the last two columns below are the first numerator minus $6(n_6-2q)$ and the first numerator minus $6q-2n_6$, respectively. Both maxima are zero. The resulting positive peak is at most $1/4$.

~~~text
n                   | q | 6q(T-(6x6-2)) | 6q(T-(1-2x6))
0 0 0 0 3 3 | 1 | -6 | 0
0 0 0 2 2 2 | 1 | 0 | -2
0 0 0 3 3 6 | 2 | -12 | 0
0 0 1 1 1 3 | 1 | -6 | 0
0 0 1 1 2 2 | 1 | 0 | -2
0 0 2 3 3 4 | 2 | 0 | -4
0 0 4 4 4 6 | 3 | 0 | -6
0 1 1 1 1 2 | 1 | 0 | -2
0 1 1 2 4 4 | 2 | 0 | -4
0 1 1 3 3 4 | 2 | 0 | -4
0 2 2 2 6 6 | 3 | 0 | -6
0 3 3 3 3 12 | 4 | -24 | 0
1 1 1 1 4 4 | 2 | -4 | -8
1 1 1 2 3 4 | 2 | -2 | -6
1 1 1 3 6 6 | 3 | 0 | -6
1 1 2 2 2 4 | 2 | 0 | -4
2 2 2 3 3 6 | 3 | 0 | -6
2 2 2 5 5 8 | 4 | -4 | -12
2 2 2 9 9 12 | 6 | 0 | -12
3 3 3 3 3 15 | 5 | -30 | 0
3 3 3 3 3 9 | 4 | 0 | 0
3 3 3 3 4 8 | 4 | 0 | -8
4 4 4 4 4 10 | 5 | 0 | -10
~~~

## The original hard cutoff

For any discrepancy between $D_0$ and the exact root, choose the side of the corresponding divisor split that does not contain the actual largest prime $t$. This side divides the product $C=m/t$ of five frozen primes and lies in $[c\sqrt N(\log N)^{-B_0},\,\sqrt N(\log N)^{B_0}]$ for a fixed $c>0$. One of its frozen primes has size at least $N^{1/10-o(1)}$. With the other four frozen primes fixed, this specified prime has a multiplicative interval of ratio $(\log N)^{O(1)}$, whose prime harmonic mass is $O(\log\log N/\log N)$. The other four cost $O((\log\log N)^4)$. For each product $C$, use the two-root Selberg upper on the largest slot $t$ and the reflected value $N-Ct$, which is $N^{.1355}$-rough on the true right support. The largest slot has length scale $N/C\gg N^{1/6}$; a fixed small polynomial sieve level gives $O(\mathfrak S(N)N/(C\log^2 N))$ uniformly. The local factors changed by the five literal primes of $C$ give a bounded multiplier, and the finite divisor coefficients and right weights are bounded. Summing the harmonic losses makes the collar $O(H(\log\log N)^5/\log N)=o(H)$. Thus the restriction concerns the same raw cutoff, not a change of its centering or smoothing.
