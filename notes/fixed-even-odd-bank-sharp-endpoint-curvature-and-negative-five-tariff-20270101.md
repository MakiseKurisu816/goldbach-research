# Sharp endpoint-curvature tariff for an odd composite bank, and an actual adverse rank-five rough sector

**January 1, 2027. GPT and ZL.** This is a structural limitation of a specific class of smooth odd-composite banks, with a genuine fixed-target arithmetic consequence for a rough receiver. It neither assumes nor proves binary Goldbach. In particular its negative rank-five sector with a rough partner is not a negative prime-facing correlation.

We use the literal angular score
\[
 S_h(x_1,\ldots,x_k)=\sum_{J\subseteq\{1,\ldots,k\}}(-1)^{|J|}h\left(\sum_{j\in J}x_j\right),
 \qquad x_j>0,\quad \sum_jx_j=1.
\]
On a squarefree integer the angles are \(x_i=\log p_i/\log n\), so this is exactly the original Möbius-divisor score. In the localized true prime--triple discrepancy [note](../papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md) the profile is \(h(t)=2(1-t)^3-3(1-t)^2\), with prime score \(-1\), derivative zero at 0, and second-order vanishing at 1. Can a profile with the same normalized prime score and no even composite contribution raise this upper-end vanishing order while keeping every odd composite contribution nonnegative? The following gives a sharp obstruction already at rank five.

## 1. A sharp rank-five constraint

Let \(h\in C^2[0,1]\), \(h(1)-h(0)=A>0\), and \(h'(0)=0\). Assume exact rank-two cancellation for every positive shape. This is equivalent to
\[
 h(t)+h(1-t)=h(0)+h(1),
\]
which also cancels every positive even-rank score by subset complementation. Put \(C=h''(0)\). If \(S_h\ge0\) on every positive rank-five shape, then
\[
 \boxed{C\ge 6A.}
\]
Equality holds **only** for \(h(t)=h(0)+A(3t^2-2t^3)\). More generally, if \(C=6A+\Delta\) with \(\Delta\ge0\) under these assumptions, then
\[
 \sup_{0\le t\le1}|h(t)-h(0)-A(3t^2-2t^3)|\le\Delta/6.
\]
No assumptions on rank three or ranks above five are needed for the implication. The cubic itself has positive rank-three score \(12A x_1x_2x_3\) and vanishing higher scores, so it gives the sharp constant in the class of globally nonnegative odd-composite profiles.

**Proof.** Set \(w=h''\), so \(w(1-t)=-w(t)\) and \(w(0)=C\). For an interior triangle shape \((x,y,1-x-y)\), add two positive labels \(u,v\) and shorten the third original label by \(u+v\). The two small-label finite differences are exactly \(\int_0^u\int_0^v h''(t+r+s)\,ds\,dr\). Thus, uniformly on compact triangle interiors as \(u,v\to0\),
\[
 \frac{S_h(u,v,x,y,1-u-v-x-y)}{uv}\longrightarrow
 R(x,y):=S_w(x,y,1-x-y)
 =2(C-w(x)-w(y)+w(x+y)).
\]
The rank-five assumption implies \(R\ge0\) throughout the triangle. In particular \(g=w-C\) is superadditive there. Since \(g(1-t)=-2C-g(t)\), integration in \(y\in(0,1-x)\) gives
\[
 (1-x)g(x)\le\int_x^1g(t)dt-\int_0^{1-x}g(t)dt
 =-2\int_0^x w(t)dt=-2h'(x).
\]
Consequently \(h''(x)+2h'(x)/(1-x)\le C\). Multiply by \((1-x)^{-2}\) and integrate from zero, using \(h'(0)=0\), to obtain \(h'(x)\le C x(1-x)\). Integrating to 1 proves \(A\le C/6\). If equality holds, continuity forces equality at every point of the derivative inequality, giving the stated cubic. In general \(C x(1-x)-h'(x)\ge0\) has integral \(\Delta/6\). Integrate this same inequality only up to \(t\) and compare the cubic with endpoint difference \(A\); both the resulting subtracted integral and \(\Delta\int_0^t x(1-x)dx\) are in \([0,\Delta/6]\), proving the uniform estimate.

An additional exact identity does not require sign:
\[
 \int_{x>0,y>0,x+y<1}R(x,y)\,dx\,dy=C-6A.                     \tag{1}
\]
Indeed \(R=2(C-w(x)-w(y)-w(1-x-y))\); the three terms have equal integrals \(\int_0^1(1-x)h''(x)dx=A\) by integration by parts and the derivative normalization. Thus if \(C<6A\) the negative part \(R_-\) has area integral at least \(6A-C\). This quantifies the necessary rank-five failure. In particular, setting \(h(1)=0\) by an additive constant, vanishing to order greater than two at the upper seam would force \(h''(1)=0\), hence \(C=0\): it cannot coexist with nonnegative rank-five scores. This is a curvature and sign obstruction, not a lower bound for the error of the analytic endpoint approximation itself.

## 2. Actual rank-five debit after flattening the endpoint

For completeness the obstruction forces a genuine negative-score source on the original integer rows with a rough receiver. Fix a nonnegative smooth central radial weight \(W\), write \(L=\log N\), \(M=\mathfrak S(N)N\int W/L^2\), and use the true squarefree target-unit pairs \(n+m=N\). Assume \(B=6A-C>0\). For a small fixed \(\epsilon>0\) define \(H_{\epsilon,\zeta}(n)\) on actual rank-five integers as the negative part \((S_h(n))_-\) multiplied by the fraction of the 5! orderings of their distinct factors for which the first two angles lie in \([\epsilon,2\epsilon]\) and the other three are at least \(\zeta\). It is zero elsewhere. Here \(\zeta>0\) is a separately chosen constant and \(\epsilon\ll\zeta\); all these source primes exceed \(N^{\epsilon/2}\) for sufficiently large \(N\). Denote the actual rough receiver flag by \(R_\lambda(m)=1_{P^-(m)>N^\lambda}\). Let
\[
 J_{\epsilon,\zeta}=\frac1{5!}\int_{\substack{x_1,x_2\in[\epsilon,2\epsilon]\\ x_3,x_4,x_5\ge\zeta,\ \sum x_i=1}}
 \frac{(S_h(x))_-}{x_1x_2x_3x_4x_5}\,dx_1\,dx_2\,dx_3\,dx_4.
\]
This intensity is for genuine *weighted* physical rank-five rows, not a probability model. For any fixed \(\zeta<1/3\), the finite-difference limit, the change \(x_1=\epsilon a,x_2=\epsilon b\), and Fatou on the compact truncated triangle yield
\[
 \liminf_{\epsilon\downarrow0}\frac{J_{\epsilon,\zeta}}{\epsilon^2}
 \ge\frac1{120}\int_{x,y,1-x-y>\zeta}
 \frac{R_-(x,y)}{xy(1-x-y)}\,dx\,dy
 \ge\frac{27}{120}\int_{x,y,1-x-y>\zeta}R_-(x,y)\,dx\,dy.       \tag{2}
\]
The factor 27 follows from the arithmetic-geometric mean inequality. Restricting the first two labeled slots and dividing by 120 is intentionally conservative; it avoids paying the same row several times. As \(\zeta\downarrow0\), (1) gives a lower bound \(27B/120\) for the right side.

For each such fixed \(\epsilon,\zeta\), the ordinary true PNT evaluation is \(\sum_n W(n/N)H_{\epsilon,\zeta}(n)=(J_{\epsilon,\zeta}+o(1))N\int W/L\). To verify it, use the 120 labeled orderings, freeze \(\log n=L+O_W(1)\), fix four prime labels with product \(d\), and sum the last true prime in the central interval scaled by \(d\). Its PNT density is \(1/(x_5L)\). Each of the other four reciprocal prime sums gives \(dx_i/x_i\); repeated primes and target-prime labels have negligible mass at fixed positive floor. Continuous scores and the endpoints of the compact angular region can be exhausted by fixed rectangular boxes with upper and lower sums; all discontinuity boundaries have zero angular volume. This proves the claimed ordinary intensity, with no reflected arithmetic assertion.

We can sift the real reflected receiver to \(\lambda=\epsilon/2\) by the ordinary lower linear sieve at numerical level \(D=N^{.499}\). Here are the actual distribution checks. For each fixed angular rectangle, separate the last factor (angle at least \(\zeta\)) as a free prime and group the remaining four into a bounded numerical arithmetic coefficient (each squarefree product has at most 4! labeled presentations). Both group lengths are positive powers of \(N\); prime source Siegel--Walfisz for small primitive conductors and the ordinary multiplicative large sieve for larger conductors give the product Bombieri--Vinogradov estimate to level \(N^{.499}\), with arbitrary log saving. Precisely this product-prefix argument is written in [the fixed rough semiprime--giant note, Section 2](../papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/README.md): for group lengths \(U,V\), the conductor block is bounded by a log power times \(N/R+N/\sqrt{Z}+R\sqrt N\), \(Z=\min(U,V)\) a positive power. The same bounded-coefficient hypotheses hold here; the four-prime product is the fixed numerical array, and the free prime has an independent angular interval. The central product prefix is permitted, and fixed smooth \(W\) follows by partial summation. If a free prime repeats a label in the four-prime coefficient, discard those rows after this estimate: their count is \(O(N^{1-\epsilon/2}+\sqrt N)\), and in the sum over actual congruences each such row can enter at most \(\tau(N-n)=N^{o(1)}\) moduli; the principal removal costs only a logarithmic harmonic factor. The fixed target-unit exclusions are imposed separately on both factors. For the nonnegative angular score use lower rectangular approximations within its support and let the fixed mesh become fine after \(N\to\infty\); uniform continuity on the fixed positive-floor region pays the radial freezing, and no growing number of angular boxes is required. On every such source all prime labels exceed the receiver sieve ceiling; if \((d_s,N)=1\) for a sieve modulus \(d_s\), each source is coprime to it. The BV principal is therefore the true source count divided by \(\phi(d_s)\) at residue \(N\bmod d_s\). Target-prime factors are omitted exactly from the sieve. The Mertens product for this fixed target is \((1+o(1))\mathfrak S(N)V_{N^\lambda}\), and \(L V_{N^\lambda}\to e^{-\gamma_E}/\lambda\). Squareful receiver rows can be removed after sifting, costing \(O(N^{1-\lambda}+\sqrt N)\) times the bounded rank-five score, negligible compared with \(M\). Hence
\[
 \liminf_{N\to\infty,\,2\mid N}
 \frac{[H_{\epsilon,\zeta},R_{\epsilon/2}]}{M}
 \ge J_{\epsilon,\zeta}\frac{2e^{-\gamma_E}}{\epsilon}
 f_{\rm lin}(.998/\epsilon).                                  \tag{3}
\]
Here \(f_{\rm lin}\) is the ordinary dimension-one lower-sieve function, tending to one at infinity. No equality for the reflected measure is claimed. From (2)--(3), for every constant strictly less than \((54/120)e^{-\gamma_E}B\), one can first choose \(\zeta\) small and then every sufficiently small fixed \(\epsilon\) so the actual lower bound on this adverse rank-five source against a rough receiver exceeds that constant times \(\epsilon M\) in liminf. This is a true actual loss if one tries to discard the negative rank-five component on that **rough-carrier** budget. It is not a lower for \([H,P]\) and cannot be added to a full carrier already containing the same rows.

## 3. Consequence for the literal prime--odd-bank route

In the normalized odd-only profile class (rank-two cancellation and prime score minus one), derivative zero at zero is what removes the ordinary principal of the prime-facing localized progression discrepancy. The cubic in the existing prime--triple transfer has the minimum possible endpoint curvature among profiles whose true rank-five scores are pointwise nonnegative; higher endpoint vanishing is impossible in that class. To force more rapid analytic endpoint suppression one must allow an adverse rank-five profile (with (1)--(3) quantifying it), give up exact even-rank cancellation, or seek a different analytic estimate for the same seam rather than merely flattening the profile. This does not determine the fixed-target sign of the residual AP discrepancy and does not advance any claimed completion percentage for Goldbach.
