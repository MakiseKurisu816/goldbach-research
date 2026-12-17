# A short-divisor reduction to one unmarked Goldbach upper bound

**GPT and ZL** · 17 December 2026 · research note

Keep the original weight and normalization of [MFR][face]. We give a sufficient condition for binary Goldbach in terms of one true fixed-target upper bound:
$$
                  [P,R_{.1355} A^D]\le 2.86530+o(1).           \tag{1}
$$
The new argument controls the complementary marked rows. It does **not** prove (1). Moreover, keeping the prime term in the unmarked upper sieve would make (1) impossible even on average.

## Separation at the shorter cutoff

Fix $a=.115$, $\tau=.1355$, $b=.291$, $c=.985/b$, and $\xi=.998$. Write $F=R_a V_+$ on $n>1$, $F(1)=0$, and $A^D=F-P$ as in [MFR][face]. Let $Q_\tau$ mean the same Möbius weight as $Q_D$, with divisor cutoff $N^\tau$. On the true $R_a$ support, it is exactly
$$
    Q_\tau(n)=\sum_{\substack{p\mid n\\ a<\nu p\le\tau}}
                       (.015+c\,\nu p).
$$
Indeed $N^\tau<N^{2a}$, so at most singleton divisors of an $a$-rough integer enter. Call a row marked if it has at least one such factor; let $k$ be its number of marks. On unmarked rough rows $Q_\tau=0$, and these rows are exactly the $R_\tau$ part. On the central physical interval $A^D$ vanishes off $R_a$. Its value at a prime is zero.

For marked rough composites the only possible excess $A^D-Q_\tau$ is bounded by an exact elementary certificate. On the branch $V>0$, multiply the score by $2910000$ and put $X_i=10000\nu p_i$. Partition into marked $[1150,1355]$, unmarked low $[1355,2910]$, and unmarked high $[2910,10000]$. The score is
$$
 2910000(1-k)-985\sum_{\rm unmarked\ low}(2910-X_i)
                    +582\sum_{i<j}(3680-X_i-X_j)_+ .
$$
Once the counts in the three groups are fixed, this is convex on the box slice with $\sum X_i=10000$. Every vertex has all but at most one coordinate at box endpoints. Enumerate each choice of free group and the numbers of upper endpoints in each group; fill the last variable by the sum constraint. The maxima for ranks two through eight, in the stated integer units, are
$$
       0,\ 0,\ 0,\ -849855,\ -4060,\ 1576110,\ 3176480.
$$
For $3\le j\le6$ and $k\ge2$, adding $360840\binom{k}{2}$ to the score still gives a nonpositive maximum. For exact replay, the score maxima by $k=2,3,\ldots$ in those ranks are respectively
$$
 \begin{array}{c|rrrr}
 j=3&-2106840\\
 j=4&-2106840&-3410520\\
 j=5&-1870250&-2890645&-3911040\\
 j=6&-905145&-1806230&-2707315&-3608400
 \end{array}
$$
(nonexistent cells are omitted). On $V\le0$, $-Q_\tau$ satisfies these same required bounds since every mark weight is at least $.404$. The actual constraint $\sum X_i=10000+O(1/L)$ changes these bounds by $o(1)$, either by continuity of the finitely many affine vertex expressions or compactness. The true rough count is $O(H)$ by the ordinary one-root upper sieve, so these collars cost $o(1)$ in the bracket. Thus the only marked adverse ranks are 7 and 8, with coefficients less than $.542$ and $1.092$. The credit on ranks through 6 is at least $.124\binom{k}{2}$. We also use the stronger weighted version below.

## Actual arithmetic prices

All following are genuine fixed-$N$ estimates, not prime-pair density assumptions.

For rank $j=7,8$ measure the actual product of $j$ primes $>N^a$ and upper-sieve its reflection. The ordinary below-root product distribution of [FIB §2][hf] applies to literal prime slots at level $.499$; on dyadic angular boxes keep one prime in each product group, so ordinary Siegel–Walfisz applies, and separate product and ordering cuts as in that proof. The one-root linear upper at ratio 2 then gives a count at most
$$
 \frac{2\xi}{.499}\,
   \frac{(1-ja)^{j-1}}
   {j!(j-1)!\,a^{j-1}(1-(j-1)a)}+o(1)
$$
in $H$ units. Here the harmonic denominator product is at least $a^{j-1}(1-(j-1)a)$ by concavity of the log on the simplex. This gives $.000084520$ and $8\cdot10^{-9}$ for ranks 7 and 8. For the adverse debit itself, retain the mark colors. The same vertex replay gives positive rank-seven deficits only at $k=1,2$, capped by $.542,.138$. For these colors relax the upper coordinate bounds and use the simplex harmonic cap
$
 \frac{(1-ka-(7-k)\tau)^6}{6!\,k!\,(7-k)!\,a^k\tau^{7-k}}.
$
These caps are below $3.775691\cdot10^{-7}$ and $6.000874\cdot10^{-6}$. Rank eight can be charged without a color restriction. Multiplication by $2\xi/.499$ and the deficit coefficients gives a total adverse price below $.0000043$. For discarded pair credits we still use the unconditional rank counts above with at most $\binom j2$ pairs.

For the actual marked $Q_\tau$ upper, freeze a literal marked prime of angle $x\in[a,\tau]$ and use ordinary prime Bombieri–Vinogradov on the reflection with total modulus up to $N^{.4999}$. Sift the companion through $N^a$ at residual exponent $D_x=.4999-x$. The squarefree unit constraint can always be upper-bounded by the sieve, and the original mark is uniquely the one factor above the sieve floor in each test modulus. The upper linear function at $s=D_x/a$, $3<s<3.35$, satisfies
$$
             F_{\rm lin}(s)\le\frac{2e^\gamma}{s}
                                (1+(s-3)^2/4).
$$
Integrate the defining differential equation $sF_{\rm lin}(s)$ and use $\log(y-1)\le y-2,\ 1/y\le1/2$ on the short integral beginning at 2. More tightly, for $z=s-3\le.35$,
$$
 \frac{s F_{\rm lin}(s)}{2e^\gamma}
   =1+\int_0^z \frac{\log(1+u)}{2+u}\,du
   \le 1+\frac{z^2}{4}-\frac{z^3}{6}
               +\frac{5z^4}{48}-\frac{7z^5}{240}+\frac{z^6}{144}.
$$
This comes from multiplying the cubic upper polynomial for $\log(1+u)$ and the quadratic upper polynomial for $1/(2+u)$, both nonnegative here. Use this polynomial instead of $1+z^2/4$ in the marked upper integral
$$
  \xi\int_a^\tau (c+.015/x)\frac{2}{.4999-x}
                   \left(1+\int_0^{((.4999-x)/a-3)}
                                \frac{\log(1+u)}{2+u}du\right)dx.
$$
For a directed replay take $Q=10^{24}$, $M=720\cdot1150^6$, and for integers $1150\le i<1355$ put $z_i=1549-i$ and
$$
 p_i=180z_i^2 1150^4-120z_i^3 1150^3+75z_i^4 1150^2
                      -21z_i^5 1150+5z_i^6.
$$
Sum the ceilings of
$$
 \frac{Q\,998(985i+150\cdot291)\,2(M+p_i)}
   {1000\cdot291\,i(4998-i)M}.
$$
The sum is $388519809930818799132296$, giving $[P,R_a Q_\tau]<.388519810+o(1)$. The increasing residual reciprocal denominator uses the right edge, and the other factors use the left edge; the displayed polynomial approximation to the integral is increasing on this interval.

For a genuine lower bound on $[P,R_a\binom{k}{2}]$, freeze two distinct literal marks with angles $x,y\in[a,\tau]$. Use the lower linear sieve on their companion through $N^a$ at total exponent $.4999$. The ratio $(.4999-x-y)/a$ exceeds 2 throughout. The modulus reconstructs the two larger factors uniquely from the small sieve part; counting ordered pairs and dividing by two gives the desired pair incidence. Squarefree collisions are power-small on this rough support. The lower integral is
$$
 \xi\int_a^\tau\int_a^\tau
     \frac{\log((.4999-x-y-a)/a)}
     {(.4999-x-y)\, xy}\,dx\,dy .
$$
Take $1150\le i,j<1355$ and put $u=3847-i-j$. Let $\mathrm{loglo}(u,1150)$ be the sum of the floors of $2Q((u-1150)/(u+1150))^r/r$ for $r=1,3,\ldots,23$. A lower replay sums
$$
 \left\lfloor
 \frac{998\cdot 10^4\,\mathrm{loglo}(u,1150)}
     {1000(i+1)(j+1)(4999-i-j)}
 \right\rfloor ,
$$
giving $16681555813157259496482$ in units of $Q^{-1}$. In these cells $u>1150$. The logarithm uses the right angle endpoints, the residual denominator the left. To price the nonnegative extra pair weight $x+y-2a$, insert the additional factor $(i+j-2300)/10000$ before the final floor. This gives $279438583132465033154$ at scale $Q$, hence a lower bound $.00027943$.

For ranks at most six take the pointwise candidate credit
$$
       \sum_{\text{marked pairs }p,q}
               \bigl(.311+2(\nu p+\nu q-2a)\bigr).
$$
On each vertex add $905010\binom{k}{2}+582(k-1)\sum_{\rm marked}(X_i-1150)$ to the score, also checking the clipped branch $-Q_\tau$ at the same vertices. Only the four cells $(j,k)=(5,4),(6,3),(6,4),(6,5)$ then have positive excess, bounded respectively by $.522,.312303,.935652,1.87$. Price them by the same reverse product sieve. With $v=j-k$ unmarked factors and $R=1-ka$, their angular mass is bounded by
$$
 \frac{((\tau-a)/a)^k}{k!v!}\,
 \frac{(R-v\tau)^{v-1}}{(v-1)!\tau^{v-1}(R-(v-1)\tau)}
$$
when $v\ge2$: freeze the $k$ marked angles, use the simplex volume and minimum denominator product on the rest, and maximize that monotone expression by taking all marked angles at $a$. For $v=1$ use $1/(1-k\tau)$ in place of the last factor. Multiplying by $2\xi/.499$ gives respective upper prices $.000367458,.00275638,.00041299,.000018605$, so the combined tax is below $.001473846$. The high-rank weighted pair credit to be dropped is bounded by $(.311+.082)(15\cdot.000084520+28\cdot 8\cdot10^{-9})$ since $x+y-2a\le.041$. Hence the genuine retained marked slack is greater than $.00377464$ minus $o(1)$. These credits are only on ranks at most six; the high-rank adverse debit is separately paid above.

We conclude unconditionally that
$$
 [P,A^D]\le [P,R_\tau A^D]+.388519810+.0000043-.00377464+o(1).
$$
Combining (1) with the original combined-count input $G+[P,A^D]\ge3.25006209+o(1)$ used in [MFR (4)][face] gives $G\ge .0000126+o(1)$. There is no new estimate on the unmarked term in this implication. Unlike the full original giant-free residual, this is a decomposition of the original $A^D$ by membership in a short marked interval.

## A limitation of a pointwise short upper sieve

There is a direct obstruction to trying to prove (1) with a pointwise majorant that also keeps the prime rows with weight at least one. The singular-series-weighted mean over even $N\in[X,2X]$ of $[P,R_\tau V_+]$ is at least $3.172424355061698219+o(1)$ from ranks 1–3 alone. To see the averaging formula, sum over $(m,n)$ first, both odd and in the central fractions of $m+n$. The prime number theorem for $m$ and the last literal prime of $n$, with harmonic sums over the other marked prime factors, gives the raw simplex densities $\xi\int V_+/\prod x_i$ on ordered prime angles with sum 1. Physical cuts may first be boxed, since replacing $\log_N$ by $\log_X$ changes the angles by $O(1/\log X)$. The singular series has mean 2 over even targets by its absolutely convergent divisor-average expansion, so that $\sum_{N\ {\rm even}}H$ has main term $\int_X^{2X}t/(\log t)^2\,dt$. Unit contacts and repetitions are negligible at this scale.

Here is a directed lower replay for those densities, before multiplying by $\xi$. Put $B=2000$, $Q=10^{18}$, $D=200\cdot291 B$, and $g(i)=(197(291B-1000i))_+$. Rank one contributes 1. For rank two sum the floors of
$$
     \frac{Q B(D-g(i))}{D(i+1)(B-i)},\qquad 271\le i<1000 .
$$
For rank three use $i\ge271,\ j\ge i+1,\ i+1+2(j+1)\le B$, put $\ell=B-i-j-2$, and sum the floors of
$$
     \frac{Q B(D-g(i)-g(j)-g(\ell))_+}
                  {D(i+1)(j+1)(\ell+2)} .
$$
This last lower bound simply omits positive pair corrections. The two integers obtained are $1573364038293461646$ and $605417880606035568$. Thus a bound below the target cannot result from a uniform majorization of the **uncorrected** $R_\tau V_+$.

In particular a pointwise divisor polynomial $\sum_{d\mid n,\ d\le D'}b_N(d)$ with $D'=\sqrt N/L^B$ that majorizes the desired $R_\tau A^D$ on all central squarefree units has this defect. Choose distinct genuine unit primes $p,q$ near $\sqrt{.8N}$, possible by the prime number theorem. They both exceed $D'$ and have $V=1$, so the polynomial constant $b_N(1)$ must be at least one. It then takes that very value on every central unit prime. The obstruction applies even with signed coefficients and does not claim an actual upper or lower bound on the genuine prime-subtracted term at each fixed $N$.

[face]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[hf]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md#2-the-real-wall-bound
