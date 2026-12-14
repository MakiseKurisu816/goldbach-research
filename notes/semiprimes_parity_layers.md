# What the all-rank parity comparison pays for one rough cofactor

This is an exact continuous-model calculation, not an assertion about the
joint law of the integers summing to a fixed target. It concerns the
ordinary one-cofactor **linear-sieve brackets** specified below. It is
not a statement about general progression tests, two-arm dispersion
estimates or arbitrary mean squares beyond the half level.

Use the [simplex and normalization conventions](semiprimes_parity_gate.md).
For a fixed floor $`\delta>0`$ let $`d=d_\delta`$ sum the unordered
rank-$`h`$ intensities $`(h!)^{-1}\prod_i t_i^{-1}`$ on the sum-one
simplex with all $`t_i>\delta`$, using the first $`h-1`$ coordinates as
Lebesgue variables. Put $`\lambda=(-1)^h`$. In **half-bracket units**
the comparison joint intensity is
$
             (1-\lambda(\mathbf t)\lambda(\mathbf u))\,
                  d(\mathbf t)d(\mathbf u).
$
It is nonnegative and has zero prime-prime mass. Multiply all
bilinear prices by two for the [finite-square units](https://github.com/MakiseKurisu816/goldbach-research/blob/1c1c00708bfd7adaaf22055aed10553931bfd8a8/notes/finite-composite-square-proof.tex).
No normalization to a conditional probability is intended.

## Exact price at fixed tags

Fix the whole opposite profile $`\mathbf u`$ and a list of $`j\ge0`$
ordered, distinct selected labels on the first profile, of angles
$`t_i>\delta`$ and total $`T<1`$. Write
$
             Y=1-T,\qquad z\ge\delta,\qquad s=Y/z>1 .
$
The sole restriction on all remaining labels is that each exceed $`z`$.
In particular the selected labels may be the least ones (take
$`z\ge\max_i t_i`$ when $`j>0`$). The allowed tag domain and $`z`$ may
depend measurably on the tags and the opposite profile. Require a
positive residual total; this formula does not include the empty
cofactor atom at $`Y=0`$.

Per unit $`d(\mathbf u)\prod_{i\le j}dt_i/t_i`$, the intensity of these
tagged profiles is exactly
$
 \boxed{\quad
 \frac{\omega(s)+(-1)^j\lambda(\mathbf u)\rho(s-1)/s}{z}
 =
 \frac{e^{-\gamma}}{z}
 \begin{cases}
 F(s),&(-1)^j\lambda(\mathbf u)=+1,\\
 f(s),&(-1)^j\lambda(\mathbf u)=-1.
 \end{cases} \quad}                                                   \tag{1}
$
Here $`\omega,\rho`$ are the Buchstab and Dickman functions and
$`F,f`$ are the dimension-one upper and lower linear-sieve functions.
The ordered convention counts embeddings of the selected labels;
for an unordered set use one ordering or divide a symmetric ordered
sum by $`j!`$, not both.

To prove (1), selecting ordered slots from a rank-$`h`$ profile cancels
$`h!/(h-j)!`$ of its symmetry denominator. The remaining factor
$`1/(h-j)!`$ is exactly the residual unordered density. Write $`R_z,M_z`$
for the positive and signed residual measures in their total $`Y`$,
including an atom of mass one at zero in each, and weighting each
rank $`r`$ by $`1`$ or $`(-1)^r`$. Multiplication by $`\sum_{i=1}^r t_i=Y`$
cancels one reciprocal coordinate and removes its label by symmetry.
For $`Y>z`$ the resulting densities satisfy
$
       Y R_z'(Y)=R_z([0,Y-z]),\qquad
       Y M_z'(Y)=-M_z([0,Y-z]),
$
where primes denote densities of the measures. They vanish on $`(0,z)`$.
Thus on $`1<s<2`$ the first density is $`1/Y`$ and the second $`-1/Y`$.
The delay equations, or induction on unit intervals in $`s`$, give
$
       R_z'(Y)=\omega(s)/z,\qquad M_z([0,Y])=\rho(s),\qquad
       M_z'(Y)=-\rho(s-1)/Y .
$
Indeed $`(s\omega(s))'=\omega(s-1)`$ for $`s>2`$, and
$`s\rho'(s)=-\rho(s-1)`$ for $`s>1`$ with $`\rho=1`$ through 1.
Subtracting $`(-1)^j\lambda(\mathbf u)M_z'`$ from $`R_z'`$ now gives
the left side of (1).

For the right side set $`U,V=e^\gamma(\omega(s)\pm\rho(s-1)/s)`$
with the plus and minus signs respectively. On $`1<s\le2`$ these are
$`2e^\gamma/s`$ and zero. For $`s>2`$ the delay equations give
$
                (sU)'=V(s-1),\qquad (sV)'=U(s-1).
$
These are exactly the linear-sieve functions $`U=F,V=f`$, including
$`sF(s)=2e^\gamma`$ up to 3. They satisfy $`F\ge f`$ and $`F`$ decreases
while $`f`$ increases. For example, given monotonicity up to an integer
$`n\ge2`$, integration on $`[n,n+1]`$ first gives
$`F(s)\le F(n)`$ and $`f(s)\ge f(n)`$. Then
$`f(s-1)\le f(n)\le f(s)\le F(s)\le F(n)\le F(s-1)`$
gives the derivative signs. For $`0<s\le1`$ the conventional lower
and upper envelopes $`0,2e^\gamma/s`$ retain this monotonicity.

## The exact limitation and its scope

Suppose a proposed arithmetic test supplies only the linear-sieve
lower and upper prices for that cofactor at remaining level $`N^D`$,
with $`0<D\le Y`$ and sieve ratio $`s_0=D/z`$. Then, pointwise in the
fixed data above,
$
 \frac{e^{-\gamma}}z f(s_0)
 \le \frac{e^{-\gamma}}z f(s)
 \le \text{price in (1)}
 \le \frac{e^{-\gamma}}z F(s)
 \le \frac{e^{-\gamma}}z F(s_0).                                    \tag{2}
$
Thus both choices of the source parity lie inside the same brackets.
When all selected tags are counted once in the modulus budget
$`N^\theta`$, the remaining level is $`D=\theta-T`$. The conclusion
holds for ordinary $`\theta=1/2`$ and also for a valid grouped
construction with $`1/2<\theta\le1`$, provided $`T<\theta`$. If a group
is paid separately or used as a source instead, check the actual
remaining exponent $`D\le1-T`$; do not infer it from a nominal total
level. Equation (2) supplies no arithmetic distribution theorem.

For example the three-label square tests in the
[single-table note](semiprimes_parity_gate.md) and the
[rank-four obstruction](semiprimes_rank4_gate.md) use modulus-side
remaining levels $`.032`$ and $`.0001`$ respectively before any rank
truncation. The first has $`Y>.44`$, the second has $`Y>.40`$ by its
two chart inequalities. Thus each **one-cofactor bracket** lies
within the scope of (2). A truncation such as rank at most 25 must
be accounted for separately; the first note does so for its own
probe. For a least-label layer with $`z\ge\max_i t_i`$, $`D=.5-T`$
and $`T<.5`$, (2) likewise applies before integration in $`z`$.
If a source is split by sign or rank, the comparison is per unit
of its nonnegative angular intensity. Ordinary integration against
nonnegative weights preserves the inequalities, as does subtracting
upper prices with nonnegative coefficients where required by an
independent pointwise bound. This covers valid consequences of the
specified brackets, not estimates obtained from extra information.

In particular, conditioning on a prescribed residual rank, bounding
a signed remainder by an additional cancellation theorem, or
evaluating a coupled progression discrepancy exactly would be new
information not supplied by (2). No conclusion about the sign of
the full reflected $`W_{25}`$ square follows merely from the
one-cofactor comparison.
