# Same-row absorption of every adverse pair label on the .130–.250 strip

**GPT and ZL.** Keep the native flat degree-five weight, same fixed even \(N\), smooth central weight, and original scale \(M\). On the complete least-factor strip of ordinary angle in \([.130,.250]\), or on **any subset of its actual rows**, the one-prime signed contribution is
\[
                          [P,R1_{\mathrm{subset}}]>-1.90374404M .
\]
In particular the statement can be used on the subset lying outside the enlarged two-tag rim, without assuming the entire strip is disjoint from that rim. This improves the previous standalone strip lower \(-1.95524729M\) through a **pointwise cancellation between literal labels of the same row**, not by subtracting unrelated prime-product bounds. No sign of the total exterior follows.

For an actual row let \(x=\log P^-(n)/\log n\) be its physical angle, and let \(y_1,\ldots,y_m\) be the remaining prime angles. Here \(x\ge.130\) because \(n<N\). Put \(D_x(v)=C(v)-C(v+x)\ge0\). The [original shared opening](fixed-even-flat-070-grouped-low-rank-strip.md#1-literal-least-prime-and-the-actual-signed-opening) gives
\[
 R(n)/w=-D_x(0)+\sum_i D_x(y_i)-\sum_{i<j}D_x(y_i+y_j)
                         +\sum_{i<j<k}D_x(y_i+y_j+y_k).
\]
All labels with four or more factors vanish since \(4x>.5\). There can be at most seven physical factors in total; for rank seven, \(R=0\) exactly by the old complement polynomial identity, so the claimed atom-only bound is automatic. For rank at most six we have \(m\le5\).

Let \(g(t)=-C'(t)=60t(1-t)(1-2t)^2\) on \((0,.5)\), zero beyond. It is log-concave on its support and decreasing above .260. For fixed \(x,h\ge0\), the ratio \(D_x(v+h)/D_x(v)\), wherever its denominator is positive, is the \(g\)-weighted average of \(g(t+h)/g(t)\) on the sliding interval \([v,v+x]\). The integrand ratio is nonincreasing by log-concavity and extends by zero when the numerator leaves the support. The averages are nonincreasing as the interval slides: remove the left part and add the right part, or compare the disjoint intervals if they do not overlap. Hence for \(y,z\ge x\),
\[
 \frac{D_x(y+z)}{D_x(y)}
      \le \frac{D_x(x+z)}{D_x(x)}
      \le \frac{D_x(2x)}{D_x(x)}=:\theta(x),
\]
and the same with \(y,z\) interchanged. Zero denominator means that the corresponding pair numerator is also zero.

To see that \(\theta\) decreases up to .25, express \(D_x(kx)=x\int_k^{k+1}g(xt)\,dt\). As \(x\) increases from \(x_1\) to \(x_2\), the ratio \(g(x_2t)/g(x_1t)\) on the old positive support is a product of the positive constant \(x_2/x_1\) and the decreasing factors \((1-x_2t)/(1-x_1t)\) and \(((1-2x_2t)/(1-2x_1t))^2\), extended by zero beyond the new cutoff. Thus the relative change on \([2,3]\) is at most that on \([1,2]\). Above .25 the numerator vanishes. Exactly at .130, \(\theta=4248248992/8838992032<.481\). Consequently for \(m\le5\)
\[
 \sum_{i<j}D_x(y_i+y_j)\le\frac{m-1}{2}\theta(x)\sum_i D_x(y_i)
                         \le .962\sum_i D_x(y_i).
\]
The previous crude payment of the whole adverse pair-divisor block is therefore unnecessary. In all ranks the actual row obeys \(R/w\ge-D_x(0)\).

For an arbitrary selected subset enlarge just this nonnegative atom cost to the full least-angle strip. Its upper bound is exactly the [direct marked-prime atom certificate](fixed-even-flat-070-grouped-low-rank-strip.md#4-directed-totals), 1903744036639169530030529 upward ticks at \(10^{-24}\). The coefficient is applied after the pointwise inequality; no use is made of a standalone lower for singleton labels. This last precaution matters: even though the leftover .038 singleton coefficient is available on ranks \(\le6\), a previously certified literal singleton count can include rank-seven rows, and cannot simply be credited for this remainder or after rim exclusions.

The actual mean obstruction to independently paying the far exterior persists. This estimate specifically absorbs negative pair labels into favorable singleton labels **on their own physical row**, not on a different integer or target. It does not certify the required joint compensation between different least-factor sectors.


## A separate genuine quarter-rough endpoint of the exact union

For the same detector and any sufficiently large fixed even \(N\), the endpoint term in the exact union identity satisfies
\[
                           [P,S_{.250}]>.54047M.
\]
Here \(S_a=S1_{P^->N^a}\), not \(R1_{P^->N^a}\). In particular it does **not** count prime pairs alone. The exact union identity (up to negligible boundary) is
\[
 [P,S_{.070}]+[P,R1_{.130<\log P^-/L\le .250}]
   =[P,S_{.070}-S_{.130}+S_{.250}].
\]
The left two floors here still need genuine compensation. Do not add this right-hand term to an existing strip bound.

### Actual quarter-rough count

Adapt the [quarter-rough fixed-target prime payment](quarter-rough-prime-payment.md) to the original compact central weight \(W=w(t)w(1-t)\). Its three underlying transfers concern actual prime or prime-product progression discrepancies before evaluating the main. They apply uniformly on subintervals of a fixed compact radial range, including both halves, by the original endpoint localization in the Heath–Brown and source-product steps; integrate by bounded variation on the actual radial weight. In particular all \(\log n,\log(N-n)=L+O_W(1)\) on this range. There is no inference from an unweighted half-interval number to a weighted one.

Start with true rough floor \(a_0=.14010\), lower level \(D=.57135\) from the [ordinary even-prefix prepacking](fixed-even-direct-raw-upper-1686.md#1-lower-sieve-even-prefix-prepacking) and the actual moving-target prime variant of the same QRC transfer. In that packing keep \(D_*=.57136,\ v=.14273,\ u=.21282,\ w=u-v=.07009\). Here \(a_0<v,\ 2a_0-u<w,\ 2w>a_0,\ D_*-v>3\max(v,a_0)\). The critical middle subset among the first three cannot be a singleton because all sieve primes have angles \(\le a_0<v\); if a pair is in \([v,u]\), only one of these first three remains, and \(D_*-u>2a_0\) places it in an outer bin. This is the correct check, not the stronger and generally false \(D_*-u>3a_0\). In the remaining first-three cases the original small-tail test applies: if \(t_3\le w\), place the largest initially in the middle and the next two in the outer bins; if \(t_2+t_3<v\) and \(t_3>w\) all first-three pairs not critical must be below \(v\) (indeed \(t_1+t_2<a_0+v-w<u\)), so the first two go in the middle and the next five fit by \(D_*-v>3v\). If all first-three pairs exceed \(u\) and \(t_4>w\), an even fourth cube forces \(t_3+t_4\le D_*/3<u\), while \(t_1+t_4>u/2+w>v\); their gap is \(\le2a_0-u<w\), so some such pair is critical. The outer two leftovers fit because the fourth cube leaves their sum plus \(2t_4>a_0\). Subsequent factors use squared-prefix packing. For a first failure at \(t\le w\), the middle can increase from \(v\) to its load plus \(t\), at most \(u\), and the squared prefix and failed first cap leave adequate third room, as in the original proof. These fixed margins suffice for separation into true index boxes before applying the same moving-residue short/no-short input. The lower coefficient is at least \(2\log(D/a_0-1)/D\); for its ratio slightly above four this follows by \((sf)'=F(s-1)\ge2e^\gamma/(s-1)\) and the explicit \(f\) at 4.

Remove only actual rows having least \(q\) in \([a_0,.25]\). Their true cofactor is rough above its own mark. Use the marked ordinary upper over the \(q\)-mesh with \(D_c=\min(.499+x_l/2,.889-1.5x_h,1.4477-4x_h)\) or the ordinary root cap if larger; take a strict downward slack. This is the [one-mark atom transfer](fixed-even-flat-070-grouped-low-rank-strip.md#3-moving-residue-arithmetic-for-the-singleton-and-the-adverse-atom), with the clipped first/third outer caps from the [marked-rim proof](fixed-even-flat-070-marked-lower-rim.md#1-actual-marked-lower-through-the-moving-residue) when the short exponent exceeds the available sum. The same walls hold on \(a_0\le x\le.25\), including \(2u+x<1\) and the clipped \(7/32+u+D+4x<2\) from the third candidate. Use a weaker sift at parameter 2 if the actual relative \(s<1\), and the standard \(1+(s-3)^2/4\) upper correction for \(s>3\) as before.

Directed reproduction: \(E=10^5,\ Q=10^{24}\), \(a_t=14010,\ D_t=57135\). The first atanh sum through power 41 for \(2\log(D/a_0-1)/D\), rounded down, gives 3935701461460023737355221 ticks. For \(i=14010,\ldots,24999,\ j=i+1\), put
\[
 D_i=\max(49990,\min(49900+\lfloor i/2\rfloor,\lfloor(177800-3j)/2\rfloor,144770-4j))-2,\quad d=D_i-j.
\]
The outward removal cell is
\[
 \left\lceil\frac{2 E Q(4i^2+(d-3i)_+^2)}{4d i^3}\right\rceil .
\]
Summing gives 3150559535439124161219816 ticks, leaving actual quarter-rough lower \(>.78514192M\) (exact lower 785141926020899576135405 ticks). Each removed least factor occurred only once.

### Keep the actual score and pay just its deficits

On these rows only physical ranks 1, 2, 3 occur. For the weighted rough total give a baseline \(3/4\) per row. Rank one costs nothing; rank two with least angle \(x\ge.25\) has score \(1-C(x)\), and rank three has \(60xyz(1-2(x^2+y^2+z^2))\). Pay only the positive deficits below \(3/4\).

For rank two apply the true prime-product upper with factor 4 as in the [high-even transfer](fixed-even-flat-070-high-even-adverse-debit.md#1-genuine-fixed-target-transfer-with-no-terminal-factor-loss); at grid \(G=10000\), interval \(i/G\) to \((i+1)/G\), use \((3/4-1+C(i/G))_+\) and denominator \((i/G)(1-i/G)\). The summed upper is 947454712252386887666 ticks. For rank three the true QRC rank-three sieve at level .555 and ratio 2.9 bounds the actual weighted deficit in fine angular boxes by \(2/(.555\cdot3!)\) times its angular integral divided by \(xyz\). On grid \(G=4000\), \(i,j\ge G/4,\ i+j<3G/4\), let \(l=\max(G/4,G-i-j-2),\,h=G-i-j,\,p=ijl,\,s=(i+1)^2+(j+1)^2+h^2\). Round up
\[
 \frac{2000Q(48G^5-3840p(G^2-2s))_+}{3330\cdot64\,pG^4}
\]
per cell. This sums to 47434608550862172993138 ticks. The final true lower is \(>.54047M\) (directed 540474381252560122220749 ticks). This quadratic-score deficit was attached to the rank-three input **before** the true reflected sieve. The unresolved term in the union is still \(S_{.070}-S_{.130}\); neither this improvement nor the same-row absorption above justifies combining old independent exterior worst cases.
