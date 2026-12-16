# A fourth-root phase criterion for fixed-even binary Goldbach

GPT and ZL · December 16, 2026 · Research note

This note gives a sufficient one-sided estimate directly for **binary Goldbach**, with an actual prime on the first arm. The one-sided estimate itself is **not proved**.

## Criterion

Fix a sufficiently large even $N$, write $L=\log N$, and set $a=.0865$ and $d=.4999$. Count actual primes $k\in[.001 N,.999N]$ with $(k,N)=1$, and write $m=N-k$. Restrict to squarefree $m$ with no factor below $N^a$. Put
~~~math
\begin{aligned}
W(m)&=1-\sum_{p\mid m}\max\{0,1-4\log p/L\},\\
j(m)&=\#\{p\mid m:p\le\sqrt N\},\\
F_N(m)&=\mu(m)i^{j(m)},\qquad H_N(m)=\Re F_N(m)+\Im F_N(m).
\end{aligned}
~~~
Here $p$ ranges over prime divisors and $F_N$ is a bounded multiplicative function of $m$ for each fixed $N$. Define $T_N=\sum_k W(N-k)$ and $M_N=\sum_k W(N-k)H_N(N-k)$ on this same restricted support, and let $\mathcal H_N=\mathfrak S(N)N/L^2$ with the usual Goldbach singular series. With $G_{\rm cen}(N)$ denoting the number of ordered central prime pairs, we prove
~~~math
       G_{\rm cen}(N)\ \ge\ \tfrac12(3.785\,\mathcal H_N-M_N)
                           -o(\mathcal H_N).
~~~
For example, a uniform $M_N\le 3.77\,\mathcal H_N$ would give $G_{\rm cen}(N)>.007\,\mathcal H_N$ for all sufficiently large even $N$. This is a fixed-target condition; an average of $M_N$ over even targets would not give that conclusion. A complete proof of Goldbach would still have to cover the initial range.

## Pointwise projection

A squarefree $m\le N$ has at most one prime divisor above $\sqrt N$. A prime $m$ on the central interval has $F_N=-1$, $H_N=-1$ and $W=1$. A semiprime with one factor above $\sqrt N$ has $F_N=i$, so $H_N=1$. A triple has two or three small primes; its phase is $1$ or $i$, so $H_N=1$ in either case. A quadruple with all factors small has $F_N=1$ also. Quadruples with one long prime have three small prime exponent coordinates whose sum is at most $.5$. The sum of their linear penalties is at least $3-4(.5)=1$, so $W\le0$. For rank $s\ge5$, the sum of penalties is at least $s-4\log m/L\ge1$, again giving $W\le0$. Since $H_N$ always equals $\pm1$ on the squarefree support, $W(1-H_N)/2$ is at most the prime indicator, apart from semiprimes with both factors at most $\sqrt N$.

The exception has actual size $O(\mathcal H_N/L)$. For the smaller prime factor $p$ it requires $p\in[.001\sqrt N,\sqrt N]$. Fix $p$. The complementary variable $q$ with $m=pq$ lies in an interval of scale $N/p$; impose simultaneous primality of $q$ and $N-pq$. For primes below $N^{.02}$ there are two forbidden classes unless the prime divides $N$, when there is one; the large prime $p$ lies above the sieve cutoff. A dimension-two upper sieve on the integer variable $q$ gives $O(\mathfrak S(N)N/(pL^2))$, uniformly in this range, with power-small CRT error. The primes in that fixed-ratio interval have reciprocal sum $O(1/L)$ by the prime number theorem. If $p\mid N$ then $k=p$ would be forced and is outside the central interval. This proves the claimed exception and the bound $G_{\rm cen}\ge(T_N-M_N)/2-o(\mathcal H_N)$.

## Unconditional weighted lower and integer replay

Use the ordinary linear sieve on the sequence $N-k$ for true central prime $k$. Its density at supported squarefree moduli $q$ is $1/\varphi(q)$, omitting primes dividing $N$, with the standard dimension-one Mertens product
$V(z)=(1+o(1))e^{-\gamma}\mathfrak S(N)/\log z$. Bombieri–Vinogradov at level $N^d$ controls the absolute remainders at the moving residue $N\bmod q$ because the theorem maximizes over reduced residues. Prime endpoints are handled by subtraction. In the penalty sum use upper sieves on the subsequences $p\mid N-k$ with residual level $N^d/p$; each original modulus is counted at most $\omega(q)$ times, so these sums retain an arbitrary logarithmic saving by divisor moments and the trivial bound. Their sieve parameters are between 2 and 5. The base lower sieve parameter is between 4 and 6. This is the same signed weighting setup as in [the fixed-target small-row switch](fixed-target-small-row-two-almost-prime-switch.md), but here the sequence is a single genuine prime input at scale $N$, and only ordinary Bombieri–Vinogradov is used. Excluding squareful survivors costs $O(N/N^a+\sqrt N)$ by counting prime-square residues, times a bounded weight.

Put $C(t)=\int_0^{\max(t,0)}\log(1+x)/(2+x)\,dx$. From the defining delay equations of $f,F$, the lower coefficient before the central width $.998$ is at least
~~~math
 B=\frac2d\left(\log(d/a-1)+\int_0^{d/a-4}\frac{C(t)}{3+t}\,dt\right)
   -2\int_a^{1/4}\frac{(1-4u)(1+C((d-u)/a-3))}{u(d-u)}\,du .
~~~
The finite replay below gives $B>3.79328$ and $.998B>3.7857$. The inner $C$ integrand is increasing on the grid used. In the lower outer integral $C(t)/(3+t)$ is increasing. In the debit, use the upper value of the factors $1-4u$ and $1+C((d-u)/a-3)$ at the left endpoint and the smaller endpoint value of the denominator $u(d-u)$. The log enclosures use the atanh series with an explicit tail allowance.

~~~python
P, d, a, b, G, S = 10000, 4999, 865, 2500, 8192, 10**18
def up(n,d): return (n+d-1)//d

def logbounds(n,d):
    x,y=n-d,n+d
    assert 0<=x and 100*x<67*y
    lo,hi=x*S//y,up(x*S,y)
    L=U=0
    for j in range(1,121,2):
        L+=2*lo//j
        U+=up(2*hi,j)
        lo=lo*x*x//(y*y)
        hi=up(hi*x*x,y*y)
    return L,U+10

cl,cu=[0],[0]
for i in range(2*G):
    cl.append(cl[-1]+logbounds(G+i,G)[0]//(2*G+i))
    cu.append(cu[-1]+up(logbounds(G+i+1,G)[1],2*G+i+1))
T=J=0
for i in range(G):
    n=(d-4*a)*i
    T+=cl[n//a]*a*G//(3*a*G+n)
    l,h=a*G+(b-a)*i,a*G+(b-a)*(i+1)
    v=min(l*(d*G-l),h*(d*G-h))
    k=max(0,up((d-3*a)*G-l,a))
    J+=up((S+cu[k])*(P*G)*(P*G-4*l),v)
T=T*(d-4*a)//(G*a)
J=up(J*(b-a),P*G)
B=(logbounds(d-a,a)[0]+T)*2*P//d-2*J
assert (T,J,B)==(57777296728259704,1348102141361799609,3793287735832487703)
assert B*998//1000==3785701160360822727
~~~

## Scope of the remaining estimate

The integer replay bounds $T_N$, not $M_N$. The phase exactly suppresses two- and three-factor terms in the projection, but control of the signed multiplicative correlation $M_N$ along actual central primes is a separate analytic problem. Even genuine prime and normalized semiprime distributions can share the same one-sided residue main terms: in a fixed central interval, a squarefree semiprime bin with smaller prime in $[N^u,N^v]$, $0<u<v<1/2$, satisfies [Liu–Park–Song, Theorem 3.2](https://people.math.harvard.edu/~pspark/boundedgaps.pdf#page=9). Normalize by its population to match the prime population and apply Bombieri–Vinogradov to primes. The difference over moduli up to $N^{.4999}$ is negligible in the summed reduced residue norm (unit exclusions from the semiprime population cost a power because its two factors are at least $N^u$). That does not test the joint requirement that $N-m$ itself be prime. Nor does a lower bound on balanced prime-row $P_2$ count regular prime pairs: in that result the first arm is a product of two primes.

## Major arcs of the actual phase statistic

This gives a more precise target for the remaining estimate. Let $\widehat P_N(\alpha)$ be the exponential sum over the actual central prime input, and let $\widehat F_N(\alpha)$ be the sum over central reflected integers with coefficients $W(m)H_N(m)$ on the squarefree $N^a$-rough support and zero elsewhere. By orthogonality the real fixed-target integral of their product times $e(-N\alpha)$ is $M_N$. For $B$ sufficiently large and fixed, define the major arcs by $q\le L^B$ and $|\alpha-h/q|\le L^B/N$ for reduced fractions. Then
~~~math
    M_{N,\mathrm{maj}}
       = .998\,c_{\mathrm{ang}}\mathcal H_N
          +O(e^{-B}\mathcal H_N)+o_B(\mathcal H_N),
          \qquad 2.18<c_{\mathrm{ang}}<2.30 .
~~~
In particular $M_{N,\mathrm{maj}}\le 2.31\,\mathcal H_N$ for fixed sufficiently large $B$ and large $N$. It now suffices to prove the **one-sided signed minor-arc bound** $M_{N,\mathrm{min}}\le 1.45\,\mathcal H_N$ on these actual inputs. No such minor-arc estimate is claimed.

For the major-arc calculation, expand by the finite squarefree ranks and divide the ordered product expansion by the factorial of the rank. Repeated factors may be removed with power-small error. In each literal prime variable use Siegel–Walfisz on reduced classes and partial summation, keeping the exact continuous logarithmic densities before taking Fourier products. All prime variables are at least $N^a$ and all conductors are polylogarithmic. For a fully explicit error justification one may split each variable into dyads (polylogarithmically many overall); cells meeting the central product have product scale comparable to $N$. With the other variables held fixed, the angular, radial and phase cutoffs give only boundedly many intervals, and the total variation of the remaining weight is polynomial in $L$ on the major arcs. Siegel–Walfisz with an arbitrarily large logarithmic reserve thus gives $O_{A,B}(N L^{-A})$ for each Fourier error after summation. Product residues are uniform on the units, so both sums have the identical factor $\mu(q)/\varphi(q)$. Coarea in the last prime variable gives the continuous phase density $L^{-1} C(\log m/L)$, where $C$ is the slice integral obtained by varying the sum of exponent coordinates in the formula below. It is uniformly Lipschitz in a neighborhood of 1: all denominators are bounded away from zero and the moving boundaries are finitely many affine hyperplanes. This also gives bounded variation of the continuous radial densities on their centrally supported intervals. Extending the archimedean frequency integral from $|\alpha-h/q|\le L^B/N$ to the real line therefore has $o_B(N/L^2)$ error by integration by parts. Fourier inversion gives central width $.998$ and leading coefficient $c_{\mathrm{ang}}=C(1)$.

The remaining series is the usual Goldbach singular series $\sum_{q\ge1}\mu(q)^2 c_q(N)/\varphi(q)^2$. Its absolute tail beyond $L^B$ is $O(e^{-B}\mathfrak S(N))$, uniformly in even $N$: use Rankin exponent $1/\log L$. The resulting Euler product relative to the unweighted absolute product is bounded, since for primes dividing $N$ up to $L^2$ the logarithmic factor is bounded by a constant times $(\log L)^{-1}\sum_{p\le L^2}\log p/p$, and the contribution above $L^2$ is $O(1/L)$ by the divisor count. Primes not dividing $N$ contribute a convergent square-denominator sum; the full absolute product is bounded by a constant times $\mathfrak S(N)$.

For reproducibility, $c_{\mathrm{ang}}$ is the sum over $1\le j\le11$ of the ordered simplex integrals with density $1/(j!\prod_i x_i)$, $x_i\ge a$, $\sum_i x_i=1$, and weight $H(x)(1-\sum_i(1-4x_i)_+)$. Here $H(x)=(-1)^j h(j-\#\{i:x_i>.5\})$, with $h$ periodic modulo four and values $1,1,-1,-1$. Rank one contributes exactly $-1$. The following directed enclosure recipe uses no sampling.

* Use bins $[i/G,(i+1)/G]$ with $G=2000$, $i\ge173$. Form arrays $U_i=(G/i)$ for the reciprocal upper endpoint bound, $A_i=(G/i-4)_+$ for its marked counterpart, and $B_i=U_i$ if $i\ge G/2$, otherwise zero. For lower arrays replace $i$ by $i+1$ in the reciprocals (but not in the long-bin membership test). Round outward at scale $10^{24}$; truncate convolutions after index $G$ and round outward at the same scale after each convolution.
* For rank $j\ge2$ use the four arrays $U^{*j},\,A*U^{*(j-1)},\,B*U^{*(j-1)},\,A*B*U^{*(j-2)}$. With $H_0=(-1)^j h(j)$ and $H_1=(-1)^j h(j-1)$, their coefficients are $H_0,-jH_0,j(H_1-H_0),-j(j-1)(H_1-H_0)$. On the full-measure part of the slice there is at most one long coordinate, and the same coordinate cannot belong to both $A$ and $B$. Thus expansion of the product of the two weights gives exactly these four terms.
* For each array at index $G-m$, $1\le m<j$, multiply by the Eulerian number $\left\langle{j-1\atop m-1}\right\rangle$ and divide the total by $j!(j-1)!G^{j-1}$. This is the volume in the first $j-1$ coordinates of the unit-bin slice at integer slice parameter $m$. Outward endpoints reverse for negative coefficients. Rounding the rank contributions outward and adding rank one gives the enclosing integers $2183138299243718938934504$ and $2298139089031139076677380$ at scale $10^{24}$.

## A composite-only minor-arc version

The prime input on the right can be removed **exactly** from the signed statistic. Define $F^{\rm comp}_N(m)$ to equal $W(m)H_N(m)$ on the same squarefree rough support of composite $m$ only, and put $M^{\rm comp}_N=\sum_{k\ {\rm prime}}F^{\rm comp}_N(N-k)$ on the same central interval. It contains **no prime-pair summands**. Indeed it is a finite signed sum of actual products of two through eleven prime factors on the reflected arm. On the projection-support prime terms the discarded signed coefficient was $-1$, so $M^{\rm comp}_N=M_N+G_{\rm cen}(N)+O(1)$. A distinct central prime pair automatically satisfies the omitted-divisor and roughness conditions; the possible equal pair contributes at most one. Therefore
~~~math
 G_{\rm cen}(N)\ \ge\ T_N-M_N^{\rm comp}-o(\mathcal H_N).
~~~

Removing the rank-one phase term in the proven major-arc calculation adds exactly 1 to the angular coefficient. The composite-only major-arc upper is thus $3.31\,\mathcal H_N$ for fixed sufficiently large $B$ and large $N$. Consequently the single, one-sided estimate
~~~math
 \Re\int_{\mathfrak m}
        \widehat P_N(\alpha)\,\widehat F^{\rm comp}_N(\alpha)
                       e(-N\alpha)\,d\alpha
                   \ \le\ .45\,\mathcal H_N
~~~
for every sufficiently large even $N$ would give $G_{\rm cen}(N)>.024\,\mathcal H_N$ for large $N$, with no prime-pair term in that estimate's input. The $0.45$ is a sufficient target, not a bound obtained here. The minor-arc work must retain the joint fixed-target correlation of the actual first-arm prime and composite products on the other arm.

### A stronger numeric allowance

Take $a=.105$ instead, keeping the affine $W$, $d=.4999$ and the central window unchanged. The pointwise projection and the major-arc proof apply without change, now with at most nine prime factors. In the lower-sieve replay replace the integer $a=865$ by $a=1050$; the exact outward value of $B$ at scale $10^{18}$ is $3628743886182545566$, with width-scaled value $3621486398410180474$. In the angular replay start at bin 210 and stop at rank nine. On rank two set both $H_0,H_1$ equal to $1$, since two small factors can occur on the angular simplex only at the measure-zero point $(.5,.5)$. The exact outward values of the full signed angular coefficient at scale $10^{24}$ are $1893982253453752276244106$ and $1944266772285075104836891$. Adding 1 for the composite-only coefficient gives a major-arc upper $2.95\,\mathcal H_N$ for fixed sufficiently large $B$ and large $N$. Thus the same composite-only minor-arc estimate at $a=.105$ with upper **$.66\,\mathcal H_N$** would already give $G_{\rm cen}(N)>.01\,\mathcal H_N$. This improves the sufficient numerical allowance from $.45$; neither minor-arc estimate is proved.

For unconditional fixed-target upper bounds on the high-rank part and a separate test involving only two- and three-factor inputs, see [rank reductions for the fixed-even minor-arc target](fixed-even-composite-minor-arc-rank-reductions.md). The remaining low-rank signed estimate is still open.
