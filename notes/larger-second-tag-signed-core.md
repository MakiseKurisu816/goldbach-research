# A disjoint signed contribution from a larger second prime factor

This uses the [finite composite square](finite-composite-square-proof.tex), the [symmetric signed core](symmetric-signed-core-proof.tex), and the prime-source Heath–Brown transfer in [the coupled rough covariance calculation, §1](coupled-rough-covariance.md). The target $`N`$ is even and fixed in every sum; no average over targets or additional hypothesis is used.

Set $`L=\log N`$, $`C_N=\mathfrak S(N)/2`$, $`H_N=C_N N/L^2`$ and use
$
 [F,G]=H_N^{-1}\!\!\sum_{\substack{n+m=N,\ (n,N)=1\\n,m>N/L^4}}F(n)G(m).
$
Write $`P`$ for the prime indicator and
$
 Q(n)=\sum_{d\mid n}\mu(d)\{3(1-2\log_n d)_+^4-2(1-2\log_n d)_+^6\},\qquad
 Q_*=\mu^2 Q\,1_{P^->L^{10}}=P+W_{25}+C_{25},
$
where $`W_{25}=\mu^2 Q\,1_{P^->N^{10^{-30}},\,2\le\Omega\le25}`$. The signed contribution to $`[W_{25},W_{25}]`$ from the symmetric subset defined below exceeds **$`.0627227`$** for sufficiently large even $`N`$. Every sign and rank of the other summand is retained, in particular its whole semiprime contribution. This is not a lower bound for the full square.

## 1. Exact subset

Write $`\nu=\log_N`$ and $`M=10000`$. Use the following finite family of cells. The loop variables $`i,j`$ are integers, $`1700\le i<2500`$, $`1250\le j<2000`$. Put
$
 I=i+1,\quad b=j+1,\quad Y=M-I,\quad
 q=\min\!\left(\left\lfloor\frac{M+j}{2}\right\rfloor,
               \left\lfloor\frac{57M-96b}{64}\right\rfloor\right)-5,
 \quad D=q-I.
$
Keep the cell exactly when
$
 2j+i\ge M/2,\quad i-b\ge5,\quad 4b\le Y,\quad D>2b.
$
There are 306135 retained cells.

Let $`\mathcal E`$ consist of squarefree $`n`$ of rank at least three with two least prime factors $`p<r`$, $`x=\nu p`$, $`y=\nu r`$, $`T=x+y`$. For some retained cell require
$
 i/M<T<I/M,\qquad j/M<y<b/M,\qquad P^-(n/(pr))>N^{b/M}.
$
Only these open cell interiors, with this additional quotient condition, are used. In particular $`x>.0005`$, $`T<.25`$, $`2y+T>.5`$, and $`6b\ge M-i`$ as also checked below. Since six further factors above the threshold would make $`n>N`$, every row has rank at most seven. Define $`K=-Q\,1_{\mathcal E}`$ and $`K_<=K\,1_{n<N/2}`$. We prove $`K\ge0`$ for all sufficiently large $`N`$. The signed contribution on the symmetric subset $`\min(n,m)\in\mathcal E`$ is exactly $`2[-K_<,W_{25}]`$. Unit rows have no diagonal for $`N>2`$.

**Disjointness.** The original two-label signed core and any enlargement still requiring $`y<(.5-T)/2`$ are disjoint from $`\mathcal E`$. For a third least exponent $`z>y`$, the three-label gate $`z<(.5-T-z)/2`$ would require $`T+3z<.5`$, impossible. For a fourth least exponent $`w>z`$ we have $`T+z+w>T+2y>.5`$, excluding in particular the four-label gate $`T+z+w<5/18`$. These tests all concern the same smaller summand. Disjointness is not claimed for arbitrary other regions.

## 2. Sign and magnitude

Write $`u=I/M`$, $`v=b/M`$, $`V=1-u`$, and
$
 c_3(t)=496t^4-1440t^3+1512t^2-672t+96.
$
On every retained cell,
$
 -Q(n)\ \ge\ xy\,c_3(u)+o(1),\qquad c_3(u)>0.                 \tag{1}
$
Here and below the limit is uniform over a fixed finite cell family. To see this use the rank calculation of the symmetric signed core. In normalized prime angles, with $`Y_0=1-T`$, the relevant lower bounds for $`-Q/(xy)`$ are
$
 \begin{array}{ll}
 c_3(T)&\text{at ranks 3 and 4},\\
 32(195Y_0-81/Y_0)v^2(Y_0-2v)&\text{at rank 5},\\
 46080v^3(Y_0-3v)&\text{at rank 6},\\
 92160v^4(Y_0-4v)/\sqrt{T^2+4v^2+(Y_0-4v)^2}
             &\text{at rank 7, only if }5v\le Y_0.
 \end{array}
$
For these pointwise inequalities the old sieve restriction $`v\le(.5-T)/2`$ is unnecessary. The two remaining angles at rank 4 have product at least $`5Y_0^2/36`$ because each is at least $`Y_0/6`$. At ranks 5 to 7 the residual product minimum is obtained by setting all but one of the residual angles to the lower endpoint. The rank-five density comparison, the exact sixth-rank formula, and the seventh-rank uniform-density bound in the cited calculation apply unchanged. Here $`Y_0/6\le v\le Y_0/4`$ in the limiting cell geometry. Actual $`\log_n`$ coordinates differ from $`\log_N`$ by $`O(\log L/L)`$; equivalently take subsequential limits in the closed cell for each possible rank. The nonincreasing function $`c_3`$ takes its minimum at $`u`$. For higher ranks the replay checks lower endpoint bounds using $`Y_0\ge V`$ in the numerators and the outward upper square-root bound at rank seven. Thus (1) has a fixed positive margin. No sign is postulated on an unexamined boundary strip.

## 3. Lower sieve on the reflected prime source

On the orientation $`n<N/2`$ the source $`m=N-n`$ is a true prime in $`(N/2,N-N/L^4)`$. Impose $`pr\mid N-m`$ and sieve the quotient $`(N-m)/(pr)`$ at cutoff $`N^{b/M}`$ and level exponent $`D/M`$. Work on the combined sequence over a fixed narrow rectangle of the two marked prime exponents, not prime by prime. Inner rectangles suffice in each cell because the retained lower weights are positive. The tag factors supply the density $`1/((p-1)(r-1))`$, and the other primes off $`N`$ have local density $`1/(\ell-1)`$. Unit masks and repetitions cause only a power-saving correction: the two marks exceed $`N^{.0005}`$, and a repeated prescribed prime on the shifted integer costs its reciprocal square; the same applies to the principal sums. In particular one may ignore $`p,r`$ in the quotient sieve after paying for repeated marked factors. Factors dividing $`N`$ are omitted. The interval and the two least factors together determine the marks uniquely on every surviving row.

Here is the distribution check in detail. Use [Iwaniec, Theorem 4 (11), pp. 310–311](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=5) with $`R=1`$, no optional pair restrictions, as in the coupled rough covariance proof. The auxiliary lower weight is at most the true sifted count. The decreasing independent lower-end sieve slot exponents $`s_i`$ have prefix plus twice next at most $`D/M`$, by the alternating cube constraints, the preceding one for the other parity and the first-slot square. The very short standalone remainder can use the same grouping with the independent slot list empty. The small auxiliary divisor is accounted for in the final margin.

Reserve $`r`$ for group two. Insert $`x`$ into the decreasing list of the other slots. The new prefix plus twice next is at most $`q/M-y`$: for an original slot the prefix grows by at most $`x`$, and $`D/M+x\le q/M-y`$. For the inserted slot, if preceded by $`s\ge x`$ the new prefix plus twice $`x`$ is at most $`D/M-s+2x\le D/M+x`$. If first, use $`2x+y\le 3T/2<.375<q/M`$. The insertion and assignments are fixed on narrow product boxes by their lower endpoints. Small widths are absorbed by the strict margins below.

For the genuine prime source use the order-three Heath–Brown decomposition, rough projection and dyadic separations from the coupled rough covariance calculation. On any chart with an original slot of exponent $`h\in[.0005,.33334]`$ take that slot as the Siegel–Walfisz factor. Use the capacities in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20):
$
 A=h-.0001,\quad B=y,\quad C=q/M-y-A .
$
Both $`A,C`$ are positive. Greedily pack the inserted list into groups one and three. Failure at a next slot would make the sum of the two unused capacities smaller than twice that slot, contradicting the prefix bound. At the limiting upper lengths the two walls satisfy
$
 2h+B+2C=2q/M+.0002-y\le .9992,\qquad
 7/32+h+A+5B+2C=7/32+2q/M+3y+.0001\le1.9991.
$
Also $`h+C-B=q/M+.0001-2y<.35`$. The original four inequalities are monotone in the modulus lengths. Choose the sieve parameter, the mark-box widths and the small auxiliary exponent much smaller than these reserves. The number of slots is then fixed. Grouping produces bounded multiplicities since the independent prime slots and both marks have fixed positive lower exponents; the auxiliary divisor is determined once the slots are chosen. The moduli are products of separated coefficients, not an arbitrary weight at this level.

For clarity on the dependence of this step on the earlier transfer, replace the prime flag by $`\Lambda/\log`$, discarding prime powers with the shifted divisor cost $`N^{o(1)}`$. Insert the common rough projection at $`\exp((1+o(1))L/(\log L)^3)`$ slightly above the local thresholds, harmless on central primes. It factors over the Heath–Brown slots. The rough versions of $`1,\log,\mu`$ are Siegel–Walfisz with the auxiliary coprimality condition by the smooth-divisor convolution and Rankin tail in the cited proof. Truncate divisor-bounded coefficients by large log powers before rescaling, using fixed shifted divisor moments and harmonic bounds. The original product endpoints may be separated on relative intervals $`L^{-K}`$: boundary products have count $`O(NL^{-K+O(1)}+N^{.56+o(1)})`$ before divisor multiplicities. Cauchy absorbs the latter, and this boundary cost is paid only once. These steps concern exactly the prime-source case of that transfer.

If no middle slot occurs, there are one or two unrestricted long slots, each longer than $`N^{.33334}`$ up to the fixed chart convention, since the Möbius slots have length at most $`N^{1/3+o(1)}`$. The other slots have total product at most $`N^{.005+o(1)}`$. For each fixed short tuple and full modulus, use the same Bonferroni roughness brackets through $`2\lceil(\log L)^2\rceil`$ and the next order before restoring coefficient signs. The removed divisors have size $`N^{o(1)}`$; the harmonic gap saves every logarithm. The single unrestricted progression has floor error $`O(\tau(d))`$ for full modulus $`d`$. In the two-long case, complete the remaining intervals in both variables; the Weil bound for the nonzero Kloosterman frequencies and Ramanujan sums on the axes give $`d^{1/2+o(1)}`$ discrepancy from the coprime mean. Full periods cancel against that mean. As the full modulus here is below $`N^{.598}`$, the enlarged summation cost is still at most
$
 N^{.005+1.5(.598)+o(1)}=N^{.902+o(1)}.
$
The mean-term endpoint errors sum as in the earlier proof: denominators $`\varphi(d)`$ cost only harmonic logs and the long single-factor lengths in a two-long chart sum to $`O(N^{2/3+o(1)})`$ over the short tuples. Thus the changed modulus ceiling preserves the argument. This is not a distribution claim for arbitrary weights up to $`N^{.598}`$.

## 4. Signed contribution and audit

The ratio $`D/b`$ lies in $`(2,3]`$. Using the linear lower function, Mertens and the interval of length $`(1/2+o(1))N`$, the two orientations together yield
$
 2[K_<,P]\ \ge\
 \sum_{\text{retained cells}}
 \frac{4\,c_3(I/M)}{M D}\log\frac{D-b}{b}+o(1).
$
Indeed the product factor is $`2C_N e^{-\gamma}/((b/M)L)`$, the lower function $`2e^\gamma(b/D)\log(D/b-1)`$, and the two harmonic tag densities $`dx\,dy/(xy)`$ cancel the $`xy`$ in (1). The area in $`(T,y)`$ is $`1/M^2`$. The fixed cell boundaries can be approached from within after taking the target limit with fixed sieve parameters. The positive atanh series in the replay rounds the logarithm down.

Finally $`K_<`$ is a fixed finite collection of bounded compact angular sources of ranks 3 through 7. The finite-square zero-slope transfer gives $`[K_<,Q_*]=o(1)`$. Its one-mark price for the absolute ranks through seven is at most $`7000`$ per unit source mass. The finite-square uniform tail and axis estimates allow it to be applied to $`|C_{25}|`$ by first taking bounded compact cuts on that side and then removing them. Since its angular mass is below $`4.4\cdot10^{-11}`$, we obtain
$
 2[-K_<,W_{25}]=2[K_<,P]+2[K_<,C_{25}]+o(1)
 \ge .0627233270438066-2\cdot7000\cdot4.4\cdot10^{-11}+o(1)
 >.0627227
$
for sufficiently large even targets. The opposite arm of this signed square is not restricted to positive products, or to negative products. A lower bound for the unaccounted complement is still necessary.

## Directed replay (Python 3)

```python
M=10000; U=10**16
def loglo(a,b):
    r=a-b; s=a+b
    t=U*r//s; h=0
    for j in range(1,21,2):
        h+=2*t//j; t=t*r*r//(s*s)
    return h
p=n=0
for t in range(1700,2500):
    T=t+1; Y=M-T
    C=496*T**4-1440*T**3*M+1512*T*T*M*M-672*T*M**3+96*M**4
    for y in range(1250,2000):
        b=y+1
        if 2*y+t<M//2 or t-b<5 or 4*b>Y:continue
        q=min((M+y)//2,(57*M-96*b)//64)-5
        D=q-T
        if D<=2*b:continue
        assert 0<C and 6*y>=M-t and 2*y>=T and D<=3*b
        assert C*Y<=32*(195*Y**2-81*M**2)*y*y*(Y-2*b)
        assert C<=46080*y**3*(Y-3*b)
        if 5*y<=M-t:
            assert C*C*(T*T+4*b*b+(M-t-4*y)**2)<=(92160*y**4*(Y-4*b))**2
        p+=4*C*loglo(D-b,b)//(M**5*D)
        n+=1
assert (n,p)==(306135,627233270438066)
```
