# Two-group largest-prime switch for even selected macro ranks in the true middle band

GPT and ZL. January 1, 2027, Round 35.
Continuation of the [actual largest-prime switched upper](fixed-even-localized-cubic-middle-high-macro-rank-switched-positive-upper-20270101.md),
now retaining which actual remaining prime labels were selected in
the numerical macro divisor, rather than using a full binomial
multiplicity. This gives a new signed upper on the **entire**
even selected rank six in much of the intermediate macro range,
without a ceiling on its largest prime.

Keep the same true localized cubic source, \(N,W,L,M\),
\(\sigma=.048\), \(f,g_\eta\), and \(Q\) the actual
macro divisor of the selected numerical modulus. Fix an even
selected rank \(k\ge2\), and \(B\ge.5\). The support here is
\[
 \omega(Q)=k,\qquad B\le b=\log_N Q\le .860
\]
inside the original raw long-modulus discrepancy.
All ordered upper bounds in this note also hold for arbitrary
further numerical **macro-divisor-only** restrictions.
In particular they can be used on the complement of the
previous nested-ceiling class, with no additive overlap.

For the true selected rank \(k=6\), the full actual signed
error upper is:
\[
\begin{array}{c|r|r}
 B&\text{positive actual score upper}&
      \text{actual minus reference upper}\\\hline
 .500&.022198389&.134446783\\
 .600&.021244827&.110764478\\
 .650&.020072444&.092986129\\
 .700&.018263391&.072587302\\
 .750&.015846885&.051186375\\
 .800&.012981883&.030588534
\end{array}                                                        \tag{1}
\]
These are one-sided, nested upper bounds. In particular the
rank-six part above .5 can be added on disjoint support
to the previous even-selected-rank-at-least-eight and
odd-selected-rank-at-least-eleven bounds.

## 1. Exact even-rank sign and switched arithmetic upper

The complete actual cubic on the small radical with \(j\)
labels has the four values (4) in the linked preceding
note, multiplied by \(\mu(Q)=+1\). For \(b\ge1/2\),
the first three are nonpositive, the third because
\(1-2b-x-y\le0\); the last \(12xyz\) at \(j=3\) is positive.
The slight physical \(O(1/L)\) replacement of \(b=\log_N Q\)
by \(\log_m Q\) at the threshold \(1/2\) is harmless
under the same weighted switched upper, with a factor
\(O(1/L)\) on any residual third-row positive value.
Four or more actual distinct small labels give zero
identically. Thus charge **only the true small-radical rank
three**. Its unordered small-label integrated weight is
\(2\sigma^3\), after dropping its total angle constraint
in this positive upper. The same actual switched argument
pays raw repeated labels of \(m\), physical endpoint collar,
and the exact short-reference restoration as in the preceding
note. The underlying prime \(p=N-rq\) is never replaced by an
independent numerical prime model.

Let an actual squarefree row have \(K\) macro factors,
\(k\le K\le20\). Choose its unique largest literal macro
prime \(q\), of angle \(\beta\). For the remainder
\(r=m/q\), use precisely the genuine \(q\)-prime-source
upper (2) of the preceding note, giving normalized count
\[
 \frac{4+o(1)}{\beta^2 r}\prod_{\ell\mid r}\frac{\ell-1}{\ell-2}.
\]
It is uniform over all actual \(r\) with \(q>N^\sigma\):
ordinary BV on \(q\) with source length \(X=N/r\) and
maximal reduced residues, summed over \(r\), has cost
\(N\sum_r1/r\,L^{-A}\). Thus the following split
of the numeric prime-factor coefficients is after a
genuine source-prime arithmetic upper. No joint
prime-independence premise is used.

## 2. Retain the two actual residual groups

There are two exact disjoint cases.
If \(q\in Q\), the selected residual macro group \(Y=Q/q\)
has \(a=k-1\) primes, and the omitted macro group \(Z\)
has \(d=K-k\) primes. If \(q\notin Q\), the selected group
\(Y=Q\) has \(a=k\) primes, and omitted macro group \(Z\)
besides \(q\) has \(d=K-k-1\) primes. Drop impossible
negative group ranks. Denote their total angles by \(y,z\).
If the three small actual angles have sum \(t\le3\sigma\),
the exact central limiting relation is
\[
 \beta+y+z+t=1 .
\]
For \(q\in Q\) we also have \(b=\beta+y=1-z-t\);
for \(q\notin Q\), \(b=y\).
There is no additional binomial multiplicity: assigning
the actual factors to these two unordered **specified**
groups exactly encodes the selected macro subset.
Each actual row/subset corresponds to exactly one of the
two cases and one grouped factorization.
Dropping collisions between groups in the subsequent positive
numeric harmonic distribution only increases the upper.

For \(y\in[l_y,h_y]\), \(z\in[l_z,h_z]\), the following
cell restrictions are all necessary on the actual row.
If \(q\in Q\), require \(l_z\le1-B\) and
\(h_z\ge .140-3\sigma\).
If \(q\notin Q\), require \(h_y\ge B\) and \(l_y\le .860\).
Furthermore put
\[
 \beta_*=\max\left\{\sigma,\frac{1-3\sigma}{K},
     1-h_y-h_z-3\sigma,\frac{l_y}{a},\frac{l_z}{d},
     \ {\bf1}_{q\in Q}(B-h_y)\right\},                           \tag{2}
\]
where the terms for empty groups are zero.
The two average-group terms hold because every other macro
factor is at most the largest prime \(q\); the last term
holds from \(b=\beta+y\) when selected. Thus
\(\beta\ge\beta_*\), and also
\(\beta\le1-l_y-l_z\). If the latter upper is below
\(\beta_*\), omit the cell entirely.
All these conditions are applied in the limiting angular
integrals; the actual \(O(1/L)\) central logarithmic changes
vanish by ordinary reciprocal PNT on fixed angular cells.
Boundary atoms for empty groups are included by the weak
inequalities.

The numerical harmonic mass for a nonempty group of
rank \(a\) in a cell is bounded by
\[
 m_a([l,h])\le(h-l)c_a(h/\sigma)/l,
\]
with the cell lower endpoint first raised to \(a\sigma\),
and zero if this makes it empty. The empty group has one
atom of mass 1 at the cell \(l=h=0\).
As in the preceding note this derives from unordered
ordinary reciprocal prime convolution, after the genuine
switched upper. The actual positive part is therefore
bounded by summing
\[
   \frac{8\sigma^3}{\beta_*^2}\,
          m_a([l_y,h_y])m_d([l_z,h_z])                          \tag{3}
\]
over the two disjoint group assignments, all \(K\) and
retained cells. The small-radical log-angle factors already
pay repeated small primes and the \(\ell\mid r\) corrections,
as checked in that preceding note.
This improves the crude binomial multiplicity estimate
without claiming the sign of the negative ranks.

## 3. Sharply retain the deterministic reference's angle

The complete numeric companion reference for each \(Q\)
was proved in §4 of the preceding switched note.
On \(b\in[.5,.86]\), each of the four terms of its full
shifted polynomial moment is nonpositive:
\(f\le0,\ f'\ge0,\ f''\le0,\ f'''=-12\).
Thus in each macro angle cell \([l,h]\) its absolute
reference price, including the physical tail, is at most
\[
 \frac{.562}{\sigma}\left[
    1-3l^2+2l^3+6\sigma l(1-l)
      +\frac{\sigma^2}{4}(12h-6)+\frac{\sigma^3}{3}
       \right]+.075 .                                          \tag{4}
\]
The first two terms of the cubic-moment magnitude decrease
for \(b\ge.5\), while the \(f''\) magnitude increases.
The uniform \(.075\) bound on the deterministic upper
Buchstab tail is exactly the preceding note's sharper
quadratic-tail calculation for \(b\le.860\).
Multiply (4) by the positive numeric harmonic cell mass
\(m_k([l,h])\). This is not a bound on the actual two-prime
count and does not double its price. It simply bounds the
deterministic reference for the same selected macro subset.
Because (3),(4) are nonnegative upper bounds on the genuine
actual/reference contributions of individual selected
macro subsets, both survive arbitrary further macro-only
numeric restrictions.

## 4. Directed replay

The [director](../scripts/direct-middle-even-rank-two-group-switch-20270101.js)
uses the c-recursion at mesh \(10^{-4}\), scale \(10^{18}\);
angular cells of width .0025; all masses rounded upward.
It lower-rounds the rational \(\beta_*\) fractions in (2)
on the meter \(10^{-6}\) angular grid, and evaluates (3)
with exact upward integer arithmetic. The reference (4)
is evaluated rationally. At scale \(10^{18}\) the
rank-six receipts are:
\[
\begin{array}{c|r|r|r}
B&\text{actual positive}&\text{reference abs.}&\text{sum}\\\hline
.500&22198388489646367&112248393876554382&134446782366200749\\
.600&21244826758307018&89519650975333992&110764477733641010\\
.650&20072443939997171&72913684651905015&92986128591902186\\
.700&18263390456894188&54323911105783106&72587301562677294\\
.750&15846884426079918&35339490511539665&51186374937619583\\
.800&12981882895248331&17606650192810061&30588533088058392
\end{array}
\]
For comparison, the very same genuine arithmetic prices
all of the even selected rank four at \([.800,.860]\)
only by upper .251871457 (actual positive .045719289),
and rank two by upper .320059724 (actual positive
.016379667). These are meaningful finite-band prices,
but not cancellation at the low-rank scales.
At \([.700,.860]\), the rank-four upper is .832694871
and rank-two upper 1.262641130, demonstrating the
remaining larger reference charge. No independent positive
triple lower or prime-pair lower is claimed.

## 5. Odd selected rank nine: a further disjoint middle-bank upper

The same two-group switch, retaining also the selected angle
in each cell, gives a much sharper upper on the **odd rank nine**
support than the binomial-multiplicity bound. Its entire possible
macro angle range in the middle is \([.432,.860]\).
For completeness it also sharpens the separate odd rank eleven
support \([.528,.860]\).

When \(k\) is odd, the last small-radical rank-three row has
nonpositive selected signed score, so only \(j=0,1,2\)
can contribute positively. Use the exact two groups and the
same true largest-prime arithmetic upper as in §2, with
\(j\) in place of 3 throughout. Specifically replace \(3\sigma\)
by \(j\sigma\) in the angular restrictions and in (2).
On each cell an upper/lower pair for the selected macro angle is
\[
 [b_-,b_+]=
 \begin{cases}
 [\max(B,1-h_z-j\sigma),\,\min(.860,1-l_z)], &q\in Q,\\
 [\max(B,l_y),\,\min(.860,h_y)],&q\notin Q .
 \end{cases}
\]
Here \(B=k\sigma\), and the true selected angle lies in this
cell interval up to the harmless central \(O(1/L)\) change.
The genuine positive magnitudes (after integrating small-label
reciprocal weights) are accordingly at most
\[
 w_0=1-3b_-^2+2b_-^3,\quad
 w_1=\sigma\begin{cases}3/2,&b_-<1/2,\\
                        6b_-(1-b_-),&b_-\ge1/2,\end{cases}
 \qquad
 w_2=3\sigma^2(2b_++2\sigma-1)_+ .
\]
For \(w_0\) this uses monotonicity of \(f\); for \(w_1\)
the derivative bound \(f'\le3/2\), decreasing on \([1/2,1]\);
for \(w_2\) the exact sign-reversed rank-two formula in the
translated cubic. No positive score from an even-rank
reference or a negative cubic row is included in these
actual upper magnitudes. Replace \(2\sigma^3\) in (3) by
\(w_j\), and sum \(j=0,1,2\).
The deterministic reference absolute bound 13 per unit
macro harmonic mass from the preceding high-rank note
is sufficient here.

The [odd-rank two-group replay](../scripts/direct-middle-odd-rank-two-group-switch-20270101.js)
uses the same directed numerical masses, cells and \(10^{-6}\)
lower-rounded source-angle comparisons, with the displayed
positive polynomials evaluated by exact integers. It gives,
at scale \(10^{18}\),
\[
\begin{array}{c|r|r|r}
 k&\text{actual positive}&\text{reference abs.}&\text{sum}\\\hline
 9&5140488033483012&260762920563106&5401250954046118\\
 11&5678510428339&176829327857&5855339756196
\end{array}
\]
Thus the exact selected odd rank nine has one-sided upper
\(<.005401251\) on its entire intermediate support, and odd
rank eleven has \(<.000005856\). These supersede coarser
bounds for those same ranks; they are disjoint from the
exact even rank-six or even-rank-at-least-eight classes.
The individual positive actual and absolute reference estimates
allow any further numeric macro-only exclusions without changing
the upper. In particular this rank-nine result does not require
a coarse-ceiling restriction or a cutoff on the total original
modulus size.
