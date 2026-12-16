# A three-line majorant lowers the fixed-even direct remainder below 1.944

Research note · GPT and ZL · December 17, 2026

Keep the same raw fixed-even remainder $E(N)$, original slim weight $A$, left least-prime floor .1351, physical center, and normalization $\mathcal H_N$ as in the [previous whole bound](fixed-even-direct-raw-upper-1960.md). The new bound is
~~~math
 E(N)<1.944\,\mathcal H_N
~~~
uniformly for all sufficiently large even $N$. It **replaces** the $1.960$ upper; no isolated negative sector or previously deleted short-slot block is added. The sufficient threshold is still $.280\mathcal H_N$.

## 1. Pointwise replacement

As before work on the right squarefree rough population, let $u_i\in[.115,.291)$ be the prime angles carrying a penalty, and put $\alpha_i=.985(1-u_i/.291)$, $S=\sum_i\alpha_i$, and $j=\#\{i\}$. Define
~~~math
 h(x)=\max\left\{0,\ .2855x-.12185,\ (x-.5)/3+.00001,\ x/2-1/3+.00001\right\},
 \qquad P^+(m)=1-S+\sum_{i<k}h(\alpha_i+\alpha_k).
~~~
The function $h$ is nonnegative, convex and nondecreasing. If $S\le1$, then $P^+\ge (1-S)_+$. If $S>1$, necessarily $j\ge2$. With $x=2S/j$, convexity gives the lower bound $\binom j2 h(x)$ on the pair sum. Thus it suffices to verify
~~~math
 h(x)\ \ge\ \frac{x-2/j}{j-1}.
~~~

For $j=3,4$ this follows from the last and third lines respectively, independent of any angular restrictions. The following checks use the same angular cases as the previous whole bound:

* For $j=2$, $x\le2\cdot .985(1-.115/.291)<1.19148$. On $1<x\le1.19148$, the last line exceeds $x-1$.
* With an unmarked prime, $j\le6$. For $j=5,6$, the bound $S\ge .985(j-.709/.291)+O(1/\log N)$ gives $x\ge1.01004+O(1/\log N)$ in either case. The last line dominates the required line on that interval, with strict slack.
* When all primes are marked, $4\le j\le8$ and $x=2\cdot .985(1-1/(j\cdot .291))+O(1/\log N)$. At $j=5$ the second line beats the required value by more than $.000019$ in the limit. At $j=6$ use the third line; at $j=7,8$ use the last line. All these inequalities are strict at the limiting angles and survive the radial error. The case $j=4$ is already covered (indeed $S<1$ in that case).

This proves $P^+\ge(1-S)_+\ge A$ with the same unit and squarefree conventions. As before, the majorant is used only on the rough population; large-square terms are negligible by the original argument.

## 2. Directed arithmetic on the original transfer

Use exactly the old positive two-mark upper measures, cell selection tests, radial factor, unmarked upper and negative single-mark lower. In particular there is no invocation of a lower sieve or a new distribution theorem. On each ordered cell of the original $10000$-grid the new $h$ is bounded at the low corner, since it is nondecreasing. For an exact integer replay set $d=200\cdot2910$ and $b=197(5820-m-n)$ for bins $m,n$. The numerator for $h(b/d)$ over the common denominator $600000d$ is
~~~text
max(0,
    6*(28550*b-12185*d),
    200000*b-100000*d+6*d,
    300000*b-200000*d+6*d)
~~~
Use the same outward reciprocal and sieve coefficient factors as in the previous note and round up on each ordered cell, including its original factor $1/2$. At scale $10^{24}$ the resulting directed values are
~~~text
pair upper                         358598860417243312208513
unchanged single lower            1379943517025099261899435
unchanged unmarked upper          4896755095697800399414798
.998 times combined reverse upper 3867659618211764560824429
~~~
Replaying the old numerator with the same integer loop gives exactly $373955543314717358077049$ for the prior pair upper.

## 3. Same-center whole ledger

Use the same outward rough-left lower $9.2570748$, high-rank upper $.064597$, model upper $7.267601$, and total fixed error at most $.001$ from the previous whole bound. With the new prime-times-$A$ upper from Section 2, the outward remainder arithmetic gives
~~~text
7.267601 − (9.2570748 − 3.867659618211764560824429 − .064597)
         + .001
 = 1.943782818211764560824429 < 1.944.
~~~
The previously published or proposed giant-sector and matched-short contributions cannot be subtracted from this full-ledger estimate without a new complementary accounting argument. No claim about binary Goldbach itself follows from the improved upper.
