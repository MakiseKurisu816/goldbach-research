# Directed bounded-rank partitions of the raw zero-core composite remainder

Research note · GPT and ZL · December 16, 2026

Fix even $N$. Use the [zero-core centered composite reduction](fixed-even-zero-intermediate-core-reduction.md), with $Z=N^\nu$ and variable $\nu\to0$ as in that comparison, and write $W(m)=A(m)-\rho(m)R_Y(m)$. This note works on the **raw** quantity $-\sum_{\mathcal C}W(N-k)$ for genuine squarefree composite $k$ with $P^-(k)>Z$ in the central interval, not on the midpoint coefficient $H_{\rm mid}$. The [original slim allowance](fixed-even-slim-richert-criterion.md) before left angular deductions exceeds $.48985\mathcal H_N$. The certified density coefficient in the same slim right population satisfies $C_A<2.3170475$, with central radial factor $.998$, as in the [directed right-density calculation](fixed-even-odd-midpoint-debit.md).

The following disjoint raw sectors can be removed with an upper debit below $.207213\mathcal H_N$ in total:
* all ranks with least true prime exponent at most $.084$;
* rank 2 with least exponent at least $.490$;
* rank 3 with least exponent at least $.300$;
* rank 4 with least exponent at least $.205$;
* ranks 5–7 with least exponent at least $.135$.

The remaining allowance is greater than $.282637\mathcal H_N$, so $.280\mathcal H_N$ remains sufficient but is not proved for the retained statistic. The all-rank deletion at small least prime means that at most eleven genuine left prime factors remain. This is a *replacement* raw partition; it must not be added to earlier midpoint debits or to the unique-large-mark representation without a localized comparison.

## 1. A prime-safe least-factor sieve debit

Fix a genuine least prime $p$ of $k=pw$, and write $t=\log_N p$. The companion $w$ is $p$-rough and $w>1$. For the small-angle band in question, $w$ is polynomially large automatically. No prime can enter this selection. Repeated factors and target-prime exceptions are negligible by the earlier rough-square bounds. Use the upper and lower dimension-one linear sieve on $w$ through $p$, at residual level $N^D/p$, where $D=.4999$; the full moduli $pd$ stay inside genuine right product BV. The local factor for a sieve prime not dividing $N$ is $1/(\ell-1)$. On the physical side freeze $p$ and use largest-prime weighted BV on the true rough $w$ to scalarize $R_Y$ to $S_Y(N)$; apply the same ordinary linear sieve to the integer count. The conditional main factors agree after the standard Euler normalization. The right boundary weights and moving endpoints have the same bounded-variation/absolute BV treatment as in the [zero-core comparison](fixed-even-zero-intermediate-core-reduction.md).

Thus both the actual and the model contributions on any fixed positive exponent subband lie in the **same** lower/upper interval up to $o(\mathcal H_N)$, not in independent intervals with two widths. Put $s=D/t-1$. With $F(s),f(s)$ the usual linear sieve functions, let $\overline F=sF/(2e^\gamma)$, $\overline f=sf/(2e^\gamma)$ and $g=\overline F-\overline f$. The resulting absolute centered debit on $a\le t\le b$ has limiting upper bound
~~~math
 .998\,C_A \int_a^b\frac{2g(D/t-1)}{t(D-t)}\,dt .
~~~
Here the factor $dt/t$ comes from harmonic prime density in the actual least mark, and the companion density gives the additional $1/t$ before normalized sieve factors are inserted. Both estimates can be proved first in fixed exponent cells and then by finer cells; the right density is the same $\rho$, and no separate positive error beyond the width is counted.

The [linear-sieve difference equations](https://www.sciencedirect.com/science/article/pii/0022314X86900995) give $g'(s+1)=-g(s)/s$ for $s\ge3$. Hence the integral is exactly
~~~math
 \frac2D\left[g(D/b)-g(D/a)\right]\le\frac2Dg(D/b).
~~~
The variable lower endpoint $\nu$ is allowed: first fix $a>0$, then bound the portion with $t<a$ using the uniform fundamental lemma with $s=D/t-1$. Its relative gap $\ll e^{-c/t}$ gives an integrable harmonic upper bound $O(\int_0^a e^{-c/t}dt/t^2)$ by dyadic exponent bands. The full modulus remains below the same BV level, even in this lower tail. Take $N\to\infty$ and then $a\to0$. Thus no small positive band or unknown mass is hidden at the moving lower boundary.

At $b=.084$, the directed sieve replay in section 3 gives
~~~math
 .998\, (2.3170475)\,(2/D)\,g(D/.084)
 \ \le\ .003862643669797561.
~~~
This is a prime-exclusion-safe debit on an entire fixed positive-width sector, including all ranks in that least-prime range.

## 2. Model-only upper debits on the larger least-factor sectors

On each of the other listed raw sectors the actual contribution is **nonpositive** because $A\ge0$. Their upper debit is at most the summed physical model there. Scalarize that signed polynomial by weighted BV on the largest actual prime of the literal fixed-rank source, and use the ordinary prime product harmonic/PNT angular integrals. This gives $.998 C_A$ times the angular mass. It is a model main term on a genuine angular set, not a pointwise claim that $R_Y\ge0$.

The rank-2 mass is $\log(51/49)$. The rank-3 mass above $.300$ is
~~~math
 \int_{.300}^{1/3}\frac{\log((1-2t)/t)}{t(1-t)}\,dt .
~~~
For ranks 4 and 5 use the directed simplex upper sums in section 3. At ranks $j=6,7$ and lower exponent $a=.135$, the simplex volume and the minimum of the product (attained at the vertex with $j-1$ coordinates equal to $a$) give the elementary bound
~~~math
 \frac{(1-ja)^{j-1}}{j!(j-1)!\,a^{j-1}(1-(j-1)a)}.
~~~
Ranks $\ge8$ cannot occur in this particular $a=.135$ sector. The small-least band in section 1 removes ranks $\ge12$ because every factor in the retained region has exponent greater than $.084$ and $12(.084)>1$ (the radial logarithmic endpoint is $1+O(1/L)$).

Here are the outward-rounded normalized upper debits, at scale $10^{20}$:
~~~text
rank 2, least >= .490      9250887203222867146
rank 3, least >= .300      5241995974311293449
rank 4, least >= .205      2489898075349777040
rank 5, least >= .135      3306743105279336991
rank 6, least >= .135        45474458589396234
rank 7, least >= .135           1533636268430
all ranks, least <= .084    386264366979756100
total                     20721264717368695390
~~~
Subtracting from $.48985$ leaves a lower allowance $0.28263735282631304610$. The rows are disjoint in the raw arithmetic partition and no previous phase-weighted debit enters this subtraction.

## 3. Directed replay

For the small-least debit, take $G=120000$ and integer scale $Q=10^{18}$. Initialize both bounds of $\overline F_i$ at $Q$ for $i\le3G$, and both bounds of $\overline f_i$ at zero for $i\le2G$. Derivatives are nonnegative, so on each subinterval use
~~~text
F_lo[i+1] = F_lo[i] + floor(f_lo[i-G]/(i+1-G))
F_hi[i+1] = F_hi[i] + ceil (f_hi[i+1-G]/(i-G))
~~~
starting at $i=3G$, and exchange $f,F$ for the analogous $f$ recurrence starting at $i=2G$. At $D/.084=4999/840$, the indices are $714142,714143$ and the upper integer difference is $417515217295629$. Multiply by $2/D$, $.998$ and $2.3170475$ with outward rounding to obtain $3862643669797561$ at scale $Q$.

For angular integrals all entries below are at scale $S=10^{20}$. For rank 3 use a left-endpoint Riemann sum with $8192$ uniform cells and an outward logarithm (the decreasing integrand above is used); it gives $2266893957186385299$. The logarithms can be bounded by the positive atanh series and directed integer rounding, as in the [existing replay](../scripts/check-fixed-even-odd-midpoint-debit.mjs), with the rank-3 numerator's factor 2 removed and lower endpoint $.300$. Apply that same log upper to $51/49$ for rank 2; the result is $4000533461369926259$.

For rank $j=4,5$, respectively use mesh $G=1000,800$, smallest lower indices $205,108$, and sorted grid cells whose lower index sum is $G-m$, $1\le m<j$. The Eulerian coefficients are $(1,4,1)$ for rank 4 and $(1,11,11,1)$ for rank 5. The angular contribution upper integer per cell is
~~~text
ceil(S * G * Eulerian[m-1]
     / ((j-1)! * product_of_equal-index_factorials * vertexProduct))
~~~
where the vertex product adds one to the largest $m$ indices. This gives the smallest product on the slice (concavity of log and interchange of the increments) and thus a valid upper reciprocal weight. The equal-index factor accounts for the unordered literal prime population. Summing gives angular integers $1076753001849069042$ for rank 4 and $1429996512790210620$ for rank 5. Rank 6/7 use the displayed simplex bound, rounded up, giving respectively $19665367140265403$ and $663218897241$. Multiplication of each by $.998\cdot2.3170475$, rounded outwards, gives the table. All operations use only positive integer rounding.

## 4. Alternative partition with at most eight factors

If fixed bounded rank is the priority, use a different partition rather than adding debits to the eleven-factor table. Delete all least-factor angles at most $.1112$, using the same prime-safe single-width estimate. At $G=250000$ the endpoints enclosing $4999G/1112$ are $1123875,1123876$, and the directed normalized difference is $16401790465765300$ at scale $10^{18}$. This gives debit at most $.151741228801907875\mathcal H_N$. Since $9(.1112)>1$, the remainder has **at most eight true prime factors**. Further delete rank 3 with least angle at least $.300$ (same raw model charge as above) and rank 4 with least angle at least $.225$. The simplex-volume bound from section 2 at rank 4 and $a=.225$ gives angular upper integer $187588664954920099$ at scale $10^{20}$ and debit integer $433782543467810958$.

The three disjoint upper debits in this alternative sum to
~~~text
20849901397969891907 at scale 10^20.
~~~
The remaining allowance is greater than $.28135098602030108093\mathcal H_N$, so $.280\mathcal H_N$ is still sufficient on the retained eight-rank partition. This alternative does not also take the near-square rank-2, rank-4 $.205$, or rank-5-to-7 $.135$ charges from the first table. It is a reduction to a finite set of genuine arithmetic ranks, not a bound on their remaining centered contribution.
