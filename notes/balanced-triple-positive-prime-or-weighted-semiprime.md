# A positive prime-or-weighted-semiprime receipt for the balanced triple arm

Use the directed half-line bracket and $`H=\mathfrak S(N)N/(2\log^2N)=C_NN/(\log N)^2`$. Statements below hold in **either orientation separately**. The proof uses the same Iwaniec bilinear linear sieve and [Lichtman grouped distribution input](https://arxiv.org/pdf/2309.08522#page=20) as the [subproduct anchor](richert-complete-semiprime-packet-removal.md#actual-subproduct-choices). It gives a true positive arithmetic receipt without any assumption of independence. It does not separate its two summands.

Let $`h_B=\min(4x,1)`$ on balanced squarefree rank-three profiles with smallest angle $`x`$, zero elsewhere. On squarefree semiprimes with smaller factor angle $`t`$, let $`f_2=2\min(t,1/2-t)`$, zero elsewhere. Then for every sufficiently large even $`N`$,
$$
                     [P,h_B]+[f_2,h_B]>1.5\cdot10^{-7}.
 \tag{1}
$$
This is an estimate on actual prime–triple and semiprime–triple pairs on the same line, not on the prime-pair count.

## An unweighted receipt with a short sieve

Take the source $`X`$ to be the rank-three box region with sorted angles
$$
       .39<s<.41,\qquad .25<x<(1-s)/2,\qquad
       y=1-s-x,\qquad x<y<s.
$$
The last inequality $`y<s`$ follows from the preceding bounds. On this source $`h_B=1`$. Its angular mass is $`d(X)>.027`$: the $`(x,s)`$ area is $`.001`$, and $`1/(xys)\ge27`$ by AM–GM. Work on compact inner boxes first and exhaust the open region and radial interval after the target limit.

On the measured side use the Richert minorant
$$
 1_{P^-(m)>N^{.15}}
      \left(1-\frac1{.365}\sum_{p\mid m}(.455-\nu p)_+\right),
       \qquad \nu p=\log p/\log N.
$$
It is nonpositive for rank at least three, since $`\sum \nu p\le1`$ and $`3(.455)-1=.365`$; at ranks one and two it is at most one. Nonsquarefree rows on this rough support cost a power saving.

Use total level $`D=.589`$ with group capacities $`A=s-.0001,\ B=D-A,\ C=0`$. The largest true source prime supplies the short Siegel–Walfisz slot. Uniformly for $`.39<s<.41`$, the two nontrivial walls are $`2s+B\le .9991`$ and $`7/32+s+A+5B\le1.99415`$; the first and last conditions hold with slack. Use the same lower sieve at $`.15`$. For a negative prime mark of angle $`u<.389`$, place it in group one and apply the upper linear sieve to the residual at level $`.589-u`$; the two remainder groups are $`A-u`$ and $`B`$. For $`.389<u<.455`$ use ordinary product BV with total level $`.499`$, hence residual level $`.499-u`$. In either payment one may shrink the sifted cutoff to $`\min(.15,(D_i-u)/2)`$; the upper function is in its $`2e^\gamma/z`$ range of sieve parameters, so the price per marked angular mass is still $`2/(D_i-u)`$ in half-line units. In the lower sieve the parameter is $`.589/.15\in(2,4)`$. All applications use fixed interior boxes and strict wall margins.

Consequently the actual lower estimate is
$$
 [P,X]+[1_{\mathrm{rank}\ 2,\ t>.15},X]
 \ \ge\ d(X)\left(\frac2{.589}\log\frac{.439}{.15}
   -J(.15,.389,.589)-J(.389,.455,.499)\right)+o(1),
$$
where $`t`$ is the smaller semiprime angle and
$$
 J(l,r,D_i)=\frac2{3-1/.455}
       \left(\frac{\log(r/l)}{D_i}
       +\left(\frac1{.455}-\frac1{D_i}\right)
                  \log\frac{D_i-r}{D_i-l}\right).
$$
The logarithms come from integrating the Richert coefficient against the available upper prices, not from independent pair counts. The expression in parentheses exceeds $`.25`$, giving a strict lower bound $`.00675`$. A rational check is below.

## Delete the thin band where the semiprime weight tends to zero

Fix $`\delta=2\cdot10^{-5}`$. In the thin band $`(1/2-\delta)<t\le1/2`$ write the measured number as $`p q`$, with $`p`$ its actual smaller prime. It suffices to count arbitrary $`q\le N/p`$ such that $`q`$ and $`N-pq`$ avoid all prime divisors up to $`N^{.24}`$: the original $`q`$ is prime of polynomial size near $`N^{1/2}`$ and the opposite source has all three angles above $`.25`$. This relaxation only increases the count. For a small prime $`l\le N^{.24}`$ there are two forbidden roots if $`l\nmid N`$, and one if $`l\mid N`$; $`p`$ is larger than this sieve range.

Here are explicit details for the dimension-two upper cost. Use the elementary Selberg quadratic upper sieve with root divisors at most $`D_0=N^{.24}`$. Its main cost is the interval length divided by
$$
 G(D_0)=\sum_{d\le D_0}\mu^2(d)\prod_{l\mid d}
                                  \frac{\rho_l}{l-\rho_l},
 \qquad \rho_l=\begin{cases}2&l\nmid N,\\1&l\mid N.\end{cases}
$$
The root coefficients are bounded by $`\prod_{l\mid d}l/(l-\rho_l)`$ by the Selberg minimizing formula. CRT rounding summed over the two root divisors costs $`D_0^2N^{o(1)}`$ for each $`p`$, hence $`N^{.98+o(1)}`$ after summing the possible $`p\le\sqrt N`$. For the main term, extract $`\zeta(1+s)^2`$ from the Dirichlet series of $`G`$. The resulting product at zero is $`1/(2C_N)`$: at $`l\nmid N`$ its local factor is $`(l-1)^2/[l(l-2)]`$, and at $`l\mid N`$ it is $`1-1/l`$, including $`l=2`$. The absolute log moments of the residue product are $`(\log\log N)^{O(1)}`$, by the summable $`O(l^{-2})`$ differences outside $`N`$ and splitting the primes dividing $`N`$ at $`\log N`$. Thus convolution with the square of the harmonic series yields $`G(D_0)\sim(\log D_0)^2/(4C_N)`$ uniformly. The upper cost per $`p`$ is consequently at most $`70H/p`$ in the limit.

On the applicable central support $`\log m/\log N=1+o(1)`$. The marked band in $`\log_N p`$ therefore has limiting reciprocal-prime length
$`-\log(1-2\delta)<2.01\delta`$. Its total upper cost is below $`141\delta+o(1)=.00282+o(1)`$ in half-line units; this also bounds either orientation, since the count above used the whole possible interval for $`q`$. On the surviving semiprimes, with $`.15<t\le.5-\delta`$, the desired weight $`f_2`$ is at least $`2\delta`$. The prime coefficient one is also at least $`2\delta`$. Hence the surviving **weighted** lower receipt is greater than
$$
               2\delta(.00675-.00282)>1.5\cdot10^{-7},
$$
which proves (1), since $`h_B\ge1_X`$.

## Directed numerical check

~~~python
from fractions import Fraction as F

def log_bounds(x):
    t=(x-1)/(x+1)
    s=2*sum(t**j/j for j in range(1,120,2))
    return s,s+2*t**121/(121*(1-t*t))

def payment(lo,hi,D):
    lo,hi,D=map(F,(lo,hi,D))
    w=F('.455')
    return 2/(3-1/w)*(log_bounds(hi/lo)[1]/D
                      -(1/w-1/D)*log_bounds((D-lo)/(D-hi))[0])

gain=2/F('.589')*log_bounds(F('.439')/F('.15'))[0]
gain-=payment('.15','.389','.589')+payment('.389','.455','.499')
assert gain>F(1,4)
delta=F('.00002')
assert log_bounds(1/(1-2*delta))[1]<F('2.01')*delta
assert F(4)/F('.24')**2<70
assert 2*delta*(F('.00675')-141*delta)>F('0.00000015')
~~~

The receipt can enter any verified direct identity that retains $`[P,h_B]+[f_2,h_B]`$ with positive sign. It cannot be turned into either individual positive summand by subtraction of an upper bound from a different statistic, and it does not prove 1+1.

## Expanded boxes and a layer integral: \(1.29\cdot10^{-5}\)

The same directed receipt can be increased to
$$
                     [P,h_B]+[f_2,h_B]>.0000129.
$$
This replaces (1), rather than adding to it. Use the following disjoint source boxes indexed by $`j=360,\ldots,449`$, with $`a=j/1000,\ b=a+.001`$. Take the angles $`s\in(a,b)`$ and $`\max(.2,1-2a)<x<(1-b)/2`$, setting $`y=1-s-x`$. All these boxes are strictly balanced and sorted in the interior. On each source use its $`h_B`$ weight, rather than counting it as one.

Use $`D=\min(57/160+.6a,1-b)-.0005`$, $`A=s-.0001,\ B=D-A,\ C=0`$. The two distribution walls have left sides at most $`.9996`$ and $`2-.0021`$. In the original Richert calculation put the upper-payment mark in group one for $`u<a-.0002`$, and use ordinary BV at .499 otherwise. For each source box discard it altogether if the resulting lower gain is nonpositive. The sum yields
$$
 [P,h_B1_X]+[1_{\mathrm{rank}\ 2,\ t>.15},h_B1_X]>.03649
$$
for the retained union $`X`$. The source mass lower estimate per box is
$`4(.001)(R(x_{\max})-R(x_{\min}))/(a(1-a)^2)`$, where $`R(x)=2x^2`$ up to $`1/4`$ and $`R(x)=x-1/8`$ thereafter. This follows from $`xy\le (1-s)^2/4`$ and monotonicity of $`s(1-s)^2`$ on the indicated interval. The following rational lower calculation verifies the summed gain. All logs have arguments at most four; summing the positive atanh series with 61 terms and its geometric tail, plus the indicated rounding, gives the upper and lower directions used below.
~~~python
T,S,h,z=100000,10**18,45500,15000
def L(p,q):
    assert q<=p<=4*q
    y=S*(p-q)//(p+q); v=y*y//S; a=0
    for i in range(1,121,2):
        a+=y//i; y=y*v//S
    return 2*a
def pay(u,v,d):
    n=2*T*(h*(L(v,u)+1000)-(d-h)*L(d-u,d-v)); D=(3*h-T)*d
    return (n+D-1)//D
def R(q): return 2*q*q if q<=25000 else q*T-T*T//8
J=0
for i in range(360,450):
    a=100*i; b=a+100; d=min(35625+60*i,T-b)-50
    lo=max(T-2*a,20000); hi=(T-b)//2; t=a-20
    g=2*T*L(d-z,z)//d-pay(z,t,d)-pay(t,h,49900)
    J+=400*(R(hi)-R(lo))*max(g,0)//(a*(T-a)**2)
assert J==36495955726024600
~~~

For the thin band on the **whole union** the measured prime cofactor and the source avoid all primes through $`N^{.199}`$; the source has least angle above .2. Use the preceding two-root Selberg square with legs $`N^{.199}`$. In either orientation the cofactor interval has length at most $`N/(2p)`$ (the measured argument occupies only one half of the line). Thus the upper price is less than $`51H/p`$ and the total thin band $`t>1/2-u`$ costs at most $`103u+o(1)`$ for each fixed $`u\le.00036`$. Here $`-\log(1-2u)\le2.01u`$ on this range and the total CRT rounding cost is $`N^{.898+o(1)}`$.

Now integrate the retained lower estimate from $`u=0`$ to $`u_{\max}=.03649/103<.00036`$ and multiply by two. A prime is counted with weight $`2u_{\max}\le1`$; each semiprime with $`t>.15`$ has weight $`2\min(u_{\max},1/2-t)\le f_2(t)`$. Fatou's lemma on the nonnegative true row counts, or a finite lower Riemann sum followed by refinement, gives the receipt
$$
                 2\int_0^{u_{\max}}(.03649-103u)\,du
                 =\frac{.03649^2}{103}>.0000129 .
$$
This uses one receipt and one layer integral. No layer is treated as a disjoint collection of integer rows with full weight. The conclusion still does not choose between the prime and weighted-semiprime terms.
