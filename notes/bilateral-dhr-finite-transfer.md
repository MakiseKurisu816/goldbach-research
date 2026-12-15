# Bilaterally marked dimension-two sieve by finite Buchstab reconstruction

GPT and ZL · Research note

This note transfers dimension-two upper and lower sieve prices to branches that already have a genuine prime marked on each arm. Section 6 verifies the discrepancy input in the stated angular range. The [companion comparison](colored-dhr-four-depth-certificate.md) applies it to the full rough-pair lower bound; this transfer by itself does not prove Goldbach.

## 1. Discrepancy input and scope

Use the fixed even target $`N`$, fixed smooth compact radial weight, and
the two true arms $`m,N-m`$. On a branch, require a fixed finite list of
distinct prime labels in fixed angular boxes, each assigned to the arm
it actually divides. At least one designated label on each arm has
exponent in $`[c,a]`$, with $`c=.06`$ and $`a=2/15`$. The two designated primes stay summed,
not numerically fixed. Consider CRT moduli $`A B`$, where $`A`$ contains
the required left labels and sieve factors assigned to the left, and
$`B`$ analogously. The input is power-saving, over such dyadic CRT
moduli at admitted total level $`N^{1.0200}`$ (including auxiliary masks), for the difference from the
exact coprime CRT mean, on separated, divisor-bounded coefficients.
For a long color it suffices to keep its designated literal prime
independent of the other factors in that color, up to bounded
variation cutoffs. Arbitrary crossing multiplicative weights are
not part of the input. The final coprimality mask $`(A,B)=1`$ is part
of the CRT estimate; a frozen auxiliary factor $`d_0\mid N`$ of
size at most $`N^\epsilon`$ can lie in one root with suitably tiny
fixed $`\epsilon`$. Preserve all local mean contributions.

This lemma transfers the dimension-two functions $`f,F`$ on those
already bilaterally marked branches only. It does not assume expanded
distribution for the unmarked or single-color branches. Those can
continue to use their ordinary CRT level $`N^{1-\epsilon}`$.

At any given state write $`t=\log_N z`$, $`Q`$ for the remaining
level exponent after all existing marks, and $`s=Q/t`$. Normalize
a sieve coefficient by the arithmetic divisor-factor main mass
and by the singular series. Put $`f^\sharp=e^{-2\gamma}f`$ and
$`F^\sharp=e^{-2\gamma}F`$. The claimed transferred limits are the
lower $`f^\sharp(Q/t)/t^2`$ and upper $`F^\sharp(Q/t)/t^2`$.

## 2. Separate the exact quadratic terminal upper weights

On a leaf whose dimension-two upper estimate is Selberg's square,
let $`R`$ be its divisor bound (half-integer), with its total
quadratic modulus bound $`R^2`$ and the earlier marks included in
the allowed total level. Put $`g(p)=2/p`$ on the unmarked sieve
primes off $`N`$, $`h(p)=g(p)/(1-g(p))`$, extend multiplicatively on
squarefree products, and set $`G(R)=\sum_{k\le R}\mu^2(k)h(k)`$ on
the allowed sieve primes. The exact coordinate weights are
```math
\lambda_d
 =\frac{\mu(d)}{G(R)}
   \prod_{p\mid d}(1-g(p))^{-1}
   \sum_{\substack{k\le R/d\\(k,d)=1}}\mu^2(k)h(k).
```
To check the formula, diagonalize
$`\sum_{d,e}\lambda_d\lambda_e g([d,e])`$ using
$`1/g((d,e))=\sum_{r\mid(d,e)}1/h(r)`$. The diagonal coordinates
$`y_r=\sum_{r\mid d}\lambda_d g(d)`$ have optimal values
$`y_r=\mu(r)h(r)/G(R)`$ by the normalization $`\lambda_1=1`$ and
Cauchy–Schwarz. Möbius inversion then gives the displayed
weights and optimum $`1/G(R)`$.

In the square, freeze the auxiliary divisors $`k,\ell`$ in the
two positive normalization sums. Their total absolute normalized
weight is at most one. Split the original square divisors into
root colors, $`d=d_Ld_R,\ e=e_Le_R`$. The condition
$`(k,d_Ld_R)=1`$ is the product of the two individual coprimality
masks, and the same applies to $`\ell,e`$. The nonmultiplicative
step $`1_{k d_Ld_R\le R}`$ separates by Fourier transform in the
logarithmic argument. To see this without an uncontrolled
boundary error, choose $`R`$ half-integral. For integer $`k,d`$ the
sample $`\log_N d`$ lies at distance
$`\gg N^{-\log_N R}/\log N`$ from the step at $`\log_N(R/k)`$ if
near that step, since $`kd`$ is integral. Extend the step to a
compactly supported function left of the relevant interval and
smooth on logarithmic scale $`N^{-3}`$; no sampled value changes.
Its Fourier $`L^1`$ norm is $`O(\log N)`$ by bounded variation and
the smooth cutoff. Each frequency gives the product of a
unit-modulus weight on $`d_L`$ and on $`d_R`$. This applies also to
the second square divisor. The actual total CRT support can be
retained by a further Mellin cutoff, or via dyadic boxes lying
in the slightly relaxed admissible level. One does not apply
the discrepancy estimate outside its level to the individual
Fourier pieces.

Group the left pair by $`[d_L,e_L]`$ and right pair by
$`[d_R,e_R]`$; their internal multiplicities are divisor-bounded.
After freezing an arbitrarily fine finite set of angular boxes
for the genuine marks and cutoffs, they are separate root
coefficients. In the large color the designated literal prime
remains an independent sum: it is not included in the
Selberg normalizations. At exact cutoffs all original marks
are at or above the residual cutoff. When freezing a cutoff
box in the adverse direction, interpret residual divisibility
on the actual cofactors, so a collision with a marked prime
would force a square of that large prime. The arithmetic
collisions have count $`O(N^{1-t_{\min}+o(1)})`$, including
divisor multiplicities, and the principal change is
$`O(p^{-1}N^{o(1)})`$ relative after the separate harmonic marked
sum. Thus the local change can be removed before designating
the independent prime. Intersections with otherwise excluded
prime labels are handled within the retained $`(A,B)=1`$ mask.
Take the large-target limit before shrinking the fixed boxes.
Exact recursive order constraints such as $`p_i<p_{i-1}`$ and
$`p_i^C\ge p_{i-1}`$ can also be separated, with an integral $`C`$,
by smoothing the logarithmic step on scale $`N^{-O_C(1)}`$: the
compared quantities are distinct integers away from exact ties,
whose inclusion can be fixed before smoothing. The total Fourier
variation is logarithmic for the fixed finite recursion.

The Selberg upper main coefficient is
$`F^\sharp(s)/t^2`$ when $`s\le\alpha_2`$. For completeness,
the standard relation $`V(z)G(R)\to\sigma_2(s)`$ can be seen
by viewing the left side as the distribution function at
$`\log R/\log z=s/2`$ of a sum of independent Bernoulli
variables with jump locations $`\log p/\log z`$ and
probabilities $`g(p)`$. Its Laplace transform tends to
$`\exp(-2\int_0^1(1-e^{-u x})\,dx/x)`$ by Mertens and
prime harmonic summation. A subfamily $`p\mid N`$ makes no
difference to this limit: for polynomial $`z`$, its first
logarithmic moment is
$`O(\sum_{p\mid N}(\log p)/p)/\log z=o(1)`$,
uniformly, by splitting at $`(\log N)^2`$. The limiting
cumulative distribution $`J`$ obeys
$`J'(y)=2(J(y)-J(y-1))/y`$ and has
$`J(y)=e^{-2\gamma}y^2/2`$ on $`0<y\le1`$ from the large-$`u`$
Laplace asymptotic. Hence $`J(s/2)=\sigma_2(s)`$.
This provides the Selberg terminal coefficient without
invoking a black-box DHR signed remainder.

## 3. A separately factored large-s anchor

For large $`s`$, divide the sieve primes into decreasing
logarithmic blocks with upper exponents $`t 2^{-j}`$,
$`j\ge0`$. In block $`j`$ choose the upper and lower Bonferroni
polynomials of degrees $`2(K+j)`$ and $`2(K+j)+1`$, respectively,
where $`K=\lfloor s/16\rfloor`$. Write the upper polynomial
as $`U_j`$, lower as $`L_j`$. The product of the $`U_j`$ is a
true pointwise upper. A true lower is
```math
\prod_j U_j-\sum_j(U_j-L_j)\prod_{i\ne j}U_i.
```
Indeed $`0\le I_j\le U_j`$ for each genuine block-survival
indicator $`I_j`$, and a telescoping subtraction of
$`\prod I_j`$ from $`\prod U_j`$ is bounded above by the
displayed sum using $`0\le U_j-I_j\le U_j-L_j`$. This holds
before any main-model evaluations. The total support exponent
is at most $`(4K+6)t<Q`$ at large $`s`$.

The prime mean of a block is bounded by an absolute constant
under the dimension-two local product, uniformly even through
the bottom blocks, and its exact survival mass $`V_j`$ has a fixed
positive lower bound. Let $`r_j`$ be the local model expectation of
$`U_j-L_j`$ divided by $`V_j`$. Then
$`r_j\ll C_0^{2(K+j)+1}/(2(K+j)+1)!`$. Independence in the
principal model (not in the actual count) bounds the upper
normalized product by $`\prod_j(1+r_j)\le\exp(\sum_jr_j)`$.
The lower gap is bounded by
$`(\sum_jr_j)\exp(\sum_jr_j)`$ from the same polynomial identity.
Hence both relative errors are $`\exp(-c_0s\log s)`$ for large
$`s`$ and an absolute $`c_0>0`$.
For the separated discrepancy, split every binomial by the
two root colors:
$`\binom{\nu_L+\nu_R}{k}=\sum_{r+h=k}\binom{\nu_L}{r}\binom{\nu_R}{h}`$.
The number of rank vectors is $`N^{o(1)}`$; there are only
$`O(\log\log N)`$ nonempty dyadic exponent blocks, and their
ranks are $`O_s(\log\log N)`$. A weight inside either root is
divisor-bounded. The designated marked prime is still
separate from the sieve factors, so this uses only the
input of Section 1.

## 4. Finite reconstruction of both signs, with a contraction

For $`s\le\beta_2`$ use the exact trivial lower zero, and for
$`s\le\alpha_2`$ use the Selberg upper in Section 2. Otherwise
use the exact Buchstab partition down from cutoff $`t`$ to
$`t/C`$, where $`C>1`$ is sufficiently large and fixed. At the
new cutoff use Section 3 independently in the required sign.
For a prime mark with angle $`u\in[t/C,t]`$, the coefficient is
of the opposite sign, with residual level exponent $`Q-u`$,
cutoff $`u`$ and parameter $`Q/u-1`$. The marked prime is split
by its true root color; a single color gives harmonic
measure $`du/u`$, so two colors give $`2\,du/u`$. At every step
a true upper uses an anchor upper and subtracts child lowers,
and a true lower uses an anchor lower and subtracts child
uppers. Thus the finite recursion builds genuine upper/lower
majorants, whether or not their main terms already closely
approximate the sieve functions.

The functions being approximated satisfy those same integral
relations: for $`f^\sharp(Q/t)/t^2`$ differentiate in $`t`$ to
obtain $`-2F^\sharp((Q-t)/t)/t^3`$ in the active range; for
the upper function use the converse relation. See
[Booker–Browning, Theorem 3.1](https://arxiv.org/html/1511.00601#S3.Thmtheorem1)
for the delay equations, monotonicity, and
$`F(s),f(s)=1+O(e^{-s})`$. Denoting absolute normalized main coefficient
error envelopes before division by $`t^2`$ by $`E_L,E_U`$, a recursion
step has the nonnegative error operator
```math
(TE)(s)=\frac{2}{s^2}\int_{s-1}^{Cs-1}(x+1)E(x)\,dx
```
on the active part of the opposite sign. The high anchor
adds an error whose norm in $`e^{-s}`$ is bounded by
$`\sup_{s\ge\beta_2} C^2 e^s\,O(e^{-Cs})`$, tending to zero as
$`C\to\infty`$. For a two-step lower error, extend the upper
limits to infinity and let $`M=\max(s-1,\alpha_2)`$. The
ratio of the resulting action on $`e^{-s}`$ to $`e^{-s}`$ is at most
```math
\frac{4e^{s+1}}{s^2}\int_M^\infty e^{-x}(1+1/x)^2\,dx.
```
Indeed the intermediate upper state $`x\ge\alpha_2`$ has
$`x-1>\beta_2`$. This ratio is maximized at
$`s=\alpha_2+1`$: below it $`M=\alpha_2`$ and
$`e^s/s^2`$ is increasing; above it substitute $`x=s-1+y`$
and every factor decreases. At $`a_0=5.3577<\alpha_2`$
one can bound the maximum by
```math
\frac{4e^2}{(a_0+1)^2}
 \left(1+\frac2{a_0}-\frac1{a_0^2}+\frac2{a_0^3}+
 \frac6{a_0^4}\right)<.994.
```
Use $`(1+w)^{-1}\le1-w+w^2`$,
$`(1+w)^{-2}\le1-2w+3w^2`$ and exponential moments
$`1,1,2`$. The one-step upper norm is finite.

An initial safe terminal envelope for any state is the
Selberg upper and zero lower at bounded $`s`$, and Section 3
at large $`s`$. Its error in the $`e^{-s}`$ norm is finite.
First choose $`C`$ large enough to make anchor errors
arbitrarily small; then choose finitely many recursion
rounds to contract the initial error to the desired
tolerance. The same follows for the upper sign using one
additional operator. All cutoffs in this finite construction
are positive fixed exponents, bounded below by the initial
cutoff times $`C^{-n}`$. All arithmetic errors tend to zero
as $`N\to\infty`$ with those choices frozen. Finally let the
desired tolerance tend to zero. This proves the transferred
dimension-two upper and lower prices on the already marked
branch, provided the separated discrepancy input holds.

## 5. Primes dividing the target

By Cauchy–Schwarz and fixed divisor moments on the two
linear arms, rows with a prime $`p\mid N`$ above
$`(\log N)^B`$ dividing $`m`$ are negligible for fixed
sufficiently large $`B`$. Impose the rest of the unit mask
by finite Möbius inclusion-exclusion, truncating auxiliary
divisors $`d_0\mid N`$ to $`N^\epsilon`$. The reciprocal tail is
$`N^{-\epsilon/(2B)+o(1)}`$ by Rankin's trick and the
logarithmic smoothness of its prime factors; on actual rows
the same estimate and Cauchy–Schwarz handle divisor weights.
Every retained $`d_0`$ is frozen in the left CRT arm. This
only consumes the designated tiny reserve, and the principal
normalization recovers $`\varphi(N)/N`$ times the product off
$`N`$, hence the original singular series. No root contribution
whose principal mass is nonzero is discarded. The exact
unmarked and same-color branches never use expanded level.

## 6. The separated discrepancy in the range used here

We give the power bounds for the input of §1; they generalize the [two marked CRT comparison](asymmetric-marked-crt-receipts.md) to the two designated angles in $[.06,2/15]$. The original integer target is denoted by $N$ throughout. Fix the unit divisor $d_0$ and the auxiliary Selberg indices before separating the coefficients. Use independent dyadic boxes for each designated literal prime and the aggregate of the other factors within each color. Discard boxes whose lower product endpoints already exceed the true level: the original unsplit weight is zero there. Other boxes lie inside a constant multiple of that true level, so the strict exponent reserve places **each** of their Fourier pieces in the admitted level. The necessary final $(A,B)=1$ mask is retained. The number of representations of each within-color aggregate is divisor-bounded, with all tree depths fixed.

On the coprime CRT progression $m\equiv0\bmod A$, $m\equiv N\bmod B$, Poisson gives the zero mode $NI/(AB)$ and nonzero phases $e(hN\bar A/B)$ with smooth factor $(N/(AB))\widehat w(hN/(AB))$. On independent dyads separate this smooth factor by Fourier inversion on the logarithm; its transform has bounded integral on each relevant box, and the large-frequency tails are rapidly decreasing. Write $D=\log_N(AB)\le1.0200$, $b=\max(\log_N A,\log_N B)$. The nonzero range has $|h|\le N^{D-1+o(1)}$; boxes below the needed range have only the negligible smooth tail.

* If $b\le .54$, [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) applies with shift multiplier $N$. Its multiplier factor is bounded up to the arbitrarily small frequency reserve, since $|h|N/(AB)\ll N^{o(1)}$. After the coefficient norms and the outside Poisson factor, the two exponents are at most $1/2+(7/20)(2D-1)+b/4\le.999$ and $1/2+(3/8)(2D-1)+(D-1+b)/8\le.96$.
* Otherwise let $A$ be the shorter color, and write the larger color as $B=qR_1$ with its designated genuine prime $q$ independent of the other factor (a frozen unit factor may be absorbed into $R_1$). Then $\log_N A\le .4800$, $\log_N(B/A)>.0600$, $\log_N q\ge.06$ and $\log_N R_1>.4066$ up to negligible endpoint losses. After reciprocity the fast phase is $e_A(-hN\bar B)$; the slow phase is integrated with the smooth weight. Expand the fast phase in multiplicative characters modulo $A$. The Gauss bound is $\tau(A)\sqrt{A(hN,A)}$, valid also for induced characters by reducing to their primitive conductor and using the divisor inclusion–exclusion for units. Orthogonality and Cauchy–Schwarz on the two independent long-color factors give, relative to their trivial product and apart from $\sqrt{(hN,A)}N^{o(1)}$, the factor
  $$
   \sqrt{A/(qR_1)+1/q+1/R_1+1/A}\ \le N^{-.0300+o(1)}.
  $$
  Here the dyadic lengths can replace the displayed integer variables. Since $(A,N)\le d_0$ and $\sum_{A\asymp A_0}\sqrt{(h,A)}\ll A_0\tau(|h|)$ for $|h|\ll A_0$, the gcd costs at most $d_0^{1/2}N^{o(1)}$ after summation. The frequency length costs at most $N^{.0200+o(1)}$. The remainder therefore saves a fixed power in these boxes as well.

In both cases allow arbitrarily small power losses for smooth weights and divisor bounds, and the stated tiny reserve for the frozen unit factors. All ordinary-level or unmarked branches continue to use elementary weighted CRT rounding. This verification relies on the designated prime upper and lower angle bounds; a lower bound on its angle alone would not guarantee a long complementary factor in the unbalanced case.
