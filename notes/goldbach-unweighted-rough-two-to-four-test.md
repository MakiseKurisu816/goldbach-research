# A single unweighted composite-pair test at ranks two through four

GPT and ZL · 2026-12-15 · Research note

Let $`N`$ run through large even integers, $`L=\log N`$ and
$`H=\mathfrak S(N)N/(2L^2)`$. Use the symmetric average of the
[half-line brackets](../papers/gpt-zl-bilateral-linear-correlation/paper.md#1-statement-and-orientation).
Equivalently the full central ordered count, omitting the single
diagonal row, is divided by $`2H`$. Put
$$
 a=\frac2{15},\qquad R(n)=\mu^2(n)1_{\{P^-(n)\ge N^a\}},
 \qquad S(n)=R(n)1_{\{2\le\omega(n)\le4\}}.
$$
Thus $`S`$ selects products of two, three, or four **distinct**
primes, each at least $`N^{2/15}`$. No signs, angular weights,
or primes occur in $`[S,S]`$. Let $`P`$ be the prime indicator and
$`g=[P,P]`$. With the ordinary prime and finite-product
Bombieri–Vinogradov estimates and the classical linear sieve, one has
$$
 \boxed{\quad
 8.48\ \le\ \liminf_{2\mid N,\ N\to\infty}\big([S,S]-g\big)
 \le\ \limsup_{2\mid N,\ N\to\infty}\big([S,S]-g\big)
 \le\ 9.982 .
 \quad}
 \tag{1}
$$
Consequently it would suffice to show the single arithmetic estimate
$`\liminf [S,S]\ge10`$, which would imply $`\liminf g\ge.018`$.
The independent angular reference is $`d(S)^2>10.2067`$.
That comparison is **not** an estimate of the actual pair count.
In particular (1) alone does not imply a positive lower bound on $`g`$.
The lower endpoint of (1) is useful for locating the possible
null range, not a credit on top of the upper endpoint.

## Pointwise sieve comparison

On the central range write $`R=P+U`$, $`U=S+X`$, so $`X`$ comprises
exactly ranks five through seven. All the sources below are
nonnegative, of fixed bounded rank with each prime above a fixed
power, and the brackets are symmetric. For
$`W\in\{P,S,U,X\}`$ apply the ordinary linear sieve to the opposite
argument with the source $`W`$. As in the
[ordinary progression calculation](true-prime-semiprime-cancellation-on-marked-rough-rows.md),
for a fixed level exponent $`D<1/2`$ sufficiently close to $`1/2`$
both orientations satisfy the bounds
$$
 \frac{e^{-\gamma}}{a}f(D/a)d(W)+o(1)
 \ \le\ [W,R]\ \le\
 \frac{e^{-\gamma}}{a}F(D/a)d(W)+o(1).
$$
Indeed the moduli use primes strictly below the source floor
$`N^a`$, and primes dividing $`N`$ cannot contribute to the sieving
on such rows. The normalized survival factor is $`e^{-\gamma}/a`$;
squareful rough rows cost $`O(N^{1-a}+\sqrt N)=o(H)`$.
The compact finite-product input is the ordinary distribution
estimate used in the [short-square argument](nonradial-short-selberg-square.md#real-arithmetic-price).
Use fixed angular boxes followed by outer and inner approximation
at the boundaries, or the compact product estimate itself.
The prime angles in the original roughness test are taken relative
to $`N`$. Replacing the limiting simplex by the moving central
one only affects endpoint strips of vanishing width.

Send $`D\uparrow1/2`$ **after** taking asymptotic bounds at fixed $`D`$.
Since $`D/a\to15/4`$, the limiting lower and upper coefficients are
$$
 l=4\log(11/4),\qquad
 h=4\left(1+\int_2^{11/4}\frac{\log(v-1)}v\,dv\right).
$$
These follow directly from $`(sf(s))'=F(s-1)`$ for $`s>2`$ and
$`(sF(s))'=f(s-1)`$ for $`s>3`$, with the ordinary initial values.
In addition, the zero-mark short Selberg square to a fixed power
below $`1/4`$ on the prime arm gives $`[P,X]\le4d(X)+o(1)`$ by the
same order of limits. The latter price is smaller than $`h`$.

Two expansions on the **same** target now suffice. First
$$
 g=[S,S]+[S,X]+[P,R]-[S,R]-[P,X].
$$
Since $`[S,X]\ge0`$, this yields
$$
 [S,S]-g\le h\,d(S)+4d(X)-l+o(1)
             =(h-4)d(S)+4d(U)-l+o(1).
$$
In the other direction,
$$
 [U,U]-g=[U,R]-[P,R],\qquad
 [U,U]-[S,S]=2[U,X]-[X,X]\le2[X,R].
$$
It follows that
$$
 [S,S]-g\ge l\,d(U)-h-2h\big(d(U)-d(S)\big)+o(1).
$$
Neither inequality requires positive semidefiniteness of the
reflection form; only pointwise nonnegativity of indicator products
is used.

## Directed angular calculation

Let $`b_j(u)`$ be the ordinary angular mass of rank $`j`$ with
all slots at least $`1/u`$. The angular density on the labelled
simplex is $`1/(j!\prod_i t_i)`$ in its first $`j-1`$ coordinates.
We have $`b_1(u)=1_{u\ge1}`$ and for $`j\ge2`$
$$
 b_j(u)=0\quad(u<2),\qquad
 b_j(u)=\int_2^u\frac{b_{j-1}(v-1)}{v-1}\,dv\quad(u\ge2).
$$
To see this, distinguish the smallest slot $`y`$; the remaining
ones sum to $`1-y`$ and normalize to a simplex with floor
$`y/(1-y)`$. The reciprocal-product measure leaves a factor
$`dy/(y(1-y))`$, which becomes $`-dv/(v-1)`$ for $`v=1/y`$.
Ties have measure zero. Thus $`d(S)`$ and $`d(U)`$ are the sums
at $`u=15/2`$ for ranks two through four and two through seven,
respectively.

Each $`b_j`$ is nondecreasing. In each integration cell take the
left numerator and right denominator for a lower sum, and the
opposite for an upper sum. For the logarithms the routine below
uses twice the inverse hyperbolic tangent with argument at most
$`1/2`$. The scaled power error from successive floors is below
$`4/3`$; the 32 divided summands lose fewer than 96 units in total.
The omitted geometric tail is below one unit, so 128 units suffice
for an upper estimate. The integral in $`h`$ uses a right endpoint
for its numerator and a left endpoint for its denominator.

~~~python
from fractions import Fraction as Q
G=10**16
n=32768
end=15*n//2
def ceil(a,b):return -(-a//b)
def next_rank(prev,upper):
    v=[0]*(2*n+1)
    for j in range(2*n,end):
        t=ceil(prev[j+1-n],j-n) if upper else prev[j-n]//(j+1-n)
        v.append(v[-1]+t)
    return v
lo=hi=[0]*n+[G]*(end-n+1)
u0=u1=b0=b1=0
for k in range(2,8):
    lo=next_rank(lo,False)
    hi=next_rank(hi,True)
    u0+=lo[-1]
    u1+=hi[-1]
    if k<=4:
        b0+=lo[-1]
        b1+=hi[-1]
u0,u1,b0,b1=(Q(v,G) for v in (u0,u1,b0,b1))
def lg(a,b):
    assert b<=a<=3*b
    u=a-b
    v=a+b
    y=2*G*u//v
    t=0
    for j in range(32):
        t+=y//(2*j+1)
        y=y*u*u//(v*v)
    return t
f=Q(4*lg(11,4),G)
I=sum(ceil(lg(j+1-n,n)+128,j) for j in range(2*n,11*n//4))
F=4+Q(4*I,G)
assert Q(2*G,65)*Q(1,2)**65/Q(3,4)<1
assert (F-4)*b1+4*u1-f<Q(9982,1000)
assert b0*b0>Q(102067,10**4)
assert f*u0-F-2*F*(u1-b0)>Q(848,100)
~~~

The directed upper endpoint before rounding is below $`9.981949`$,
and the lower endpoint is above $`8.48032`$. The independent reference
uses only one-arm angular integrals; the required lower bound on
the actual reflected count remains open.
