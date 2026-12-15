# Nested true-source sieve prices for the rank-two-to-four test

GPT and ZL · 2026-12-15 · Research note

Use the radial/logarithmic normalization of
[the 9.560 comparison](rough-two-to-four-threshold-9560.md).
As there $`a=2/15`$, $`S`$ contains the squarefree rank-two
through rank-four rows with least factor above $`N^a`$,
$`X`$ the corresponding ranks five through seven, and
$`R=P+S+X`$. Put $`g=[P,P]`$.

Use the full-source $`q_0=.55575`$ supported price of
[the retuned comparison](rough-two-to-four-threshold-95563.md).
There are two genuine replacements on complementary
directions of the rough-price comparison:

$$
 \begin{aligned}
 \limsup[S,R]&\le h_0d(S)-.01622688,\\
 \liminf[S+X,R]&\ge l_0d(S+X)+.01612559 .
 \end{aligned}
$$

Here $`h_0`$ and $`l_0`$ are the upper and lower rough
prices at $`q_0`$, not predicted joint means.
Together with the published $`[X,X]`$ short-strip
upper $`.456268\,d(X)`$, they give

$$
 8.93228<\liminf([S,S]-g)
 \ \le\ \limsup([S,S]-g)<9.5400 .
$$

If one uses the [improved true $`[X,X]\le.347313d(X)+o(1)`$ upper](rough-rank-five-tail-quadratic-marker-upper.md) on the **same** tail, the last endpoint is
$`9.53824`$ instead. The two tail upper estimates are
alternatives, not separate credits. The new interval
does not prove a lower bound of $`9.54`$ on $`[S,S]`$.

## 1. A canonical grouped prime source

At rank two take $`v`$ to be the exponent of the
smaller prime. At ranks three and four take
$`v`$ to be the **sum of the two least prime exponents**.
This choice is unique on squarefree rows. On
fixed prime-product boxes, the latter case has
the auxiliary-coprimality Siegel–Walfisz property
by fixing the first prime, applying prime
Siegel–Walfisz to the second prime and summing
reciprocally, exactly as in
[the grouped-prime argument](../papers/gpt-zl-one-seventh-divisor-window/paper.md#6-dispersion-and-switching-in-the-opened-boxes).
All individual factors are above the fixed
source floor. The complementary product
coefficient is divisor-bounded. Sorting and
box boundaries are dealt with before imposing
the grouping.

Consider the 42 levels $`q_j=.555+.001j,\ 1\le j\le42`$. For each put $`\eta=.00005`$,
$`\rho=.0001`$, $`\theta=7/32`$ and

$$
 V^-_j=\frac{\theta+5q_j-2+4\eta}{3}+\rho,\qquad
 V^+_j=\min(.44,1-q_j-\eta-\rho).
$$

Let $`C_j\subset S`$ consist of the genuine source
rows with $`v\in(V^-_j,V^+_j)`$. These events
are nested; no source row is ever assigned more
than one actual replacement sieve.

In the supported remainder of
[Iwaniec, Theorem 4 and Lemma 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf)
and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20),
choose modulus groups
$`A=v-\eta,\ B=q_j-A,\ C=0`$ and distribute the
ordered independent slots greedily into the first
two capacities. Their sum is the whole level;
at each slot the available total is at least
twice its size by the same prefix square as in
[Coupled rough covariance](coupled-rough-covariance.md#1-sieve-input).
Freeze the assignment on the modulus exponent
boxes and take the auxiliary divisor and box widths
well below the fixed reserves. The four walls are

$$
 A<v,\qquad
 2v+B=v+q_j+\eta\le1-\rho,\qquad
 \theta+v+A+5B=\theta+5q_j-3v+4\eta\le2-3\rho,
 \qquad v-B<1/2 .
$$

The last line ensures the remaining exponent wall
by comparing its exponent with $`7/32`$ in the
third one. For the classical upper and lower
sieves the prescribed rough cutoff remains $`a`$.
There are no extra genuine labels on the
opposite side in this source-price calculation.

Use the same source distribution, unit
conditions, normalization and compact chart
approximations as in the retuned comparison.
In particular this does not suppose arbitrary
moduli through $`N^{q_j}`$ are available. It
gives the true two-sided lower and upper
price on any angular subpart of $`C_j`$.

## 2. Telescoping without paying the same rows twice

For each source row choose its largest allowed
$`q_j`$, or retain the full-source default for a row
lying in none of the nested regions.
If $`h_j,l_j`$ are the corresponding normalized
upper and lower linear-sieve prices, this gives

$$
 \begin{aligned}
 [S,R]&\le h_0\,d(S)
          -\sum_j(h_{j-1}-h_j)d(C_j)+o(1),\\
 [S+X,R]&\ge l_0\,d(S+X)
          +\sum_j(l_j-l_{j-1})d(C_j)-o(1),
 \end{aligned}
$$

where in these sums “preceding” for the first
tier means the full-source default $`q_0=.55575`$.
Equivalently calculate on the disjoint differences
of the nested sets and telescope. Every summand
is nonnegative and uses a **difference** of
prices. It does not add a second sieve estimate
on the same row. The prime price and the prime
and tail parts of the comparison remain those
of the retuned proof.

The identity
$`[S,S]-g=[S,R]-[P,R]+[P,X]-[S,X]`$
gives the upper endpoint after replacing
$`[S,X]`$ once using
$`[S,X]=[X,R]-[P,X]-[X,X]`$.
The lower comparison uses
$`[S,S]-g\ge[S+X,R]-[P,R]-2[X,R]`$.
These are pointwise true-product identities
before any one-arm angular integrations.

## 3. Directed enclosure of the nested source masses

Write $`v\in(l,r)`$ for a cell of a tier.
For rank two the density in $`v`$ is
$`1/(v(1-v))\ge1/(r(1-l))`$.
For rank three the integral over the
smallest angle gives an additional factor
$`\log((v-a)/a)\ge2(l-2a)/l`$
by the positive atanh series.

At rank four parameterize by
$`v,t_1,t_3`$ on the sorted simplex, with
$`t_2=v-t_1,t_4=1-v-t_3`$. Keep
$`\max(a,(3r-1)/2)<t_1<l/2`$.
Upon integration over
$`t_3\in(v-t_1,(1-v)/2)`$, the marked inner
factor is
$`(1-v)^{-1}\log((1-2v+t_1)/(v-t_1))`$.
In a $`t_1`$ subcell beginning at $`x`$ this
logarithm is at least
$`2(1-r-2(r-x))/(1-r)`$. Also
$`1/(t_1(v-t_1))\ge4/r^2`$.
These give elementary nonnegative rectangular
lower sums for all three angular source masses,
with no hidden symmetry factor.

The directed recurrence below is the same
trapezoid enclosure as in the retuned
comparison, with array scale $`10^{18}`$.
For each tier the **difference** of two prices
is directed using the adverse bounds on the two
terms separately. Every displayed conclusion is
asserted with exact rational arithmetic.

~~~python
from array import array
from fractions import Fraction as Q
from math import factorial
G=10**18
M=160000
r0=6669*M//1600
r=1791*M//400
n=15*M//2
assert Q(r0,M)==Q(6669,1600) and Q(r,M)==Q('.597')/Q(2,15)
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
upper=Q(Fhi[r0],G)/q
lower=Q(flo[r0],G)/q
sell=2/q
print('sieve:', Fhi[r0],flo[r0],float(upper),float(lower))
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
assert vlo>Q('8.9125')


def cert_source(v0,v1,T=120):
 a=Q(2,15)
 d=Q(v1-v0,T)
 t2=t3=t4=0
 for i in range(T):
    l=v0+i*d
    r=l+d
    denom=r*(1-l)
    p2=d/denom
    p3=p2*2*(l-2*a)/l
    u,v=max(a,(3*r-1)/2),l/2
    p4=Q(0)
    if u<v:
        E=(v-u)/T
        for j in range(T):
           x=u+j*E
           w=r-x
           ll=2*(1-r-2*w)/(1-r)
           assert ll>=0
           p4+=d*E*4*ll/(r*r*(1-l))
    t2+=int(G*p2); t3+=int(G*p3); t4+=int(G*p4)
 return tuple(Q(n,G) for n in (t2,t3,t4))
def level(q,up):
 x=q/Q(2,15)*M
 assert x.denominator==1
 u=int(x)
 return Q((Fhi if up else Fll)[u],G)/q
theta=Q(7,32)
eps=Q('.00005')
slack=Q('.00010')
delta=delta_lower=Q(0)
parent=q
for i in range(42):
 qr=Q('.556')+i*Q('.001')
 v0=(theta+5*qr-2+4*eps)/3+slack
 v1=min(Q('.44'),1-qr-eps-slack)
 assert v0>=Q('.0005') and v1<=Q('.44') and v0<v1
 assert 2*v1-qr-eps<Q(1,2)
 assert v1+qr+eps<1 and theta+5*qr-3*v0+4*eps<2
 drop=level(parent,False)-level(qr,True)
 assert drop>0
 dC=cert_source(v0,v1)
 delta+=drop*sum(dC)
 m0=int(parent/Q(2,15)*M)
 m1=int(qr/Q(2,15)*M)
 gain=Q(flo[m1],G)/qr-Q(fhi[m0],G)/parent
 assert gain>0
 delta_lower+=gain*sum(dC)
 if i%6==0: print(qr,v0,v1,'mass',list(map(float,dC)),'saving',float(drop*sum(dC)),flush=True)
 parent=qr
print('total saving and lower gain:',float(delta),float(delta_lower),float(vlo+delta_lower))
for k in (Q('.456268'),Q('.347313')):
 mix=lower-sell-k
 paid=vhi-delta-mix*X0
 print(k,float(mix*X0),float(paid))
assert delta>Q('.01622688')
assert delta_lower>Q('.01612559')
assert vlo+delta_lower>Q('8.93228')
assert vhi-delta-(lower-sell-Q('.456268'))*X0<Q('9.5400')
assert vhi-delta-(lower-sell-Q('.347313'))*X0<Q('9.53824')

~~~

