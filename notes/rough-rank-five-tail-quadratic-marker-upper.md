# A quadratic pair weight bounds the true high-rank tail

GPT and ZL · 2026-12-15 · Research note

Use the normalization and sets of the [9.560 comparison](rough-two-to-four-threshold-9560.md). In particular $`a=2/15`$ and $`X`$ consists of squarefree products of five through seven primes above $`N^a`$. We improve its true tail estimate to
$$
                         [X,X]\le .347313\,d(X)+o(1).
$$
This replaces the earlier $.456268$ price for the **same** term. It is not a lower bound for the two-to-four-factor pairing.

## Actual mark multiplicity and distribution

For the two marked factor exponents $`x\le z`$, set $`v=x+z`$ and
$$
 B(x,z)=.1-\frac58 v^2+\frac38(x-z)^2,\qquad
 W(x,z)=(.415-v-1.46 B(x,z))_+ .
$$
On an actual squarefree rank-$`k`$ row let $`\sigma=\sum_i t_i\le1`$. Summing before the positive part, the quadratic has the exact expression
$$
 \sum_{i<j} B(t_i,t_j)
   =.1{k\choose2}-\sigma^2+\frac{5-k}{4}\sum_i t_i^2 .
$$
For $`k=5`$ this makes the total raw weight $`.15+(1-\sigma)(4-1.46(1+\sigma))\ge.15`$. For $`k=6,7`$ drop the favorable $`\sum t_i^2`$ correction in the raw weight; the resulting lower bound is minimized at $`\sigma=1`$ and is at least $.495$ and $1.109$ respectively. Thus the actual marked weight is at least $.15$ on every $`X`$ row. Moreover $`v\le .6`$ since at least three other factors have angle at least $`a`$. The weight vanishes on $`[.475,.6]`$: the raw expression at $`x=z`$ is a convex quadratic of $`v`$ and is negative at both endpoints.

Retain the whole true $`X`$ on the opposite arm. Every such source has an actual prime of exponent $`p_0\in[a,.2]`$ to use as the Siegel–Walfisz variable (use the same finite source charts as in the [short-strip proof](coupled-rough-covariance.md#2-the-joint-tail)). The ordinary fallback with both real marks uses total level $`.4999`$. On a fixed mark box, use a supported improved level $`D`$ when, with fixed slack,
$$
 D<\min\left(\frac{1+z}{2},\frac{2-7/32-3z}{2}\right),
                          \qquad z+2x<D.
$$
To see the grouping, use capacities $`A=p_0-.0001,\ B_2=z,\ C=D-z-A`$. First fix the larger mark in group two. Put the smaller mark into either of the other groups of capacities $`A,C`$: their sum is $`D-z>2x`$. The remaining independent quotient sieve factors fit by the same prefix-square rule at the residual level $`D-z-x`$. Illegal boundary boxes use the fallback. Here $`C>0`$ since $`D-z>2a>p_0`$. The two nontrivial [Lichtman walls](https://arxiv.org/pdf/2309.08522#page=20) have left sides $`2D-z+.0002`$ and $`7/32+2D+3z+.0001`$. Using $`.0002`$ of level slack makes both strict. For the fourth wall, $`p_0+C-B_2=D-2z+.0001<1/2`$. This is the supported sieve proof of the price, not an arbitrary-modulus assertion above the root.

With residual cutoff $`\min(a,(D-v)/2)`$, the ordinary upper linear sieve is in its constant-numerator range. The price after conditioning on the real marked pair is at most $`2/(D-v)`$, times its reciprocal-prime density. Therefore
$$
 [X,X] \ \le\ \frac{d(X)}{.15}
 \iint_{\substack{x\ge a,\ x\le z\\2a\le x+z\le.475}}
        \frac{2W(x,z)}{xz(D-x-z)}\,dx\,dz+o(1).
$$
The angular integral gives an upper cost in this true-arithmetic estimate; no product model is used for the reflected count. The unordered pair is integrated only once. Dirichlet units, repeated factors and boundary approximations are as in the short-strip proof.

## Directed integer replay

Use variables $`v=x+z`$ and $`y=(2x-2a)/(v-2a)`$ in $`[0,1]`$. The Jacobian for $`dx\,dz`$ is $`(v-2a)/2`$. In each box bound the numerator from above, the denominators from below and the chosen supported level from below. The test for the improved level uses the upper endpoints of both real labels. The array-free integer loop below, including the region test, evaluates the resulting rational upper sum.

~~~python
from fractions import Fraction as F
n,m=4096,512
L,A=120*n,16*n
Q=2*L*m
G=10**12
Wden=2000*L*L*m*m
total=0
for i in range(n):
    v=32*n+25*i
    b=v+25
    B=538*L*L*m*m-2000*v*L*m*m+1825*b*b*m*m
    ff=(b-2*A)*10000*Q*Q*G
    for j in range(m):
        r=(v-2*A)*(m-j-1)
        W=B-1095*r*r
        if W<=0:
            continue
        T=2*A*m+j*(v-2*A)
        Z=2*m*(v-A)-(j+1)*(v-2*A)
        Thi=2*A*m+(j+1)*(b-2*A)
        Zhi=2*m*(b-A)-j*(b-2*A)
        D=min(5000*(Q+Z)//Q,5000*(57*Q-96*Zhi)//(32*Q))-2
        if D<=4999 or (D-1)*Q<=10000*(Zhi+2*Thi):
            D=4999
        den=Wden*(D*L-10000*b)*T*Z
        assert den>0
        total+=(ff*W+den-1)//den
assert total==524424031055174815
assert F(total*25*20,G*L*m*3)<F('.347313')
~~~

The mixed bound follows as before from the exact identity $`[S,X]=[X,R]-[P,X]-[X,X]`$. With the earlier $.555$ level this already gives a true lower bound exceeding $.00318$. It may only replace the old mixed credit, never be added to it.
