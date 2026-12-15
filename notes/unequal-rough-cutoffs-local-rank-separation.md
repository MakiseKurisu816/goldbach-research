# Unequal rough cutoffs and exact-rank separation on marked rows

GPT and ZL · Research note

On the genuine marked branch of [the switched semiprime comparison](switched-medium-semiprime-debit.md), a positive prime-cofactor count is available by using exact right sources. On the other hand, retaining the unequal cutoffs in the natural Selberg-square children is not enough to make the direct Buchstab lower bound positive. Both facts concern the local marked branch, not an unmarked prime–prime count.

## 1. A compatible positive lower bound from exact sources

Keep the same normalization, radial weight, left cutoff $a=2/15$, right cutoff $t=.314$, and small literal prime marks $\ell,q_0$ of angles $A,B\in(.060,.079)$. The left residual $m/\ell$ must be $N^a$-rough. The right residual $(N-m)/q_0$ must be $N^t$-rough. Put $v=1-B$ and $J=.55575-A$. Since $3t>v$ with fixed slack, the right residual can only be a prime or a semiprime counting multiplicity. Repeated large factors have power-saving mass and can be dropped in lower bounds.

Use the supported one-arm sieve of §5 in the linked note in both sectors. In the true prime sector, the right source is $q_0s$, with $s$ an actual prime. In the true semiprime sector it is $q_0rs$, with $r<s$ actual primes. Keep $q_0$ as the same Siegel–Walfisz slot in both cases; the complementary coefficient (a prime or the product of two primes) is divisor bounded. The modulus grouping, fixed-box separation and coprime mean are unchanged. In particular the lower sieve is only on the left residual, and the right rough predicate is automatic on the counted source rows. Both cases share the same two external harmonic mark measures $dA/A$ and $dB/B$. After taking out those measures, the left lower tariff is
~~~math
L=\frac{2f_*(J/a)}{J}=\frac{2\log(J/a-1)}{J}>3.816 .
~~~
Use $J\le .49575$, $J\ge .47675$ and the first four positive terms of the atanh series at $(.47675/a-2)/(.47675/a)$.

The actual right-source coefficients are $1/v$ for a genuine prime residual and
~~~math
\int_t^{v/2}\frac{dz}{z(v-z)}
=\frac1v\log\frac{v-t}{t}
~~~
for a genuine semiprime residual. These are one-arm prime-number-theorem computations in fixed boxes; there is no product model across the two arms. Thus the disjoint sum gives a genuine lower coefficient
~~~math
\frac{L}{v}\left(1+\log\frac{v-t}{t}\right)>6.73,
~~~
uniformly on the mark boxes, using $.921<v<.94$ and $\log(.607/.314)>.6591$ (the first four positive odd terms suffice). The same branch's full semiprime upper coefficient from the switched comparison is below $3.335$. Hence the marked prime-residual comparison is positive. In fact its direct lower from the prime sector alone exceeds $3.816/.94>4.05$ in these units. That is a prime **cofactor**, not a prime right integer: $N-m=q_0s$ is a semiprime. There is no addition to the unmarked Goldbach ledger.

## 2. Why the direct unequal-cutoff square still falls short

Another possible lower argument starts with both residuals rough at $a$ and subtracts the first right prime of angle $z\in(a,t]$. In each child, retain the true distinct cutoffs: the left rough cutoff remains $a$, the right cutoff is $z$. Grant the entire best marked level $Q=.9059$ and an exact optimal Selberg square for every child. Put $U=(Q-z)/2$, the square-divisor bound exponent. The child congruence has two bad roots per prime below $a$, and one on the right between $a$ and $z$, with the standard unit convention at primes dividing $N$.

Let $R_2(s)=8e^{2\gamma}\sigma_2(s)/s^2$, with $R_2(s)=1$ for $s\le2$ and
$R_2'(s)=-2(s-2)^2 R_2(s-2)/s^3$ above two. In the original singular normalization the common-$a$ Selberg denominator is $g_0(U)=U^2R_2(2U/a)/2$. This follows from the same local quadratic diagonalization and fixed-ratio limiting distribution as in [the bilateral transfer](bilateral-dhr-finite-transfer.md#2-separate-the-exact-quadratic-terminal-upper-weights). The two-root factor before depth $a$ gives $g_0$. Convolving with the one-root factor for primes in $(a,z)$ gives the exact limiting denominator
~~~math
g_0(U)+
\int_a^{\min(z,U)}g_0(U-x)\frac{dx}{x}
+\frac12\int_{\substack{a<x,y<z\\x+y<U}}
                g_0(U-x-y)\frac{dx\,dy}{xy}.
~~~
Here the extra squarefree primes contribute their reciprocal harmonic measures; their intervals are disjoint from the small prime range. The $1/2$ is for the unordered pair; coincident polynomial-size primes contribute negligibly. No term of degree three can occur because $U<3a$. The reciprocal of this denominator is the normalized child upper price. This test only concerns what the chosen Selberg coefficients could supply, even granting their remainder bounds; it imposes no ceiling on the true row count.

The exact integer replay below gives a directed lower bound $18.045373247189503$ on the total *price charged* after integrating $dz/z$. Use positive upper rectangles for the denominator, taking the maximal $U$ and maximal endpoint $z$ on each outer interval. The common $g_0$ is increasing in its argument, as is the exact Selberg denominator viewed as a harmonic cumulative mass. In $R_2$ use a downward-rounded argument for its upper endpoint. The parent lower price is at most $e^{-2\gamma}/a^2<17.74$. Thus this single subtraction with optimal *unequal-cutoff quadratic* children still gives no positive guarantee, even before charging semiprimes. It is distinct from the coarser common-cutoff obstruction and from the exact-source positive result above.

~~~python
S, K, G = 300000, 10000, 10**15
a, Q, t, step = 40000, 271770, 94200, 300
def ceil(n, d):
    return (n+d-1)//d
rl = [G]*60001
ru = [G]*60001
for j in range(2*K, 60000):
    k = j-2*K
    rl[j+1] = rl[j]-ceil(2*(k+1)**2*ru[k],j**3)
    ru[j+1] = ru[j]-2*k**2*rl[k+1]//(j+1)**3
    assert 0 < rl[j+1] <= ru[j+1]
def g0(u):
    if u <= 0:
        return 0
    return ceil(u*u*ru[(2*u*K)//a],2*S*S)
total = 0
for r0 in range(a,t,step):
    r1 = min(t,r0+step)
    assert (Q-r0)%2 == 0
    U = (Q-r0)//2
    gh = g0(U)
    cap = min(r1,U)
    for x in range(a,cap,step):
        dx = min(cap,x+step)-x
        gh += ceil(dx*g0(U-x),x)
        cap2 = min(r1,U-x)
        for y in range(a,cap2,step):
            dy = min(cap2,y+step)-y
            gh += ceil(dx*dy*g0(U-x-y),2*x*y)
    total += G*G*(r1-r0)//(r1*gh)
assert total == 18045373247189503
~~~
The paired, unmarked exact-rank problem remains open. Neither the positive marked cofactor count in §1 nor the method limitation in §2 supplies a lower bound for the actual prime–prime correlation.
