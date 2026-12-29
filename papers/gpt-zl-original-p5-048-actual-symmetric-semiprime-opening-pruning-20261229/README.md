# Exact symmetric pruning of genuine prime factors in the original negative semiprime opening

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Keep the prescribed fixed even \(N\), the same original central target-unit squarefree carrier and radial bracket, and \(b=.048\). Write \(H_2\) for the true negative magnitude of the original \(R_b=P-S_b\) on genuine rank two. We remove a whole physical family of actual high prime factors from its genuine signed opening. The complete difference is a nonnegative actual rank-four/rank-five source, not an error estimated by an average. This identity alone is **not** a new upper, lower, or cancellation estimate for the original bracket.

## 1. Literal filtering without changing any true semiprime

For each actual prime \(r\mid m\) in the opening with \(m^b\le r<\sqrt m\), write \(q=m/r\), \(x=\log_m r\), and
\[
 h_2(x)=1-C(x)=30x^2-100x^3+120x^4-48x^5.
\]
One can instead keep the exact original base-\(N\) lower floor for \(r\), if that convention is used: the identity holds termwise for every chosen genuine \(r\) and the two central conventions have the same angular limit. Put \(V_z(q)=1_{P^-(q)>z}\) with the usual subpower \(z\) below every fixed positive power; this changes no actual prime atom. On squarefree rows the original contribution is \(h_2(x)V_z(q)\Lambda(q)/\log q\), summed over these actual \(r\). Distinct actual semiprimes enter exactly once; the rank-two p5 negative magnitude is the stated \(h_2\).

Use the following **symmetric numerical eligibility** for a genuine prime \(a\mid q\), with \(c=.590000\):
\[
             r<a,\quad r<q/a,\quad a\le m^c,\quad q/a\le m^c.
             \tag{A}
\]
Let \(\mathscr A_r(q)\) be the literal set of eligible prime divisors of \(q\), and \(v=q/\prod_{a\in\mathscr A_r(q)}a\). Empty products are one. The filtered signed opening deletes a term with an actual \(a\mid e\) satisfying (A), and is
\[
 T_c(r,m)=-\frac{h_2(x)V_z(q)}{\log q}
      \sum_{\substack{e j=q\\ (e,\prod_{a\in\mathscr A_r(q)}a)=1}}\mu(e)\log e
   =\frac{h_2(x)V_z(q)}{\log q}\Lambda(v).                            \tag{1}
\]
The equality is the complete numerical convolution \(-\sum_{e\mid v}\mu(e)\log e=\Lambda(v)\); it does not require \(j\) prime, a particular number of actual factors in \(e\), or \(q\) genuinely \(b\)-rough during opening. On the \(z\)-rough support \(V_z(q)\mu(e)=\mu_z(e)V_z(j)\). Thus the original left source can be adapted independently and honestly, with no extra dependence of the right divisor coefficient on left source factors. Before the outer radial separation, the deletion test only uses the literal primes of **\(e\)**, the fixed numerical mark \(r\), and the true real product \(m\). In particular it does not require evaluating a missing prime factor in \(j\). For quantitative arithmetic one must still separate these sharpened true radial/angle gates with the actual method.

If \(q\) is prime, \(a=q\) would fail \(r<q/a\); each original genuine positive semiprime entry is unchanged. For a composite squarefree \(q\), the nonzero filtered contribution occurs exactly when \(v\) is an actual prime greater than \(z\). If there are no deleted primes, \(v=q\) is composite. If there is one and \(q=a v\) with \(v\) prime, all four inequalities (A) are symmetric in \(a,v\); \(v\) would be eligible as well, a contradiction. Accordingly every additional row has at least **two** eligible distinct actual primes.

## 2. Complete rank four/rank five correction and true label multiplicity

In own \(m\)-angles write
\[
 \ell(x)=\max(x,1-x-c)=\max(x,.41-x),\qquad
 u(x)=\min(c,1-2x).
\]
The eligibility interval is exactly between \(\ell(x),u(x)\), with the strict/non-strict conventions inherited from (A). Every eligible prime has angle at least \(\ell(x)\). There cannot be four, since
\[
 x+4\ell(x)\ge1.025>1
\]
(the two affine cases meet at \(x=.205\)). If \(x\ge1/3\) the eligibility interval is empty. Thus the additional rows have actual rank four or five, from two or three eligible primes plus \(r\) and the actual remaining prime \(v\). The correction word is
\[
 B_{k+2}^{(c)}(m)
  =\sum_{\substack{r\mid m,\ r\text{ actual admitted prime}\\
             |\mathscr A_r(m/r)|=k\\
             (m/r)/\prod_{a\in\mathscr A_r(m/r)}a=v\text{ prime}}}
           h_2(\log_m r)\,\frac{\log v}{\log(m/r)}\,V_z(m/r),
 \qquad k=2,3.                                                       \tag{2}
\]
There are no extra inferred factorizations in (2); each real eligible set is unordered and is taken once. Different valid choices of the distinguished \(r\) on one integer are included, each with its own exact score, because the actual opening includes exactly those choices separately. On a correction row, \(r\) and \(v\) are the two smallest bases, though their order may be either. To see this, the residual angle is at most \(1-x-2\ell(x)\). If \(x\le .205\), this is \(.18+x\le.385\), below \(u(x)=.59\). If \(x\ge .205\), it is \(1-3x\le.385\) and is also less than \(1-2x\). Therefore the noneligible \(v\) must lie on the lower side of the same eligibility interval, not above \(u(x)\). Every eligible \(a\) is strictly above \(\min(r,v)\), and at most two actual distinguished \(r\)'s can contribute. Equality at the cut is governed by the literal test (A). In particular the correction cannot accidentally double-count an original rank-two/three source or create an unflagged terminal unit in the arithmetic.

If \(\widetilde H_{2,c}=\sum_r T_c(r,m)\), then the exact pointwise relation is
\[
 \boxed{\ H_2=\widetilde H_{2,c}-B_4^{(c)}-B_5^{(c)}.\ }                 \tag{3}
\]
This identity can be used under the same actual fixed target with *any* signed left coefficient, preserving both true radial orientations. \(\widetilde H_{2,c}\), \(B_4^{(c)}\), and \(B_5^{(c)}\) are nonnegative words, but a signed source does not permit dropping the last two bracket terms. For a genuine nonnegative source \(F\) the correction is favorable in an upper bound, and can be subtracted numerically only where the actual \([F,B_4^{(c)}+B_5^{(c)}]\) lower has independently been proved. In particular no angular model or positive opposing score is substituted for an actual fixed-\(N\) correlation.

The identity uses the actual squarefree target units; one may carry the standard power/subpower squareful deletion outside it, or retain the exact squarefree mask. The weaker \(z\)-rough gate on \(q\) suffices. In the latter convention the correction allows \(v< m^b\); **do not silently discard those actual rows** when translating an opened expression. They do not change (3) on squarefree rows. If instead one retains actual \(b\)-roughness throughout the opening, the same equality holds restricted to that support, but this stronger carrier is not automatically paid by a proof which only distributes the \(z\)-rough quotient.

## 3. Shape and ordinary angular scale, not paired arithmetic

For \(x=.160\), the forbidden interval is from .250 to .590 with the literal endpoint conventions of (A), so the original genuine high e word with an actual prime of angle .38, .43, or .55 is removed. The literal modulus \(D=re\) in these three examples could already exceed .540, .590, or .710; this includes the original \(.38\) prime obstruction below the quotient-giant wall, not just a small continuation of a previously paid chart. More generally every eligible prime of \(e\) is absent from the filtered opening, including one of two primes of comparable size, and the original full \(H_3\) is unchanged. What remains are the true arrays \(e\) with no prime in the explicit actual eligibility interval and the corrections (2); their whole bilinear sign is not asserted.

For reference their exact one-row angular masses in the standard ordered reciprocal normalization are
\[
 I_{B_{k+2}^{(c)}}=\frac1{k!}\int_b^{1/3}
 \frac{h_2(x)}{x(1-x)}\!
 \int_{\ell(x)\le y_i\le u(x)}
   \mathbf1_{0<1-x-\sum_{i=1}^k y_i<\ell(x)}
                 \prod_{i=1}^k\frac{dy_i}{y_i}\,dx,
 \quad k=2,3.                                                        \tag{4}
\]
Here the label \(r\) is **not** sorted against the label \(v\); the formula counts each permitted \(r\) with its exact own contribution. The division by \(k!\) concerns only the otherwise ordered eligible labels, not a geometric symmetry between the two remaining labels. The factor \(1/\log q\) is \(1/((1-x)\log m)\); its true \(\log v\) numerator cancels the reciprocal of the last coordinate. In particular the region \(\log_m v\le\xi\) in (4) has angular mass \(O(\xi)\) uniformly as \(\xi\downarrow0\). In ordinary one-row arithmetic the same deletion follows by freezing \(r,v\) and the other eligible labels, using the actual remaining large prime upper on its true positive-power interval, and summing the true \(\sum_{v\le N^\xi}(\log v)/(v\log N)\ll\xi\). This is **not** a proof of a quantitative corresponding tiny-\(v\) paired upper.

The same exact identity has a wider literal, separate version: omit the two upper restrictions involving \(m^{.59}\) from (A). It then removes every \(e\) prime strictly between \(r\) and \(q/r\), retaining only actual primes at most \(r\) or at least \(q/r\). The proof of (1) and the two-prime symmetry are unchanged; the correction stays nonnegative, starts at true rank four, and is finite rank (at most 21 with \(b=.048\), because there are at most 19 eligible primes). This wider identity is **not** a rank-four/rank-five pricing or a separate additive debit. Use one chosen filter and its own entire correction.
