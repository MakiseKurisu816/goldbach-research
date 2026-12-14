# Complete removal of a semiprime payment interval on the fixed reflected source

Retain the real tagged rank-four source $`V_4^+`$, weights, brackets, Richert minorant $`R`$ and payments $`B_2,C_*`$ from the [prime-or-semiprime alternative](tagged-rank-four-richert-alternative.md). Write $`X_0=(.13,.18)`$ and $`B_{X_0}`$ for the part of $`B_2`$ where the smaller prime has exponent in $`X_0`$. Neither the original $`.13`$ rough threshold nor the $`.465`$ linear weight changes.

We prove the joint estimate
$
 [R(n)\log n,V_4^+]-B_{X_0}\ge .000793664238949282+o(1).
$
This version does not use the special lower-sieve packing at level $`.5558`$. It uses just the two-factor remainder of Iwaniec's Theorem 1. By the exact identity
$
 A_4+B_2-B_{X_0}=[R(n)\log n,V_4^+]-B_{X_0}+C_*+o(1),
$
the semiprime interval can be removed in full. Even without using a lower bound for $`C_*`$ other than nonnegativity, the retained alternative is above $`.0007936`$ for sufficiently large even targets. If one uses the separate true negative-tail receipt $`C_*\ge .0149516D_3+o(1)`$ and $`D_3>.0095425`$ once, this improves to
$
 \boxed{\displaystyle A_4+B_2-B_{X_0}>.0009363.}
$
The two estimates must not be added. There is **no lower bound on $`A_4`$ alone** here. On the surviving semiprime payment the smaller prime still has exponent between $`.18`$ and $`.5`$ up to radial endpoints.

## Actual subproduct choices

Order the source labels as $`a,i,j,k`$ with $`.10<a<.11`$, $`.205<i\le j\le k`$ and $`k=1-a-i-j`$. The amplitude is $`2\min(2a,1-2k)`$, and the ordered angular measure including this amplitude is
$
 dD_3=\frac{2\min(2a,1-2k)}{aijk}\,da\,di\,dj .
$
Use a regular angular box of the genuine source, then narrower independent prime boxes for the distribution arguments. Any selected proper product of one or two of these primes can be used as the Siegel–Walfisz factor in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Indeed, after dyadic separation fix all but one of the primes and apply ordinary prime Siegel–Walfisz in the remaining polynomial-length slot, retaining the coprimality mask. If the fixed factors meet the unit modulus both sides vanish; otherwise the attained residue is a unit. A further coprimality condition against a fixed integer costs only the usual divisor factor by excluding its prime divisors. The diameters and weights can be treated by partial summation and smooth radial Mellin separation at logarithmic heights. The resulting sequences have bounded multiplicity because the labels are bounded away from zero; they have no small prime factors and the complementary coefficient is bounded up to fixed factors and log powers. As in the prime-or-semiprime proof, use inner approximations to nonnegative lower terms and outer approximations to nonnegative upper terms; discard ties or use their upper neighborhoods before refinement.

Let $`s`$ be the exponent of the chosen source subproduct and $`A,B,C`$ the exponents of $`Q_1,Q_2,Q_3`$. At total level $`t`$, the required walls are
$
 A<s,\quad 2s+B+2C<1,\quad 7/32+s+A+5B+2C<2.
$
The last wall follows here from $`s+C-B\le1/2`$. All levels below are limiting with a fixed slack first. Free factors mean the two independently prescribed parts of the sieve level in [Iwaniec, Theorem 1, pp. 308–309](https://bibliotekanauki.pl/articles/1393119.pdf#page=2). Shortening a free dyadic factor preserves the original four inequalities. Angles in the source are to base $`m`$, marked exponents to base $`N`$, with a vanishing central radial difference absorbed by the slack.

* **Subproduct anchor.** Write $`J(s)=\min(1-s,57/160+3s/5)`$. With $`A=s-\epsilon,\ B=t-A,\ C=0`$, the walls become $`s+t+\epsilon<1`$ and $`7/32+5t-3s+4\epsilon<2`$. Thus $`J(s)`$ is available when above the root (then $`s<.5`$). This works for the unmarked lower sieve. It works as well for an upper sieve with a marked prime of exponent $`x<s`$: put the tag in $`Q_1`$ and use the two free factors of sizes $`A-x`$ and $`B`$. The first coefficient after grouping has bounded multiplicity. Use this choice for any $`s`$ among $`k`$ and the six pair sums of $`a,i,j,k`$.
* **A marked prime in $`Q_2`$.** With the tiny source slot $`s=a`$, put $`A=s-\epsilon,\ B=x,\ C=t-A-x`$. The level available above the root is $`\min((1+x)/2,57/64-3x/2)`$ by the two walls $`2t+2\epsilon-x<1`$ and $`7/32+2t+\epsilon+3x<2`$. Here $`s+C<.5`$ and the free last factor is positive whenever the level exceeds the root.
* **A marked prime in $`Q_3`$.** Choose any $`s\in\{a,i,j\}`$ and set $`A=s-\epsilon,\ C=x,\ B=t-A-x`$. The level $`J(s+x)`$ is available above the root. Indeed the walls become $`t+s+x+\epsilon<1`$ and $`7/32+5t-3(s+x)+4\epsilon<2`$. An improved level implies $`s+x<.5`$, ensuring the last wall and positive free middle factor.

These choices are alternatives, not independent gains. The base and the marked terms may use different valid representations of the same source. Ordinary product BV at a level just below $`.5`$ supplies the fallback. The linear sieve uses only moduli coprime to $`N`$; the source prime overlaps and the exceptional $`N`$-nonunits have the same power-saving corrections as in the base argument. With an actual prime tag $`p`$ use the single quotient sequence $`(N-m)/p`$ over the tagged cell, not separate estimates for each $`p`$. If $`p`$ itself enters the quotient sieve divisor, the adjustment to the unit principal costs at most a log power times $`\sum_{p>N^{.13}}1/p^2`$, a power saving. Thus the standard normalization is unchanged.

## Three prices on the same source cell

Let $`y=.13`$, $`b=.465`$. In the following formulas $`\ell`$ is the chosen base level and $`t=t(x)`$ the chosen marked level, always uniform in the frozen cell. The base lower price is $`2f^*(\ell/y)/\ell`$. For $`3<r=\ell/y<5`$ use
$
 f^*(r)\ge \log(r-1)+\frac{(r-4)_+^3}{6(r-1)(r-2)(r-3)}
$
in our range $`r>.5/.13>3`$. In fact at $`r\le4`$ the lower function is exactly $`\log(r-1)`$. For $`4<r<5`$ the excess is
$
 \int_4^r\frac{dv}{v-1}\int_3^{v-1}\frac{\log(w-2)}{w-1}\,dw.
$
Use $`\log(w-2)\ge(w-3)/(w-2)`$ and upper bounds $`r-1,r-2,r-3`$ on the three denominator factors.

The debit from the original $`R`$ is at most
$
 \int_y^b\frac{2}{x(t-x)}
     \frac{b-x}{3b-1}\left(1+\frac{((t-x)/y-3)_+^2}{4}\right)\,dx
$
by the same $`F^*`$ bound as before. If the indicated cutoff is above half the residual level, lower the cutoff in that upper estimate as $`F^*=1`$ up to 3. Independently, upper-sieve the prime quotient on $`B_{X_0}`$ at half the available residual level. Its price is at most
$
 \int_y^{.18}\frac{2}{x(t-x)}\frac{x+2b-1}{3b-1}\,dx.
$
We explicitly charge the entire additional term. The fact that its rows occur inside the rough score is not a second gain: the target expression is exactly the rough score **minus** this payment. The difference of lower price and both debits may be negative on some angular cells, which are retained with the adverse sign.

## Directed finite audit

The replay uses integer endpoints scaled by $`M=10^4`$, with angular steps $`20/M`$ in $`a,i,j`$, and single-unit marked bins $`[x,X]/M`$. The largest source label ranges between $`k/M`$ and $`K/M`$; replacing $`k`$ by $`\max(k,j)`$ retains every ordered tuple. At each subproduct $`[u,v]/M`$ use the uniform level $`\min(M-v,\lfloor(57M+96u)/160\rfloor)/M`$, and use it for a marked bin only if $`X\le u`$. The third chart uses endpoints of both source and tag. All exact wall equalities are read with limiting slack, with the $`x=s`$ boundary omitted in refinement. The functions below are continuous in the levels away from $`t=x`$, with a fixed separation here.

The base logarithm is rounded down by a positive atanh sum. In each marked term the leading integral factor is rounded up first, then multiplied by the upward envelope for both debits. The original debit uses the lower tag endpoint in the numerator and the quadratic argument; the extra semiprime debit uses the upper tag endpoint in its numerator. For a positive price difference the angular factor is bounded below using only fully ordered cells; for a negative difference the entire cell is charged with an upper density. All dimensions and factorials are included in the ordered angular measure. The arrays use signed 64-bit integers: $`x\ge1300`$, $`t-X\ge350`$, $`t\le5976`$, so $`c<4.4\cdot10^7`$, $`w<3.6\cdot10^{10}`$ and $`cw+d`$ is below the signed limit. Each quotient is less than $`6.1\cdot10^7`$ and at most 3350 are summed in an array. The final angular sums are Python integers. The scale of the final result is $`T^2`$.


```python
import numpy as np
from fractions import Fraction as F
M=10000; T=10**9; Y=1300; U=1800; b=4650
def lo(l):
    z=F(l-2*Y,l); s=F(l,Y)
    return int(2*M*T*(sum(2*z**j/j for j in range(1,51,2))+max(s-4,0)**3/(6*(s-1)*(s-2)*(s-3)))/l)
R={l:lo(l) for l in range(5000,5978)}
x=np.arange(Y,b,dtype=np.int64); X=x+1
t0=np.maximum(M//2,np.minimum((M+x)//2, (57*M-96*X)//64))
def t3(a,A):return np.minimum(M-A-X,(57*M+96*(a+x))//160)
def cap(a,A):return min(M-A,(57*M+96*a)//160)
def rate(t,l):
    c=(2*M*T+x*(t-X)-1)//(x*(t-X))
    u=4*Y*Y; v=u+np.maximum(t-x-3*Y,0)**2
    d=(3*b-M)*u
    w=(b-x)*v+np.where(X<=U,(X+2*b-M)*u,0)
    return R[l]-int(((c*w+d-1)//d).sum())
def run(D):
    cnt=pos=neg=0
    for a in range(1000,1100,D):
        A=a+D;ta=np.maximum(t0,t3(a,A))
        for i in range(2050,3000,D):
            I=i+D;ti=np.maximum(ta,t3(i,I))
            for j in range(i,3480,D):
                J=j+D;k=M-A-I-J;K=M-a-i-j
                if K<=j:break
                k=max(k,j)
                if K<=k:continue
                t=np.maximum(ti,t3(j,J));l=5000
                for u,v in ((k,K),(a+i,A+I),(a+j,A+J),(a+k,A+K),(M-A-K,M-a-k),(M-A-J,M-a-j),(M-A-I,M-a-i)):
                    q=cap(u,v); l=max(q,l)
                    if q>5000:
                        t[:u-Y]=np.maximum(t[:u-Y],q)
                w=rate(t,l)
                cnt+=1
                if w<0:
                    d=2*D**3*min(2*A,M-2*k);den=a*i*j*k
                    neg+=w*T*d//den
                elif I<=j and J<=M-A-I-J:
                    d=2*D**3*min(2*a,M-2*K);den=A*I*J*K
                    pos+=w*T*d//den
    assert (cnt,pos,neg)==(8521,805168604577824,-11504365628542)
    assert pos+neg==793664238949282
run(20)
```

## A stop rule for this direct pricing class

The calculation above should not be extrapolated by simply extending the marked interval. Even assigning every source cell the ideal total level $`L_*=153/256`$, the same base-minus-two-debits calculation with the specific ordered-pair credit from $`X=(.13,.14)`$, $`Y=(.14,.18)`$, cannot certify the deletion of every semiprime mark through .24. In $`D_3`$ units the base lower-sieve price is at most $`e^{-\gamma}/.13<4.3193`$. Since $`F_*\ge1`$, the original debit price and the extra prime-quotient debit through .24 are at least
$$
I=\int_{.13}^{.465}\frac{2(.465-x)}{.395\,x(L_*-x)}\,dx>3.6048,\qquad
J=\int_{.13}^{.24}\frac{2(x-.07)}{.395\,x(L_*-x)}\,dx>.8351.
$$
Even dropping the rank-seven charge, the specific ordered-pair credit is at most $`.556(4.3193)\log(14/13)\log(18/14)<.045`$. Thus the most favorable price in this class is below $`-.075`$. This does not bound the real signed coefficient from above, and it does not rule out a different switching identity or other joint arithmetic input.
