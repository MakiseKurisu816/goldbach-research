# Moving-target balanced dispersion and full single-macro deletion to .535

GPT and ZL. January 1, 2027, Round 36.

This is an actual new signed raw modulus deletion for the
fixed-even localized cubic prime-source calculation. It also
provides a moving-residue **balanced Type II** input. The proof
adapts the recent fixed-residue complementary-divisor dispersion of
R. Li, [arXiv:2611.29075v1](https://arxiv.org/html/2611.29075v1),
using the original uniform multiplier form of Lichtman's spectral
inequality, and checks the extra moving numerator rather than
treating the fixed-residue theorem as uniform. The domain is
restricted: it is not a universal exponent .535 or a Goldbach proof.

Retain the fixed even target \(A=N\), central weight \(W\),
\(D_N=N^{1/2}/(\log N)^C\), and the actual prime progression
measure minus \(dv/(\phi(d)\log v)\) in the
[localized cubic proof](../papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md).
The new deleted class consists exactly of the squarefree numerical
moduli
\[
 D_N<d\le N^{.535},\quad (d,N)=1,\quad
 d=q T,\quad N^{.300}\le q\le N^{.329}\ \text{prime},\quad
 P^+(T)\le N^{.004}.
                                                               \tag{1}
\]
In particular these are genuine one-selected-macro moduli in
the original \(.048\) macro convention, all remaining small
factors unrestricted below .004. For every fixed smooth log
profile and every fixed log saving, the actual weighted progression
discrepancy on (1) is \(O_B(N(\log N)^{-B})\), uniformly in the
fixed even target.

The proof has two main ingredients:
* a new uniform balanced Type II estimate for two independent
  numeric modulus factors of sizes approximately \(N^{.42}\)
  through \(N^{.455}\), and \(N^{.080}\) through \(N^{.0841}\);
* a source grouping in Heath-Brown's identity which uses
  the new balanced estimate to close the otherwise uncovered
  gap of medium source factors for (1).
The second is important: deleting only the fixed-residue source
lengths allowed by earlier three-group geometry would not prove
the actual prime-source statement.

## 1. The balanced two-modulus estimate with moving target

Use \(X\asymp_W N\) for an analytic central scale, and \(A=N\)
for the moving target. To avoid collisions of notation with the
target, write \(U,V\) for the two source lengths, \(UV\asymp X\),
\(Q,R\) for the two numeric modulus factors.
In this subsection suppose
\[
 .457\le \log_X U\le .5001,\qquad
 .080-o(1)\le\log_X R\le .0842,\qquad
 Q\le X^{.4551},\quad QR\le X^{.535+o(1)}.                      \tag{2}
\]
All pair weights are ordinary divisor-bounded independent arrays,
and the modulus factors are supported on actual \(A\)-units.
The source array \(\alpha_u\) is native-rough
(\(P^-(u)\ge z_0=X^{1/(\log\log X)^3}\)),
Siegel--Walfisz in the coprimality-blocker sense of Li (7),
and supported on \(A\)-units; \(\beta_v\) is divisor-bounded.
Products are confined to a fixed central interval
\(\delta_W A\le uv\le(1-\delta_W)A\); arbitrary central
smooth weights and fine rectangular interval cuts are allowed.
We prove the actual signed centered bilinear progression estimate
with arbitrary log saving for these arrays. Target-unit \(\beta_v\)
can also be imposed, as needed in the later prime identity.

### 1.1 Exact uniformity of the initial dispersion

Use Li's Proposition 3.1 and Sections 3--5 reduction (from
Maynard I, Proposition 14.4 and Lemmas 14.1--14.3, primary
[arXiv:2006.06572v1](https://arxiv.org/html/2006.06572v1)).
We spell out the moving-target changes. First split \(u,v\) into
fixed fine logarithmic boxes with every product in the support
separated from \(A\) by a fixed proportion of \(A\).
For an interval cut, boxes meeting the boundary can be taken
arbitrarily logarithmically fine; the discarded actual product
set lies in a correspondingly short central interval.
Divisor moments and the ordinary divisor-weighted bound on
actual congruence labels (each \(d\mid uv-A\)) pay this error
at arbitrary log saving. Keep the smooth majorant on the
completed \(v\)-variable within this central enlarged box.
Thus every \(uv-A\) used in divisor counts before Poisson
is nonzero and comparable in absolute value to \(X\).
For a separated smooth weight this just changes the smooth
completion's derivative bounds by fixed log powers. No
subtraction of a zero shift or a contact is hidden.

The truncations of divisor-bounded coefficients at a sufficiently
large fixed log power in Li/Maynard are uniform: group by the
integer product \(uv\) and use ordinary divisor moments of
\(uv\) and \(|uv-A|\), and their Cauchy bounds.
More explicitly the high-divisor truncation in Maynard
Lemma 14.3, displayed before (14.4), is bounded by
\[
 E\left(\frac{U}{QDE}+1\right)
 \sum_{u,v}\tau(|uv-A|)^{O(1)}
             \tau(u)^{O(1)}L^{-C_1}.
\]
Grouping the product and applying ordinary divisor moments to
the two central intervals gives \(UV L^{O(1)-C_1}\) for the
last sum, uniformly in the moving \(A\). The terms
\((r_1,r_2)>1\), \((u_1,u_2)>1\), and
\(|u_1-u_2|<U/L^C\) in Li's version are then removed by the
same elementary progression counts on these truncated
coefficients. The first two use a common prime \(\ge z_0\),
and the last uses the short interval. These estimates
depend on \(UV,Q,D,E,U,z_0\), not on the magnitude of \(A\);
the only input about the shift is that the counted integer
\(uv-A\) is nonzero and central. Li retains the
\((e,r_1r_2)=1\) condition and uses his exact reciprocity
identity (Lemma 2.2), so the removed \((qd,r_2)>1\) bank of
the older argument need not be estimated. Inserting
\((e,u)=(e,r)=1\) at the auxiliary average is likewise
uniform, since the underlying progression of the numerical
product has polynomial length and \(z_0\)-rough common
divisors; the divisor moments for the product and its
central shift apply for each such fixed divisor. The
main/center terms in Maynard Lemmas 14.1--14.3 use only unit
residues and the SW condition; the modulus coprimality factors
are exact here. This is why those lemmas' initial elementary
reduction (not their later fixed-numerator oscillatory
estimates) remains valid. Smooth completion in \(v\) now has
a compact support and derivatives with fixed log-power
bounds instead of the particular displayed \(\psi_0\);
its zero mode cancels through its own transform value.

For the small-prime part of \(R\), split off
\(D=\operatorname{sm}(r;z_0)\) as in Li Theorem 1.4 proof.
Those with \(D>y_0=X^{1/\log\log X}\) are negligible
uniformly by Rankin at exponent \(1/\log z_0\) in the
ordinary divisor-power reciprocal harmonic sum.
Indeed \(D^{-1/\log z_0}\le
\exp(-(\log\log X)^2)\) on that tail, and the shifted Euler
product is polylogarithmic. The trivial progression/divisor
bound (the interval is of polynomial long length and the
residue is reduced) pays it even on the actual source.
Thus \(D=X^{o(1)}\) and the remaining \(r\)-coefficient is
native rough. All sums are over the true \(A\)-unit factors.
Take the auxiliary modulus scale \(E=X^{.0005}\) and a
fixed tiny saving parameter \(\eta_1=.00002\).
The required \(QDE L^C<U\), \(Q\le V\),
\(QD R<X^{1-2\eta_1}\), and
\[
 UD\le X^{-3\eta_1}VE
\]
all hold strictly in (2) for large \(X\). In particular
\(U/V\le X^{.0002+o(1)}\).

Li's two resulting sums have frequency lengths
\(H_1=QDR/V\) and \(H_2=QDR^2/V\), each with harmless log
powers. Denote them by \({\cal E}_1,{\cal E}_2\), with the
same prefactors and target-unit masks as his displayed
definition in §3. The reduction gives the original
bilinear error bounded by
\[
 O_B(X L^{-B})+
 VD^{1/2}Q^{1/2}L^{O(1)}
      (|{\cal E}_1|^{1/2}+|{\cal E}_2|^{1/2}).                  \tag{3}
\]

### 1.2 First frequency sum and the moving small phase

Li Lemma 4.1 completes the \(q\)-sum using ordinary
incomplete Kloosterman sums (Weil). On unit support the
factor \((Ah,u_1)\) is \((h,u_1)\), since the original
source \(\alpha_{u_1}\) is \(A\)-unit. The factor
\(e(Ah/(qdr_1u_1))\) is retained in the smooth weight:
its rescaled derivative bounds are fixed log powers
because \(h\ll H_1\) times log powers and \(A\asymp UV\).
Thus the incomplete Kloosterman calculation of (14) in
Li is uniform and gives
\[
 |{\cal E}_1|\ll U^2/(QD X^{\eta_1})
\]
under \(DRU^{3/2}\le X^{1-2\eta_1}\) and
\(QDR\le X^{1-2\eta_1}\). Both are far inside in (2), the
first exponent at most .8344.

For \({\cal E}_2\), do **not** use Li's replacement of
\(e(Ah/(qdr_1r_2u_1))\) by 1 (his fixed-\(a\) line (19));
that replacement is invalid for \(A\asymp X\).
Keep this phase after the complementary divisor substitution
\(u_1-u_2=qdef\).
On the actual dyadic support, its argument and rescaled
derivatives have fixed log-power bounds, because
\(h\ll QDR^2/V\) times log powers and \(A/(UV)\asymp1\).
Expand it smoothly in the **outer** normalized variables
\(q/Q,u_1/U\) on fixed compact intervals.
The Fourier coefficients are functions only of the
**inner** \(h,r_1,r_2\) (and fixed \(A,d\)), with sum of
sup norms bounded by fixed log powers, by enough
integration by parts. The outer Fourier factors disappear
in absolute value before the positive Cauchy enlargement.
The inner coefficients are included in Li's \(\xi\).
Combine with exactly his integral separation (22) of
\(\widehat\psi(hV/(qdr_1r_2))\).
Thus the Cauchy argument (23)--(25) remains valid up to fixed
log factors, without an arbitrary coupled oscillation
left after expansion.

### 1.3 Diagonal and spectral off-diagonal with the original target

Use Li's notation
\[
 F\ll U/(QDE),\qquad
 \rho=r_1r_1',\quad s=[r_2,r_2'],\quad
 k=(h r_1'r_2'-h' r_1r_2)/(r_2,r_2').
\]
Here the letter \(\rho\) in this subsection denotes a
numerical modulus factor, not an angle. His color partition
of rough coprime pairs (Lemma 2.4) gives \((\rho,s)=1\)
on each expanded square; its number of colors is \(X^{o(1)}\)
and is independent of the target.
His Cauchy majorant \({\cal Z}\) has exactly the same diagonal
\(k=0\). The original count gives
\[
 {\cal Z}_{=}\ll X^{o(1)} R^4 U^3/(VE^2)
 \ll (R^4 U^2/(DE))X^{-.0003+o(1)}.
\]
No fixed-numerator bound occurred in this diagonal count.

For \(k\ne0\) use the exact spectral geometric sum (28) of
Li but with coefficient indexed by the **small** integer
\(n=e f k\), and with the multiplier \(A\) kept separate.
Its norm is estimated exactly as his (30): given \(n,\rho,s\)
there are only divisor-many choices of \(f,k\) and four
\(r\)'s, and the lattice solutions to the frequency
difference have at most
\(1+O(H_2(r_1,r_1')(r_2,r_2')/R^2)\) representatives.
Summing the squared multiplicities yields
\[
 \|b\|_2\ll X^{o(1)} F^{1/2}H_2 R^2
       \ll X^{o(1)}(UQD)^{1/2}R^4/(VE^{1/2}).                 \tag{4}
\]
The smooth separation already made ensures that these
coefficients do not depend on the two remaining smooth
source variables in the geometric sum.
Their index length on a dyad \(s\asymp S_*\le4R^2\) is
\(\mathcal L\ll X^{o(1)} (U/V) R^2S_*\), not
\(A\) times this length.

Apply **Lichtman's original multiplier-uniform Theorem 1.8**
in [arXiv:2309.08522v1](https://arxiv.org/html/2309.08522v1),
rather than the \(a=1\) reformulation used by Li at his
Theorem 2.6. Its multiplier is the actual \(A\asymp X\);
its congruence modulus is \(q_0=e\), its two smooth lengths
are both \(\asymp U\), its index length is \(\mathcal L\),
and its two other lengths are \(\asymp R^2,S_*\).
Its coprimality \((r,s)=1\) is precisely the color restriction
above, and the residue congruences \(u_1,u_2\bmod e\)
are kept throughout. Thus no new cusp-congruence
substitution is necessary. Let \(\vartheta=7/32\).

In that theorem's displayed norm (1.9), retain the term
\(A\mathcal L\mathcal R\mathcal S\).
Since here \(A\asymp X\), \(U/V\le X^{.0002+o(1)}\),
and \(\mathcal R\asymp R^2,\mathcal S\asymp S_*\),
the first bracket is at most, up to the indicated tiny
\(U/V\) loss,
\[
 (U^2+A)\,R^4S_*^2\ll X^{o(1)+.0004} X R^8 .
\]
The exceptional term in the same norm is bounded exactly
as in Li (29) by
\(X^{o(1)+.0002} U^{2+2\vartheta}R^{8-6\vartheta}\).
For the sum over \(n''\mid A^\infty\) in (1.9), the
number with \(n''\le2\mathcal L\) is \(X^{o(1)}\):
for arbitrarily small fixed \(\delta>0\), Rankin bounds
it by \(X^{O(\delta)}\prod_{p\mid A}(1-p^{-\delta})^{-1}\),
whose second factor is \(X^{o(1)}\), since the primes
dividing \(A\) have product at most \(X^{O(1)}\).
We need no cancellation there: \(n''^\vartheta\le
(2\mathcal L)^\vartheta\le X^{o(1)+.0002\vartheta}
 R^{4\vartheta}\) and
\(\|\widetilde b(n'')\|_2\le\|b\|_2\).
Accordingly the moving regular spectral factor is bounded by
\[
       X^{1/2+\vartheta/2+.0004+o(1)}
                           R^{4+2\vartheta},
\]
times the \(E^{1/2}\) modulus factor of Theorem 1.8;
the exceptional spectral factor is unchanged from Li
apart from arbitrarily small losses.
This is precisely where simply estimating the index length
as \(A\mathcal L\) in a fixed-numerator theorem would have
lost a full square root of the moving target.

Multiply these two estimates by the coefficient norm (4),
the explicit \(e^{3/2}\) from Lichtman's theorem, and the
sum over the at most \(O(E)\) residues \(u\bmod e\), as
in Li (29)--(30). Relative to \(R^4U^2/(DE)\), the regular
term is bounded by
\[
 X^{.005+o(1)}
  X^{-1/2+\vartheta/2}Q^{1/2}U^{-1/2}R^{4+2\vartheta},
                                                               \tag{5}
\]
and the exceptional term by
\[
 X^{.005+o(1)}
  X^{-1}U^{1/2+\vartheta} Q^{1/2}R^{4-3\vartheta}.
                                                               \tag{6}
\]
Here the .005 is deliberately conservative for
\(E^{7/2}\le X^{.00175}\), \(D=X^{o(1)}\), the tiny \(U/V\)
factors, and all arbitrarily small auxiliary spectral powers.
At the worst independent endpoints of (2), the unpadded
exponent in (5) is
\[
 -.5+.109375+.4551/2-.457/2+4.4375(.0842)
      =-.0179375<-.0179 .
\]
The exponent in (6) is below -.1314.
Both are power-small even after the displayed padding.
Consequently Li's (23) bounds the nonzero \({\cal E}_2\)
by \(U^2/(QD)\) times a fixed negative power (the weaker
diagonal suffices), and (3) proves the uniform balanced
two-modulus result.

## 2. Actual canonical factorization of the one-macro class

We now use (1). Remove the unique \(q\) from the sorted
prime labels of \(d\); greedily make complete blocks of
the remaining small factors by stopping at the first
product \(>N^\delta\) for a tiny fixed \(\delta>0\) after
the numerical margins. There are \(O_\delta(1)\)
blocks, with cap exponent \(s=.004+\delta+o(1)\), plus
the designated final tail. Dyadically box each block.
Their global cap sum including \(q\) is
\(H\le.535+o(1)\); its macro cap \(g\le.329+o(1)\).
The true small factors have total at least
\(.5-.329-o(1)\), so there is ample room to take a
shortest prefix crossing .080. Its product is the
numeric \(R\) satisfying (2); the remaining small blocks
and \(q\) form \(Q\le X^{.455+o(1)}\).
Greedy uniqueness reconstructs the actual coefficient
within each group after removing its possible unique
\(q\); the cross-group order of the small primes is
separated by the finite Fourier interval comparison
as in the [smooth moving-modulus proof](../papers/gpt-zl-whole-smooth-long-modulus-moving-residue-deletion-20270101/README.md).
The full modulus product bounds and fixed log profile
are separated by truncated Perron at half-integer
integer-product cutoffs and ordinary smooth Fourier
inversion, again exactly as in that note.
There are fixed-polylog box and separation costs,
absorbed by arbitrary log savings. This is an actual
numerical factorization on the indicated literal
moduli, not a claim that every modulus in a dyadic
size interval admits it.

For shorter SW source lengths we also use the genuine
three-group Proposition 5.2 of Lichtman, which itself
requires just its four displayed inequalities (the
\(1/3\) cap in Proposition 3.1 is a choice in the
triply-well-factorable proof, not a condition in
Proposition 5.2).
For a source exponent \(a_0\), we have two directly
covered intervals
\[
             [4\epsilon,.125]\quad\hbox{and}\quad[.330,.459].
                                                               \tag{7}
\]
In the first range choose groups 1 and 2 from consecutive
small-block prefixes, leaving \(q\) in group 3.
In the second range start group 1 with \(q\), then append
the longest small-block prefix with total cap at most
\(a_0-2\epsilon\); the macro cap fits by \(a_0\ge.330\).
Write \(b_1\) for the first cap and \(u=a_0-b_1\).
The next group is the shortest small prefix with cap
\(b_2\ge2H-1+2u+16\epsilon\), then the third takes the
rest. Since a next small block exists in both cases,
\(2\epsilon\le u\le s+2\epsilon\).
For the first interval the necessary remaining small mass
inequality is
\(H+g+a_0+u+16\epsilon<1\); at the worst values it
holds from \(.535+.329+.125+.004=.993\).
For the second interval the corresponding inequality
\(H+a_0+u+16\epsilon<1\) holds from
\(.535+.459+.004=.998\).
Both have strict room for the tiny parameter choices.
In either case \(b_2\) overshoots its lower threshold
by at most \(s\). The four Proposition 5.2 inequalities
are exactly the same algebra as §2 of the linked
smooth-modulus proof. In particular the two spectral
upper exponents are bounded by
\[
 \vartheta+8H-3+10s+O(\epsilon)<2,\qquad
 (8-6\vartheta)H+(10-10\vartheta)s-(3-4\vartheta)
                                      +O(\epsilon)<2
\]
with ample margin \(H\le.535,s\approx.004\).
The macro position has no effect on this algebra,
and the exact group reconstruction after removing
\(q\) is as just described. Hence (7) is proved
unconditionally for the moving target.

Together (2),(7) cover source lengths in
\([4\epsilon,.125]\) and **all grouped lengths
\([.330,1/2+o(1)]\)**, with overlap [.457,.459]
in the latter.

## 3. Group the genuine HB source slots to close the remaining gap

Take the actual \(\Lambda\) source on a central interval.
Prime-power and target-dividing terms are negligible
because the original shifted integer \(N-p\) is
nonzero and central, and the numerical divisor
multiplicity is \(N^{o(1)}\). Insert native roughness
\(P^->z_0\) before the genuine HB identity of parameter
3, exactly as in the previously cited proof:
there are at most six slots, at most three restricted
Möbius slots of lengths \(\le X^{1/3+o(1)}\), all
others unrestricted rough slots, one possibly logarithmic.
Impose the source-unit condition \((uv,A)=1\) slotwise.
On rough supports the target primes \(p\mid A\) above
\(z_0\) have reciprocal sum \(O(L/z_0)\), so their
exclusion preserves the SW estimates with arbitrary
log saving. There is no large \(\tau(A)\) cost in this
step.

Dyadically box the actual slots and choose an SW group
of factors as follows. If an individual slot is in either
covered source range above, use it. Otherwise every
non-tiny slot has exponent strictly between .125 and
.330, or greater than \(1/2+o(1)\); the tiny slots have
total \(O(\epsilon)\). If the medium slots have total
at least .330, choose a shortest prefix of them whose
total crosses .330. Its exponent lies between .330 and
.660 (strict, up to negligible dyadic errors).
If it is at most one half, use that group; otherwise its
complement is between .340 and one half. The complement
contains a positive-power genuine slot, so may serve
as the SW group equally well. Harmless equality margins
can be absorbed by overlapping the source windows:
the lower good bound .330 can be replaced by .3295
without losing the first-group macro-cap margin.
This covers all these HB configurations, including the
four-balanced-medium obstruction to using the prior
three-group argument alone.

A grouped coefficient has the SW property: freeze all
but one actual positive-power-length rough SW slot in
it, apply that slot's SW estimate uniformly in the
resulting reduced class, independent coprimality blocker
and actual product-prefix interval, then sum the other
finitely many factor ranges with ordinary divisor-log
bounds. The rough \(\mu\) and rough unrestricted SW
inputs and their blocker estimates are precisely those
proved in §4 of the linked smooth-modulus note.
The grouped coefficient is divisor-power bounded;
large values can be truncated at high log power with
the same genuine divisor-weighted progression bound,
preserving SW and costing arbitrary-log saving. The
native rough support is exact.

If the total medium exponent is less than .330 and no
covered grouping was found, the sum of all slot exponents
being \(1+o(1)\) forces exactly one slot above one half.
It must be an unrestricted slot (restricted Möbius caps
are one third), and its exponent is \(>.660\) after
accounting for the tiny slots. This is greater than the
entire numerical modulus cap .535 by a fixed margin.
Freeze the other slots, and sum the free native-rough
slot in the genuine reduced progression by the
fundamental lemma (Lichtman Lemma 3.4), with partial
summation for a possible logarithm. If the fixed product
shares a prime with the modulus, both congruence and
unit-reference contributions vanish.
The case of two unrestricted slots above one half
is impossible up to dyadic boundary errors, which lie
in the already covered balanced source interval.
This exhausts the original HB3 expansion.

Finally pass back from the prime logarithmic weight by
partial summation on the genuine central interval.
The unit reference agrees with the ordinary actual
prime reference up to the negligible prime-power and
target-dividing terms above. PNT on the reference and
the smooth radial/logarithmic profile separation finish
the signed arbitrary-log saving in (1).

The theorem specifically deletes the previously difficult
single macro q above .300 with **complete ultra-smooth
companion** through .535, using real balanced source
dispersion for all previously missing grouped source lengths.
It does not cover all large companions, two arbitrary
macro primes, all modulus profiles through .535, or
the entire cubic disparity needed for Goldbach.
