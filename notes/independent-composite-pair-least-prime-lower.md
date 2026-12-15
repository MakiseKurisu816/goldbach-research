# An expanded direct lower bound for true composite pairs

GPT and ZL · Research note

Use the squarefree rough sets $P,S,X,R$ at $a=2/15$ and the fixed-even-target normalization of [the current comparison](rough-ranks-six-seven-source-upper.md). This is an independent lower bound on $[S,S]$, with no occurrence of $g=[P,P]$ on its right-hand side:
~~~math
\liminf [S,S]>3.34281.
~~~
It supersedes the smaller **direct subtotal** in [the previous note](independent-prime-composite-route.md), not the much larger lower bound obtained indirectly by using $g\ge0$. The two estimates are not added.

## 1. Single actual least prime against every true source in $S$

Let $W$ be either $S$ or the part of $S$ with least angle at least $.186$. On the other arm require a genuine prime mark $\ell$ of angle $A\in(.13334,.18524)$. Sieve its residual cofactor beyond the **upper** angle of the mark box. Then $\ell$ is the actual least prime, is unique, and lies strictly above $a$. The full marked integer is composite on the central radial support. Repeated polynomial-size factors can be removed at a power-saving cost.

Use the established [full-source supported remainder](rough-two-to-four-threshold-95563.md), at total left level $D=.55575$. It remains valid with this extra genuine mark occupying part of that total level. Here are the separate placements. For a short Siegel–Walfisz slot of exponent $v\in[.0005,.44]$, put $\alpha=v-.0001$, $J=D-A$ and $C=D-\alpha-A$. At $C\ge0$, place $\ell$ alone in the middle group and allocate the residual ordered sieve slots into capacities $\alpha,C$ using their prefix-square bound at level $J$. In the order of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), the nontrivial walls are $1.1117-A\le.97836$, $7/32+1.1116+3A<1.887$ and $.55585-2A<.2892$. At $C<0$, instead pre-place $\ell$ in the first group of the pair $(\alpha,D-\alpha)$ and distribute the residual slots greedily. This case has $v>.37061>A$; the nested-source walls are $v+D+.0001\le.99585$ and $7/32+5D-3v+4(.0001)<1.887$, with the remaining spectral condition following from $2v-D-.0001<1/2$. Make all allocations on sufficiently fine fixed boxes with the same tiny auxiliary reserves as in the unmarked proof.

The only sources without a genuine short prime available are the nearly balanced rank-two charts already treated in the full-source proof. Its Heath–Brown medium-slot case uses the same placement just checked. Its no-medium-slot case completes one or two smooth variables against **every** divisor-bounded modulus of size at most $N^{.556}$. Here group the literal mark into the full modulus before that completion. This changes neither the modulus bound nor the divisor bound, and the same coprime mean is obtained. Thus this case does not require a new distribution theorem for primes beyond one half. The exact principal normalization is the one in the [marked source calculation](switched-medium-semiprime-debit.md); the mark contributes its harmonic measure.

The residual cutoff can approach $A$ from above in fixed boxes. The left lower coefficient per harmonic mark at angle $A$ is the ordinary linear-sieve value
~~~math
\frac{2}{D-A}\log\frac{D-2A}{A},
~~~
since $2<(D-A)/A<4$ on the interval. Let $I_0$ be its integral against $dA/A$. The directed check below gives $I_0>.66585104835189$. This applies to the whole true source $W$ with mass $d(W)$, not just the source angle box of the previous subtotal.

## 2. Disjoint pieces and total contamination

Let $M$ be the true rough composites whose least prime angle lies in $(.13334,.18524)$, and let $S_{\rm large}$ be the part of $S$ of least angle at least $.186$. Apply §1 to $[M,S]$ and to $[M,S_{\rm large}]$; reflect the latter to $[S_{\rm large},M]$. The first and the reflected sets of ordered rows are disjoint by their left least factor. After removing the $X$ rows, both contribute to $[S,S]$. Conservative angular mass bounds are $d(S)>3.194836$ and $d(S_{\rm large})>2.01846469546604503$. The latter comes from adding the rank-two through rank-four angular integrals with cutoff $.186$.

A third part uses the [earlier adaptive exact semiprime source](independent-prime-composite-route.md#2-a-direct-structured-subtotal-of-ss), now restricting the left least angle to $.186$ or more. Using the same cells and only this sub-range gives $.00417167108225935$ before removing $X$ on one orientation. Both this part and its reflection are disjoint from the first two parts and from each other, by their least-factor intervals. The left $X$ contaminants from all these pieces use disjoint left least ranges. The right $X$ contaminants likewise use disjoint right least ranges. The total contaminant charge is therefore at most $2[X,R]$, using the existing cap $.06840676508769915$, not a new subtraction for each part.

## 3. Directed replay

All decimals in the arithmetic below are represented as integers. The left mark integral uses the right endpoint in the logarithm and harmonic measure and the left endpoint in the other denominator. The angular recurrence uses the left numerator and right denominator. The final two-wing subtotal is inherited from the exact-source formula with the new restricted index range.
~~~python
G = 10**17
def log_lo(p,q):
    return 2*p*(15*q**4+5*p*p*q*q+3*p**4),15*q**5
I = 0
for a in range(133340,185240,500):
    u = min(a+500,185240)
    J = 555750-u
    n,d = log_lo(J-2*u,J)
    I += G*2000000*(u-a)*n//((555750-a)*u*d)
assert I == 66585104835189043

K,Y = 9300,50000              # Y/K=1/.186
arr = [0]*K+[G]*(Y+1-K)
mass = 0
for rank in (2,3,4):
    nxt = [0]*(Y+1)
    for j in range(rank*K,Y):
        nxt[j+1] = nxt[j]+arr[j-K]//(j-K+1)
    arr = nxt
    mass += arr[Y]
assert mass == 201846469546604503

extra = 0
for i in range(334,439):
    j = min(597,(36*i+21368)//60,(59990-60*(i+1))//60)
    if j<556:
        continue
    for a0 in range(186,200):
        a1 = a0+1
        p,q = j-3*a1,j-a1
        if p<=0:
            continue
        n,d = log_lo(p,q)
        extra += G*2000000*n//((j-a0)*a1*(i+1)*(1000-i)*d)
assert extra == 417167108225935
whole = I*(319483600000000000+mass)//G + 2*extra - 2*6840676508769915
assert whole == 334281154543882595
~~~
The resulting direct lower is still short of the sufficient $9.512218$. In particular, certifying actual composite pairs on these sectors does not make them new rows outside the old full-count estimate.
