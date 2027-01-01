# Compatible hard-floor transfer for the near-half one/two/three-smooth Heath-Brown banks

GPT and ZL · January 1, 2027 · Round 26.

This narrowly supplements the [R19 low-rank smooth banks](fixed-even-balanced-hard-moduli-two-three-smooth-bank-20270101.md), [R20 short-anchor audit](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md), and the new [hard quartic comparison](fixed-even-quarter-nonseparated-nuclear-profile-dispersion-20270101.md). It permits the R19 one-, two-, and three-smooth bank deletions after imposing the **actual** hard-prime-factor floor \(Y=.08\) and squarefree output support. The modulus cap here is at most \(N^{.501}\), with the same literal semiprime/triprime splits and strict margins as R19; this transfer is not asserted at .512.

## 1. Actual boxes and the small-floor mask

Let \(n\asymp N\), \(n\le(1-c)N\) centrally. In a fixed original ordered Heath-Brown factor box, let \(v_i\) be its selected smooth free integer factors, with complementary product \(m\) carrying the original other factors and divisor-bounded weights. The individual original factors remain available (including their original Möbius, log, and interval conditions). Use the same actual target-unit modulus \(D=xde\) as R19, with literal hard semiprime or triprime \(x\), and tiny selected numerical factors \(d,e\). The sum is over actual modulus labels with at most fixed divisor-power multiplicities and coefficients. Comparing \(\Lambda(n)\) after multiplication by a fixed hard floor is legitimate on central support up to negligible prime powers: central primes exceed the floor, while nontrivial prime powers number \(N^{1/2+o(1)}\) and have only \(N^{o(1)}\) possible actual modulus divisors of the nonzero integer \(N-n\) (the principal is equally harmless). A free-factor term is not still smooth simply because the final prime signal is unchanged. We check the change of masks on the actual convolution terms.

Put \(z=\exp(L^{a})\), \(L=\log N\), for a sufficiently small fixed \(a>0\) in the previously audited short-anchor subpower range, and \(R_z(n)=1_{p\mid n\ \Rightarrow p>z}\). The factorization
\[
 R_z(n)=R_z(m)\prod_i R_z(v_i),\qquad
 R_z(v_i)=\sum_{\substack{D_i\mid v_i\\P^+(D_i)\le z}}\mu(D_i)
\]
is exact, regardless of shared prime factors. Keep \(R_z\) on all complementary original factors exactly. For the selected one, two, or three genuinely smooth factors open only their displayed sums, truncating each \(D_i\) at \(N^\kappa\). Choose the total budget \(\kappa_{\rm tot}=3\kappa\) sufficiently small compared with **all** strict inequalities of the original low-rank box. The original R19 windows may be fixed so that \(\kappa_{\rm tot}=.0001\) is admissible (for example semiprime type-III split \(q\ge .249\) in angle units and \(\Delta\le .001\)); otherwise shrink the budget further.

Here is the actual tail estimate, rather than an unsupported completion of every large smooth divisor. Telescoping the truncated product and bounding the other divisor sums by fixed divisor powers gives a tail majorized by a fixed divisor-power weight on \(n\) times
\[
 \sum_{\substack{D_i\mid n,\ D_i>N^\kappa\\P^+(D_i)\le z,\ \mu^2(D_i)=1}}1
 \ \le\ N^{-\kappa/\log z}\prod_{\substack{p\mid n\\p\le z}}(1+p^{1/\log z}).
\]
The right-hand factor, times \(\tau(n)^C\), is a nonnegative multiplicative weight with uniform divisor/exponential prime-power envelope and prime values bounded independently of \(z\). Apply Shiu's actual reduced-progression upper bound on \(n\equiv N\bmod D\), with \(D\le N^{.501}\), length \(\asymp N\), and fixed margin from \(D=N\). Its Euler factors cost only \(L^{C'}\). The weighted total omitted per modulus is therefore
\[
 O(N^{1-\kappa/\log z}L^{C'}/D),
\]
and the unconditioned principal is no larger at this scale. Sum the genuine modulus divisor harmonics. Since \(N^{-\kappa/\log z}=\exp(-\kappa L^{1-a})\), this costs arbitrary-log error \(O_A(N L^{-A})\). No absolute bound \(N/D_i+1\) summed over all large divisors is used.

## 2. Restore exactly the genuinely smooth variables

Write \(v_i=D_i w_i\). The new complementary residual is \(m'=m\prod_iD_i\), and the selected variables \(w_i\) have ordinary integer interval/smooth weights again. If a selected free variable is extremely small, absorb it first into the complementary coefficient and apply a lower-rank covered case: three-smooth with \(M\le N^{.12}\) and a selected factor of angle at most .002 becomes two-smooth with residual at most \(N^{.122}\); two-smooth with residual at most \(N^{.24}\) and a selected factor of angle at most .002 becomes one-smooth with residual at most \(N^{.242}\). Thus we can ensure the retained variables \(w_i\) have fixed positive length margins after division by the tiny \(D_i\).

**Do not sum an arbitrary-log theorem over \(N^{\kappa_{\rm tot}}\) selector tuples.** Subdivide the \(D_i\) and \(w_i\) dyadic ranges into log-fine boxes of unscaled log width \(L^{-B}\), as well as the residual product where needed. On wholly admissible boxes, aggregate every tuple of tiny selectors and original complementary factors into a single coefficient indexed by \(m'\). Its fixed divisor-power bound follows from factorization multiplicity; the signs and logarithmic factors are split as usual (\(\log v_i=\log D_i+\log w_i\), putting the former in the residual and the latter on the smooth variable). The conditions internal to the old residual remain in the exact aggregated coefficient. The only new crossed conditions are intervals \(D_iw_i\in I_i\) and ordinary product cutoffs, which are resolved by these log-fine boxes. There are polylogarithmically many boxes, for fixed HB order and \(B\). The smoothing or positive ambiguous-boundary separation is the one in [Maynard III, Lemmas 6.3, 6.7](https://arxiv.org/pdf/2006.08250); alternatively compare every wholly included or ambiguous positive cell by the same theorem below. The total principal on the ambiguous cells is \(O(L^{-B+C}N)\) in the aggregate: for each crossed interval freeze all coordinates except its positive-power \(w_i\), now in an interval of relative width \(O(L^{-B})\), use the integer count and ordinary residual/divisor moments. Central product boundaries likewise have a large \(w_i\) coordinate. Work in original dyads so the factor \(L^C\) in this strip bound does not grow with \(B\); tiny selector harmonics are only log powers. Comparison of the positive cells also bounds their actual mass. Thus no unsupported fine-factor AP estimate is needed.

* **Three genuinely smooth variables.** [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250) explicitly permits an arbitrary fixed divisor-bounded residual coefficient and three smooth variables, with the conditions
\[
 QR=N^{1/2+\Delta},\qquad
 M'<\min(RN^{-4\Delta},Q^{1/2}N^{-2\Delta})L^{-C}
\]
in the notation of that result. The product scale remains \(M'\prod_i (V_i/D_i)\asymp N\) after dividing the selected factors. The residual scale increases by at most \(N^{\kappa_{\rm tot}}\) from \(N^{.12}\). For the stated semiprime windows, \(q\ge.249, r\) near .25, \(\Delta\le.001\) give a limiting bound at least \(.249/2-.002=.1225\) on the second term and a much larger first bound; the literal triprime split near \(q=.334,r=.167\) has larger margins. Hence the same three-smooth estimate applies with \(\kappa_{\rm tot}=.0001\), or more generally with budget chosen below the original fixed margin. The smooth derivative conditions apply to \(w_i\) after the indicated polylog-fine partitions. The result itself takes the maximum reduced residue, so the original moving \(N\) remains valid.

For the divisor-weighted actual moduli, first apply the unweighted summed absolute error to the literal split \(u\sim Q,v\sim R\) with \(D=uv\), then restore the original selected-word multiplicity via Cauchy. For an error \(\Delta(uv)\) the crude pointwise bound is \(\ll (N/(uv))L^C\) by positive divisor-power Shiu on the actual progression (and the principal). Consequently
\[
 \sum_{u,v}\tau(uv)^C|\Delta(uv)|
 \le(\sum|\Delta|)^{1/2}(\sum\tau(uv)^{2C}|\Delta|)^{1/2},
\]
where the second factor is \(O(N^{1/2}L^{C'})\) by genuine divisor harmonics. This pays with arbitrary log precision. Original small numerical modulus selectors \(d,e\) are grouped into integer modulus labels, not summed as independent polynomial-length losses.
* **Two genuinely smooth variables.** Fix the aggregated \(m'\), now at most \(N^{.24+\kappa_{\rm tot}}\), and use Maynard III Lemma 6.4 on the two restricted free integer variables at product \(X_0\asymp N/m'\) and exact residue \(N\overline{m'}\bmod D\). The actual nonunit rows are absent; unit masks in the main are exact. With \(\kappa_{\rm tot}=.0001\), \((2/3)(1-.2401)=.5066\ldots>.501\), retaining strict power slack. The pointwise \(O_A(X_0/(D L^A))\) error sums against the actual \(m'\) reciprocal divisor harmonic and actual modulus weights, retaining arbitrary-log precision. Log weights use partial summation.
* **One genuinely smooth variable.** The complementary scale becomes \(M'\le N^{.495+\kappa_{\rm tot}}\). Periodic counting of the interval and its reduced unit main has endpoint cost \(O(M'\tau(D)^C)\) with divisor weights; summing all relevant moduli costs \(N^{.996+\kappa_{\rm tot}+o(1)}\), power-small. Partial summation treats a log weight on the free variable.

Thus all these original R19 bank comparisons hold with \(R_z(n)\) actually imposed, after only the already paid selector tail and box boundaries. This is not obtained by using their results on a rough variable with unchanged smoothness.

## 3. Replace the small floor by the actual .08 hard floor

Set \(Y=.08\) and \(y=N^Y\). Compare the remaining difference \(R_z(n)-R_y(n)\) directly on the **original ordered factor box**, not on the opened selectors \(D_i\). On its support \(n\) is \(z\)-rough and has at least one literal prime in \((z,y]\). Write \(\omega_{z,y}(n)\) for the distinct number of such primes. The exact Ramaré identity is
\[
 R_z(n)-R_y(n)=R_z(n)
   \sum_{\substack{p\mid n\\z<p\le y}}\frac1{\omega_{z,y}(n)} .
\]
Delete or restore the repeated *marked* prime contact \(p^2\mid n,\ z<p\le y\). Its actual weighted cost is \(O_A(N L^{-A})\): on the primitive modulus \(D\), either \(p\mid D\) and the actual rows are absent, or \(n=p^2\ell\) gives a reduced progression in \(\ell\asymp N/p^2\ge N^{.84}\). Shiu applies with \(D\le N^{.501}\) and fixed margin, giving \(O(NL^C/(Dp^2))\) for the actual divisor-weighted rows, since \(\tau(p^2\ell)^C\le O(\tau(\ell)^C)\). Sum over marked \(p>z\) and the true moduli. The same bound holds for the principal. We do not need to delete repeated primes outside the marked interval here.

With this contact removed, each marked prime belongs to a unique original factor coordinate, so its Ramaré summand can be assigned to exactly that coordinate. Write that factor as \(p w\); the remaining product \(n/p\) carries the exact quotient weight
\[
 R_z(n/p)/(1+\omega_{z,y}(n/p)).
\]
This weight is independent of \(p\). If the original coordinate is a Möbius variable, \(\mu(pw)=-\mu(w)\) on the noncontact rows; for a log factor split the logarithm. Thus the short factor is a literal SW prime \(p\) with its correct weight \(1\) or \(\log p\); every other original factor, rough mask and quotient weight can be placed in a divisor-bounded long coefficient. Restore or exclude the repeated marked rows at their just-paid cost. No SW property is claimed for an arbitrary residual \(m\) split without returning to the original HB coordinates.

The interval on the original coordinate \(pw\), central product cut, and any original numerical product predicates involving \(p\) are separated by log-fine boxes in \(p,w,\ldots\). For ambiguity in such a condition, its principal strip mass is bounded by freezing a marked \(p\ge z\) coordinate with nonzero coefficient, so the interval count is \(O(L^{-B}p+1)\). Other original predicates independent of \(p\) can remain exactly in the long coefficient. Compare the positive ambiguous cells by the same short-anchor theorem, then choose \(B\) large. The literal anchor now has full range \(z<p\le N^{.08}\). The genuine moving-residue FR(i) anchor audit and primary Fouvry 1987 Corollary 1 in [R20](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md) support this range for actual modulus cap .501, with their previously verified central support and strict polynomial-angle overlap. In particular the Fouvry short-factor ceiling at the stated .501 cap is above .081, not below .08; at .512 it is too small for this argument. The short SW estimates and the log-fine boxes are uniform in maximal intervals; the long coefficient is genuinely divisor-bounded. Hence the actual signed comparison of \(R_z(n)-R_y(n)\) times each original box follows with arbitrary-log precision.

Finally if squarefree hard output support is needed, delete repeated primes anywhere above the fixed hard floor \(S=N^{.08}\). This no longer needs progression estimates at very large \(p\): there are \(O(N/S)\) integers \(n\asymp N\) having a repeated prime \(p>S\), by counting \(p^2\mid n\). For each such true central \(n\), the actual moduli \(D\) divide the nonzero integer \(N-n\), with \(N^{o(1)}\) possible divisor/selected-word multiplicity. The original factor weights and multiplicities are also \(N^{o(1)}\). Thus the actual aggregate cost is \(N^{1-Y+o(1)}\), and the principal cost is the same or smaller using the genuine modulus divisor harmonics. This permits the actual squarefree \(R_y\)-masked one/two/three-smooth bank deletions.

## Scope

The two-stage small-floor opening and literal-anchor difference make the previous low-rank smooth comparisons compatible with the imposed hard squarefree floor at the stated near-half cap. The proof uses the original ordered HB factor boxes, actual moving target units, literal modulus splits and fixed strict theorem margins. It does not assert a comparable transfer for arbitrary divisor-bounded source weights with no original factorization, nor for the .512/.514 modulus examples of the hard quartic note, nor for every earlier Type II comparison without its own hypotheses. The surviving higher-rank hard configurations and arbitrary-discrepancy masks are not eliminated in full. No general Goldbach proof follows.
