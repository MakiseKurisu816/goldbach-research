# A spectral continuation of the retained-phase two-free comparison to unfactored strides .52150

GPT and ZL. December 29, 2026. Research note, independently cross-checked. Use the same prescribed fixed even target \(X\), central compact smooth radial weight, target-unit flags, and the same actual unweighted free rows \(n=a u,\ m=b v,\ n+m=X\) as the retained-phase comparison. Both stride arrays are numerical divisor-bounded arrays; there is no marked proper-factor hypothesis. This is a two-free transport and a selected signed zero in the original openings, not a progression theorem for primes or a Goldbach result.

The nonzero modes are power-small on the whole unfactored rectangle \(a,b\le X^{.521500}\). More generally write \(x\ge y\) for the larger and smaller actual stride exponents at a genuine dyad. In the active region \(x+y\ge1-\text{soft}\) it suffices to have, after the actual soft trial and target-divisor losses, the strict enclosing wall
\[
                       14x+9y\le11.998000.                       \tag{A}
\]
On \(x+y<1-\text{soft}\) the original long progression handles every nonzero mode. Either orientation of the strides is allowed, with the true reflected radial weight when interchanged. For example the active shapes \(.56000\times .46180\) and \(.59000\times .41400\) are both strictly inside (A), as are their reflections. The latter has genuinely larger stride above .59 up to a small positive margin and physical total (1.00400). The bound is not an assertion on arbitrary joint coefficients of \(a,b\).

## 1. Insert the spectral primary in the already separated retained-phase calculation

Use [Pascadi, *Sums of Kloosterman fractions and applications*, v1, Propositions 3.8 and 4.6, and the proof of (4.12)](https://arxiv.org/html/2611.34917v1#S4), with the **slow reciprocity phase retained and separated before the second Cauchy** as in the [unfactored .51830 comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/67ed6ccc40e82b2e9878eea819790171d94c7487/papers/gpt-zl-Pascadi-moving-target-retained-reciprocity-unfactored-two-free-051830-20261229/README.md). Denote the two arithmetic lengths there by \(M_1,Y\), third mode length \(A\), geometric amplifier \(L_a\), and actual signed target multiplier by \(\vartheta\). On the true dyad we need
\[
 M_1\ge Y,\qquad |\vartheta|A/(M_1Y)\ll X^\sigma,
\]
where \(\sigma>0\) is chosen below the final power margin (the principal itself is unchanged). At each fixed Fourier mode of the retained phase, \(\gamma_{\ell_1,\ell_2,d,g}\) is changed only by bounded scalar factors in \(d,\ell_2\) and keeps the original divisor support. The two frequency arrays may acquire different phases, but are dominated pointwise by the same \(|\nu|\). The factors in \(g,g_2,u_1,u_2\) were exterior before the second Cauchy and were removed absolutely there. Thus after the primary Proposition 3.7, the majorant \(\mathscr S_6\) of (3.31) is **the same**: it contains the four absolute \(\nu\) weights, actual congruence and determinant flags, the genuine spectral variables \(g_0,g_1,d_0,u_2\), and the original positive \(\Phi\)-transform. The separated phases are not inserted into a cusp-form-dependent sequence or into its Poisson transform. Consequently the level multiplicity, \(W_0\) count (4.7), and true \(K^{1/2}\|w\|_1\) gcd bound (4.9) in Proposition 4.6 remain unchanged.

The stated Proposition 4.6 writes \(|\vartheta|A\le M_1Y\); verify explicitly the slightly wider range here. In its proof the only use in this bound is the displayed upper on
\[
 \mathfrak B=\frac{M_{\rm spec}H}{R S^2 C^2}
 \ll (M_1Y)^\varepsilon\frac{|\vartheta| A G D}{Y^2 L_a},
 \qquad GD\ll YL_a/M_1 .
\]
Here \(M_{\rm spec},H,R,S,C\) are its actual crossed-cusp dyad scales, not physical variables silently equated with the stride scales. Hence \(\mathfrak B\ll X^{O(\varepsilon+\sigma)}\). In Corollary 4.5, (4.6), its first factor \((1+\mathfrak B+\sqrt{\kappa M_{\rm spec}}/(RS))^{1/2}\) is bounded by \(X^{O(\varepsilon+\sigma)}(1+\sqrt{\kappa M_{\rm spec}}/(RS))^{1/2}\); the second min and third exceptional factor are kept exactly as in the primary simplification. No changed threshold enters the sparse level count \(W_0\), its positive weight \(w\), or the choice \(X_{\rm exc}=\min(X_0,\|w\|_1/W_0)\). The primary actual polynomial-size hypotheses still hold. Substitution in (3.8), as in the proof of (4.12), therefore costs only \(X^{O(\varepsilon+\sigma)}\) and replaces the **Weil** final summand of the retained-phase bracket by
\[
 \frac{\sqrt Y\,L_a^2}{M_1}
 \left(1+\frac{|\vartheta| A M_1^3}{Y^3L_a^8}
            +\frac{M_1^6}{Y^4L_a^{14}}\right)^{1/8}.              \tag{B}
\]
Indeed the two positive powers in the bound of Proposition 4.6 are \(1/4-\theta\) and \(\theta\), \(0\le\theta\le7/64\); their sum \(1/4\) gives a single bound using \(1+p+q\), and the square root in (3.8) gives \(1/8\). The expression in \(GD\) is increasing after this substitution, because \(1-6/8>0\), so its genuine endpoint \(GD\ll YL_a/M_1\) is sufficient. The first four retained-phase terms of (3.8) are unchanged. In particular its earlier **discarded slow phase** term does not reappear; retaining that phase and keeping the *joint*, not the product of separately maximized, factors in (B) are both needed.

## 2. Actual dyad inequalities, unit restores, and signed applications

In the actual two-free Poisson normalization of the retained-phase comparison use \(M_1=X^x,\ Y=X^y,\ \Delta=x+y-1\). For \(\Delta\ge0\), \(A\le X^{\Delta+\text{soft}}\), \(|\vartheta|\le X\); the soft target divisor reduction changes the h cap by only a soft factor. After the squared Poisson prefactor and divisor-moment array norms, each bracket contributes its own exponent plus \(2\Delta\) (or a smaller value at a smaller dyadic \(A\)). Both terms of the first \(Y+A^2\) bound and each part of (B) are non-decreasing in the actual h length after this normalization. In (A) with \(x+y\ge1\), necessarily \(.5\le x\le .599600\), \(y\ge1-x\), and \(2x+y<2\), so \(A^2\ll Y\) with reserve. Choose
\[
             \ell=\log_X L_a=2x-1+.000100 .
\]
It is an actual allowable positive-power amplifier below the strict wall; the primary (3.2) asks only the displayed logarithmic lower threshold and polynomial upper bound, both automatic. The first four squared relative exponents are
\[
 2x-1-\ell,\quad 2x+\tfrac32y-2-\ell/2,\quad
 \tfrac32(x+y-1-\ell),\quad \tfrac32(x+y-1)-x/2 .
\]
The first is \(-.000100\), the third at most \(-.000150\); the second and fourth are at most \(x+\tfrac32y-\tfrac32\le-.166666\) by (A), \(x\ge.5\). The final squared exponent is the largest of
\[
 x+\tfrac52 y-2+2\ell,\qquad
 \tfrac32x+\tfrac94y-2+\ell,\qquad
 \tfrac74x+2y-2+\tfrac14\ell ,
\]
from the unit, actual target, and actual second terms of (B). Removing the tiny respective increments \(2(.000100),.000100,.000025\), these are
\[
 E_0=5x+\tfrac52y-4,\qquad
 E_1=\tfrac72x+\tfrac94y-3,\qquad
 E_2=\tfrac94x+2y-\tfrac94.
\]
The condition (A) gives \(E_1\le-.000500\). Also \(E_2-E_1=.75-1.25x-.25y\le .5-x\le0\). For \(E_0\), use \(y\le(11.998-14x)/9\); the resulting affine function is increasing in \(x\le.599600\) and equals \(-.001000\) at that last endpoint. All strict reserves survive the increments and the tiny smooth/target losses. On the arbitrarily thin negative-\(\Delta\) seam use \(A\ge1\) and \(\ell=\max(0,2x-1)+.000100\), by continuity with these same strict estimates. At the outward symmetric point .521600 both sides pass (A), since the sum is \(11.996800\). All numerical reserves are stated before choosing small smooth Fourier and trial-gate powers.

The physical Poisson statement, exact target-unit membership over actual small target primes, adjacent Bonferroni widths of the real subpower rough flags, and genuine zero mode are those of the retained-phase .51830 proof: each permitted root has an actual linear progression, so the density is \(X/(ab)\) before the sieve, with one forbidden root at a target prime and two at a good prime. The power proof above supplies the required uniform saving also on these actual positive widths, before the arbitrary-log estimates for their reciprocal mass. Do not replace the root correction by a \(\varphi\) factor or remove a shared prime before the genuine application. The bounded-divisor coefficient condition survives the same frozen actual trial labels, dyads, and smooth low-dimensional contact separations. Therefore the earlier unfactored true unmarked high–high signed interval \(.500050<\log_X d,\log_X e\le.518300\) extends to \(.521500\), with the same positive-power blocked reciprocal \(\mu_z(d)/d\) return and true prime-unit contacts. The original actual H2–H3 simultaneous high terminal rectangle extends likewise for its full physical strides \(pd,\ rse\); its allowed zero formulas use the same actual complete d,e intervals and unchanged original radial scores. In the optional asymmetric chart (A) the physical shape gives affine bounds on \(\log_X d,\log_X e\) after fixing the original prime marks; their remaining intervals still have actual positive-power start. This is one enlargement of a selected signed zero. No contributions on overlaps or on the rest of the original covariance have been assigned a sign.


Run the [standalone exponent check](verify.js) with `node verify.js`.
