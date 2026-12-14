# The completed marked contribution is negative, including after a true outside-slot pairing

Use [CB, the Boolean composite-band note](boolean-composite-band.md), [FB](full-low-arm-marked-band.md) and [JM](two-cap-joint-mirror-completion.md). One must not use CB's positive low-band amount as a reserve without accounting for the same marked divisors on the rest of the left arm. This note calculates that continuation in the **same calibrated comparison**. Sections 1–3 do not need the additional sieve estimate of §4.

## 1. What is being added on the high side?

Keep $`N`$ even, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full binary singular series, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`J_-=\{m\in J:m<N/2\}`$, $`[f,g]=\sum_{m\in J}f(m)g(N-m)`$. Write $`P`$ for primes, $`h=P+S_B`$ including the squarefree semiprimes with both primes above B. Take $`\sigma=10^{-9}`$, $`0<\eta<\sigma/2`$, $`\delta=\eta^{.999}`$, $`D=B/N^\delta`$. All limits are $`N\to\infty`$ first through even integers and then $`\eta\downarrow0`$. Let

~~~math
    R_\alpha(m)=\mu^2(m)1_{P^-m>N^\alpha},\qquad
    M_{\alpha,D}^j(m)=R_\alpha(m)\sum_{d\mid m,\ d\le D}\mu(d)J_j(d).
~~~
The full $`M_{\alpha,D}`$ has no marking constraint.

Recall the 14 disjoint intervals in the variable $`1000\log_N q`$:

~~~math
 X_r=(28/r,32/r],\ r=1,\ldots,8;\qquad
 Y_r=(74/r,80/r],\ r=1,2,3,4,6,9.
~~~
$`J_{\rm c}(d)`$ requires some $`X_r`$ with at least r distinct prime factors of d and some $`Y_s`$ with at least s such factors. Use $`J_*(d)`$ for the two single-prime tests at index 1 only. Both selections are Boolean, and $`J_j(1)=0`$. All columns below vanish off $`J_-`$.

Apply JM §1's mixed tests to the whole left arm, first on each actual gap branch. They give

~~~math
 \frac{g(N)}{2H}\simeq
             \frac{[1_{J_-}(h-M_{\eta,D}),P]}{H}.                  \tag{1}
~~~
Here $`g`$ counts ordered prime pairs and $`\simeq`$ denotes an absolute limsup error $`O_k(\eta^k)`$ for every fixed k. This uses the **complete** two-cap comparison: the two nonnegative arms have signed difference $`A_L-B_L=M_{\eta,D}-h`$ on $`J_-`$ and $`\sum A_L A_R/H\simeq-[A_L,P]/H`$ by the actual prefix tests. Restricting those tests to either left least-prime band is legitimate by FB §1. We do not condition the mixed zero test on any right marks.

Set

~~~math
 K_j^{\rm lo}=1_{J_-}(M_{\sigma,D}^j-M_{\eta,D}^j),\qquad
 K_j^{\rm hi}=-1_{J_-}M_{\sigma,D}^j,\qquad
 K_j^{\rm all}=K_j^{\rm lo}+K_j^{\rm hi}=-1_{J_-}M_{\eta,D}^j .      \tag{2}
~~~
The first summand is **exactly** CB's $`K_j`$ on $`N^\eta<P^-m\le N^\sigma`$, since $`p=P^-m`$ there cannot alter $`J_j`$. The second summand uses the **complete** marked divisor prefix on $`P^-m>N^\sigma`$, not the same least-prime boundary sum. In fact the true expansion on such a squarefree m is

~~~math
 -M_{\sigma,D}^j(m)=
 -\sum_{\substack{d\mid m/p\\ D/p<d\le D}}\mu(d)J_j(d)
 +\sum_{\substack{d\mid m/p\\d\le D/p}}\mu(d)(J_j(pd)-J_j(d)).        \tag{3}
~~~
The second sum cannot be assumed to vanish when p itself can activate a slot.

The exact uncharged column in (1) is

~~~math
 \begin{aligned}
 \mathcal R_j(m)&=1_{J_-}(m)
 \left(h(m)-R_\eta(m)
   -R_\eta(m)\!\!\sum_{\substack{1<d\mid m,\ d\le D\\J_j(d)=0}}\mu(d)\right),\\
             \frac{g(N)}{2H}&\simeq
                  \frac{[K_j^{\rm all},P]+[\mathcal R_j,P]}H .       \tag{4}
 \end{aligned}
~~~
Thus the unit has been charged once. On prime and $`S_B`$ rows $`h-R_\eta=0`$ and there are no nontrivial prefix divisors, while on any other squarefree rough row the unit contributes $`-1`$. Many mixed-slot composite divisors still go into the unmarked sum. Neither its sign nor a lower bound strong enough for positivity follows from what comes next.

## 2. Passing the small endpoint to zero

Write $`F_j`$ for the signed density of CB (5). For either j the actual fixed-target estimate FB (5) at the **shrinking** endpoint $`\alpha=\eta`$, followed by the harmonic prefix calculation CB §3, gives

~~~math
 \frac{[K_j^{\rm all},P]}H=
 -e^{-\gamma_E}1000\int_0^\infty
       \varrho(u)F_j(500-1000\delta-1000\eta u)\,du
                   +O_{{\rm ls},k}(\eta^k)                         \tag{5}
~~~
for every fixed k. The error convention is in absolute limsup over N. For this entire marked prefix there is no residual fixed-$`\sigma`$ sieve error: the two terms in (2) cancel that column **before** estimation. One may also use ordinary prime BV directly on the full prefix with the quotient sieve level $`N^{\delta/2}`$; its starting order is $`\gg\delta/\eta`$ and hence its factorial decay absorbs every fixed inverse power of $`\eta`$. The equidistribution at the fixed endpoint from CB is only needed for the separate low and high values.

In (5) $`\varrho`$ is the Dickman function. The integral of $`\varrho`$ is $`e^{\gamma_E}`$ by CB §5, and $`|F_j|\le48`$ by CB §4. There is a continuous representative near 500 since any vector contributing there uses at least seven factors of bounded variation. Thus dominated convergence yields the iterated value

~~~math
             \boxed{\displaystyle
              [K_j^{\rm all},P]/H \ \longrightarrow\ -1000F_j(500).} \tag{6}
~~~
A statement of convergence in this note means the absolute difference has $`N`$-limsup tending to zero as $`\eta\downarrow0`$; existence of the $`N`$ limit at each fixed $`\eta`$ is not needed. The constant is a **density value**, not the derivative controlling the subtraction of the low band.

## 3. Rational certificate and the actual sign reversal

We obtain

~~~math
 \begin{aligned}
 4.779\cdot10^{-13} &< F_{\rm c}(500) <5.163\cdot10^{-13},\\
 6.903\cdot10^{-13} &< F_*(500) <6.913\cdot10^{-13},\\
 1.740\cdot10^{-13} &< F_*(500)-F_{\rm c}(500)<2.134\cdot10^{-13}.
 \end{aligned}                                                      \tag{7}
~~~
For reproducibility the entire zero-order certificate follows. It uses the same count vectors as CB (4)–(5), with $`X_r,Y_r`$ log-mass upper bounds $`.1336,.078`$ and lower bounds $`.1335,.0779`$. An occupied interval $`(a/k,b/k]`$ with n primes has scalar factor $`(-1)^{k-1}\binom{n-1}{k-1}/n!`$ in front of the convolution of n copies of the density $`1/x`$ on that interval. Both lists must be nonempty. The upper absolute mass W of a vector uses the upper log-mass bound for each prime. A normalized density in one slot has supremum $`\le k/(aL)`$ where L is the lower log-mass bound. Use the smallest such bound times W for the whole vector. The multiplicative tail after a partial count term below $`10^{-22}`$ is bounded by twice that term (successive ratio $`Un/((n+1)(n+1-k))<.134`$). All later choices cost at most 22 by the exponential bound of CB §4; every individual supremum is less than 3.

For the large terms use the same degree-four density approximation of CB §4. The dropped mass and supremum of each factor are at most $`((b-a)/b)^5`$ times the corresponding original quantities. Hence the telescoping cost uses just the smallest supremum times W times the sum of the relative errors. The only other change from the first derivative certificate is that an inverse Laplace monomial of power $`s^{-i}`$ at deficit $`v`$ here gives $`v_+^{i-1}/(i-1)!`$ with a positive sign. There is no derivative or local shift allowance. These bounds are all rational.

```python
from fractions import Fraction as F
from math import factorial as f, comb

J=2520
def solve(X,Y):
    slots=[('x',k,28,32,F(1335,10000),F(1336,10000)) for k in X]
    slots+=[('y',k,74,80,F(779,10000),F(780,10000)) for k in Y]
    slots.sort(key=lambda z:-z[1])
    kept=[]; cut=err=F(0)
    def visit(i,W,x,y,lab,lo,hi,C,q):
        nonlocal cut,err
        if i==len(slots):
            if not x or not y or hi*1000<500000*J: return
            u=min(C)
            if W>F(414,10**17):
                kept.append(lab)
                err+=u*W*q
            else: err+=u*W
            return
        t,k,a,b,L,U=slots[i]
        visit(i+1,W,x,y,lab,lo,hi,C,q)
        for n in range(k,(500*J-lo)//(a*(J//k))+1):
            z=W*U**n*comb(n-1,k-1)/f(n)
            if z<F(1,10**22):
                cut+=2*z
                break
            visit(i+1,z,x or t=='x',y or t=='y',lab+[(t,k,n)],
                  lo+n*a*(J//k),hi+n*b*(J//k),
                  C+[k/(a*L)]*n,q+n*F(b-a,b)**5)
    visit(0,F(1),False,False,[],0,0,[],F(0))
    val=sum(direct(lab) for lab in kept)
    E=err+22*3*cut
    print("retained vectors:",len(kept))
    return val-E,val+E
def direct(lab,m=5):
    J=2520
    D=sum((32 if t=='x' else 80)*(J//k)*n for t,k,n in lab)-500*J
    if D<=0:return F(0)
    P={(0,0):1};den=1;fac=1
    for t,k,n in lab:
        a,b=(28,32) if t=='x' else (74,80)
        h=b-a;Q={}
        for j in range(m):
            Q[j+1,0]=f(j)*b**(m-j-1)*k**(j+1)
            Q[j+1,h*(J//k)]=-sum(f(i)//f(i-j)*h**(i-j)*b**(m-i-1) for i in range(j,m))*k**(j+1)
        for _ in range(n):
            U={}
            for (i,v),z in P.items():
                for (j,w),s in Q.items():
                    if v+w<D:
                        U[i+j,v+w]=U.get((i+j,v+w),0)+z*s
            P=U
        den*=f(n)*b**(m*n)
        fac*=comb(n-1,k-1)*(-1)**(k+1)
    return fac*sum(F(v*(D-u)**(i-1),f(i-1)*J**(i-1)) for (i,u),v in P.items())/den

a,b=solve(range(1,9),(1,2,3,4,6,9))
c,d=solve((1,),(1,))
assert F(4779,10**16)<a<=b<F(5163,10**16)
assert F(6903,10**16)<c<=d<F(6913,10**16)
assert F(1740,10**16)<c-b<=d-a<F(2134,10**16)
print("zero-order bounds and the gain difference passed")
```

The 52- and 4-vector computations prove (7). Combining (6)–(7) and CB (1), in the iterated liminf/limsup sense,

~~~math
 \begin{aligned}
 -5.163\cdot10^{-10}&<[K_{\rm c}^{\rm all},P]/H<-4.779\cdot10^{-10},\\
 -5.164\cdot10^{-10}&<[K_{\rm c}^{\rm hi},P]/H<-4.779\cdot10^{-10},\\
 1.740\cdot10^{-10}&<[K_{\rm c}^{\rm all}-K_*^{\rm all},P]/H
                                                     <2.134\cdot10^{-10}.
 \end{aligned}                                                       \tag{8}
~~~
In the second line we subtracted the actual low net in $`(1.95,2.14)\cdot10^{-16}`$. Therefore the completed high part strictly outweighs that positive amount. The additional composite presentations also change their net sign compared with the low band, even though the **entire** enlarged selection is negative. None of these nested amounts should be summed twice.

## 4. Optional strengthening: pairing by a genuine prime outside the windows

For a squarefree $`N^\eta`$-rough m having a prime outside all 14 intervals let $`Q(m)`$ be its **smallest outside prime**. Define

~~~math
 K_{\rm out}(m)=-1_{J_-}(m)
       \sum_{\substack{d\mid m/Q(m)\\D/Q(m)<d\le D}}\mu(d)J_{\rm c}(d)
~~~
on such rows and zero elsewhere. Because $`J_{\rm c}(Q(m)d)=J_{\rm c}(d)`$, this is exactly $`K_{\rm c}^{\rm all}`$ on the indicated rows, including if $`Q(m)>D`$. On low rows $`Q(m)=P^-m`$; on high rows this equality is **not** required. We claim

~~~math
 \limsup_{\eta\downarrow0}\limsup_{2\mid N\to\infty}
     [|K_{\rm c}^{\rm all}-K_{\rm out}|,P]/H<3.2\cdot10^{-11}.       \tag{9}
~~~
Thus the amount expressed entirely by actual outside-prime critical windows is still $`<-4.45\cdot10^{-10}`$ in upper iterated limit. If this variant is used, the exceptional all-inside prefix stays in the residual of (4) at its true value.

Here is a direct proof of (9). On the exceptional rows bound the absolute coefficient by $`2^{\omega(m)}`$. Let $`r=P^+m`$ and $`m=ur`$ on these rows. In the first case $`r`$ lies in $`Y_1`$, so $`.074<\log_N r\le.080`$. Otherwise $`.0035<\log_N r\le.040`$ and all primes of u avoid $`Y_1`$. Denote these two endpoint pairs by $`(v,t)`$. Then

~~~math
                    u\ge N^{1-t}/\ell^8,\qquad X=N/(2u)\ge N^v .
~~~
If $`(u,N)>1`$ the opposite prime is impossible. Uniformly for eligible u, the number of primes $`r\le X`$ such that $`N-ur>N/2`$ is prime is at most

~~~math
                     11\,\mathfrak S(N) X/(\log X)^2.               \tag{10}
~~~

We include the upper sieve justification of this constant. Take $`z=X^{.45}`$. The primes $`r\le z`$ cost at most z. For all others exclude the roots of $`r(N-ur)`$ at primes through z, with $`\nu(p)=1`$ for $`p\mid uN`$ and 2 otherwise; $`2\mid N`$. For squarefree d put $`g(d)=\prod_{p\mid d}\nu(p)/p`$, $`h(d)=\prod_{p\mid d}\nu(p)/(p-\nu(p))`$ and $`G(z)=\sum_{d\le z}\mu^2(d)h(d)`$. The Selberg square gives upper bound $`X/G(z)+O(z^2\log^6(2z))`$ on these sifted integers. Explicitly use coefficients

~~~math
 \lambda_d=\frac{\mu(d)}{G(z)}
      \prod_{p\mid d}(1-\nu(p)/p)^{-1}
      \sum_{\substack{k\le z/d\\(k,d)=1}}\mu^2(k)h(k)
~~~
on squarefree $`d\le z`$. Then $`\lambda_1=1`$, $`|\lambda_d|\ll\log^2(2z)`$ and
$`\sum_{s\mid d,\ d\le z}\lambda_dg(d)=\mu(s)h(s)/G(z)`$ for squarefree s. Expanding the square, $`g([d,e])=g(d)g(e)\sum_{s\mid(d,e)}1/h(s)`$ gives $`1/G(z)`$ as the density. Rounding is bounded by $`\sum_{d,e\le z}|\lambda_d\lambda_e|\tau(d)\tau(e)`$.

Uniformly for these u,

~~~math
               G(z)=(1+o(1))(\log z)^2/(2\mathfrak S(uN)).
~~~
Indeed convolve $`\tau(d)/d`$ with coefficients of local polynomials $`(1+h(p)T)(1-T/p)^2`$. Their absolute nonconstant coefficient sum is $`O(p^{-2})`$ off $`uN`$, $`O(1/p)`$ on $`uN`$. The absolute convolution-factor mass and its first log moment are $`(\log\log N)^{O(1)}`$: for primes of $`uN\le N^2`$ split at $`(\log N)^2`$, use Mertens and the prime logarithm sum below, and at most $`O(\log N)`$ primes above. The signed total mass equals $`1/\mathfrak S(uN)`$. Using $`\sum_{n\le y}\tau(n)/n=\tfrac12\log^2 y+O(\log(2y))`$ gives error $`O(\log(2z)(\log\log N)^{O(1)})`$, including the discarded tail by the same first log moment. This is relative $`o(1)`$ since $`z\ge N^{.45v}`$ and $`\mathfrak S(uN)\ll(\log\log N)^{O(1)}`$. All primes of u exceed $`N^{.0035}`$, so $`\mathfrak S(uN)=(1+o(1))\mathfrak S(N)`$. As $`2/.45^2<10`$, this proves (10) with slack.

For each case insert $`1\le \exp(-54(1-t)+o(1))u^{54/\ell}`$. Removing the upper bound on u in the reciprocal sum, the resulting Euler product for $`2^{\omega(u)}/u`$ is at most $`\exp(2A+o(1))`$, where A is the sum over the allowed base-$`N`$ exponent intervals $`(l_i,h_i]`$ of $`\int_{l_i}^{h_i}e^{54y}dy/y`$. Use reciprocal PNT, or bound each integral above by

~~~math
       \log(h_i/l_i)\frac{e^{54l_i}+e^{54h_i}}2
~~~
by convexity in $`\log y`$. Over the 14 intervals this gives $`A<8.60`$, and with $`Y_1`$ omitted $`A<3.55`$, using $`.1336,.078`$ as log-width bounds. For an elementary numerical check at arguments $`x\le4.32`$ one can take the exponential series through degree 26 plus its degree-27 term times $`1/(1-x/28)`$ as an upper bound. On dividing (10) by H and paying the extra 2 for the largest prime, the total upper limsup is at most

~~~math
 \frac{22}{.074^2}e^{17.2-54(.92)}
       +\frac{22}{.0035^2}e^{7.10-54(.96)}
         <3.2\cdot10^{-11}.
~~~
This proves (9). It controls the cost of a specific outside-prime pairing by an absolute integer estimate. It does not bound the unmarked or unit terms of (4).

