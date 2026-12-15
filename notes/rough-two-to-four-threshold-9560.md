# A 9.560 sufficient threshold and a positive mixed-rank receipt

GPT and ZL · 2026-12-15 · Research note

We sharpen the [two-to-four-factor test](goldbach-unweighted-rough-two-to-four-test.md) in the radial normalization of the [coupled rough covariance theorem](coupled-rough-covariance.md). Fix a nonzero smooth nonnegative symmetric radial weight supported inside $(0,1)$. With the normalized bracket of that theorem let $`g=[P,P]`$ and
$$
 a=2/15,\quad R=\mu^2 1_{\{P^->N^a\}},\quad
 S=R1_{\{2\le\omega\le4\}},\qquad X=R1_{\{5\le\omega\le7\}} .
$$
While the bracket has the common radial and logarithmic normalization, both indicator tests have **no angular weights**. We prove, uniformly for sufficiently large even targets,
$$
 [S,X]>.00144,\qquad
       [S,S]-g<9.559878 .
 \tag{1}
$$
In this normalization a genuine lower bound $`\liminf_{2\mid N}[S,S]\ge9.560`$ would imply $`\liminf g\ge.000122`$. We do not prove that lower bound. The reference $`d(S)^2>10.2067`$ still describes angular marginals, not the joint count.

## Supported modulus groups, not an arbitrary level

Use exactly the supported $`q=.555`$ distribution transfer of [coupled rough covariance, §1](coupled-rough-covariance.md#1-sieve-input). Its sieve prime cap is $`.185`$, so increasing the source and rough-test floor from $`1/8.213`$ to $`2/15`$ preserves that cap. For genuine product sources select a true prime angle $`v\le.44`$ as there; every product of three or more factors qualifies, and the remaining nearly balanced semiprimes and prime source use the same explicitly treated Heath–Brown cases. The disjoint unit and same-prime exclusions and the supported factorization are unchanged. For the upper test $`[P,X]`$ retain the entire $`X`$ sequence and keep the prime-complement sieve at cutoff $`.185`$ as in that proof, giving ratio $`.555/.185=3`$. In particular this step does not replace the indicator of $`X`$ by a product of densities.

Use $`d`$ for the repository's one-arm angular mass and $`b=d(S),\ x=d(X)`$. In terms of its normalized linear sieve functions $`F_*,f_*`$, set
$$
 l=(2/q)f_*(q/a),\qquad u=(2/q)F_*(q/a),\qquad c=2/q.
$$
The cited transfer gives $`[X,R]\ge lx-o(1)`$, $`[S,R]\le ub+o(1)`$, $`[P,R]\ge l-o(1)`$, and $`[P,X]\le cx+o(1)`$. Squareful rough elements can be removed from either test at cost $`o(1)`$.

## Actual mixed-rank gain

For a true squarefree $`X`$ row each factor angle is at least $`a`$ and there are at least five factors. With $`w=.454`$,
$$
  \sum_{i<j}(w-t_i-t_j)_+
      \ge {k\choose2}w-(k-1)\ge .54,\qquad 5\le k\le7 .
$$
Here the base of the factor angles is $`N`$, so their sum is at most one. Retain the entire true $`X`$ on the source side and mark the pair on the other side. The [same short-strip method](coupled-rough-covariance.md#2-the-joint-tail) uses total level $`D(s)=.56`$ for $`s=t_i+t_j\le.34`$ and $`.4999`$ otherwise. To check the short strip at the present floor, take a source prime slot $`a\le v\le.2`$ (every $`X`$ row has one), put the larger marked prime angle $`z\in[a,.34-a]`$ in group two, and use capacities $`v-.0001,.56-z-v+.0001`$ for groups one and three. The two nontrivial distribution walls have left sides at most $.986867$ and $1.958951$, since they reduce to $`1.1202-z`$ and $`1.33885+3z`$. The fourth condition follows from $`.5601-2z<1/2`$. The list of remaining independent sieve slots has the same prefix square condition and the same greedy partition as in the cited short-strip method; $`z+2t_i\le1.5s\le.51`$. For $`s>.34`$ ordinary compact product BV below the square root suffices.

Upper-sieve the quotient with cutoff $`\min(a,(D(s)-s)/2)`$. In either interval the sieve parameter is at most 3 and at least 2, and its price is $`2/(D(s)-s)`$ after conditioning on the actual prime pair. The unordered marker integration at fixed sum gives $`\log((s-a)/a)/s`$. Hence
$$
 [X,X]\le k_X x+o(1),\qquad
 k_X=\frac{2}{.54}\int_{2a}^{w}
              \frac{(w-s)\log((s-a)/a)}{s(D(s)-s)}\,ds
       <.456268 .
$$
The exact identity $`[S,X]=[X,R]-[P,X]-[X,X]`$ gives the first claim in (1) with $`j=l-c-k_X`$. The other exact identity
$$
       [S,S]-g=[S,R]-[P,R]+[P,X]-[S,X]
$$
then gives the upper comparison $`ub-l+cx-jx+o(1)`$. The mixed gain is counted once, not added to a bound that already used the same marked rows.

## Directed integer replay

The finite-product angular recurrence is the one in the original two-to-four test. The sieve functions satisfy $!F_*=1+If_*,\ f_*=IF_*!,\ Ih(s)=\int_1^{s-1} h(v)\,dv/v!$ for $`s\ge2`$, with the corresponding initial constants below 2. Increasing functions with the decreasing reciprocal kernel give the two rectangular enclosures below. For the price integral each multiplicative factor is evaluated at its adverse endpoint. The log uses 50 positive odd powers of the atanh variable, here always at most $`1/2`$; the tail and directed rounding fit within 256 units at the indicated scale.

~~~python
from fractions import Fraction as Q
from array import array
def ceil(p,q): return -(-p//q)

K,G=200000,10**16
s=15*K//2
end=333*K//80 # (.555)/(2/15) = 333/80
F0=array('q',[G])*(end+1)
F1=array('q',[G])*(end+1)
f0=array('q',[0])*(end+1)
f1=array('q',[0])*(end+1)
for i in range(2*K+1,end+1):
    k=i-K
    f0[i]=f0[i-1]+F0[k-1]//k
    f1[i]=f1[i-1]+ceil(F1[k],k-1)
    F0[i]=F0[i-1]+f0[k-1]//k
    F1[i]=F1[i-1]+ceil(f1[k],k-1)
lo=hi=array('q',[0])*K+array('q',[G])*(s-K+1)
b0=b1=x0=x1=0
for rank in range(2,8):
    a0=array('q',[0])*(s+1); a1=array('q',[0])*(s+1)
    for i in range(2*K,s):
        a0[i+1]=a0[i]+lo[i-K]//(i+1-K)
        a1[i+1]=a1[i]+ceil(hi[i+1-K],i-K)
    lo,hi=a0,a1
    if rank<=4: b0+=lo[s]; b1+=hi[s]
    else: x0+=lo[s]; x1+=hi[s]
assert (f0[end],F1[end],b0,b1,x0,x1)==(
    11514670979782696,11858549899431833,
    31948379015980541,31948528204464089,
    161005111549075,161010328939639)

M,G1,n=30_000_000,10**18,40000
a,w=2*M//15,13_620_000
def log_hi(p,q):
    assert q<=p<=3*q
    u,v=p-q,p+q; y=2*G1*u//v; acc=0
    for i in range(50):
        acc+=y//(2*i+1)
        y=y*u*u//(v*v)
    return acc+256
I=0
for l,r,D in ((2*a,10_200_000,16_800_000),
              (10_200_000,w,14_997_000)):
    for i in range(n):
        u=l*n+i*(r-l); v=u+r-l
        I+=ceil((w*n-u)*log_hi(v-a*n,a*n)*(r-l),u*(D*n-v))
assert I==123192245464508744
assert 2*Q(I,G1)/Q('.54')<Q('.456268')
c=2/Q('.555')
l=c*Q(f0[end],G); u=c*Q(F1[end],G)
j=l-c-Q('.456268')
assert j*Q(x0,G)>Q('.00144')
assert u*Q(b1,G)-l+c*Q(x1,G)-j*Q(x0,G)<Q('9.559878')
~~~
