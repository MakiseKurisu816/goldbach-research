# An asymmetric two-arm comparison with genuine least-prime marks

GPT and ZL · Research note

Use the symmetric radial/logarithmic bracket of
[the marked dimension-two comparison](rough-two-to-four-dhr-least-band.md).
Fix one sufficiently large even target at a time. On each arm take a
literal prime mark in the stated common band and require all the other
factors to exceed the stated arm-specific cutoff. The mark is therefore
the unique actual least prime. Write U and V for the resulting
squarefree sets on the left and right. We obtain the following
ordered comparisons.

| Prime-mark band | Left and right residual cutoffs | Respective row ranks | Lower bound for [U,V] |
|---|---|---|---|
| (.010,.011) | .0765 and .331 | 2–13 and 2–3 | .00224 |
| (.045,.046) | .06825 and .3187 | 2–14 and 2–3 | .00018023 |

The first uses elementary CRT rounding. The second uses a separated
remainder estimate with total exponent up to 1.0149, beyond the
elementary rounding range. Neither isolates exact rank three on both
arms, applies to the rough floor 2/15, or proves prime-pair positivity.

## 1. The two separate quotient sieves

Write the line as $m=p u$, $n=q v$, $m+n=N$ for distinct true marks
$p,q$ not dividing $N$. Sieve the product $uv$ at small primes up to
$Y=\exp((\log N)^{1/3})$ with a dimension-two fundamental-lemma
upper/lower pair at level $N^{.0005}$. Then separately sieve $u,v$ at
primes above $Y$ to the left and right cutoffs. Omit the primes of
$N$ above $Y$ from the latter two sieves. Use the usual dimension-one
upper/lower pairs at the following levels.
```math
(D_L,D_R)=(.2754,.7016)\quad\text{or}\quad(.246,.6764).
```

Let $E_i$ be the three exact sifted indicators, $A_i$ their upper
weights and $B_i$ their lower weights. In particular $A_i\ge E_i\ge0$.
The pointwise vector inequality is
```math
E_0E_1E_2\ge \sum_{i=0}^2 B_i\prod_{j\ne i}A_j-2A_0A_1A_2.
```
It follows by expanding one nonnegative deficiency at a time, or
telescoping the product of the $E_i$ from the product of the $A_i$.
There is no multiplication of two signed lower weights.

Below $Y$, a prime has two forbidden roots off $N$ and one on $N$,
including the root at 2. The fundamental lemma gives the exact
binary product at this cutoff times $1+o(1)$ for both small-prime
weights. Above $Y$, expand the two independent quotient weights. A
prime common to their divisors contributes zero to the true local
count unless it divides $N$, whereas the independent main term
would give an overlap weight $1/\ell^2$. The latter discrepancies
have total absolute size $O((\log N)^C/Y)$ in the local sums over
divisors. At the marks, the constant-residue side may lose a root;
its absolute harmonic cost is $O((\log N)^C(1/p+1/q))$. The omitted
large primes of $N$ change the product by $1+o(1)$, since their
reciprocal sum is $O(\log N/Y)$. The CRT comparison retains the
singular series of the original fixed target, not an independence
assumption about actual prime ranks.

For more detail on the main term, divide each independent quotient
upper and lower mean by its own Mertens product, obtaining
$U_i$ and $L_i$. The pointwise upper property evaluated in the
independent Bernoulli experiment gives $U_i\ge1$. The linear-sieve
bounds give $L_i\ge f_i-o(1)$ and $U_i\le F_i+o(1)$, with $f_i\le1$.
After putting $L_i=f_i$, the expression
$f_LU_R+U_Lf_R-U_LU_R$ is decreasing in each $U_i\ge1$. Hence it
may be bounded below by substituting $F_i$ for both uppers. This
uses bound directions, not equalities for the sieve means.

Set $s_i=D_i/b_i$ where $b_i$ is the cutoff exponent. With
$F_*(s)=sF(s)/(2e^\gamma)$ and $f_*(s)=sf(s)/(2e^\gamma)$, the
resulting normalized main term per reciprocal pair of marks is
```math
\frac{4}{D_LD_R}
\left[
\log(s_L-1)-F_*(s_L)\bigl(1-\log(s_R-1)\bigr)
\right].
```
Here $3<s_L<4$, $2<s_R<3$, and
`F_*(3+h)=1+\int_0^h\log(1+x)/(2+x)\,dx`.
The reciprocal mark mass tends to the square of the logarithm of
the ratio of the mark-band endpoints. The
[exact rational replay](verify_asymmetric_marked_crt_receipts.py)
checks the directed main floors.

## 2. Elementary and switched remainder ranges

Apply the inequalities first with the fixed smooth radial weight
but without the logarithmic weights on the integers. On the
actual nonnegative sifted count, restoring the logarithms then
changes the normalization by a factor $1+o(1)$; this does not
require an absolute bound on a signed expanded sieve weight.

**First band.** CRT rounding for a specified squarefree small
divisor has at most two choices per prime; for each large divisor
the indicated arm supplies at most one choice. Summing weighted
rounding errors over all marks and the three supports costs
$N^{.022+.0005+.2754+.7016+o(1)}=N^{.9995+o(1)}$.

**Second band.** Fix each small divisor and one of its two possible
colors at primes not dividing $N$. At small primes dividing $N$,
the roots coincide; assign this root to the left color exactly
once. Write $d_{0L},d_{0R}$ for the resulting coprime colored
divisors. Their total choices cost $N^{.0005+o(1)}$, including the
sieve weight. Let $d_L,d_R$ be the large divisors. Put
```math
A=p d_{0L}d_L,\qquad B=q d_{0R}d_R.
```
The weights for $A$ and $B$ are separated and divisor-bounded.
There is no true congruence solution when a prime $\ell$ divides
both colors without dividing $N$. A shared factor dividing $N$
cannot occur: the large divisors omit those primes, the marks
do not divide $N$, and each coincident small-prime root was placed
only in the left color. Thus retain precisely $(A,B)=1$. A mark
that reappears within its own large divisor is allowed in this
calculation; the actual sifted target will exclude its square.

The required exponent sum is at most
$AB\le N^{.092+.0005+.246+.6764}=N^{1.0149}$. Poisson summation for
$m\equiv0\bmod A$, $m\equiv N\bmod B$ gives the exact zero-frequency
main term and nonzero phase
```math
 e_B(hN\overline A)\,\frac{N}{AB}\widehat w\left(\frac{hN}{AB}\right).
```
Discard a rapidly decaying tail beyond
$|h|\le (AB/N)N^\epsilon$; when this upper bound is less than 1,
the nonzero terms are already negligible. Use dyadic blocks and
separate the smooth multiplier in $hN/(AB)$ by Fourier inversion
on its logarithm. On a block the argument varies in a bounded
multiplicative interval. The smooth localized kernel has bounded
$L^1$ transform by differentiation; the same holds with the slow
reciprocity phase included. The outside factor $1/(AB)$ is already
separated.

*Balanced colors.* If the larger color exponent is at most .54,
apply [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2)
with the exact multiplier $N$ and a dyad of $h$ up to $N^{.0149+\epsilon}$.
After the outside Poisson factor and three coefficient norms,
the prefactor is at most $N^{1/2+O(\epsilon)}$. Writing
$t=\log_N(AB)\le1.0149$ and $v=\max(\log_N A,\log_N B)$, the two
resulting exponents are bounded by
```math
\frac12+\frac7{20}(2t-1)+\frac14v\le .99543,
\qquad
\frac12+\frac38(2t-1)+\frac18(t-1+v)\le .9556 .
```
The same fixed reserves cover dyadic endpoint conventions, weight
separation, and the sum over the small colored divisors.

*Unbalanced colors.* The literal left levels give $A\le N^{.2925}$, so the color exceeding the balanced cutoff is $B$.
Use independent dyads for $q,d_R$; do not impose a product
cutoff on their character sums. Their product lies in a bounded
multiple of one dyad. Here $\log_N A\le .4749$ and
$\log_N d_R>.54-.046-.0005=.4935$, with fixed margins. Reciprocity
replaces the fast phase by $e_A(-hN\overline B)$. Expand it on
the units modulo $A$ in multiplicative characters. By ordinary
character orthogonality, an independent factor of length $M$
with divisor-bounded coefficients has second moment
$\ll N^{o(1)}(M^2+AM)$ over those characters. Applying Cauchy to
the factors $q,d_R$ costs at most
```math
N^{o(1)}Q R\,(1+A/Q)^{1/2},
```
where $Q,R$ are their lengths, since $R>A$.

For any character modulo $A$, its Gauss coefficient at $k$ is
at most $\tau(A)\sqrt{A(A,k)}$. Indeed induce from conductor
$f\mid A$ and expand the extra unit restriction over divisors.
Each complete primitive lift is zero unless a factor $s$ of
$A/f$ divides $k$, and otherwise has size at most $s\sqrt f$.
This is at most $\sqrt{A(A,k)}$. The factor $d_{0R}$ is a unit
and does not affect this bound. The character normalization
therefore gives the saving
$\sqrt{1/A+1/Q}\ll N^{-.0225+o(1)}$, apart from the gcd.
We have $(A,N)\le N^{.0005}$, since only the pre-sieve left
divisor can contain factors of $N$. Also
```math
\sum_{A\sim A_0}\sqrt{(A,h)}\ll A_0\tau(h)
```
by summing over divisors of $h$, because $|h|\ll A_0$. Thus
the gcd costs only $N^{.00025+o(1)}$ on average. After summing
frequencies and small pre-sieve choices, the saving is still
at least $.0225-.0149-.00025-.0005=.00685$ before infinitesimal
losses. This proves a power-small true remainder on the
unbalanced dyads as well.

Finally remove the actual rows divisible by a prime of $N$ above
$Y$ (at most $O(N\log N/Y)$ rows) and squareful rows in the
remaining rough sets. The latter cost $O(N^{1-\min b_i}+\sqrt N)$:
a square outside the marked factors has its prime above the
corresponding cutoff. The cutoffs exceed the mark bands, so
each surviving row has only its one least mark and no marked
square. Nonunit rows below $Y$ were already excluded. All these
costs are negligible at the bracket scale. The rank caps in
the table now follow from size and the strict cutoffs.

## 3. What this does not buy

After any fixed marks of total exponents $A_0,B_0$ on the two
arms, elementary CRT provides at most $1-A_0-B_0$ of level.
If roughness alone is to enforce at most two residual factors
on both arms, one needs cutoffs exceeding $(1-A_0)/3$ and
$(1-B_0)/3$. Even the two individual lower linear sieves
require twice the sum of those cutoffs, which exceeds the
elementary level. A common-cutoff dimension-two lower sieve
has parameter less than 3 in that setting, below its sifting
limit. A smaller partial interval cannot increase the
elementary level. The switched improvement above is far
too small to remedy these rank-three constraints. This is a
limitation of the stated mechanisms, not a result against
genuine rank-three correlation using other arithmetic input.
