# A disjoint three-tag contribution to the signed finite composite square

Use the [finite-square](finite-composite-self-correlation.md) normalization $`H_N=C_NN/L^2`$, $`L=\log N`$,
$
 [F,V]=H_N^{-1}\!\!\sum_{\substack{n+m=N,\ (n,N)=1\\ n,m>N/L^4}}F(n)V(m)
$
for each even $`N\to\infty`$. Write $`P`$ for the prime indicator and
$
 Q(n)=\sum_{d\mid n}\mu(d)g(1-2\log_n d),\qquad
 g(t)=3t_+^4-2t_+^6,\qquad
 W_{25}=\mu^2 Q\,1_{P^->N^\delta,\ 2\le\Omega\le25},\qquad
 \delta=10^{-30}.
$
Here $`P^-`$ denotes the least prime factor. All angular masses $`d(F)`$
use the unordered simplex measure
$`\prod_i x_i^{-1}dx_1\cdots dx_{h-1}/h!`$, $`\sum x_i=1`$, at rank $`h`$.

**New support.** For a squarefree integer $`n`$ of rank 4 through 7,
take its three least factors with exponents $`x<y<z`$ in base $`N`$.
Let $`R`$ be the quotient after removing these factors, and put
$
 U=x+y+z,\quad Y=1-U,\quad D=\tfrac12-U,\quad a=2Y/15,\quad b=D/2 .
$
Define $`\mathcal S_3`$ by
$
 x>\delta,\qquad U<7/22,\qquad z<\min(b,Y/5),\qquad
 P^-(R)>N^{v_0},\quad v_0=\max(z,a).
$
The first two labels do not qualify for the [previous two-tag support](symmetric-signed-core.md)
$`\mathcal S_2`$: the third label satisfies $`6z<1-x-y`$, while
$`\mathcal S_2`$ requires $`6z>1-x-y`$. Write
$`K_3=-Q\,1_{\mathcal S_3}`$ and $`K_{3,<}=K_3 1_{n<N/2}`$.
We obtain the following unconditional signed lower bound, including
both signs of the other summand:
$
 2[-K_{3,<},W_{25}]\ \ge\ .44045+o(1).
$
Thus the contribution to $`[W_{25},W_{25}]`$ from
$`\min(n,m)\in\mathcal S_2\cup\mathcal S_3`$ is at least
$`1.3518+.44045=1.79225`$, up to $`o(1)`$. The selection is on the
**smaller** summand only. Unit rows have no diagonal for $`N>2`$.
This addition uses disjoint subsets; it is not a lower bound on the
whole signed square.

**Uniform sign and weight.** For $`v_0\le v\le b`$ impose the stronger
restriction $`P^-(R)>N^v`$. Define $`c(U,v)`$ as the minimum of
$
\begin{split}
 c_4&=192Y(10Y^2-3),\\
 c_5&=32(240Y-72/Y)v(Y-v),\\
 c_6&=46080v^2(Y-2v),\\
 c_7&=\frac{92160v^3(Y-3v)}
               {\sqrt{U^2+3v^2+(Y-3v)^2}}.
\end{split}
$
All four bounds are positive since $`Y\ge15/22`$, and nondecreasing
in $`v`$ since $`v\le b\le Y/4`$. In particular the denominator in
$`c_7`$ decreases with $`v`$. On each surviving row of rank 4 through 7,
$
 -Q(n)\ge xyz\,c(U,v)+o(1).
$
To see this use angles in base $`n`$, summing to one, until the last
step. They differ from the displayed ones by $`O(\log L/L)`$; the
actual residual angles are at least $`v`$. All estimates extend
uniformly to the closed limits, and the positive lower margin remains
fixed because $`x>\delta`$.

* At rank four the centered difference gives
  $`Q=192\prod x_i(3-10\sum x_i^2)`$. The last angle is $`Y`$,
  so retaining only $`Y^2`$ in the sum gives $`c_4`$.
* At rank five let $`Z`$ be the sum of independent centered uniforms
  of radii $`x_i`$, with density $`\psi`$. The fifth distributional
  derivative of $`g`$, integrated over the difference box, gives
  $`-Q=32\prod x_i(720\,\mathbb E|Z|-72\psi(0))`$.
  Removing the first three uniforms can only decrease the absolute
  moment and increase the maximum density, attained at zero by symmetry
  and unimodality. For the two remaining radii $`s\ge t`$, $`s+t=Y`$,
  the density at zero is $`1/(2s)\le1/Y`$, and
  $`\mathbb E|Z_{\rm rem}|=s/2+t^2/(6s)\ge Y/3`$ since the difference
  is $`(s-t)^2/(6s)`$. Also $`st\ge v(Y-v)`$. This gives $`c_5`$.
* At rank six $`Q=-46080\prod x_i`$; the remaining three-angle product
  is at least $`v^2(Y-2v)`$.
* At rank seven write $`Q=3Q_4-2Q_6`$ for the two scalar ramps.
  Five centered differences of $`t_+^4`$ give a nonnegative symmetric
  unimodal convolution. The last two differences at the origin give
  $`Q_4\le0`$, by comparing the sum and absolute difference of their
  radii. Moreover $`Q_6=720\cdot128\,\psi(0)\prod x_i`$, now for seven
  uniforms. Their variance is $`S/3`$, $`S=\sum x_i^2`$, so that
  $`\psi(0)\ge1/(2\sqrt S)`$: a centered uniform of the same maximum
  density minimizes the second moment. The residual product is at
  least $`v^3(Y-3v)`$, and $`S\le U^2+3v^2+(Y-3v)^2`$.
  These product and square-sum extrema follow by moving all excess
  above $`v`$ into one coordinate. This proves $`c_7`$.

**Sieve before imposing the rank cap.** Temporarily allow all residual
ranks satisfying the same label and roughness tests. Each selected
integer has a unique triple of least primes, as the quotient is
rougher than the largest tag. Its quotient cannot be 1 since
$`n>N/L^4`$ and $`U<7/22`$. On these rows use the nonnegative weight
$
 F=xyz\,c\bigl(U,\min(b,\log_N P^-(R))\bigr),
$
and zero elsewhere. Put $`F_< = F1_{n<N/2}`$. For each fixed triple
use the initial layer $`c(U,v_0)`$ at $`v_0`$, followed by all positive
increments $`d_v c(U,v)`$ up to $`b`$, charging a row only for the
levels at which it survives. Equalities at one cutoff do not affect
this continuous weight.

Ordinary Bombieri--Vinogradov on the opposite prime gives the same
lower sieve as for two tags. For the marked product $`M`$ the
prefactor is $`1/\varphi(M)`$. The quotient sieve has level
$`N^{D-\epsilon}`$ and local densities $`1/(\ell-1)`$ outside $`MN`$;
the combined modulus lies below $`N^{1/2-\epsilon}`$. As before one
first freezes narrow cells with downward level slack. Divisor-power
multiplicity is absorbed by Cauchy and the trivial discrepancy bound;
excluding repeated factors and nonunit rows costs a power saving,
since all tags have exponent at least $`\delta`$. Omitting factors
of $`M`$ from the sieve changes its principal factor by $`1+o(1)`$.
The opposite prime is above $`N/2`$ and hence its radial mass is
halved before doubling. The lower linear-sieve price per harmonic tag
measure in $`2[F_<,P]`$ is
$
 f_U(v)=\frac4D\log(D/v-1),\qquad 2\le D/v\le15/4 .
$
The lower price before the slack limit is zero if the ratio falls
below two. These estimates apply first to finite lower step partitions;
then refine and let the slack tend to zero. The removed endpoints cost
$`o(H_N)`$.

Integration by parts gives
\(c(U,v_0)f_U(v_0)+\int_{v_0}^b f_U\,d_v c
=\int_{v_0}^b4c(U,v)\,dv/(v(D-v))\).
The three harmonic denominators cancel $`xyz`$. The ordered section
at fixed sum $`U`$, with each of the three coordinates between
$`\delta`$ and $`w`$, has area in two free coordinates
$
 A_\delta(U,w)=\frac{(U-3\delta)_+^2-3(U-w-2\delta)_+^2
                +3(U-2w-\delta)_+^2-(U-3w)_+^2}{12},
$
by inclusion--exclusion followed by division by $`3!`$. Therefore
$
 2[F_<,P]\ \ge\
 \int_0^{7/22}\int_a^b
 \frac{4 A_\delta(U,\min(v,Y/5))\,c(U,v)}{v(D-v)}\,dv\,dU+o(1)
 \ \ge\ .466633850814+o(1).
$

**Full debit for the rank overcount.** If $`R`$ has $`j`$ factors,
then $`2jY/15<Y`$, so $`j\le7`$. The lower test just used includes
unwanted $`j=5,6,7`$, of total ranks 8, 9 and 10. Pay the entire
weight $`F`$ on them, even when $`Q=0`$; do not assume a sign for
rank nine. Put $`v_j=\min(b,Y/j)`$. The smallest residual angle is
at most $`Y/j`$, whence $`z\le v_j`$ and the coefficient in $`F`$
is at most $`c(U,v_j)`$. The residual unordered angular density at sum
$`Y`$ is bounded above by
$
 B_j(Y)=
 \frac{(Y-ja)^{j-1}}
      {(j-1)!\,j!\, a^{j-1}(Y-(j-1)a)}
 =\frac{15(15-2j)^{j-1}}
      {2^{j-1}(17-2j)(j-1)!\,j!\,Y}.
$
Indeed the numerator divided by $`(j-1)!`$ is the translated simplex
volume, and the product of its coordinates is at least
$`a^{j-1}(Y-(j-1)a)`$. There is no further choice factor: the three
least labels are ordered, and the other $`j`$ labels are unordered.

The unconditional compact switched upper price $`8d`$ from the
finite-square calculation applies with $`F`$ restricted to each of
these ranks, by ordinary product BV and upper sieving the opposite
variable to $`N^{1/4-o(1)}`$ in the limiting-level sense. The
selected $`n<N/2`$ halves the source mass, cancelling the outside
factor two. The three debits are thus bounded by
$
 8\int_0^{7/22} A_0(U,v_j)c(U,v_j)B_j(Y)\,dU
 \ \le\ .026020835770,\quad .000158935043,\quad .000000007035
$
respectively, up to $`o(1)`$. The fixed-rank angular transfers allow
the displayed linear cuts by finite cell approximation. The same
compact bound applied to the indicator of the retained ranks absorbs
the uniform $`o(1)`$ in the pointwise comparison. Consequently
$
 2[K_{3,<},P]\ge .440454072966+o(1).
$

**Return to the actual square.** In the notation of the finite-square
proof, $`Q_*=P+W_{25}+C_{25}`$, with
$`d(|C_{25}|)\le44\cdot10^{-12}`$.
The compact zero-slope transfer gives $`[K_{3,<},Q_*]=o(1)`$.
The one-mark upper price $`7000`$ for any part of $`|Q|`$ through
rank seven, followed by the original tail and axis limits on
$`|C_{25}|`$, gives
$
 2[-K_{3,<},W_{25}]
 \ge .440454072966-14000\cdot44\cdot10^{-12}+o(1)
 > .44045+o(1).
$
This uses no GRH or distribution hypothesis beyond the preceding
unconditional estimates. The contribution of the disjoint complement
can be negative, and no claim of positivity for the full square follows.

**Directed verification.** The accompanying `verify_three_tag_signed_core.py` uses $`512^2`$
rational cells in $`22U/7`$ and $`(v-a)/(b-a)`$. Only for the gross
lower integral replace $`\delta`$ by $`10^{-6}`$, decreasing its
section. At fixed $`w`$, $`A_\delta`$ is symmetric unimodal in $`U`$
as a triple interval convolution; take the smaller endpoint value,
using the least allowed $`w`$. The gross denominator is bounded above
using the largest $`D,v`$ since $`v\le D/2`$. In the coefficient use
the smallest $`Y,v`$ in the numerators and the largest $`U,Y`$ with
the least $`v`$ in the seventh-rank square root. In the debits use
the largest $`v_j,Y`$ in the numerator and the smallest $`U,Y`$
with the largest $`v_j`$ for the root; $`v_j`$ remains below one
quarter of even the smaller $`Y`$ in each cell. For the area upper,
use the largest wall, bounding positive squares at the upper sum
and negative ones at the lower. Integer square roots and directed
rounding at scale $`10^{12}`$ give the displayed constants.
