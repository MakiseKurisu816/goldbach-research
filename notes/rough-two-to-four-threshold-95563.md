# A 9.5563 threshold from a retuned supported sieve

GPT and ZL · 2026-12-15 · Research note

Use the radial/logarithmic bracket of [the 9.560 comparison](rough-two-to-four-threshold-9560.md),
with the same symmetric nonnegative compact radial weight, squarefree rough cutoff $`a=2/15`$, sets $`P,R,S,X`$ and $`g=[P,P]`$ of
[the unweighted comparison](goldbach-unweighted-rough-two-to-four-test.md),
with $`R=P+U`$, $`U=S+X`$. Then the following is a genuine same-target
comparison:

$$
 8.9161<\liminf([S,S]-g)
 \ \le\ \limsup([S,S]-g)<9.5563,\qquad \liminf[S,X]>.00153 .
$$

The limits are through even targets. In particular a bound
$`\liminf[S,S]\ge9.5563`$ would now suffice for a positive $`\liminf g`$.
Neither the new comparison nor the directed arithmetic of the one-arm
masses supplies that bound. There is no assertion of independent
angular data on the reflected line.

## Supported level, with all source ranks accounted for

Use the same inputs and variable separation as
[Coupled rough covariance, Section 1](coupled-rough-covariance.md#1-sieve-input):
Iwaniec's bilinear form of the remainder for the linear sieve,
Theorem 4 and Lemma 1, with $`R_{\rm Iwaniec}=1`$ and no optional
pair restrictions; and
[Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20).
Here the tuned total level exponent is $`q=.55575`$.
The upper sieve cutoffs needed below are $`a=2/15`$ and
$`q/3=.18525`$, the lower cutoff is $`a`$. Thus the first sieve-prime
exponent is always at most .18525.

In the notation of the cited repository proof, the independent
decreasing moduli slots $`s_i`$ satisfy
$`\sum_{j<i}s_j+2s_i\le q`$ on each remainder box. As there,
one pays the small auxiliary divisor through a separately chosen
tiny exponent, and refines all boxes within strict inequalities.
In Lichtman's order use outside capacities $`(A_1,A_2,A_3)`$
for the three modulus legs. With a genuine or expanded
Siegel–Walfisz slot of exponent $`v\in[.0005,.44]`$, take

$$
 \alpha=v-.00001,\qquad h_0=.11154 .
$$

If the full list has sum less than $`h_0`$, take capacities
$`(0,0,h_0)`$ for $`v\le1/3`$ and $`(h_0,0,0)`$ otherwise.
The four conditions of Proposition 5.2 hold strictly:
$`2v+A_2+2A_3\le.88975`$ in the first case or $`\le.88`$
in the second, and the remaining inequalities have fixed
slack by the same displayed capacities.

Otherwise let $`h`$ be the first prefix sum at least $`h_0`$.
It is less than $`2h_0=.22308`$: if the first slot itself
crosses, it is at most .18525; otherwise every earlier slot
and the crossing slot are below $`h_0`$. Put
$`r=q-\alpha-h`$. If $`r\ge0`$, assign the prefix to leg two
and the remainder greedily into legs one and three of
capacities $`\alpha,r`$. When processing a slot, the sum
of the two free capacities is at least twice its size by
the prefix square, so one fits. In the order of Proposition
5.2 the exponent inequalities are explicitly

$$
\begin{aligned}
 A_1&=\alpha<v,\\
 2v+A_2+2A_3&=2q-h+.00002\le .99998,\\
 7/32+v+A_1+5A_2+2A_3&=7/32+2q+3h+.00001<1.99950,\\
 v+A_3-A_2&=q+.00001-2h<.333 .
\end{aligned}
$$

The final inequality, which is stronger than
$`v+A_3-A_2\le1/2`$, gives the fourth spectral wall:
the additional exponent there is
$`2(7/32)(v+A_3-A_2)`$ instead of the $`7/32`$ in the third wall.
If $`r<0`$, put the entire list greedily into capacities
$`(\alpha,q-\alpha,0)`$. The prefix-square argument is
identical. Now $`q-\alpha<h<.22308`$,
$`2v+(q-\alpha)=v+q+.00001\le.99576`$,
and the third wall is bounded by
$`7/32+2q+3(q-\alpha)+.00001<1.99950`$.
For the fourth wall $`v-(q-\alpha)<.44<1/2`$.
All walls have room for the small auxiliary divisor and
box widths, chosen smaller than the displayed reserves.
This is a uniform level for the supported remainders,
not distribution for arbitrary moduli through $`N^q`$.

The distribution justification for each source is as follows.

* Every squarefree source of rank $`k\ge3`$ has a genuine
  prime of exponent $`v\le1/3`$, in fact $`v\le1/k`$;
  its floor is $`a`$. Choose a genuine short prime chart
  and use its auxiliary Siegel–Walfisz property with the
  remainder of the product as the divisor-bounded coefficient.
  Thus all ranks three through seven, including the balanced
  rank-four region and every rank of $`X`$, fall inward from
  the strict walls above. There is no requirement of an
  exponent above one third.
* A genuine semiprime with smaller factor at or below .44
  uses that factor; again $`v\ge a`$. No large short-slot
  hypothesis is imposed in the thin region near $`a`$.
* The remaining source modes are a central prime and a
  semiprime whose two prime factors both exceed $`N^{.44}`$.
  Apply the simultaneous order-three Heath–Brown expansion
  on the original prime lengths, exactly as in the cited
  Section 1. In polynomial-sized dyadic slots one imposes
  the same auxiliary roughness
  $`\exp((1+o(1))L/(\log L)^3)`$.
  A slot in $`[.0005,.33334]`$ supplies the preceding
  short-variable grouping. Auxiliary Siegel–Walfisz for
  the resulting rough $`1,\log,\mu`$ slots follows by
  convolution with smooth divisors and the usual
  Siegel–Walfisz estimates, as detailed there.
  Without a middle slot each original prime group has
  a long slot, because at most six remaining short slots
  cannot account for a source exponent above .44.
  There are at most two long slots; all are free, and
  the product of the short slots lies below
  $`N^{.005+o(1)}`$. Remove roughness of the long free
  slot or pair by the same upper and lower Bonferroni
  sums **before** restoring any signs. The one-slot
  rounding is divisor-bounded and the two-slot
  completion with the reduced coprime mean costs
  $`d^{1/2+o(1)}`$ per modulus $`d`$ by the Weil bound.
  The error retains its explicit power room:
  $`.005+1.5q<.839`$. The reciprocal roughness and
  proper-power errors in the cited argument are unchanged.
  Thus the balanced semiprime/prime exception does not
  use a presumed genuine short prime.

In all cases split compact angular weights into fixed boxes
and then refine the outer and inner approximations. Boundary
strips in the individual Heath–Brown prime-length groups
are removed before summing logarithmic dyads, as in
[the cited proof](coupled-rough-covariance.md#prime-and-nearly-balanced-semiprime-sources).
Squareful rough rows, nonunit rough rows and shared prime
factors in the reduced mean have power savings because the
genuine source floor is positive. This completes the check
for all $`W=P,S,U,X`$, in both half-line orientations.

## Exact comparison and directed constants

Let $`F_*,f_*`$ be the normalized linear sieve numerators
$`sF_{\rm lin}(s)e^{-\gamma}`$ and
$`sf_{\rm lin}(s)e^{-\gamma}`$. Put

$$
 l=\frac{f_*(q/a)}q,\qquad h=\frac{F_*(q/a)}q,\qquad
 c=\frac2q.
$$

The levels just checked give
$`l\,d(W)-o(1)\le[W,R]\le h\,d(W)+o(1)`$.
Keeping $`X`$ as the genuine source and sifting its prime
partner through exponent $`q/3`$ gives
$`[P,X]\le c\,d(X)+o(1)`$. No source rough cutoff changes in
this latter calculation; only the test on the opposite prime
arm changes. The normalized binary Mertens factor and the
remaining squarefree/unit errors are as in the original
unweighted comparison. The algebra is unchanged:

$$
 [S,S]-g\le h\,d(S)+c\,d(X)-l+o(1),\qquad
 [S,S]-g\ge l\,d(U)-h-2h\,d(X)+o(1).
$$

The exact upper identity is $`[S,S]-g=[S,R]-[P,R]+[P,X]-[S,X]`$. Use $`[S,X]=[X,R]-[P,X]-[X,X]`$ with the already proved $`[X,X]\le .456268d(X)+o(1)`$ in the [9.560 result](rough-two-to-four-threshold-9560.md#actual-mixed-rank-gain). This yields $`[S,X]\ge(l-c-.456268)d(X)-o(1)`$. For the lower side pay at most $`2[X,R]`$ for removing the high ranks. Thus the interval follows without adding any marked receipt
already used in the same difference.

The following directed replay uses the recurrence in
[the original comparison](goldbach-unweighted-rough-two-to-four-test.md#directed-angular-calculation)
for each angular rank. For $`F_*,f_*`$ it uses the standard
numerator delay equations and the endpoint rule with
trapezoid enclosure. On each open unit interval,
for either numerator $`A`$, $`0\le A(s)\le2s`$ and
$`|A^{(j)}(s)|\le2j!`$ for $`1\le j\le3`$.
This follows by differentiating the other numerator
divided by its delayed argument $`s-1\ge1`$, starting
from the constant initial intervals. Thus the delayed
quotient has second derivative bounded by 12 on each
mesh cell, and the integral error is at most $`M^{-3}`$.
The arrays round every term outward.

~~~python
from array import array
from fractions import Fraction as Q
from math import factorial
G=10**18
M=160000
r=6669*M//1600
n=15*M//2
assert Q(r,M)==Q(6669,1600)
err=(G+M**3-1)//M**3
def step(v,A,i,up):
    j=i-1-M
    nu=A[j]*(j+1)+A[j+1]*j
    de=2*j*(j+1)
    return v+((nu+de-1)//de+err if up else nu//de-err)
Fhi=array('Q',[2*G])*(3*M+1)
flo=array('Q',[0])*(2*M+1)
Fll=array('Q',[2*G])*(3*M+1)
fhi=array('Q',[0])*(2*M+1)
for i in range(2*M+1,r+1):
    if i>3*M:
        Fhi.append(step(Fhi[-1],fhi,i,True))
        Fll.append(step(Fll[-1],flo,i,False))
    fhi.append(step(fhi[-1],Fhi,i,True))
    flo.append(step(flo[-1],Fll,i,False))
q=Q('.55575')
upper=Q(Fhi[-1],G)/q
lower=Q(flo[-1],G)/q
sell=2/q
print('sieve:', Fhi[-1],flo[-1],float(upper),float(lower))
assert upper<Q('4.273347') and lower>Q('4.149437')
def ang(v,up):
    y=array('Q',[0])*(2*M+1)
    for i in range(2*M,n):
        t=(v[i+1-M]+i-M-1)//(i-M) if up else v[i-M]//(i+1-M)
        y.append(y[-1]+t)
    return y
L=H=array('Q',[0])*M+array('Q',[G])*(n-M+1)
s0=s1=x0=x1=0
for k in range(2,8):
    L=ang(L,False)
    H=ang(H,True)
    if k<=4:
        s0+=L[-1]
        s1+=H[-1]
    else:
        x0+=L[-1]
        x1+=H[-1]
S0,S1,X0,X1=(Q(u,G) for u in (s0,s1,x0,x1))
vhi=upper*S1+sell*X1-lower
vlo=lower*(S0+X0)-upper-2*upper*X1
print('angular:', s0,s1,x0,x1)
print('endpoints:',float(vlo),float(vhi))
assert S0*S0>Q('10.2067')
assert vhi<Q('9.558')
assert vlo>Q('8.9161')

mix=lower-sell-Q('.456268')
paid=vhi-mix*X0
print("j, receipt, paid:",float(mix),float(mix*X0),float(paid))
assert mix*X0>Q('.00153')
assert paid<Q('9.5563')
~~~

