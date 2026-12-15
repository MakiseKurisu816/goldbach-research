# An explicit uncut rank and face bound opposite primes or semiprimes

Use the orientation and notation of the
[prime–semiprime price](improved-short-square-price-for-remaining-negative-arm.md).
For each squarefree profile write $`k`$ for its rank and $`\eta`$ for its
least angle. With $`E=A-P`$ define
$$
 E^\circ=E\,1_{\{k<400,\ \eta\ge10^{-130}\}} .
$$
The following estimate holds for either orientation of the half-line
bracket and hence for its symmetric average, along the individual
even targets:
$$
 [P+E_2,\ |E-E^\circ|]\le 7.8\cdot10^{-9}+o(1).
 \tag{1}
$$
In particular there is **no** prior least-angle floor in the source
of (1). This controls the high-rank and small-angle losses when the
opposing argument is a prime or a linearly weighted semiprime. It does
not cover the case in which both variables have arbitrary high rank.
The only arithmetic input here is the cited simultaneous price,
used with the upward rounding $`4.22`$.

## Marking a slot in the angular energy

Let $`d_k`$ denote the rank-$`k`$ angular measure as in the
[one-arm square formula](linear-divisor-actual-even-rank-energy.md).
For even $`k\ge6`$ we will show
$$
 M_k=d_k\left(E^2\sum_{i=1}^k t_i^{-3/2}\right)
                  \le 5.21(4/3)^k .
 \tag{2}
$$
In the exponential integral over positive slot lengths the radial
factor for the marked square is $`\Gamma(1/2)=\sqrt\pi`$ by homogeneity.
As in the one-arm formula, put $`s=u+v`$, $`r=|u-v|`$ for $`u,v>0`$ and
$`H=\log((1+s^2)/(1+r^2))`$. One slot now has the transform
$$
 \begin{split}
 H_*&=4\int_0^\infty e^{-y}\sin(uy)\sin(vy)y^{-5/2}\,dy\\
 &=\frac{8\sqrt\pi}{3}\Re\left((1+ir)^{3/2}-(1+is)^{3/2}\right).
 \end{split}
$$
The powers use the principal branch. The identity follows by
integrating the difference of cosines twice by parts, or by taking
two derivatives in the frequency in the transform of $`1-\cos(ty)`$.
Absolute exchange in the squared sine representation is valid:
when $`u\ge v`$, the absolute marked transform is $`O(v\sqrt u)`$
by bounding the two sines by $`\min(1,uy)`$ and $`vy`$, respectively.
Each ordinary absolute slot is $`O(\log(1+v))`$. After integrating the
factor $`u^{-3/2}`$ for $`u\ge v`$, the remaining integral is bounded by
a constant times $`\int_0^\infty v^{-3/2}\log^{k-1}(1+v)\,dv`$.

Since $`\sin(x/2)\le\sin x/\sqrt2`$ for $`0\le x\le\pi/2`$,
differentiating the real power at angle $`x=\arctan t`$ gives
$$
 0\le H_*/\sqrt\pi\le\frac{4\sqrt2}{3}
       \left((1+s^2)^{3/4}-(1+r^2)^{3/4}\right).
$$
By summing over the marked slot,
$$
 M_k=\frac1{\pi^2(k-1)!}\int_{u,v>0}
              \frac{H^{k-1}H_*}{\sqrt\pi\,u^2v^2}\,du\,dv.
$$

To bound the integral use the probability measure
$`(\cosh H-1)\,du\,dv/(\pi^2u^2v^2)`$. Under
$`\alpha=\arctan s`$, $`\beta=\arctan r`$ it has constant density
$`8/\pi^2`$ on $`0<\beta<\alpha<\pi/2`$, by the cited square formula
or directly by the Jacobian. Set $`x=\log\sec\beta`$ and
$`h=\log\sec\alpha-x`$, so $`H=2h`$. The density in $`x,h`$ is
$$
 \frac8{\pi^2}
 \frac{e^{-2x-h}}{\sqrt{(1-e^{-2x})(1-e^{-2x-2h})}}.
$$
The marked difference is $`e^{3x/2}(e^{3h/2}-1)`$.
Use $`1-e^{-2x-2h}\ge1-e^{-2h}`$ and
$$
 \int_0^\infty\frac{e^{-x/2}}{\sqrt{1-e^{-2x}}}\,dx
 \le\int_0^\infty\frac{e^{-x/2}}{\sqrt{1-e^{-x}}}\,dx=\pi .
$$
As $`(\cosh(2h)-1)^{-1}=2e^{-2h}/(1-e^{-2h})^2`$, it follows that
$$
 M_k\le\frac{32\sqrt2}{3\pi}\frac{2^k}{(k-1)!}
       \int_0^\infty h^{k-1}e^{-3h/2}(1-e^{-2h})^{-5/2}\,dh .
$$
The coefficient of $`z^j`$ in $`(1-z)^{-5/2}`$ is at most
$`\binom{j+2}{2}\le(j+1)^2`$. Integrating termwise and using
$`3/2+2j\ge(3/2)(j+1)`$ bounds the last expression by
$`(32\sqrt2/(3\pi))\zeta(k-2)(4/3)^k`$. This proves (2) since
$`\zeta(k-2)\le\pi^4/90`$ for these ranks.

## A matching volume factor and two explicit errors

Fix the least angle $`\eta=y`$ and sum the remaining $`k-1`$ coordinates
to $`1-y`$. In the integral of the reciprocal product of those
coordinates insert their sum divided by $`1-y`$. Each summand cancels
one denominator; use that coordinate as the dependent one, and
enlarge the domain of the other $`k-2`$ coordinates to $`[y,1]`$.
There are $`k`$ choices of the least angle and $`1/(1-y)\le k/(k-1)`$.
Thus, for $`0<\delta\le1`$,
$$
 d_k(\eta^{3/2}1_{\eta<\delta})\le
   \frac{k}{k-1}\int_{\log(1/\delta)}^\infty
                  e^{-3u/2}\frac{u^{k-2}}{(k-2)!}\,du.
 \tag{3}
$$
At $`\delta=1`$ this is at most $`1.8(2/3)^k`$ for $`k\ge6`$.
Cauchy with (2), since $`\eta^{-3/2}\le\sum_i t_i^{-3/2}`$,
therefore gives
$$
 d_k(|E|)\le 3.07(8/9)^{k/2},\qquad k\ge6\ \text{even}.
$$
The sum over $`k\ge400`$ times the joint price is at most
$`4.22\cdot3.07\cdot9(8/9)^{200}<6.9\cdot10^{-9}`$.

For the face $`\delta=10^{-130}`$ the integral in (3) equals
$`(2/3)^{k-1}e^{-t}\sum_{j=0}^{k-2}t^j/j!`$, with
$`t=195\log10`$. Use $`e^{-t}=10^{-195}`$ and round $`t`$ up only in
the polynomial. Ranks two and four together have face mass below
$`10^{-120}`$ by $`|E|\le4\eta`$ and the same cancelled-denominator
calculation, now integrating $`4k e^{-u}u^{k-2}/((k-1)(k-2)!)`$.
The following rational replay bounds the face and tail terms.

~~~python
from fractions import Fraction as Q
from math import isqrt, factorial
t=Q(195*230259,10**5)
z=a=Q(1,10**195)
G=10**24
S=0
for k in range(2,400):
    if k>2:
        a*=t/(k-2)
        z+=a
    if k>=6 and k%2==0:
        v=Q(521,100)*Q(4,3)*Q(k,k-1)*Q(8,9)**(k-1)*min(1,z)
        S+=isqrt((v*G*G)//1)+1
price=Q(422,100)
tail=price*Q(307,100)*9*Q(8,9)**200
face=price*(Q(S,G)+Q(1,10**120))
assert tail<Q(69,10**10) and face<Q(88,10**11)
assert tail+face<Q(78,10**10)
assert sum(Q(230259,10**5)**j/factorial(j)
           for j in range(20)) > 10
~~~

The upper rounding of the logarithm follows from the final exponential
series check. Finally apply the simultaneous price to the two
nonnegative source pieces, both dominated by $`|A|`$; they are
piecewise Lipschitz on fixed finite-rank profiles with a positive
least-angle floor. The removal of further auxiliary cuts in that
price uses the bilateral preprint's absolute estimates, not an
assumption of independence. This proves (1).

