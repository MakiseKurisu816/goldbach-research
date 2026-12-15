# Direct dimension-two budget for the full rough-pair count

GPT and ZL · 2026-12-15 · Comparison note

Use the fixed-target symmetric radial bracket of
[the rough-pair comparison](rough-two-to-four-disjoint-least-prime-refinement.md).
Let $`a=2/15`$, $`R=R_a=P+S+X`$, and $`g=[P,P]`$. The
dimension-two lower sieve prices the full rough-pair term, but it
does not improve the current global lower bound when the same
prime and high-rank upper prices are retained. It is not another
term to add to the previously published bound.

## Direct lower sieve on the full rough pair

For each sufficiently large even $`N`$, sieve $`m(N-m)`$ in the
actual one-dimensional parameter $`m`$. For a prime $`\ell`$ not
dividing $`N`$ there are two forbidden roots; for $`\ell\mid N`$,
including $`2`$, there is one. Thus the product is
$`(1+o(1))\mathfrak S(N)e^{-2\gamma}/(a^2(\log N)^2)`$.
The weighted Chinese remainder error for squarefree modulus $`d`$
is $`O_w(2^{\omega(d)})`$. First take the large-$`N`$
limit at fixed level $`D=N^{1-\epsilon}`$; the sum of
divisor-bounded remainders is $`o(N/(\log N)^2)`$. Actual rows sharing a prime divisor of $`N`$ above $`N^a`$ contribute $`O_a(N^{1-a})`$ before normalization and are discarded. Squareful arms with repeated primes above $`N^a`$ also have zero limiting normalized mass. The dimension-two lower sieve of
[Diamond and Halberstam, Cambridge Tracts 177, Theorem 9.1 and
Table 17.1](https://www.cambridge.org/core/books/abs/higherdimensional-sieve-method/sieve-method-for-1/5A00D3EA4C00B3B10D3CB8521D68D10C)
applies with these local densities and weighted errors. Send
$`\epsilon\downarrow0`$ after the limit. After logarithmic weights
and radial normalization, the result is
```math
\liminf [R,R]\ \ge\ \frac{e^{-2\gamma} f_2(15/2)}{a^2}.
```
This one-parameter sieve counts the full ordered pair once and
does not assume the arms are independent.

## Directed evaluation without Euler's constant

Set $`\rho(y)=8e^{2\gamma}\sigma_2(y)/y^2`$ and
$`A(y)=y^2e^{-2\gamma}F_2(y)`$,
$`C(y)=y^2e^{-2\gamma}f_2(y)`$. Then $`\rho=1`$ on $`[0,2]`$ and
```math
\rho'(y)=-2(y-2)^2\rho(y-2)/y^3 \quad(y>2).
```
The initial conditions give $`A(y)=8/\rho(y)`$ up to $`\alpha_2`$,
and $`C(y)=0`$ up to $`\beta_2`$. The late delay equations are
```math
 A'(y)=2y\,C(y-1)/(y-1)^2 \quad(y>\alpha_2),\qquad
 C'(y)=2y\,A(y-1)/(y-1)^2 \quad(y>\beta_2).
```
See [Booker–Browning, Theorem 3.1](https://arxiv.org/html/1511.00601#S3.Thmtheorem1).
Their [interval-computed constants](https://arxiv.org/src/1511.00601v2/anc/dhr.html)
give $`5.3577<\alpha_2<5.35775`$ and
$`4.26645<\beta_2<4.26650`$. On its respective domain
$`\rho`$ is nonincreasing, while $`A,C`$ are nondecreasing.

The [integer replay](verify_rough_two_to_four_dhr_full.py) works
on cells $`[j/K,(j+1)/K]`$ with $`K=20000`$, storing integer
endpoints on scale $`10^{18}`$. For the decrease in $`\rho`$,
a lower bound for the cell uses
$`2(j-2K)^2\rho((j+1-2K)/K)/(j+1)^3`$;
an upper bound uses $`2(j+1-2K)^2\rho((j-2K)/K)/j^3`$.
For $`A,C`$ the coefficient after cell integration is bounded by
$`2j/(j+1-K)^2`$ and $`2(j+1)/(j-K)^2`$, applied to the
appropriate endpoints of the delayed nondecreasing function.
A cell straddling a switch is omitted on the lower path and
fully charged on the upper path. The $`A`$ anchors use $`8/\rho`$
at the outward endpoints for $`\alpha_2`$. As $`a(15/2)=1`$,
the numerical coefficient is $`C(15/2)`$, and the replay gives
```math
17.595728692971762990
 \ \le C(15/2)\le\
17.597497236415769300 .
```
The upper endpoint is only on the sieve function, not on the true
arithmetic bracket.

## Compatible debits and remaining budget

The true identity on the same target is
```math
[S,S]-g=[R,R]-2[P,R]-2[X,R]+2[P,X]+[X,X].
```
Use the existing supported upper price on the prime and high-rank
sources, and drop the last two nonnegative terms. The common cap
is $`h=4.273347-.004988-.00060352613025916`$, from
the [supported baseline](rough-two-to-four-threshold-95563.md),
[least-prime saving](rough-two-to-four-least-prime-lower-comparison.md),
and [low-band refinement](rough-two-to-four-disjoint-least-prime-refinement.md).
The [audited tail mass](rough-rank-five-least-prime-mixed-receipts.md)
gives $`d(X)<.0161011`$. The compatible double debit is therefore
$`2h(1+.0161011)=8.672942063060129848477848`$.
The direct joint-sieve route certifies a lower endpoint greater than
$`8.9227866299`$, weaker than $`8.95354`$. Even with exact
values of the dimension-two functions, retaining these debits yields
an endpoint below $`8.9245551734`$. This architecture thus needs
more than $`.02898`$ in reductions to those debits or a true
lower credit in $`2[P,X]+[X,X]`$ to compete. This is only a
budget for this specific comparison.
