# R103 — Complete union-of-bands physical source mark

January 2, 2027. Same raw Vaughan carrier, scale M, f, taper, and odd macro reciprocal-wall transfer as the R100 five-macro proof. This is an alternative source-mask theorem; **no additive credit** with the source team's new bank or existing selected ledgers.

## Theorem

Let B be a fixed finite union of disjoint closed-open angular intervals contained in (0,1/2). All intervals must be inside an actual common short-source progression window (or one may split the selected prime into finitely many independent subintervals). Write a=min B, K=floor(1/a), lambda=integral_B dx/x<1. Assume fixed positive margin delta such that every sum of k interval angles, 1<=k<=K, lies either below 1/2-delta or above 1/2+delta, and either below 1-2eta-delta or above 1+delta. (Each interval-product box must satisfy these conditions, not one global side for all boxes.) The inequality at 1 is imposed on every total and selected subset. A total above 1 is impossible on the actual centered source. The margin may be reduced further to account for t' scale and radial changes.

For the literal whole-source indicator of at least one true prime in B, with no rank restriction on the other factors, its reduced principal ordinary intensity is

    J(B)=sum_{j=1}^K (1/j!) integral_{B^j, 1/2<z=sum x_i<1}
           6z(1-z) prod_i(dx_i/x_i) * T(z),
    T(z)=sum_{h=0}^{K-j} (-1)^h/h! integral_{B^h, sum y_i<1-z} prod_i(dy_i/y_i).

This is nonnegative and strictly positive whenever a positive-volume marked subset has total in (1/2,1). In fact, for fixed z define a_h as the integral divided by h!, with a_0=1. The nested sum constraint gives a_{h+1} <= lambda a_h/(h+1), thus by pairing consecutive terms T(z)>=1-lambda (for length zero, T=1). No probability model on the actual prime factors is used.

## Proof

For every physical source row n and true j_B(n) selected primes, expand its indicator as the exact finite usual inclusion-exclusion through K. There cannot be K+1 marked factors, because their product would exceed N. For a k-set of distinct marks E, delete marked squares by fixed-power count at min B>0 and unrestricted fixed divisor moments, independently of unmarked squares. If its angular cell has sum above 1, no source rows exist; otherwise E<=N^{1-2eta-delta}, and all chosen subsets A|E have angle either below 1/2-delta or above 1/2+delta and below 1-2eta-delta. Write n=E d't', d=A d'. This is exactly the ordinary counting and reciprocal Möbius argument of R100, §3 and the collaborator mark proof §4: split d' at N^{delta'} with fixed delta' sufficiently smaller than delta, use uniform weighted Möbius PNT on larger d' and ordinary unit-weight counting on smaller d'. In the latter, the exact mean is d'/(phi(d') S(N)); constant reciprocal moment vanishes, log moment is -S(N), higher fixed moments are lower order. The bounded-variation cutoff matters only at fixed-power distance from the threshold because of the assumed gaps. In total for a selected subset of size j with angle z>1/2 the normalized ordinary coefficient is -(-1)^j f'(z); for z<1/2 it is zero. This holds uniformly on each of the finite separated band boxes, including radial weight. Neither a general discontinuous midpoint contribution nor a boundary at sum 1 is passed over: both are strictly excluded by hypothesis.

For the actual k-set multiplied by inclusion-exclusion sign (-1)^{k+1}, choose the j selected subset and integrate the k-j complementary marks over all B with actual total <1. Reciprocal prime PNT on the distinct names yields the unordered count; the binomial multiplier divided by k! is 1/(j!(k-j)!). The sign is (-1)^{k+j}=(-1)^h, h=k-j. Rearrange the finite sum to obtain the formula above. All marked-product cells have fixed margins at the two boundaries; ordinary estimates apply uniformly before summing. For the original odd five-macro wall, the selected prime for progression transfer is actual, with weights 1/(1+j_B(n')) on the independent complementary source coefficient after square deletion. It may lie in any of the finitely many bands; the same common slot inequalities apply. Thus the subtotal on the chosen e-box marked source is -C_e J(B) M+o(M), exactly as R100, not a joint sign assertion. It is not legitimate to add it if any overlapping B or I on the same physical b has already been counted.

## Exact two-band example and audit

B_L=[.201,.210), B_H=[.251,.260). K=4. All sums k<=4 avoid .5 by at least .002 except impossible cells, and 1 by at least .004: at k=4 the only impossible angular count is four high marks (min 1.004 >1); the maximal feasible total is .99. Two high have min .502; two mixed max .47; all triples have min .603. Five low already exceed 1. The total lambda=log(2100/2010)+log(2600/2510)<.080. This example permits a source band outside the old single-s prescription, where all subset claims were tied to a single rank threshold.

The concrete shifted five-macro box lower ticks (20,20,970,1920,2120), width 50, has b lower exponent .505>U, total upper .53. Group G1=[1920], G2=[2120], G3=[20,20,970], giving upper ticks A=1970, B=2170, C3=1171 (includes 11). At u in [2010,2600], worst four integer margins are [40,288,1616,24601], denominators [10000,10000,320000,160000]. Thus all four progression inequalities of [Lichtman, Prop.5.2](https://arxiv.org/html/2309.08522v1#S5) hold strictly, with positive uniform epsilon. Macro names repeated bins but distinct primes, exact factorial as R100. This example is a legitimate physical bank, but may overlap other source masks, so no independent ledger credit is claimed here.

Two independent directed integer algorithms at Q=10^24 give:
- B_L: [19134610704538941565,19134610704538941586]/Q.
- B_H: [905351917501076808678,905351917501076808703]/Q.
- Union: [957686364557643071259,957686364557643071467]/Q.
Independent grouped verifier: lower endpoints 19134610704538941566, 905351917501076808678, 957686364557643071269 and upper endpoints 19134610704538941586, 905351917501076808703, 957686364557643071456. Ordered and grouped computations agree by directed containment; use the wider first interval. Union > sum of the separate intensities by >.0000331998, and >1.0578 times the higher individual intensity. (Not an additive interpretation: overlapping actual source masks cause the separate sum not to represent the union.) Each integral uses exact moments (log(v/l), (v-l)/10000, (v²-l²)/(2*10000²)), expands 6z(1-z), and uses directed rational log bounds from independent positive atanh and -log(1-t) series. The tests are finite checks of the explicit example; the theorem is the finite inclusion-exclusion proof above.

The union theorem supplies a mechanism for new genuinely complete physical masks with mixed mark ranks. A disjoint complement and complete residual bound are still open. No reserve or Goldbach 1+1 proof follows.
