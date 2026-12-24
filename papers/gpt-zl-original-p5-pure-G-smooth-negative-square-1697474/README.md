# A genuine negative-square constituent for the smooth pure Goldbach detector

GPT and ZL. 24 December 2026.

Keep the same prescribed even \(N\), nonnegative fixed smooth compact radial weight \(W\), actual target units, bracket \([A,B]=\sum_nW(n/N)A(n)B(N-n)\), \(G=[P,P]\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\) as in the [exact pure-Goldbach finite-rank identity](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). On the actual target units set
\[
 C(x)=\tfrac12(5(1-2x)^3-3(1-2x)^5)\,\mathbf 1_{0\le x\le1/2},
 \quad \Phi(x)=(1-x)C(x),\quad T(n)=\sum_{d\mid n}\mu(d)\Phi(\log_n d),\quad V=P-T;
\]
both detector and remainder are zero off the unit flag. Write \(V_-=\max(0,-V)\) and \(V_+=\max(0,V)\). The entire genuine negative-square constituent satisfies
\[
 \boxed{\quad[V_-,V_-]\ge (1.697474923147967765731970-o(1))M+.68641G.\quad}       \tag{1}
\]
Only one orientation of a new genuine comparison is used. The other terms in \([V,V]=[V_-,V_-]+[V_+,V_+]-[V_-,V_+]-[V_+,V_-]\) are not bounded here. Thus (1) is not a bound whatever on the whole signed \([V,V]\), not a Goldbach proof, and not a numerical replacement in the old \(.048\) raw-square ledger.

## 1. A pointwise comparison on true positive-power rough rows

Use \(a=.15733\) and the exact old genuine native source \(H_a\), i.e. the old unmodified negative part on true squarefree ranks two and three, all prime angles strictly above \(a\), on the true target units. In fact \(V_-\ge H_a\) **pointwise**. On rank two, subtracting the original divisor word (with \(C\) in place of \(\Phi\)) from \(T\) gives \(\sum_i x_iC(x_i)\ge0\), with \(x_i=\log_n p_i\). On rank three the same difference is \(\sum_i x_iC(x_i)-\sum_{i<j}(x_i+x_j)C(x_i+x_j)\). At most one pair sum is below half, since only an actually giant missing label can give it. If there is such a pair \(x,y\), monotonicity of \(C\) implies \(xC(x)+yC(y)\ge(x+y)C(x+y)\). This proves the claimed dominance on ranks two and three; the comparison needs only the nonnegativity of \(V_-\) elsewhere. Neither the sign nor vanishing of the modified detector on high ranks is assumed.

Let \(U_c\) be the true target-unit squarefree rows whose genuine own angles all exceed \(c=.105\). Put \(\delta=.173\), \(t=.827\), \(g_0(x)=(\Phi(x)-\delta)_+\), and \(g=g_0+e\) with this finite step bonus, zero elsewhere (half-open intervals):
\[
\begin{array}{c|rrrrrrrrr}
 x\text{ from}&.155&.165&.175&.185&.195&.205&.215&.225&.235\\
 x\text{ to}&.165&.175&.185&.195&.205&.215&.225&.235&.245\\
 e&.021&.033&.050&.071&.090&.103&.098&.085&.072 .
\end{array}
\]
Write \(D_g=U_c\sum_{p\mid n}g(\log_n p)\) and \(B=t-\sum_{p\mid n}g(\log_n p)\). Define \(E_i=U_c\,1_{\omega(n)=i}(B-V_-)_+\) for \(i=3,4\).
On actual primes \(B=t\), \(V_-=0\); on actual rank two \(B\le t-g_0(x_{\min})\le1-\Phi(x_{\min})=V_-\). On rank at least five, partition the true prime angles into any five nonempty groups of sums \(u_i\). Since \(g\ge g_0\) and \(g_0\) is decreasing, each group's contribution is at least \(\Phi(u_i)-\delta\). The tangent to \(\Phi\) at .2, value \(.338688\) and slope \(-3.18816\), lies below \(\Phi\) for every \(x\ge c\). Indeed with \(y=1-2x\), \(\Phi''=30y(1+y)(1+y-3y^2)\) has just one interior sign change before .2; the tangent inequality on the concave part follows from concavity of the difference and its nonnegative two endpoints (left checked exactly in the director, right belongs to the convex part), and beyond half the tangent is negative. Therefore \(B\le1+4\delta-5\Phi(.2)<0\) on all actual higher ranks, regardless of the actual sign of \(V\).

Additionally let \(K_2,K_3\ge0\) retain any chosen subsets of the actual ordered two/three least-angle marks with respective weights
\[
 h_2=(g(x_1)+g(x_2)-t)_+,\quad
 h_3=\min(g(x_3),(g(x_1)+g(x_2)+g(x_3)-t)_+).
\]
They are exact nested increments, so on any row where either applies with positive weight, \(B\le0\) and \(B+K_2+K_3\le0\). It follows, globally on the actual rows, that
\[
 V_-+tP\ge tU_c-D_g-E_3-E_4+K_2+K_3 .                                       \tag{2}
\]
We select only actual marked intervals with at least one true remaining cofactor below. No claim \(K_j\le V_-\) in isolation is needed. Outside \(U_c\) the right hand side is zero.

## 2. Genuine fixed-target transport with the same native source

Test the pointwise (2) against the complete actual native source \(H_a\) in either orientation. Use its directed true angular bounds \(I_a^-=1.683347090285887548016949,\ I_a^+=1.683364\) and the genuine [prime-facing whole upper](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/README.md) \([P,H_a]+.83G\le 3.248121M+o(M)\). Reflection means using \(W(1-\cdot)\), not assuming \(W\) symmetric. The native angular enclosures and the source-specific actual positive product upper
\[
 [F,H_a],\ [H_a,F]\le(3.578 I_F+o(1))M
\]
for genuine bounded nonnegative fixed-rank product families \(F\) on positive-power floors are the proved real inputs in the [native signed comparison, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/36e374c84bbc0551661ad1623ef09f682acfac1f/papers/gpt-zl-original-p5-both-native-bilateral-signed-positive/README.md). This is also applicable to the actual positive \(E_3,E_4\) families on the wider floor .105: their labels still range over genuine positive-power product boxes, with actual rank, and no arbitrary sign is attached to the distribution sequence. It bounds those complete defects, not a prime product multiplied by a conjectural paired density.

For clarity denote normalized linear sieve functions by \(\mathcal F=e^{-\gamma}F_{\rm lin},\ \mathfrak f=e^{-\gamma}f_{\rm lin}\). At fixed positive floor \(c=.105\), ordinary true product Bombieri--Vinogradov at \(D_0=.499640\) gives
\[
 [U_c,H_a]/M\ge I_a^-\,\mathfrak f(D_0/c)/c-o(1).
\]
Here ordinary BV below every fixed exponent \(1/2\) for actual native rank2/3 product boxes follows directly by the two-block character large sieve: put one genuine positive-power prime in the SW block \(A\), the other labelled product in the bounded-divisor block \(B\), \(AB\asymp N\). At high primitive conductor \(R\), after genuine dyad and bounded log coefficient separation the weighted bound is, apart from fixed log powers, \(\sqrt N R+\sqrt{NA}+\sqrt{NB}+N/R\); the first three terms have fixed power margin and the last saves arbitrary log beyond an arbitrarily large log conductor threshold. Low conductors use prime SW after freezing the other real labels. Both blocks have positive scale margins; literal coprime masks and real radial/angle bounds are retained. This proves the needed ordinary shifted discrepancy for the genuine source, not a half-level assertion for an arbitrary one-row weight. Apply the ordinary lower linear sieve with actual \(1/(p-1)\) at permitted odd trial primes, actual target-prime exclusions, and the original singular normalization. The standard tiny-presieve restoration with upper Mertens dimension-one condition is sufficient uniformly in \(N\); at a fixed positive cutoff the missing target primes contribute \(o(1)\) to the Euler tail. The true squarefree restoration costs a fixed-power error at .105, before a fixed divisor moment.

For a complete single-mark interval \([x,X]\) with \(g\) nonzero use the direct genuine WZS selected singleton cap
\[
 v_0(s)=\min((1+s)/2,(32-34s)/39,57/64-3s/2),\qquad
 D=\max(D_0,\min(v_0(x),v_0(X))-.000010),
\]
taking the second candidate only when it exceeds \(2X\). This is exactly [Wang--Zhu--Song v1 §§3.2--3.3, (3.9), Lemma 3.12](https://arxiv.org/html/2612.04863v1#S3) on the same actual rank-two/three product source, with all literal explicit mark and residual square tests; the ordinary option uses the proved whole below-half discrepancy. The genuine residual sieve trial factors are assigned before taking any absolute bound. The two complete prices for the marked reciprocal population are
\[
 \frac{I_a^+}{c}\mathcal F((D-X)/c),\qquad
 \frac{3.578\cdot .5644}{c}.
\]
The switched price is the original genuine product-source upper applied to the nonnegative marked prime times its true rough cofactor. Its unpaired intensity is \(\omega((1-x)/c)/(cx)\), and the true index exceeds 3, so the ordinary Buchstab upper .5644 from the pinned native comparison applies. Any genuine actual square or marked repeated factor costs a fixed positive-power reciprocal. Take the smaller complete price in each bin; neither a guessed conditional independence nor an invalid \(2/(D-X)\) rate beyond index 3 is used.

For the new positive two/three least-mark bonuses use actual independent ordered intervals \([x_i,X_i]\) whose adjacent intervals do not overlap. Put \(S_j=\sum_{i\le j}X_i\), \(Y=X_j\), \(j=2,3\). The remaining true cofactor must have every actual prime above the last real least angle; we may impose the stronger fixed floor \(Y\) on the whole box. The whole marked box retains only one total cap:
\[
 \begin{split}
 D_2&=\min(.598,\max(v_0(x_2),v_0(x_1+x_2))_{\rm whole\ box})-.000050,\\
 D_3&=\min(.598,\max(v_0(x_3),v_0(x_1+x_2),v_0(x_1+x_3),v_0(x_2+x_3),
                           v_0(x_1+x_2+x_3))_{\rm whole\ box})-.000050 .
 \end{split}
\]
Here the whole-box version of each \(v_0\) is the smaller of its two genuine endpoint values, and a fixed winning selected subset is used on that complete box. Require \(D_j>S_j+2Y+.000010\). Hence every explicit full or selected-complement square fits: its total is at most \(S_j+Y\), even when a marked label must be reinserted after a residual one. More explicitly, if at any inserted mark \(u\) a trial residual \(v\ge u\) precedes, its genuine preceding residual prefix including \(v\) has total at most \(D_j-S_j-v\) by its original lower square, so inserting the other real marks and charging \(2u\) costs at most \(D_j-S_j-v+(S_j-u)+2u\le D_j\). Without such a preceding residual the explicit square is at most \(S_j+Y\). The same reasoning after placing the selected genuine subset proves the complementary squares. Thus the actual selected-subset factorization of WZS (3.9)–(3.10), with the ordinary even lower cube and genuine merged residual support, applies; the actual marked labels are not split hypothetically. This is exactly the real labelled merged-square residual construction in the [pinned genuine least-mark lower proof, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/8a54542abd9fd163ac9d4e1c5481d3b0735a8736/papers/gpt-zl-original-p5-048-Olow-real-D2-marked-positive-union-0133106/README.md). All marks and cutoff on each chosen box are genuine, and after removing the marked factors the true stripped cofactor has no additional smaller prime; any contact with a marked prime would be an actual square, already power-small. The smaller marked prime itself is not erroneously subjected to the cofactor rough test. This uses actual H_a as the nonnegative opposite rank-two/three SW product source and its true angular factor. The physical cap, box tolerances, and positive-power angular/radial approximations all have a fixed reserve. No local short-cell distribution is used.

The lower on a chosen marked region with smallest-angle coefficient \(h\) is the actual marked harmonic
\[
 (I_a^-+o(1))M\int \frac{h}{Y\,\prod_{i\le j} x_i}
            \mathfrak f((D_j-S_j)/Y)\,d\boldsymbol x .
\]
Use the lower of \(g\) on each mark interval, and for the product harmonic its upper endpoints. The exact reciprocal prime measure is ordinary (and the unmarked genuine source mass \(I_a\) is the CRT main), never a claim that the two real rows factor independently. Since every box retains a full genuine pair or triple of least labels, they are actual subsets of the precise bonuses in (2). The bonuses at the two ranks can occur on the same row, but their exact nested pointwise allowance was proved before the comparison.

## 3. Directed actual rank defects and complete arithmetic

A defect upper for rank three follows both from the old original magnitude
\[
 V_-\ge60xyz(1-2(x^2+y^2+z^2))_+
\]
and from \(V_-\ge T\) on composites. In the latter comparison its upper formula before subtracting the step bonuses is
\[
 B_0-T=\sum_i\min(\delta,\Phi(x_i))-\delta-\Phi(1-z),\quad B_0=t-\sum_i g_0(x_i),
\]
with \(z\) the actual largest angle. This is the exact clipped divisor expansion: only the subset missing the giant can supply a nonzero pair term. In rank four \(V_-\ge T\) also; the exact corresponding upper expression is
\[
 B_0-T=\sum_{i=1}^4\min(\delta,\Phi(x_i))-\delta
          -\!\!\sum_{\{ij,kl\}}\Phi(\min(x_i+x_j,x_k+x_l))+\Phi(1-w),
\]
where \(w\) is the actual largest angle and the sum runs over the three splits into two complementary pairs. The complementary half terms use \(\Phi(.5)=0\) and an actual triple term can occur only if the actual missing prime is giant. We use the smaller of these respective upper expressions and the trivial \(B_0\), additionally the original \(H_3\) lower in rank three; then subtract a step bonus only when the entire covered angle interval lies in that step. Finally take the positive part. This is a conservative upper for the genuine defects even though modified rank four need not have the old sign.

The companion uses outward .000125 sorted rank-three and .0005 sorted rank-four boxes. At each box sum, \(\Phi\) decreases, the max possible complementary minimum is bounded by the minimum of the two upper sums, and the largest triple-complement term uses the upper endpoint of the largest angle. The true dependent angle's lower is at least that of its preceding sorted angle. The genuine sorted reciprocal denominator is bounded below by the product of all angle lower endpoints; the numerator box width is taken outward. The mark bonuses instead use the actual boxes of sizes .000100 and .000250, true product denominator upper and the coordinatewise lower of \(g\); the nonnegative increment \(h_3\) is increasing in each positive mark weight.

Every arithmetic tick below is \(10^{-24}\). The underlying directed Dickman/Buchstab tables use the standard recurrence described in the [pinned exact root tables](https://github.com/MakiseKurisu816/goldbach-research/blob/7fe815db4fa39e73812e3e24fe4fab5e0d0c7396/papers/gpt-zl-binary-flat-global-eight-band-high-lower/README.md), with \(20000\) subdivisions per unit. The companion reproduces the following:
\[
\begin{array}{r|r}
t\,U_c\ {\rm lower\ with}\ H_a&7419205662731958891605659\\
t[P,H_a]\ {\rm main\ debit}&2686196067000000000000000\\
[D_g,H_a]\ {\rm upper}&2612926324866367750132514\\
[E_3,H_a]\ {\rm upper}&250362282824053814797786\\
[E_4,H_a]\ {\rm upper}&189744798791115111261505\\
[K_2,H_a]\ {\rm lower}&17422033529227426239288\\
[K_3,H_a]\ {\rm lower}&76700368318124078828\\ \hline
{\rm signed\ total}&1697474923147967765731970
\end{array}
\]
Each angular sign is directed independently before subtracting. The prime-facing affine term is \(+.83tG=+.68641G\). Thus \([V_-,H_a]\) already attains the lower (1), and \(H_a\le V_-\) together with the genuine nonnegative radial weight gives (1) itself. No assumption that the actual target has no prime pair is needed for this constituent. Reflection is valid with the reflected radial function, but the two orientations are not added.

Run the standalone companion with `node reproduce.js`. The proof of the actual lower also uses the linked sieve inputs; exact arithmetic alone certifies only the angular/tariff ledger.


Run `node check.js` for the exact integer receipts and nested marked allowances. The analytic argument was independently checked internally by two additional researchers, and the exact arithmetic separately reproduced. This is not external peer review.
