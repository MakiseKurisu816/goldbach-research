# Exact sharp quadratic midpoint calibration with a genuine kink-tail bound

GPT and ZL. December 29, 2026. Fixed-even research note. Keep the same prescribed even \(N\), target-unit \(P\), original \(b=.048\), original positive finite-rank \(Z=H+J\), a fixed central smooth nonnegative \(W\), and \(M=\mathfrak S(N)NL^{-2}\int W,\ L=\log N\). Use \([F,H]=\sum_n W(n/N)F(n)H(N-n)\); every assertion has its actual reflection. The new profiles act on an **auxiliary unpresieved** arm only; they do not change original \(P,Z,J,H\), or \(G=[P,P]\). No lower of \(G\) or attained upper below the required \(PZ\) threshold is asserted.

Let \(f\) be a fixed even polynomial with \(f(0)=0\). For \(B\in[.48,.5]\) define
\[
 \Phi_{f,B}(x)=
 \begin{cases} f(1-x/B),&0\le x\le B,\\0,&B<x\le1,\end{cases}
 \qquad
 T_{f,B}(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)\Phi_{f,B}(\log d/\log n).
\]
Write \(T_f=T_{f,1/2}\), \(a_f=f(1)\), \(c_f=2f'(1)\). The directed profiles have uniform \(W^{2,\infty}\) control, but when \(f\) has a quadratic term their second derivative jumps at \(B\); uniform \(W^{3,\infty}\) cannot be assumed. We prove for these exact half-root profiles
\[
 [T_f,Z]=(c_f I_Z+o(1))M,\qquad
 [T_f,P]=(c_f+o(1))M,\qquad
 [T_f,T_g]=(c_f c_g+o(1))M.                              \tag{1}
\]
Here \(I_Z\) is the true original ordinary \(Z\) intensity. The first two claims use a new directed, uniform actual sharp-kink bound. The third uses the genuinely vanishing weights right at the two numerical half-root endpoints, not a theorem for arbitrary \(\sqrt N\) strides.

## 1. One-arm sharp-kink tail with an actual middle divisor

Let \(F_+\) be \(P\) or the original \(Z\), hence \(0\le F_+\ll U_b\) on central rows. With \(T_{f,B;K,\epsilon}\) the restriction to true squarefree rank \(\le K\) and true least prime \(\ge N^\epsilon\), we have, uniformly for \(B\in[.48,.5]\),
\[
 [\,|T_{f,B}-T_{f,B;K,\epsilon}|,F_+\,]
 \ll_{f,b,W}\left((4/5)^K+\epsilon(1+\log(1/\epsilon))\right)M
                  +o_{K,\epsilon}(M).                    \tag{2}
\]
The physical input is the corrected Henriot affine upper in [the actual smooth finite-rank criterion, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md), with the following refinement at the quadratic kink.

Freeze the first at most three **distinct** actual prime labels \(p_i\le N^{.002}\) of n and their complete real valuations, as in that criterion. Let \(A\) be their full prime-power product, and \(u=n/A\). With three chosen labels put \(z_0=p_3\), and otherwise put \(z_0=N^{.002}\). This is the unique true record with \(P^-(u)>z_0\) (with the usual unit convention). The actual branch \(A>N^{.020}\) has a square with root \(>N^{.007}\) since \(\operatorname{rad} A\le N^{.006}\); its absolute shifted contribution is \(N^{1-.007+o(1)}\). Thus assume \(A\le N^{.020}\).

Write \(x_i=\log p_i/\log n\). The \(\mu\)-divisor word takes one genuine finite difference for each chosen distinct prime, irrespective of its complete valuation. For zero, one, or two marks \(W^{2,\infty}\) gives \(C2^{\omega(u)}\prod_i x_i\), and the fixed \(z_0\) and actual one-arm version of the original Henriot argument apply. For three marks, if the interval \([v,v+x_1+x_2+x_3]\) avoids the cutoff \(B\), the third difference of the true profile is at most \(C x_1x_2x_3\); away from \(B\) the polynomial's third derivative is uniformly bounded. If it meets \(B\), the uniformly bounded weak second derivative and one further difference give \(C x_1x_2\). Accordingly the whole actual divisor word is bounded by a constant times
\[
    2^{\omega(u)}x_1x_2x_3
    +x_1x_2
       \sum_{\substack{d\mid u\\
              B-x_1-x_2-x_3\le \log d/\log n\le B}}1 .        \tag{3}
\]
Keeping the \(\mu\)-support or its squarefreeness in the positive sum is unnecessary. The first term and the at-most-two-mark branches have the same ordinary tail proof as in the pinned \(W^{3,\infty}\) case (on the other arm the rough Euler exponent is \(1\), since \(F_+\ll U_b\)). We verify the second term without losing the genuine localization in d.

On a real \(p_3\) scale \(N^{t/2}<p_3\le N^t\) (\(t\le .004\), and \(t\gg1/L\) when nonempty), the actual d in (3) has angle in \([B-O(t),B+O(1/L)]\); more concretely \(d\ge N^{.473}\) for large N from the literal three \(p_i\le N^{.002}\) and \(B\ge .48\). In the true factorization \(u=d e\) the free numerical e satisfies \(e\gg N^{.480}\) up to constant factors, since \(A\le N^{.020}\) and \(d\le\sqrt n\). Both d and e are truly \(z_0\)-rough, and target units. Freeze the actual \(A,d\); on the e-variable the actual primitive affine forms are \(e,N-Ad e\), with true resultant \(\pm N\), coefficient height \(O(N^2)\), and length/base \(\asymp N/(Ad)\gg N^{.480}\), after finitely many central subintervals. Precisely the corrected Henriot choices \(\delta_H=.20,\alpha_H=.90,\varepsilon_H=.0005\) of the pinned argument still apply; no new large-coefficient hypothesis is needed.

For \(1\le\lambda\le5/4\), put the actual weight \(\lambda^{\omega(e)}\) on the \(z_0\)-rough e and retain the weight \(1\) on the \(b\)-rough opposite arm. As in the pinned relative local calculation, at \(p\mid N\) both actual root tests coalesce but the complete unit flag forbids that one root. At a good \(p\nmid NAd\) the two roots are distinct, and at \(p\mid Ad,\ p\nmid N\) the opposite form is a constant nonzero residue. Extending the corrected nonnegative local sum as in the pinned proof therefore gives the genuine upper
\[
 C\,\frac{N\mathfrak S(N)}{Ad\,L^2}\,t^{-\lambda}
                       \prod_{p\mid Ad}(1+C_1/p).            \tag{4}
\]
The finitely many \(p\mid A\) cost a bounded factor; the product at actual p dividing d is kept until summing d, not bounded by a drifting logarithm. Apply the same univariate prime-power Euler upper (the one-form case of that corrected theorem) to the genuine positive multiplicative weight
\(\lambda^{\omega(d)}1_{P^-(d)>z_0}\prod_{p\mid d}(1+C_1/p)\).
On any dyadic numerical interval of scale \(X_d\asymp N^{a},\ a\) bounded away from zero, its sum is
\[
  \ll \frac{X_d}{L}
          \prod_{z_0<p\le O(X_d)} (1+(\lambda+O(p^{-1}))/p)
  \ll X_d\,t^{-\lambda}/L .
\]
The true d range being summed has \(O(1+tL)=O(tL)\) such dyads, including the actual central radial constants, so its weighted reciprocal sum is \(O(t^{1-\lambda})\). This is an upper on genuine d labels and does not require separate roughness in any fictitious factor. Combining with (4) gives the normalized \(t^{1-2\lambda}\) before the frozen mark weights.

Sum the actual prime-power harmonics for \(A\): each real prime base with any allowed valuation costs at most \(1/(p_i-1)\), the factors \(x_1x_2\) give \(O(t^2)\), and the third actual mark within its true \(t/2,t\) dyad costs \(O(1)\) by the ordinary reciprocal prime sum. This proves a per-scale \(O(t^{3-2\lambda})\) normalized bound. For rank \(>K\), insert \(\lambda^{\omega(u)}\le\lambda^{\omega(d)+\omega(e)}\) in the positive d,e sum and spend \(\lambda^{-(K-3)}\); at \(\lambda=5/4\) the remaining t sum is geometric. For actual least prime \(<N^\epsilon\), use \(\lambda=1\) and replace the first mark harmonic by \(O(\min(\epsilon,t))\) in place of \(O(t)\). The sum is \(O(\epsilon(1+\log(1/\epsilon)))\). The at-most-two-mark branch already has the stronger fixed-cutoff estimate. Finally on the surviving actual least-floor rows, literal squareful n are sparse \(O(N^{1-\epsilon})\) before fixed raw divisor powers. No early squarefree restriction was used in (3)–(4). These are the claimed uniform tails.

For each fixed \(B<.5\) the ordinary product-source BV with true actual \(Z\) (fixed rough ranks, real prime-group weight) and the ordinary prime BV with \(P\) give the two mixed calibrations by exactly the true reciprocal one-root factors in [the actual complementary opening, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md), with the supported source \(Z\) transported as in the same ordinary fixed-rank argument. At fixed true radial point the Abel return uses only bounded weak second derivative, yields \(-\Phi'_{f,B}(0)\) at the calibrated scale, and all source contacts are handled in the genuine empirical principal. To pass \(B\uparrow.5\), first fix \(K,\epsilon\) by (2). On the **same** genuine finite-rank least-floor support the change is \(O_K(.5-B)\) pointwise and the opposite \(U_b\) count there is \(O_\epsilon(M)\) by the actual two-root upper; hence then choose fixed \(B\) close to .5 and only then send \(N\to\infty\). This proves the first two identities of (1), without extrapolating BV directly at a moving root cutoff.

## 2. Direct two-root endpoint calibration

For the product of two exact half-root words, both numerical divisor labels satisfy \(d,e\le\sqrt N\). The ordinary target-unit CRT compatibility is exactly \((d,e)=1\) and \((de,N)=1\). To handle the exact root through the floor errors, keep all target membership divisors \(h\mid\operatorname{rad}N\) up to \(H=\exp(C_2(\log L)^2)\) in the literal inclusion-exclusion. For the actual omitted terms, the charged row set has size at most \(N\sum_{h\mid\operatorname{rad}N,h>H}1/h\). Rankin at \(1/\log L\) gives \(O(NL^{-C_2}(\log L)^{O(1)})\), since for \(p\le L^2\) the tilted reciprocal differs from the ordinary one by at most \(e^2\), and for \(p>L^2\) the actual number of target primes is \(O(L/\log L)\). The actual omitted divisor multiplicity is at most \(\tau(n)\). Genuine shifted fixed moments and Cauchy therefore make the raw omitted contribution arbitrary-log small on choosing \(C_2\) large. The principal omitted reciprocal has the same Rankin bound and two ordinary reciprocal harmonics. This is not an unproved \(\tau(N)\ll L^C\) assertion.

For \(de\le N/H^2\) the ordinary weighed CRT floor has uniformly bounded error for each fixed \(d,e,h\), by the true bounded radial variation, and its total is \(O(NL/H)=o(M)\). For \(de>N/H^2\) use the absolute count of the original literal compatible progression before any unit inclusion-exclusion, \(\ll 1+N/(de)\), and the same absolute main-volume bound. On \(d\asymp\sqrt N\,2^{-j}\), \(e\asymp\sqrt N\,2^{-k}\) with \(j,k\ge0\), the actual profile magnitudes are respectively \(\ll_f (j+1)^2/L^2,\ll_g(k+1)^2/L^2\), since each true clipping profile vanishes quadratically and its n or m remains central. The high-product condition forces \(j+k=O((\log L)^2)\). Summing actual divisor labels and these absolute weights, with the true progression count, gives
\[
  \ll_{f,g}N L^{-4}
       \sum_{j+k\ll(\log L)^2}(j+1)^2(k+1)^2=o(N/L^2).
\]
Thus the exact two-root main can be restored on the whole half-root support with arbitrary auxiliary cut \(N/H^2\) gone. The genuine same reciprocal series \(H_N(s,t)/(\zeta(1+s)\zeta(1+t))\) from the pinned proof, the \(\varphi(N)/N\) target prefactor, and the uniform weak-second-derivative Abel step give precisely \((c_f c_g+o(1))M\). This proves the final equality in (1). In particular, when \(a_f=1\), the exact **full** composite-prime-free identity is
\[
 G=(2c_f-c_f^2)M+[P-T_f,P-T_f]+o(M).                          \tag{5}
\]
Prime powers can be removed at their genuine sparse error. We do not claim a **bilateral** sharp-kink finite-rank tail for the last square; (2) is one-arm against \(P\) or \(Z\). No reflected-square positivity is assumed.

## 3. Exact even-rank simplification on the original true PZ carrier

Take the explicit zero-slope profile \(f(y)=2y^2-y^4\), so \(a_f=1,c_f=0\). On squarefree even rank, complementary divisor signs are equal. The value at the midpoint is zero, so the clipped divisor sum is exactly half the full finite difference of the even polynomial in \(1-2x\). Thus on true even rank two it is \(A_2=16x^2(1-x)^2\), where x is the actual smaller angle; on rank four it is \(-A_4=-192\prod_{i=1}^4 x_i\); and on every even rank \(\ge6\) it is zero. Set \(A_2,A_4\) to zero off their own actual squarefree unit ranks, and let \(O_f\) denote the actual signed profile on odd squarefree composite ranks. The non-squarefree contribution of \(T_f\) against \(Z\) is \(o(M)\) by (2) and the true least-floor square incidence. Consequently
\[
          [P,Z]=[A_4,Z]-[A_2,Z]-[O_f,Z]+o(M),\qquad
          G=[A_4,P]-[A_2,P]-[O_f,P]+o(M).                    \tag{6}
\]
These are true same-original-mixed identities, not an independence statement. The one-row intensities \(I_{A_2}=I_{A_4}=4/3\) follow respectively from \(16\int_0^{1/2}x(1-x)\,dx\) and \(192/(4!\,3!)\). They cannot be inserted for the reflected brackets in (6).

For clarity on a real obstruction in that signed remainder, on a squarefree giant rank-three row write its small angles x,y, \(h=x+y<.5\), \(u=xy\). The full odd score is
\[
 O_f=32u\{u-(1-h)(1-2h)\}.
\]
This follows by the literal inclusion of the two small singletons and their genuine product, and holds on the whole positive original \(J_3\) locus where \(h<.374762\), with negative sign there. On a nongiant rank-three row only the unit and true three singletons survive. With \(s_2=\sum_{i<j}x_ix_j,\ s_3=x_1x_2x_3\), the true score is \(-2+32(s_2^2-s_3)\ge0\). Indeed for fixed largest \(z'\in[1/3,1/2]\) the expression \(s_2^2-s_3\) is increasing in the product of the two small angles; its minimum is when the second largest equals \(z'\), giving \(z'^2(3-10z'+9z'^2)\ge1/16\) by differentiation. Higher odd signs are not discarded. Thus (6) moves the target to a genuine, explicit signed composite mixed problem on exactly the same original \(Z\); proving the needed / stronger bound still requires actual control of those reflected terms.