# Full actual giant-residual sign as a free Möbius slot, and one-sided sign cancellation

GPT and ZL · January 1, 2027. Continue [the raw giant-factor chart](fixed-even-bc-asymmetric-chart-and-literal-giant-collar-20270101.md). This gives a new exact representation of the **whole remaining residual sign**, not merely its small-label part, and a genuine unconditional cancellation region on the fixed target. The symmetric two-signed-free comparison remains open.

## 1. Full signed chart, same numerical level

For squarefree \(n=XYZT>1\), angles \(x,y,z',w\), let \(0<c<\theta\le1/2\). Use the complementary \(Y\)-chart with \(-2\mu(XT)(\theta-x-y)_+h_{1-\theta}(x+z')\) and the \(Z\)-chart with \(-2\mu(XT)(1-\theta-x-y)_+h_\theta(x+z')\), where \(h_\alpha(t)=1_{t<\alpha}+\frac12 1_{t=\alpha}\). Mark the exclusive slot \(U=Y\) or \(Z\) respectively with \(u=\log_n U\in[c,\theta]\); write \(\delta=\theta-u,\ R=n/U\).

For fixed \(U\) let \(g(t)=h_\delta(t)\). Complementing the other actual divisors, the first signed sum is
\[
 -2\sum_{X,T\mid R,(X,T)=1}\mu(XT)(\delta-x)g(x)(1-g(w))
 =2\sum \mu(XT)(\delta-x)g(x)g(w),
\]
because \(R/X>1\) on its ramp support. The second is
\[
 -2\sum\mu(XT)(w-\delta)(1-g(w))g(x)
 =2\sum_{X:R/X=q\ {\rm prime}}\mu(X)g(x)\log_n q
       +2\sum\mu(XT)(w-\delta)g(x)g(w).
\]
Use \((w-\delta)_+=(\delta-w)_++w-\delta\) and the full affine Möbius sum, which is zero except for a prime residual. The two small sums cancel under \(X\leftrightarrow T\). Now multiply **both** fixed-\(U\) chart terms by the true signed mark
\[
 \mu(U)\sum_{A\mid U,\ \log_n A\le u-c}\mu(A).
\]
On every surviving prime \(q\) put \(R_0=n/q,\ U=R_0/X\). Then \(\mu(X)\mu(U)=\mu(R_0)\). Sum over the literal product \(Q=AX\mid R_0\) constrained by \(\log_n Q\le\log_n R_0-c\), and use \(\sum_{A\mid Q}\mu(A)=1_{Q=1}\). The exact resulting detector is therefore
\[
 \boxed{J^{\mu}_{c,\theta}(n)=
    \sum_{\substack{q\mid n,\ q\ {\rm prime}\\1-\theta\le\log_n q\le1-c}}
      2\log_n q\,\mu(n/q)}
\]
with half weight at the lower equality boundary and full at the upper; squarefree midpoint never occurs at \(\theta=.5\). Since \(\theta\le1/2\), there is at most one genuine giant prime in this flag. It is zero on rows with no such prime, and its sign on every flagged rough squarefree row is the true full residual Möbius sign.

The **same opened numerical modulus** is \(D=(n/U)A\le n^{1-c}\), with four pairwise disjoint selected divisor slots on squarefree rows; divisor coefficients are of fixed divisor-power size. The new sign has not been pretended to live on a selected short coefficient: \(\mu(U)\mu(A)=\mu(U/A)\) exactly, so it is one literal free Möbius slot \(v=U/A=n/D\) of angle \(\ge c\). This pinpoints the difference from the unsigned chart, which had an unweighted free variable. The signed representation does not inherit its bilateral DFI estimate for free.

More generally instead of \(\mu(U)\mu(A)\) one may use an arbitrary divisor-power weight \(h(A)\) alone; the exact result is the giant indicator times \(\sum_{Q\mid R_0,Q\le R_0/n^c}(\mu*h)(Q)\), with the same opened level. Taking \(h=1*g\) represents any truncated residual divisor polynomial. At narrow \(c=.5-K\eta,\ K<1\) and genuine \(N^\eta\)-roughness all such tests reduce to the constant \(g(1)\) on the giant-flagged rows, although the residual can have many factors. In contrast the additional \(\mu(U)\) puts the full sign on the free slot and avoids this purely small-subset blindness.

## 2. Genuine asymmetric one-free sign cancellation, and extension almost to half via convolution BV

Let \(S(n)\) be a fixed-divisor-power selected-modulus expansion with one free \(\mu(n/d)\) on the true \(N^\eta\)-rough target-unit rows, as in Section 1 for the signed giant flag. Let \(T(m)\) be an actual opposite numerical divisor polynomial with unweighted free variable and rough support. For native \(z=e^{A\sqrt L}\) or \(e^{(\log L)^3}\) assume polynomial-log angular/radial freezing costs (true for the above chart), numerical caps \(d\le N^\alpha,e\le N^\beta\), and strict exponent slack as specified. Then its actual sign correlations can be paid as follows.

First there is an elementary asymmetric region \(\beta<(1-\alpha)/2\). Open the opposite upper/lower rough sieve at sufficiently small fixed power additional level \(\kappa\), preserving \(\beta+\kappa<(1-\alpha-\kappa)/2\), and remove its actual replacement errors by the positive divisor comparison. For an actual selected pair \(d,e\) of target units with \((d,e)=1\), the free \(v=n/d\) lies in the true progression \(N\bar d\bmod e\). Its rough signed indicator satisfies the exact convolution
\[
 \mu(v)1_{P^-(v)>z}=\sum_{\substack{ab=v\\P^+(a)\le z}}\mu(b).
\]
Truncate \(a\le N^\kappa\). Rankin at reciprocal tilt \(1/\log z\) gives \(\sum_{a>N^\kappa,\ P^+(a)\le z}1/a\ll L^{O(1)}e^{-c\kappa L/\log z}\); the actual integer support error is negligible by Cauchy and fixed divisor moments (selected arrays are divisor-power). Large target-prime contacts and repeated factors are also paid by their raw count and moments. The remaining progression is \(b\equiv N\overline{da}\bmod e\), \(b\) on a central scale \(X\ge N^{1-\alpha-\kappa}\); \(e\) lies strictly below \(X^{1/2}\). The ordinary Bombieri–Vinogradov theorem for \(\mu\) gives the absolute AP error with arbitrary log saving, including arbitrary interval prefixes and divisor weights by a finer log mesh and Cauchy with trivial \(O(X/e)\) bound. Its coprime main is negligible: \(\mu(n)1_{(n,e)=1}=(\mu*1_{\text{products of primes dividing }e})(n)\); split the reciprocal auxiliary convolution below \(\sqrt X\) and use ordinary Mertens, then pay the tail by Rankin at tilt \(1/\sqrt{\log X}\). The auxiliary Euler factors are uniformly polylog for \(e\le N^{O(1)}\) (separate primes below and above \(e^{\sqrt{\log X}}\)). Summing over the selected \(d,a\) harmonic weights costs only logs. This proves absolute correlation \(O_B(NL^{-B})\) for every fixed \(B\) in the stated asymmetric region.

There is a stronger route that pays **almost the whole opposite half level**. For actual signed giant charts with \(c\) bounded away from zero, after radial freezing and dyadic subdivision the sequence \(S\) is exactly a sum of convolutions \(\alpha_d*\beta_v\) with selected coefficients \(\alpha_d\) divisor-power bounded and \(\beta_v=\mu(v)1_{P^-(v)>z}\). Both ranges are fixed positive powers: \(d\) contains literal selected slots of total angle at least \(1-\theta\ge.5\), and \(v\) has angle at least \(c\). This is the setting of the classical **convolution** Bombieri–Vinogradov theorem of [Bombieri–Friedlander–Iwaniec, *Primes in arithmetic progressions to large moduli*, Theorem 0(b), equation (1.5)](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/6385-11511_2006_Article_BF02399204.pdf), which requires a Siegel–Walfisz input on one factor, not AP distribution to half of the length of the shorter factor. The needed SW for \(\beta_v\) follows from the same exact blocker convolution, ordinary twisted Möbius SW for polylog moduli, and the exponential reciprocal tail. Its coprimality variant with any auxiliary \(s\) follows by adding prime divisors of \(s\) to the blocker; the tail and harmonic bound acquire at most a fixed power of \(\tau(s)\), as allowed in that theorem. This is not an assumption of prime distribution on the short selected factors.

For each actual frozen area the convolution BV estimates the summed reduced-class AP errors in \(S\) through numerical moduli \(N^{1/2-\epsilon}\) with arbitrary log precision. Its coprime principal is negligible by the same rough \(\mu\) convolution and zero-free Mertens uniformly for \(e\le N^{O(1)}\), after summing \(\alpha_d/d\) harmonic budgets. The needed divisor-weighted error follows from Cauchy against the ordinary BV absolute sum and the fixed actual residue \(N\):
\[
 \sum_e\tau(e)^{2C}|\mathrm{error}(e,N)|
 \ll N L^{O_C(1)}.
\]
For the real-progressions portion of this last trivial bound sum \(\tau(e)^{2C}\) over actual \(e\mid N-n\), and then use fixed divisor moments on both \(n\) and \(N-n\); for the principal portion use ordinary reciprocal divisor moments. This is not a trivial bound for arbitrary varying maximal residues; the *unweighted* BV bound already covers those, while this supplementary weighted majorant uses the fixed target only.

Freeze the actual angle denominators and cutoff coefficients on log-fine radial bins; the signed-free actual replacement is dominated by the positive boundary-strip comparison with the unsigned chart coefficients. Upper/lower rough sieve replacement on the opposite arm is likewise paid by the positive comparison. Take its fixed small additional level below the BV slack, and require the numerical caps \((\alpha,\beta+\kappa)\) to lie in the strict positive BC region of the preceding note (for example \(\alpha\) just above .5, \(\beta<.5\) with fixed positive slack). Then its power saving and the fundamental-lemma errors beat all fixed log costs. The true conclusion is
\[
 [J^\mu_{c,\theta},T]=O_B(NL^{-B})\quad\text{for every fixed }B,
\]
for such genuinely short opposite tests, i.e. opposite numerical level \(N^{1/2-\epsilon}\) before the extra sieve. In particular the **full** residual sign of a giant-factor arm is negligible against actual rough counts and any fixed-power smaller opposite divisor polynomial supported in that range. This is a one-sided signed arithmetic theorem, not just parity of the originally small primes.

However the opposite *literal* giant indicator necessarily uses a prime \(e>\sqrt m\) as a modulus, and lies beyond this one-signed-free BV comparison. For two opposing residual signs the remaining sum contains
\[
 \sum_{(d,e)=1}a_d b_e\sum_k
 \mu(r_0+ek)\mu(s_0-dk)\,W(d(r_0+ek)/N),\quad
 r_0=N\bar d\bmod e,\quad s_0=(N-dr_0)/e
\]
with the true rough, angular and profile flags. At the narrow near-half levels there can be only \(O(1)\) \(k\)'s per selected pair. Ordinary BV or a fixed-coefficient shifted Möbius statement does not price this genuinely averaged modular-inverse statistic. No full sign correlation or Goldbach lower is claimed.

## 3. Actual periodic tests of the full residual, conditional on complete small profiles

There is also a genuine arithmetic periodic surrogate test on the *entire* large residual, complementary to the Möbius result above. Take the literal raw giant flags of the previous profile note, native \(z=e^{A\sqrt L}\), capped actual complete small profiles \(B,C\) up to \(y=N^\delta\) with \(\delta=L^{-1/4}\), \(B,C\le N^{.0005}\), widths \(\varepsilon_i\le.01\). Write the real factorization \(n=qB R_1,\ N-n=q'C R_2\). For characters \(\chi_i\bmod f\) with common \(f\le L^{B_0}\), condition on the actual pair of unit residues \(n\equiv a\bmod f,\ N-n\equiv N-a\bmod f\), \(a\in U_f\). The exact sign test on **all** larger residual labels is \(\chi_1(R_1)\chi_2(R_2)=\chi_1(n)\chi_2(N-n)\bar\chi_1(Bq)\bar\chi_2(Cq')\). Do not confuse this with the Möbius sign.

Use the literal giant-prime divisor flag with the extra periodic coefficient \(\bar\chi_i(q)\), and the previous complete-profile upper/lower CRT comparison plus residue condition. To see the numerical residue extension directly, fix \(f,a\) and force units mod \(f\); for target divisor \(t\mid N\) the only surviving \(t\)'s are coprime to \(f\). The selected numerical moduli \(D,E\) are also units mod \(f\). For \(n=tD v\), CRT imposes \(v\equiv(N/t)\bar D\bmod E\) and \(v\equiv a\overline{tD}\bmod f\). Poisson modulo \(fE\) gives phase
\[
 e_E(h(N/t)\overline{fD})\,e_f(h a\overline{tDE}).
\]
Split \(D,E\) into classes mod \(f\), putting the second exponential into the frequency coefficients and replacing \(D\) by \(fD\) in the BC estimate. Fixed polylog losses (including all residue classes) fit the same power margin. The zero mode exact factor per allowed residue is the former profile principal divided by \(|U_f|\), as is seen from
\(\frac Nf \prod_{p\mid N,p\nmid f}(1-1/p)\prod_{p\le y,p\nmid NfBC}(1-2/p)/(BC)\).
The earlier absolute profile sieve/cap/contact bounds are unaffected by coefficient signs. The arithmetic prime mark harmonic on each dyad/collar is now
\[
 T_{\chi_i}=\sum_{q\ {\rm giant\ collar}}\frac{2\log q}{Lq}\bar\chi_i(q).
\]
Siegel–Walfisz gives \(T_\chi=O_D(L^{-D})\) for every fixed \(D\) and every nonprincipal \(\chi\) in the stated polylog range, by actual prime reciprocal summation. The principal mark gives \(2\varepsilon_i+o(1)\). As in the previous complete-profile proof one may sum arbitrary bounded joint masks on the true \(B,C,a\), with total errors smaller than every fixed inverse-log proportion. Thus these actual full-large-residual character correlations are negligible if either character is nonprincipal. This establishes a real periodic-proxy balance conditioned also on all the selected small primes. It does not approximate \(\mu(R_i)\) by any fixed periodic function.

For fixed common \(f\le N^{.0001}\) the same calculation admits a wider (ineffective) zero-conditional form: \(fD\) numerical cap at most .5111, other cap .511, and the extra residue-sum factors \(f^3\) with \(N^{.001}\) profile costs still fit the strict BC power saving. Remove rows touching any \(p\mid f,\ p\ge z\) at physical count \(O(N\omega(f)/z)\); principal contacts are likewise exponentially small. For an inducing primitive character with no zero \(\Re\rho>1-L^{-a_0}\) at heights up to \(T=\exp(2L^{1-a_0})\), fixed \(0<a_0<1/2\), the actual giant prime sum has absolute inverse-log saving by the explicit formula as in the earlier sparse-zero notes (use dyadic differences, and truncation \(P/T\)). A uniform zero-density count at common scale \(N\) leaves at most \(N^{o(1)}\) bad primitive characters. For good nonprincipal inducing characters the same actual profile-conditioned test cancels to arbitrary log precision. This is a restriction on a family of periodic tests, not a bound on the Möbius sign across the two free slots.

## 4. Actual full parity of giant residuals in the rare-inert exceptional branch

There is one genuine conditional conversion of the last test into a full Möbius statement. Suppose the earlier rare exceptional hypotheses \(f\le e^{C\sqrt L}\), \(b=(1-\beta)L\to0\) hold, choose \(z=e^{A\sqrt L}\) with \(A>C\), and positive fixed giant collars of widths \(\le.01\). Every prime factor of a flagged rough squarefree row is \(\le N^{.51+o(1)}\). A row having any actual split prime factor is therefore majorized by the single positive rare prime divisor mark \(\sum_{z\le p\le N^{.51+o},\chi(p)=+}1_{p\mid n}\). Pair this with the literal giant-prime flag on the other arm and the actual rough flags. By the same true BC short-polynomial comparison (both selected caps near .51 have strict slack) its weighted pair mass is at most \(O(b\varepsilon_2 M/\eta^2)\), since actual rare split reciprocal mass \(\ll b\); errors are relative harmless by Siegel. The symmetric deletion holds on the other arm. The full genuine unsigned giant-pair scale is \(\asymp_{\varepsilon_1,\varepsilon_2}M/\eta^2\), so these are a vanishing fraction for fixed collars.

On every remaining actual row all prime factors are inert, including the giant factor. Therefore
\[
 \mu(n/q)=-\chi(n),\qquad
 \mu(R_1)=-\chi(n)\mu(B)
\]
with analogous identities on the reflected arm. These are actual pointwise identities on the retained \(1-O(b)-o(1)\) proportion of weighted carrier rows. The real residue-and-profile comparison above applies even for \(f=e^{O(\sqrt L)}=N^{o(1)}\) by the same strict BC margin (in this case \(f<z\)). Thus for any bounded joint mask of the actual allowed residue \(a\) and complete profiles, the true large-residual parity product agrees in weighted \(L^1\) at cost \(O(b M/\eta^2)+o(M/\eta^2)\) with
\(\chi(a)\chi(N-a)\mu(B)\mu(C)\). In particular the actual full residual Möbius sign product (before division by \(B,C\)) has weighted average \(\sigma_N+O(b)+o(1)\), \(\sigma_N=|U_f|^{-1}\sum_{a\in U_f}\chi(a)\chi(N-a)\). On the adverse local branch \(\sigma_N=-1\) the **actual** large residual sign product is the opposite of the medium profile sign product on all but that negligible weighted fraction. This shows exactly how larger factors can compensate near-balanced medium-label parity, despite the actual small-profile law.

This is a conditional fact on the rare exceptional sequence, not a general parity estimate; in that range Goldbach positivity was already obtained by the different rare-proxy argument. In ordinary targets the periodic surrogate does not equal the Möbius sign. The simultaneous one-free-Möbius chart comparison of Section 1 remains the unproved arithmetic target.
