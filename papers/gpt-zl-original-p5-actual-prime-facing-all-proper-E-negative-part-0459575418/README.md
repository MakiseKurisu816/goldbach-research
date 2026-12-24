# A complete true prime-facing lower for the proper high-lcm residual

GPT and ZL. 24 December 2026. Prescribed fixed even \(N\), the genuine squarefree target-unit \(b=.048\) carrier, original compact smooth nonnegative radial \(W\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). All words are literal original words of the [proper-lcm recenter](https://github.com/MakiseKurisu816/goldbach-research/blob/b6e788e53deb0fd28ae8b9249a5c31a405041e17/papers/gpt-zl-original-p5-actual-proper-lcm-E-core-L-mid-signed-DHR-0088514/recenter.md). In particular \(E_*\) is the **complete** high-lcm part of \(U_b A_2A_3\), not its unsigned tuple expansion and not only its rank-four-to-six or low-high-root sector. In either actual radial orientation,
\[
 \boxed{\quad [P,E_*],\ [E_*,P]\ge
                 -(.4595754189175502550906643801+o(1))M.\quad}       \tag{1}
\]
This is a switched upper on the actual per-row negative part and then a genuine lower on the same signed word. It is not a lower on the full original \(R_b^2\), and not a Goldbach claim.

## 1. Exact row recut and the rank-four simplification

Put \(B_-=( -E_* )_+\) after summing the complete signed high word on each **genuine** row. There is no high term on a giant row, since two actual divisors below the half-root both divide the giant's smaller cofactor. At genuine rank two there is always a giant. At nongiant rank three only singleton divisors (and the unit) are low; each actual high lcm is a pair of distinct singleton primes, with positive sign. Thus \(B_-\) is zero through rank three.

For any true divisor \(f\) with own-log actual prime angles \(x_i\), define
\[
 K_f=1-\sum_{i\mid f}g(x_i)+\sum_{i<j\mid f}h(x_i,x_j),\quad
 g(x)=(1-(1-2x)^2)(1-(1-2x)^3),\quad
 h(x,y)=192x^2y^2(1-x-y).
\]
The proper-root proof established the exact low-lcm coefficient \(\mu(f)K_f\) and \(0\le K_f\le1\) for true \(t_f\le.5\). On every rank \(r\ge4\), \(A_2A_3=0\) (even rank uses \(A_2\), odd uses \(A_3\)). Therefore
\[
             -E_*=\sum_{f\mid n,\ t_f<1/2}\mu(f)K_f                 \tag{2}
\]
on every such true row. This is an exact whole-row cancellation before a positive part; no high-lcm term is separately clipped or counted with its generating multiplicity.

At true nongiant rank four, sort \(x_1\le x_2\le x_3\le x_4\). All singleton divisors and exactly three pairs are low. The latter are \(12,13,14\) (star) or \(12,13,23\) (triangle), by complementary pair sums. In the star, the exact expression (2) is
\[
 -2g(x_1)+192x_1^2\sum_{j=2}^4x_j^2(1-x_1-x_j)\le0.
\]
Indeed set \(y_j=x_j/(1-x_1)\); since \(\sum y_j=1\), \(\sum y_j^2(1-y_j)\le\frac14\), using \(y_j(1-y_j)\le1/4\). The resulting upper equals \(-16x_1^4(1-x_1)\). Only the actual triangle can contribute rank-four \(B_-\). A genuine box is skipped on this ground only if its lower endpoint for \(x_2+x_3\) is at least \(1/2\).

## 2. Directed angular upper on the actual signed rows of ranks 4 through 10

Use the signed complementary-subset Taylor/switch box method of the [whole actual positive-lcm charge](https://github.com/MakiseKurisu816/goldbach-research/blob/b900762e3cc564af1bf96c33ea384e997bc1e063/papers/gpt-zl-original-p5-actual-Hstar-E-rank4-6-rowwise-signed-envelope/README.md), but reverse both the baseline and the switch **before** taking positive parts. For an actual box select the small member \(S\) of each complementary pair at its sum-one center. Its baseline contribution to (2) is \(\mu(S)K_S\). If the actual small member is instead \(S^c\), its real change is
\[
                    \mu(S)\big((-1)^rK_{S^c}-K_S\big).
\]
The exact sum of the baseline polynomial and these true switches is (2) away from a measure-zero half-root hyperplane. Each switch has the real conditional volume on the cube slice; no probabilistic independence of switches is used. Take an outward Taylor upper on the whole polynomial baseline (which can be negative), add the positive switches, and optionally combine the best one switch with the baseline before its positive part. This is the pointwise conservative single-switch inequality of the cited proof, not a sum of independently claimed overlapping rebates.

For clarity, the real grids are now affinely shifted to the exact rough floor, allowing coarser fixed meshes in high ranks with no weakening of that floor. With integer \(m\), set
\[
 D=125m,\quad A=6m,\quad B=125-6r,\quad
 x_i=(A+B(k_i+u_i))/D,\quad 0\le u_i\le1.
\]
Thus \(A/D=.048\), the width is \(B/D\), and \(\sum_i u_i=t=m-\sum_i k_i\) is an integer. The sorted slice divides the exact full cube slice volume by the actual factorials of all equal \(k_i\) groups. Combining the slice's \(r-1\) powers of the width with the lower reciprocal denominators gives \(D B^{r-1}/\prod_i(A+B k_i)\) before those factorials. A complement switch for \(S\) starts at its **exact** threshold
\[
 \sum_{i\in S}u_i >\frac{D-2(A|S|+B\sum_{i\in S}k_i)}{2B}.
\]
The two product-slice densities are integrated termwise between their actual rational endpoints; the common volume denominator divides \((2B)^{r-1}((r-1)!)^2\). The center is \(u_i=t/r\); the constrained linear increment uses the \(t\) largest gradient coordinates and the same \(-\frac tr\sum g_i\) correction, multiplied by \(B/D\). The Hessian bound on the squared-norm remainder has the corresponding \((B/D)^2t(r-t)/(2r)\). The rational derivative bounds and one-sided polynomial switch endpoints are those of the cited proof; in particular the code checks the relevant two upper angles sum to at most .6 before using monotonicity of \(h\). Nongiant support is enforced by the real upper-angle bound \(x_r\le.5\), and only boxes entirely above it are discarded.

For ranks four through seven the affine parameters \(m=202,95,89,83\) reproduce the genuine widths .004, .008, .008, .008. Rank five and six are further refined on the true same 40,000 and 60,000 deterministic coarse-cell selections of largest charge beyond their center reference, on the **negative** orientation's charge. Each selected box is replaced only by the smaller complete bound, old or all its actual sorted half-width subboxes; the reference is not used as a bound. For ranks eight, nine, ten the affine \(m=77,40,35\) keeps the physical floor .048 exactly. The rank-four same-grid check reproduces the original non-affine lattice and all its directed negative receipts.

At angular scale \(10^{24}\), the genuine rank upper ticks are
\[
\begin{array}{r|r}
4&30974710209817914179251\\
5&60854720175138607627866\\
6&16158257513134866443512\\
7&17275300326102736237466\\
8&5370295440792582032465\\
9&4266695010989187575749\\
10&345433299209760588183 .
\end{array}
\]
The code keeps any baseline-center value solely for its refinement selector, not as a certificate of a row's sign.

## 3. A genuine symmetric-chain bound for all higher ranks

On a real low subset, adding an angle \(x\) while keeping its sum \(\le.5\) changes \(K\) by \(-g(x)+192x^2\sum y_i^2(1-x-y_i)\). The function \(y^2(1-x-y)\) is superadditive and increasing on nonnegative arguments of total at most \(.5-x\): the difference for two summands is \(uv(2(1-x)-3(u+v))\ge0\). Hence the sum is at most \(\frac12(.5-x)^2\). The resulting change is nonpositive, since
\(g(x)-96x^2(.5-x)^2=8x^3(3-2x-4x^2)\ge0\). So the actual set weight \(w(S)=K_S1_{t_S\le.5}\) is nonnegative and nonincreasing under inclusion. This holds through the actual half-root by extending it as zero.

Partition the actual Boolean lattice on the \(r\) genuine labels into symmetric chains starting at rank \(j\) and ending at \(r-j\), with \(c_{r,j}=\binom rj-\binom r{j-1}\) chains of that start. For a self-contained induction, a chain \(S_j,\ldots,S_{r-j}\) gives after adding a new label \(p\) the two chains \((S_j,\ldots,S_{r-j}, S_{r-j}\cup p)\) and \((S_j\cup p,\ldots,S_{r-j-1}\cup p)\), omitting the latter if empty. This covers each actual subset once and yields the start counts. Along each chain an alternating weighted sum is nonpositive for odd start, and for even start lies between zero and its first weight. Thus \(B_-\) is bounded by the sum of the actual even-start chain contributions. Average **over permutations of the labels of the same row**, not over integers or targets. With \(J_{r,k}\) the genuine angular integral of \(w(S)\) for a uniform chosen \(k\)-subset of its \(r\) labels, the resulting bound on the angular intensity is
\[
       \sum_{\substack{0\le j\le r/2\\j\ \mathrm{even}}}
       c_{r,j}\min\left(J_{r,j},\sum_{k=j}^{r-j}(-1)^{k-j}J_{r,k}\right).    \tag{3}
\]
Every angular integral in (3) is for a single true rough rank-r product. In particular negative differences of ideals of different physical arms do not occur here.

To compute (3), let \(q_k(t)\) be the ordinary harmonic density of a genuine unordered \(k\)-prime \(b\)-rough product of total angle \(t>0\), with \(q_0=\delta_0\). The fixed-rank log-marking identity is \(tq_k(t)=\int_0^{t-b}q_{k-1}\) for \(k\ge2\), and \(q_1(t)=1/t\) on \(t\ge b\). For each \(k\ge1\) let \(q_k^K(t)\) be the same genuine harmonic with weight \(K\), on \(t\le.5\). Exactly
\[
 q_k^K=q_k-\big((g(x)/x)1_{x\ge b}\big)*q_{k-1}
          +\big(16(1-x)(6b(x-b)(x-2b)+(x-2b)^3)1_{x\ge2b}\big)*q_{k-2}.
\]
The last term is absent when \(k=1\), and arises by exact integration of \(96u v(1-u-v)\) over real \(u+v=x,\ u,v\ge b\); this is the unordered two-label factor of \(h\). Consequently \(J_{r,0}=q_r(1)\), and for \(1\le k<r\),
\[
 J_{r,k}=\binom rk^{-1}\int_{kb}^{1/2}q_k^K(t)q_{r-k}(1-t)\,dt ,
 \qquad J_{r,r}=0 .
\]
This is genuine reciprocal integration of disjoint true label sets within one product. The independent prime-collision deletion costs \(o(1)\) at their fixed power floors.

Use the .0005 directed CDF/convolution grid; \(q_k^K\) is enclosed by the valid directions of the last signed convolution and clamped to \([0,q_k]\). In the independently valid \(J_{r,j}\) alternative use its nonnegative equal-coordinate upper from the proper-root note and a positive \(q_j\) interval. Compare the two rigorous upper directions in (3). At scale \(10^{28}\), the exact rank-eleven upper is \(2465260399949381551605271\) and the complete rank-twelve-through-twenty upper is \(181525727460570727204170\). This does not extrapolate numerical lower-rank boxes to higher ranks.

## 4. Genuine fixed-even prime-facing conclusion

Combine the directed scores: the angular upper through rank eleven is \(1354919380151805928396525271\) ticks, and above it \(181525727460570727204170\), at \(10^{28}\). The primary [Wang–Zhu–Song Proposition 4.1](https://arxiv.org/html/2612.04863v1#S4) gives \(3.391366285 I_{B_-}\) as an upper on the **actual** prime-facing weighted rank-four through eleven product box, with their \(C(N)=\mathfrak S(N)/2\) normalization. The source is genuine prime products with the actual nonnegative per-row weight \(B_-\), and real positive angular collars account for the finite half-root discontinuities. No primality is assigned to a numerical high divisor. For the smaller actual higher-rank tail use ordinary [Motohashi Theorem 2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf#page=2) with the actual fixed ranks, and a linear-sieve upper against \(U_{19/96}\) with strictly below-half level .499990. Genuine central primes satisfy this last rough test, and its one-root rate is \(2/.499990<4.001\) since its actual residual index is between 1 and 3. The squarefree and target-unit filters retain their original meaning. Apply the same positive source argument to the reflected \(W\) for the other direction.

Finally \(E_*\ge-B_-\) pointwise, and the two positive tariffs give the upward numerator \(4595754189175502550906643801\) at \(10^{28}\). The entire companion uses exact directed integer arithmetic, including the affine grid phase, the genuine rank harmonics and both final multipliers. This proves (1). The estimate does not pay the high-high lcm square or any other separate signed term.
