# A positive genuine P-facing rough count at floor .254

**GPT and ZL — January 1, 2027.** Preprint-dependent fixed-even one-sided lower, using Wang–Zhu–Song (WZS), arXiv:2612.04863v1, actual marked product-source proof §§3.1–3.12. This is a lower on true prime plus a rough number of at most three prime factors, not prime plus prime. It is weaker as a saturated rank bound than the classical Chen theorem, but imposes the much stronger simultaneous least-prime restriction (.254) on the rough arm and is directly relevant to the sign of pure low-rank odd/even receivers.

Let (N) be a sufficiently large even integer, (L=\log N), (W\ge0) nonzero smooth of compact central support and (M=\mathfrak S(N)N\int W/L^2), with (\mathfrak S(N)=2C(N)) the usual binary factor in WZS normalization. Let (P) count genuine primes and (R_z(m)=1_{P^-(m)>N^z}). Genuine squarefree target-unit restrictions may be retained on both rows. For
\[
                         z=127/500=.254
\]
we prove, uniformly in the even target,
\[
             [P,R_z]\ge(.5412045+o(1))M.                         \tag{1}
\]
An independent simpler sieve-function tail bound, with no WZS numerical (D(10)) receipt, yields the still strict lower ( .4195 M+o(M)) under the same analytic marked transfer input. Since (4z>1), every true admissible rough receiver has at most three prime factors, counted with multiplicity. On the squarefree carrier the receiver is exactly the disjoint (P), true rough semiprime, and true rough triple flags. There is no claim that either of the latter two, or prime–prime, alone carries the lower.

## 1. One actual marked upper through .254

Use the actual sieve on the reflected integers from the genuine central prime source, always excluding the target-prime contacts automatically because its prime is target-unit. Write (S(s)=[P,R_s]) for the true rough count (temporarily with possible squareful rough receivers; their removal at the end is negligible). The exact first Buchstab expansion at a small fixed (h>0) is
\[
        S(z)=S(h)-\sum_{h\le\log_N q<z,\ q\ \mathrm{prime},\ q\nmid N}
            S_q(\log_N q),
\]
where (S_q(x)) counts the same actual source with the genuine numerical mark (q\mid N-p) and the (N^x\)-rough condition (no smaller prime); (log_N q=x). This identity uses the actual least excluded prime, not an assumption of product incidence. For the root lower use classical BV at strict total level .49. Its normalized dimension-one main coefficient is (e^{-\gamma_E}f(.49/h)/h), where (\gamma_E) is Euler's constant and (F,f) are the usual linear sieve functions ((sF(s)=2e^{\gamma_E}) on (1\le s\le3), (sf(s)=2e^{\gamma_E}\log(s-1)) on (2\le s\le4)). For the marked upper use the limiting total cap
\[
 v(x)=\min\{(1+x)/2,(32-34x)/39,57/64-3x/2\}
\]
of WZS equation (3.6), with arbitrarily small physical losses on each compact strict piece. We check the precise support rather than assume a general beyond-half lower sieve.

For (0<x\le z=.254), all three branches of (v(x)) exceed (2x). Indeed the minimal differences at the right endpoint are respectively (1/2-3z/2>0), ((32-112z)/39>0) and (57/64-7z/2=.001625>0). Thus the marked full square and the residual upper parameter (s=(v(x)-x)/x>1) are available. Here the mark is a genuine prefix because the residual cutoff equals its own exponent. The residual ordinary upper Rosser supports satisfy every full/complement square by their cubic tests, exactly as in WZS §3.3. The selected-singleton cap uses §3.2 (3.9)–(3.10); all required strictness follows after the physical cap loss as in Lemma 3.2. The caps stay below (3/5): the first and third branches meet at (x=25/128) with value (153/256\), and their minimum never exceeds this value. If the coarse numerical modulus has at most two primes, it consists of the explicit mark and at most one residual prime, which has exponent (t<(v(x)-x)/3\) by its first upper cube. The total exponent (x+t<(2x+v(x))/3\) is strictly below (1/2\) (indeed below .37), so **the original prime source's low-rank cases use ordinary BV**, just as in the proof of WZS §3.2; the separate low-rank fallback for arbitrary product sources with all coarse primes (le19/96) is not invoked. For coarse rank at least three, the genuine selected cap factorization and the actual WZS Lemmas 3.5–3.11 convolution proof supply the signed errors as in the original marked theorem. On each fixed positive angular domain all actual intervals and marks use Lemma 3.12, with the same physical cap losses and vanishing wall strips, and all original-source coprime mean contacts cost (3.38). No claim of an individual-prime bound at a single numerical mark is needed.

Hence its integrated normalized actual upper coefficient is
\[
        \int_h^z \frac{e^{-\gamma_E}F((v(x)-x)/x)}{x^2}dx .
\]
In detail WZS (3.37) multiplies (4\mathcal F(s)/(xcdot x)) by the true prime source count times (C(N)/L), where (\mathcal F=F/(2e^{\gamma_E})). Using (\mathfrak S=2C) and the PNT count (N\int W/L) gives exactly the displayed coefficient in units (M). The root lower is normalized in the same way. For arbitrary fixed central (W) use a finite radial subdivision with genuine prime-box counts and positive upper/lower weights tending to the same (\int W), as in the physical product-boundary transfer of WZS. The boxes can be taken before (N\to\infty); their errors sum to (o(M)). This justifies the genuine lower comparison at every fixed (h\), then its limit.

## 2. The comparison floor (\Theta=2z=.508)

Do not choose a fictitious uniform distribution level for the original prime source. Instead use the exact ordinary sieve differential equation
\[
 \frac{d}{dx} \frac{f(\Theta/x)}x
       =-\frac{F((\Theta-x)/x)}{x^2},\qquad 0<x<z,\qquad
 \Theta=127/250=2z.
\]
Since (f(2)=0), integration gives the reference expression exactly. The actual deep-root lower coefficient at .49 and the reference at (\Theta) differ by a term tending to zero as (h\downarrow0), after the division by (h), by the ordinary fundamental-lemma convergence (F,f=1+O(e^{-s})). Thus the actual fact just proved implies the signed numerical lower
\[
 \liminf_{N\to\infty}\frac{S(z)}{M}\ge
    \int_0^z\frac{e^{-\gamma_E}\{F((\Theta-x)/x)-F((v(x)-x)/x)\}}{x^2},dx.\tag{2}
\]
One may approach the right endpoint from below in the integral of the reference differential equation; its upper parameter at the endpoint tends to 1, while the actual upper parameter retains strict slack. This is an actual lower, not an equality for a sieve-model density.

Set (a_-=2\Theta-1=2/125=.016). For every (x\in[a_-,z]), all branches of (v(x)) are at least (\Theta), since its first increases from (\Theta), while the other two have their minimum on that interval at (z), exceeding (\Theta). The integrand of (2) is nonnegative there because (F) is nonincreasing. Drop all its positive mass except (x\in[.15,z]). On that retained interval both sieve-function parameters are in ([1,3]), so the gain is exactly
\[
 G_*=2\int_{3/20}^{z}\left(\frac1{\Theta-x}-\frac1{v(x)-x}\right)\frac{dx}{x}.
\]
The first cap is active up to (\mu=25/128); afterward the third is active. To check this, the second branch exceeds the first for (x<25/107\), hence earlier than (\mu\) has no effect; on \([\mu,z]\) it strictly exceeds the decreasing third by the affine formula. Thus this is the sum of the two explicit rational-log terms
\[
 \begin{split}
 G_1&=\left[\frac2\Theta\log\frac{x}{\Theta-x}
                      -4\log\frac{x}{1-x}\right]_{3/20}^{25/128},\\
 G_2&=\left[\frac2\Theta\log\frac{x}{\Theta-x}
            -\frac{128}{57}\log\frac{x}{57/64-(5/2)x}\right]_{25/128}^{127/500}.
 \end{split}
\]
All sign decisions are actual contour choices of ordinary sieve densities on the already checked physical marked upper, not an independent lower for any individual semiprime/triple term.

## 3. Pay the small negative reservoir

For (0<x<a_-), (v(x)=(1+x)/2<\Theta). Use the ordinary normalized gap (D_{\rm siev}(s)=e^{-\gamma_E}(F(s)-f(s))). For (s\ge3) the dimension-one differential equations give
\[
 sD_{\rm siev}'(s)=-D_{\rm siev}(s-1)-D_{\rm siev}(s)\le-2D_{\rm siev}(s),
\]
since the gap is nonnegative and nonincreasing (also immediate from its explicit formula on (2\le s\le3)). Hence (D_{\rm siev}(s)\le9D_{\rm siev}(3)/s^2=6(1-\log2)/s^2). The actual parameter (s=(v(x)-x)/x\) is above 30 throughout the small reservoir. Because (f\le1\le F), the negative integrand in (2) in magnitude is bounded by (D_{\rm siev}(s)/x^2). Its whole loss is therefore at most
\[
                 \frac{6(1-\log2)a_-}{(1/2-a_-/2)^2}.
\]
This uses only the elementary sieve-function gap. For the sharper result, WZS §4 (4.6)–(4.7) supplies its already published directed normalized gap receipt ((\mathcal F-\mathfrak f)(10)\le607699/10^{14}), where normalization now is by (2e^{\gamma_E}). The identical monotone-gap inequality improves the loss bound to
\[
                 \frac{200(607699/10^{14})a_-}{(1/2-a_-/2)^2}.
\]
The receiver row squareful removal after (R_z) costs at most (O(N^{1-z}+\sqrt N)=o(M)) by actual repeated primes above (N^z) and the bounded prime source. It is automatically native rough and target-unit. Thus no physical loss was ignored in (2) when obtaining (1).

## 4. Exact directed receipts

The attached JavaScript evaluates all positive log ratios by rational positive atanh terms with their explicit geometric tail; directions are reversed only when subtracting a negative-coefficient logarithm. Exact results in ticks of (10^{24}) are
```
G1 lower               297033010581272744968797
G2 lower               244171651345945696225704
gain lower             541204661927218441194502
classical loss upper   121694554606406777942800
WZS gap-at-10 loss     80335646771101858
classical net lower    419510107320811663251703
WZS net lower          541204581591571670092644
```
This is a fixed positive constant times the ordinary singular prime-pair scale for the **rough receiver of ranks at most 3**. The constant is not a prime-only lower and may be carried into a later actual signed argument only with its identical physical cutoff and weight. No extrapolation to a larger floor beyond the shown strict support, or to removal of the genuine semiprime/triple contribution, is asserted.
