# A divisor-weight transfer to five composite ranks on a fixed Goldbach line

This note uses the [one-seventh preprint](../papers/gpt-zl-one-seventh-divisor-window/paper.md)
(W7, revision 99d4c25bdba1e8c96ec2a379e5cd98cdde19bffd), specifically its
Lemma 3, the smooth switch (8), the band estimates of Sections 5–7,
and the low-rank and tail arguments in Sections 8–9. These are analytic
inputs, not conclusions of the finite check below. The added term uses genuine composite pairs at the same target. The
result is a sufficient criterion, not a proof of a positive prime-pair
count. Its numerical threshold must not be compared as a bound for
W7's original statistic.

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

Fix $`a_*=1817/10000=.1817,\ \kappa=10^{-7},\ \sigma=\kappa/10`$ and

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

The second arm has the following nonnegative function $`R_+`$, zero
unless squarefree. Put

$$
l=.09099,\qquad b_0=.18172,\qquad h_0=.2727.
$$

If any prime angle is below $`l`$ or any subset sum is in
$`(b_0,h_0)`$, set $`R_+=0`$. Otherwise at rank $`k`$ put

$$
R_+(n)=
\begin{cases}
 0,&k\le2,\\
 2^{k-1}-2,&k\ge3.
\end{cases}
$$

This uses just ranks three through seven with values 2, 6, 14, 30, 62.
Indeed any two atoms sum to at least $`2l>b_0`$ and therefore to at
least $`h_0`$. Summing all pair inequalities yields
$`k-1\ge\binom k2 h_0`$, so $`k\le7`$ for $`k>1`$.

The marked transfer and its application are

$$
E_\xi(B,P)-E_\xi(B,R_+)=o_{\rm it}(1),                                  \tag{A}
$$

$$
\frac GH+E_\xi(V^{K,\delta},P)-2E_\xi(B^{K,\delta},R_+)\ge .2481            \tag{B}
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
and prime $`a`$. Here $`ab<N^{.591}`$ and a fixed-parameter strip has
reciprocal mass tending to zero with its width. Primes shared with
$`N`$ cost a power on these rough rows.

Write $`m=abc`$, $`d=d_b d_c`$, $`d_b\mid b,d_c\mid c`$,
$`A_0=a d_b d_c`$, $`b=d_b b'`$, $`c=d_c c'`$. With
$`x'=\nu A_0,\ y'=\nu b'`$, throughout a small fixed enlargement,

$$
x'\le .181701,\qquad x'+y'>1/2,\qquad x'+2y'<1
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

For $`Y=P,R_+`$ separately, one has

$$
E_\xi(B,Y)=H^{-1}\sum_{n\in J_+}Y(n)\mathcal D(n)
                +o_{\rm it}(1).                                      \tag{C}
$$

Indeed the square and nonunit deletions of W7 Section 5 still cost
a power; $`R_+`$ is supported on integers rough to $`N^{.09}`$ for large
$`N`$. The actual $`c'`$ opening error uses W7 Section 7: $`R_+\le62`$
and the unmarked small primes on the second arm are excluded.
In the principal part the unit mask is automatic for $`P`$. For
$`R_+`$ it may be dropped at power cost: for a fixed $`n`$ sharing a
prime $`p>N^{.09}`$ with $`M`$, the reciprocal sum over multiples of
$`p`$ costs $`N^{o(1)}/p`$ by divisor multiplicity. There are boundedly
many such primes. The remaining signed coefficient is independent
of $`n`$, including the full $`e_c`$ sum. By W7 (21)–(22) and its
Buchstab summation this coefficient times $`N/(2LH)`$ equals
$`d_\xi(B)`$ up to a rapid error and $`o_\xi(1)`$; it is bounded at
each fixed $`\xi`$. On the other arm
$`\sum_{n\in J_+}Y(n)=(d_\xi(Y)+o_\xi(1))N/(2L)`$ by prime
summation on compact angular cells. No absolute interchange of
the signed $`e_c`$ sum with a growing-rank estimate is needed.

## 3. A smoothed divisor comparison on the actual line

For each positive integer $`n`$ put

$$
T(n)=2-\frac12\tau(n),\qquad
\mathcal L(Y)=H^{-1}\sum_{n\in J_+}Y(n)\mathcal D(n).
$$

We claim

$$
\mathcal L(1_{P^->Y_0}T)=o_{\rm it}(1).                              \tag{D}
$$

There is **no** prime weight, logarithm or squarefree cut in (D).
The two terms here count all integers and all **ordered** factorizations
$`n=uv`$ respectively, including units. Use only smooth dyadic weights
and W7 Section 6's nonnegative relative $`L^{-T_0}`$ subdivisions,
splitting off an actual unit when necessary. Enlarge the $`n`$ boxes
slightly inside $`0<n<N`$ and discard the endpoint strips of $`J_+`$,
paying $`o_\xi(H)`$ before normalization by Cauchy and fixed divisor
moments on $`n,N-n`$ as there. The same holds for polygon-edge boxes
using $`ab\mid m`$ or reciprocal summation. All fixed powers of logarithms
in the box counts are paid from power savings or arbitrary log
savings, never from the rapid sieve errors.

Apply the W7 band expansion through $`X`$ to $`b'`$, retaining the exact
unit condition with $`N`$. Thus

$$
b'=e_b r,\quad q=A_0 e_b e_c,\quad M=qr,\quad
(q,N)=(r,N)=1,\quad \eta=(2K_0+4)\omega=o(1).
$$

Here and below the last smallness refers to $`\xi\downarrow0`$.
Neither $`(e_b,e_c)=1`$ nor $`(q,r)=1`$ is required. Our size bounds are

$$
\nu q\le .181701+2\eta,\quad
\nu r\ge .3182-\eta,\quad \nu M\le .591+\eta.
$$

First choose the following cases on the unsieved mesh, independently
of **every** auxiliary sieve divisor, including $`e_b,e_c`$. Ties of
dyad lengths can be frozen; no unsmoothed diagonal cut is needed.

* For the constant term, free the single position of length
  $`N^{1+o(1)}`$ by the band replacement through $`Y_0`$.
* For a pair with the smaller exponent at most $`.30`$, keep the
  smaller position genuinely $`Y_0`$-rough and free the larger by that
  replacement. Its exponent is at least $`.70-o(1)`$.
* Otherwise free both positions through $`Y_0`$.

In the first two cases write $`n=c_*t`$ including the band divisor of
the freed slot in $`c_*`$. Then $`c_*\le N^{.30+\eta+o(1)}`$. If
$`(c_*,M)>1`$ both terms vanish by $`(M,N)=1`$. Otherwise the actual
progression in $`t`$ has one class modulo $`M`$; in the principal term
use $`1_{(t,M)=1}/\varphi(M)`$. The continuous parts agree by unit
inclusion-exclusion. Rounding with partial summation costs
$`N^{o(1)}`$ per modulus and fixed factor. With their divisor-bounded
multiplicities there are at most $`N^{.891+2\eta+o(1)}`$ choices,
including the single-position case. This saves a fixed power.

In the last case let $`n=c_*d t`$ with $`c_*`$ the product of the two
band divisors, $`c_*\le N^{2\eta}`$. Order the freed lengths $`D\le U`$;
$`c_*DU\asymp N`$ and each exponent is at least $`.30-\eta-o(1)`$.
Since $`(qr,N)=1`$ insert $`(c_*d,qr)=1`$ in both terms; the model
numerator is then $`1_{(t,qr)=1}`$. Keep the common condition as
$`(r,N)=1`$ is expanded over $`w\mid(r,N)`$. For $`w>N^\lambda`$
with $`\lambda=.01`$ the actual divisibility forces $`w\mid n`$, so
fixed divisor multiplicities on $`n,N-n`$ bound this part by
$`O(N^{1+o(1)}/w)`$ per $`w`$; the same holds in the model by
reciprocal summation. Sum over divisors of $`N`$.

For smaller $`w`$ substitute $`r=wr'`$ and use W7 (8) with

$$
 a=qw,\quad c=c_*,\quad (x,t,v)=(d,t,r'),\quad
 z=qwc_*,\quad R=\operatorname{length}(r').
$$

If $`(qw,c_*)>1`$ both terms are zero. Otherwise the level and the
common factor satisfy

$$
 z\le N^{.181701+\lambda+4\eta},\qquad
 (N,z)\le N^{\lambda+2\eta}.
$$

The latter uses $`(q,N)=1`$. Both freed lengths, $`R`$ and $`N/(qwR)`$
exceed $`N^{.2}`$, by the displayed size bounds. The smooth mesh gives
positive dyadic supports, log-power scaled derivative bounds and
$`c_*dt<N`$ on the whole support. Thus (8) saves a fixed power
relative to $`N/(qwc_*)`$: its parenthetical terms are bounded by

$$
 N^{(.181701+2\lambda+6\eta-1/2)/2}
      + N^{\lambda+2\eta-.2}.
$$

The reciprocal sum in $`q,w,c_*`$ with all fixed-factor descriptions
has only fixed divisor and logarithmic losses. These applications
of (8) involve the full denominator $`\varphi(qwr')`$; its hypotheses
do not require $`(r',N)=1`$.

For the replacement errors pool the nonnegative meshes before
taking absolute estimates, as in W7 Section 7. There are at most
four opened positions, namely $`b',c'`$ and two on $`n`$, and the total
multiplicity of the ordered pairs at each $`n`$ is $`\tau(n)`$. The
actual estimate (24) with short labels and designated prime hits
is therefore unchanged. In the model sum $`e_c`$ with its sign first
at each fixed $`n,A_0,b'`$; no case or band choice above depends
on $`e_c`$. The one-root estimate and reciprocal argument following
(24) apply, including the rate $`1/p`$ when $`p\mid b'`$. In particular
there is no growing unsigned $`e_c`$ cost multiplied by a rapid error.
This proves (D).

## 4. Remove the forbidden subsets and recombine

Return to the original $`\mathcal D`$ in (D), **before** opening $`b'`$
or any $`n`$-side slot. Nonsquarefree $`Y_0`$-rough integers cost
$`O_\xi(N^{1-\omega+o(1)})`$ before normalization, by summing
$`p^2\mid n`$ over $`p>Y_0`$ with divisor-bounded multiplicities and
the reciprocal bound for the model. At squarefree rank $`k`$,
$`T=2-2^{k-1}`$ is constant. Work initially with $`\nu`$ in the
subset tests. We show that the terms with an atom below $`l`$ or
a subset in $`(b_0,h_0)`$ have total normalized discrepancy
$`o_{\rm it}(1)`$.

At fixed $`\xi`$ label the at most $`1/\omega+O(1)`$ prime factors of
$`n`$ and divide by the factorial of their number. After the preceding
square deletion repeated primes can be reinserted in grouped sums
at the same negligible cost. Subdivide each prime dyad at relative
width $`L^{-T_0}`$. Away from edge boxes choose the first eligible
atom in a fixed ordering, or failing that the first eligible subset.
This choice uses only the unsieved list of prime boxes. No selection
or rank restriction depends on any auxiliary sieve divisor. The
selected product $`i`$ and the complementary product $`v`$ give separate
coefficients in a product box. The absolute count of all labeled
assignments divided by their factorial is at most one per integer
even if repetitions are allowed. Including $`T`$ it is bounded by
$`2+\tau(n)`$, so the pooled band estimates remain uniform.

To discard edge boxes where a subset product is within relative
$`O_\xi(L^{-T_0})`$ of $`N^s`$ for $`s=l,b_0,h_0`$, sum over all integers
in the strip as divisors of $`n`$. Their reciprocal mass is
$`O_\xi(L^{-T_0}+N^{-s})`$. Cauchy with fixed divisor moments
on the line and in the model makes this negligible for sufficiently
large fixed $`T_0`$. Endpoint and polygon estimates are as in Section 3.
After the choices, open $`b'`$ through $`X`$ as there. The band error is
handled with genuine roughness on $`n`$; the selected terms and their
weights were fixed before this opening, which permits summing the
$`e_c`$ expansion with its sign first. No $`n`$-slot is opened in this step.

Use Lemma 3 of W7 with the following outside and inside modulus
variables, and the smooth modulus variable $`r`$ of exponent
$`\beta=y'-\nu e_b`$. Write $`u`$ for the exponent of $`i`$.

1. For a small atom use outside $`e_b e_c`$, inside $`A_0`$.
   Here $`\theta\le 2(2K_0+4)\xi=o(\omega)`$, $`\alpha=x'`$,
   $`u\ge\omega-o(1)`$, and
   $`4(.181701)+3l=.999774<1`$.
2. For the subset use outside $`A_0 e_b e_c`$, inside one.
   Here $`\theta\le .181701+o_{\xi\downarrow0}(1)<b_0\le u`$,
   $`\alpha=0`$, and $`.181701+3h_0=.999801<1`$.

Thus $`\theta<u`$ and $`\theta+4\alpha+3u<1`$ with fixed margins
at each sufficiently small fixed $`\xi`$ and large $`N`$. In both cases

$$
 \theta+\alpha+\beta=x'+y'+\nu e_c>1/2,\qquad
 \theta+\alpha+2\beta=x'+2y'+\nu e_c-\nu e_b<1
$$

by the primed margins for $`\xi`$ sufficiently small. In the first
case $`A_0`$ is $`X`$-rough and coprime to $`e_b e_c`$ since the latter
has only primes through $`X`$. Both outside variables are units
modulo $`N`$. Remove $`(i,N)>1`$ while $`i`$ is rough at cost
$`N^{1-\omega+o(1)}`$ before normalization, as in W7 Section 6.
The auxiliary Siegel–Walfisz condition (10) follows by fixing all but
one prime of $`i`$, applying prime Siegel–Walfisz on that interval,
excluding divisors of the auxiliary integer and $`N`$, and summing
the other primes reciprocally; each prime exceeds $`Y_0`$. The
$`v`$ majorant is supported on the slightly enlarged product interval
with $`iv<N`$. After preselecting dyads of $`e_b,e_c`$ the smooth weights
on $`e_b r`$ meet (11); descriptions of the moduli have fixed divisor
multiplicity, bounded for $`A_0`$ at fixed $`\xi`$. For fixed prime boxes
the short and long coefficients are independent of these descriptions,
so W7 Section 6's maximizing-description and phase argument applies.
The estimate has arbitrary logarithmic saving at each fixed $`\xi`$,
enough for the separated mesh. This proves the asserted removal.

On survivors $`T=1`$ at primes, $`T=0`$ at rank two, and
$`T=-(2^{k-1}-2)`$ at higher ranks. Every survivor atom is at least
$`l`$, so $`Y_0`$-roughness is automatic. No logarithm or prime-power
conversion is required. The resulting term of (D), on both the
true and the principal halves of $`\mathcal D`$, is therefore
$`\mathcal L(P)-\mathcal L(R_+)`$ with the temporarily chosen $`\nu`$
convention.

To return to $`\log_n`$ in $`R_+`$, use (C) with either convention:
both are compact finite lists on the second arm, differing only on
vanishing angular strips. In the model these have vanishing mass.
In the genuine bracket fix the indicated subset product $`f`$ on $`n`$,
of exponent at most $`.2727+o(1)`$. For each such product the
two-root upper through $`X`$ on the remaining linear forms costs
$`O_\xi(H/f)`$ since $`f`$ is rough and $`N/f`$ has a fixed power length.
At fixed $`\xi`$ its reciprocal sum in a vanishing angular strip tends
to zero by prime summation over the bounded lists. The marked
multiplicity on $`m`$ is bounded at this fixed cut. This comparison
takes place before opening the bands, not with an absolute sum
over $`e_c`$. Combining (C) and (D) proves (A).

## 5. Projection and finite cut

On ranks one to three the W7 Section 8.2 identity now reads
$`Z_e+2B=P-2C`$ up to the same half-wall error.
For a mark at rank three, both primes other than the first mark are larger
than $`1/2-a_*>.318`$ in angle, the $`b`$ one smaller than
the other. Thus only the first two angles can be the prescribed
marks and the inner filter is one. Using W7 (25) and (A) gives

$$
\frac GH+E_\xi(V,P)-2E_\xi(B,R_+)
   =1-2d_\xi(C)+2[C,P]_\xi
       +O(e(1+\log(1/e)))+o_{\rm it}(1).
$$

In particular the correction has a minus sign and is centered
at $`d_\xi(B)d_\xi(R_+)`$, not merely at the integral of $`B`$.

For the unmarked upper sector $`t_1\ge a_*`$ its central angular
mass $`I(a_*)`$ is W7 Section 8.3's integral with the new lower
limit, namely

$$
 I(a_*)=\int_{a_*}^{1/4}\frac{-\log(1-2x)}{x(1-x)}\,dx
            +\int_{1/4}^{1/3}\frac{\log((1-2x)/x)}{x(1-x)}\,dx.
$$

Substituting $`u=x/(1-x)`$ gives

$$
I(a_*)=2\sum_{j\ge1,\ j\ {\rm odd}}
 \frac{(1/3)^j-(1817/8183)^j}{j^2}
 +\operatorname{Li}_2(1/3)-\operatorname{Li}_2(1/2)
 +\frac{\log^2 3-\log^2 2}{2}.
$$

For smaller $`x`$ the other two central angles have product bounded
below by $`(1/2-a_*)/2`$ by fixing their sum and using the upper
wall at one half. Their reciprocal product is below 8. The horizontal and vertical margin losses
therefore total at most $`8\kappa+16\kappa\log(1/\kappa)`$
as in W7. This gives $`1-2d_\xi(C)>.24814`$; a directed check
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
I=2*(poly(F(1,3),True)-poly(F(1817,8183),True))
I+=poly(F(1,3))-poly(F(1,2))+(logs(2)**2-logs(3)**2)/2
assert sum(F(2303,1000)**i/factorial(i) for i in range(19))>10
k=F(1,10**7)
J=I+F(1,10**16)+8*k+16*k*7*F(2303,1000)
assert 1-2*J>F(24814,10**5)
~~~

Finally W7 (27) bounds the rank tail and small-angle faces of
$`V`$. The same proof for $`B`$ alone works against $`R_+`$: in (28)
the opposite arm only has to be rough through $`N^{.001}`$,
and the multiplier is bounded by 62. First discard rows sharing
a prime with $`N`$: that prime necessarily exceeds $`N^{.09}`$,
so the discarded weighted count is $`O_\xi(N^{1-.09+o(1)})`$
at each fixed cut. The remaining exposed product is a unit modulo
$`N`$ as required there. The omitted rank-three
case in (27) already lies away from the small faces since
$`t_1\ge\kappa`$ whenever the mark occurs there, and it has no
rank tail. The reference measure of $`R_+`$ is fixed and finite.
Thus the total error for the two truncations is
$`O_{e,\Phi,r}(r^{-K}+\sqrt\delta)`$ for each fixed $`r>1`$ in
the iterated limsup. Drop the nonnegative $`2[C,P]_\xi`$, then
choose $`e`$ sufficiently small, $`K\ge7`$ sufficiently large and
$`\delta<\kappa/4`$ sufficiently small. For the resulting compact
tests the left side of (B) is independent of $`\xi`$ for
$`\xi<\delta/2`$ and large $`N`$. Taking a strict margin proves (B).

To force a positive lower limit of $`G/H`$ one still needs an
independent upper bound on the combined discrepancy below .2481
by a fixed margin. Neither the projection nor the numerical
area calculation supplies that upper bound.

## Composite-only uncentered variant

With a flat-near-zero mark, the center calculation in the [uncentered four-packet note](one-sixth-uncentered-composite-criterion.md) applies unchanged: the two residual angular masses here are still bounded away from zero. Likewise its compact linear-weight transfer applies to this new high-rank test. Thus, writing $`c_*=1-2d(C)>.24814`$, the same argument gives $`g-[V^{K,\delta},E_{J,\epsilon}]-2[B^{K,\delta},R_+]\ge 2c_*-\mathrm{err}`$, with successively chosen compact cutoffs. In particular .4962 is a safe constant in this raw form. This is the same sufficient test after changing its center, not an extra contribution. Neither formulation supplies the needed arithmetic estimate.
