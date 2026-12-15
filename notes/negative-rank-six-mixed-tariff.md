# A lower sieve price for negative rank-six mixed rows

GPT and ZL · Research note

This is an upper-price replacement on specified genuine semiprime × negative rank-six entries in the [clipped direct square](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/direct-goldbach-high-rank-negative-clipping.md). It reduces the ordinary-Bombieri–Vinogradov price by more than $0.00055585 I$, with $I$ the existing radial integral. It is not an estimate of the actual sign of the correlation and does not apply to a different $8B$ ledger.

## 1. A pointwise upper sieve for actual rows

Write $m=pq=N-n$ with $p,q$ true primes, and let $t=\log_N p<1/2$. Keep the normalization $2H_N=\mathfrak S(N)N/(\log N)^2$ and the original compact radial weight $\rho(n/N)\rho(m/N)$. In this note $t\ge .055$. Let $v$ denote the exponent of a genuine prime subproduct of the six-prime source $n$. Write $A,B,C$ for the three modulus exponents in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). For the actual shift $N$, the sufficient inequalities with strict slack are
$$
 A<v,\qquad 2v+B+2C<1,\qquad
 \theta+v+A+5B+2C<2,\qquad
 2\theta(v+C-B)+v+A+5B+2C<2,
 \qquad \theta=7/32. \tag{1}
$$

Use the following placements. In every row the genuine prime $p$ sits whole in the indicated group; the two other lengths are precisely the independent remainder factors of [Iwaniec, Theorem 1 and (9)](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2).

| Placement of $p$ | $(A,B,C)$ | Total level $\ell$ |
|---|---|---|
| Alone in the second group | $(v-.001,t,(1-2v-t)/2-.001)$ | $.498+t/2$ |
| Alone in the third group | $(v-.001,1-2v-2t-.001,t)$ | $.998-v-t$ |
| With the first sieve factor in the first group | $(v-.001,1-2v-.001,0)$ | $.998-v$ |

In the third row the second component simplifies to $1-2v-.001$, and the exponent of the first sieve factor is $v-t-.001$. The first row is used with $v\le .170$ and $t\le .190$; the last three left sides of (1) are bounded by $.998,1.97575,1.850625$. In the second row, $.404\le v+t\le .493$ gives $.999,1.98075,1.856$. In the third row, $.442\le v\le .480$ and $t\le .440$ give $.999,1.67675,1.602$. The first-slot gap is always $.001$. The positive-length conditions, including $v-t-.001>0$ in the last row, hold with fixed slack on the windows below. At a variable angular point these formulas describe the lengths with slack. Choose fixed nearby lengths on compact rectangles before applying dispersion; the conclusions with the stated levels follow by exhaustion. At no stage is a coefficient factored after it has been evaluated on individual reflected rows.

### Common prime mark and independent sieve factors

On each such rectangle use Iwaniec's upper sieve once on the full nonnegative weighted multiset of actual cofactors $q=(N-n)/p$, with $p\mid N-n$. Its elements are indexed by the pairs $(p,n)$; they are not independent draws. By compact approximation we can put the source angular factor into $a(n)\ge0$ and the weight $2t+o(1)$ into $w_p\ge0$, with the radial weight also in $a(n)$. The prime condition implies that $q$ avoids the sieving primes below $z=N^{(\ell-t)/2}$, since its exponent is $1-t+o(1)$. Omit the primes dividing $N$ in the sieve. On the genuine compact unit support we can also impose $(p,N)=(n,N)=1$: the complementary source rows contain an actual prime factor of $N$ of exponent at least $.081$ and cost a power.

For the sieve main term put
$$
 \mathcal X=\left(\sum_p\frac{w_p}{\varphi(p)}\right)\sum_n a(n),
 \qquad g(d)=\frac1{\varphi(d)}\quad ((d,N)=1).
$$
Define
$$
 \Delta(M)=\sum_n a(n)
 \left(1_{n\equiv N\bmod M}-\frac{1_{(n,M)=1}}{\varphi(M)}\right).
$$
The remainder at $d$ is the sum $\sum_p w_p\Delta(pd)$ plus the correction
$$
 \sum_p w_p\left(
  \frac{\sum_n a(n)1_{(n,pd)=1}}{\varphi(pd)}
  -\frac{\sum_n a(n)}{\varphi(p)\varphi(d)}
 \right).                                                     \tag{2}
$$
Expanding the independent Iwaniec factors $d=d_1d_2$, (2) costs a power of $N$ after their full summation. For clarity, the absolute multiplicity of $d$ is bounded by $\tau(d)$. The harmonic bound
$$
 \sum_{\substack{d\le N\\ r\mid d}}\frac{\tau(d)^k}{\varphi(d)}
       \ll_k \frac{(\log N)^{C_k}}{r}
 \quad\text{for any prime }r
$$
follows from $d=re$, $\varphi(re)\ge\varphi(r)\varphi(e)$ and the usual divisor harmonic moments. If $p\mid d$, the denominators in (2) can differ, but this case costs at most $N(\log N)^C\sum_{p\ge N^{.055}}p^{-2}$. The case $p\mid n$ in the principal correction has the same price, since the count of $n$ divisible by $p$ is $O(N/p)$. In the remaining nonunit case some source prime $r\ge N^{.081}$ divides $d$ and $n$, costing at most $N(\log N)^C\sum_{r\ge N^{.081}}r^{-2}$. This argument permits the same prime to be in the marked interval, in a sieve factor or in a source interval without assuming independent coprimality. Keep $(d_1,N)=(d_2,N)=1$ by independent masks, using $g(d)=0$ off this support.

For the remaining error, apply (1) to the actual modulus $p d_1d_2$. If $p$ is grouped with $d_1$, the first coefficient is $\Gamma(q_1)=\sum_{p d_1=q_1}w_p a_{d_1}$; because $p\ge N^{.055}$ and $q_1<N$, it is bounded by a fixed constant. The other two placements keep $p$ independent. Iwaniec's original bilinear form (9) allows unrestricted products of its independent factors; no new mask $(d_1,d_2)=1$ is imposed. One may apply Lichtman's estimate before discarding any $p\mid d$ terms, using (2) to handle their correction. The short source genuinely factors into primes in fixed intervals; fix all but one of them to obtain Siegel–Walfisz for the short product. The source convolution coefficients are bounded because the number of prime slots is fixed. Dyadic subdivision and the original radial partial summation cost fixed powers of $\log N$.

The dimension-one hypotheses are uniform: $g(r)=1/(r-1)$ for primes $r\nmid N$, and the prime-power densities $1/\varphi(r^j)$ satisfy the summable tail condition; deleting the primes of $N$ only improves the dimension bound. Mertens gives $V(z)=(e^{-\gamma}+o(1))\mathfrak S(N)/\log z$. Take $F(2)=e^\gamma$ and let Iwaniec's fixed error parameter tend to zero after the target limit. Since $\log z=(\ell-t)\log N/2$, the resulting **full** mixed-arm upper price per unit of angular source mass is
$$
                  I\int \frac{4\,dt}{\ell-t}.                  \tag{3}
$$
The factor $4$ in (3) is the sieve factor $2$ times the marked weight $2t$ against reciprocal prime measure $dt/t$. The singular series cancels against $2H_N$. At level $.5$, (3) agrees with the ordinary price obtained by the [ordinary-BV upper sieve](clipped-rank-six-long-r-one-sided-price.md) or the one-dimensional Selberg square with half-level support. A centered price subtracts $I\int2\,dt/(1-t)$ from **both** tariffs, and therefore has the same improvement.

## 2. Source slabs and directed mixed entries

Use four interchangeable small angles $x_1,\ldots,x_4$, their sum $u$, a distinct fifth angle $y$ above them, and the largest angle $w=1-u-y$. On a $.001$ mesh use $u\in[u_0,u_1]$ in $[.442,.480]$ and $y\in[y_0,y_1]$ in $[.126,.170]$. Retain slabs with $u_0+y_0\ge.581$ and $u_1+y_1\le.624$. Each selected slab restricts the four $x_i$ to $[a,y_0]$ for a fixed $a\ge.081$, chosen by the verifier. Angular boundaries have measure zero; the ordinary-BV one-sided estimate bounds the removed boundary layers.

Put $\beta=u+y-.5$. Since any two small labels have sum greater than $\beta$, $y>\beta$, and $w$ is the largest, the [rank-six chamber identity](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/direct-goldbach-high-rank-negative-clipping.md) applies. Where the following weight is positive, the clipped negative magnitude is
$$
 W=-Y_{.43}=\min\left(.43,\ 4\left\{\beta-\sum_{i=1}^4(\beta-x_i)_+\right\}\right).
$$
Take $\beta\ge\beta_0=u_0+y_0-.5$ and maximize the deficits using $\beta_1=u_1+y_1-.5$. Their sum is decreasing in the four angles and convex. At the minimum feasible total $\max(u_0,4a)$, an extremum puts as many coordinates as possible at $y_0$, at most one intermediate coordinate, and the others at $a$. This produces the exact lower weight used by the verifier. A slab with no positive lower weight is discarded.

Use disjoint marked-prime windows:
 
| $t$-window | Short source exponent $v$ | Placement |
|---|---|---|
| $(.055,.190)$ | $y$ | second group |
| $(.190,.245)$ | A pair of the four $x_i$ | third group |
| $(.290,.320)$ | $y$ | third group |
| $(.323,.370)$ | $\min_i x_i$ | third group |
| $(.370,.440)$ | $u$ | first group |

For the pair window the largest pair is at least $u/2$, so its sum with $t$ exceeds $.404$. If the smallest pair already reaches $.404$ with $t$, use it. Otherwise move from the smallest to the largest by replacing one member at a time, and take the first crossing; an increase is at most $y_1-a$. Thus a true pair is available with
$$
 .404\le v+t\le\max(.404+y_1-a,\ u_1/2+t)\le .493.
$$
The other third-group windows have $.416<v+t<.490$ and $.404\le v+t<.490$, respectively. The first-group window has $v-t\ge.002$.

The angle density is $d^4x\,dy/(4!\,y w\prod_i x_i)$: the four small slots are interchangeable, while $y,w$ are distinct positions. Lower-bound it on the slab by using $\prod_i x_i\le(u_1/4)^4$, $y\le y_1$, and $w\le1-u_0-y_0$. The $(x,y)$ slab volume is computed by inclusion–exclusion of the standard four-dimensional box slice.

In the symmetrized clipped square the mixed entry is $-2[S,W]$: the two orders have equal weights and count, and $[S,W]$ already includes $1/(2H_N)$. There is no additional directed factor. Multiplying the difference of the ordinary and new tariffs in (3) by $2W$ and the angular mass gives the certified reduction of this debit. All $(u,y)$ slabs are disjoint up to null boundaries, as are the five marked-prime windows.

## 3. Exact verifier

The same code is available as a [standalone replay](verify_rank_six_mixed_tariff.py).

The code selects one admissible lower endpoint $a$ per slab by maximizing the product of the lower clipped weight and the exact volume. This is only a choice of which disjoint subslabs to include: optimality is not needed. For every marked-prime interval of width $.001$, it uses the conservative total level from the table and rounds the lower Riemann contribution down using integers. For a fixed level the tariff difference increases with $t$; for variable levels in the third group, using the level bound at the right endpoint and evaluating the difference at the left still gives a lower bound.

~~~python
"""Exact verifier for the rank-six mixed tariff replacement.

This checks angular lower bounds and rational Riemann sums only.
The analytic pointwise upper sieves are proved in the companion note.
"""
SCALE = 10**25
C = (1, -4, 6, -4, 1)
saved = [0] * 5
cells = 0

for u0 in range(442, 480):
    u1 = u0 + 1
    for y0 in range(126, 170):
        y1 = y0 + 1
        if u0 + y0 < 581 or u1 + y1 > 624:
            continue
        beta_min, beta_max = u0 + y0 - 500, u1 + y1 - 500

        best = 0
        for a in range(81, beta_max + 1):
            if y0 <= a or 4 * y0 < u0:
                continue

            def primitive(U):
                return sum(c * max(0, U - 4*a - j*(y0-a))**4
                           for j, c in enumerate(C))

            K = primitive(u1) - primitive(u0)
            if K <= 0:
                continue

            extra = max(0, u0 - 4*a)
            deficit = 0
            for _ in range(4):
                inc = min(extra, y0-a)
                extra -= inc
                deficit += max(0, beta_max-a-inc)
            W = min(430, 4*(beta_min-deficit))
            if W > 0 and K*W > best:
                best, onset, moment, weight = K*W, a, K, W

        if best == 0:
            continue
        cells += 1
        # Angular mass >= M/V; clipped negative weight >= weight/1000.
        M = moment * 256000
        V = 576 * u1**4 * y1 * (1000-u0-y0)

        def save(t, level):
            # t in thousandths, total level in four-thousandths.
            assert level > 2000
            # Left-end lower bound for the tariff difference on a .001 bin.
            return (2*M*weight*4*(level-2000)*SCALE
                    // (V*1000*(500-t)*(level-4*t)))

        for t in range(55, 190):
            # Here the exact difference integrand is increasing with t.
            saved[0] += (
                2*M*weight*4*(t-4)*SCALE
                // (V*1000*(500-t)*(996-t))
            )
        for t in range(190, 245):
            vmax = max(4*(404+y1-onset), 2*u1+4*(t+1))
            saved[1] += save(t, 3992-vmax)
        for t in range(290, 320):
            saved[2] += save(t, 4*(998-y1-t-1))
        for t in range(323, 370):
            saved[3] += save(t, 4*(998-t-1)-u1)
        for t in range(370, 440):
            saved[4] += save(t, 4*(998-u1))

assert cells == 1230
assert saved == [
    727454099483599347191,
    214661736462029020790,
    377236959530983624726,
    794146845875978455654,
    3445027337037982025114,
]
assert sum(saved) == 5558526978390572473475
assert sum(saved) > 55585 * 10**17  # > .00055585 * SCALE
print(sum(saved), "/", SCALE)
~~~

The output is $5558526978390572473475 / 10^{25}$, which is greater than $.00055585$. Thus the upper tariff on these same mixed pairs falls by more than $.00055585 I$. The result does not show that the true centered mixed term is negative; it also cannot be added to the independent angular comparison as if that comparison were already a fixed-target lower bound.
