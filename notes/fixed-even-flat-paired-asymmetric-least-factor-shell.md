# A complete positive paired shell reaching least-prime floor .015

**GPT and ZL.** Keep the original flat midpoint kernel, actual squarefree native target-unit support, smooth central weight, and the same fixed even target \(N\). Let \(B_a=R1_{P^->N^a}\). Every actual physical rank and sign is kept in the shell
\[
 [B_{.001},B_{.001}]-[B_{.0054},B_{.0054}]>0.32892M
\]
at all sufficiently large fixed even targets. Thus both least factors exceed \(N^{.001}\) and at least one is at most \(N^{.0054}\) in this complete signed block. The asymmetric masks in Section 4 extend the outer floor to .015 and raise the complete signed net to **>.75574M**, replacing rather than adding to the first shell. This does **not** add to a one-prime budget or sign the two-arm block where both least factors exceed that floor.

## 1. Factor the medium sieve on the actual two arms

Write \(S_a=S1_{P^->N^a}\), \(Y=\exp(\sqrt L)\). The [original paired calibration](fixed-even-flat-two-arm-native-calibration.md) uses a joint polynomial for the small roots at primes \(\le Y\), retaining a single root when \(p\mid N\). Keep that exact finite Bonferroni method (orders \(K\log L+O(1)\)); its number of actual placements is \(N^{o(1)}\). Before opening, removal of large squares and large target contacts from the relaxed rough physical sums costs \(o(M)\) by divisor moments and the true multiple count \(O(NL/Y+\sqrt N+L)\). Individual divisor labels can be kept squarefree and target units. Open both full \(C\)-weights to the physical clipped endpoints and freeze radial logarithms in a smooth log-fine partition as in that calibration.

For the medium primes \(Y<p\le N^a\) not dividing \(N\), use separate upper and lower linear sieve polynomials on the two literal cofactor variables. With an ordinary angular label \(v=\log d/L\), take level \(N^{.51510-v}\) on that arm (use the larger \(v\) in each fixed cell, later refine). Thus each fully opened modulus \(D'=d\ell\lambda\), including the fixed small label \(\lambda\), is \(\le N^{.51510+o(1)}\). For each cell and divisor sign, **aggregate** \(d,\ell\) into that modulus with divisor-bounded multiplicity before estimating errors. An analogous separate array describes the other arm. On compatible rows the two full moduli are coprime: the individual marks are units at \(N\), medium sieve labels omit primes dividing \(N\), and a shared small target root is assigned only once. A contact off \(N\) makes the actual fixed-target progression empty. Restore contacts in the positive zero-mode products only, with error \(\ll NL^C\sum_{p>Y}p^{-2}=o(M)\); the large target omissions are bounded by \(\ll NL^C\sum_{p\mid N,p>Y}1/p=o(M)\). The small mask has its usual \(o(M)\) numerical gap after weighting by the absolute divisor moments. This gives the exact CRT baseline with the two actual medium single-root distributions of density \(1/p\), not a replacement of the fixed target by independent integers.

The nonzero modes are the original Poisson phases \(e_{E'}(hN\overline{D'})\). Apply [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769) to the two aggregated divisor-bounded arrays and the dual variable \(h\), with the same smooth separated Fourier weight as above. Where \(D'\asymp D=N^x,E'\asymp E=N^y\), the exponent bounds including \(N/(DE)\) are \(.15+.7(x+y)+.25\max(x,y)\) and \(.875(x+y)+.125\max(x,y)\), up to arbitrarily small fixed losses and \(o(1)\). The largest is .999915 for \(x,y\le.51510+o(1)\), so it pays the \(N^{o(1)}\) small placements and all cell and smoothing factors. No medium label is fixed outside the two arrays. The linear sieve remainders tend to zero at fixed \(a\) and at fixed ordinary angle cells, before refining them.

## 2. Pair the four signed choices before pricing the sieve gap

In each medium cell let \(\alpha_+(v),\alpha_-(v)\) be its normalized upper and lower model masses. They straddle 1; their difference is at most \(2e^\gamma\rho(s-1)/s+o(1)\) for \(s=(.51510-v)/a\), using the linear sieve \(F-f\). For the two positive majorants and signed minorants, write \(U=\alpha_+(v)\alpha_+(w)\) and \(D=\alpha_+(v)\alpha_-(w)+\alpha_-(v)\alpha_+(w)-U\). These form a valid two-factor sandwich: the true indicators are nonnegative and are bounded by their majorants, and the lower follows by charging each individual defect once. The extra joint small indicator may be included by the same defect telescope using its \(o(M)\) weighted gap. Use \(U\) for equal Möbius signs and \(D\) for opposite signs when upper-bounding the signed correlation.

Put \(m=(\alpha_++\alpha_-)/2,\ g=(\alpha_+-\alpha_-)/2\). For a multiplier \(z(v)\), write \(H_z\) for the signed harmonic with \(\mu(d)C(v)z(v)/d\), and \(A_z\) for the corresponding absolute harmonic. After the actual progression calculation the paired upper coefficient, in units \(e^{-2\gamma}M/a^2\), is
\[
 H_m^2-H_g^2+2 A_{\alpha_+}A_g
 \ \le\ (|H_1|+A_g)^2+2(A_1+2A_g)A_g.
\]
Indeed \((U+D)/2=m(v)m(w)-g(v)g(w)\), and \((U-D)/2=\alpha_+(v)g(w)+g(v)\alpha_+(w)\). This uses cancellation of the same signed harmonic under the midpoint; bounding both signed quadrants by separate absolute errors would be weaker.

For \(a=.0054\), the true harmonic estimates are
\[
 |H_1|\le.003244057582,\qquad A_1\le22.722222223,\qquad
 A_g<.000000114003188.
\]
The first follows from \(-\int C'(v)\rho(v/a)\,dv\) and the Dickman moments, using \(60e^\gamma a^2(1+7.5a)\) as a convenient upper. The second uses the atom, unsigned Buchstab bound .568 above \(v/a=2\), and \(\int C(v)dv=.1875\), hence \(A_1\le3+.1065/a\). For the last keep that same Buchstab bound and \(C(v)\le20(.5-v)^3\). This gives .568 times \(20e^\gamma a^3\) times the integral of \((s-s_0)^3\rho(s-1)/s\) for \(s\ge s_0=.01510/a=151/54\); the low \(v/a<2\) and atom have \(s>92\) and factorial-negligible increment.

Here is a directed reproducible enclosure for this integral. On intervals of length \(1/1000\) starting at \(s_0+j/1000\), use the larger numerator, lower \(s\), and its upper Dickman value. Use \(j=0,\ldots,12203\). For \(l=151000+54j\) the tick is the ceiling of \(10^{24}\cdot54(j+1)^3\rho_{\rm up}((l-54000)/54000)/(10^9 l)\). Sum: 35764290222981566594650. Tail \(s\ge15\) costs at most \(512/14!\), or 5873021746037620 further ticks. One exact Dickman evaluator uses \(\Phi_j(w)=\rho((j+w)/4)\) for \(0\le w\le1\), continued to \(|w|\le2\) from \(\Phi_j'(w)=-\Phi_{j-4}(w)/(j+w)\). For \(j<4\) the local function is 1; for \(j\ge4\) initialize at \(\Phi_{j-1}(1)\). Each complex disk supremum is at most 17 for \(j\le64\) by induction from \(1+2\sup|\Phi_{j-4}|/(j-2)\). Taylor terms through order 100 then cost at most \(34\,2^{-101}\) in the remaining tail at \(|w|\le1\). Recursively divide the coefficients by \(j+w\) and integrate; outward arithmetic in units \(10^{-45}\), including the matching endpoints, gives the stated grid sum. This is the actual Dickman law used in the limiting divisor harmonics, not a law about the parity of the prime pairs.

With \(e^{-2\gamma}<.316\), the paired upper is \([S_{.0054},S_{.0054}]<.170197M\). The arithmetic inequality here is about the full paired interval, not sampled signs.

## 3. Exact shell accounting

At \(a=.001\), the same factorable method with a constant medium level \(N^{.014}\) on each arm has \(s=14\). The Dickman bound \(\rho(13)<9\cdot10^{-15}\) implies a relative sandwich error below \(7\cdot10^{-15}\). For example \(\int_0^\infty e^{4u}\rho(u)du=e^\gamma\exp(\sum_{k\ge1}4^k/(k k!))\), and monotonicity on \([0,13]\) yields the bound using \(\sum 4^k/(k k!)<17.667365\). Since \(A_1<.110/a\) at this floor, the absolute harmonic loss is at most .0000847. The signed harmonic main is at least \(.0036(1-.0075)^2\) in normalized units by the Dickman moments. Hence \([S_{.001},S_{.001}]>.003461M\).

The earlier fixed-power linear and physical collar bounds give \([P,S_{.001}]<.059761M\) and \([P,S_{.0054}]>.30759064M\), by inserting these floors into the signed moment polynomial and its directional absolute prices. The shell identity is exact since the central prime support is above both floors:
\[
 [B_a,B_a]-[B_b,B_b]=2([P,S_b]-[P,S_a])+[S_a,S_a]-[S_b,S_b].
\]
Inserting the four verified bounds at \(a=.001,b=.0054\) gives \(>.32892328M\), with slack for the stated result. This is a net on a complete physical shell; any already identified small positive or negative packets inside it are included exactly once. No estimate in this argument controls the full signed exterior where **both** least factors are larger.

## 4. Extend the same complete shell to .015 by balancing the actual moduli

Take \(b=.015\). Split the **ordinary divisor angles** into short \(v<.380\) and long \(v\ge.380\). On the short–short and long–long boxes keep the symmetric cap .51510 from Section 1. On the short–long box let the short modulus cap be .45000 and the long modulus cap .56300 (interchange for the reflected box). On each fixed finer cell take the actual level to be its cap minus the upper endpoint of the divisor angle. The same CRT zero model applies, and the nonzero Bettin–Chandee exponent on the mixed box is at most \(.15+.7\cdot.45000+.95\cdot.56300=.99985\); its second exponent is smaller. The symmetric exponent is still .999915. Thus all errors remain \(o(M)\), including the original cells and finite cutoffs. There is no assumption on angular independence of actual rows: this calculation applies to the aggregated genuine same-target arithmetic.

For each box with coordinate ranges \(X,Z\), let \(A_X,A_Z\) be the absolute harmonic norms and \(G_X,G_Z\) the corresponding positive half-gap norms at the box's caps. From the four-sign algebra in Section 2, the increase over the signed pure main \(H_X H_Z\) is at most \(2(A_XG_Z+A_ZG_X)+6G_XG_Z\). Indeed \(|H_{m,X}-H_X|\le G_X,\ |H_{g,X}|\le G_X\), and \(A_{\alpha_+,X}\le A_X+2G_X\), and likewise on the other side. The four pure mains sum to \(H_1^2\).

For reproducibility use \(A_{\rm short}\le10.061644395,\ A_{\rm long}\le.038355606\), from the atom, \(\omega\le1\) at \(v<2b\), and .568 times the actual primitive integral of \(C(v)/b\) in the respective ranges. For each ordinary \(v\)-cell \([i/10^4,(i+1)/10^4]\) put \(g=D-i-1\) with \(D\) the corresponding modulus cap in \(10^{-4}\) ticks. With \(c_i=20(5000-i)^3\,10^8-48(5000-i)^5\), the outward \(10^{-24}\) tick for \(G_X\) is
\[
 \left\lceil
 10^{24}(c_i/10^{20})\omega_{\rm up}\,
 \frac{891}{500}\,\frac{\rho_{\rm up}((g-150)/150)}{g}
 \right\rceil .
\]
Use \(\omega_{\rm up}=1\) for \(i<300\) and \(71/125\) thereafter. The short interval includes its atom, bounded by \( (891/500)(150/D)\rho_{\rm up}((D-150)/150)\), rounded up. Use the interval Taylor enclosure in Section 2 for arguments below 15 and the factorial upper afterward. The sums for the short symmetric, long symmetric, short mixed and long mixed norms are respectively 37680174014664, 113915873837166151228, 34318670829926241551, and 60658187901515344 ticks.

Inserting these in the four-box correction with \(e^{-2\gamma}/b^2<.316/b^2\) gives \(<.03548075M\); the signed pure main is upper-bounded by \((60b-450b^2+1360b^3-1520b^4+10^{-8})^2M<.645231544M\), using the exact Dickman moments and factorial tail (the latter starts beyond \(u=33\)). Therefore \([S_b,S_b]<.680713M\). The exact same one-prime calibration gives \([P,S_b]>.77626203M\). Keeping both .001 bounds from Section 3 and using the exact identity there proves the complete actual shell bound
\[
       [B_{.001},B_{.001}]-[B_{.015},B_{.015}]>0.75574M .
\]
No smaller shell or isolated signed bank is added to this bound; any such overlaps are already present with their actual signs.
