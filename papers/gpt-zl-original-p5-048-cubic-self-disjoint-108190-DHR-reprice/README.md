# A true small-residual two-root level of 1.08200 and a disjoint cubic-self repricing

GPT and ZL. December 24, 2026.

We retain the original prescribed even integer \(N\), \(L=\log N\), nonnegative compact radial scalar \(W\), original singular normalization \(M=\mathfrak S(N)NL^{-2}\int W\), and genuine prime word \(P\). For actual squarefree target-unit \(n\), set
\[
 S_b(n)=1_{P^-(n)>N^b}\sum_{d\mid n,\ d\le\sqrt n}\mu(d) C(\log d/\log n),\qquad
 C(t)=20(1/2-t)^3-48(1/2-t)^5,\quad b=.048.
\]
Use the same actual prime support and radial weight as the [original selected-arm cubic-self proof](https://github.com/MakiseKurisu816/goldbach-research/blob/aa1d03af0bcbda14cbf09657caed3182c067cb2a/papers/gpt-zl-original-p5-048-cubic-self-both-selected-marked-replacement/README.md). Brackets are the actual reflected fixed-target bilinear scalar. The old upper \([S_b,S_b]/M\le4.0566363849546624735667636+o(1)\) has two genuinely selected divisor books and an overlap subtraction, not independent row moment assumptions.

We prove the replacement
\[
 [S_b,S_b]\le (4.0501439292227490028704907+o(1))M.                 \tag{1}
\]
This is a complete upper on the same signed cubic self-square. It uses a small-residual structured two-root sieve level above the product wall, with explicit **actual** selected/unselected supports. Only the still-unspent both-unselected two-root upper and the truly overlapping selected-book lower are changed. No singly selected global prime-product comparison is changed. The result is not a lower on the surviving original signed outside covariance and does not prove Goldbach.

## 1. Structured small-residual extension
Let the two actual fixed marked products (possibly many real distinct marked primes, with all individual fixed mark floors positive) have exponents \(t_L,t_R\ge.170\), both at most the original half-root .5 where applicable. Let \(m_L,m_R\) bound their largest actual single marked prime exponent in their respective original fixed angular boxes. Require
\[
     \max(t_L+m_L,\ t_R+m_R)\le.58950.
\]
Here upper endpoint limits on the mark products and individual marks are used. The physical residual sieve tests only real primes below \(z\le N^{.048}\), with \(z\) a fixed positive-power cutoff. On each such genuine marked box the preceding true constructed DHR upper/lower weights are transportable with total marked-times-sieve exponent
\[
                   t_L+t_R+\log_N D\le1.08200-\epsilon_0       \tag{2}
\]
at any fixed strict positive reserve \(\epsilon_0\). Thus, for example, both marked products can be between .170 and .410 in exponent and all their genuine individual primes at most .17621, or one may take actual marked products closer to the half-root when their largest actual prime is smaller. Their total sum is **not** restricted to .40. This is a structured support theorem, not a bare distribution assertion for arbitrary coefficient arrays or a new sieve profile. As before a positive DHR lower requires its true residual index to exceed the dimension-two lower threshold.

### 1.1. True small-pool packing

Use the exact physical Poisson, target-IE, common Fourier logarithmic separation and DHR leaf realization of the [actual marked two-root DHR theorem at 1.06650](https://github.com/MakiseKurisu816/goldbach-research/blob/8b494af5e270353c8d7414706f42fbd6c18c28fa/papers/gpt-zl-original-global-two-root-DHR-beyond-unit-106650/README.md), with the identical labels and auxiliary precision order. Let \(A,B\) be the two actual resulting coprime strides (their exact marked products multiplied by their assigned physical residual primes), \(X=N^x\asymp A,\ Y=N^y\asymp B\) after dyadic subdivision, and orient \(x\ge y\). Put \(\delta=(x+y-1)_+\). At active dyads \(x+y\ge1-O(\varepsilon)\), and (2) gives \(\delta\le .08200\) apart from harmless tiny auxiliary reserves. For unbalanced \(y\le.45000\), the preceding induced-Gauss large-sieve one-stride bound has savings \(y/2\ge.085\) and \((x-y)/2\ge.050+\delta/2-O(\varepsilon)\), both strictly exceeding \(\delta\le.08200\). This is unchanged and includes the case of a stride lying essentially on its original marked product.

For the balanced part \(y\ge.45000\), take only the already proved joint-frequency moment with \(k=2\). Let \(u=.000020\), and put
\[
 l=y-x+3\delta+4u,\quad r=x-3\delta-4u,\qquad
 L_*=\max(l,2x-1+u,u),\quad R_*=r .
\]
These are exactly the previous injectivity and moment inequalities with fixed strict reserves. Rather than require a single label size small enough to cross \(L_*\) directly, separate the literal **marked** labels of A from its literal **residual sieve** labels. Denote the exponent sum of the latter by \(S\). All these residual primes have exponent at most .048, and the marked-product exponent is \(t\) in its genuine box. Thus \(S=x-t\), with harmless inward/outer dyadic margins, and every individually marked label has exponent at most m for this very box.

Write \(w=R_*-L_*\). If \(L_*=l\), using \(x+y=1+\delta\) and \(x\ge(1+\delta)/2\) gives
\[
 w=2x-y-6\delta-8u\ge .5-5.5\delta-8u\ge.048840,
\]
\[
 S+w=4x-1-7\delta-8u-t\ge1-t-5\delta-8u
                              \ge .589840-t>m .
\]
If \(L_*=2x-1+u\), then \(w=y-4\delta-5u\ge .121900\) and
\(S+w=1-t-3\delta-5u\ge1-t-5\delta-8u>m\).
If \(L_*=u\), both inequalities have still larger slack. In every case \(w>.048\) and \(S+w>m\) with a fixed margin, using \(t+m\le.58950\). The sum exponent x exceeds \(R_*\). All displayed inequalities persist at \(x+y\) a tiny amount below one with \(\delta=0\): the actual injectivity edge differs from \(2x-1\) by only \(O(\varepsilon)\), absorbed later. The actual powers of the retained frozen tiny auxiliary labels can be included among the small numerical labels.

Here is the genuine factor split, using only the actual prime factors of A (and the harmless frozen tiny integer labels).
* If the actual residual-label sum \(S\ge L_*\), take a smallest-prefix-first crossing of \(L_*\) in a fixed true residual order. Since every such label is at most .048, the crossed sum lies in \([L_*,R_*]\).
* Otherwise first take actual marked labels in a fixed true order until their sum crosses \(L_*-S\). This crossing exists since the entire product exponent exceeds \(R_*\). Its result \(\sigma\) is at least \(L_*-S\) and at most \(L_*-S+m<R_*\). If \(\sigma\ge L_*\) stop. If \(\sigma<L_*\), append actual residual labels until crossing \(L_*\); this is possible because \(\sigma+S\ge L_*\), and the final overshoot is again at most .048.

The inequalities have the explicit positive margin above. One can first move both selection interval boundaries slightly inward using a fixed fraction of those margins, so equal angular endpoints do not create a loss. This chooses a literal subproduct \(a_*\mid A\) with exponent in \((L_*,R_*)\); \(b_*=A/a_*\) is the other actual stride product. No prime power is fabricated and every physical prime occurs in exactly one group. The canonical crossing order can be fixed decreasing within each of the two genuine label families. It involves only true log-sum affine comparisons of the same independent numerical slots, including the two distinct actual membership types. Consequently its selection and recovery can be separated in the preceding DHR leaf realization just as the earlier whole-label prefix packing. The number of large labels is still \(O((\log\log N)^2)\) after the true smooth-part freeze; the additional finite Boolean log comparisons, including \(L_*-S\), introduce only the same subpower/auxiliary cost and do not impose independent arithmetic coefficients on A,B before the actual split. Keep the common logarithmic Fourier separation in the true Poisson kernel, actual rank and ordering conditions and genuine q/r assignment.

The previous joint-frequency inverse moment with \(k=2\) now has its strict injectivity \(JX_{b_*}<Y N^{-c}\) and both true savings exceeding \(\delta\). Consequently its same complete \(J=N^{\delta+O(\varepsilon)}\) actual Fourier-mode sum is power-small relative to XY throughout the balanced active region. Choosing \(\varepsilon\) sufficiently small after the .00034 and .00084 packing reserves, the original smooth and signed-support errors remain arbitrary log small. No \(k=3\) overlap interval or assumption on a probabilistic subset sum is used.

### 1.2. Original full squarefree restoration

For the final rough-positive marked count each actual row contributes at most a fixed constant possible ordered distinct mark tuples, since every actual prime on either row is either one of the positive-power marks or exceeds the true positive-power cutoff \(z\). Thus \(\Omega(n)\) and \(\Omega(N-n)\) are bounded by a constant depending only on the fixed minimum prime floor, even before squarefree restriction. A square on either actual row has prime exponent at least this same fixed minimum \(\kappa_0>0\). Sum over the **actual central integer row divisible by the square**, not over all tuple strides:
\[
 \#\{n\asymp N:\ \exists r\ge N^{\kappa_0},\ r^2\mid n\}
 \ll N\sum_{r\ge N^{\kappa_0}}r^{-2}\ll N^{1-\kappa_0}.
\]
The bound on the opposite actual row is the reflected same estimate. The literal bounded mark multiplicity and bounded genuine score on fixed-power finite ranks preserve this power saving. Repeated own marked primes are a special case, and an opposite marked prime cannot divide the row on the true target-unit support. This deletion is made on the final genuine positive rough count, not on individual signed polynomial terms. The original true target-IE, raw/principal smooth cutoff error and actual singular factor are unchanged; in particular all original local marked exclusions relative to the prime divisor of N are still retained in the physical progression and source. This proves squarefree restoration without a \(\sum_{\rm mark\,tuples}(+1)\) floor loss even when the sum of marked products exceeds .5.

## 2. Repricing the two genuinely untouched pieces

Keep the old complete arithmetic construction, including the original actual near-half-by-half collar (which starts at \(1-x-y\le .0102\)), the original global WZS selected-arm comparisons, and the old selected books \(T_L,T_R\). These are exactly those in the [fixed old complete replacement](https://github.com/MakiseKurisu816/goldbach-research/blob/aa1d03af0bcbda14cbf09657caed3182c067cb2a/papers/gpt-zl-original-p5-048-cubic-self-both-selected-marked-replacement/README.md), with 231 and 224 occupied angle buckets. The literal identity is
\[
 [S_b,S_b]=[S_b-T_L,S_b-T_R]+[T_L,S_b]+[S_b,T_R]-[T_L,T_R].        \tag{3}
\]
No assumption of symmetry of \(W\) is needed. The last term is bounded above by an actual lower on the overlapping selected word. The old exact director expresses its three complete old improvements as .0323922813485408125098034, .0308534124176001759015024, and subtraction of the full old overlap width .0165949927504415284148920. The total old gain .0466507010156994599964138 is already included in the old 4.0566363849546624735667636 upper.

Let \(x=\log_N d,y=\log_N e\) be the full angles of the two real frozen squarefree divisors, whose individual prime labels are all \(>N^b\). For every such fixed nonnegative genuine angular box the rough cofactors are exactly \(N^b\)-rough. Distinctness between opposing true long primes, and the true target-unit restriction, agree with Section 1; one shared true prime would divide \(N\), and its ideal harmonic contact is power-small. The normalized unsigned principal per frozen reciprocal unit is \(c^2/b^2\), \(c=e^{-\gamma}\), just as in the [original complete two-root cubic proof](https://github.com/MakiseKurisu816/goldbach-research/blob/12c5d08cb32f60c6eef0764563117cce186fb2fa/papers/gpt-zl-binary-flat-original-048-cubic-self-complete-outside/README.md). All marked primes exceed the residual cutoff, so their exclusion from the physical small-prime sieve does not change this main, and the target-unit Euler normalization is the same. On these final positive rough counts the actual squarefree restriction follows from Section 1.2, including mark multiplicity. The source may be pooled over the fixed original radial scalar before the global theorem; this is not a new estimate in any individual \(h\)-cell.

Write \(s_0=(.999500-x-y)/b\), \(s_1=(1.081900-x-y)/b\). The new structured theorem applies on any actual frozen box satisfying, on both arms, lower total angle at least .170000, upper total plus largest actual mark at most .589400, and upper total sum \(x+y\le .989000\). These are strict reserves relative to Section 1. The total sieve level \(1.081900\) is strictly below 1.08200. For the new residual level on a box use its outward total marked angle; for the old principal on that box its true old index lies between the inward and outward endpoints. Both use the same genuine dimension-two \(F_2,f_2\) optimal profiles, approximable by the finite construction in the pinned base. The index inequalities have fixed margins; the approximations are taken to their limit after the fixed-target asymptotic. There is no exact physical equality assumption at the sieve-level endpoints.

For same signs \(\mu(d)\mu(e)=+1\), the old upper uses \(F_2(s_0)\), the new upper \(F_2(s_1)\); for opposite signs the old upper uses \(-f_2(s_0)\), the new upper \(-f_2(s_1)\). Thus on the actual **both-unselected** piece (the first term of (3)) the upper is reduced by the corresponding nonnegative difference
\[
 D_F=F_2(s_0)-F_2(s_1),\qquad D_f=f_2(s_1)-f_2(s_0).
\]
On the truly **both-selected** piece (the last term of (3)) a lower increases by \(D_f\) for same signs and \(D_F\) for opposite signs, so the upper of its negative decreases by the corresponding quantity. These two improvements are disjoint from each other. A box selected on just one arm is **not** repriced: its prior actual global comparison is not an old two-root upper. We make no change to the old collar, since all used outward sums are at most .989000.

To be precise about comparison with the old directed book rather than a nominal observed count, let \(U_0\) be the actual old analytic two-root upper integrated over all low boxes and its independently allowed collar. The old single-arm gains lower-bound the differences between the old analytic upper over each actual selected arm and the corresponding new global comparison. Inclusion-exclusion adds back the true upper of the overlapping selected allowance and then subtracts its true lower, of which the old directed full width is an upper. Therefore if an unselected-by-both actual box improves the old analytic upper by a positive amount, and a selected-by-both actual box improves the old analytic lower by a positive amount, both can be deducted from the complete already directed old upper. This remains true when the old directed upper or old width were outwardly rounded: the new directed savings lower-bound differences of the underlying monotone functions, not differences of unrelated upper estimates.

## 3. Exact directed replay and complete replacement

The companion script reproduces the **unchanged** two selected books before computing any new gain. This includes the genuine WZS subset-square caps, true positive and negative source angular totals, exact old directed DHR table through fifteen, the lower per-selected-box gain, full old overlap width, and all old final receipt assertions. The already pinned high-rank angular caps are kept as in that proof.

For the additional disjoint gain, extend the same literal decreasing-prime, disjoint mesh box enumeration (rank \(1\le k\le7\); all other actual boxes get zero new gain) to total angle \(.170\le x\le .5\). The old selector remains confined to its actual old lower and upper endpoints \([.2,.4516]\); its exact original criterion and cardinalities do not change. In each enumerated actual box the old selector flag and the old upper endpoint bucket determine its original membership in each of \(T_L,T_R\). A real divisor in one such box has a unique decreasing label list. Different rank-specific grids do not intersect as actual ranks, and same-bin prime pairs excluded in the old director are still excluded from the new savings. All omitted true shapes are left in the previous upper.

Filter these new savings by the actual total angle lower .170, the actual largest-label-plus-total upper .589400, and actual opposite outward total sum .989000. If the true prime coordinates lie in the box with lower \(l_i\) and upper \(u_i\), with equal mesh length \(h\) on that rank and integer scaling understood, then
\[
 C(\textstyle\sum u_i)\prod_i \frac{h}{u_i}
\]
is a directed lower on its true prime reciprocal angular mass. The underlying reciprocal PNT is used only for fixed genuine prime boxes. Strict ordering via separated bins needs no factorial allocation. The same individual prime never divides both target units; the true reciprocal shared-prime exception is power-small and the fixed number of angular boxes permits the usual actual box limits. The squarefree physical correction is as in Section 1.2. Inward rounding and grouping these lower masses by lower angle rounded down, upper angle rounded up, parity, and old selected flag preserves the literal true box partition. This produces 1143 entries. The old bucket sets are then applied separately to the two arms. Evaluate the old \(F_2\) lower and \(f_2\) upper at the **largest** old index from the two inward angles, and the new \(F_2\) upper and \(f_2\) lower at the **smallest** new index from the two outward angles. Clamp a new index above fifteen to fifteen by monotonicity; an old index above fifteen gives no gain. Both are rounded outward on the delay-function grid, and the difference is clipped at zero. These directions give rigorous lower bounds on \(D_F,D_f\). The normalization \(c^2/b^2\) and multiplication of the two reciprocal mass lower bounds are likewise directed inward. The total analytic error is \(o(M)\) on this fixed finite collection. There is no assertion about independence of the reflected integers, only a genuine harmonic product after the two-root CRT return.

At scale \(10^{25}\) the additional exact receipts are
\[
\begin{array}{c|r}
\text{both unselected (328216 listed ordered pairs)}&11997504118928385564175\\
\text{both selected (324800 listed ordered pairs)}&52927053200206321398554\\
\text{complete additional lower gain}&64924557319134706962729 .
\end{array}
\]
Pair counts include entries with zero directed difference. Consequently the new whole upper is exactly the old directed upper minus this replacement gain:
\[
 40566363849546624735667636-64924557319134706962729
 =40501439292227490028704907.
\]
This proves (1). No new proof is claimed on other sieve levels, and no old one-arm alternative or overlapping book is added again.

## 4. Consequence for the same original conditional outside target

The [old actual outside criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/aa1d03af0bcbda14cbf09657caed3182c067cb2a/papers/gpt-zl-original-p5-048-cubic-self-both-selected-marked-replacement/README.md) uses the separately established genuine extended global prime-facing lower \([P,S_b]\ge(1.8674988866319437723970052+o(1))M\) in each orientation. The same genuine native \(a=.15733\) restricted original p5 square has \([R_a,R_a]\ge(.526317708206270468454850+o(1))M+.59843 G\). These are unchanged original operands, with \(R_b=P-S_b\), \(G=[P,P]\). Define the true outside covariance (at least one arm outside the \(a\)-rough support)
\[
 \mathcal O=[R_b,R_b]-[R_a,R_a].
\]
The same exact full-square and prime-facing identity now gives
\[
 \mathcal O-.40157G\le(-.2111715522474090103783697+o(1))M.       \tag{4}
\]
The established [rank-eight-and-higher adverse bound](https://github.com/MakiseKurisu816/goldbach-research/commit/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c) supplies a disjoint lower comparison \(\mathcal O\ge O_{\ell}-(.051835469355348808466473+o(1))M\), where \(O_{\ell}\) uses precisely the original ranks two through six on both arms, minus the native square. Therefore a genuine **conditional** same fixed-even lower under \(G=0\) strictly above
\[
 O_{\ell}/M>-.1593360828920602019118967
\]
with fixed positive margin would suffice. This is the updated target, **not an attained lower**. The arithmetic extension and the actual whole-square upper neither establish that lower nor exclude all sufficiently large Goldbach exceptions.


## Independent verification

The complete transport and repricing arguments were independently checked internally by two additional researchers. The exact directed integer replay in `check.js` was independently reproduced. These checks are not external peer review.
