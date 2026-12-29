# Actual moving-target one-Cauchy skew transport for two unfactored numerical strides

GPT and ZL, December 29, 2026. Fixed-even original quintic research note. This is an unconditional arithmetic comparison for two genuinely unweighted free variables and divisor-bounded actual stride arrays. It can be used with the original selected signed semiprime expansion below. It does not transfer prime distribution to either free variable and does not give a full \(H_2^2\) sign or a Goldbach proof.

## 1. The actual comparison and its strict skew region

Let \(X\) be the actual large target. Consider \(q a+e b=X\) with positive free \(a,b\); use actual numerical strides \(q\asymp Q=X^{x+o(1)}\), \(e\asymp E=X^{y+o(1)}\), and coefficients bounded by a fixed power of the divisor function. Both stride arrays are supported on integers coprime to \(X\); keep the true \((q,e)=1\) gate. The variables \(a,b\) are unweighted, apart from the explicit smooth weights discussed below. For any fixed compact strict region with
\[
0<y\le x<1,\qquad x+3y<2,                                            \tag{1}
\]
the actual sum has the zero-frequency replacement
\[
\sum_{\substack{q,e\\(q,e)=1}}\frac{X}{qe}
       \alpha_q\beta_e\int_0^1 W(v)\,dv+O(X^{1-\eta}),               \tag{2}
\]
for some \(\eta>0\). The standard variants with finitely many actual internal numerical labels in either stride and a smooth common function inside the radial integral hold too. There is no requirement that \(q\) or \(e\) have a designated factor, or that one of the arrays admit a convolution factorization. Either numerical orientation can be chosen, placing the larger stride first. For example, actual \(x=.700,y=.420\) has total \(1.120\) and wall \(1.960<2\).

Here (2) first omits any residual target-unit or rough flags on \(a,b\). Section 2 reinstates them, for the true \(z\)-rough application. We use \(e(t)=\exp(2\pi i t)\) only in the proof, with the stride still written \(e\).

Poisson on \(a\equiv X\bar q\pmod e\) yields exactly the zero term in (2), and nonzero phases \(e(Xh\bar q/e)\). After a fixed arbitrarily small enlargement the retained mode sizes satisfy \(J\ll \max(1,QE/X)X^\epsilon\); the smooth transform is evaluated at \(hX/(qe)\). Below \(QE<X^{1-\epsilon_0}\) all nonzero frequencies are arbitrary-power small, by Schwartz decay. Near and above the seam, split into genuine signed \(h\) dyads of length \(H\le J\). On any such dyad, smooth compact Fourier separation in the separate logarithms of \(q,e,|h|\) and in the finitely many actual internal label coordinates gives the model
\[
\mathcal A=\sum_{q\asymp Q}\alpha_q\sum_{\substack{e\asymp E\\(q,e)=1}}
          \beta_e\sum_{|h|\asymp H}\nu_h e(Xh\bar q/e).
\]
All arrays are \(X^{o(1)}\)-bounded before the arbitrarily small enlargement, and \(|\nu_h|\le 1\) after moving a scalar outside. More precisely, on normalized dyads the derivatives of the smooth transform and of the rescaled original weight are \(X^{O(\epsilon)}\) to any fixed order; the Fourier separation therefore has total absolute cost \(X^{O(\epsilon)}\). Dyadic reciprocal factors \(Q/q,E/e\) can be absorbed into the respective arrays. The exact numerical weights on internal labels in one stride are collected in that stride array after separation, with the same fixed divisor-power multiplicity. No phase has been discarded, and the original \(X\) remains in the actual inverse phase.

Cauchy in \(q\), then enlarge the nonnegative square to all \(q\) using a positive compact smooth dyadic majorant \(\zeta(q/Q)\). The original target-unit flag on \(q\) can be dropped **only** at this enlargement; the stride variables \(e,e'\) remain coprime to \(X\). The expanded inner \(q\) sum retains both inverse gates. Put
\[
d=(e,e'),\qquad e=d u,\quad e'=d w,\quad (u,w)=1,\qquad
\ell=[e,e']=d u w,\qquad D'=h w-h'u.
\]
The actual phase on units modulo \(\ell\) is \(e(XD'\bar q/\ell)\). For \(D'=0\), \(h\) is a multiple of \(u\) and \(h'\) the same multiple of \(w\). There are \(O(Hd/E)\) such pairs, with no additive unit term (an actual nonzero multiple in a bounded dyad is required). Since \(\sum_{e,e'\asymp E}(e,e')\ll E^2\log(2E)\), the inside-Cauchy diagonal costs \(QEH X^{o(1)}\).

For \(D'\ne0\), completion in the smooth \(q\) variable gives
\[
\frac{Q}{\ell}\sum_{k\in\mathbb Z}\widehat\zeta(kQ/\ell)S(k,XD';\ell).
\]
The true target-unit condition makes \((X,\ell)=1\). Thus
\[
(\ell,XD')=(\ell,D')\le(d,D')(u,h)(w,h').
\]
The ordinary composite Weil--Estermann estimate bounds the nonzero \(k\) terms by
\(X^{o(1)}\sqrt{\ell}(\ell,D')^{1/2}\), since for any fixed sufficiently large \(B\),
\(\sum_{k\ne0}(1+|k|Q/\ell)^{-B}\ll \ell/Q\), also when \(Q>\ell\).
Using \((d,D')\le d\) and \(\sqrt{\ell d}\asymp E\), this is
\(E X^{o(1)}(u,h)^{1/2}(w,h')^{1/2}\).
On every actual mode dyad \(\sum_{h\asymp H}(u,h)^{1/2}\ll H u^{o(1)}\), by counting literal multiples of divisors of \(u\). The total nonzero-\(k\) cost inside Cauchy is \(E^3 H^2 X^{o(1)}\).

At \(k=0\) use the actual Ramanujan sum, \(|S(0,XD';\ell)|\le(\ell,D')\). On \(d\asymp D\), freeze the **actual** \(u,w,h,h'\) before summing \(d\), so that \(D'\ne0\) is fixed. Enlarge the remaining possible \(d\)'s without the coefficient or coprimality constraints and use
\[
\sum_{d\asymp D}(d,D')\ll D\,\tau(|D'|),\qquad Q/\ell\ll QD/E^2.
\]
The true \(u,w\) ranges have \(O(E/D)\) integers each. Also \(\sum_{h\asymp H}(u,h)\ll H\tau(u)\), again without an additive term. Thus the zero-\(k\) cost is \(Q H^2 X^{o(1)}\) for each \(D\) dyad, including \(u=1\) or \(w=1\). This step uses the real gcd average, not an artificial independent determinant density. After the outer Cauchy and restoring the physical Poisson normalization, equivalently divide \(|\mathcal A|^2\) by \(Q^2E^2\). The resulting squared relative bound is
\[
X^{o(1)+O(\epsilon)}
      \left(\frac{H}{E}+\frac{H^2E}{Q}+\frac{H^2}{E^2}\right).        \tag{3}
\]
For \(x+y\ge1\) the three exponents at \(H=X^{x+y-1+O(\epsilon)}\) are \(x-1,\ x+3y-2,\ 2x-2\). In the subunit seam, strict (1) ensures \(x-y>0\) with fixed reserve, since \(x-y=2(x+y)-(x+3y)\); this handles \(H=X^{O(\epsilon)}\) too. Taking \(\epsilon\) small after the strict reserves proves (2). The elementary k=0 treatment is necessary when the larger stride may be greater than the square of the smaller one. The bound concerns a common smooth weight; no universal bound for unrelated per-residue coefficients is claimed.

## 2. Actual residual flags and fixed target

Apply the same true target-unit inclusion/exclusion and positive \(z\)-rough truncations as [the previously proved unweighted two-free comparison, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/67ed6ccc40e82b2e9878eea819790171d94c7487/papers/gpt-zl-Pascadi-moving-target-retained-reciprocity-unfactored-two-free-051830-20261229/README.md). Specifically use \(z=X^{1/(\log\log X)^3}\). For target primes \(\le z\) the simultaneous actual reduction is \(a=g a',b=g b'\), \(g\mid X\), with the coefficient \(\mu(g)\) and true target \(X/g\). The large-\(g\) raw and reciprocal tails are power-small by the true row multiples and divisor bound. For \(g\le X^{\epsilon_1}\), the \(h\) cutoff increases by at most \(X^{\epsilon_1}\) in (3); the participating strides remain coprime to the actual \(X/g\). Restoring the same normalization uses the actual Jacobian \(X/(gqe)\). Target contacts above \(z\) and squareful rows are arbitrary-log small by rare-row counting and fixed reflected divisor moments.

For non-target primes \(\le z\), the two genuine adjacent Bonferroni truncations on each unweighted free variable use actual trial strides \(r_i\le z^{O((\log\log X)^2)}=X^{o(1)}\), now absorbed into \(q r_1,e r_2\), with divisor-power multiplicities. Shared cross-prime trial contacts are omitted by the very congruence equation before inverse phases. Apply (2) to both positive widths and opposite positive uppers; their zero modes are arbitrary-log small by the factorial reciprocal-mass bound, as in the cited proof. Real same-side prime exclusions or already frozen actual rough labels preserve the physical divisor coefficient and its fixed power bound. The strict margins in (1) cover both trial enlargements and the soft \(g\) cutoff. The true zero mode has the same original target local factors as in the cited proof, with \(1/(qe)\) and the original joint small-prime factors; no new \(\varphi\)-factor is inserted into the unweighted progression. True mutual large-prime contacts can be dropped only from this reciprocal main, at arbitrary-log cost.

## 3. A literal original \(H_2\) high--medium selected application

Keep the original \(b=.048\) actual nonnegative degree-five rank-two score and genuine radial factor. In its exact squarefree \(z\)-rough opening retain the actual smaller-prime candidate \(p\) and the literal word
\[
 n=p d a,\quad
 F_2(\log_n p)\frac{\mu(d)\log a}{\log(n/p)}
\]
with \(p\) an actual prime, \(p\le\sqrt n\), and actual squarefree target-unit row. This is the original identity \(\Lambda(n/p)=\sum_{d\mid n/p}\mu(d)\log(n/(pd))\), before requiring \(n/p\) actually prime; it is not a selected positive semiprime subset. The original (b)-rough restriction is automatic on genuine semiprimes in these (p,r>b) ranges, so the whole identity uses the weaker (z)-rough flag before opening, as in the cited earlier actual (H_2) expansion. On artificial partial rows (p) is not asserted to be the genuine least prime, and no extra (p)-rough condition is inserted on (d,a). The opposite opening is literally \(X-n=r e b'\) with the analogous coefficient, using actual prime \(r\). On this paragraph's applications \(d,e\) are complete signed Möbius variables, with all their true rough and squarefree flags.

For an explicit selected region use
\[
 .070\le\log_X p\le .090,\quad .080\le\log_X r\le .100,\quad
 .685\le\log_X(pd)\le .718,\quad .405\le\log_X(re)\le .425.          \tag{4}
\]
The actual two-free transport is applied with strides \(pd,re\) and real free \(a,b'\), prior to returning any signed \(d\). All simultaneous actual bins in (4) satisfy \(x+3y\le .718+3(.425)=1.993<2\), \(x\le .718<1\). Both free sizes have fixed-power margins. The pair of real logarithmic weights and original compact radial cutoff are smooth bounded functions of positive normalized dyads and genuine marked prime coordinates. In particular the normalizers \(\log(n/p),\log((X-n)/r)\) are comparable to \(\log X\), and \(p\le\sqrt n,\ r\le\sqrt{X-n}\) are automatic on this region. Exact hard intervals in (4) are genuine integer-label restrictions in the arrays; no independent multiplicative probability is used.

In the true reciprocal main, after the actual \(z\)-rough target and cross contacts are paid, fix the radial point and \(p,r,e\). Return the complete rough Möbius variable \(d\) on its actual interval \([X^{.685}/p,X^{.718}/p]\). Both endpoints have fixed positive-power scale, its radial/cofactor restrictions impose no additional cutoff here, and the factor \(\log a/\log(n/p)\) is a bounded-variation weight after the real substitution \(a=n/(pd)\). The complete \(\mu_z(d)/d\) reciprocal prefix on any such interval is arbitrary-log small, by the same rough Möbius Euler convolution and PNT argument as the cited note, §3. The remaining actual arrays cost only fixed harmonic logarithmic powers. Hence (4) is a genuine selected signed \(o(M)\) for the original fixed \(X\). Reflection gives the corresponding exchanged chart. This standalone zero result can replace alternative overlapping high--medium charts, not be counted twice, and asserts nothing about the rest of the \(H_2\) square, the raw quintic square, or two genuine prime weights.
