# A Boolean extension to two composite slots, including the cost of the added divisors

Use [FB, the full low least-prime band](full-low-arm-marked-band.md), [EY, the exhaustive four-tag calculation](exhaustive-small-subset-completion.md) and [JM, the matched TC comparison](two-cap-joint-mirror-completion.md). This is the FB **calibrated** sum with a larger selection of actual divisors. The old and new nets are not additive: the additional divisors are shown separately to have a strictly negative net amount.

## 1. The selection and the true residual

Use the even target $`N`$, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full binary singular series, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$ and $`J_-=\{m\in J:m<N/2\}`$. Brackets mean $`[f,g]=\sum_{m\in J} f(m)g(N-m)`$, and $`P`$ is the prime indicator. Hold $`0<\eta<\sigma/2`$ fixed before $`N\to\infty`$ and then send $`\eta\downarrow0`$, with

~~~math
        \sigma=10^{-9},\qquad \delta=\eta^{.999},\qquad D=B/N^\delta,
 \quad \mathcal G=\{m\in J_-:\mu^2(m)=1,\ N^\eta<P^-m\le N^\sigma\}.
~~~
Use *all* of $`\mathcal G`$. No conditions on the other small primes or a cofactor are added.

Write $`v(q)=1000\log_Nq`$ for a prime. Make the following two lists of intervals:

~~~math
 X_r=(28/r,32/r],\qquad r\in\{1,2,3,4,5,6,7,8\},\qquad
 Y_r=(74/r,80/r],\qquad r\in\{1,2,3,4,6,9\}.
~~~
Let $`n_I(d)`$ count the distinct primes of $`d`$ with $`v(q)\in I`$. Select d if and only if **both**

~~~math
 (\exists r:\ n_{X_r}(d)\ge r),\qquad
 (\exists r:\ n_{Y_r}(d)\ge r)
~~~
hold, with r in its respective list. Call this Boolean value $`J_{\rm c}(d)`$. Write $`J_*(d)`$ for the earlier test using only $`r=1`$ on each side. Thus $`J_*\le J_{\rm c}`$ and there is no change to either original prime interval.

For either test j define on $`\mathcal G`$, with $`p=P^-m`$,

~~~math
         K_j(m)=-\sum_{\substack{d\mid m/p\\D/p<d\le D}}\mu(d) J_j(d),
~~~
and extend by zero. Use $`K_{\neg{\rm c}}`$ for the same sum with $`1-J_{\rm c}`$. The conclusions are

~~~math
 \boxed{\begin{aligned}
     1.95\cdot10^{-16}
       &< [K_{\rm c},P]/H <2.14\cdot10^{-16},\\
    -9.3\cdot10^{-17}
       &< [K_{\rm c}-K_*,P]/H <-7.1\cdot10^{-17}.
 \end{aligned}}                                                     \tag{1}
~~~
The lower endpoints bound the iterated liminf from below and the upper endpoints bound the iterated limsup from above. The signs and units are for **one orientation** of the calibrated product. With precisely the same full matched TC comparison as FB (3),

~~~math
 \frac{g(N)}{2H}\simeq
       \frac{\mathcal B(J_-\setminus\mathcal G)}H+
       \frac{[K_{\neg{\rm c}},P]}H+\frac{[K_{\rm c},P]}H .            \tag{2}
~~~
Here $`\mathcal B`$ retains FB's original prime payment and the actual right product outside the band; inside the band they are already included via the whole-left-set calibration. The symbol $`\simeq`$ has the FB superpower meaning. This is not a claim that the full contribution on each selected row is positive.

## 2. Why the composite moduli and the fixed endpoint work

All 14 intervals are disjoint. Within the X list this uses $`32/(r+1)\le28/r`$ for $`1\le r\le7`$ and the half-open convention. The Y list is similarly disjoint. The Y intervals lie respectively above $`X_1`$ for $`r=1,2`$, between $`X_1`$ and $`X_2`$ for $`r=3,4`$, between $`X_2`$ and $`X_3`$ for $`r=6`$, and between $`X_3`$ and $`X_4`$ for $`r=9`$. Each lower endpoint is at least 3.5. In particular adding or deleting the least prime $`p`$ on $`\mathcal G`$ leaves the test unchanged. On $`J_-`$ the pointwise identity is

~~~math
  K_j=-1_{J_-}(M^j_{\eta,D}-M^j_{\sigma,D}),\qquad
  M^j_{\alpha,D}(m)=\mu^2(m)1_{P^-m>N^\alpha}
             \sum_{\substack{d\mid m\\d\le D}}\mu(d)J_j(d).          \tag{3}
~~~
This proves that the partition in (2) has the same actual divisor endpoints and the same correction as FB.

For a selected d take the **least admissible r in each list**, and multiply the least r primes in its qualifying interval. The two products $`q_2,q_3`$ are divisors of d, coprime to each other since the intervals are disjoint. The tests only involve squarefree d when weighted by $`\mu(d)`$, so $`q_2q_3\mid d`$ and these factors are coprime to the rest. Their actual base-$`N`$ exponents lie in $`(.028,.032]`$ and $`(.074,.080]`$ by addition. They can both be composite. This prescription selects **one** presentation per admissible divisor, and never sums over the possible presentations.

For $`\alpha=\eta,\sigma`$ use FB §2's two grouped bounds on the free cofactor of $`d`$, with $`c'\le N^{10^{-5}}`$ composed of primes through $`N^\alpha`$. All primes in the chosen slots exceed $`N^\alpha`$, and $`d`$ is recovered as the full part above $`N^\alpha`$ of $`dc'`$. Hence the slots are recovered canonically as well. Place them on ordinary dyads with upper endpoints $`Q_2,Q_3`$. At either endpoint $`x=N/2,N-N/\ell^8`$ of the prime interval, put $`Q_1=x^{.5001}/(Q_2Q_3)`$ and $`x_i=\log_x Q_i`$. Then uniformly

~~~math
 .004<x_2<.0493,\qquad x_2+x_3\ge.102+o(1)>.1012,\qquad
 x_3+.6x_2\le.0992+o(1)<.0996.
~~~
The first modulus factor satisfies $`q_1 Q_2Q_3\le4dc'<x^{.5001}`$ where $`q_1=dc'/(q_2q_3)`$. In [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) the summands are over integers, not necessarily primes, through these upper lengths with parameter $`.0001`$. The residue $`N\bmod q_1q_2`$ is independent of the last factor for fixed $`q_1,q_2`$, and the last residue is $`N\bmod q_1q_2q_3`$. Only unit classes are used. The sum of absolute discrepancies permits selecting the canonical triples and imposing all Boolean conditions. The grouped and dyadic costs are logarithmic; in particular no multiple count of a popular slot is present.

Thus FB (5) holds verbatim for j, with the same fixed-$`\sigma`$ normalized error below $`10^{-55}`$ and the same superpower-small $`\eta`$ error. Indeed the normalized absolute harmonic bound before the relative errors is at most $`2/\alpha^2`$, independently of the test. The fixed endpoint has starting even order 200 in that proof, hence relative error $`<10^{-78}`$. This step transfers the actual signed sum, not a count in a random model.

## 3. Boolean harmonic density

For each interval I let $`\nu_I(dv)=1_I(v)\,dv/v`$, with convolution in the additive exponent variable. The harmonic Möbius measure without a marking constraint has cumulative function $`\varrho(v/(1000\alpha))`$ at fixed $`\alpha`$ in the $`N`$ limit, as in EY §3. Each interval has full signed factor $`\exp_*(-\nu_I)`$, where the convolution exponential includes its unit atom. **Failure** of the threshold r on I has relative factor

~~~math
  V_I=\exp_*(\nu_I)*\sum_{j=0}^{r-1}\frac{(-\nu_I)^{*j}}{j!}
    =\delta_0+(-1)^{r-1}\sum_{n\ge r}
                    {n-1\choose r-1}\frac{\nu_I^{*n}}{n!}.           \tag{4}
~~~
Indeed the coefficient before $`1/n!`$ is the partial alternating binomial sum $`\sum_{j<r}(-1)^j{n\choose j}`$, zero for $`0<n<r`$. This is why even a slot offering many legal factorizations is an existence test.

For test j form the density $`F_j`$ by

~~~math
    F_j(v)\,dv=
       \left(\mathop{*}_{I\in X} V_I-\delta_0\right)*
       \left(\mathop{*}_{I\in Y} V_I-\delta_0\right),                \tag{5}
~~~
using the full lists or the two single intervals as appropriate. For each side separately the success factor is the unit minus its all-failures product. Both minus signs cancel in (5). Disjointness justifies this operation; it would not be the formula for overlapping intervals. In contrast to the prime-only case, $`F_{\rm c}`$ need not be nonnegative.

All intervals stay away from zero. The prime PNT limits and the change of variable in FB (6) now give (with $`X_0=500-1000\delta`$)

~~~math
 \frac{[K_j,P]}H=
 e^{-\gamma_E}1000\int_0^\infty\varrho(u)
       \big(F_j(X_0-1000\sigma u)-F_j(X_0-1000\eta u)\big)\,du
                       +\mathrm{error},                             \tag{6}
~~~
with the errors of §2 in absolute $`N`$-limsup. The formula uses a cumulative signed measure followed by a difference of roughness endpoints. The relevant local derivative is the **first**, not the fourth derivative from holding four small tags fixed.

## 4. Rational enclosures, with all omitted terms bounded

Uniformly for $`499.999\le v\le500`$ we claim

~~~math
 \begin{aligned}
 -2.13\cdot10^{-13}&<F_{\rm c}'(v)<-1.96\cdot10^{-13},\\
 -2.88\cdot10^{-13}&<F_*'(v)<-2.85\cdot10^{-13},\\
 .72\cdot10^{-13}&<(F_{\rm c}-F_*)'(v)<.92\cdot10^{-13}.
 \end{aligned}                                                       \tag{7}
~~~
Use the log-mass bounds $`(L,U)=(.1335,.1336)`$ for X, $`(.0779,.078)`$ for Y, readily checked by the logarithm series. For each interval $`(a/r,b/r]`$ the normalized density has supremum at most $`C=r/(aL)`$ and total variation at most $`2C`$ including its two endpoint jumps. Always $`C<2.15`$.

A count vector in (5) has counts n either zero or at least their r, with at least one nonzero entry per side. Its absolute mass is majorized by

~~~math
                   W=\prod_{n>0}\frac{U^n}{n!}\binom{n-1}{r-1}.
~~~
Its derivative can contribute on our interval only if $`\sum na/r\le500`$ and $`\sum nb/r\ge499.999`$. Hence there are at least seven factors. List the individual C values, each repeated n times; use the three smallest $`C_1,C_2,C_3`$. The absolute first and second derivatives are bounded by

~~~math
                      2C_1C_2W,\qquad 4C_1C_2C_3W.                 \tag{8}
~~~
Indeed place derivatives on distinct factors, one further density in the supremum norm and the rest in mass norms. Convolution introduces no derivative multiplicity. At least two bounded integrable factors remain for continuity. The total majorant mass over any remaining list, empty choices included, is at most $`\exp(2(8\cdot.1336+6\cdot.078))<22`$, since $`\binom{n-1}{r-1}\le2^n`$. Thus both full densities are bounded absolutely by $`22\cdot2.15<48`$ using one factor in the supremum norm.

The certificate traverses counts from large r downwards. Once a partial product falls below $`10^{-22}`$, the entire remaining count tail of this entry costs at most twice that product since the successive ratio is $`Un/((n+1)(n+1-r))\le U`$. The sum of these bounds is called cut below; multiplying by 22 covers all later choices. For bypassed vectors that could contribute, use the first derivative bound $`5W`$: one may use $`C_1 C_2 W`$ because the positive and negative variation masses on a differentiated interval are separately bounded by $`C_1`$, and the remaining densities before applying the scalar sign are nonnegative. For the second derivative use $`40W`$ from (8).

Of the remaining vectors, when $`W\le414/10^{17}`$ use (8) directly. For each larger vector compute the derivative at 500 by the approximation

~~~math
   P(x)=\sum_{j=0}^4\frac{(b/r-x)^j}{(b/r)^{j+1}},
                       \qquad a/r<x\le b/r.
~~~
The defect $`(1-rx/b)^5/x`$ is nonnegative decreasing inside the interval, with mass, supremum and total variation bounded by those of the original density times $`((b-a)/b)^5`$. The approximant also obeys the original bounds. Telescoping the convolution therefore costs at most the first bound in (8) times $`\sum n((b-a)/b)^5`$. Finally the summed second derivative bound is multiplied by $`.001`$ for the shift from 500.

For the direct calculation use deficits $`b/r-x`$ as in EY §4. Let $`J_0=2520`$ clear all r and $`D_0=\sum nbJ_0/r-500J_0`$. In the Laplace transform of each polynomial factor, after clearing $`b^5`$, the coefficient of $`s^{-j-1}`$ at shift 0 is $`j!b^{4-j}r^{j+1}`$ and at shift $`(b-a)/r`$ it is

~~~math
  -r^{j+1}\sum_{i=j}^4\frac{i!}{(i-j)!}(b-a)^{i-j}b^{4-i}.
~~~
Multiply the transforms keeping all shifts as integers in units $`1/J_0`$. At power $`s^{-i}`$ and shift $`u/J_0`$ take $`-((D_0-u)/J_0)_+^{i-2}/(i-2)!`$. The minus sign is the first derivative in the original, not deficit, coordinate. Apply exactly the signs, binomials and factorials of (4); shifts already at or above $`D_0`$ cannot contribute. Here is the full certificate, with only rational comparisons.

```python
from fractions import Fraction as F
from math import factorial as f, comb

J=2520
def solve(X,Y):
    slots=[('x',k,28,32,F(1335,10000),F(1336,10000)) for k in X]
    slots+=[('y',k,74,80,F(779,10000),F(780,10000)) for k in Y]
    slots.sort(key=lambda z:-z[1])
    kept=[]; cut=err=lip=F(0)
    def visit(i,W,x,y,lab,lo,hi,C,q):
        nonlocal cut,err,lip
        if i==len(slots):
            if not x or not y or hi*1000<499999*J: return
            u,v,w=sorted(C)[:3]
            lip+=4*u*v*w*W
            if W>F(414,10**17):
                kept.append(lab)
                err+=2*u*v*W*q
            else: err+=2*u*v*W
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
    E=err+22*5*cut+(lip+22*40*cut)/1000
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
    return -fac*sum(F(v*(D-u)**(i-2),f(i-2)*J**(i-2)) for (i,u),v in P.items())/den
a,b=solve(range(1,9),(1,2,3,4,6,9))
c,d=solve((1,),(1,))
assert -F(213,10**15) < a <= b < -F(196,10**15)
assert -F(288,10**15) < c <= d < -F(285,10**15)
assert F(72,10**15) < a-d <= b-c < F(92,10**15)
print("both enclosures and the difference passed")
```

The two traversals retain 52 and 4 vectors respectively. Their center values with errors are approximately $`(-2.043099\pm.08200)10^{-13}`$ and $`(-2.866764\pm.01080)10^{-13}`$, with rigorous enclosures (7). The difference is also checked rather than inferred from the signs of the separate values.

## 5. Converting the derivatives to the genuine net

For completeness $`\int_0^\infty u\varrho(u)\,du=e^{\gamma_E}`$. Indeed $`s\varrho'(s)=-\varrho(s-1)`$, extending by zero to negative arguments, shows by integration against s that the first and zeroth moments agree. Both are finite since $`\varrho(u)\le1/\lfloor u\rfloor!`$. For the transform $`D(t)=\int_0^\infty e^{-tu}\varrho(u)\,du`$ the same equation gives $`tD'(t)=(e^{-t}-1)D(t)`$ and $`tD(t)\to1`$ as $`t\to\infty`$. Hence

~~~math
 \log D(0)=\lim_{n\to\infty}
       \left(\int_0^n\frac{1-e^{-t}}t\,dt-\log n\right)=\gamma_E.
~~~
For the last step replace $`e^{-t}`$ by $`(1-t/n)^n`$ on $`[0,n]`$, obtaining the harmonic sum; the difference divided by t is bounded by $`\min(1,e^{-t}/t)`$ and tends to zero.

For $`0\le u\le500`$, both arguments in (6) eventually lie in the interval of (7). The difference there equals the **negative** derivative averaged over the segment times $`1000(\sigma-\eta)u`$. All tails, including the first moment tail past 500, cost less than $`10^{-100}`$ by the factorial bound and the supremum above. Thus in the iterated limits the respective negative derivative intervals are multiplied by $`10^6\sigma=.001`$, with the two endpoint errors of §2 even for the difference. This proves the strict slack in (1).

The remaining class inside $`\mathcal G`$ is exactly the critical divisors for which at least one side fails **every** listed threshold. It can still include an admissible Maynard factor assembled from primes of different listed intervals or from unlisted intervals. This is not an assertion for all factorizable moduli. There is also no sign obtained for the rest of the left arm in (2). The added part in (1) is strictly negative even though it has a nonnegative selection predicate; dropping it without charge or transferring this net to each row separately would both be unjustified.

