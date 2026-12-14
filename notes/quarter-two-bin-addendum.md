# The last quarter-rough bins: an alternate allocation

Use [the quarter-rough proof](quarter-rough-prime-payment.md) (QR) §§1–5, **changing only the prescribed-prime upper sieve in $`.222<\log_N p\le.25`$**. This is the full-square alternative to the prefix allocation, as in [Wang–Zhu–Song, arXiv:2612.04863, §3.2, p. 6](https://arxiv.org/pdf/2612.04863#page=6). We record the application to this particular genuine least-factor condition rather than a comparison with any record on a ratio of the two factors.

With the identical left interval, $`\mathcal E`$ and full $`\mathfrak S(N)`$, $`H=\mathfrak S(N)N/(2\log^2 N)`$, the result is

~~~math
 \boxed{\quad \liminf_N\mathcal E R_{1/4}\ge .80700296,\qquad
              \liminf_N\mathcal E(P+T_2)>.27620.\quad}              \tag{1}
~~~
Here $`T_2`$ means a product of **two distinct primes both above $`N^{1/4}`$**. The result does not separate it from the primes in (1).

## 1. Allocation

Use the same fixed bins $`[v_0,v_1]`$ about $`v=\log_N p`$ with the same $`\Theta,W,\lambda=W-v_1,\ u=\lambda/2.9`$ as in QR §2, now **also above** $`.222`$, through $`.25`$. Thus $`W=\min_{[v_0,v_1]}(.889-1.5v)\ge.514`$ on these final bins, $`p^2\le N^{.5}< N^W`$ and $`u<.15`$. The full prime list $`pd`$ satisfies the square tests of QR (2) at level $`N^W`$: p is the first prime, and on the suffix use $`\log_N p+\lambda\le W`$. The auxiliary c still has exponent at most $`\kappa=10^{-9}`$.

Use QR §3.1's $`H_1=Ux^{-10^{-6}}`$ and the same short range, $`x=N/2`$. If $`H_1\le N^{W-v}`$ at the representative of the prime box, QR's first allocation works unchanged: the third capacity is at least 1. Otherwise greedily distribute the **full** descending list $`pd`$ into capacities

~~~math
                         H_1,\qquad N^W/H_1 .
~~~
These are both above one, and the full square tests ensure success. Let the two outputs be $`q_1,q_2`$ respectively and put $`q_3=c`$. In this second case $`q_2<p`$ at the representative, so p is in $`q_1`$. In particular

~~~math
           Q_1\le H_1,\qquad Q_2\le N^W/H_1<p,\qquad
           Q_3\le N^\kappa
~~~
up to harmless constant factors. Shrinking the slot mesh as in QR preserves these exponent bounds to $`o(1)`$ even across the capacity equality, since the chosen assignment is fixed per box. Within each box every group recovers its own slots by disjoint prime intervals; p is the unique prescribed largest prime, in group 2 or group 1 as just specified. The third group has only small primes in the second case. Unit factors use $`(1/2,1]`$. All assignments use separated coefficients. Nothing is conditioned after the assignment on relative primality or the realized sizes of two different groups.

For the second case put $`h=\log_N H_1`$ and $`v'=W-h<v`$. One has $`\log_N U=h+10^{-6}+o(1)`$. The first condition in QR (3) has margin $`10^{-6}-10^{-9}`$ in base x, up to $`o(1)`$. The remaining three left-hand exponents are at most

~~~math
   h+W,\qquad
   \vartheta+2W+3v',\qquad
   (2+2\vartheta)W+(3-4\vartheta)v'
~~~
plus less than $`.00001`$ for $`U/H_1`$, c and the scale changes. Indeed $`2h+v'=h+W`$, $`2h+5v'=2W+3v'`$ and $`h-v'=W-2v'`$. In particular the third condition of QR (3) costs at most
$`\vartheta+2W+3v\le 7/32+2(.889)=1.99675`$ before slack, **not** the expression with $`q_2=p`$ and an unavailable third capacity. The first displayed exponent is below $`.34+.556=.896`$ and the last is below $`1.88`$, using $`v'\le v`$ and $`W\le.889-1.5v`$. In the first allocation the same original exponent bounds in QR §3.1 hold, since $`2W-v\le.998`$ and both spectral bounds persist throughout these added bins. Thus [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) applies throughout. The prime-side reductions, box-boundary estimates, two signs of the small part and the Rosser constants are unchanged.

## 2. Normalization

QR §5's third subtraction is replaced by

~~~math
  I_3'=2\int_{.222}^{.25}\frac{dv}{v(.889-2.5v)}
       =\frac{2}{.889}\log\frac{.25(.889-2.5\cdot.222)}
                                   {.222(.889-2.5\cdot.25)}
       =.79634516495\ldots .
~~~
Thus the first lower value is
$`3.57928566850\ldots-1.27010094714\ldots-.70583658879\ldots-.79634516495\ldots=.80700296761\ldots`$. QR's unchanged triple upper bound is $`<.53080`$, giving (1). The same rational log bounds as in QR suffice. In particular if $`g(N)/(2H)\to0`$ along a subsequence, then $`\liminf\mathcal E T_2>.27620`$ there. This does not make the signed difference $`\mathcal E(R_{1/4}-2T_3)`$ positive: the available lower and upper numbers leave a shortfall of about $`.255`$.

