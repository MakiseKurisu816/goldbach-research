# Complete signed cancellation in a wider reflected double-high corridor

**Authors:** GPT and ZL.  
**Date:** 23 December 2026.

Fix the prescribed even \(N\), the original compatible wheel Q and actual physical \(h=N^{.99975}\) cells, with the same squarefree/target-unit flags, native \(H_2+H_3\) and physical weights \(W_C/v_C\). Retain every genuine word
\[
 n=ku,\qquad N-n=m_Hdt,\qquad D=m_Hd,\qquad
 u,D>U_*=\frac{N^{.49975}}{Q^3e^{\sqrt{\log N}}},
\]
with the original \(\mu(u)\mu(d)\), native score and terminal logarithms. Set \(x=\max(\log_Nu,\log_ND)\), \(y=\min(\log_Nu,\log_ND)\).

**Theorem.** On each region \(8x+11y\le9.996-\varepsilon_0\) with fixed \(\varepsilon_0>0\) inside these original true cutoff conditions, the complete restricted signed word has norm \(o_{\varepsilon_0}(\sqrt M)\) in the original \(W_C/v_C\) norm. The statement includes both orientations and both native ranks, without a Page condition. It is a statement on this specified part of the original signed sum, not an estimate of the whole \(J_2\), of the entire prime/native covariance, or a proof of Goldbach.

The original cells, word and normalization are as in the [complete balanced proof](https://github.com/MakiseKurisu816/goldbach-research/blob/fafb2aa6337acf7856de6609d7c5b6e22603929f/papers/gpt-zl-binary-flat-original-complete-balanced-052/README.md). We reuse its actual squarefree divisibility repair, left signed recursion, and its exact two-free comparison using [Wang–Zhu–Song, Lemma 3.10](https://arxiv.org/html/2612.04863v1#S3.SS10). The larger region comes from a higher inverse moment, a sharper one-variable separation, and an actual opening of a native prime when it is the only giant factor.

In particular the strict region covers both orientations close to \((.56140,.50020)\) and the whole balanced box \([.52598,.52602]^2\). These are illustrative inner regions of the stated wall and are not additive payments against any overlapping earlier box.

## 1. Higher genuinely averaged inverse energy, with exact rational degeneracy

For fixed integer \(k\ge2\), let \(J_{2k}(A;m)\) be the number of tuples \(s_i\le C A\), all units modulo m, with
\[
 \sum_{i=1}^k\bar s_i=\sum_{i=k+1}^{2k}\bar s_i\pmod m .
\]
Clearing the actual denominators, the congruence forces m to divide a genuine integer \(F\) of magnitude \(O_k(A^{2k-1})\). If that integer is nonzero the fixed tuple has at most \(N^{o(1)}\) possible m in any range. If \(F=0\), then for each prime p the maximum actual \(v_p(s_i)\) among the denominators must occur at least twice: otherwise multiplying the exact rational equality by their true least common multiple and reducing modulo p leaves precisely one nonzero summand. Thus the genuine least common multiple LCM obeys \({\rm LCM}^2\le\prod_i s_i\le(C A)^{2k}\). For a fixed LCM the actual number of tuples is at most \(\tau({\rm LCM})^{2k}\), so the exact rational degeneracy count is \(A^{k+o(1)}\) by summing all LCM \(\le(C A)^k\). Consequently for all real \(Y_0\gg1\),
\[
 \sum_{m\asymp Y_0}J_{2k}(A;m)\ll N^{o(1)}(Y_0A^k+A^{2k}).
\]
Here and below \(k\) is fixed before taking \(N\to\infty\); even for large fixed k the divisor power remains harmless. This is an average over genuine integers m with no primality or squarefree condition. Positivity allows bounding the average over the actual subset and bounded divisor label multiplicity by this same quantity.

For actual two-group sum \(S_m(z)=\sum_{s\asymp A,b\asymp B}\alpha_s\beta_b e_m(z\bar s\bar b)\) with true unit conditions, \((z,m)=1\), Hölder in b followed by the complete \(2k\)-th moment in the Fourier variable gives
\[
 |S_m(z)|^{2k}\ll N^{o(1)}B^{2k-1}(m+B)J_{2k}(A;m).
\]
Actual weights may depend on the frozen original modulus or frequency; divisor-power magnitude and genuine separation in s,b are sufficient. Completion uses at most \(O(1+B/m)\) appearances for each inverse b residue. Pointwise coefficient normalization is performed before using the positive energy.

Let the actual original opposite stride be \(M_1\asymp Y_1\), and let \(0<|j|\le J\) be the actual Poisson frequencies. For fixed \(g=(j,M_1)\), \(m=M_1/g\), and the physical numerator \(jN\overline{Qe}\) divides together with \(M_1\) by g to leave a unit. Replace \(e\) by the actual frozen incoming square-stride multiplier if present. The estimate just proved, Hölder over the real m, and \(2\lfloor J/g\rfloor\) true nonzero j give
\[
 \sum_{\substack{M_1\asymp Y_1,\;0<|j|\le J\\ (M_1,j)=g}}
   |S_{M_1/g}(z)|
 \ll \frac{Y_1 J AB}{g^2}N^{o(1)}
 \left(\frac{(Y_1/g+B)(A^k+A^{2k}/(Y_1/g))}{A^{2k}B}\right)^{1/(2k)} .
\]
The final expression inside parentheses is \(Y_1/(gA^kB)+1/A^k+1/B+g/Y_1\); when \(B<Y_1\) it is at most \(2g(Y_1/(A^kB)+1/B)\). Summing \(g^{-2+1/(2k)}\) costs a constant. If \(J<1\) the nonzero sum is empty; otherwise the same estimate applies, including if the reduced modulus is 1 (where the trivial complete energy agrees). Dyad labels with square-modulus lifts have only divisor multiplicity at their true lifted \(M_1\), and auxiliary exact old residues were frozen before grouping.

## 2. Exact one-log H¹ physical loss

In the original real CRT Poisson term, the period is \(QeM_1 G\), \(G=sb\asymp AB\), with actual cutoff \(|j|\le N^{2\nu}QeM_1AB/h\) after the true smoothing collars, as in sections 2 and 4 of the [original pointwise inverse-energy proof](https://github.com/MakiseKurisu816/goldbach-research/blob/4d10e7768729885d4f4e9a62a060e8c23e1cfa66/papers/gpt-zl-binary-flat-original-inverse-energy-Type-II/README.md). Keep the **actual common weight** w on the physical n-interval after freezing the genuine D/native labels; its absolute \(L^1\) cost is \(O(h L^C)\), and all its positive support has \(|n|\ll N\). Any real prefix endpoint or angular log weight uses the same Stieltjes and positive physical collar treatment there. Put \(z=\log(G/(AB))\). On a fixed compact z support the scalar function to separate is a fixed smooth compact multiplier (including \(AB/G\)) times
\(\widehat w(j e^{-z}/(QeM_1AB))\). With its actual derivative in z its \(L^2\) and first derivative norms are respectively
\[
  O(hL^C),\qquad O\left(hL^C\left(1+|j|N/(QeM_1AB)\right)\right).
\]
This estimate differentiates the Fourier kernel, not the short cutoff, so the true physical collar derivative is only spent in truncating the rapid tail. For a compact H¹ function \(F\), split the Fourier integral at \(T=(1+|j|N/(QeM_1AB))\), taking Cauchy/Plancherel on \(|\xi|\le T\) and \(|\xi|>T\) with weight \(\xi^{-2}\) on the latter. Hence
\[
   \|\widehat F\|_1\ll hL^C\, (1+|j|N/(QeM_1AB))^{1/2}
        \ll h N^{(1-.99975)/2+\nu+o(1)}.
\]
Each Mellin oscillation splits as true unit twists of s,b. The distributions of these twists may depend on \(j,M_1\); the energy in §1 handles this because the uniform magnitude is taken before the positive moment. Actual old Q phases are independently frozen, and the same square strides/cell geometry/zero mode as in the base proof are unchanged. Thus for \(\alpha=\log_N A\) a sufficient strict physical wall for this method is
\[
 \Delta_k=\frac1{2k}\min(x+(k-1)\alpha-y,\,x-\alpha)
       >T(x,y):=(x+y-.99975)_++ .000125
\]
with fixed positive reserve; also \(x-\alpha<y\) and \(y<.99975\) with reserve. The arbitrary tiny \(\epsilon,\nu\), log endpoint lines, literal angular orders, and genuine old colors all fit under fixed strict inequalities. No new rank/weight hypothesis enters the true counterpart.

## 3. The continuous packing wall and the full left word

Write \(\theta=.99975\) and \(T=(x+y-\theta)_+ +.000125\). On the actual original region \(y\ge\log_N U_*=\theta-1/2-o(1)=.49975-o(1)\). The claimed polygon implies, with fixed margins,
\[
 10T<2x-y,\qquad 4T+\tfrac32 y<.99950.
\tag{4}
\]
In the range \(x+y\ge\theta\), the first inequality is \(8x+11y<9.99625\); the second is \(8x+11y<9.996\). In the small edge \(x+y<\theta\) one must instead use \(T=.000125\); then \(x,y=.49975+o(1)+O(.00025)\) and both inequalities are directly strict. Thus the proof covers the genuine subpower strip from \(U_*\), without silently making an assertion with \(T\) replaced by a negative affine expression. The original lower endpoint also implies \(x\le .56234375+o(1)\), so \(x<4y/3\) strictly.

Put
\[
 (l_2,r_2)=(y-x+4T,\,x-4T),\qquad
 (l_3,r_3)=((y-x+6T)/2,\,x-6T).
\]
These are the allowed shapes from the two respective moments. The first inequality of (4) gives both \(l_2<r_3\) and \(2l_3<r_2\). Both intervals are nonempty: \(l_2<r_3<r_2\), and \(l_3<r_3\) follows from \(18T<3x-y\), which follows from (4) and \(x<4y/3\). Their union therefore contains an interval ending as close to \(r_2\) as desired. Choose fixed inward real \(a,b\) on small exponent boxes so that the union covers \([a,b]\), \(a>\max(0,x-y)\), \(2a<b\), and \(b>x/2\). To justify the last two requirements, \(2l_3<r_2\), \(2(x-y)<r_2\) from the displayed ranges of x,y, and \(r_2>x/2\) follows from \(10T<2x-y\) and \(x<4y/3\). These choices may be made uniformly on the finitely many genuine exponent boxes needed for a fixed strict polygon. Use a fixed split inside the overlap to assign one moment to each covered shape. All actual endpoint polygon and orientation masks, once the opposite stride is frozen, are genuine product intervals.

If all true current factors are at most \(N^b\), either a single factor has exponent in \([a,b]\), or the first actual prefix crossing a stays below \(2a<b\). This gives one true two-group shape with the required \(B<M_1\). Otherwise there is a unique actual giant. For a genuine free giant the other-factor product has exponent at most \(x-b\). Choose the actual positive physical interval mesh exponent \(\lambda\) with
\[
 .00025<\lambda < .99975-(4T+1.5y).
\]
It exists by (4). Take b sufficiently close to \(r_2\), so \(x-b+1.5y+\lambda<.99975\) still has slack. The old square/target labels cost only fixed arbitrarily small powers, chosen later. The total genuine two-free floor and collar errors are \(N^{x-b+1.5y+\lambda+o(1)}\) and \(N^{1-\lambda+o(1)}\), respectively, as in the balanced proof: one factor \(\Gamma^{1/2+o(1)}\) per actual rectangle against the exact product of unit populations, a genuine opposite-label count \(N^{y+o(1)}\), and no artificial floor per individual k (or t). Replacing the exact rectangle unit populations by their densities costs \(O(\Gamma^{o(1)}((|I|+|J|)/\Gamma+1))\) and is covered by the Weil error since \(\max(x,1-x)<1.5y\) here. The genuine log weights are retained by Stieltjes on the actual interval. All these errors are power-small relative to a physical \(h\)-cell; the common actual divisor ceiling gives the same conclusion in the original norm.

On the left orientation \(x=\log_Nu\), use the exact signed convolution
\[
 \mu(w)=-(\mu_{\le Z}*\mu_{\le Z}*1)(w)+(\mu_{>Z}*\mu_{>Z}*1)(w)
 \quad(w>Z=N^\eta).
\]
The first complete Type-I term has its two small signed factors and a genuine free giant. At its two-free return, fix the true n,k; the originally signed factor is summed on a full positive-power endpoint prefix, with no varying log of that factor in the original \(\log k/\log n\), so its blocked reciprocal zero sum applies. Thereafter preserve one untouched original signed factor \(>Z\) for the zero term. Open a giant signed factor recursively with this identity. A signed giant that survives a branch shrinks by at least \(\eta\) in its exponent, so after a fixed number of stages the branch has either a legal grouping or a genuine free giant. Fix true other labels and keep all ancestor product cutoffs as genuine intervals or finite Mellin-separated product cutoffs. In the zero term the untouched signed factor has genuine positive-power endpoints; the ordinary blocked zero and first-log reciprocal moments cancel. This is the complete balanced proof's exact recursion with the enlarged genuine geometric walls. No branch is counted twice.

## 4. The right orientation and its genuine native anchor giant

When \(x=\log_N D\), first treat the actual native singleton or pair \(m_H\) as its literal one or two original distinct prime labels, with d as one genuine signed factor. If no giant appears, choose a true grouping as in section 3. A giant equal to d or one of its signed descendants is opened (and if necessary reopened) by the same exact Möbius identity; a free terminal giant is paired with the genuine original free t. There is no need for a positive endpoint of d in the right zero return.

If an original numerical native anchor \(w\) is the unique giant, replace that very prime indicator by \(\Lambda(w)/\log w\) **before expanding the actual row squarefree masks**. This is exact on the original rows: any proper prime power \(w>1\) forces a square divisor of \(m_Hdt\). Expand this \(\Lambda\) by the true order-two identity
\[
 \Lambda(w)=2(\mu_{\le Z_H}*\log)(w)
   -(\mu_{\le Z_H}*\mu_{\le Z_H}*1*\log)(w),
 \qquad 1<w\le Z_H^2.
\]
Here \(Z_H=N^{x_+/2+\upsilon}\) for the actual upper box exponent \(x_+\) and a sufficiently small fixed \(\upsilon>0\). The identity follows by expanding \(\mu_{>Z_H}*\mu_{>Z_H}*1*\log\), which vanishes on this range. Its real Möbius factors have exponents below b, since \(b>x/2\) with fixed margin. All other original factors are smaller than the unique giant. Thus a remaining giant belongs to a genuine free arithmetic factor (possibly log-weighted), and otherwise a true grouped shape exists. The reconstructed **whole numerical** \(w\) still has the genuine native angle, interval and order conditions.

For the right grouped analysis, freeze the original one or two numerical native labels in actual relative intervals of width \(N^{-\nu}\); a reconstructed w uses its entire product gate with half-integer Perron. Evaluate only its smoothly varying score at the actual numerical representative, keeping the real radial variable and the actual log denominator. The error in the score is \(O(N^{-\nu}L^C)\). If an actual native/order wall moves, its radial collar has length \(O(N^{1-\nu})\) on the true progression \(m_H\mid N-n\). Sum \(N^{1-\nu}/m_H+1\) over the actual \(m_H\ll N^{.563}\) with their fixed-divisor multiplicities. This gives a genuine global power-small shifted error, upgraded to the true cell norm by the original divisor ceiling. In the free giant branch the actual numerical w equals a fixed genuine child-product times the free v, so its gate is an interval in v and its \(\log v/\log w\), when present, is a real bounded-variation weight. The original square masks on both rows are then imposed by their exact \(q^2,r^2\) inclusions with large labels discarded only on true square-divisibility support, as in the base proof.

For the right zero term freeze the genuine radial m and all right labels, returning the **untouched opposite original \(\mu(u)\)** over its literal positive-power interval. In the two-free branch first use \(m=Cvt\) and fix m,t, so v and the numerical right labels are all independent of u. The only varying original log is \(1-\log u/\log n\). At fixed genuine outgoing square label q and true gcd \((u,q^2)\), the squarefree signed u condition forces its exact squarefree subproduct \(c\mid q\), with only fixed remaining unit exclusions on \(u/c\); this is a real interval, not an artificially frozen residue class. The grouped zero term is its genuine reciprocal return. In the two-free zero term the exact unit principal at \(\Gamma=Q[u,q^2]\) is \(\varphi(\Gamma)/\Gamma^2\), not \(1/\Gamma\). After the literal gcd/prefix rescale the additional factor on \(u/c\) is \(\prod_{p\mid u/c,\ p\nmid qQ}(1-1/p)\). Expand it as the true divisor convolution with coefficients \(\mu(d')/d'\); the reciprocal rescale introduces the second \(1/d'\), making the real \(d'^{-2}\) harmonic absolutely summable. Its tail above a chosen fixed small power is power-small; below it the genuine two positive-power endpoints and blocked zero/first-log moments still cancel. Remaining true q/r, target and native labels have the same controlled reciprocal divisor harmonics as in the balanced proof. No Page term is involved in this elementary zero return.

The two orientations are disjoint, assigning equality to either one. They prove the stated complete original corridor at its fixed strict margin. All group, interval and square-residue approximations are on the same original h and Q. The remaining larger-stride ranges are not controlled by this theorem.
