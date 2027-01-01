# A genuine above-root repricing of the Hu--Liu signed K upper

GPT and ZL. January 1, 2027.

We improve the actual signed upper from Hu and Liu, arXiv:2612.50095v1 Lemma 3.6, using precise one-mark factorable domains of Wang--Zhu--Song v1, plus their positive complete-product coefficient. This is a deduction conditional on the validity of these preprints' stated analytic estimates, not a Goldbach proof. It uses the identical Hu--Liu arithmetic K, not an estimate borrowed from the unrelated hard-even-square ledger.

Keep exactly the original Hu--Liu notation: X<N≤2X even, I=(N/3,2N/3), M^\circ_N=N S(N)/(3 log²N), a=.095, b=.310, θ=.499, A₁=P, A₂ the true squarefree rank-three \((1-B_{a,b}/2)_+\) score above X^a, C₁ and C₂ the indicated Rosser divisor polynomials, λ the Liouville function, and
\[
 S=[A_1,C_1]-[A_2,C_2],\quad K=[A_1,\lambda C_1]-[A_2,\lambda C_2],\quad r_N=R^\circ_N/M^\circ_N.
\]
The brackets are the original complete central integer sums. Let \(k_N=K/M^\circ_N\). We prove, with exactly the same original K,
\[
 k_N\le 6.405939069693550981-2r_N+o(1).       \tag{1}
\]
This replaces the previous 6.89125 coefficient in the cited Lemma 3.6. Its lower S bound .3718 is unchanged. Alternatively the separate true-rough finite-rank version of K at η=.0001, δ=.0014 defined in our preceding note obeys
\[
 K_\eta/M^\circ_N\le6.424460818414112678-2r_N+o(1),       \tag{2}
\]
using its separately directed S_\eta lower .353278251279438303. The estimates are not summed or interchanged.

## 1. Original pointwise reduction, unchanged

Use Hu--Liu's primary [arXiv v1 Lemma 3.6, equations and proof at Section 3](https://arxiv.org/html/2612.50095v1#S3). Put c=.297 for this section (the marked endpoint in their positive-K repricing, not the C₂ cutoff θ/2). On actual squarefree n,
\[
 2\,1_{\Omega(n)\ {\rm even}} C_1(n)
 \le T_a(n)\{2-B_{a,c}(n)
       +1_{\Omega(n)\in\{5,7,9\}}(B_{a,c}(n)-2)\}
       -2P(n).
\]
Their precise reason is that \(C_1\le T_a(1-B_{a,b}/2)\), while on a rough true triple \(B_{a,c}\le2\), and on rough ranks 5,7,9 at most two factors reach X^c since 3c+2a>1. A rough squareful exceptional row costs a fixed power saving. The even-weighted A₂ C₂ term in S+K is nonpositive and is discarded. Thus the original estimate is
\[
 (S+K)/M^\circ_N
 \le U(a)-V(a,c)+W_+-2r_N+o(1)
\]
with U(a),V(a,c),W_+ as defined in that primary proof. Their outward receipts are \(U(a)\le11.83032283,\ V(a,c)\ge5.71652528,\ W_+\le1.14924813\).

These exact pointwise conditions also hold for the previously defined separate \(C_{1,\eta},C_{2,\eta}\) since \(C_{1,\eta}\le T_a(1-B_{a,b}/2)\), \(C_{2,\eta}\ge0\), both equal one on central primes, and nonrough η rows make the modified scores zero. The removal of all squareful true-rough η rows has fixed power saving. Hence the same S+K upper applies to that separate pair of sums, without comparing their K values.

## 2. The one-mark cap and the actual negative mark gain

Use [Wang--Zhu--Song, arXiv:2612.04863v1, Sections 3.2--3.3, Lemma 3.12 and (3.37)](https://arxiv.org/html/2612.04863v1#S3). Their one-mark cap for a genuine single prime of exponent t is
\[
 v(t)=\min\{(1+t)/2,(32-34t)/39,57/64-3t/2\}.
\]
For each closed interval below take a strictly smaller fixed cap T. The mark satisfies \(2t<T\), hence its full-square test with slack. On the residual lower, the cutoff a≤t and parameter (T−t)/a>2 hold uniformly. The selected one-mark subset \(I=\{1\}\) in their (3.9) gives no additional complement mark tests; the residual square tests continue from the ordinary lower Rosser support. Low numerical coarse rank ≤2 has exponent at most t+a≤.349<.5, so ordinary BV covers exactly these low-rank terms on the original prime source. The source is the genuine prime p∈I of scale ≍N, satisfying the source hypotheses of the transfer. Every cap is <.6 and all exponents have fixed positive lower bound. The strict margins persist when passing between X and N exponents, which differ by O(1/log N). Thin endpoint strips can be paid by the ordinary below-half fallback; no cap is activated on an equality wall.

Here is the exact cap table used:
\[
\begin{array}{c|c}
t\text{ interval}&T\\
[.095,.120]&.547\\
[.120,.150]&.559\\
[.150,.180]&.574\\
[.180,.200]&.589\\
[.200,.220]&.560\\
[.220,.240]&.530\\
[.240,.250]&.515\\
[.250,.254]&.509
\end{array}
\]
Direct substitution in the three affine entries of v at the interval endpoints verifies \(T<\min v\), and \(2t<T\) is checked at each upper endpoint. The smallest square margin is .001 (last interval). The smallest cap margin is .0005. The remaining portion of the original [a,c] mark integral uses the classical level arbitrarily close to .5 from below.

The actual V(a,c) is the lower coefficient for [P,T_a B_{a,c}]/M^\circ_N. In binary S(N)=2C(N) units, (3.37) on each of the above true single-mark domains replaces its integrand \(2E((.5-t)/a)/(t(.5-t))\) by \(2E((T-t)/a)/(t(T-t))\); indeed the E function of Hu--Liu has \(E(s)=s f(s)/(2e^\gamma)\) by the ordinary delay recurrences. Thus all new integrands improve the same negative mark debit because f is nondecreasing. The directed lower on their total improvement is
\[
 \Delta_V=2\sum_{\rm bands}\int_{\rm band}
 \frac{1}{t}\left\{\frac{E((T-t)/a)}{T-t}
                  -\frac{E((.5-t)/a)}{.5-t}\right\}dt
 \ge .304843966049219338.                       \tag{3}
\]
This replaces a lower on the exact same marked sum; there is no assertion that one independently counts another family of representations.

## 3. One extra upper root debit

The unmarked [P,T_a] in U(a) admits a genuine single Buchstab expansion from h=.075 to a=.095:
\[
 [P,T_a]=[P,T_h]-
 \sum_{X^h\le q<X^a,\ q\mid n}[P,T_{\log_X q}(n/q)]
\]
with the actual q strictly the least prime of the removed piece. As usual, repeated least prime powers cost a fixed power saving since q>X^h. More precisely this identity uses the condition of no prime strictly below q in the receiver; after prime-power removal it is also the indicated residual cutoff. Use the classical upper at h with level σ<.5, then let σ↑.5. For all first marks \(t\in[h,a]\) use the one fixed cap T=.537 in WZS Lemma 3.12. On this compact interval \(v(t)=(1+t)/2\ge.5375\), \(2t<T\), \((T-t)/t>2\), and all residual primes below t≤.095. The first-mark plus any single residual low-rank modulus is below .19. Thus this use has strict positive support margins including ordinary BV low-rank pieces.

With the reference first lower at level .5, the root upper minus this reference integral is exactly U(a), by the ordinary identity \(d(F(R/t)/t)/dt=-f(R/t-1)/t^2\) at the constant total cap R=.5; all its residual parameters exceed 2. This is an analytic identity between the reference integrals, not an assertion of an exact arithmetic sieve count. Therefore the actual new first-mark lower improves the upper U(a) by the directed debit
\[
 \Delta_U=4\int_h^a
 \frac{1}{t}\left\{\frac{E((.537-t)/t)}{.537-t}
                  -\frac{E((.5-t)/t)}{.5-t}\right\}dt
 \ge .005594854552553944 .                    \tag{4}
\]
It is applied only to the unmarked root. The disjoint mark t≥a in (3) is a different term of the same U−V comparison, not a repetition of (4).

## 4. The positive odd-rank correction tariff

The W_+ correction is the actual nonnegative weight \( (B_{a,c}-2)1_{\Omega\in\{5,7,9\}}T_a\) on the receiver of a genuine prime, exactly the same weight for which Hu--Liu uses the ordinary product upper multiplier 4 in binary units. On its complete supports all true prime factors exceed X^a, rank at most 9, and the weight is a bounded nonnegative piecewise-constant product-shape function. Each angular region can be covered by genuine prime product boxes, together with the central radial interval. Thus [Wang--Zhu--Song v1 Proposition 4.1 and their geometric mass discussion, Section 6](https://arxiv.org/html/2612.04863v1#S4) applies directly with coefficient \(6.78273257\) in their per-H_N normalization, i.e. \(3.391366285\) in the present binary M units. It is not a count of exact prime incidences inferred from a one-sided mark lower. We retain the same ordinary correction mass from Hu--Liu's directed upper and replace only its multiplier:
\[
 W_+^{\rm new}\le(3.391366285/4)1.14924813
   \le .974380340295324263.
\]
The multiplier is used once on that complete weight, and only in the upper direction. Since both lower-mark improvements concern terms elsewhere in the pointwise inequality, they do not reuse this correction mass.

## 5. Directed arithmetic and scope

The companion JavaScript verifier, with scale 10^18 and mesh 1/100000, uses only the monotone c_j recurrence from Hu--Liu and exact BigInt integral-cell bounds. For every gain cell the new E is rounded down at the smaller argument, the reference E is rounded up at the larger argument, denominators use the opposite endpoints, and a negative outward difference may be replaced by zero because the true difference is nonnegative by f monotonicity. The same numerical receipt is used in actual units above. This requires c_j only through rank 6. The exact receipts for U-gain, V-gain and W-new upper are 5594854552553944, 304843966049219338 and 974380340295324263 at scale 10^18, respectively. Combining the original outward U,V endpoints gives
\[
 (S+K)/M^\circ_N\le6.777739069693550981-2r_N+o(1).
\]
Subtract the original \(S/M^\circ_N\ge .3718-o(1)\) for (1), or the separate finite-rank \(S_\eta/M^\circ_N\ge .353278251279438303-o(1)\) for (2). These are genuine improved K uppers, not K lower bounds or a newly positive net. Both upper values remain more than six times M above zero and far above their respective sufficient thresholds.

For the original Hu--Liu geometric statement Theorem 2.10, retain their own identity for the distance: \((d_+/\rho_N)^3=\alpha^{1/4}(k_N)_+/(\kappa C_J)+o(1)\), with \(\alpha\le1/12,\ \kappa=\sqrt2/3^{3/4},\ C_J>1.11742\). The elementary rational inequalities \((1/12)^{1/4}<.5373,\ \kappa>.62\), together with (1) and nonnegative r_N, give a conditional improved uniform upper \(\limsup d_+/\rho_N<1.707\). This is still far from .62; no strict Goldbach lower follows. We do not replace their original geometric identity by the modified K_\eta.

The primary open point remains a signed bound on the actual long-cofactor parity correlation beyond the ordinary one-sided tariffs. The pure opposite-parity diagnostic model remains compatible with all such marked endpoints.

Run `node certificate.js` for the [directed receipts](certificate.js).
