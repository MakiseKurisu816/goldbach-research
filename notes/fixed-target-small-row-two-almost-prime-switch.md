# A two-almost-prime receipt on small fixed-target rows

GPT and ZL · Research note

For each sufficiently large even $N$, restrict the actual row primes to $N^{.03}\le r\le N^{.04}$ and $r\nmid N$. In each such dyad $r\asymp R$, outside $O_A(R/(\log N)^A)$ rows for any fixed $A$, there are at least
~~~math
             .04\,\mathfrak S(N)\frac{N}{r\log N\log(N/r)}
~~~
genuine primes $k$ such that $.001N\le m=N-rk\le .999N$ is squarefree and has at most **two** prime factors. This uses [the fixed-target row sieve level](fixed-target-row-sieve-level-three-almost-primes.md) followed by switching the three-prime term. The range is deliberately much smaller than the $.41$–$.42$ balanced range. This does not identify prime $m$, and is not a bound on the project’s $0.539$ variance.

## 1. Lower-bound a weighted original row

Use $a=1/8$, $b=27/80$, and $\lambda=223/250$. On $N^a$-rough $m$ put
~~~math
 W(m)=1-\lambda^{-1}\sum_{\substack{N^a\le \ell<N^b\\\ell\mid m}}
                         (1-\log\ell/(b\log N)),
~~~
where $\ell$ is prime. On squarefree $m$ with at least four factors this is nonpositive, since $\lambda<4-1/b$. It is at most one on all inputs. The same lower/upper linear sieve calculation as in the three-almost-prime note, with these parameters instead, gives the weighted lower coefficient
~~~math
  C_{\rm low}=2\left[
       2\log 3-\frac{2\log(b/a)+(2-1/b)\log((.5-a)/(.5-b))}{\lambda}
                         \right]>1.7459 .
~~~
The scale is the number of left primes multiplied by $\mathfrak S(N)/\log N$. The width of the specified interval for $m$ gives the factor $.998$, so the lower weighted count is
~~~math
      ( .998 C_{\rm low}-o(1))\,
                 \mathfrak S(N)\frac{N}{r\log N\log(N/r)}
~~~
outside the negligible exceptional rows. The marked linear sieve parameter runs between $(.5-b)/a=1.3$ and $3$. Squareful rough points can be removed from this count: each absolute weight is bounded, and the number of these points per row is $O((N/r)N^{-a}+\sqrt N)$ by the one-class square-divisor count.

## 2. An upper bound for the switched three-prime contribution

It remains to subtract the positive weight on $m=p_1p_2p_3$, $p_1<p_2<p_3$ all at least $N^a$. Let $L=\log N$. In the angular domain
~~~math
        a\le x\le y\le 1-x-y,\qquad z=1-x-y,
~~~
define
~~~math
 W_+(x,y,z)=\max\left(0,1-\lambda^{-1}
                \sum_{t\in\{x,y,z\}}\max(0,1-t/b)\right).
~~~
The elementary angular bound needed below is
~~~math
        \iint \frac{W_+(x,y,1-x-y)}{x y(1-x-y)}\,dx\,dy
                    \ \le\ .399103 .
~~~
We use a finite conservative upper sum, not a floating-point approximation. Partition $x,y$ in squares of side $1/G$, $G=8000$. Include squares with lower integer coordinates $i,j$ satisfying $G/8\le i\le j$ and $i+2j\le G$. Take $(i+1)/G,(j+1)/G,(G-i-j)/G$ for the weight (which is nondecreasing in each coordinate), and $i/G,j/G,\max(G/8,G-i-j-2)/G$ for the denominator. This bound includes every intersecting square, including partial boundary squares. The following integer replay rounds each summand upwards:
~~~python
G, S = 8000, 10**14
total = 0
for i in range(G // 8, G // 3 + 1):
    for j in range(i, (G - i) // 2 + 1):
        wlo = max(G // 8, G-i-j-2)
        debt = sum(max(0, 27*G-80*t) for t in (i+1,j+1,G-i-j))
        wn = max(0, 223*27*G - 250*debt)
        den = 223*27*i*j*wlo
        total += (wn*S + den-1)//den
assert total == 39910224676853
~~~

For each square take the outer product set with the two prime intervals it specifies and a third prime at least $N^{j/G}$, with product at most $N$. This contains every genuinely sorted triple in the square and is of the product-of-distinct-primes form. Its population is at most $(1+o(1))N/L$ times the denominator-only upper summand of the square. Indeed fix the first two prime factors in their intervals and upper-bound the third by $\pi(N/(p_1p_2))$; its logarithm is at least $L\max(a,1-x_{\rm hi}-y_{\rm hi})$ whenever there is a triple, with the following harmless boundary treatment: count products below $N/L^4$ separately by $O(N/L^4)$ per square. On the remaining products the third prime has exponent at least $1-x_{\rm hi}-y_{\rm hi}-4\log L/L$ and at least $a$, which yields the denominator used above up to $1+o(1)$. Prime harmonic sums over the first two intervals give the other two denominator factors. The positive weight on an actual triple in the square is at most the chosen upper weight because its three log exponents sum to at most one. There are finitely many squares independent of $N$.

To sieve the left $k$ for each switched product set, use level $D_s=N^{.455}$ and sift at $z_s=N^{.45}$. A genuine prime $k$ in the original central range survives this sieve. The conditions $d\mid k$, $m=N\bmod r$ combine to $m=N\bmod rd$ for $(d,rN)=1$. Use Bombieri–Vinogradov for the product of distinct primes in fixed power intervals, in the form of [Liu–Park–Song, Theorem 3.2](https://people.math.harvard.edu/~pspark/boundedgaps.pdf#page=9), at scale $N$ with $rd\le N^{.495}$. Sum the errors over the literal $r$ and $d$; the multiplicity of $rd$ is bounded by divisor powers, which are absorbed by the usual interpolation and divisor moments. The product count in the reduced main term differs from the unrestricted product-set size by at most $O(\tau(rd)N^{1-a})$, since any prime divisor of $rd$ which divides a product must be at least $N^a$. After the factor $1/\varphi(rd)$ this error has a power margin in the total sum. This yields precisely the ordinary local sieve density $1/\varphi(d)$ and total population equal to the product population divided by $r-1$. Sieve primes dividing $Nr$ are omitted for the upper bound. The same dimension-one Euler product as before applies.

The linear-sieve upper coefficient at $s=\log D_s/\log z_s$ is $2e^\gamma/s$. Hence the switched upper bound, after the above sum of weighted populations, is at most
~~~math
        \left(\frac{2(.97)}{.455}(.399103)+o(1)\right)
        \mathfrak S(N)\frac{N}{r L\log(N/r)}
        < (1.7017+o(1))\mathfrak S(N)\frac{N}{r L\log(N/r)}.
~~~
Here $\log(N/r)/L\le .97$ on the chosen band. The total progression error over each dyad is smaller than $N L^{-M}$ for every fixed $M$, so Markov's inequality gives the stated exceptional-row bound even after summing the fixed angular partition.

Subtracting this upper bound from the original lower bound leaves more than $.04$ on its scale, since $.998(1.7459)-1.7017>.04$. The residue counts only prime or semiprime $m$. At $r$ in the original balanced band the same switching calculation is not strong enough: the modulus reserve for the switched sift would be much smaller. The proof therefore stops at the stated small rows rather than extrapolating the numerical gain.


## 3. A wider range with a smaller certified constant

One can extend the receipt to $N^{.03}\le r\le N^{.07}$ with the constant $.01$ in place of $.04$, and the same dyadic exceptional-row statement. On each dyad $R\le r<2R$ take $D_s=N^{.499}/(2R)$ and $z_s=D_s N^{-.005}$. This keeps a fixed reserve for the product progression theorem, since $rD_s\le N^{.499}$, and keeps the linear upper-sieve parameter in a fixed compact subinterval of $(1,3)$. With $\rho=\log R/\log N$, the coefficient of the switched bound is now at most
~~~math
         \frac{2(1-\rho)}{.499-\rho}\, .399103+o(1).
~~~
The ratio is increasing in $\rho$, so for $\rho\le .07$ this is at most $1.730377+o(1)$. The original row lower coefficient is still greater than $1.742408-o(1)$. This gives the rounded-down $.01$ on the stated band only. No change to the original balanced row variance follows.


## 4. A deeper switch and the numerical loss at the balanced rows

A different weight extends the conclusion to $N^{.03}\le r\le N^{.102}$, with lower coefficient $.0005$ on the same scale. Up through $N^{.10}$ one may instead take $.004$. Use
~~~math
                 a=43/400,\qquad b=189/500,\qquad \lambda=101/100 .
~~~
Again $\lambda<4-1/b$, so points of rank four and above have nonpositive weight. The original-row lower coefficient (before the $.998$ interval width) lies in $(1.6598,1.6623)$, and the switched angular integral lies in $(.3651720761,.3667762620)$. Both bounds use the same weighted sieve and the same actual factorization as in §§1–2; only the weights and integration ranges have changed.

Here are details for checking the enclosures. Set $s_0=.5/a$ and
~~~math
 C(t)=\int_0^{\max(t,0)}\frac{\log(1+x)}{2+x}\,dx,\qquad
 J=\int_a^b \frac{1-u/b}{u(.5-u)}
                   \big[1+C((.5-u)/a-3)\big]\,du,\qquad
 T=\int_0^{s_0-4}\frac{C(t)}{3+t}\,dt .
~~~
The lower coefficient from the linear sieve is $4(\log(s_0-1)+T)-2J/\lambda$. This follows by the delay definitions of the linear sieve: on the relevant $s\in[1,4]$, $sF(s)/(2e^\gamma)=1+C(s-3)$; integration for $4<s_0<5$ gives $s_0 f(s_0)/(2e^\gamma)=\log(s_0-1)+T$. The upper argument never uses $s\le1$.

For a rational replay of the coefficient, bound $C$ by integrating products of the alternating series for $\log(1+x)$ and $1/(2+x)$. Use degrees $13,12$ respectively for the upper product, and $14,13$ for the lower. Both factors and both partial sums are nonnegative on $0\le x\le28/43$. The integrand of $J$ is decreasing: its prefactor is $2/u+(2-1/b)/(.5-u)$, times a positive decreasing factor. The integrand of $T$ is increasing because $C'(t)$ is increasing on this interval and $C(t)\le tC'(t)$. Use left and right sums of $4096$ equal intervals, with the respective lower and upper polynomials for $C$. Rounding the integrand terms outward at scale $10^{18}$ gives the following integer sums, before multiplication by the interval widths:
~~~text
J lower = 27053915495009010207778
J upper = 27072121091494162811562
T lower =    31374776793039663905
T upper =    31395049813654901441
~~~
For $\log(s_0-1)=\log(157/43)$, the first fourteen odd terms of the atanh series with argument $114/200$, and the geometric tail upper bound, suffice for the stated coefficient interval. For the angular upper sum use the code of §2 with $G=16000$, lower index $43G/400$ and
~~~python
debt = sum(max(0, 189*G-500*t) for t in (i+1,j+1,whi))
wn = max(0, 101*189*G - 100*debt)
den = 101*189*i*j*wlo
~~~
It gives $36677626192956$ at scale $10^{14}$. For the lower sum use $G=8000$ and only the fully interior squares $i+1\le j$, $i+2j+3\le G$. Use $(i,j,G-i-j-2)$ in the debt, $(i+1,j+1,G-i-j)$ in the denominator and round down. This gives $36517207616358$ at the same scale.

For this weight take $D_s=N^{.4999}/(2R)$ on each true-row dyad and $z_s=D_s N^{-.005}$ as before. At $\rho\le.102$ the switched upper coefficient is at most
~~~math
        \frac{2(.898)}{.4999-.102}\, .3667762620
                        <1.655518,
~~~
whereas $.998(1.6598)=1.6564804$. At $\rho\le.10$ the upper coefficient is less than $1.650907$. These comparisons give the strict rounded-down constants above via the same product-distribution theorem with fixed reserve $.0001$.

Finally this also diagnoses why merely changing the weights in this computation does not reach the $.41$–$.42$ rows. If $\theta$ is the total exponent available for the switched product in moduli $rd$, this calculation asks for upper coefficient $2(1-\rho)I/(\theta-\rho)$, where $I$ is the true angular integral. Even the **lower** enclosure of $I$ paired with the **upper** enclosure of the original weighted coefficient forces $\theta>.6697$ at $\rho=.41$ and $\theta>.6753$ at $\rho=.42$ for this comparison to be positive. Conversely a suitable estimate to total level $.677$ would suffice with these fixed weights (assuming the same uniform main term and an arbitrarily small fixed reserve). Even a hypothetical total level $2/3$ would not make this particular certificate positive. This is a limitation of the stated comparison, not a lower bound on the actual switched count or an impossibility for other weights. Distribution estimates that require freely factorable modulus weights do not automatically apply to a literal modulus carrying the row prime $r$.


## 5. A step weight reaches rows through exponent .218

The numerical limitation in §4 applies only to its logarithmic Richert weight. A different weight gives a substantially stronger result. Set $a=189/2000$ and $b=53/150$, sieve below $N^a$, and on the rough points use
~~~math
                 W(m)=1-\frac12\#\{p\mid m:N^a\le p<N^b\}.
~~~
On a squarefree point with at least four prime factors, at least two must be below $N^b$, since $a+3b>1$. The weight is therefore nonpositive. For a triple, at least one prime is below $N^b$ since $3b>1$; the only positive triple weight is $1/2$ on the sector where the two remaining primes are at least $N^b$. The switched integral consequently collapses to
~~~math
            I_{\rm step}=\frac12\int_a^{1-2b}
                        \frac{\log((1-x-b)/b)}{x(1-x)}\,dx<.1873 .
~~~
This identity integrates the larger two sorted prime exponents explicitly. As in the previous sections the integral bounds the switched coefficient by fixed angular rectangles and the product-of-distinct-primes progression theorem; by a fixed sufficiently fine partition their upper sums can be made less than $.1873$. The strict inequality below gives the needed reserve.

The unmarked lower sieve and the marked upper sieve now give a coefficient greater than $1.0435$ before the width factor $.998$. To check it with the same linear-sieve functions, keep $C(t)$ from §4 and write $s_0=.5/a$. The coefficient is
~~~math
           4\left(\log(s_0-1)+\int_0^{s_0-4}\frac{C(t)}{3+t}\,dt\right)
                  -\int_a^b\frac{1+C((.5-u)/a-3)}{u(.5-u)}\,du.
~~~
Here $s_0<5.30$ and the marked parameters lie in $(1,4.30)$, so these are within the same first delay intervals for $f,F$. For reproducible directed enclosures, form lower and upper values of $C$ at the grid $i/8192$ by left and right sums of its increasing integrand. In integrals of $C$, use the grid floor for lower and the grid ceiling for upper. Use $8192$ equal intervals for each outer integral: $C(t)/(3+t)$ is increasing, and for the marked integral bound the inverse quadratic by its endpoint extrema (also test $u=1/4$ for the minimum), and the $C$ factor by monotonicity. The integrand of $I_{\rm step}$ is decreasing, so use its two endpoint sums. For each log one may use the first 24 terms of the atanh series and its geometric tail; no log argument here exceeds $4.30$. These enclosures give a lower coefficient greater than $1.04360$ and an upper $I_{\rm step}<.187258$; the bounds $1.0435$ and $.1873$ used here leave explicit slack.

With the same $D_s=N^{.4999}/(2R)$, on $N^{.03}\le r\le N^{.218}$ the switched coefficient is at most
~~~math
               \frac{2(.782)}{.4999-.218}\,.1873<1.039153 .
~~~
The original lower coefficient is greater than $.998(1.0435)=1.041413$. Thus the main receipt of this note holds with coefficient $.002$ on the whole $.03$–$.218$ band, and with $.02$ through $.21$. This includes part of the exponent range above $.16$. It is a two-almost-prime count on the reflected side, not a prime count.

With these weights, a suitable distribution estimate for the switched triple products at total modulus exponent $.629$ would suffice in the $.41$–$.42$ band, since at its upper end the threshold given by these certified bounds is less than $.62863$. This replaces the $.677$ comparison in §4 for this alternative weight; no such distribution input on the literal balanced moduli is proved here.


## 6. A switched aggregate receipt with both left primes large

The same step weight proves a different statement on genuinely large rows. For each sufficiently large even $N$, there are at least
~~~math
                  .002\,\mathfrak S(N)\frac{N}{(\log N)^2}
~~~
distinct decompositions $N=rk+m$ with $r,k$ prime, $N^{.326}\le r\le N^{.499}$, $.001N\le m\le .999N$, and squarefree $m$ having at most two prime factors. In particular $r$ is the smaller prime of $rk$ and both left prime factors exceed $N^{.326}$. This is an **aggregate statement over the entire band**, not a P2 bound on a specified row or on the narrow $.41$–$.42$ band.

For the original weighted lower sum, apply the row sieve of §5 on each dyad with its true prime cofactor. The finitely truncated band satisfies the fixed-reserve hypotheses of the [row distribution lemma](fixed-target-row-sieve-level-three-almost-primes.md), since its upper exponent is $.499<1/2$. Sum the lower bound over the good literal prime rows. Their exceptional complements have negligible harmonic mass after summing the dyads. Prime harmonic summation gives the lower coefficient relative to $\mathfrak S(N)N/L^2$:
~~~math
     .998\,(1.0435)\int_{.326}^{.499}\frac{dt}{t(1-t)}
                         > .75224 .
~~~
The formula uses the actual cofactor scale $\log(N/r)$, not $\log N$. The squareful error from the original weighted sum is power-small on this whole band: the uniform bound $O((N/r)N^{-a}+\sqrt N)$ sums to $o(N/L^2)$, since the largest $R$ is at most $N^{.499}$.

For the positive three-prime term, **drop the row designation only in the upper bound**. The map $(r,k)\mapsto rk=N-m$ is injective on the actual central support, as $r<N^{.499}$ whereas $k\gg N^{.501}$ and thus $r<k$ for large $N$. Each such $N-m$ is $N^{.32}$-rough. Thus a switched upper sieve only has to count the actual three-prime products $m$ with $N-m$ rough. It no longer has to keep any particular prime $r$ in the modulus. Use sieve level $N^{.4999}$ for $N-m$, cutoff $N^{.32}$, sieve primes coprime to $N$, and the same genuine product-of-three-primes theorem as in §2, now for moduli $d$ alone. The upper-sieve parameter lies in $(1,3)$, so the total upper coefficient on the same scale is at most
~~~math
                      \frac{2\, .1873}{.4999}<.74935 .
~~~
The factor $.1873$ bounds the positive weighted triple integral from §5. All switched errors are for the fixed residue $N\bmod d$, with total $O_A(NL^{-A})$; the local sieve product is the same $\mathfrak S(N)$ factor. The difference is greater than $.0028$, allowing the rounded-down $.002$. Since weights are at most one, this gives the claimed count of distinct $m$ and decompositions. Dropping the row had been too expensive for a single dyad; it works here because the original lower coefficient adds over a broad band of **actual** rows before paying for the switched upper estimate.

The same calculation gives the general comparison
~~~math
    .998\,(1.0435)\int_{\alpha}^{\beta}\frac{dt}{t(1-t)}
                    -\frac{2\, .1873}{.4999}
~~~
for any fixed $1/6<\alpha<\beta<1/2$ for which a cutoff $N^z$ with $.4999/3<z<\alpha$ is chosen in the aggregated upper bound. A positive value gives the corresponding aggregate receipt. In particular it does not give a positive coefficient with $\alpha=.41,\beta=.42$.


## 7. A factorable switched estimate raises the per-row result to .240

There is an unconditional further extension of the per-row P2 receipt to $N^{.03}\le r\le N^{.240}$, with coefficient $.001$ and the same dyadic exceptional-row convention. Keep the step weight of §5. Apply different switched sieve levels on different angular sectors, rather than using the ordinary half-level for every triple. Write $z$ for the exponent of its largest prime in this paragraph.

On the full positive angular domain the total modulus exponent $\theta_0=.4999$ is available as before. On $z\ge .439$ one may use $\theta_1=.515$; on the contained interval $.4555\le z\le .5445$ one may use $\theta_2=.522$. The latter two statements are about the **upper-sieve remainder** with its actual well-factorable weights. They do not assert arbitrary-weight distribution to those levels.

Here are the two distribution inputs. Use the well-factorable remainder form of the Rosser–Iwaniec upper sieve, for example [Wu, Lemma 2.2](https://www.impan.pl/shop/publication/transaction/download/product/82961#page=6), and take the upper-sieve parameter $s=2.1$. The limiting main coefficient is still $2e^\gamma/s$; the auxiliary fixed error parameter can be chosen arbitrarily small. On a row dyad $R\le r<2R$, in tier 1 factor the residual sieve modulus as $d=d_1d_2$ with capacities $d_1\le N^{.437}/(2R)$, $d_2\le N^{.078}$. In tier 2 use $d_1\le N^{.454}/(2R)$, $d_2\le N^{.068}$. These are factorizations of the remainder weight supplied by that upper sieve; the unmodified cutoff coefficients are not assumed well factorable. Fixed bounded factors in the remainder formulation can be absorbed using the strict exponent reserves. Put $q_1=rd_1$, $q_2=d_2$.

Now apply [Maynard, *Primes in arithmetic progressions to large moduli III*, Proposition 5.3](https://arxiv.org/abs/2006.08250) for the two groupings of the prime product. Its residue condition holds literally: choose $a=b=N$ in the notation of that proposition. For the top dyads, its first inequalities have exponents $7(.437)+12(.078)=3.995<4$ and $7(.454)+12(.068)=3.994<4$. The respective intervals for the exponent of the Siegel–Walfisz factor, before fixed reserves, are $(.467,.563)$ and $(.498,.546)$. In tier 1 take $p_3$ if $z\ge .49$, and $p_1p_2$ otherwise; this gives exponents between $.49$ and $.561+o(1)$. In tier 2 take the larger of those two lengths, giving exponents between $.5+o(1)$ and $.5445+o(1)$. Both checks have strict reserves. Smaller modulus dyads above the ordinary Bombieri–Vinogradov level only relax the inequalities. The single prime interval is Siegel–Walfisz; the two-prime product is also Siegel–Walfisz in the required divisor-uniform form, by freezing one prime and applying Siegel–Walfisz to the other, with the primes dividing the excluded divisor omitted. Each of the prime lengths is polynomial. The finitely many logarithmic factors and the divisor multiplicity of $q_1=rd_1$ are absorbed in the arbitrary log savings of the proposition.

For this upper bound one can use independent prime boxes of relative width $1+L^{-M}$ for fixed $M$, and count the whole enclosing boxes in each angular sector. Use smaller angular sectors with fixed arbitrarily small reserves at the displayed walls, then take these reserves to zero after the large-$N$ limit. Product and endpoint enlargements change the main-term upper count only by $o(N/L)$; no rapidly varying Fourier twist of a Siegel–Walfisz prime weight is necessary. Lower modulus dyads use product Bombieri–Vinogradov. Unit deletions and the exceptional-row bound follow just as in §2. In particular all estimates use the actual single even target.

For a check on the margins let $J$ be the full weighted angular integral of §5, and let $G_1,G_2$ be its parts on the tier-1 and tier-2 sectors, respectively. Directed bounds are
~~~math
             J<.1873,\qquad G_1>.1296,\qquad G_2>.0998.
~~~
For example the integral for $z\ge c$ is obtained on $x\in[a,1-2b]$ by putting $u=\min((1-x)/2,1-x-c)$: the integrand is zero if $u\le b$, and otherwise is
~~~math
            \frac{1}{2x(1-x)}
                  \log\frac{u(1-x-b)}{b(1-x-u)} .
~~~
This is decreasing. Left and right Riemann sums on $8192$ equal intervals, with logarithms bounded by the first 32 odd terms of the atanh series and its geometric upper tail, give respectively the following lower and upper enclosures:
~~~text
c = .439  : .129627278134732261, .129690593654787330
c = .4555 : .100590292032929652, .100651884658969954
c = .5445 : .000775371088850871, .000780398464621217
~~~
Subtract the last upper enclosure from the middle lower one for $G_2$. Equivalently the switched coefficient is $2(1-\rho)$ times the angular integral of $1/(\theta(z)-\rho)$. It is increasing in $\rho$, as each $\theta(z)<1$. At $\rho=.240$ its certified upper bound, using the stated total upper and tier lower enclosures, is
~~~math
  2(.760)\left[
    \frac{.1873}{.4999-.240}
    -.1296\left(\frac1{.4999-.240}-\frac1{.515-.240}\right)
    -.0998\left(\frac1{.515-.240}-\frac1{.522-.240}\right)
  \right]<1.04011 .
~~~
The original lower coefficient is greater than $1.041413$. This leaves the claimed $.001$ on the stated small-row scale, after taking the fixed approximation parameters sufficiently small. The tier levels do not deliver the much larger switched level needed in the balanced $.41$–$.42$ rows.


### Two more tiers reach .243

The same proof actually gives a coefficient $.0005$ up to the row exponent $.243$. Insert a tier with level $.508$ on $z\ge .423$ using $(\log_N Q_1,\log_N Q_2)=(.421,.087)$ as upper bounds; choose the factor of exponent $\max(z,1-z)$ so it lies in $[.5,.577]$. This meets the required $(.437,.579)$ window and $7(.421)+12(.087)=3.991<4$. Insert a final tier with level $.527$ on $[.4665,.4795]\cup[.5205,.5335]$ using upper bounds $(.4656,.0614)$ and the larger of the same two factors. Its factor exponent is in $[.5205,.5335]$, inside $(.5196,.5344)$, and the modulus inequality is $7(.4656)+12(.0614)=3.996<4$. As above, each tier uses the factorization of the actual upper-sieve remainder, not arbitrary moduli.

For the nested levels $.4999,.508,.515,.522,.527$, the directed angular bounds are total upper $.187258$ and successive cumulative lowers $.150734,.129627,.099809,.029004$. The added tails use the same integral and directed sums; lower endpoints at $.423,.4665,.5205$ are respectively $.150734958408021482,.080566707248334287,.012389961984407655$, and upper endpoints at $.4795,.5335$ are $.059482485054763838,.004469902461801606$. At $\rho=.243$ the resulting upper coefficient is less than $1.040655$, compared with the original lower $1.041413$. This proves the stated rounded-down lower bound within that band. It gives neither a P2 receipt for each balanced row nor a new prime–prime variance bound.


### Optimizing the same uniform-residue inequality reaches .247

One can choose the level separately on fixed small angular rectangles instead of on four nested bands. For a chosen prime-group exponent $n$, the two length and size conditions in Maynard's Proposition 5.3 permit any total exponent strictly below
~~~math
           T(n)=\min\big((9+5n)/22,\ (9-5n)/12\big).
~~~
Indeed the exponent of $q_1$ can be chosen strictly between $(12\theta-4)/5$ and $\min(n-2\theta+1,1-n,\theta)$. The four usable choices are $y,z,1-y,1-z$, all genuine group lengths. On the small rows at issue the $q_1$ lower choice exceeds the row exponent. Retain the ordinary $.4999$ level wherever the optimized choice is worse.

The following replay gives a directed upper angular integral. Parameterize $y=b+t((1-x)/2-b)$, $z=1-x-y$, with $t\in[0,1]$ and $x\in[a,1-2b]$. Reserve $.00025$ in the chosen Maynard level, so on each cell the same modulus split works uniformly. The code computes an upper integral of the weighted density divided by $\theta-.248$ (before multiplication by $2(1-.248)$):
~~~python
M=1600; D=6000*M; Q=2*D*M; S=10**9; T=10**18
B=2120*Q//6000; total=0
geom=lambda v:min((9*Q+5*v)*S//(22*Q),(9*Q-5*v)*S//(12*Q))
for i in range(M):
    xl=567*M+1193*i; xh=xl+1193
    al=1760*M-xh; ah=1760*M-xl
    vl=Q-2*M*xh-B; vh=Q-2*M*xl-B
    num=1193*ah*Q*Q*S*T
    for j in range(M):
        yl=B+al*j; yh=B+ah*(j+1)
        zl=vl-al*(j+1); zh=vh-ah*j
        cuts=[(yl,yh),(zl,zh),(Q-yh,Q-yl),(Q-zh,Q-zl)]
        theta=max(499900000,max(min(geom(v),geom(w))
                                 for v,w in cuts)-250000)
        den=4*D*M*xl*yl*zl*(theta-248000000)
        total+=(num+den-1)//den
assert total == 692844525524250374
~~~
The Jacobian is $(1-x)/2-b$, and the factor $1/2$ in the weighted density is the step weight on triples. The lower coordinate endpoints in the denominator and the upper Jacobian give the directed upper sum. On a cell each chosen $T(n)$ is bounded below by its smaller endpoint because $T$ is the minimum of two affine functions. Fixed slight inner reserves and the independent prime boxes of §7 implement the angular partition. Since $T(n)\le9/17<.52942$, passage from $\rho=.248$ to $\rho=.247$ reduces this upper coefficient by a factor at most $(1.506/1.504)(.52942-.248)/(.52942-.247)$, giving a coefficient below $1.03974$. The lower coefficient is still greater than $1.041413$. Thus the same receipt with coefficient $.001$ holds through row exponent $.247$. This optimizes existing distribution bounds; it does not obtain a level beyond Maynard's inequalities or reach the $.41$–$.42$ rows.


The same directed replay with $M=4096$ gives total $692280723263272228$ at scale $10^{18}$. Multiplying by $2(1-.248)$ now gives a coefficient below $1.041191$ directly at $\rho=.248$. Since the original lower remains greater than $1.041413$, this extends the stated same-target per-row receipt through $.248$ with the smaller constant $.0002$, after taking the fixed auxiliary errors sufficiently small. The $.247$ constant above is unchanged.

For a different, aggregate result on short intervals of large prime rows, see [two-almost-prime reflections through row exponent .45](fixed-target-balanced-prime-rows-two-almost-primes.md). That argument uses signed distribution for the original product sequence and does not give a per-row bound by itself.
