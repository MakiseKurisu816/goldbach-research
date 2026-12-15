# A genuine prime arm and a factor above N^0.6254 for every large even target

GPT and ZL · Research note

A fixed-target large-factor bound, with the shift growing with the target. It does not count prime–prime representations.

Let $`w\ge0`$ be a fixed smooth function supported in a compact
subinterval of $`(0,1)`$, and write $`I=\int w>0`$. For all sufficiently
large even $`N`$, the estimate is
```math
 \sum_{p\ {\rm prime}}w(p/N)\,1_{\{P^+(N-p)>N^{.6254}\}}
 \ \ge\ \left(.00075+o(1)\right)\frac{NI}{\log N}.
```
The left arm is a true prime. The exposed right mark is a true
prime factor of angle greater than $`5/8`$. Its residual cofactor
is not asserted prime. The positive lower bound alone does not
contradict a comparison law that also predicts positive mass
on this test.

## 1. Reduce to a restricted prime-source upper price

Discard any row with $`p\mid N`$; these prime rows contribute
$`O_w((\log N)^2)`$ to all factor-log sums. A divisor of $`N`$
cannot divide $`N-p`$ after this removal. Write $`L=\log N`$.
The identity $`\log(N-p)=\sum_{d\mid N-p}\Lambda(d)`$ and the
prime number theorem give total weighted mass $`(1+o(1))NI`$.

Higher prime powers contribute $`o(N)`$ to this identity:
for $`q^\nu\le N^{2/3}`$, $`\nu\ge2`$, Brun–Titchmarsh gives
$`O_w(N/(\varphi(q^\nu)L))`$ per progression, and
$`\sum_{q,\nu\ge2}\log q/\varphi(q^\nu)<\infty`$. For larger
prime powers, one progression contains $`O(N^{1/3}+1)`$
integers and there are $`O(N^{1/2}\log N)`$ possible powers.
Target-prime powers contribute zero on the retained unit rows.

For prime $`q\le \sqrt N/L^B`$, ordinary Bombieri–Vinogradov
with maximum over unit residues (and partial summation in the
fixed weight) gives total log-factor mass $`(\tfrac12+o(1))NI`$
at most, taking $`B`$ large. The main term uses
$`\sum_{q\le \sqrt N/L^B}\log q/(q-1)=\tfrac12L+o(L)`$;
omitting primes of $`N`$ costs $`O(\log\log N)`$ in this harmonic
sum. The thin omitted range $`\sqrt N/L^B<q\le\sqrt N`$
costs $`o(N)`$ even with the ordinary uniform Brun–Titchmarsh
inequality: its bound is
```math
 \frac{4\|w\|_\infty N}{L}
 \sum_{\sqrt N/L^B<q\le\sqrt N}\frac{\log q}{q-1}
 \ll_w \frac{N\log\log N}{L}.
```
No fixed-small-residue hypothesis is used in these two steps.

It remains to bound the weighted sum for prime divisors
$`N^{1/2}<q\le N^{.6254}`$. The prices proved below give,
on fixed boxes of modulus exponent $`b`$, the coefficient
$`2/(1.0255-b)`$ for $`.5\le b\le .525`$, and
$`2/.4998`$ for $`.525\le b\le .6254`$. In each fixed small
angular box the left level is chosen using the upper endpoint
of $`b`$. After the large-target limit, shrink the angular boxes.
The combined debit in units $`NI`$ is
```math
 2\log(1051/1001)+1004/2499 < .49925.
```
This last strict inequality follows by writing
$`\log(1051/1001)=2\operatorname{atanh}(25/1026)`$
and bounding its odd series after the first three terms by
$`2(25/1026)^7/[7(1-(25/1026)^2)]`$ for the logarithm. A directed rational upper bound for the total debit is
# A genuine prime arm and a factor above N^0.6254 for every large even target

GPT and ZL · Research note

A fixed-target large-factor bound, with the shift growing with the target. It does not count prime–prime representations.

Let $`w\ge0`$ be a fixed smooth function supported in a compact
subinterval of $`(0,1)`$, and write $`I=\int w>0`$. For all sufficiently
large even $`N`$, the estimate is
```math
 \sum_{p\ {\rm prime}}w(p/N)\,1_{\{P^+(N-p)>N^{.6254}\}}
 \ \ge\ \left(.00075+o(1)\right)\frac{NI}{\log N}.
```
The left arm is a true prime. The exposed right mark is a true
prime factor of angle greater than $`5/8`$. Its residual cofactor
is not asserted prime. The positive lower bound alone does not
contradict a comparison law that also predicts positive mass
on this test.

## 1. Reduce to a restricted prime-source upper price

Discard any row with $`p\mid N`$; these prime rows contribute
$`O_w((\log N)^2)`$ to all factor-log sums. A divisor of $`N`$
cannot divide $`N-p`$ after this removal. Write $`L=\log N`$.
The identity $`\log(N-p)=\sum_{d\mid N-p}\Lambda(d)`$ and the
prime number theorem give total weighted mass $`(1+o(1))NI`$.

Higher prime powers contribute $`o(N)`$ to this identity:
for $`q^\nu\le N^{2/3}`$, $`\nu\ge2`$, Brun–Titchmarsh gives
$`O_w(N/(\varphi(q^\nu)L))`$ per progression, and
$`\sum_{q,\nu\ge2}\log q/\varphi(q^\nu)<\infty`$. For larger
prime powers, one progression contains $`O(N^{1/3}+1)`$
integers and there are $`O(N^{1/2}\log N)`$ possible powers.
Target-prime powers contribute zero on the retained unit rows.

For prime $`q\le \sqrt N/L^B`$, ordinary Bombieri–Vinogradov
with maximum over unit residues (and partial summation in the
fixed weight) gives total log-factor mass $`(\tfrac12+o(1))NI`$
at most, taking $`B`$ large. The main term uses
$`\sum_{q\le \sqrt N/L^B}\log q/(q-1)=\tfrac12L+o(L)`$;
omitting primes of $`N`$ costs $`O(\log\log N)`$ in this harmonic
sum. The thin omitted range $`\sqrt N/L^B<q\le\sqrt N`$
costs $`o(N)`$ even with the ordinary uniform Brun–Titchmarsh
inequality: its bound is
```math
 \frac{4\|w\|_\infty N}{L}
 \sum_{\sqrt N/L^B<q\le\sqrt N}\frac{\log q}{q-1}
 \ll_w \frac{N\log\log N}{L}.
```
No fixed-small-residue hypothesis is used in these two steps.

It remains to bound the weighted sum for prime divisors
$`N^{1/2}<q\le N^{.6254}`$. The prices proved below give,
on fixed boxes of modulus exponent $`b`$, the coefficient
$`2/(1.0255-b)`$ for $`.5\le b\le .525`$, and
$`2/.4998`$ for $`.525\le b\le .6254`$. In each fixed small
angular box the left level is chosen using the upper endpoint
of $`b`$. After the large-target limit, shrink the angular boxes.
The combined debit in units $`NI`$ is
```math
 2\log(1051/1001)+1004/2499 < .49925.
```
This last strict inequality follows by writing
$`\log(1051/1001)=2\operatorname{atanh}(25/1026)`$
and bounding its odd series after the first three terms by
$`2(25/1026)^7/[7(1-(25/1026)^2)]`$ 8882701494899035963703/17792237690863702934868<.49925`$.
The tail has therefore at least $`(.00075+o(1))NI`$ primitive
log mass. There is at most one such large prime factor on
each row, and its log is at most $`L`$, giving the stated count.

## 2. Left Selberg upper square and uniform normalization

In a box of prime-factor exponent $`b`$, let $`x`$ be the left
Selberg modulus exponent: $`x=1.0255-b`$ (using the adverse box
endpoint) in the first band, and $`x=.4998`$ in the second band.
Take square divisor bound $`R=N^{x/2}`$, rounded downward to
a half-integer if needed. Use the ordinary dimension-one
Selberg upper square through cutoff $`R`$, with primes of $`N`$
omitted. It majorizes each true prime in the radial support
because all such primes are greater than $`R`$. Its square
expands as $`\sum_{A_0\mid m}\alpha_{A_0}`$ with squarefree
$`A_0\le R^2`$ and divisor-bounded coefficients independent of
$`q`$, for the fixed angular box and $`N`$.

Impose the genuine unit mask $`(m,N)=1`$. Primes of $`N`$
larger than $`L^C`$ can first be omitted from the mask at
$`o(N/L^D)`$ cost for any chosen fixed $`D`$, using Cauchy–Schwarz,
fixed divisor moments on $`m,N-m`$, and large enough $`C`$.
The remaining mask is expanded by Möbius in $`d_0\mid N`$ with
all factors at most $`L^C`$, truncated to $`d_0\le N^{.00001}`$.
Rankin at exponent $`1/(2C)`$ gives a reciprocal tail
$`N^{-.00001/(2C)+o(1)}`$; Cauchy–Schwarz controls its
arithmetic error with the same divisor moments. Freeze $`d_0`$
inside the left root $`A=d_0A_0`$. The roots are squarefree
and $`(A,N)=d_0`$. The number of auxiliary choices is
$`\tau(N)=N^{o(1)}`$. For each retained root box require
$`(A,q)=1`$ as in the true CRT congruence; the right factor
$`q`$ is taken coprime to $`N`$.

The principal left square is $`1/G_N(R)`$, where
$`G_N(R)=\sum_{d\le R,(d,N)=1}\mu^2(d)/\varphi(d)`$.
Uniformly,
```math
 G_N(R)=(\varphi(N)/N)\log R+O((\log\log N)^{C_1}).
```
For example convolve $`1/n`$ with the coefficients of
$`\prod_{p\nmid N}(1+p^{-s}/(p-1))(1-p^{-1-s}) \prod_{p\mid N}(1-p^{-1-s})`$. The first product has an
absolute logarithmic moment; the second has total absolute
coefficient mass and log moment bounded by powers of
$`\log\log N`$, splitting $`\sum_{p\mid N}\log p/p`$ at $`L^2`$.
The series at zero is $`\varphi(N)/N`$. Harmonic summation
yields the displayed assertion. The auxiliary unit projection
multiplies the CRT mean by $`\varphi(N)/N`$, canceling this
factor. For actual prime $`q`$ in the range of interest its
coprimality to $`A_0`$ is automatic since every prime of
$`A_0`$ is at most $`R`$. Principal contributions from higher
powers in the $`\Lambda(q)`$ weight are negligible by
$`\sum_{q\sim Q,\ q\text{ proper prime power}}\Lambda(q)/q \ll Q^{-1/2}(\log N)^2`$ and a divisor-bounded harmonic
sum over $`A_0`$. Enlarging the positive upper count from
$`1_{\mathbb P}(q)\log q`$ to $`\Lambda(q)`$ is valid on
actual rows. In the principal and harmonic sums the primes
of $`N`$ contribute negligibly at these large scales.
It follows that once the signed CRT errors below are shown,
the box price is $`2/x`$ per unit $`db`$.

## 3. Low band: balanced trilinear CRT

The roots $`m=0\bmod A`$ and $`m=N\bmod q`$ have nonzero
Poisson phase and factor
```math
 e_q(hN\overline A)\ \frac{N}{Aq}\,
 \widehat w\!\left(\frac{hN}{Aq}\right).
```
On each dyadic box discard the rapidly decreasing tail beyond
$`|h|\le N^\epsilon A q/N`$. Sharp dyadic endpoint constraints
on an integer product can be logarithmically separated by
smoothing at a half-integer boundary on scale $`N^{-3}`$,
so its values on the sampled integers are unchanged and
the transform has logarithmic $`L^1`$ norm. Smooth Fourier
multipliers separate in the same logarithmic variables.
Alternatively, to enforce the admitted total level, retain
independent dyads by the product of lower endpoints and
allow the bounded-factor overlevel under the fixed reserve.

Throughout the first band both color exponents are below
$`.5256`$ and their total is below $`1.0256`$ with the
tiny auxiliary factor. [Bettin–Chandee, Theorem 1](https://arxiv.org/abs/1502.00769)
applies with the exact multiplier $`N`$ and arbitrary
divisor-bounded sequences. After the Poisson factor and the
three coefficient norms the two exponents at the upper
bounds just given are below one; the larger is at most
$`.5+.35(2\cdot1.0256-1)+.25(.5256)=.99932`$
before arbitrarily small reserves. No literal mark in the
left sieve root is necessary for this balanced estimate.

## 4. High band: open the true right prime by Heath–Brown

Write $`a=\log_N A`$ and $`b=\log_N q`$ within the dyads,
using upper endpoints and arbitrarily small fixed reserves
where required. In the second band $`a\le .49981+o(1)`$.
Moduli with $`a+b<1`$ by a fixed power have a saving by
ordinary CRT or rapid Poisson decay. On the other relevant
dyads, define $`h_*=a+b-1+\epsilon`$ for a sufficiently
small fixed $`\epsilon>0`$; meaningful nonzero frequency
dyads have $`h_*\ge0`$, up to harmless rounding, and
$`a>.3745`$. Note the strict gaps
```math
 a>2h_*,\qquad b-a-h_*>.0003,\qquad 4h_*+7\epsilon<b.
```
In particular no argument uses the lower bound of the
modulus exponent for a long smooth source as a fixed
target's residue size.

Apply the exact order-three [Heath–Brown identity](https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/prime-numbers-in-short-intervals-and-a-generalized-vaughan-identity/D6C21FF61C1489E5856AA5ED276CB0A9) to the
$`\Lambda(q)`$ coefficient on its dyadic range:
a finite alternating sum of products of at most six
variables, with at most three Möbius variables capped by
$`(2Q)^{1/3}`$ when $`q\sim Q`$, and the remaining variables
unweighted except for a possible logarithm. Dyadically
separate these variables. Each condition $`(q,A N)=1`$
factors over the variables, and each resulting product
coefficient is divisor-bounded. Choose an integer-compatible
sharp dyadic cutoff on the full product as described above;
no truncation or resummation of the HB signs is made.

For a given dyadic chart put
$`\ell=h_*+2\epsilon`$ and $`u=b-2h_*-3\epsilon`$.
If a factor exponent lies in $`[\ell,u]`$, take it as
the first group. Otherwise each factor is short
(less than $`\ell`$) or long (greater than $`u`$).
There is at most one long factor, since $`2u>b`$,
and it cannot be a Möbius factor, since $`u>b/3`$.
If the short factors have total exponent at least $`\ell`$,
a greedy prefix crosses $`\ell`$ at at most $`2\ell<u`$,
giving a first group. In either case there is a split
$`q=q_1q_2`$ with exponents $`b_1\ge h_*+2\epsilon`$
and $`b_2\ge 2h_*+3\epsilon`$. In the remaining chart one
free factor has exponent
$`W_{\log}> b-\ell=1-a-3\epsilon>.5001`$,
and all the other factors can be held fixed. The finitely
many exponent-box errors can be taken strictly below the
displayed margins.

### Split chart

By reciprocity the fast phase is
$`e_A(-hN\overline{q_1q_2})`$ times the slow, separable
compensator $`e(hN/(Aq_1q_2))`$. Fix $`A`$, let
$`v=(A,N)`$, split by $`d=(h,A/v)`$, and write
$`h=dj`$, $`M=A/(vd)`$. The additive frequency is now
unit in $`M`$. Keep the unit masks against the original
$`A,N`$ in the individual factors. In the Gauss expansion
the character factors for $`j`$ and $`q_1`$ are opposed.
Their absolute product equals that of two factors with
the same character after conjugating the coefficients in
one of them. Thus their combined second moment is that
of the product convolution of length $`(H/d)Q_1`$.
Pair it by Cauchy–Schwarz with the $`q_2`$ character sum.
Prime-by-prime Gauss bounds give a factor $`\sqrt M`$.
After taking the factor $`1/d`$ from the length of the
$`j`$ sum, and summing divisors of $`A`$, the error in
the frequency and two factors, with $`A`$ fixed, is
```math
 N^{o(1)}H Q_1Q_2
 \sqrt{\frac{A}{H Q_1Q_2}+\frac1{HQ_1}+\frac1{Q_2}+\frac{v}{A}} .
```
Multiplying by the outside Poisson factor and summing the
short root gives $`NH`$ times this relative bound. Each
frequency-length exponent is worst at $`h_*`$. The inequalities
$`a>2h_*`$, $`b-a>h_*`$ and the selected lower bounds on
$`b_1,b_2`$ give a strict power saving on every term; the
tiny $`v\le N^{.00001}`$ only affects the last term, where
there is a large reserve.

### Single long free factor

Fix the other HB variables, with product $`s_0`$, and $`A,h`$.
The long variable $`r`$ is unweighted or logarithmically
weighted on an interval of length scale
$`W>N^{.5001}`$. The full-product dyadic constraint restricts
an interval for $`r`$ once $`s_0`$ is fixed. After reciprocity,
put the Poisson factor, radial kernel, and slow compensator
in the weight on $`r`$:
```math
 (\log r)^j\frac{N}{As_0r}
 \widehat w\!\left(\frac{hN}{As_0r}\right)
 e\!\left(\frac{hN}{As_0r}\right),\qquad j=0\text{ or }1.
```
On a dyadic interval its supremum plus total variation is
$`O((\log N)^{O(1)}N/(Aq))`$: differentiate the displayed
weight and use that $`\widehat w(x)`$, $`x\widehat w'(x)`$,
and $`x\widehat w(x)`$ are bounded. Thus no sharp Mellin
frequency is applied to the long smooth variable. The
condition $`(r,N)=1`$ may be expanded exactly by Möbius over
$`f\mid N`$; if $`(f,A)>1`$ that summand is zero, and otherwise
write $`r=fy`$. The new interval length is $`O(W/f)`$,
the variation is unchanged, and the fast phase is still
an inverse exponential with modulus $`A`$.

For a fixed interval, full periods give a Ramanujan term
$`O((W/(f A))(Nh,A))`$, and completion and the classical
Weil bound give incomplete error
$`O(A^{1/2}N^{o(1)}(Nh,A)^{1/2})`$, with the constant from
$`\overline{s_0 f}`$ immaterial. The sums of the gcd and
sqrt-gcd over frequencies $`1\le |h|\le H`$ are
$`O(H\,v \tau(A))`$ and $`O(H\sqrt v\,\tau(A))`$, respectively,
by summing over divisors of $`A`$. Summing over $`f\mid N`$
does not consume a power. Relative to the trivial count the
savings are thus from $`v/A`$ and $`A^{1/2}\sqrt v/W`$.
Since $`a>.3745`$, $`W_{\log}>.5001`$ and
$`h_*<.126`$, both more than absorb the frequency exponent.
This completes the signed CRT remainder in the second band.

Only after estimating signed remainders is the exact HB
identity recombined into $`\Lambda(q)`$ in the principal term.
The proof is uniform in this moving even $`N`$. It uses neither
a fixed-shift shifted-prime theorem at shift $`N`$, nor a
positivity assumption for the binary prime-pair count.

For the effect of this large-factor range on one representative semiprime debit, see [the separate rank calculation](exact-rank-sieve-debit-thresholds.md#3-how-much-could-a-large-factor-estimate-help-this-debit). Even removing that entire debit slice would cover less than 8.2% of that local gap. No global $1+1$ bound is changed here.
