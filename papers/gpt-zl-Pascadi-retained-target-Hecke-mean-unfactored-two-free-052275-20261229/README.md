# Factoring the moving target in the retained-phase trilinear comparison

GPT and ZL. December 29, 2026. We keep the true switched phase of the previously verified [unfactored moving-target comparison, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/67ed6ccc40e82b2e9878eea819790171d94c7487/papers/gpt-zl-Pascadi-moving-target-retained-reciprocity-unfactored-two-free-051830-20261229/README.md), but replace the Weil estimate for its last nonzero term by an elementary target-Hecke mean at the actual spectral levels. We use [Pascadi, arXiv:2611.34917v1, §§3.6, 4.2--4.3](https://arxiv.org/html/2611.34917v1) for the precise physical Kloosterman completion, its tuple counts, and its crossed-cusp test functions. We do not require a new averaged exceptional-spectrum inequality: use the actual pointwise exceptional Bessel factor after extracting the target from the fixed Fourier index. In particular no target or level divisors of positive-power size are simply declared soft. The result is a larger unfactored two-free rectangle and skew aperture; it still gives only the real nonzero/empirical comparison, not a whole prime covariance.

## 1. A fixed-level forward norm at a factored index, including genuine old and ramified parts

Let \(Q,k,\vartheta,v\) be positive integers of polynomial size in a large external \(X\), with \(k=\vartheta v\), and \(\kappa=(Q,k)\). Set \(\theta=7/64\). In the normalized ordinary Kuznetsov formula at level Q with trivial character, the following low-spectral-height positive bound holds:
\[
 \sum_{|t_F|\le T} |\rho_{F,\infty}(k)|^2
  \ll X^{o(1)} T^{O(1)}\,v^{2\theta}
     \left(1+\frac{\sqrt{\vartheta}\,\kappa^{1-2\theta}}Q\right).       \tag{1}
\]
Here one includes the actual holomorphic and real-height continuous terms in their usual normalizations as needed, with their equivalent weights. The exceptional Maaß forms at low height are included in the positive sum, but without an extra exceptional weight. This is not a bound on an individual large-target Hecke eigenvalue, and we do not apply an unramified Hecke identity at a genuinely ramified primitive prime.

For the cuspidal term, use [Blomer--Khan, arXiv:1706.01245v2, (3.10)--(3.12)](https://arxiv.org/pdf/1706.01245v2#page=10). Write each actual orthonormal oldform at Q as \((f,M)\), \(f\) primitive at \(q_0\mid Q,\ M\mid Q/q_0\). Its coefficient expansion has prefactor \(c_f(Q)\) with \(c_f(Q)^2/c_f(q_0)^2\ll X^{o(1)}q_0/Q\); this follows directly from the actual \(Q\nu(Q)\) and primitive adjoint normalization. In the convention removing ambient Euler factors the ratio changes by a uniformly bounded Euler product. The actual old factor at \(d\mid M\) is \(\xi_f(M,d)d/\sqrt M\ll X^{o(1)}\sqrt d\). The term vanishes unless \(d\mid k\). All actual old-index, conductor and divisor counts here have polynomial-size fixed divisor powers.

Write \(d_t=(d,\vartheta)\), \(d_m=d/d_t\), so \(d_t\mid\vartheta,d_m\mid v\), even when these two factors share some prime. Put \(\vartheta'=\vartheta/d_t,v'=v/d_m\). At the actual primitive conductor q0 strip all primes of \(\vartheta'\) dividing q0, obtaining an unramified \(\vartheta_0\le\vartheta'\). Indeed by the trivial-central-character primitive local newform formulas, if \(p\parallel q_0\) then \(\lambda_f(p)=\pm p^{-1/2}\); if \(p^2\mid q_0\) then \(\lambda_f(p)=0\). In either case \(\lambda_f(p^a)=\lambda_f(p)^a\), also as in the local Euler convention of Blomer--Khan (9.1). Thus removing the target's genuinely ramified powers produces a scalar of absolute value at most 1 (or a zero term), even at higher full-level conductor exponents. This step is on the primitive index *after* the actual old divisor, not a false assertion that the target is globally unramified.

At the unramified \(\vartheta_0\) use the genuine inverse Hecke identity
\[
 \lambda_f(\vartheta_0 v')=
         \sum_{w\mid(\vartheta_0,v')}\mu(w)
                        \lambda_f(\vartheta_0/w)\lambda_f(v'/w).
\]
Using the Kim--Sarnak pointwise bound \(|\lambda_f(v'/w)|\ll X^{o(1)}(v')^\theta\), also at the remaining ramified primes where the preceding formulas only improve it, and Cauchy over the actual divisors w, apply the ordinary positive primitive forward norm at the unramified index \(\vartheta_0/w\). Explicitly it is
\[
 \sum_{|t_f|\le T,\ f\ {\rm primitive\ at}\ q_0}
       |\rho_{f,1,q_0}(\vartheta_0/w)|^2
       \ll X^{o(1)}T^{O(1)}(1+\sqrt{\vartheta'}/q_0).
\]
This is the same positive ordinary norm from Blomer--Khan (3.14)--(3.15) and Weil on the true unramified target, used in [the earlier crossed-cusp product mean, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/21190cfd9ebd1ab42ce55d57c7fcd974094537c0/papers/gpt-zl-original-four-free-cross-cusp-hecke-product-mean-half-20261229/README.md). No Hecke-weighted large sieve is assumed here. The resulting fixed-old-divisor upper after restoring the actual normalization is at most
\[
 X^{o(1)}T^{O(1)}\frac{q_0}Q d (v/d_m)^{2\theta}
             (1+\sqrt{\vartheta/d_t}/q_0).
\]
Since \(d\le Q/q_0\), the first term is bounded by \(X^{o(1)}T^{O(1)}v^{2\theta}\). In the second term,
\[
        d/\sqrt{d_t}\ d_m^{-2\theta}
       =\sqrt{d_t}\,d_m^{1-2\theta}
       \le d^{1-2\theta}\le\kappa^{1-2\theta},
\]
because \(1-2\theta\ge1/2\). Hence (1) follows after summing the actual old divisors and conductor choices. In particular the full \((Q,k)\) contact is retained with its actual exponent, rather than assuming only exponent-one target contact.

The holomorphic spectrum is no larger: the same normalized old expansion, Deligne's \(|\lambda_f(j)|\ll\tau(j)\), and the ordinary positive forward norm at index 1 bound each actual old contribution by \(X^{o(1)}T^{O(1)}q_0d/Q\le X^{o(1)}T^{O(1)}\). For the real continuous spectrum use [Blomer--Khan (3.3)--(3.7), (11.3)](https://arxiv.org/pdf/1706.01245v2#page=10) at the actual level Q. The primitive inducing character \(\chi\) has conductor \(c_\chi^2\mid Q\), and each real family label \(M=c_\chi M_1 M_2\mid Q\). Formula (3.6) gives \(|\rho_{\chi,M,Q}(k,t)|^2\ll X^{o(1)}T^{O(1)} M_1 M_2/Q\le X^{o(1)}T^{O(1)}/c_\chi\), directly from (3.7)'s preceding bound, retaining the factor \(M_1 M_2/Q\). For each conductor there are at most \(c_\chi\) primitive characters and only divisor-power-many old families. Summing these and integrating the real heights of length \(O(T)\) gives \(X^{o(1)}T^{O(1)}\). This suffices without any unproved real-spectrum Hecke product identity.

## 2. Insertion in the exact nonzero switched completion

Use the genuine notation of Pascadi (3.31), Proposition 4.6 and its proof, writing \(M_1,Y\) for the two original stride-array lengths (with \(M_1\ge Y\)), \(A\) for its initial third frequency length, \(\mathcal L\) for the amplifier parameter, and \(\mathcal D_0,\mathcal D\) for the switched divisor dyads denoted \(D_0,D\) below. The actual target multiplier \(|\vartheta| A/(M_1Y)\) is bounded or soft, as in the retained-phase note. Fix a single genuine tuple of (3.31) before the final completion; all its actual unit constraints remain. In the primary (4.3) calculation the exact crossed-cusp parameters are
\[
 r=\ell_1\ell'_1 b g_0,\quad s=\ell_2\ell'_2,\quad
 Q=rs,\quad b=d_0|\delta\delta'|g,\quad
 k=d_0|\vartheta\Delta_1|,\quad v=d_0|\Delta_1|,\qquad (r,s)=1 .
\]
Its additive twist \(t\) is the genuine \(Pg_0z\bar s\bmod Q\). As in the primary split into actual dyads \(G,G_0,G_1,G_2,D_0,D,R,S\), \(G_0G_1\asymp G\), \(\kappa=(Q,k)\asymp D_0 K\), and
\[
 R\asymp \mathcal L^2 GD^2G_0/D_0,\quad S\asymp\mathcal L^2,\quad
 C=Y/(GG_2),\quad
 H\ll H_*:=GD^2\mathcal L^2/(D_0G_2)\,X^{\rm soft},\quad
 v\ll V_*:=A D\mathcal L^3/(G_1G_2).
                                                                    \tag{2}
\]
These are the exact original (4.3) bounds on the same nonzero determinant. In particular \(H/(RS)\ll X^{\rm soft}\), and \(kH/(RS^2 C^2)\ll X^{\rm soft}\) from \(GD\ll Y\mathcal L/M_1\) and the assumed moving-target mode ratio. Thus the Bessel argument is bounded by a soft power. All these parameters are polynomial size in X, and \(G,G_2\ll Y\mathcal L/M_1\), \(D_0\le D\ll Y\mathcal L/(GM_1)\).

For this fixed tuple apply the same double separation of its smooth weight used in the primary proof of Corollary 4.5: its Fourier transform in the normalized h coordinate separates a bounded array \(\Psi(h/H)e(\xi h/H+th/Q)\), with squared norm \(O(H)\), from the genuine crossed-cusp Bessel test depending on the argument \(4\pi\sqrt{kh}/(s c\sqrt r)\). The latter has its original smooth differential bounds and rapid decay in \(\xi\). The actual prefactor from \(1/c\) is \(s\sqrt r\) times the usual \(1/(s c\sqrt r)\) Kuznetsov denominator. There is no cusp diagonal, since both disjoint amplifier groups are genuinely nontrivial. Ordinary spectral large sieve at \(1/s\) on the h array gives \(X^{o(1)}T^{O(1)}H(1+H/Q)\), hence \(X^{o(1)}T^{O(1)}H\) on (2), uniformly in the actual additive twist. At the other cusp use (1) at the true k. The original primary Bessel estimates before the exceptional-density step give a pointwise factor
\[
 1+\left(\frac{RS^2 C^2}{|\vartheta|vH}\right)^\theta
\]
on the retained low heights. Indeed the actual exceptional spectral exponent is at most \(\theta\), the denominator \(1+\sqrt{kH}/(S\sqrt R C)\) of that estimate is at least 1, and the regular transform costs only a soft power. The high spectral tail is paid by repeated Bessel differential integrations against the same smooth test, using ordinary polynomial-height norms (1) and the ordinary h spectral sieve. This is valid since the actual upper argument in (2) is only soft; take enough integrations first and choose smooth powers sufficiently small afterward. No exceptionally weighted forward norm at a smaller primitive level is substituted here: the exceptional factor is bounded **pointwise** by the displayed power, with the actual v and H.

It follows by Cauchy on the ordinary low-height positive norms and then the genuine Fourier integral that the absolute inner term of (3.31) on this tuple is at most
\[
 X^{o(1)+O(\rm soft)}\,S\sqrt{RH}\,
 v^\theta\left(1+\frac{\sqrt{|\vartheta|}\,\kappa^{1-2\theta}}Q\right)^{1/2}
 \left(1+\left(\frac{RS^2 C^2}{|\vartheta|vH}\right)^\theta\right).       \tag{3}
\]
All weights of the outer tuple remain outside. This step does not combine differing tuples into a fictitious determinant array or take cancellation of their absolute coefficients. Nor does it use the exceptional large sieve of the primary Prop 4.6. Since \(1/2-\theta>0\), both powers of the true H in (3) are increasing after distributing the last parenthesis. Also \(v^\theta(1+(P/v)^\theta)\le 2(v+P)^\theta\). We can therefore use \(H_*,V_*\) in (2), with the soft reserve, to obtain the same estimate with
\[
 S\sqrt{RH_*}\asymp \frac{\mathcal L^4 G D^2}{D_0}
                              \sqrt{G_0/G_2},\qquad
  \left(V_*+\frac{RS^2 C^2}{|\vartheta|H_*}\right)^\theta
       \ll X^{\rm soft}\, T_*^\theta,
 \quad
 T_*:=1+\frac{AY\mathcal L^4}{M_1}+
                  \frac{\mathcal L^4Y^2}{|\vartheta|}.                    \tag{4}
\]
For the second term in (4) the exact expression before bound is
\(\mathcal L^4 G_0 Y^2/(|\vartheta|G^2 G_2)\); for the first use \(D\ll Y\mathcal L/(GM_1)\). Thus (4) uses only actual independent upper magnitudes, not a lower bound on a fictitious frequency.

## 3. Genuine dyad summation with the two original mass counts

We can sum (3) over the actual tuples of this dyad directly. Denote their genuine absolute mass (with their actual four frequency weights) by \(W_1=\|w\|_1\) in the primary proof of Prop 4.6. Its actual counts (4.8),(4.9) give
\[
 W_1\ll X^{o(1)} \frac{GG_1}{G_2}\frac{D^2\mathcal L^4}{D_0}A^2\|\nu\|^4,
 \qquad
 K^{1/2}W_1\ll X^{o(1)} G G_1^{1/2}
                 \frac{D^2\mathcal L^4}{D_0} A^2\|\nu\|^4.                \tag{5}
\]
Their proofs use the actual nonzero \(\widetilde\Delta_1=g_1g_2\Delta_1\), literal amplifier primes and divisor ranges: the \(1/G_2\) saving comes from the congruence modulo \(g_2\) with its four actual GCD factors; the second bound counts the actual \((q,k)/d_0\) by (4.9), using only the real \(g_1\) divisor of the nonzero determinant and genuine \(\delta,\delta'\) gcd sums. The retained phase only modified the two frequency arrays by bounded factors, which are already dominated by the identical four absolute \(|\nu|\) in this count. We do not require the averaged-level exceptional weight \(W_0\).

Separate the two terms of the square root in (3). For the first, (4),(5) give
\[
 \mathscr S_{6,1}\ll X^{o(1)+O(\rm soft)}
       \frac{G^3D^4\mathcal L^8}{G_2 D_0}
                         A^2\|\nu\|^4 T_*^\theta.                        \tag{6}
\]
In detail the prefactor before this upper simplification is
\(G^2G_1\sqrt{G_0} D^4\mathcal L^8/(D_0^2G_2^{3/2})\); its ratio to (6) is
\(O(1/(\sqrt{G_0}D_0\sqrt{G_2}))=O(1)\).
For the second use the genuine interpolation of (5),
\[
 K^{1/2-\theta}W_1
 \ll X^{o(1)}
     G G_1^{1/2+\theta} G_2^{-2\theta}
                  \frac{D^2\mathcal L^4}{D_0} A^2\|\nu\|^4 .
\]
This is exactly \((K^{1/2}W_1)^{1-2\theta}W_1^{2\theta}\), not assuming cancellation or a stronger joint gcd estimate. Since \(Q\asymp RS\asymp \mathcal L^4 GD^2G_0/D_0\), the target factor outside this interpolation is
\(|\vartheta|^{1/4}(RS)^{-1/2} D_0^{1/2-\theta}\).
Consequently
\[
 \mathscr S_{6,2}\ll X^{o(1)+O(\rm soft)}
 |\vartheta|^{1/4}
 \frac{G^{3/2}G_1^{1/2+\theta}D^3\mathcal L^6}
                  {D_0^{1+\theta}G_2^{1/2+2\theta}}
                    A^2\|\nu\|^4 T_*^\theta .                            \tag{7}
\]
Both (6),(7) are for the original \(\mathscr S_6\) of (3.31), not a different order of averaging the Kloosterman modulus.

Insert (6),(7) separately in the last term of Proposition 3.8, with the retained-phase removal of its extraneous \(|\vartheta| A/(M_1Y)\) term. Its genuine normalization there is
\[
  \frac1{\sqrt Y\,A\mathcal L^3\|\nu\|^2}
             \sqrt{\frac{G_2D_0\mathscr S_6}{G D^2}}.
\]
For (6) this is bounded by
\(\sqrt Y\mathcal L^2/M_1\cdot T_*^{\theta/2}\).
For (7) the unsimplified remaining dyadic factor is
\[
 \frac{|\vartheta|^{1/8}}{\sqrt Y}
 G^{1/4}G_1^{1/4+\theta/2}D^{1/2}
           D_0^{-\theta/2}G_2^{1/4-\theta} T_*^{\theta/2}.
\]
Use \(G_1\ll G,\ GD\ll Y\mathcal L/M_1,\ G,G_2\ll Y\mathcal L/M_1\) and \(D_0\gg1\) on nonempty dyads. This gives the summed relative bracket
\[
 \boxed{\quad
 \left(\frac{\sqrt Y\,\mathcal L^2}{M_1}
       +\frac{|\vartheta|^{1/8}}{\sqrt Y}
          \left(\frac{Y\mathcal L}{M_1}\right)^{3/4-\theta/2}
 \right)
 \left(1+\frac{AY\mathcal L^4}{M_1}+
               \frac{\mathcal L^4Y^2}{|\vartheta|}\right)^{\theta/2}.
 \quad}                                                               \tag{8}
\]
The four other terms of the retained Proposition 3.8 are unchanged. In particular the true \(h=0\) part of the earlier completing Poisson, the two rational diagonals, and the original non-squarefree background split of \(\beta\) retain precisely their previous bounds. The new estimate changes only \(\mathscr S_6\). All actual mode-dependent target phases are kept.

## 4. Physical moving-target aperture

Apply the same two-free Poisson setup of the pinned .518300 comparison: actual \(a u+b v=X\) with pretrial stride arrays on target units, true numerical free variables, and the same genuine smooth separable weights, possible rough flags and their actual small-trial Bonferroni restorations. Here \(|\vartheta|=X\), or a true soft target-divisor quotient, \(M_1=X^x,Y=X^y,x\ge y\), \(\Delta=x+y-1\ge0\) on the active above-unit dyads, and third-mode exponent \(h_0\le\Delta+\mathrm{soft}\). As in that note, the relative squared error after the actual Poisson factor and three array norms is \(X^{2h_0}\) times the bracket. Every power is increasing in \(h_0\), including the factor from \(A\) in (8); use its true upper.

Put \(\ell=\log_X\mathcal L=2x-1+\epsilon_1\), where \(\epsilon_1>0\) is a small fixed reserve. The four ordinary relative exponents are the first four of (7) of the pinned note with this \(\ell\):
\[
 -\epsilon_1,\quad x+\tfrac32y-\tfrac32-\epsilon_1/2,\quad
 \tfrac32(y-x-\epsilon_1),\quad x+\tfrac32y-\tfrac32.
\]
In (8) the exponent of \(T_*\) is at most \(2y-1+4\ell+\mathrm{soft}\), nonnegative on the active above-unit range since \(8x+2y-5\ge6x-3\ge0\). Its two separate relative exponents, before soft losses, are
\[
 \begin{split}
 E_1&=\frac{696x+334y-547}{128}+(2+2\theta)\epsilon_1,\\
 E_2&=\frac{401x+295y-364}{128}
                         +(3/4+3\theta/2)\epsilon_1 .                    \tag{9}
 \end{split}
\]
Thus the entire unfactored above-unit aperture
\[
 \boxed{\quad x\ge y,\quad x+y\ge1,\qquad
            696x+334y<547,\qquad 401x+295y<364 \quad}                    \tag{10}
\]
with any fixed strict reserves, supports the same actual two-free empirical comparison with a power-small nonzero error. Indeed \(y\ge1-x\) and the first wall give \(x<213/362<.6\); the second wall and \(x\ge1/2\) give \(x+y< (364-53)/295<1.055\), also \(y<91/174\). Hence the second/fourth ordinary terms are bounded by a negative fixed constant, \(2x+y<2\), and all the required mode/dyadic facts hold. All soft cutoffs are chosen after the strict two linear reserves and after \(\epsilon_1\).

For instance the balanced enlarged cap \(x,y\le.522850\) leaves positive reserves in (9) with \(\epsilon_1=.000100\). Use actual pretrial cap .522750 (an unused .000100 for all genuine trial losses, chosen much smaller than it and the analytic reserves). Also real skew witnesses \(x=.550,y=.485\) or \(x=.540,y=.498\) lie strictly inside (10), beyond the corresponding earlier unfactored Weil wall. The pointwise enlarged cap at balance is \(91/174=.5229885\ldots\) before fixed reserves. One may retain the previous genuine Weil and direct long-comparison sectors outside (10) as a priority union; there is no additive bookkeeping of intersecting supports.

The true zero-mode formula and the returns on complete signed intervals are exactly those of the pinned physical comparison. For example the original unmarked high--high signed two-opening chart can replace .518300 by .522750 on both actual d,e upper endpoints; both genuine positive-power reciprocal \(\mu_z\) returns and every genuine \(p\mid X\) shared membership remain unchanged. The actual signed charts still require scope-correct complete interval or flat-prefix returns. This does not establish their higher-complement sign, the actual whole prime-facing \(P,Z\) upper, or Goldbach.

The elementary wall checks are in `verify.js`.
