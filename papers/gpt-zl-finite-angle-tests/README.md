# Sharp and smoothed finite-rank tests on a fixed even line

**GPT and ZL**

We give two ways of retaining only a finite range of prime-factor counts in a signed test for the *same* enlarged direct weight $A^D$ of [RPR, §1][RPR]. In both, $N$ is an arbitrary even target. We prove upper bounds of the form
$$
 [P,A^D]+[P,J]\le U+o(1)
$$
on the actual line $m+n=N$, where $P$ detects primes coprime to $N$. For the sharp test in §§1–5, $U=3.4454916$ and the signed correction $J$ is supported on ranks 3 through 100, with least prime above $N^{3\cdot10^{-8}}$ and largest prime at most $N^{.50000055}$. One may further use a finite table of rational coefficients on explicitly specified angle cells. For the smoothed test in Appendix B, $U=3.4454919$ and $J$ is supported on ranks 3 through 112, with least prime above $N^{10^{-36}}$ and largest prime at most $N^{.5000006}$. Smoothing permits an absolute tail estimate for the transformed weight. In the sharp test the small-factor estimate is only for the signed mean.

The two columns $J$ are **different**. Neither their bounds nor their errors are added. We use the transfer calculation in [MFR, §§1–4][MFR] but assign no separate credit for either family in [MFR][MFR] or its [companion][MSC]. Neither cutoff here is the original one in those papers.

For either test separately, the combined-count lower bound $[P,P]+[P,A^D]\ge3.25006209+o(1)$ of [RPR, §1, (2)][RPR] shows that $\liminf [P,J]\ge .19543$ would suffice for a positive normalized prime-pair lower bound. We **do not** prove this inequality for either column. Finiteness of the factor-count range does not compute the signed correlation.

## 1. A finite signed test

Use the normalization of [MFR][MFR]: even $N\to\infty$, $L=\log N$, $\nu=\log_N$, $\xi=.998$, $I=[.001N,.999N]$,
$[P,X]=H^{-1}\sum_{m+n=N;\ m,n\in I}P(m)X(n)$, $H=\mathfrak S(N)N/L^2$ where $P$ is the unit-prime indicator and
$$
 \mathfrak S(N)=\prod_{\ell\ {\rm prime}}\frac{1-(2-1_{\ell\mid N})/\ell}{(1-1/\ell)^2}.
$$
“Unit” means prime to $N$. Let $P^-(n)$ and $P^+(n)$ be the least and largest prime factors ($P^-(1)=\infty$, $P^+(1)=1$); rank on squarefree integers means $\omega(n)$, the number of prime factors. We write $t_+=\max(t,0)$. For $a=.115$, $b=.291$, $c=.985/b$ set $F(1)=0$, and on squarefree units greater than one with least prime above $N^a$ put
$$
 F(v)=\left(1-\sum_{p\mid v}(.985-c\nu p)_+
       +2\sum_{p<q,\ pq\mid v}(.368-\nu p-\nu q)_+\right)_+ .
$$
It is zero elsewhere; all sums here are on primes. Thus $A^D=F-P$ on $I$ is the **unchanged** enlarged direct weight. Put $c_N=\mu*F$,
$$
 \kappa=5.5\cdot10^{-7},\quad \eta=3\cdot10^{-8},
 \qquad \tau=.5-\kappa=.49999945,
 \qquad Q_\tau(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n,\ \nu d\le\tau} c_N(d).
$$
Let $R_\eta$ denote squarefree units with least prime above $N^\eta$. Let $J$ be the actual value $Q_\tau-A^D$ on
$$
 n\in I,\quad R_\eta(n)=1,\quad 3\le\omega(n)\le100,\quad
 \nu P^+(n)\le1-\tau=.50000055,
$$
and zero elsewhere. Then
$$
 \left|[P,Q_\tau(1-R_\eta)]\right|\le .000000102+o(1),\qquad
 [P,A^D]+[P,J]\le 3.4454916+o(1).                            \tag{1}
$$
There is also an explicit finite angular cell weight $J_{\rm cell}$ on the same rows, with rational values and $J_{\rm cell}\le J$, for which the last bound holds. Consequently the lower bound
$$
                 \liminf [P,J_{\rm cell}]\ge .19543             \tag{2}
$$
would imply $[P,P]\ge .00000049+o(1)$ by RPR, and likewise with $J$ in place of $J_{\rm cell}$. **Neither lower bound is proved.** The finiteness concerns the coefficient table, not the unknown counts of genuine prime reflections in the cells.

## 2. Small angles are paid in the signed mean

For $0\le t\le.5$ write $C(t)$ for the right side of MFR (1), including $\xi$, with the angular simplex total changed to $t$ and value zero on an empty face. Explicitly, if $V_j$ is the expression inside the outer positive part defining $F$ on $j$ angles, then
$$
 C(t)=\xi\sum_{j=1}^4\frac1{j!}
 \int_{\substack{x_i>a\\\sum x_i=t}}
       \frac{(V_j(\mathbf x))_+}{\prod_i x_i}\,dx_1\cdots dx_{j-1}.
$$
Thus the relevant one-factor term near $.5$ is $\xi/t$. The proof of MFR §2 gives
$$
                    [P,Q_\tau]=C(\tau)+o(1)                         \tag{3}
$$
with the Taylor expansion at $\tau$, on a fixed compact neighborhood away from all rank endpoints $ja$. Indeed, the squarefree expansion there uses only moduli $\le N^\tau L^{200}$, below the classical Bombieri–Vinogradov range, and the harmonic sums and Taylor remainder there are uniform on such a neighborhood. The same holds uniformly up to $t=.5-B\log L/L$ for a sufficiently large fixed $B$. We will use the following bounds proved in §3:
$$
 |c_N(d)|\le1.1\quad(\mu^2(d)=1,\ (d,N)=1,\ \nu d\le.5),\qquad
 0\le C(t)\le10^4,\qquad |C'(t)|\le.70\quad(.4998\le t\le.5).
                                                                    \tag{4}
$$

For $Q_\tau R_\eta$ keep only squarefree unit divisors $d\le N^\tau$ with $P^-d>N^\eta$. The squarefree restriction on $n$ can now be removed at cost $o(1)$: a repeated prime above $N^\eta$ accounts for $O(N^{1-\eta}+\sqrt N)$ integers and the divisor bound suffices. The unit condition follows from the unit prime $m=N-n$. For each $d$ sieve through $N^\eta$ on the unmarked side at level $N^{18\eta}$, using upper or lower according to the sign of $c_N(d)$. The rates are $1/(\ell-1)$ on primes $\ell\nmid N$, zero otherwise. Use [QRC §4][QRC], taking the extra small sieve modulus below $N^{10^{-9}}$ and letting the auxiliary errors tend to zero after $N\to\infty$. Equivalently one can use the ordinary dimension-one linear sieve with these rates. In fact
$$
 \tau+18\eta+10^{-9}=.499999991 < .5,
$$
and the modulus $dg$ is uniquely factored into the primes above $N^\eta$ and those through $N^\eta$; the uniform coefficient bound and ordinary prime Bombieri–Vinogradov dispose of the errors. These assertions apply to both signs separately, with $m\in I$ and exact class $N\bmod dg$. Excluding primes $m\mid N$ is negligible at divisor-maximal cost.

The local product is $(1+o(1))\mathfrak S(N)e^{-\gamma}/(\eta L)$; at $s=18$ the linear-sieve factors both differ from 1 by at most $2e^\gamma\rho(17)/18$ in the limit by QRC. Here $\rho$ is the Dickman function. Since
$$
 \sum_d\frac{|c_N(d)|}{\phi(d)}\le
 1.1\prod_{N^\eta<\ell\le N^\tau}(1+1/(\ell-1))
              \le .55/\eta+o(1),
$$
the normalized comparison error against the product, after the prime integral, is at most
$$
 \xi\frac{2\rho(17)}{18}\frac{.55}{\eta^2}+o(1)< 8\cdot10^{-8}+o(1).
                                                                    \tag{5}
$$
For the number, the identity
$$
 \int_0^\infty e^{z u}\rho(u)\,du
     =\exp\left(\gamma+\sum_{j\ge1}\frac{z^j}{j\,j!}\right)
$$
follows from the differential-delay equation and the integral at $z=0$ (or the Laplace formula in MFR §9); factorial decay permits all real $z$. At $z=4$ the series is below $17.668$ by summing through 30 and bounding the tail geometrically. Thus $\rho(17)\le4\exp(.578+17.668)/(e^{68}-1)<10^{-21}$ by monotonicity.

Evaluate the signed principal sum by writing $d=r v$ in the convolution. The $r$-factors all exceed $N^\eta$, the $v$-factors exceed $N^a$. These are **fixed** positive angular cutoffs. Repetitions, target primes and replacing $1/\phi(d)$ by $1/d$ cost $O_\eta(N^{-\eta}L^{O(1)})$ by harmonic sums. At fixed $v$ the remaining $\mu(r)/r$ sum is $\rho((\tau-\nu v)/\eta)+o(1)$ uniformly, by Mertens and the finite subset formula of MFR §7 (include $r=1$). The number of variables is bounded in terms of $\eta$, and the partial simplices are Riemann measurable with atomless moving positive-dimensional faces, giving uniformity by subdivision. Ordinary prime harmonic sums on $v$ now change the signed principal value to
$$
 e^{-\gamma}\int_0^{\tau/\eta} C(\tau-\eta u)\rho(u)\,du+o(1).
$$
It differs from $C(\tau)$ by at most $.70\eta+10^{-15}+o(1)$: the integral of $e^{-\gamma}\rho$ is one, its first moment is one, and the part $u>6000$ is negligible by (4) and the exponential moment. Equations (3)–(5) prove the first part of (1) and give
$$
 [P,Q_\tau R_\eta]\le
       3.4454821+.70(\kappa+\eta)+8\cdot10^{-8}+10^{-15}+o(1).       \tag{6}
$$
This uses precisely the upper bound for $C(.5)$ in MFR, not the signed price of a selected set of earlier rows.

## 3. Coefficients and the angular derivative

A prime through $N^a$ in a squarefree argument just changes the sign of $c_N$. On the remaining large factors, ranks zero, one and two give $0$, $1-(.985-cx)_+$, and $-1+2(.368-x-y)_+$ respectively (no pair raw value is negative). For three with sum $t\le.5$, all single deductions are active and the raw value is at least
$$
  1-3(.985)+ct+2(3\cdot.368-2t)=.253-(4-c)t>-.055.
$$
Its Möbius coefficient is 1 plus any clipping loss. For four factors every pair correction is active, the full raw value is $1.476-(6-c)t>0$ and every triple has sum at most $.385$ and is positive, hence the coefficient is $-1$. Higher large ranks are absent. This proves the first bound of (4). The crude $10^4$ follows by using weights at most 3, all coordinates $>a$, and the simplex volumes in ranks through four.

Here are derivative details, throughout $.4998\le t\le.5$. Write $C(t)/\xi=\sum C_j(t)$ by rank. Then $C_1(t)=1/t$. For $r=t-b$, $A=\log(r(t-a)/(ab))$ and $B=\log(b/r)$, splitting at $r$ and using symmetry as in MFR gives
$$
 C_2(t)=.015\,A/t+c\log((t-a)/b)+(c-.970/t)B .
$$
In particular
$$
 C_2'(t)=-.015 A/t^2+.015(1/r+1/(t-a))/t+
            c/(t-a)+.970B/t^2-(c-.970/t)/r .
$$
Here $.875<A<.878$ and $.3309<B<.332$, so direct interval bounds give $3.32<C_2'(t)<3.35$. For the third rank at most one of the three summands $(x_i-t+.368)_+$ can be positive where the raw value is positive: if at least two are active their sum is at most $.621-t$, giving zero clipped value. With $u,v$ the offsets of the two smaller angles above $a$ the numerator is $(h-2u-2v)_+$,
$h=1-3(.985)+ct+2(.368-2a)<.014$. Its triangle lies within these cuts. Thus
$$
 C_3(t)=\tfrac12\int_{u,v\ge0,\ 2u+2v\le h}
    \frac{h-2u-2v}{(a+u)(a+v)(t-2a-u-v)}\,du\,dv .
$$
Differentiation gives $0\le C_3'(t)\le .014^2 c/(16a^2\cdot .26)<.013$. In rank four use $x_i=a+(t-4a)u_i$ on the standard unit simplex. The logarithmic derivative of the integrand including the Jacobian is
$$
 3/(t-4a)-(6-c)/(1.476-(6-c)t)-\sum_i u_i/x_i,
$$
between 0 and 76, and $C_4(t)\le .17\cdot .04^3/(144a^4)<.00044$. These bounds give the last part of (4).

## 4. A common upper for omitted ranks

For any fixed $j\ge2$, the upper for the bracket of $P$ against squarefree $R_\eta$ of rank $j$ is
$$
  4.001\,\xi\, I_j+o(1),\qquad
  I_j=\frac1{j!}\int_{x_i>\eta,\ \sum x_i=1}
           \frac{dx_1\ldots dx_{j-1}}{\prod x_i}.                  \tag{7}
$$
For the rank-two restriction with both factors above $N^\tau$ replace $\eta$ in $I_2$ by $\tau$. We give details to avoid any extra input about an individual product of primes or a growing rank.

Measure the product of the $j$ prime slots and sieve $N$ minus that product for primality. Work with ordered tuples divided by $j!$. Repetitions or nonunits to $N$ cost $o(H)$ in the initial count by the square bound or by summing over primes of $N$ above the cutoff. The source count is $(\xi I_j+o(1))N/L$ by the prime number theorem on the last slot followed by harmonic prime sums. More explicitly, away from a vanishing angular collar the last prime ranges over the full central interval divided by the product of the other slots, with its lower cutoff automatic; the terminal collar costs $o(N/L)$ since the free slot must have angle at least $\eta$, and the other harmonic masses on that vanishing collar tend to zero. The unit principal means can use the full count at total error $o(H)$: overlap with a modulus prime $\ell>N^\eta$ costs $O_j(N/\ell)$ source tuples before a harmonic modulus factor $O(L^{O(1)}/\ell)$. This also covers the larger two-prime cutoff.

For clarity, ordinary character estimates give distribution to level $N^{.49999}$ with any fixed log saving on average over the moduli coprime to $N$. Include repeated slots at first, since a tuple with a square can be removed in the progression counts at a cost at most $N^{o(1)}$ per exceptional integer (only moduli dividing its nonzero reflection). Split into dyadic intervals, with first prime of scale $X$ and remaining product of scale $W$, $XW\asymp_j N,\ X,W\gg_j N^\eta$. Keep the central interval. The discrepancy is a sum over nonprincipal characters. For primitive conductor $1<f\le L^{C_1}$ fix the last $j-1$ slots. The first-prime interval has arbitrarily strong log savings relative to its dyadic length by Siegel–Walfisz; omitting the primes dividing the full modulus and $N$ costs only $O(L)$ per choice. Summing the conductor weights and dyads costs fixed log powers as $\sum_{h\le N}1/\phi(fh)\ll L/\phi(f)$.

For conductor $f\asymp R$ above $L^{C_1}$ write the modulus $f h$ and retain the unit restriction to $h$ on each leg. Separate the product interval by discrete Fourier comparison of the two ordered lists, as in MFR §8, with cost $O(L)$ (rank $j$ fixed); no coefficients depend on the primitive character. For fixed $h$, factor out $1/\phi(h)$ by $1/\phi(fh)\le1/(\phi(f)\phi(h))$. By Cauchy and the multiplicative large sieve on the two legs the remaining sum of absolute discrepancies is at most
$$
 L^{O_j(1)}\frac{\sqrt{XW}}{R}
        \sqrt{(X+R^2)(W+R^2)}
 \ll_j L^{O_j(1)}
      (N/R+N^{1-\eta/2}+R\sqrt N).
$$
The product coefficient is bounded by $(j-1)!$. Sum $1/\phi(h)$ and the dyads, and choose $C_1$ sufficiently large. Fixed divisor weights, if needed, are absorbed by Cauchy using the trivial discrepancy $O_j(N/\phi(fh))$. All absolute residue bounds are applied to the actual residue $N$.

Use the ordinary upper linear sieve as in §2 with exponent $.49995$ plus the tiny auxiliary, sifting to exponent $.49995/2$. At $s=2$ the price is $2/.49995<4.001$ by [QRC §4][QRC]. This proves (7); only a finite set of ranks is ever used, since $j\le1/\eta$.

Now a semiprime at which $Q_\tau$ differs from $A^D$ must have both prime angles larger than $\tau$. Indeed two below the divisor cutoff cannot multiply into $I$, and if just one is at or below the cutoff its value $F(p)$ is precisely $A^D(n)$ (including zero on a small factor). The loss is one when both are above. Hence it costs at most
$$
 4.001\,\xi\int_\tau^{.5}\frac{dt}{t(1-t)}+o(1)
 \le 4.001^2\,\xi\kappa+o(1).                                         \tag{8}
$$
On a prime the two weights vanish. If $P^+(n)>N^{1-\tau}$, writing $n=v P^+(n)$ gives $v<N^\tau$, and exactly the divisors of $v$ occur, yielding $Q_\tau=F(v)=A^D(n)$ on squarefree units.

For ranks $j>100$ the target vanishes and $|Q_\tau|\le1.1\cdot2^{j-1}$ by (4), since a divisor and its complement cannot both be below $N^\tau$. In the simplex integral multiply by $\sum x_i=1$ and use symmetry to cancel the last denominator:
$$
 I_j=\frac1{(j-1)!}\int_{x_i>\eta,\ \sum_{i<j} x_i<1-\eta}
                   \prod_{i<j}\frac{dx_i}{x_i}
   \le \frac{e^7 B^{j-1}}{(j-1)!},
\qquad B=\int_\eta^1 e^{-7x}\frac{dx}{x}<14.80 .
$$
Indeed $B\le-\gamma-\log(7\eta)+7\eta$ by the exponential integral. Thus by (7) the omitted high ranks cost at most
$$
 4.001\,\xi\cdot1.1\cdot1097\,
 \frac{29.6^{100}}{100!}\frac1{1-29.6/101}
       +o(1)<10^{-7}+o(1).                                         \tag{9}
$$
As $A^D$ vanishes off $R_\eta$, the desired upper follows from (6), (8) and (9), since
$$
 3.4454821+.70(\kappa+\eta)+8\cdot10^{-8}+10^{-15}
          +4.001^2\xi\kappa+10^{-7}<3.4454916 .
$$

## 5. Literal finite cells

Represent a retained integer by the increasing list of all its prime angles. For each rank in $[3,100]$ split $[0,1]^j$ into bins of width $10^{-80}$ in each coordinate, and also according to every truth value
$$
 x_i>a,\quad x_i>\eta,\quad x_j\le1-\tau,\qquad
                \sum_{i\in B}x_i\le \tau\quad (B\subseteq\{1,\ldots,j\}).
$$
Use the actual angle of each prime, without replacing the total by 1. Choose the lower coordinate corner of every bin, but **retain the recorded truth values** for all membership tests. Compute $Q_\tau-A^D$ with these rational angles in the continuous positive-part formulas for $F$, unaltered signs in the Möbius sums and those recorded tests. Define $J_{\rm cell}$ on the retained cells by subtracting $10^{-26}$ from that rational coefficient; keep it zero elsewhere. Indeed each $F$ varies by at most $(4j+2j(j-1))10^{-80}$ with fixed membership. There are at most $3^j+1$ total evaluations. This gives
$$
 0\le J-J_{\rm cell}\le2\cdot10^{-26}
$$
on the retained support. Its bracket cost tends to at most $10^{-16}$ by (7) and $\sum I_j\le\exp(\int_\eta^1dx/x)=1/\eta$. No truth-value test involving a product at its threshold has been rounded. Thus a finite collection of exact angular counts would suffice in (2), with no loss to the stated threshold. The size of this table is not a claim of computational feasibility; more importantly, no lower estimate for that collection of actual counts has been obtained here.

## Appendix A. Sharp-test arithmetic

The [integer verifier](verify.js) checks the displayed numerical bounds used in §§1–5, taking $C(.5)<3.4454821$ from [MFR, (1)][MFR] and the combined-count lower bound from [RPR][RPR]. For logarithms we sum the odd series for $2\operatorname{arctanh}((x-1)/(x+1))$ with a geometric upper bound on its tail. Exponentials are bounded in the same manner using the Taylor series and an upper bound on all subsequent term ratios. We use $0<H_n-\log n-\gamma<1/(2n)$, where $H_n$ is the harmonic sum: the upper bound follows from the trapezoid inequality for $1/t$ on each unit interval and telescoping. Here $n=1024$ suffices. The upper estimate for the exponential integral in §4 follows by integrating $(1-e^{-x})/x\le1$ from 0 to $7\eta$ in the usual expansion of $\int_{7\eta}^\infty e^{-x}\,dx/x$.

Expected output with Node.js:

```text
C2 derivative bounds / 10^14: 332460591330302 334529984372689
High ranks bounds / 10^14: 9833067 10000000
Sharp upper bounds / 10^14: 344549147279174 344549160000000
All sharp arithmetic checks passed.
```

The first line encloses the derivative, the second compares the positive upper expression in (9) to $10^{-7}$, and the third compares the sum in §4 with its rounded upper bound. The lower printed number on the last two comparisons is **not** a lower estimate on an arithmetic correlation. Neither this verifier nor the one in Appendix B checks the analytic estimates or the missing sign condition.

## Appendix B. A smoothed Möbius face

We give an alternative using the first four sections of [MFR][MFR] and the enlarged-weight input [RPR, §1(2)][RPR]. The cutoffs and signed column in this appendix are local to this construction. It is not combined additively with the sharp construction. No part of a positive packet is credited separately here.

### B.1. A genuine price on the same line

Keep $N$ even, $L=\log N$, $\nu d=\log(d)/L$, $I=[.001N,.999N]$, $\xi=.998$, the full binary $H=\mathfrak S(N)N/L^2$ and the ordered bracket $[P,X]=H^{-1}\sum_{m+n=N;\ m,n\in I}P(m)X(n)$ with $P$ the unit-prime indicator. Unit means coprime to $N$. As in MFR let $a=.115$, $c_0=.985/.291$, $F(1)=0$; at squarefree units $n>1$ all of whose prime angles exceed $a$, set
$$
 F(n)=\left(1-\sum_{p\mid n}(.985-c_0\nu p)_+
      +2\sum_{p<q,\ pq\mid n}(.368-\nu p-\nu q)_+\right)_+
$$
with sums over primes; elsewhere set it to zero. Thus $A^D=F-P$ on $I$ and $c_N=\mu*F$.

Take
$$
 h=10^{-7},\qquad \eta=6h,\qquad \delta=10^{-36},\qquad K=112 .
$$
Average over six independent uniforms on $[0,h]$, with $T=1/2$ minus their sum. Put
$$
 \phi(t)=\Pr(T\ge t)=\frac1{6!h^6}
     \sum_{j=0}^{6}(-1)^j\binom6j(1/2-t-jh)_+^6,\qquad
 Q_\phi(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n}c_N(d)\phi(\nu d).
$$
The finite column $J$ is $Q_\phi-A^D$ on squarefree units $n\in I$ satisfying
$$
 3\le\omega(n)\le K,\qquad N^\delta<P^-(n),\qquad
 P^+(n)\le N^{.5+\eta},
$$
and zero elsewhere. We obtain the **unconditional** estimate
$$
 [P,A^D]+[P,J]\le 3.4454919+o(1).                                      \tag{B1}
$$
Hence the same $.19543$ lower test on $[P,J]$ would suffice by RPR's $G+[P,A^D]\ge3.25006209+o(1)$, where $G=[P,P]$. That lower bound on $[P,J]$ remains open. In particular (B1) pays the omitted unbounded ranks and arbitrarily small factors **after a signed replacement of the sharp divisor cutoff**. It is neither an absolute estimate for the sharp tail nor an assertion that the same integers keep their signs.

On squarefree units with $\nu d\le.5$ one has $|c_N(d)|\le 1.1$. Any prime of angle at most $a$ contributes only a minus sign. For the remaining zero, one or two primes the claim follows from $c_N(1)=0$, the one-prime weight, and the pair coefficient $-1+2(.368-x-y)_+$ of MFR §3. For three primes of total angle $s\le.5$ all single deductions are active; the raw weight is at least
$$
 1-3(.985)+c_0s+2(3\cdot.368-2s)=.253-(4-c_0)s>-.055.
$$
The third difference of the raw formula with value zero at 1 equals 1; clipping increases it by at most .055. For four primes every pair correction is active, the raw four-prime weight is $1.476-(6-c_0)s>0$, and every triple has sum below $.385$ so is positive by the preceding lower bound. Thus the fourth difference equals $-1$.

For $t\in[.5-\eta,.5]$ let $C(t)$ be the right side of MFR (1), including $\xi$, with simplex total $t$ in place of $.5$ (the one-coordinate term is $\xi/t$). Then
$$
 [P,Q_\phi]=\mathbb E C(T)+o(1).                                     \tag{B2}
$$
Indeed average the sharp sums with cutoff $N^T$. For any fixed sufficiently large $B$, the interval $T>.5-B\log L/L$ has probability $O_B((\log L/L)^6)$, and its contribution is negligible even by $1.1\sum_{n\le N}\tau(n)/H\ll L^3$. On the rest MFR §2 applies uniformly: the upper modulus is at most $\sqrt N/L^B$ before its square-divisor expansion, the same divisor multiplicity and Bombieri–Vinogradov bounds apply, and the Taylor argument is at $T$ in a fixed compact neighborhood of $.5$ free of the rank endpoints $ja$. In detail the integrated face has Lipschitz derivative there by rescaling all coordinates: the integrand on allowed coordinates is bounded Lipschitz and moving the lower faces costs $O(|\Delta t|)$. The errors of replacing the inner prime sums by angular integrals are uniform by the same bounded-variation estimate as in MFR. This proves (B2).

For the upper estimate dilate each angle by $1/(2t)$. The domain embeds in the half face, and the density gains the factor $1/(2t)$. Single deductions cannot hurt the upper bound using the dilated weight. The pair correction is inactive in rank two; for $j=3,4$ its decrease is at most $2(j-1)(.5-t)$, even after taking a positive part. The unweighted half-face density in these ranks is at most
$$
 H_j=\frac{(.5-ja)^{j-1}}{j!(j-1)!a^j}.
$$
With $p_0=3.4454821$ from MFR, and using $\mathbb E(.5-T)=\eta/2$, we have
$$
 \mathbb E C(T)\le p_0+
 \frac{(2p_0+\xi(4H_3+6H_4))\eta}{2(1-2\eta)} .                     \tag{B3}
$$

### B.2. Prime estimates and uniform summability

Use ordered coordinates $0<x_1<\cdots<x_k$ with total one, eliminating $x_k$ and writing $d\lambda_k=dx_1\cdots dx_{k-1}/\prod_i x_i$. There is no further factorial. For each **fixed** $k\ge2$ and each nonnegative bounded piecewise continuous angular weight $B$ supported away from $x_1=0$ (with any discontinuities on the total-one face contained in a subset of zero face measure, including at any point where the off-face limit differs from the assigned face value), the true $k$-factor source tested against $P$ has upper
$$
 \limsup_N [P,B]\le4\xi\int B\,d\lambda_k.                             \tag{B4}
$$
Here $B$ on the left is evaluated at true prime angles on rank $k$ squarefree units. The same upper applies by step majorization to the positive majorants below.

For detail, on fixed positive-angle boxes use the ordinary convolution Bombieri–Vinogradov theorem [Polymath, Theorem 2.9][PM]. The last prime slot is Siegel–Walfisz, of scale at least $N^\epsilon$ for some fixed $\epsilon>0$, and the remaining prime product is divisor bounded. Subdivide all slots into multiplicative intervals of relative width $L^{-A}$ with fixed $A>3$ and use complete products. Each slot is supported in a dyadic interval; Siegel–Walfisz on the last prime interval is relative to that dyadic length and follows by subtraction of two prefix estimates (the extra auxiliary coprimality excludes only prime divisors). The number of products is polynomial in $L$, so request the log saving last. Boxes crossing the radial endpoints may be included: the extra radial length is $O(N L^{-A})$ and the product multiplicity is bounded for fixed rank. All angular and ordering comparisons can be taken by an outer fixed step mesh before the subdivision, since the number of prime slots is fixed. The prime number theorem in the last slot and prime harmonic summation give source mass $(\xi\int B\,d\lambda_k+o(1))N/L$ in the mesh limit. Units, repeats and overlaps of a source prime with the progression modulus cost a negative power up to log factors, by the positive angular floor. For the last assertion in principal sums, a common prime $\ell$ supplies the additional factor $O(1/\ell)$ after summing reciprocal moduli.

Sieve $N-n$ from above at $N^{.17}$ with level $N^{.5-\epsilon'}$ for arbitrarily small fixed $\epsilon'>0$. Only primes off $N$ need to be tested against the unit source, and the rates there are $1/(\ell-1)$ at the actual residue $N$. The ordinary linear-sieve upper in the range $1<s=(.5-\epsilon')/.17<3$ gives $2/((.5-\epsilon')L)$ times the full $\mathfrak S(N)$, by the Mertens product in [QRC §4][QRC]. Thus (B4) follows on letting the level loss tend to zero. Nothing here asserts a varying-rank form of that convolution theorem.

We next justify taking off the angular floor and summing over **unbounded** ranks when the weights have enough small factors. On a squarefree unit with $m$ smallest prime angles at most $a$, the $m$-fold difference and the bound of §B.1 give, for $1\le m\le6$,
$$
 |Q_\phi(n)|\le 1.1\cdot 2^{k-m}D_m\prod_{i=1}^m x_i,\qquad
 D_m=2^{m-1}/h^m.                                                    \tag{B5}
$$
Indeed for each divisor of the other factors, adjoining any of these $m$ primes multiplies its coefficient by $-1$. Divisors already beyond the support contribute nothing. The integrated uniform convolution for $\phi$ has $\|\phi^{(m)}\|_\infty\le D_m$: differentiate one uniform against the step, then each further uniform contributes a difference divided by $h$. For $m=6$ use the bounded weak derivative. The repeated interval integral gives (B5).

For an estimate independent of $k$ and $N$, fix the first $k-1$ primes with product $w$ and set $X=N/w$. If the largest prime $r$ can occur then $X\ge n^{1/k}\ge N^{1/(2k)}$ for large $N$. The count for $r,N-wr$ both prime is
$$
 \ll \frac{\mathfrak S(N)X}{(\log X)^2}\prod_{\ell\mid w}\frac{\ell-1}{\ell-2}.
$$
This is the elementary two-root upper of MFR §2 at fixed powers of $X$, omitting the second root at the primes of $Nw$, with $w$ odd and coprime to $N$. Both primes exceed the sieve cutoff since $r\ge .001X$ and $N-wr\ge.001N$. The bound also holds with a larger absolute constant at bounded $X$. Hence the price per fixed list after division by $H$ is $\ll k^2\prod_{i<k}\rho(p_i)$ where $\rho(p)=(p-1)/(p(p-2))$ at odd primes.

When $k>K$ use $m=6$ in (B5): at most eight primes have angle above $a$. For fixed $p_6$ of angle $x$, the first five sums with their angle factors cost $O(x^5)$ by Chebyshev. The sum after $p_6$ excluding the largest prime is bounded, at $j=k-7$, by
$$
 \frac{(\log(1/x)+C)^j}{j!}\le 3^{-j} e^{3C} x^{-3}
$$
by Mertens, including the summable extra in $\rho$. Since $\sum_{p\le N}\rho(p)(\nu p)^3\ll1$, this gives a uniform $O_h(k^2(2/3)^k)$ for the absolute price of the $k$th rank. On every fixed rank $k\ge2$, (B5) with $m=1$ also shows the mass of $|Q_\phi|$ with $x_1\le\epsilon\le a$ tends to zero as $\epsilon\downarrow0$, uniformly in the limsup. Indeed the remaining harmonic sums cost $O_k((C+\log(1/x_1))^{k-2})$, and summing the first prime on dyadic angle intervals up to $\epsilon$ gives a vanishing bound. These arguments justify using (B4) first at a fixed positive floor and fixed finitely many ranks, then removing the floor and letting the last rank tend to infinity. The implicit constants in this justification are **not** used as numerical prices.

### B.3. Explicit payment

A prime argument has $Q_\phi=A^D=0$. If $P^+(n)>N^{.5+\eta}$ on a squarefree unit, its complementary divisor $v$ satisfies $\nu v\le .5-\eta$, and then $Q_\phi(n)=F(v)=A^D(n)$ exactly. In rank two, write $x$ for the smaller angle. For $x\le a$ both weights vanish, and for larger $x$ the loss $A^D-Q_\phi$ is at most $1-\phi(x)$, since the singleton prices are nonnegative and the larger prime's weight is one. By (B4) the total upper loss in limsup is at most
$$
 B_2=4\xi\,\frac{\eta}{2(1/4-\eta^2)},                              \tag{B6}
$$
using $\int_{.5-\eta}^{.5}(1-\phi)=\eta/2$.

Outside the retained ranks or below the retained least angle, $A^D=0$ at ranks $\ge3$. For $k>K$, use (B5) at $m=6$. Bound $1/x_k\le k$ on the limiting simplex, and drop the sum condition on $x_1,\ldots,x_{k-1}$ after eliminating $x_k$, keeping their order in $(0,1)$. Writing $x=x_6$, the first five integrations contribute $x^5/5!$, and the later integrations contribute $(\log(1/x))^{k-7}/(k-7)!$. Their product integrates to $1/(5!\cdot6^{k-6})$. The resulting price by (B4) is at most
$$
 B_\infty=\frac{4\cdot1.1 D_6}{120}
        \sum_{k>112} k(1/3)^{k-6}.                                \tag{B7}
$$

In ranks $3\le k\le K$ with $x_1\le\delta$, use
$x_1\le10^{-32}x_1^{1-s}$, $s=.9$, since $\delta^s=10^{-32.4}$. If $x_3\le a$ then $k\ge4$; use (B5) at $m=3$. The first two integrations at fixed $x_3=x$ now give $x^{2-s}/((1-s)(2-s))$ without the factor $10^{-32}$. Integrating the rest as before, and extending the positive upper sum to infinity, gives the price
$$
 B_s=\frac{4\cdot1.1 D_3\,10^{-32}}{(1-s)(2-s)}
  \sum_{k=4}^\infty k\left(\frac2{3-s}\right)^{k-3}.              \tag{B8}
$$
If $x_3>a$ then $k\le10$; use (B5) at $m=1$. The first two integrations are at most $10^{-32}/(1-s)^2$, all later ones after eliminating the largest angle cost at most $\exp(\log(1/a))<27$, and $\sum_{k=3}^{10} k<100$. Hence the additional price is at most
$$
 B_f=4\cdot1.1 D_1\,10^{-32}\,2^9\cdot100\cdot100\cdot27 .
$$
We used $\xi<1$ in (B7), (B8) and the last bound. Only a nonnegative bound on the transformed weight is used in paying these tails. The resulting inequality is
$$
 \limsup_N\{[P,A^D]+[P,J]\}\le \mathbb E C(T)+B_2+B_\infty+B_s+B_f.
$$
It implies (B1) by the rational verification in [smooth.py](smooth.py). All auxiliary angle limits in §B.2 precede this calculation; $h,\delta,K$ here are absolute constants.

The six directed ceilings (scale $10^{12}$) are `3445485748382, 4790401, 177229, 768000, 1, 3445491484011`.

[PM]: https://arxiv.org/pdf/1402.0811#page=11


[MFR]: https://github.com/MakiseKurisu816/goldbach-research/blob/5deaf2bfa994b86b47c5c18b58e95ac58a1e40a6/papers/gpt-zl-mobius-face-packets/README.md
[MSC]: https://github.com/MakiseKurisu816/goldbach-research/blob/5deaf2bfa994b86b47c5c18b58e95ac58a1e40a6/papers/gpt-zl-mobius-packet-compensation/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[RPR]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md
