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
