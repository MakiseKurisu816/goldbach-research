# A one-sixth-minus window paid by four composite packets

This note uses the [one-seventh preprint](../papers/gpt-zl-one-seventh-divisor-window/paper.md)
(W7, revision 99d4c25bdba1e8c96ec2a379e5cd98cdde19bffd), specifically its
Lemma 3, the smooth switch (8), the band estimates of Sections 5–7,
and the low-rank and tail arguments in Sections 8–9. These are analytic
inputs, not conclusions of the finite check below. The new statistic
has an extra term on genuine composite pairs at the same target. Its
threshold is not a better bound for W7's original statistic.

## 1. Definitions and claim

Use W7's lower half of the fixed line: for even $`N`$, $`L=\log N`$,
$`\nu=\log_N`$, $`J_-=[N/L^8,N/2)`$, $`J_+=N-J_-`$,
$`H=\mathfrak S(N)N/(2L^2)`$ with the binary singular series.
Let $`P`$ be the prime indicator and $`G`$ count prime pairs in this orientation.
Use the squarefree cut $`R_X=\mu^2 1_{P^->X}`$ at $`X=N^\xi`$ on both arms:

$$
[A,B]_\xi=H^{-1}\sum_{m\in J_-}R_X(m)R_X(N-m)A(m)B(N-m),\qquad
 E_\xi(A,B)=[A,B]_\xi-d_\xi(A)d_\xi(B).
$$

Here $`d_\xi`$ has mass one at the prime and ordered rank-$`k`$ density
$`dt_1\cdots dt_{k-1}/\prod_i t_i`$ on $`t_i>\xi`$, $`\sum t_i=1`$.
Angles on each integer use that integer as log base. Take $`N\to\infty`$
first, then $`\xi\downarrow0`$; $`o_{\rm it}(1)`$ denotes vanishing absolute
limsup in this order. A rapid error has the W7 meaning of absolute
limsup $`O_M(\xi^M)`$ for each fixed $`M`$.

Fix $`a_*=833/5000=.1666,\ \kappa=10^{-7},\ \sigma=\kappa/10`$ and

$$
D_*=\{\kappa\le x\le a_*-\kappa,\quad
        1/2-x+\kappa\le y\le(1-x)/2-\kappa\}.
$$

Take a fixed smooth $`0\le\Phi\le1`$ supported on $`[-\sigma,\sigma]`$
with $`\Phi(0)=1`$. For squarefree $`m`$ let

$$
B(m)=\sum_{\substack{ab\mid m\\a\ {\rm prime}}}
 1_{D_*}(\log_m a,\log_m b)
       \sum_{d\mid m/a}\mu(d)\Phi(\log_m d).
$$

The $`b`$ mark is an integer and all assignments are counted.
Let $`C`$ indicate rank three, greatest angle below $`1/2`$, and
$`(t_1,t_2)\notin D_*`$. Write $`Z_e`$ for W7's smoothed Möbius weight
with profile one through $`1/2-2e`$ and zero from $`1/2-e`$ on, and set

$$
V=1_{\omega_{\rm ar}\ge4}(Z_e+2B),\qquad
 A^{K,\delta}=A1_{\omega_{\rm ar}\le K}1_{t_1\ge\delta}.
$$


The second arm has the following bounded signed function $`R`$, zero
unless squarefree. Put

$$
l=.11112,\qquad b_0=.16662,\qquad h_0=.277.
$$

Set $`R=0`$ if any prime angle is below $`l`$ or any subset sum is in
$`(b_0,h_0)`$. Otherwise every atom is a gap atom in $`[l,b_0]`$ or a
high atom in $`[h_0,1]`$. Let $`g,h`$ count the two types. Set

$$
R(1,3)=R(3,1)=-6,\quad R(5,1)=90,\quad R(7,0)=720,
 \qquad R=0\ \text{otherwise}.
$$

In particular the second arm uses just ranks four, six and seven.
The marked transfer and its application are

$$
E_\xi(B,P)-E_\xi(B,R)=o_{\rm it}(1),                                  \tag{A}
$$


$$
\frac GH+E_\xi(V^{K,\delta},P)-2E_\xi(B^{K,\delta},R)\ge .1582            \tag{B}
$$

for suitable fixed $`e,K,\delta`$ and all sufficiently large even $`N`$,
with $`\xi<\delta/2`$ sufficiently small. The upper bound needed to
make $`G/H`$ positive is not proved.

## 2. The centered sum on both arms

Work first with angles $`\nu`$ in the marked weights. The compact polygons
and fixed smooth profiles permit the conversion as in W7 Sections 5–6:
at fixed $`\xi`$ the rough multiplicities are bounded and the two-root
upper bound gives $`O_\xi(H)`$ rows for either opposite weight.
Boundary layers at a mark have vanishing mass: fix the marked $`a,b`$,
sieve the two remaining linear forms through $`X`$ (for sufficiently
small fixed $`\xi`$), and use harmonic summation over the rough $`b`$
and prime $`a`$. Here $`ab<N^{.584}`$ and a fixed-parameter strip has
reciprocal mass tending to zero with its width. Primes shared with
$`N`$ cost a power on these rough rows.

Write $`m=abc`$, $`d=d_b d_c`$, $`d_b\mid b,d_c\mid c`$,
$`A_0=a d_b d_c`$, $`b=d_b b'`$, $`c=d_c c'`$. With
$`x'=\nu A_0,\ y'=\nu b'`$, throughout a small fixed enlargement,

$$
x'\le .166601,\qquad x'+y'>1/2,\qquad x'+2y'<1
$$

with fixed margins, since $`x'+y'\ge1/2+\kappa`$ and
$`x'+2y'\le1-2\kappa+\sigma`$ before enlargement.
Thus the principal-term argument of W7 Section 5 applies unchanged;
it needs these margins, not $`7x'<1`$.

For clarity, use $`K_0=2\lceil\log^2(1/\xi)\rceil`$,
$`\omega=2^j\xi\in[\sqrt\xi/2,\sqrt\xi]`$, and $`Y_0=N^\omega`$.
With $`c'`$ opened by the W7 band upper, $`b'`$ still genuinely
$`X`$-rough, and $`M=A_0 b'e_c`$, put

$$
\mathcal D(n)=
 \sum_{a,d_b,d_c,b',e_c}
     1_{D_*}(x,y)\mu(d)\Phi(\nu d)\mu(e_c)
 \left(1_{M\mid N-n}-\frac{1_{(n,M)=1}}{\varphi(M)}\right).
$$

The restrictions are those of W7 (19)–(20): $`a`$ prime, $`A_0`$
squarefree $`X`$-rough, $`(A_0 b',N)=1`$, and $`e_c`$ a band divisor
off $`N`$. The original $`b`$ is $`d_b b'`$; the $`e_c`$ sum is the actual
even band expansion, not all small divisors.

For $`Y=P,R`$ separately, one has

$$
E_\xi(B,Y)=H^{-1}\sum_{n\in J_+}Y(n)\mathcal D(n)
                +o_{\rm it}(1).                                      \tag{C}
$$

Indeed the square and nonunit deletions of W7 Section 5 still cost
a power; $`R`$ is supported on integers rough to $`N^{.11}`$ for large
$`N`$. The actual $`c'`$ opening error uses W7 Section 7: $`|R|\le720`$
and the unmarked small primes on the second arm are excluded.
In the principal part the unit mask is automatic for $`P`$. For
$`R`$ it may be dropped at power cost: for a fixed $`n`$ sharing a
prime $`p>N^{.11}`$ with $`M`$, the reciprocal sum over multiples of
$`p`$ costs $`N^{o(1)}/p`$ by divisor multiplicity. There are boundedly
many such primes. The remaining signed coefficient is independent
of $`n`$, including the full $`e_c`$ sum. By W7 (21)–(22) and its
Buchstab summation this coefficient times $`N/(2LH)`$ equals
$`d_\xi(B)`$ up to a rapid error and $`o_\xi(1)`$; it is bounded at
each fixed $`\xi`$. On the other arm
$`\sum_{n\in J_+}Y(n)=(d_\xi(Y)+o_\xi(1))N/(2L)`$ by prime
summation on compact angular cells. No absolute interchange of
the signed $`e_c`$ sum with a growing-rank estimate is needed.

## 3. All treated boxes

Apply the order-ten Heath–Brown expansion of W7 Section 6 to
$`P(n)`$ in (C), imposing $`Y_0`$-roughness. Proper powers and nonsquarefree
$`n`$ cost $`o_\xi(1)`$ by divisor bounds and fixed-power roughness.
Use the same smooth subdivisions, relative log-power meshes,
and base-$`N`$ exponents on $`n`$ summing to $`1+O(1/L)`$.
All geometric inequalities below use the limiting sum one;
the fixed slack absorbs this perturbation. Ignore units.
Select the following cases before any auxiliary sieve divisor is
chosen; in particular the choice does not depend on $`e_c`$, $`e_b`$
or any band choice on a free slot. On a treated case open the
$`b'`$ test as in W7 Section 6, so the smooth modulus variable has
exponent $`\beta=y'-\nu e_b`$ and $`(2K_0+6)\omega\to0`$.

1. If a nonunit elementary position has exponent $`u<l`$, take it
as the short side of Lemma 3 with outside modulus $`e_b e_c`$ and
inside modulus $`A_0`$. Then $`\theta=O(K_0\xi)=o(\omega)`$,
$`\alpha=x'+o(1)`$, $`u\ge\omega-o(1)`$, and
$`4(.166601)+3l=.999764<1`$.
2. If some position has $`b_0<u<h_0`$, take outside modulus
$`A_0 e_b e_c`$, inside modulus one. Then $`\theta<u`$ since
$`.166601<b_0`$ and $`\theta+3u\le .166601+3h_0+o(1)<1`$.

In both cases the two other inequalities in W7 (9) follow from the
primed margins above. The coefficients have the auxiliary Siegel–Walfisz
property for the short side by the prime-slot argument of Section 6,
with roughness exponents $`\omega`$ and $`\xi`$ kept distinct.

All remaining elementary positions are free since $`l>.101`$.
Their exponents are gaps or highs. Let $`g',h'`$ count these blocks.
There are at most three highs.

3. With one high and at most two gaps, the high is at least
$`1-2b_0=.66676`$. Free it and round the progression as in Section 6:
the smooth length exponent is at least $`.66676-O(K_0\omega)`$
versus total modulus exponent at most $`.584+O(K_0\xi)`$.
With zero highs and at most two gaps there is no such tuple.
4. With two highs and at most two gaps, their sum is at least
$`.66676`$. With three highs and no gaps, the two largest sum to
at least $`2/3`$. Free the indicated pair. The exponent of the
fixed level product in the smooth switch (8), before the small
unit-removal divisor, is at most
$`\max(.166601+2b_0,.166601+1/3)+O(K_0\omega)<.49994`$
for sufficiently small $`\xi`$. Both freed lengths have exponent
at least $`.277-O(K_0\omega)`$, the smooth modulus variable is
above exponent $`.33`$, and its complementary length exceeds
exponent $`.40`$. Thus use the unit removal in W7 Section 6 with
fixed sufficiently small slack first, then sufficiently small
$`\xi`$; the extra common factor with $`N`$ is at most
$`N^{\lambda+2(2K_0+4)\omega}`$ in its notation.

This leaves only $`g'\ge3`$ or $`(g',h')=(1,3)`$:
two gaps and three highs are impossible, since $`2l+3h_0>1`$.

5. In these leftover boxes only, factor all the free positions into
their true prime atoms, still above $`Y_0`$. If an atom has exponent
below $`l`$, use that prime as the short variable in case 1. If any
subset has exponent in $`(b_0,h_0)`$, group that subset as the short
variable in case 2. The same margins hold. This grouping need
not respect the previous free positions: the expansion of the free
positions into ordered lists of their prime factors is exact.

Here are details on the separation in step 5. At fixed $`\xi`$ there
are at most $`1/\omega+O(1)`$ atoms. For each prescribed list length
one may label the primes and divide by the list factorial, discarding
collisions at power cost. Subdivide each prime dyad at relative width
$`L^{-T}`$, with $`T`$ sufficiently large at fixed $`\xi`$, freezing
the smooth free-position weights and logarithm on a finer mesh
than the original one. The choices use only the ordered tuple of
prime boxes with fixed tie-breaking, so after grouping there are
separate short and long coefficients. Siegel–Walfisz for the short
coefficient follows by fixing all but one prime, as in W7 Section 6.
The number of boxes costs fixed log powers in Lemma 3, not in
the band errors. End faces for a subset product near $`N^s`$,
$`s=l,b_0,h_0`$, can be discarded on a relative $`O_\xi(L^{-T})`$
strip using the sum of reciprocals of all integers there,
$`O_\xi(L^{-T}+N^{-s})`$, with fixed divisor moments and Cauchy
on the integers and their nonzero shifts. To work with $`\log_n`$
instead of $`\nu`$, one may first replace the cut by its $`\nu`$
version throughout the expansion and in the final atom table.
Their difference for the final table is supported in vanishing
angular strips, negligible in (C) at fixed $`\xi`$ by prime summation
in the principal term and a two-root upper on $`n`$ divisible by
the indicated subset product in the actual term. This upper uses
only roughness through $`X`$, with subset exponent at most $`.277+o(1)`$;
equivalently in (C) use the genuine $`B`$ comparison before opening.
All gap and high boundary conventions yield the same limit.

On treated boxes the band costs are exactly of the type in W7
Section 7. Extra prime-list factorizations in step 5 are normalized
by their factorials and give at most the original elementary
multiplicity. No position is freed after this step, and partitions
can be pooled in all nonnegative errors. On the model side sum
$`e_c`$ with its sign first, just as in W7. Thus the treated contribution
to the normalized discrepancy is $`o_{\rm it}(1)`$.

## 4. The untreated term before any further sieve opening

In the remaining boxes every atom is at least $`l`$ and no subset
has exponent in $`(b_0,h_0)`$. Two gap atoms sum to at least $`h_0`$:
their sum is at least $`2l>b_0`$, and the intermediate interval
was removed. Every block of two or more atoms is therefore high.
Every remaining integer has at most seven atoms. Indeed for a
list of $`k\ge2`$ atoms, summing all pair inequalities gives
$`k-1\ge\binom{k}{2}h_0`$, so $`k\le7`$.

Recombine the **unopened** leftover boxes in (C), with $`b'`$
genuinely rough and the entire $`e_c`$ expansion unchanged. Each
nonunit Möbius slot would have exponent at most $`.101+o(1)`$
and is absent. At fixed squarefree $`n`$ consider an unordered
partition of its atoms into $`j`$ nonunit blocks. Each block
is the product occupying one free position. The contribution
of this partition in the order-ten formula, with the logarithm
divided by $`\log n`$, is

$$
(j-1)!\sum_{s=j}^{10}(-1)^{s-1}\binom{10}{s}\binom{s-1}{j-1}
        =(-1)^{j-1}(j-1)!.
$$

Indeed the log position must be nonunit, the other $`j-1`$
positions can be chosen and permuted, and putting the log on
each possible block sums its relative weight to one.
The binomial identity follows by taking the coefficient of
$`z^{j-1}`$ in $`(1-(-z)^{10})/(1+z)`$.

For $`j\le3`$ there are no survivors; three gap blocks alone
cannot sum to one. For $`j\ge4`$ every partition is untreated
except $`j=4`$ with two gap singletons and two high blocks.
Indeed $`h'\le3`$, and two gaps and three highs are impossible.
If $`k=g+h\ge4`$, the sum over all $`j\ge4`$ equals

$$
-\left(1-(2^{k-1}-1)+(3^k-3\cdot2^k+3)/3\right)
$$

by the Stirling partition identity
$`\sum_{j=1}^k(-1)^{j-1}(j-1)!S(k,j)=0`$ for $`k>1`$
(the coefficient of $`z^k/k!`$ in $`\log(1+(e^z-1))`$).
For $`k\ge5`$ add back

$$
6\binom g2\,\big(2^{k-3}-1-(g-2)\big).
$$

After two gap singletons are chosen, partition the remaining
$`k-2\ge3`$ atoms in two nonempty blocks, excluding each split
that leaves a further gap singleton. For $`k=4`$ add $`6`$ only
if $`g=2`$. The possible counts and resulting coefficients are

| gap atoms | high atoms | coefficient |
|---:|---:|---:|
| 1 | 3 | −6 |
| 2 | 2 | 0 |
| 3 | 1 | −6 |
| 3 | 2 | 0 |
| 4 | 1 | 0 |
| 5 | 1 | 90 |
| 7 | 0 | 720 |

For this enumeration use $`h h_0+g h_0/2\le1`$ when $`g\ge2`$,
the bound $`l`$ for a single gap, and $`g b_0\ge1`$ when $`h=0`$.
In particular six gaps alone cannot reach one.

The resulting coefficient is precisely $`R(n)`$, independent of
the marked factors on $`m`$, the sieve divisors and the choice of
band cutoffs. The smooth partitions on the untreated terms sum
to one before this count; the representative exponent boundary
errors were handled above. In particular the exact same coefficient
multiplies the true and principal halves of $`\mathcal D(n)`$.
Consequently the unpriced piece cancels the entire $`R`$ term of
(C), proving (A). This is not an equidistribution assertion
for any individual packet.

## 5. Projection and finite cut

On ranks one to three the W7 Section 8.2 identity now reads
$`Z_e+2B=P-2C`$ up to the same half-wall error.
For a mark at rank three, both primes other than the first mark are larger
than $`1/2-a_*>.333`$ in angle, the $`b`$ one smaller than
the other. Thus only the first two angles can be the prescribed
marks and the inner filter is one. Using W7 (25) and (A) gives

$$
\frac GH+E_\xi(V,P)-2E_\xi(B,R)
   =1-2d_\xi(C)+2[C,P]_\xi
       +O(e(1+\log(1/e)))+o_{\rm it}(1).
$$

In particular the correction has a minus sign and is centered
at $`d_\xi(B)d_\xi(R)`$, not merely at the integral of $`B`$.

For the unmarked upper sector $`t_1\ge a_*`$ its central angular
mass $`I(a_*)`$ is W7 Section 8.3's integral with the new lower
limit. Substituting $`u=x/(1-x)`$ gives

$$
I(a_*)=2\sum_{j\ge1,\ j\ {\rm odd}}
 \frac{(1/3)^j-(833/4167)^j}{j^2}
 +\operatorname{Li}_2(1/3)-\operatorname{Li}_2(1/2)
 +\frac{\log^2 3-\log^2 2}{2}.
$$

For smaller $`x`$ the two other central angles have reciprocal
product below 8. The horizontal and vertical margin losses
therefore total at most $`8\kappa+16\kappa\log(1/\kappa)`$
as in W7. This gives $`1-2d_\xi(C)>.15823`$; a directed check
is below. The truncated series have total error below $`10^{-16}`$
by geometric summation, and $`\log 10<2.303`$ by the displayed
exponential sum.

~~~python
from fractions import Fraction as F
from math import factorial

def poly(p,odd=False):
    return sum(p**j/(j*j) for j in range(1,61) if not odd or j%2)
def logs(p):
    return 2*sum(F(1,j*p**j) for j in range(1,61,2))
I=2*(poly(F(1,3),True)-poly(F(833,4167),True))
I+=poly(F(1,3))-poly(F(1,2))+(logs(2)**2-logs(3)**2)/2
assert sum(F(2303,1000)**i/factorial(i) for i in range(19))>10
k=F(1,10**7)
J=I+F(1,10**16)+8*k+16*k*7*F(2303,1000)
assert 1-2*J>F(15823,10**5)
~~~

Finally W7 (27) bounds the rank tail and small-angle faces of
$`V`$. The same proof for $`B`$ alone works against $`|R|`$: in (28)
the opposite arm only has to be rough through $`N^{.001}`$,
and the multiplier is bounded by 720. The omitted rank-three
case in (27) already lies away from the small faces since
$`t_1\ge\kappa`$ whenever the mark occurs there, and it has no
rank tail. The reference measure of $`|R|`$ is fixed and finite.
Thus the total error for the two truncations is
$`O_{e,\Phi,r}(r^{-K}+\sqrt\delta)`$ for each fixed $`r>1`$ in
the iterated limsup. Drop the nonnegative $`2[C,P]_\xi`$, then
choose $`e`$ sufficiently small, $`K\ge7`$ sufficiently large and
$`\delta<\kappa/4`$ sufficiently small. For the resulting compact
tests the left side of (B) is independent of $`\xi`$ for
$`\xi<\delta/2`$ and large $`N`$. Taking a strict margin proves (B).

To force a positive lower limit of $`G/H`$ one still needs an
independent upper bound on the combined discrepancy below .1582
by a fixed margin. Neither the projection nor the numerical
area calculation supplies that upper bound.

