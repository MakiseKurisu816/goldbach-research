# Cellwise rough-sieve upper bound for the signed tagged coefficient

GPT and ZL · Research checkpoint (not a Goldbach proof)

Keep the genuine reflected weights and normalization of [Progress §§86, 104, 106–107](../PROGRESS.md). Write $`A_j=[P,|V_j|]`$ and let $`dD_{j-1}`$ be the corresponding positive angular measure, $`j=3,4,5`$. All asymptotics are for sufficiently large even $`N`$, uniformly in the target with the fixed test windows. Then

~~~math
 A_3+A_5-A_4\le .00915969719950-A_4+o(1).
~~~
This bounds the same tagged coefficient as §106. The sieve estimate does not require GRH. Identification with the §93 full-GRH complementary integral uses that separate input and subtracts $`T_{\rm mod}`$. Neither $`A_4`$ nor the needed total sign is established here.

## Upper and lower prices on one angular cell

Take $`y=.117`$, and set $`R_j=[1_{P^-(n)>N^y}\log n,|V_j|]`$, $`C_j=[1_{n\ {\rm composite},\, P^-(n)>N^y}\log n,|V_j|]`$. Thus $`A_j=R_j-C_j`$ (up to a negligible boundary for small primes). We estimate $`R_j-C_j`$ together on each nonnegative angular cell, for $`j=3,5`$. The term $`-A_4`$ is left untouched. This is not a sum of independent gains from overlapping shells.

Let $`\ell_0=.5558<249/448`$, the §18 level. In rank three, let $`u`$ be the smaller cofactor exponent and take

~~~math
 \ell(u)=\max\{\ell_0,\min(1-u,57/160+3u/5)\}.
~~~
In rank five use $`\ell_0`$. All level endpoints below are read with a fixed arbitrarily small slack and then approached by refining the cells. The normalized upper price for $`R_j`$ is $`2F^*(\ell/y)/\ell`$, with $`F^*(s)=s e^{-\gamma}F(s)/2`$, from the dimension-one upper sieve. The corresponding lower function is $`f^*(s)=s e^{-\gamma}f(s)/2`$.

For $`C_j`$, keep actual least-prime tags at exponents $`y<x<.20`$. In each small $`x`$-cell choose one total distribution level

~~~math
 L=\max\{\ell,\min((1+x)/2,57/64-3x/2)\}.
~~~
The right-hand alternative is the grouped §18 level with the least-prime tag $`p`$ put in the second modulus group. The grouped least-prime level exceeds $`\ell_0`$ throughout this interval. In rank three the additional alternative $`\ell=\min(1-u,57/160+3u/5)`$ is justified by the following grouped lower sieve.

Use the [Iwaniec bilinear remainder theorem](https://bibliotekanauki.pl/articles/1393119.pdf#page=2), Theorem 1, equations (8) and (9), on the nonnegative sequence of $`(N-m)/p`$ for $`p\mid N-m`$, with $`p`$ in the tag cell and $`m`$ in the angular cell. This is one combined sequence, not an application for each $`p`$. The theorem allows an arbitrary prescribed two-factor split of the sieve level. In the exponent limit use lengths $`u-x-\eta`$ and $`L-u+\eta`$ for the two factors, both positive here; take $`\eta>0`$ after reserving room at the walls. In [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), put $`p`$ with the first factor in $`Q_1`$, the second factor in $`Q_2`$, and $`Q_3=1`$. The $`m`$ cofactor prime of size $`N^u`$ is the Siegel–Walfisz sequence. The walls at zero slack are $`u+L<1`$ and $`7/32+5L-3u<2`$; the remaining ratio satisfies $`2u-L<1/2`$. Freezing narrow tag and source cells and reserving slack gives the desired strict conditions. A given first modulus factor has at most $`1/y+O(1)`$ possible tags, so its reassembled coefficient is bounded. The $`p`$-sharing and source nonunit corrections in the progression main term have power-saving reciprocal-square tails: tagged primes exceed $`N^y`$, and source primes exceed $`N^{.10-o(1)}`$. Primes dividing the target are omitted from the local sieve density; the weighted large-prime overlaps they could introduce cost $`o(1)`$ in the normalized main term. The dimension-one product is the same as in §18. The Iwaniec remainder uses finitely many factorizations for each fixed sieve error parameter, which is sent to zero after $`N\to\infty`$.

The analytic price used in the replay, where the stated levels hold, is

~~~math
 G(\ell)= \frac{2F^*(\ell/y)}{\ell}
   -\int_y^{.20}\frac{2\log^+((L-2x)/x)}{x(L-x)}\,dx .
~~~
Indeed the new sieve level on $`(N-m)/p`$ is $`L-x`$. The lower sieve applies when $`L>3x`$, and $`f^*(s)\ge \log(s-1)`$ for $`s\ge2`$. The cells are disjoint in the actual least factor, so only one lower bound is used per cell.

## Directed angular integration

For rank three use $`a\in(.10,.11)`$, $`\tau\in(0,1)`$,
$`u=.5-a+a\tau/2`$, $`v=.5-a\tau/2`$, and density $`a\tau/(uv)`$.
On each rectangle round the admissible $`\ell`$ down to the indicated grid.
The product $`uv`$ is decreasing in $`a`$ and increasing in $`\tau`$;
the numerator $`a\tau`$ is integrated exactly. In the $`x`$-integral
round the available $`L`$ down on each cell. The function
$`\log((L-2x)/x)/(L-x)`$ is increasing in $`L`$ over these cells:
writing $`q=(L-2x)/x`$, one has $`\log q<1+1/q`$ for the maximum $`q<3.12`$ here.
With $`L`$ frozen, bound the numerator from below by its right-endpoint value and the denominator from above by $`(L-x_{\rm left})x_{\rm right}`$.

For rank five put $`h=.205`$, $`t=.18-a`$, and label the four cofactors by $`h+t y_i`$ with $`(y_i)`$ uniformly distributed on the three-simplex. The angular measure is

~~~math
 D_4=\int_{.07}^{.08}\frac{t^3}{36}\mathbf E\left[\frac{1}{\prod_i(h+t y_i)}\right]dt.
~~~
Writing $`S=\sum_{i<j}y_i y_j`$, we have $`0\le S\le3/8`$, $`\mathbf ES=3/10`$, and the product is at least $`A+BS`$, $`A=h^3(h+t)`$, $`B=h^2t^2`$. The convex secant of the reciprocal gives
$`\mathbf E(1/(A+BS))\le 1/A-(3/10)B/[A(A+3B/8)]`$.
Freeze $`A,B`$ at the left endpoint before applying this bound.

The following Python replay uses only directed integer or rational arithmetic. Upper $`F^*,f^*`$ values follow by the right-endpoint numerator, left-endpoint denominator update of the delay equations. The logarithm uses a truncated positive atanh expansion; it is a lower bound after integer rounding.

~~~python
from fractions import Fraction as Fr
H=200000; T=10**14
def up(x,y): return -(-x//y)
F=[T]*(6*H+1); f=[0]*(6*H+1)
for k in range(2*H,6*H):
    f[k+1]=f[k]+up(F[k+1-H],k-H)
    if k>=3*H: F[k+1]=F[k]+up(f[k+1-H],k-H)
M=200000; Y=23400; Z=40000; W=4
def log_lower(x,y):
    a=x-y; b=x+y; t=a*T//b; s=0
    for j in range(1,29,2):
        s+=2*t//j
        t=t*a*a//(b*b)
    return s
def score(l):
    c=up(2*M*F[up(H*l,Y)],l); J=0
    for x in range(Y,Z,W):
        X=x+W
        r=max(l,min((M+x)//2,57*M//64-3*X//2))
        if r>3*X:
            J+=2*W*M*log_lower(r-2*X,X)//((r-x)*X)
    return c-J
vals={l:score(l) for l in range(111160,119540,100)}
n=256; m=512; K=100*n*2*m
g3=0
for i in range(n):
    a=10*n+i
    for j in range(m):
        u_lo=K//2-(a+1)*(2*m-j)
        u_hi=K//2-a*(2*m-j-1)
        r=min((K-u_hi)*M//K,M*57//160+3*M*u_lo//(5*K))
        l=max(111160,111160+100*((r-111160)//100))
        g3+=up(vals[l]*(2*a+1)*(2*j+1),u_lo*(K//2-(a+1)*j))
h=Fr(205,1000); D=Fr(0)
for i in range(700,800):
    t=Fr(i,10000); u=t+Fr(1,10000)
    a=h**3*(h+t); b=h*h*t*t
    D+=(u**4-t**4)/144*(1/a-Fr(3,10)*b/(a*(a+Fr(3,8)*b)))
D4_up=D*10**12//1+1
g5=up(vals[111160]*D4_up,10**12)
assert (D4_up,g3,g5,g3+g5)==(47361300,899678577666,16291142284,915969719950)
~~~

The last integer is in units $`10^{-14}`$. It bounds $`A_3+A_5`$; it does not bound $`A_4`$ from below or decide the sign of the total coefficient.