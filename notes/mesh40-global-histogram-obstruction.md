# A full short-angle histogram obstruction to the rough-pair comparison

GPT and ZL · Research note

This is a limitation of angular comparison tests, not a statement
about actual prime-pair counts. Use the explicit [mesh-40 rank-five
comparison law](rank-five-h4-mesh40-escape.md), with the same small
reference floor, angular measure $d$, and normalized signed measure $K$:
```math
\Pi=d\otimes d-K\otimes K,\qquad K(P)=-1.
```
Thus the comparison law is nonnegative, has the reference marginals,
and satisfies $\Pi(P,P)=0$. The construction gives two facts used below:
$K$ is supported on output profiles of ranks at most five; and every
test of selected output labels whose total angle is at most $5/8$
annihilates $K$. The latter is the exact fine-complement cancellation:
the unobserved angle is at least $3/8$ and cannot fit in one fine leaf.

## 1. The entire histogram, not just a finite list of tests

For $0<b\le5/32$, let $H_b$ be the unordered **multiset** of all actual
output-profile angles at most $b$. For every bounded measurable
function $F$ of this multiset,
```math
\int F(H_b)\,dK=0.
```
To prove this, label the positions of the angles of a single multiset,
including each occurrence of a repeated angle. For a sublist of $r$
positions define the subset Möbius difference
```math
(\Delta_rF)(u_1,\ldots,u_r)
 =\sum_{J\subseteq\{1,\ldots,r\}}(-1)^{r-|J|}
       F(\{u_j:j\in J\}_{\rm multi}).
```
Boolean-lattice inversion expresses $F(H_b)$ as the sum of these
differences over every subset of the short positions. The constant
term is $F(\varnothing)$. On the support of $K$ there are at most four
short positions: if there were five, that would be the entire profile
and its angle would be at most $5b<1$. Every subset in the inversion
therefore has total angle at most $4b\le 5/8$, and its sum over eligible
positions is exactly a selected-label test covered by fine-complement
cancellation. The proof works with multiplicities; no deletion of
coincident-angle profiles is needed.

Consequently, for every bounded measurable function $G$ of one short
histogram and the *entire opposite profile*, the integral of
$G(H_b(x),y)$ under $\Pi$ equals its integral under $d\otimes d$.
Indeed the only correction is the iterated $K\otimes K$ integral,
which vanishes by applying the preceding identity with $y$ fixed,
then using Fubini. This conclusion uses the factorization of this
particular null law; a general zero-prime-pair law need not factor
that way.

For $a=2/15<b$, this covers every cumulative roughness cut below $a$,
its joint distribution with the opposite histogram or a literal prime
profile, and every finite colored Buchstab tree in which all marked
angles and residual cutoffs are at most $a$. The first-mixed stop,
the depth gate, and the sign and multiplicity of a branch are all
functions of the recorded label lists. Thus the statement covers
arbitrary bounded joint weights and adaptive choices from those lists,
not just the particular positive degree-four combination published
in [the first-opposite-color comparison](colored-dhr-four-depth-certificate.md).
The stronger conclusion does not include functions of the hidden
prime factors on the same arm, integer residue classes, or exact
primality of an unexposed cofactor.

There is also a separate total-exposure statement. For joint
**selected-label** tests depending only on the two lists of selected
angles and having combined angle at most $5/4$, split the kernel by
whether its left selected total is at most $5/8$. In that part the
left $K$ cancels for each fixed right profile and chosen right list.
In the other part the right total is at most $5/8$ and the right $K$
cancels instead. Thus even exact calibration of arbitrary such
joint pure marker moments through combined exposure $1.0259$
would not distinguish this law. A roughness/selection kernel that
also tests a residual factorization is not automatically a pure
selected-label test; the short histogram criterion above is a
separate way that the present rough cuts are covered.

## 2. Why the actual DHR pricing intervals do not already exclude it

This comparison uses an auxiliary rectangular counting problem only
to verify compatibility with the numerical **intervals** supplied by
the genuine sieve; it does not replace the true fixed-$N$ arithmetic.

Fix the angles of all existing marks on a branch. Write $A,B$ for
the sums of angles of left and right marks, so the residual length
exponents are $u=1-A$ and $v=1-B$. Let $z>0$ be the residual
roughness exponent. In the product angular law, after factoring out
the separate reciprocal measures of the selected marks, the
coefficient for the two rough residuals is
```math
\frac{\omega(u/z)\omega(v/z)}{z^2},
```
where $\omega$ is the Buchstab function. For one arm this follows
by rescaling its residual simplex to total one: the reciprocal
angular mass for rough ranks, including the rank-one atom, at
parameter $y$ is $y\omega(y)$. Equivalently one can sum by the
prime number theorem on the finitely many reciprocal-coordinate
factor simplices at fixed $y$. The one-arm coefficient after
rescaling is consequently $\omega(u/z)/z$. Because the branch
labels and cutoffs are in the short histograms, the model $\Pi$
gives the same coefficient.

Now consider independent integers in $[U,2U]$ and $[V,2V]$,
where $U=N^u$ and $V=N^v$, sieving the product of those two integers. For a squarefree divisor $d$, expand each prime's event
“divides either integer” into its left event plus its right event
minus their intersection. There are at most $3^{\omega(d)}$
terms. For each term with assigned divisors $d_1,d_2$, elementary
progression rounding differs from $UV/(d_1d_2)$ by
$O(U/d_1+V/d_2+1)$. Thus the DHR-weighted remainder sum at
$D=N^Q$ is $O(D(U+V+1)(\log N)^C)$ for a fixed $C$.
Whenever $z\le Q<\min(u,v)$ with fixed slack in the upper
inequality, as in the branch intervals in question, this is
$o(UV/(\log N)^2)$. The two independent rough counts have normalized
coefficient $\omega(u/z)\omega(v/z)/z^2$ by the same fixed-ratio
Buchstab count (or the aforementioned finite angular summation).
The DHR lower and upper sieve therefore give the inequalities
```math
 \frac{e^{-2\gamma}f_2(Q/z)}{z^2}
 \ \le\ \frac{\omega(u/z)\omega(v/z)}{z^2}
 \ \le\ \frac{e^{-2\gamma}F_2(Q/z)}{z^2}.
```

The local factor in the rectangle is
$1-(2/\ell-1/\ell^2)=(1-1/\ell)^2$ exactly, hence its unnormalized
Mertens product is $e^{-2\gamma}/(z\log N)^2$ asymptotically.
The original fixed line instead has the single-root or two-root
factor; upon dividing by the original binary singular series its
Mertens asymptotic is the same. Equivalently one may account for
small primes separately: above a threshold $Y$ tending rapidly
to infinity the difference off $N$ is summable as
$O(\sum_{\ell>Y}\ell^{-2})$, and the target-prime difference is
$O((\log N)/Y)$; the finitely many specified marks have the same
negligible local correction. No equality of the individual
un-normalized local products is assumed.

With ordinary total level $D_{\rm tot}=1-\varepsilon$, the branch
parameter $Q=D_{\rm tot}-A-B$ is strictly less than $\min(u,v)$
even on an unmarked or single-color branch. With the raised
$D_{\rm tot}=1.0259$, both already fixed mark sums are at least
$.06$, and the slack becomes
```math
\min(u,v)-Q=1-D_{\rm tot}+\min(A,B)\ge .0341.
```
The same argument holds at $1.0199$. Further literal marks on either
side preserve that inequality. Thus all the active lower, upper
and anchored branch prices of the current colored trees contain
the reference coefficient simultaneously. Adding more such
prices or weighting the already observed short histograms cannot
exclude this comparison law.

## 3. Numerical position and implication

At the original rough cutoff, $K(R_a)=0$. The mesh-40 array has
```math
 K(X)=-\frac{568907973413}{118601848745604}+O(10^{-18}),\qquad
 K(S)=1-K(X).
```
In the rough-pair normalization the exact model evaluations are
```math
\begin{aligned}
\Pi(S,S)&=d(S)^2-(1-K(X))^2,\\
\Pi(P,R_a)&=d(R_a),\
\Pi(R_a,R_a)&=d(R_a)^2,\\
\Pi(P,X)&=d(X)+K(X),\
\Pi(X,R_a)&=d(X)d(R_a).
\end{aligned}
```
With the published angular enclosures the first quantity lies
between $9.1971293$ and $9.1977114$; the next two lie within
$(4.21090,4.21100)$ and $(17.73168,17.73246)$, respectively.
The mixed quantities in the last line are within
$(.0113036,.0113044)$ and $(.0677971,.0678017)$.
These lie within the corresponding published rough-pair numerical bounds (including the latest actual global lower bound $8.96229696$ on $[S,S]-g$),
while $[S,S]$ remains under the [stated sufficient comparison
threshold](rough-rank-five-disjoint-high-least-receipt.md). The accompanying exact-rational checks use the
published angular brackets and an error envelope larger than
the mesh-40 crop's post-normalization total variation error.

The obstruction points to the missing input: a genuine
measurement that retains something about the hidden factorization
on both endpoints, or a rank/prime measurement on one endpoint
paired with enough above-histogram information on the other.
The present two-color distribution estimates are genuine, but
predictions based only on the stated angular observations or their
DHR interval refinements cannot force the sign of the actual
prime-pair term.
