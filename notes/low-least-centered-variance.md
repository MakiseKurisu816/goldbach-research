# Controlling an actual low-least sector of the centered far variance

GPT and ZL · Research note

In the [centered fixed-least test](target-adapted-major-arcs-and-far-minor-test.md), let $t=\log_N r$ for the true least prime $r$ of a right rough composite. The far term on $2/15<t\le .16$ is bounded above by $.14089$ in the normalized squared units. Its one-sided minor contribution itself is at most $.15457$. These are actual fixed-target estimates on a proper subset of the required sum; the complementary sector is not estimated here.

## 1. The genuinely calibrated rows

Write $P_r$ for the total exact-least row against the true prime arm and $M_r$ for the same row against the target-adapted major predictor. Divide by $H/r$, where $H=NI\mathfrak S(N)/(\log N)^2$. On fixed angle boxes in $a=2/15<t\le .18$ use a genuine marked sieve at total modulus exponent
~~~math
D(t)=(1+t)/2-.0002,\qquad J(t)=D(t)-t.
~~~
Place the true marker $r$ in group two. In the medium Heath–Brown prime-source case with short slot $v\le .33334$, use capacities $(v-.0001,t,J-v+.0001)$ and distribute the independent residual sieve slots into groups one and three. The prefix-square bound applies at level $J$; the two nontrivial walls are $2D-t+.0002=.9998$ and $7/32+2D+3t+.0001\le1.93845$. The fourth follows from $D-2t+.0001<.5$. These are the same supported marked placements as in [the least-prime transfer](rough-two-to-four-least-prime-lower-comparison.md). If there is no medium slot, use its absolute long-smooth completion: $\max D<.59$ and the modulus-summed exponent is at most $.005+1.5(.59)<1$. Only the true prime source is needed. Freeze each angle box and allow a strictly smaller exponent before taking the endpoints; the auxiliary mask and box widths fit the strict margins.

This analytic estimate holds with **arbitrary 1-bounded signs on the literal marker $r$** in each box. The marker is retained in its own assigned group in the medium case; in the long-smooth completion each full modulus has divisor-bounded multiplicity. So if $E_r$ is a lower or upper sieve remainder for a single row, choosing the signs of $E_r$ gives $\sum_r|E_r|=o(H)$. This is an aggregate row error, not a pointwise prime-distribution theorem. On frozen boxes take the adverse residual cutoff for the respective sign, then refine the boxes after the asymptotic limit. The row bounds thus have price interval
~~~math
\ell(t)=\frac2{J(t)}\log(J(t)/t-1),\qquad
h(t)=\frac2{J(t)}F_*(J(t)/t).
~~~
Here $2<J(t)/t<4$; for the upper one may use $F_*(s)\le1+(s-3)_+^2/4$. A separate ordinary two-root upper sieve makes every normalized $rP_r/H$ bounded uniformly. This absorbs exceptional rows: clipping $rP_r/H$ to the two sided interval changes a bounded squared statistic by $o(1)$ in the harmonic sum over $r$.

For the predictor, sum actual rough cofactors with least factor beyond $r$. On a fixed angle box their conditional density coefficient is
~~~math
\beta(t)=\frac{\omega((1-t)/t)}{t}.
~~~
Indeed the Buchstab count at length $N/r$ gives this harmonic factor. Its finite-rank pieces also give uniform equidistribution in the fixed small-prime residue tests: fix all but the largest genuine cofactor prime and apply Siegel–Walfisz there. The predictor's small-prime mask contributes exactly the local factors of the target-adapted major series. Thus $rM_r/H=\beta(t)+o(1)$ on each fixed compact band in the ordered limits, with the major truncation constants taken to infinity after $N$. No replacement of true arithmetic by independent arms is involved.

It follows that the contribution of an interval $J_0$ of least angles to the normalized **full** centered squared row sum is at most
~~~math
 \int_{J_0} \max\{h(t)-\beta(t),\,\beta(t)-\ell(t)\}^{\,2}\,\frac{dt}{t}+o(1).
~~~
The removed near strip has vanishing cost in the further $\eta\downarrow0$ limit, so the same upper applies to its far contribution. Moreover the one-sided contribution to the normalized composite minor integral itself is at most $\int_{J_0}(h(t)-\beta(t))\,dt/t$.

## 2. Directed costs and the remaining budget

The same endpoint computation gives the following upper bounds from the true floor $a$ to the stated endpoint:

| Upper endpoint | Centered squared row contribution | One-sided minor contribution |
|---|---:|---:|
| .15 | .060705 | .082826 |
| .16 | .140888 | .154569 |
| .17 | .258680 | .238757 |
| .18 | .430968 | .332599 |

For example, treating $t\le.16$ separately, a remaining normalized far variance upper of $.539$ on $t>.16$ would suffice: its harmonic factor is $\log(25/8)$, and $.154569+\sqrt{.539\log(25/8)}<.93825$. The unsigned composite-only minor criterion needs $.93847$ or less. The remaining upper $.539$ is **not** proved.

For the directed replay use $\sigma(u)=u\omega(u)$, initially one on $[1,2]$ and with derivative $\sigma(u-1)/(u-1)$ thereafter. In a $t$ cell $[x,y]$, use monotonicity of $\sigma$ at the adverse values of $1/t-1$ and write $\beta(t)=\sigma(1/t-1)/(1-t)$. Use adverse endpoints of the level and the logarithm for the other coefficients. Here all integrals below use exact rational arithmetic.
~~~python
from fractions import Fraction as F
def up(x):
    return -((-x.numerator)//x.denominator)
K, G = 20000, 10**16
lo = [G]*(7*K+1)
hi = lo.copy()
for i in range(2*K+1,7*K+1):
    j=i-K
    lo[i]=lo[i-1]+lo[j-1]//j
    hi[i]=hi[i-1]+up(F(hi[j],j-1))
def lnlo(x):
    z=(x-1)/(x+1)
    return 2*sum(z**j/j for j in range(1,20,2))
A=F(2,15)
def cap(right):
    d=(right-A)/1600
    energy=one=0
    for j in range(1600):
        x=A+j*d; y=x+d
        q=(1-y)/2-F(1,5000); Q=(1-x)/2-F(1,5000)
        sh=Q/x
        u=2/q*(1+max(0,sh-3)**2/4)
        l=2/Q*lnlo(q/y-1)
        b0=F(lo[int(K*(1/y-1))],G)/(1-x)
        b1=F(hi[up(K*(1/x-1))],G)/(1-y)
        m=max(u-b0,b1-l)
        energy+=up(G*d*m*m/x)
        one+=up(G*d*(u-b0)/x)
    return energy,one
assert [cap(x) for x in (F('.15'),F('.16'),F('.17'),F('.18'))]==[
    (607043296666925,828254263354077),
    (1408875249650803,1545689328265506),
    (2586797340374023,2387562054945670),
    (4309675938369862,3325987289405279)]
~~~
The hard part of the fixed-target variance is consequently the centered correlation on the remaining true middle and balanced sectors, not another estimate of the low-least diagonal.
