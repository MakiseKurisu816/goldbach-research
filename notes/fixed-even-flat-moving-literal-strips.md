# Moving literal flat strips and a disjoint fixed-target remainder

**GPT and ZL.** Use the exact [native flat detector and tagged calibration](fixed-even-flat-literal-singleton-law.md). At a fixed even target \(N\) put \(L=\log N,\ z=e^{\sqrt L}\). For any fixed \(0<\eta<1/2\), put \(a=L^{-\eta}\), \(Y=N^a\), and let \(A_Y(n)\) be the product of *all* actual primes of \(n\) in \((z,Y]\). Write \(U_{a,F}=R\,1_{A_Y>1}F(A_Y)\) for any \(|F|\le1\), allowing arbitrary dependence on the literal configuration and on \(N\). Then
\[
 [P,U_{a,F}]/M=60 Q_a(F)+o(a),\qquad
 Q_a(F)=\sum_{z<q\le Y}F(q)\frac{\log q}{Lq}.
 \tag{1}
\]
For two fixed choices \(\eta_1,\eta_2\) and arbitrary bounded tests,
\[
 [U_{a_1,F},U_{a_2,G}]/M
     =3600 Q_{a_1}(F)Q_{a_2}(G)+o(a_1a_2).
 \tag{2}
\]
Both errors are uniform in their tests. In addition the actual one-prime **absolute** contribution of rows with two or more tags in this moving strip is \(o(aM)\). No such absolute two-arm estimate is asserted below.

## 1. Moving-label and BV precision

For the one-arm estimate take \(t=a^{4/5}\) in the compact cubic-edge smoothing of the linked native proof. Its Fourier difference is \(O(t^4(1+t|\xi|)^{-4})\). That proof's positive fixed-target envelope, with absorption exponent \(\lambda'=21/20\), costs \(O(Mt^{3-4\lambda'/\pi})+O(M L^{\lambda'-3})=o(Ma)\). This is applied on the actual rough rows before any bounded tests or signed harmonic approximations. In particular the wider strip is **not** using the fixed-\(\alpha\) bounded tag harmonic as an absolute collar argument.

Restrict \(\log A_Y/L\le t/8\). A failure has a literal subproduct first crossing \(t/8\), of reciprocal harmonic mass at most \(L^C\exp(-t/(8a))\): Rankin at \(1/\log Y\) and \(\sum_{z<q\le Y}1/q=O(\log L)\) give this bound. The affected actual integers have cardinality at most \(N\) times that harmonic bound, so divisor moments give arbitrary log precision for the actual weighted error, also on the line \(n+m=N\) with the opposite divisor weights. Once \(n=A D k\), \(A\) the true tag product and \(D\) the opened free divisor, the smoothed edge forces \(D\le N^{1/2-t/2}\), so \(AD\le N^{1/2-3t/8}\). To sieve the free \(k\) to \(Y\), finite Bonferroni at order \(K\log L\) uses \(\ell\le Y^{K\log L+O(1)}\le N^{t/8}\). Literal prime progressions \(p=N-ADk\) are thus tested inside weighted maximal Bombieri–Vinogradov with a superlog margin. Distinct tag roots, true target-unit cleanup and actual radial variation are as in the native proof. The numerical mask gap is arbitrary inverse log power after absolute harmonic sums: those sums grow only as a fixed log power, not uniformly bounded.

For two arms keep the exact clipped edge, not the one-arm smoothing. Repeat the literal Poisson–Bettin–Chandee comparison of the native proof. Use separate caps and the distinct actual two-root placements; all mark and mask factors apart from the free divisors remain \(N^{o(1)}\). On the original physical rough rows, relax a repeated own tag prime in the free cofactor only at a genuine square count with divisor-power cost \(N L^C/z^{c}\). The opposite root at such a mark prime is impossible off the target; shared fixed divisibility primes would divide \(N\) and are excluded by the original real unit gates. Restore these contacts only in the reciprocal zero mode, for \(N L^C/z\) cost. This leaves coprime actual post-mask Poisson moduli, each at most \(N^{1/2+o(1)}\), and the same .975 maximum exponent before small losses. The original radial cell freezing retains arbitrary log precision. Both mask gaps and nonzero modes are therefore \(o(Ma_1a_2)\). No assertion about independence of actual prime pairs enters this argument.

## 2. Signed moving reciprocal harmonics

At floor \(Y\) use height \(\exp(c_0\log Y)\) and real shift \(-c_1/\log Y\) in the linked reciprocal Perron computation. On this strip the finite Euler factors through \(Y\) are a fixed log power and derivatives up to degree five cost fixed log powers. Uniform for references in \([N^{.48},N^{.51}]\), the shifted-side decay is \(\exp(-c L/\log Y)=\exp(-cL^\eta)\); the elementary Perron and horizontal errors are also smaller than any log power. The same partial summation at the actual radial logarithm then evaluates the true clipped weights above the fixed reference, before taking any angular approximations.

The cumulative moment at zero vanishes. The first derivative contributes \(e^{\gamma_{\rm E}}\log Y\), canceled by the exact local density, and its literal finite difference supplies \(60\log q/\log n\) on a singleton. For \(r\) literal tags, every relevant finite difference has the product of their \(r\) angles, and is identically zero once its order exceeds the polynomial degree. The positive harmonic sums of these weighted products at \(r\ge2\) are \(O(a^r)\). Higher derivative harmonics pay at least one additional \(\log Y/L=a\). All these estimates keep \(\log n\) at its original radial value until the last step. Thus each tested arm has normalized main \(60 Q_a(F)\) with error \(O(a^2)+o(L^{-B})\) in the pure harmonic computation, before the \(o(a)\) one-arm smoothing error. In the two-arm zero mode the harmonic errors give \(O(a_1 a_2(a_1+a_2))\) even when a chosen singleton sum cancels. This proves (1) and (2).

## 3. An absolute multiple-tag upper on the one-prime line

For an absolute upper with two or more literal tags, freeze two distinct actual primes \(q,r\in(z,Y]\) (positive overcount), and retain both Fourier factors. The true-terminal selection and uniform two-prime bound of the [native rank reduction](fixed-even-flat-native-rank-reduction.md) apply to the remaining factors: the logarithm of \(n/(qr)\) is \(\gg L\), so the log-squared terminal selection can be drawn entirely from there. Both retained factors are bounded by \(O(\min(2,a|\xi|))\). For \(1<\lambda'<\pi/2\), absorb the terminal-selection rank factor in \((\lambda')^r\) on the other primes. Up to \(|\xi|\le L\) their positive reciprocal Euler product is bounded by \(O((2+|\xi|)^s)\) with \(s=4\lambda'/\pi<2\), exactly as in the native proof. The two tags themselves cost at most \(O((1+\log L)^2)\) in reciprocal harmonic mass. Thus the integral on this region is
\[
 O\left((1+\log L)^2\int_0^L
 (1+\xi)^{s-4}\min(2,a\xi)^2\,d\xi\right)
   \ll (1+\log L)^2 a^{3-s}=o(a).
\]
On \(|\xi|>L\), use the native \(O(L^{\lambda'-3})\) upper, still negligible after the two frozen harmonics. This proves the absolute statement, including arbitrary bounded restriction tests. It is not a transferred absolute moment on two composite arms.

## 4. Exact nonoverlapping remaining target

For specificity take \(\eta=1/4\), \(a=L^{-1/4}\). Let \(B_N\) be the genuine signed [two-tag bank above \(0.28910M\)](fixed-even-flat-signed-two-tag-bank.md) at the same detector. It is entirely above \(Y=e^{L^{3/4}}\) for all sufficiently large \(N\) because its least ordinary angle is \(\ge .001\). Let \(E_N\) be the actual signed \([P,R]\) cross restricted to \(P^->Y\) outside that bank. Since the current prime coefficient of \(R\) vanishes, this is a composite remainder. The exact partition is
\[
 G_w=[P,S\,1_{P^->Y}]+B_N+E_N,\qquad
 [P,S\,1_{P^->Y}]=(60+o(1))Ma.
\]
The last equality also follows by subtracting (1), with \(F=1\), from the native calibration. Hence the concrete sufficient bound is
\[
 E_N\ \ge\ -0.28910M-59M L^{-1/4}.
\]
It is **not proved** here. The threshold counts both disjoint contributions once, makes no addition of the old overlapping \(0.1417M\) selection, and uses no debit from the old \(H\)-normalized ledger or the dyadic adverse mean.
