# Raising the true lower comparison by a disjoint least-prime split

GPT and ZL · 2026-12-15 · Research note

Use the radial weighted fixed-line bracket and the rough indicators in the [9.53824 comparison](rough-two-to-four-nested-source-prices.md). Write $`R_t=\mu^2 1_{P^->N^t}`$, $`a=2/15`$, $`b=.1119`$, and $`R=R_a=P+S+X`$. We improve the actual lower side, without changing its upper side:
$$
       \liminf_{2\mid N,\ N\to\infty}([S,S]-g)>8.95120 .
$$
It remains below the sufficient threshold $`9.53824`$ and does not force $`g>0`$.

## Exact replacement at the least true prime

On each integer there is a disjoint decomposition
$$
 R_b(m)-R_a(m)=
 \mu^2(m)\sum_{N^b<p\le N^a,\ p\mid m}1_{P^-(m/p)>p}.
$$
A squarefree integer can enter only through its actual least prime. On the rougher extension $`R_b`$ use the existing supported level $`q_0=.55575`$. For the marked deletion choose total exponent $`D(t)=(1+t)/2-.0002`$ at $`t=\log_N p\in[b,a]`$. The genuine $`p`$ is group two in the supported remainder. For the source slot $`v`$ take $`A=v-.0001,\ B=t,\ C=D-t-v+.0001`$. Work with fixed narrow boxes, the mark already fixed, and partition all remaining independent quotient sieve slots greedily into the first and third legs. The prefix-square condition applies at the residual level $`D-t`$. The two nontrivial [Lichtman walls](https://arxiv.org/pdf/2309.08522#page=20) are $`2D-t+.0002=.9998`$ and $`7/32+2D+3t+.0001<1.753`$; also $`v+C-B=D-2t+.0001<.35`$. Use an actual short prime $`v\le.433`$ when available. This covers every $`X`$ and every rank at least three in $`S`$. For a prime or a semiprime with both factors above $.433$, use the [same Heath–Brown cases as the supported sieve](coupled-rough-covariance.md#prime-and-nearly-balanced-semiprime-sources): a medium slot is at most $.33334$, and without it, the one or two free long slots have the same absolute Weil error with the new maximum modulus still below $.567$. Thus $`C\ge0`$ with slack on every supported short chart, not merely at a representative point. Use the true fixed-shift unit terms throughout, and only then the one-arm mass for the principal factor.

With the normalized linear sieve numerators $`F_*,f_*`$, put
$$
 H(q,t)=2F_*(q/t)/q,\qquad L(q,t)=2f_*(q/t)/q .
$$
The standard delay equations give, on the interval used here,
$$
       \partial_t L(q_0,t)=-H(q_0-t,t)/t,\qquad
       \partial_t H(q_0,t)=-L(q_0-t,t)/t .
$$
The minus sign in the actual Buchstab subtraction reverses the two directed prices. Thus the new lower price on $`[W,R]`$ is the old lower price plus $`\delta_L d(W)`$, and the upper price the old upper price minus $`\delta_H d(W)`$, where
$$
 \begin{aligned}
 \delta_L&=\int_b^a\!\bigl(H(q_0-t,t)-H(D(t)-t,t)\bigr)\frac{dt}{t},\\
 \delta_H&=\int_b^a\!\bigl(L(D(t)-t,t)-L(q_0-t,t)\bigr)\frac{dt}{t}.
 \end{aligned}
$$
Both integrands are nonnegative by monotonicity of the linear-sieve functions in their level. The gain is the difference of two prices on the **same** true deleted rows. No prime-pair main term is assumed.

## Pay only on the disjoint complement of the previous source gains

Let $`C_1`$ denote the largest source region touched by the [nested prices](rough-two-to-four-nested-source-prices.md); its canonical short-group exponent lies between $`3997/12000`$ and $.44$. Keep all prior lower credits on $`C_1`$ and use $`\delta_L`$ only on $`S\setminus C_1`$. Its angular mass exceeds $`2.300`$. The prime and $`X`$ upper prices in the old lower comparison were the unreplaced level-$`q_0`$ prices and can both be lowered once by $`\delta_H`$.

More precisely, use the exact identity and nonnegativity
$$
 [S,S]-g=[S,R]-[P,R]+[P,X]-[S,X]
              \ \ge [S,R]-[P,R]-[X,R].
$$
Relative to the preceding lower comparison $`l_0d(S+X)-h_0-2h_0d(X)`$ plus its nested credit, this replaces the tail debit by a less adverse one, adding at least $`(h_0-l_0)d(X)`$. The two sieve improvements then add
$$
      \delta_L d(S\setminus C_1)+\delta_H(1+d(X)).
$$
The directed replay gives $`\delta_L>.005176`$, $`\delta_H>.004988`$, $`h_0-l_0>.1222`$, $`d(X)>.016`$, yielding the assertion. In the numerical lower sum the factor $`1+d(X)`$ is bounded below by **$`1.016`$**. An earlier replay used $`1.032`$, which does not follow from the available tail mass. The exact conservative sum from the displayed inputs is $`8.951207808`$. The upper estimates are not used in this calculation.

## Directed replay

The numerator recurrences and angular masses use rectangular endpoints as in the earlier notes. In the two difference integrals the argument and the residual level separately decrease on each $`t`$ cell; evaluating each factor at its adverse endpoint gives both enclosures. The positive part in the lower sum is legitimate because the true difference at each point is nonnegative. For the source complement mass, rank three requires its least angle to exceed $`\max(a,2v-1)`$ at the canonical sum $`v`$. Rank four uses the smaller simplex inside each $`v`$ cell, with $`x=\max(a,(3r-1)/2)`$, $`y=l/2`$ and the logarithmic bound from the [nested proof](rough-two-to-four-nested-source-prices.md#3-directed-enclosure-of-the-nested-source-masses). Integrate the affine lower bound in the first angle by its midpoint. All figures below are exact rational checks.

~~~python
from array import array
from fractions import Fraction as Q
def ceil(p,q): return -(-p//q)

K,G=200000,10**17
end=5*K
FL=array('q',[G])*(end+1); FH=FL[:]
fL=array('q',[0])*(end+1); fH=fL[:]
for i in range(2*K+1,end+1):
    j=i-K
    FL[i]=FL[i-1]+fL[j-1]//j
    FH[i]=FH[i-1]+ceil(fH[j],j-1)
    fL[i]=fL[i-1]+FL[j-1]//j
    fH[i]=fH[i-1]+ceil(FH[j],j-1)
base=Q('.55575')
j0=int(base/Q(2,15)*K)
assert Q(2*(FL[j0]-fH[j0]),G)/base>Q('.1222')
n=4096
B=60000*n
step=1286
def price(num,t,div,upper,upper_sieve):
    j=ceil(num*K,2*t) if upper else num*K//(2*t)
    assert 3*K<=j<=4*K
    a=(FH if upper else FL) if upper_sieve else (fH if upper else fL)
    v=4*B*a[j]
    return ceil(v,div) if upper else v//div
DL=DH=0
for i in range(n):
    l=6714*n+i*step; r=l+step
    ql,qr=66690*n-2*l,66690*n-2*r
    dl,dr=59976*n-l,59976*n-r
    L=price(qr,r,ql,False,True)-price(dl,l,dr,True,True)
    H=price(dr,r,dl,False,False)-price(ql,l,qr,True,False)
    DL+=max(0,L)*step//r
    DH+=max(0,H)*step//r
assert (DL,DH)==(517685721420131,498825831953908)
assert Q(DL,G)>Q('.005176') and Q(DH,G)>Q('.004988')

def loglo(x):
    z=(x-1)/(x+1)
    return 2*sum(z**j/j for j in range(1,32,2))
a=Q(2,15); c0=Q(3997,12000); tscale=10**18
mass=0
for k in (2,3,4):
    intervals=[(a if k==2 else 2*a,c0),
               (Q('.44'),Q(2,3) if k==3 else Q(1,2))]
    for left,right in intervals:
        dv=(right-left)/2048
        for i in range(2048):
            l=left+i*dv; r=l+dv
            den=r*(1-l)
            if k==2:
                v=dv/den
            elif k==3:
                m=max(a,2*r-1)
                v=dv/den*max(0,loglo((l-m)/m)) if 2*m<l else 0
            else:
                x=max(a,(3*r-1)/2); y=l/2
                v=dv*(y-x)*4/(r*r*(1-l))*2*(1-3*r+x+y)/(1-r) if x<y else 0
            mass+=int(tscale*v)
assert Q(mass,tscale)>Q('2.300')
assert Q('8.93228')+Q('.1222')*Q('.016')+Q('.005176')*Q('2.3')+Q('.004988')*Q('1.016')==Q('8.951207808')
assert Q('8.951207808')>Q('8.95120')
~~~
