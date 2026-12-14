# A fixed-target prime-or-semiprime receipt against the entire tagged rank-four source

Let $`N`$ tend to infinity through the even integers. Use the central weights of §§86, 104 and 106, $`L=\log N`$, $`\nu p=(\log p)/L`$, and $`M_1=N\mathfrak S(N)\int w`$. Brackets in this note divide the actual sum over $`n+m=N`$, with weight $`w(n/N)G(m/N)`$, by $`M_1`$. Here $`G=1`$ on the reflected support.

Write $`V_4^+(m)=\log m\cdot 2\min(2a,(1-2d)_+)`$ on the genuine squarefree rank-four source: one prime has exponent $`a\in(.10,.11)`$ and the three others have exponents above $`.205`$, with largest exponent $`d`$. These angular coordinates use base $`m`$. Set the weight to zero elsewhere. For any fixed regular angular subregion $`E`$ of this source put $`V_E=1_E V_4^+`$, $`A_4(E)=[1_{\mathbb P}(n)\log n,V_E]`$. Write $`D_3(E)`$ for the angular mass, explicitly the integral of the amplitude times $`da\,dx\,dy/(6axyz)`$, where $`z=1-a-x-y`$ and the three large labels are symmetrized.

On $`n=uv`$ with $`u\le v`$ prime, put
$
 R_2(n)=1_{\nu u>.13}\min\{1,(\nu u-.07)/.395\};
$
put $`R_2(n)=0`$ otherwise, and set $`B_2(E)=[R_2(n)\log n,V_E]`$. Then unconditionally on the actual reflected rows,
$
 \boxed{A_4(E)+B_2(E)\ \ge\ .0737154\,D_3(E)+o(1).}
$
For the entire source, the §106 bound $`D_3>.0095425`$ gives $`A_4+B_2>.000703`$ for all sufficiently large even targets. This is a genuine prime-or-semiprime alternative, **not** a positive lower bound for $`A_4`$ by itself. In particular the semiprime term cannot be dropped. Even a proof of the desired negative tagged sign would still need a separate link to Goldbach.

## Physical minorant

Take $`y=.13`$, $`b=.465`$, and
$
 R(n)=1_{P^-(n)>N^y}\left(1-\frac{1}{3b-1}\sum_{p\mid n}(b-\nu p)_+\right).
$
On squarefree central integers with at least three prime factors the inner sum is at least $`3b-\log_N n\ge3b-1`$. On primes the weight is 1. On rough semiprimes the larger factor is at least $`\sqrt n>N^b`$ on the central support, giving exactly $`R_2`$. Integers with a repeated prime factor above $`N^y`$ number $`O(N^{1-y}+\sqrt N)`$ and cost $`o(1)`$ after normalization with the logarithmic weights. Consequently
$
 A_4(E)+B_2(E)\ge[R(n)\log n,V_E]+o(1).
$
For the positive term lower-sieve $`n`$ at $`N^y`$. For the debit sum over each genuine prime $`p`$ with $`y<\nu p<b`$ and $`p\mid n`$, and upper-sieve $`n/p`$ at $`N^y`$. This is a marked sum, not a partition by the least prime. Its multiplicity is precisely the one in the minorant. There is no assumption of independence of the two arms.

## Distribution and normalization

Use [Iwaniec, Theorems 1 and 4, pp. 309–311](https://bibliotekanauki.pl/articles/1393119.pdf#page=2) and [Lichtman, Proposition 5.2, p. 20](https://arxiv.org/pdf/2309.08522#page=20). The source is separated into narrow prime-product boxes; the tiny prime is the Siegel–Walfisz slot. Write $`a`$ also for its limiting exponent to base $`N`$, which differs by $`O(1/L)`$ on this central support. Its coefficients meet the rough-support condition in Proposition 5.2. The other three slots have bounded representation multiplicity, and may be grouped as the other factor. Drop repeated labels at power cost or use separated boxes away from ties. Smooth radial weights may be separated by Mellin inversion at logarithmic heights with partial summation in the prime slot. One may equally use inner boxes for the nonnegative lower-sieve term and outer boxes for the marked upper-sieve term, then refine both approximations. For fixed sieve and wall margins use sufficiently narrow angular cells, decompose the slots dyadically and pass to the limit in $`N`$ first. The measure and label orientation are unchanged under refinement.

Write $`A,B,C`$ for the exponents of Lichtman's modulus groups $`Q_1,Q_2,Q_3`$ and $`t=A+B+C`$. With the Kim–Sarnak parameter $`7/32`$, the walls needed here are
$
 A<a,\quad 2a+B+2C<1,\quad 7/32+a+A+5B+2C<2.
$
The remaining wall follows whenever $`a+C-B\le1/2`$. The terms in that remaining inequality before comparison are increasing in the individual group lengths (the exponent of $`Q_2`$ is $`5-2\theta>0`$). Thus one may check at the stated upper lengths even when one factor is shorter. The shifted residue in the application is $`N`$; on dyadic central product scales this is within the uniform range in Proposition 5.2.

Restrict to $`(m,N)=1`$. The deleted source rows involve a prime of $`N`$ above $`N^{.10-o(1)}`$ and cost a power by trivial counting, even with boundedly many marked choices. Then $`(n,N)=1`$, so the local density for the sieve is $`1/(\ell-1)`$ off the primes of $`N`$ and zero on them. In a marked cell the extra factor is $`1/(p-1)`$: $`p`$ exceeds the sieve cutoff and cannot divide its divisor. The unit mask on the source inside the progression principal is harmless after summation: a given source prime $`r\gg N^{.099}`$ meets modulus multiples with total absolute reciprocal-totient weight $`O(L^C/r)`$, including bounded marked multiplicities. The main terms are therefore the ordinary source mass times the local densities, up to a power saving with log losses. The dimension-one local product up to $`N^\xi`$ is
$
 (1+o(1))\,\mathfrak S(N)e^{-\gamma}/(\xi L)
$
for fixed $`\xi>0`$. Missing factors of $`N`$ above the cutoff contribute $`1+o(1)`$. The analogous mark sum over a fixed exponent interval tends to $`\int dx/x`$ by Mertens, omitting primes of $`N`$ at negligible cost. Prime-slot PNT on $`V_E`$ gives its angular factor $`D_3(E)`$, while $`\log n=L+O(1)`$ cancels the preceding $`1/L`$. All sieve prices below are thus in the common $`D_3(E)`$ units.

## Base lower distribution

Take total level exponent $`l=.5558`$. Here are details of the §18 grouping for this particular source. Apply Iwaniec Theorem 4, (11), with $`R=1`$ and no pair exclusions. The lower auxiliary sum is at most the true sifted sum. In the resulting independent prime boxes the decreasing lower-end exponents $`t_i`$ satisfy
$
 \sum_{j<i}t_j+2t_i\le l .
$
For even $`i`$ this follows from the stronger cube restriction. For odd $`i>1`$ use the preceding even restriction and $`t_i\le t_{i-1}`$, and for the first slot use the square-root condition. The standalone short remainder uses ordinary product BV. If $`X=\sum_i t_i\le.49`$, ordinary product BV also suffices for the box including the auxiliary divisor, taking the sieve parameter small enough. In these applications of ordinary product BV the two source lengths have exponents near $`.10`$–$`.11`$ and $`.89`$–$`.90`$; two large sieves on a primitive conductor dyad $`R`$ give, up to logarithms, relative cost $`1/R+N^{-.049}+R/\sqrt N`$ after summing the imprimitive multiplier harmonically. Small conductors use Siegel–Walfisz in the tiny prime. The same proof works below any fixed exponent less than $`.5`$.

Otherwise put $`h=l-X`$ and $`\eta=.0002`$. In any sublist of total $`Y`$ the consecutive subset sums have gaps at most $`l-Y`$. Indeed, upon adjoining the terms in increasing order, each new term is at most the sum already adjoined plus $`l-Y`$ by the prefix inequality restricted to this sublist. The new translated set of sums then leaves no larger gap.

Choose $`A`$ as the greatest subset sum at most $`a-\eta`$, so $`A\ge a-\eta-h`$. The remaining list has gaps at most $`h+A`$. Set
$
 b_- = 2(X+a-A)-1,\qquad
 b_+ = (57/32-a-2X+A)/3.
$
Then
$
 b_+-b_--h-A\ge(153/32-3a-8l+h-4\eta)/3\ge.00135 .
$
Choose $`B`$ as the greatest complementary subset sum at most $`b_+-\eta`$, and put $`C=X-A-B`$. Indeed $`b_+<.268<X-A`$, $`B\ge b_+-\eta-h-A>.091`$, and $`B\ge b_-+.00115`$. The first three displayed walls now hold with strict safety margins, and $`a+C-B\le l+\eta-2B<.375`$. The box widths and the small auxiliary divisor, put in the last group, can be made smaller than the available margins. This assigns one grouping to a whole product box. All prime slots in a fixed Iwaniec decomposition have fixed positive lower exponents; the multiplicities of assignments within each grouped coefficient are bounded independently of $`N`$. The same is true with the auxiliary divisor, whose prime factors are separated from the box slots or determined after the bounded slot choices. Proposition 5.2 therefore handles the remainder after rescaling bounded coefficients. The fixed sieve error parameter is sent to zero after $`N\to\infty`$.

## Marked upper distribution

For a marked exponent $`x\in(y,b)`$ use
$
 t(x)=\max\left\{\tfrac12,\;
 \min\left(\tfrac{1+x}{2},\tfrac{57}{64}-\tfrac32x\right),\;
 \min\left(.89-x,\tfrac{57}{160}+\tfrac35(.10+x)\right)\right\}.
$
Endpoints are approached with fixed slack. Use Iwaniec Theorem 1, (7)–(9), on the single combined sequence of quotients $`(N-m)/p`$ over the marked cell and source box, not separately for each $`p`$. The prescribed split of the remaining exponent $`t-x`$ gives the two free factors in either chart below; the tag supplies the third. In particular no arbitrary three-factor decomposition of a linear-sieve weight is asserted.

* The first candidate is ordinary product BV below the root, reassembling the tag and the sieve coefficients. Each modulus has a bounded number of possible tags; divisor-bounded extra multiplicities are absorbed by the usual log losses with Cauchy and the trivial progression estimate.
* For the second candidate take $`A=a-\epsilon`$, $`B=x`$, $`C=t-A-x`$. The two principal walls become $`2t+2\epsilon-x<1`$ and $`7/32+2t+\epsilon+3x<2`$. Also $`a+C=t+\epsilon-x<.5`$ at fixed small slack. The free last group is positive whenever this alternative is used above the root.
* For the third take $`A=a-\epsilon`$, $`C=x`$, $`B=t-A-x`$. The walls become $`t+a+x+\epsilon<1`$ and $`7/32+5t-3(a+x)+4\epsilon<2`$. The uniform choice uses $`a\le.11`$ in the first and $`a\ge.10`$ in the second. Whenever this option exceeds $`.5`$ we have $`x<.39`$, hence $`a+C<.5`$ and the free middle factor is positive after choosing slack inside a fixed cell. Ties or vanishing margins may stay at ordinary BV, then be approached by refinement.

The sieve cutoff may be replaced in an upper estimate by the smaller of $`y`$ and $`(t-x)/2`$ to meet Iwaniec's square-root restriction. This does not change the linear-sieve price since $`F^*(s)=1`$ for $`s\le3`$, with $`F^*(s)=s e^{-\gamma}F(s)/2`$.

## Directed receipt

The lower sieve at $`l`$ gives at least $`2\log((l-y)/y)/l`$, because $`f^*(s)=s e^{-\gamma} f(s)/2`$ is at least $`\log(s-1)`$ for $`s\ge2`$. The marked debit is bounded above by
$
 \int_y^b \frac{2(b-x)}{(3b-1)x(t(x)-x)}
 F^*\!\left(\frac{t(x)-x}{y}\right)\,dx .
$
Here $`(t-x)/y<4`$. The delay equations give $`F^*(s)\le1+(s-3)_+^2/4`$ throughout this range: above 3 use $`(F^*)'(s)=\log(s-2)/(s-1)\le(s-3)/2`$. On each replay cell take a uniform lower available level $`q/M`$; use the smaller endpoint of $`x`$ to upper-bound both the numerator and the argument of this quadratic envelope, and the larger endpoint for the lower denominator $`q-X`$. The logarithm in the base is bounded below by a positive truncated atanh series.


```python
from fractions import Fraction as F
M=100000; a=13000; b=46500; l=55580; T=10**13
# lower log((l-a)/a) via atanh
r=F(l-2*a,l)
R=int(2*M*T*sum(2*r**j/j for j in range(1,51,2))/l)
def up(x,y):return -(-x//y)
C=0
for x in range(a,b):
    X=x+1
    q=max(M//2,min((M+x)//2,(57*M//32-3*X)//2),min(89*M//100-X,57*M//160+3*(M//10+x)//5))
    f=4*a*a+max(0,q-x-3*a)**2
    C+=up(2*M*T*(b-x)*f,(3*b-M)*4*a*a*x*(q-X))
assert (R,C,R-C)==(42692886002295,41955731230660,737154771635)
```

The certified difference is .0737154771635, leaving the displayed .0737154 after rounding. No positive lower bound for the prime-only term follows unless one separately controls the marked semiprime payment.


## A partial same-row cancellation of the semiprime payment

On the entire tagged rank-four source, let $`B_X`$ be the part of $`B_2`$ with least prime exponent in $`X=(.13,.14)`$. Let $`C`$ be the nonnegative contribution of $`-R`$ on rough squarefree ranks at least three. Then the Richert identity on the same reflected rows is $`A_4+B_2=[R,V_4^+]+C+o(1)`$. In this identity one can pay at least $`0.265 B_X`$ from $`C`$ (up to $`o(1)`$); $`B_X`$ is only one packet, not all of $`B_2`$.

For every squarefree $`n`$ rough above $`N^{.13}`$, let $`J(n)`$ count actual prime pairs $`p,q\mid n`$ with exponents $`x\in X`$, $`y\in(.14,.18)`$, $`x+y<.315`$. Pointwise on rank at least three,
$$
-R(n)\ge .556 J(n)-2\,1_{\Omega(n)=7}.
$$
At rank three the third prime has exponent above .68 and the loss per tagged pair is at least $`(.535-x-y)/.395>.556`$. At ranks four through six the general loss is at least $`(\Omega-3).465/.395`$, and $`J\le2,4,6`$, respectively. At ranks four and five at least one label must lie outside the two small bands, since even all labels at .18 would have total exponent less than one. At rank six, if all six lie in the bands with at least two in $`X`$, an eligible pair would force total exponent below $`.315+.14+3(.18)=.995`$, impossible centrally for large $`N`$; if only one lies in $`X`$, $`J\le5`$. At rank seven $`J\le12`$ and the displayed error suffices. Rank at least eight is impossible on this rough support.

On the actual rows the pair is lower-sieved via the quotient $`n/(pq)`$ at cutoff .13. In the third modulus group combine the two tags, and use the same two-free-factor mechanism as above at total exponent $`\min(.89-x-y,.41625+.6(x+y))`$. The $`B_X`$ upper bound uses one mark in the second modulus group at total exponent $`.5+x/2`$; the cofactor sieve may use half of its remaining level. These are physical lower and upper bounds; no independence between the two arms is assumed. For the reverse rank-seven error, the angular mass of the genuine rank-seven source is at most $`.09^6/(6!\,7!\,.13^6\,.22)<1.38\cdot10^{-7}`$. On the reflected side the tagged rank-four factor has amplitude at most .44 and is rough at exponent .09; the ordinary product upper sieve at level .25 costs at most $`8`$, so the entire error before its factor of two is at most $`.44\cdot8\cdot1.38\cdot10^{-7}+o(1)`$.

A directed replay gives the marked pair lower price .02707462947514 and the $`B_X`$ upper price .05635210009594, both per $`D_3`$. Hence $`C/D_3>.0149516`$ in the limiting lower-bound sense, using $`D_3>.0095425`$. It follows that $`C\ge .265 B_X+o(1)`$. Combining this with the original directed receipt yields $`A_4+B_2>.0008461`$, and also $`A_4+B_2-.25B_X>.0007116`$. Neither implies a lower bound on $`A_4`$ by itself.

~~~python
M=100000; T=10**14; z=13000
def up(a,b): return -(-a//b)
def loglo(a,b):
    p=(a-b)*T//(a+b); s=0
    for j in range(1,15,2):
        s+=2*p//j
        p=p*(a-b)**2//(a+b)**2
    return s
F=[0]*32000
for t in range(27000,31500):
    l=min(89000-t-2,41625+3*t//5)
    if l-t-2>2*z:
        F[t]=2*M*loglo(l-t-2-z,z)//(l-t)
U=J=0
for x in range(13000,14000):
    L=(M+x)//2
    U+=up(2*M*T*(x+1-7000),39500*x*(L-x-1))
    for y in range(14000,18000):
        J+=F[x+y]//((x+1)*(y+1))
assert (U,J,J*556//1000)==(5635210009594,2707462947514,1505349398817)
~~~
