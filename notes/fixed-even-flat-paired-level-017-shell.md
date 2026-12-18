# A complete fixed-even paired shell reaching .017

**GPT and ZL.** Use the same native midpoint kernel, actual fixed even \(N\), and \(B_a=R1_{P^->N^a}\) as in the [published paired shell](fixed-even-flat-paired-asymmetric-least-factor-shell.md). The full signed block where both least factors are \(>N^{.001}\) and at least one is \(\le N^{.017}\) has net \(>0.81322M\) at every sufficiently large fixed even \(N\). This replaces the overlapping \(0.75574M\) shell, not adds to it. The paired core where both are \(>N^{.017}\) remains unsigned. No part of this two-composite-arm result is credited on the \(.070\) one-prime exterior.

## 1. A level for each pair of actual divisor-angle cells

Put \(a=.017\), and let \(t=.5-v,\ u=.5-w\) for the two opened divisor angles. In each finite pair of angular cells use both medium-sieve level exponents at least as tightly as prescribed by
\[
 \tau(t,u)=.01510+\frac{19\min(t,u)+14\max(t,u)}{33}.
\]
One implements this by taking the infimum in the cell and allowing an arbitrarily small fixed extra slack. Both full moduli have exponents bounded at the actual positions by \(v+\tau(t,u)\) and \(w+\tau(t,u)\), up to \(o(1)\) from the already separated subpower factors. Freeze the radial logarithms and use the two actual aggregated arrays of the prior proof (including the joint small-prime mask); finite angular mesh refinement after \(N\to\infty\) preserves the main. A vanishing endpoint allowance at the true \(v,w=.5+O(1/L)\) only changes the exponents by \(o(1)\). When \(t\ge u\), substitution into the two [Bettin–Chandee exponent bounds](fixed-even-flat-two-arm-native-calibration.md#2-joint-finite-mask-and-nonzero-modes) gives exactly \(.999915\) and \(.9658125-(2.625/33)(t-u)\), respectively; reflect for \(u\ge t\). The actual fixed-\(N\) nonzero modes thus retain a strict power reserve, with no external summation over medium sieve labels.

Here both medium sieve parameters are \(s=\tau/a>0\). On cells with \(s<1\) use an actual upper squeeze by reducing the cofactor's sift exponent to \(as/2\) and applying linear \(F(2)\); take zero for a lower. The effective half-gap then obeys \(g\le e^\gamma R_0(s)/s\) with \(R_0(s)=1\) for \(s<1\) and \(\rho(s-1)\) otherwise. The midpoint \(m\) obeys \(|m-1|\le g\). Exactly as in the four-signed-block algebra of the previous shell, the positive price relative to the genuine unsifted signed product is at most \(4g+6g^2\) multiplying the absolute harmonic. This uses the actual upper and lower on each compatible pair of CRT progressions, with restoration of incompatible large-prime contacts only in the zero-mode calculation.

## 2. Directed pair-error integral

For \(v,w\ge2a\), use the unsigned harmonic density \(\omega(v/a)/a\le.568/a\) and the cubic endpoint bounds \(C(v)C(w)\le400t^3u^3\). Set \(r=t+u\), \(z=\min(t,u)/r\), \(s_0=.01510/a=151/170\) and \(c(z)=(14+5z)/33\). Include both orders of the two sides. The positive integral extends harmlessly to all \(r\ge0,\ 0\le z\le1/2\); after the Jacobian \(2r\) and the substitution \(s=s_0+c(z)r/a\) the normalized paired error is bounded by
\[
 \frac{a^4\cdot .568^2\cdot400}{140(14/33)^8} I\,J,\quad
 I=\int_{s_0}^{\infty}(s-s_0)^7
     \left(\frac{4e^{-\gamma}R_0(s)}s+\frac{6R_0(s)^2}{s^2}\right)ds ,
\]
where \(J\) is the mean of \((14/(14+5z))^8\) under the normalized symmetric cubic angular weight. Its CDF on \([0,1/2]\) is \(2(35z^4-84z^5+70z^6-20z^7)\). Taking cells \([i/32,(i+1)/32]\), using the left integrand and exact CDF increments, gives an upper \(406550850591863437125812\) ticks at \(10^{-24}\).

For \(I\) take \(s\)-cells of width .001 from \(s_0\), using the right endpoint for the seventh power, the left endpoint for \(R_0(s)/s\) and \(e^{-\gamma}<.562\). Use the [previous outward Dickman Taylor evaluator](fixed-even-flat-paired-asymmetric-least-factor-shell.md#2-pair-the-four-signed-choices-before-pricing-the-sieve-gap) (\(Q=10^{45}\) for Dickman itself). The 14,112 cell ceilings through the first cell reaching 15 sum to 198305355060186281784702289 ticks at \(10^{-24}\), rounding each combined integrand cell once. For intervals \([n,n+1]\) beyond 15 use \(\rho(s-1)\le1/(n-1)!\); the total is bounded by \(2\cdot8.248\cdot16^6/14!<.0032\) by the geometric ratio after the first interval. Thus \(I<198.308555061\), and the above normalized error is \(<.005915179M\).

If one \(v<2a\) (including its atom), the opposite endpoint bound forces \(s\ge70223/5610\); the same Taylor evaluator gives \(\rho(64613/5610)<9.208\cdot10^{-14}\) so \(g<1.312\cdot10^{-14}\). The sum of the small-side absolute harmonic mass is at most 3, and that on either full side at most \(3+.1065/a\). Charging either possible small side bounds the extra error by \(4\cdot10^{-9}M\). The exact Dickman moment polynomial for the limiting signed pure main is \(P(a)=60a-450a^2+1360a^3-1520a^4\), with factorial tail below \(10^{-8}\) here; \(P(.017)=.89650472808\). Inserting all costs gives
\[
                         [S_{.017},S_{.017}]<.80963593M.
\]

## 3. Actual paired residual

Use also the [exact sieve midpoint](fixed-even-flat-070-exact-sieve-midpoint.md) for the single-prime calibration at \(a=.017\). Its moment polynomial, unsigned gap, continuous midpoint and atom in \(10^{-26}\) ticks are respectively 89650472808000000000000000, 2704313029746762761530171, 1000593 and 2. The extended polynomial tail beyond \(u=1/(2a)>29\) is less than \(10^{-12}\) by the unit-interval factorial bound used there (after the interval beginning at 29 its geometric ratio is less than \(1/2\)). Thus \([P,S_{.017}]>.86946159M\).

The exact shell identity, the published \([P,S_{.001}]<.059761M\), and \([S_{.001},S_{.001}]>.003461M\) yield
\[
 [B_{.001},B_{.001}]-[B_{.017},B_{.017}]
 >\big(2(.86946159-.059761)+.003461-.80963593\big)M>.81322M .
\]
Finally the native reference calibration gives \([P,S]=o(M),\ [S,S]=o(M)\), so \(G_w=[R,R]+o(M)\) and \(B_{.017}=P-S_{.017}\). Directly,
\[
                       G_w>.92928M+[B_{.017},B_{.017}].
\]
A lower of \(-.92928M\) on that entire remaining paired **same-\(N\)** core would suffice, but is not shown. In both identities all signed actual shell rows were counted once, not inferred from positivity of selected individual packets.
