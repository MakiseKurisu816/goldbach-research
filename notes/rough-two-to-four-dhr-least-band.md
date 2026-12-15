# A true rough-composite subblock from the dimension-two sieve

GPT and ZL · 2026-12-15 · Research note

Use the fixed-target symmetric radial bracket from the
[rough-pair comparison](rough-two-to-four-threshold-951920.md).
Write $`a=2/15`$, let $`S`$ be the squarefree ranks two through four
above the roughness cutoff $`N^a`$, and let $`X`$ be the corresponding
ranks five through seven. Set $`b=.153`$.
Define $`T_b(m)`$ by the following actual factorization: $`m`$ is squarefree,
its least prime $`p`$ has exponent strictly between $`a`$ and $`b`$,
and all prime factors of $`m/p`$ exceed $`N^b`$. The genuine least
prime is unique. Put $`S_b=S\,T_b`$ and $`X_b=X\,T_b`$.
For every sufficiently large even target, we obtain
```math
[S_b,S_b]>.08369 .
```
The bound is for a subblock of the actual composite pairing, with no
primes on either side. It is not a further credit on top of the existing
unrestricted lower bound for $`[S,S]`$: that bound has not been partitioned
to exclude this subblock. The result does not prove $`g>0`$.

## 1. Count the two actual marks before removing high ranks

Use the dimension-two case of [Diamond and Halberstam, *A Higher-Dimensional
Sieve Method*, Cambridge Tracts in Mathematics 177, Theorem 9.1 and
Table 17.1](https://www.cambridge.org/core/books/abs/higherdimensional-sieve-method/sieve-method-for-1/5A00D3EA4C00B3B10D3CB8521D68D10C).
The [independent interval-computed table of Booker and Browning](https://arxiv.org/src/1511.00601v2/anc/dhr.html)
gives $`\alpha_2>5.357`$ and $`\beta_2<4.267`$. Set
$`\beta_0=4.267`$ below. We use the dimension-two **lower** sieve on
both cofactors together, rather than applying two separate linear sieve
lower bounds.

Fix ordered, distinct true prime marks $`p,q\in(N^a,N^b)`$ with
$`(pq,N)=1`$. On the original line write
$`m=p u`$, $`n=q v`$, $`p u+q v=N`$. Upon fixing an initial integral
solution, all other solutions have the form
$`u=u_0+qj`$, $`v=v_0-pj`$. The weighted length of this parameter
is $`NI/(pq)`$ for the fixed radial weight with integral $`I`$.
The factors $`\log m\log n`$ of the normalized bracket may be
replaced there by $`(\log N)^2(1+o(1))`$ on its fixed compact support.

For any prime $`\ell\notin\{p,q\}`$, the product $`uv`$ has two
forbidden parameter roots if $`\ell\nmid N`$, and one if $`\ell\mid N`$.
At $`\ell=p`$ the variable $`u`$ still has one root because its
step is $`q`$, while $`v\equiv N/q\pmod p`$ is constant and nonzero.
At $`\ell=q`$ the roles are reversed. In particular there is one
root at $`2`$ since $`N`$ is even. Write $`\rho(\ell)`$ for this
number of roots, and extend it multiplicatively to squarefree
integers. The Chinese remainder theorem gives weighted rounding
error $`O_w(\rho(d))`$ at each squarefree $`d`$ after the overall
logarithmic weight is removed. The dimension condition is uniform:
away from $`2`$ every $`\rho(\ell)`$ is at most two, and
comparison with the fixed dimension-two product gives the required
Mertens upper inequality.

Sieve the two cofactors through $`N^b`$ at level $`N^{1-.0001}/(pq)`$.
For exponent pair $`t=\log_N p,\ u'=\log_N q`$ the resulting parameter
is $`s=(1-t-u'-.0001)/b`$. The sum of the divisor-weighted
CRT errors over all mark pairs is $`O_w(N^{1-.0001}(\log N)^C)`$:
for each pair use the level bound with a fixed divisor moment,
then sum $`1/(pq)`$ over the mark bands. This is negligible in
the normalized bracket, including after logarithmic weights are restored.

The sieve product is
```math
\prod_{\ell<N^b}(1-\rho(\ell)/\ell)
 =(1+o(1))\frac{\mathfrak S(N)e^{-2\gamma}}{b^2(\log N)^2}
```
uniformly. At the distinct marks the local product has one rather
than two excluded roots; the relative change is $`1+O(N^{-a})`$.
At other primes the product has the usual binary singular-series
factors; the omitted factors at primes dividing $`N`$ above the
cutoff have total relative effect $`O((\log N)N^{-b})`$.
Marks dividing $`N`$ have total negligible reciprocal mass and may
be excluded. A repeated mark would require $`p\mid N`$ and is
excluded as well. Each genuine row in the count has one marked least
prime on each arm. Repetition of that least prime on its own cofactor
was excluded by the roughness condition because $`p,q<N^b`$.
Every remaining nonunit row has a common prime divisor of $`m,n,N`$ exceeding $`N^b`$: smaller common primes are excluded by the cofactor sieve and by $`(pq,N)=1`$. Removing these rows costs $`O_b(N^{1-b})`$ before normalization. Squared residual factors with prime above $`N^b`$ cost
$`O(N^{1-b}+\sqrt N)`$ rows in total, without any mark multiplicity.
Thus replacing the lower-sieved count by the actual squarefree
$`T_b\times T_b`$ count costs $`o(1)`$ after normalization.

## 2. A lower integral with Euler's constant canceled

For the dimension-two sieve put $`A_2=8e^{2\gamma}`$. By the initial
condition and delay relation for $`\sigma_2`$
([Booker–Browning, Theorem 3.1](https://arxiv.org/html/1511.00601#S3.Thmtheorem1)),
```math
\frac{\sigma_2(y)}{y^2}=\frac1{A_2}
\quad(0<y\le2),\qquad
\left(\frac{\sigma_2(y)}{y^2}\right)'=-\frac{2}{y^3}\sigma_2(y-2).
```
For $`2\le y\le4`$, substitute
$`\sigma_2(y-2)=(y-2)^2/A_2`$ into the derivative and integrate:
```math
A_2\frac{\sigma_2(y)}{y^2}
 =1-2\int_2^y\frac{(w-2)^2}{w^3}\,dw
 =4-2\log(y/2)-8/y+4/y^2.
```
This ratio decreases, and its value at $`y=3.267`$ is less
than $`.945`$ by the directed logarithm check. Throughout our
integration $`\beta_0-1\le y\le s-1<4<\alpha_2`$. Hence
$`F_2(y)=1/\sigma_2(y)\ge A_2/(.945\,y^2)`$. The lower sieve
delay equation gives
```math
e^{-2\gamma} f_2(s)
\ge \frac{16}{.945\,s^2}
 \left(\log\!\frac{s-1}{\beta_0-1}
       +\frac1{\beta_0-1}-\frac1{s-1}\right).
```
Here we integrate $`(s^2 f_2(s))'=2s F_2(s-1)`$ only from
$`\beta_0>\beta_2`$ upwards, which discards a nonnegative contribution.
There is no numerical use of Euler's constant in the lower bound.

Sum the arithmetic inequality with reciprocal-prime measure
$`dt\,du'/(tu')`$ over the mark square $`[a,b]^2`$.
The weighted main term, after division by the bracket normalization,
is at least the integral of the displayed expression divided by
$`b^2`$. The ordered marks correspond to the full ordered radial
bracket, with no further symmetry factor. This gives the directed
lower floor $`.0931419497616449`$ for $`[T_b,T_b]`$.

## 3. Remove contamination from the actual nonnegative count

The actual squarefree count has the exact identity
```math
[S_b,S_b]=[T_b,T_b]-2[X_b,T_b]+[X_b,X_b].
```
The last term is nonnegative. We subtract contamination only from
this actual count, not by applying an inequality to signed sieve
weights. Neither a prime nor a rank-zero cofactor contributes
to a central row with the stated prime mark.

For the subtraction keep the genuine $`X_b`$ on the source
side and fix the least target prime of exponent $`t\in[a,b]`$.
Apply the supported single-mark upper sieve from the
[least-prime comparison](rough-two-to-four-least-prime-lower-comparison.md)
and [mixed-tail proof](rough-rank-five-least-prime-mixed-receipts.md)
at total level $`D_1(t)=(1+t)/2-.0002`$. A true least source
prime has exponent at most $`b<.2`$. In the three groups put
the mark in group two and use capacities
$`(v-.0001,t,D_1-t-v+.0001)`$. The remaining quotient sieve
has cutoff $`N^b`$, which can exceed the marked prime. The
independent quotient slots still have the prefix-square property
at lower level $`D_1-t`$; the exponent walls do not require the
mark to be larger than those slots. A repeated marked prime in a
quotient modulus is interpreted as divisibility by its square in
the true row. It can instead be discarded with $`o(1)`$ cost:
during the absorption of the supported remainder the true
multiplicity is divisor-bounded, and in the principal sum
the overlap with the mark costs an additional $`O(1/p)`$
with $`p>N^a`$. No condition of disjoint prime factors
of the three coefficient groups is needed apart from
coprimality with the fixed shift. Thus the actual conditional
price is
```math
[X_b,T_b]\le d(X_b)\int_a^b \frac{2}{D_1(t)-t}\frac{dt}{t}+o(1).
```
Here the quotient parameter lies between one and three, the
constant-numerator range. The use of the single-mark upper
price does not replace or independently model the joint lower
count from Section 1.

In $`X_b`$, rank seven is impossible since $`a+6b>1`$.
For $`b_j(u)`$ the rank-$`j`$ angular mass with all angles at
least $`1/u`$, the exact one-arm mass identity is
```math
d(X_b)=\int_a^b
 \left(b_4((1-t)/b)+b_5((1-t)/b)\right)\frac{dt}{t(1-t)} .
```
This follows by removing its unique least factor and
normalizing the residual simplex to total one. The directed
upper recurrence and price give
$`d(X_b)<.007352009`$ and
price $`<.642558335`$. Together with the actual joint lower
count, the directed net bound is greater than $`.08369`$.

The [standalone integer replay](verify_rough_two_to_four_dhr_least_band.py)
encloses both integrals and the small upper mass using signed-free
endpoint quadrature at fixed angular boxes. The arithmetic
input is the dimension-two lower sieve applied to the original
target line and the earlier supported single-mark upper remainder.
Neither the true subblock nor its contamination is added to an
overlapping global comparison.
