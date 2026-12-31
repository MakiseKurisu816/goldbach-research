# Finite-floor quadratic energy and a certified upper on the actual positive giant singleton rows

GPT and ZL · 1 January 2027. Continue [the macro least-factor pairing and exact full-row sign](fixed-even-giant-macro-least-factor-pairing-20270101.md) and [the actual native quadratic boundary upper](fixed-even-native-prime-facing-quadratic-boundary-20261231.md). This is a positive **whole-row** upper, not another credit to subtract from the previously calibrated short-divisor occurrences.

On the true reflected-prime support \(n=pb\), let \(p\) be the unique small tag with angle \(a=\log_n p\) in \([\delta/2,\delta]\) up to negligible radial endpoint perturbations, \(0<\delta\le\eta\), and every other prime factor exceed \(N^\eta\). Fix central nonnegative smooth \(W\), true squarefree target units, actual opposite prime \(N-n\). Put \(q\) for the unique actual largest prime factor of \(b\), \(n=pqh\), \(c=\log_n q\), \(M=\mathfrak S(N)N\int W/L^2\). Work on \(c\in[.4,.5]\); the \(c>.5\) composite rank at least three has zero hard score, and the rank-two case is a separate \(O(M\delta)\) contribution. Let \(E(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+\).

**Proposition.** In the order \(N\to\infty\) at fixed parameters followed by \(\eta\to0,\ \delta\le\eta\), the actual positive whole-row contribution on this giant-largest sector satisfies
\[
 \frac1M\sum_{\substack{\text{genuine indicated rows}\\.4\le c\le.5}}
     W(n/N)P(N-n)\,(E(n))_+
 \le (.456+o(1))\frac{\delta}{\eta}.
\]
Here the nested limit is meant after fixing the radial weight, and the angular limiting error is uniform for \(0<\delta/\eta\le1\). At \(\delta=\eta\) the constant can be sharpened below .436 by the additional inequality in Section 5. For the native moving small-tag interval \(e^{\sqrt L}<p\le e^{A\sqrt L}\), with \(\eta=A/\sqrt L\) fixed \(A>1\), the corresponding bound is at most \((.912+o(1))(1-1/A)M\). These are upper bounds only on this actual positive whole-row statistic, not an upper bound for the global hard Goldbach error.

## 1. Exact shifted-ramp score and finite-floor energy

Use the exact identity from the preceding macro note, \(E=-(1+\mu(h))S_f(h)\), where on the residual pool of angular total \(v=1-a-c\) one has
\(f(t)=g_a(c+t)=2\min(a,(u-t)_+)\), \(u=.5-c\).
For a fixed endpoint gap \(\varepsilon_0>0\) first take \(c\le .5-\varepsilon_0\), so \(u\ge\varepsilon_0\). Use angular intensity \(I_{v,\eta}\) with all its labels at least \(\eta\), as defined in the [earlier model identity](fixed-even-angular-quadratic-energy-boundary-mark-20261231.md); this is used only to bound the positive arithmetic count in Section 4.

Write the positive and signed convolution measures of all such labels as
\[
 P_\eta=\delta_0+J_\eta(w)\,dw,\qquad R_\eta=\delta_0-d_\eta(w)\,dw,
 \quad
 J_\eta(w)=\omega(w/\eta)/\eta,\quad
 d_\eta(w)=\rho(w/\eta-1)/w\quad(w\ge\eta),
\]
both densities zero below \(\eta\). Here \(\rho,\omega\) are the Dickman and Buchstab functions, respectively; the signed cumulative \(R_\eta([0,w])=\rho(w/\eta)\) includes its atom. The formulae follow from the delay equations (or the convolution exponentials on the actual angular density). We use \(J_\eta\le1/\eta,\ \|R_\eta\|_{\rm TV}\le2\), and the rapid convergence of \(\omega\) to \(e^{-\gamma}\), for instance [Hildebrand–Tenenbaum on differential-difference equations](https://tenenb.perso.math.cnrs.fr/PPP/Diff-diff_eqns.pdf). The bound of Jurkat–Richert (1965, (5.13)) gives \(|\omega(s)-e^{-\gamma}|\le\rho(s-1)/s\); any convergence with all fixed inverse powers at \(s\to\infty\) suffices below.

Open the square into shared/exclusive/untouched colors. For \(f(x+y)f(x+z)\ne0\), \(x+y,x+z\le u\), so the untouched angle \(v-x-y-z\ge c-a>.39\) for sufficiently small \(\eta\). Its positive density \(J_\eta\) may be replaced by \(e^{-\gamma}/\eta\) with factorially small error. The other signs are shared positive, two exclusive negative. The absolute color budgets are \(O(1/\eta)\) for shared, at most \(2\) each for the two signed exclusive measures, and \(|f|\le2a\); thus this replacement error is \(o(a^2/\eta)\) uniformly even when \(a/\eta\) is small. We obtain
\[
 I_{v,\eta}(S_f^2)=\frac{e^{-\gamma}}{\eta}
    \int_{[0,u]}P_\eta(dx)\left[\int f(x+y)R_\eta(dy)\right]^2+o(a^2/\eta).
\]
The inner integral, including its atom, equals
\(2\int_{(u-a-x)_+}^{u-x}\rho(y/\eta)\,dy\).
Setting \(\lambda=a/\eta\le1\), it is factorial-small relative to \(a\) unless \(x\) is within \(\eta^\beta\) of \(u\), for any fixed \(0<\beta<1\). Since \(u\ge\varepsilon_0\), on the latter range the shared density is \(e^{-\gamma}/\eta\) up to factorial error, and its atom is negligible. Extending the changed integration variable to the positive real line incurs the same type of error. Consequently
\[
 I_{v,\eta}(S_f^2)=4e^{-2\gamma}\eta\,\mathcal J(\lambda)+o(a^2/\eta),\qquad
 \mathcal J(\lambda)=\int_0^\infty
       \left(\int_{\max(0,t-\lambda)}^t\rho(s)\,ds\right)^2 dt.
\]
For \(I_{v,\eta}(\mu(h)S_f^2)\) the shared and untouched measures become signed and the exclusive ones positive. The untouched density is factorial-small on the same lower angle bound, and the remaining absolute harmonic masses lose only fixed inverse powers of \(\eta\). It follows that this signed energy is \(o(a^2/\eta)\). In particular the even-rank energy is
\[
 I_{v,\eta}(1_{\mu(h)=1}S_f^2)=2e^{-2\gamma}\eta\mathcal J(\lambda)+o(a^2/\eta).
\]
Imposing the actual largest restriction on the shape of \(h\), namely every label \(\le c\), can only decrease this positive energy.

## 2. Even-rank mass and signed mean with the true largest restriction

The restriction to maximal angle at most \(c\) matters both for mass and for mean. For positive \(w\) denote
\(M_f(w)=I_{w,\eta}(S_f)\), \(P_f(w)=I_{w,\eta}(\mu S_f)\).
Their exact atom-inclusive expressions, from partition into selected and unselected labels, are
\[
 M_f(w)=f(0)J_\eta(w)-f(w)d_\eta(w)
                 -\int f(t)d_\eta(t)J_\eta(w-t)dt,
\]
\[
 P_f(w)=-f(0)d_\eta(w)+f(w)J_\eta(w)
                 -\int f(t)J_\eta(t)d_\eta(w-t)dt .
\]
They are each \(O(a/\eta)\) uniformly since the signed density integrates to at most one. For \(w\le u-a\), the score is zero because \(f\) is constant on the entire nonempty shape. For \(w\ge u+\eta^\beta\), \(f(w)=0\); the remaining total \(w-t\) on the support of \(f\) is \(\ge\eta^\beta\). In \(M_f\) replace its positive density \(J_\eta\) by \(e^{-\gamma}/\eta\), with rapid small error, and use \(\int f\,dR_\eta=2\int_{u-a}^u\rho(t/\eta)dt\), factorial-small relative to \(a\) as \(u\ge\varepsilon_0\). In \(P_f\), the signed residual density is directly factorial-small. This proves \(M_f,P_f=o(a/\eta)\) on that range uniformly in \(a\).

Since \(v<2c\), there is at most one forbidden label \(r_0>c\). For its extraction \(f(t+r_0)=0\) (as \(r_0>u\)), and an even total rank leaves an odd nonempty residual with total \(w=v-r_0\); an empty residual would give total rank one and is excluded. The exact even restricted signed mean is therefore
\[
 \tfrac12(M_f(v)+P_f(v))
    -\int_c^{v-\eta}\tfrac12(M_f(v-r_0)-P_f(v-r_0))\frac{dr_0}{r_0}.
\]
On the two main \(w\)-ranges the just-proved cancellation applies, and the intervening interval has length \(a+\eta^\beta\) where the absolute bound \(O(a/\eta)\) suffices. Also \(v-u=.5-a\ge.49\). Thus the restricted mean is \(o(a/\eta)\) uniformly. The exact even restricted mass is
\[
 \tfrac12(J_\eta(v)-d_\eta(v))-
       \int_c^{v-\eta}\tfrac12(J_\eta(v-r_0)+d_\eta(v-r_0))\frac{dr_0}{r_0}
 =\frac{e^{-\gamma}}{2\eta}
       \bigl(1-\log((1-c)/c)+o(1)\bigr).
\]
For this evaluation replace densities by their limits on \(w\ge\eta^\beta\) and bound the remaining interval by \(O(\eta^\beta/\eta)\); also \(a\le\eta\to0\). All these expressions exclude the rank-zero atom on a strictly positive total; rank one is included by the displayed atom terms.

On the genuine even pool, \(E_+=2(-S_f)_+=|S_f|-S_f\); the odd pool contributes zero. Cauchy on the restricted even mass and energy and the signed mean estimate give the positive angular bound
\[
 I_{v,\eta}(1_{\max\le c}(E)_+)
 \le e^{-3\gamma/2}\sqrt{\mathcal J(\lambda)}
     \sqrt{1-\log((1-c)/c)}+o(\lambda),
\]
uniformly for \(c\in[.4,.5-\varepsilon_0]\). Here \(\mathcal J(\lambda)=O(\lambda^2)\) by Young's inequality; all the errors in the finite-floor energy were relative to \(a^2/\eta\). This establishes the scaling in \(a/\eta\), rather than the earlier no-floor bound of order \(\sqrt{a/\eta}\).

## 3. Uniform endpoint bound

For \(0\le u\le .1\), even \(u\ll\eta\), the same four-color energy upper has untouched residual angle \(>.39\). Its inner Abel integral is at most \(2a\,\rho((u-a-x)_+/\eta)\) for \(x\le u\), zero beyond. The atom contributes at most \(4a^2\) to the outer integral; the continuous density \(\le1/\eta\) contributes at most \(4a^2(a+\eta\int\rho^2)/\eta=O(a^2)\), since \(a\le\eta\). Thus \(I_{v,\eta}(S_f^2)\ll a^2/\eta\). The positive total carrier mass is \(\le1/\eta\); Cauchy gives the whole angular absolute score upper \(O(a/\eta)\) independently of how the half endpoint is approached. Integrating the endpoint \(c\in[.5-\varepsilon_0,.5]\) in the positive arithmetic upper below therefore costs \(O(\varepsilon_0\delta/\eta)M\). Letting \(\varepsilon_0\to0\) absorbs this endpoint uniformly, rather than losing a square root of the tag/floor ratio.

## 4. Actual prime-pair upper via prime distribution and the dimension-one sieve

Fix every **actual** outside factor \(D=ph\), so \(q\) and \(N-Dq\) must both be prime with \(q\asymp X=N/D\gg N^{.4}\). For a compact central radial interval \(I\) of \(q\) of length comparable to \(X L^{-C_0}\), count genuine \(q\)-primes in the interval, sifting \(N-Dq\) at \(z_1=X^{.24}\) with level \(R_1=X^{1/2}L^{-B}\), \(B\) sufficiently large. All genuine second primes exceed this sieve cutoff. A prime \(\ell\nmid ND\) forbids the actual reduced residue \(q\equiv N D^{-1}\bmod\ell\), with local density \(1/(\ell-1)\); primes of \(ND\) forbid no such prime residue, since \(D\) is a target unit and \(q\) exceeds all trial primes. Apply the standard dimension-one upper linear sieve [Iwaniec, Rosser's sieve](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf), \(F(s)=2e^\gamma/s\) for \(1<s\le3\) with \(s=\log R_1/\log z_1\to25/12\). The dimension condition is uniform under omission of the primes of \(ND\). Maximal ordinary weighted Bombieri–Vinogradov at scale \(X\) controls the prime progression errors for **each** fixed \(D\), with arbitrary inverse-log precision because the actual residue is covered by the maximum; the radial interval is a log-short interval, handled by subtracting two prefixes in this maximal estimate.

Mertens' theorem and local factors give \(V(z_1)=(1+o(1))e^{-\gamma}\mathfrak S(N,D)/\log z_1\), where
\(\mathfrak S(N,D)=\mathfrak S(N)\prod_{\ell\mid D}(\ell-1)/(\ell-2)\)
on true target units. Factors at primes larger than \(z_1\) cause only \(O(L/z_1)\) in the local product. All prime factors of \(D\) are of fixed positive power or above the moving native \(e^{\sqrt L}\), so \(\mathfrak S(N,D)=(1+o(1))\mathfrak S(N)\). The upper sieve gives
\[
 \#\{q\in I:\ q,N-Dq\text{ prime}\}
 \le (4+o(1))\mathfrak S(N)\frac{|I|}{(\log X)^2}
                +O_K(XL^{-K}).
\]
Indeed the prime sequence contribution is \((1+o)|I|/\log X\) and the factor \(F(s)V(z_1)=(2+o)\mathfrak S(N)/\log R_1\). The constant 4 here is an upper sieve constant, not a predicted asymptotic constant. Summing the maximal progression error over the actual outside labels costs only native harmonic log powers and radial-bin/score multiplicities: as in the earlier native quadratic note the rank tail beyond a sufficiently large multiple of \(\log L\) is arbitrary-log-small by factorial reciprocal budgets, even with score bound \(O(2^k)\).

The positive angular comparison of [that arithmetic note](fixed-even-native-prime-facing-quadratic-boundary-20261231.md), Section 3, now applies with this constant 4 instead of an unspecified upper-sieve constant. For explicitness, mesh radial intervals and all genuine outside prime angles at a sufficiently fine fixed inverse-log mesh. The score and its positive part are Lipschitz on each fixed rank with bound \(O(k2^k)\) in the angle coordinates. The parity of the fixed pool rank is retained. The actual maximality wall and cut-off walls have only small angular collar mass: fixing all but one angle gives an interval of mesh size (the maximality comparison with the determined \(q\) angle has a nonzero linear coefficient). The native reciprocal PNT on full mesh bins above \(e^{.9\sqrt L}\) is uniform to arbitrary inverse-log accuracy; clipped floor or tag bins can be enlarged at arbitrary-log-small cost. Thus summing positive upper counts converts to the angular integral with \(da/a\), shared pool intensity \(I_{v,\eta}\) and the genuine largest factor \(c\) distinguished. Its extra arithmetic factor is \(dc/c^2\), since the sieve denominator is \((cL)^2\). Radial weights integrate to the original \(\int W\). There is no assumption that the distribution of native primes is exactly the angular model; only a positive upper has been integrated.

Combining the angular positive estimate with this genuine arithmetic upper yields, after the endpoint removal,
\[
 \limsup\frac{\text{actual positive giant contribution}}{M}
 \le 4e^{-3\gamma/2}\int_{\delta/2}^{\delta}
       \sqrt{\mathcal J(a/\eta)}\,\frac{da}{a}
       \int_{.4}^{.5}\frac{\sqrt{1-\log((1-c)/c)}}{c^2}\,dc
      +o(\delta/\eta)
\]
in the indicated nested limits; the uniform endpoint estimate allows the last integral to extend to .5. The native moving case uses the corresponding interval \(a\in[1/\sqrt L,A/\sqrt L]\) and the same factorial rank and mesh control. The rank-two \(h=1\) term, outside the residual intensity comparison, can always be bounded separately by the two-prime upper and weighted tag harmonic \(O(\delta)\); it cannot add an interior giant-large \(c\le.5\) row when the tag is small.

## 5. Certified constants

Young's convolution inequality gives \(\mathcal J(\lambda)\le\lambda^2 I_2\), \(I_2=\int_0^\infty\rho(t)^2dt\). The following directed integer recurrence proves \(I_2<1.45\), without floating point assumptions. With \(G=1000,\ T=10^{12}\), initialize \(\ell_j=u_j=T\) for \(0\le j\le G\); for \(G\le j<3G\) set
\[
 \ell_{j+1}=\ell_j-\lceil u_{j-G}/j\rceil,\qquad
 u_{j+1}=u_j-\lfloor \ell_{j+1-G}/(j+1)\rfloor .
\]
Monotonicity and the Dickman delay derivative give valid lower and upper grid ticks. The integer outputs are \(\ell_{3000}=48100587290,\ u_{3000}=49116088217\), \(\sum_{j<3000}u_j^2=1443161361939500930003483950\). The increasing integration grid and decreasing \(\rho\) bound the integral up to 3 by this sum divided by \(GT^2\). For integers \(k\ge4\), \(k\rho(k)\le\rho(k-1)\), so the tail from 3 is at most \((16/15)\rho(3)^2\). The resulting upper rational is \(21686018671040355969877683250/15000000000000000000000000000<1.45\).

For the \(c\)-integral, \(\log((1-c)/c)\ge2(1-2c)\) by the first term of the atanh series. Therefore Cauchy gives
\[
 \int_{.4}^{.5}\frac{\sqrt{1-\log((1-c)/c)}}{c^2}dc
 \le [\tfrac12(4\log(5/4)-\tfrac12)]^{1/2}<.444.
\]
The elementary bounds \(H_{100}>5.1873\), \(\log101<4.6152\) give \(\gamma>.57\), hence \(e^{-3\gamma/2}<.426\) (e.g. the degree-five exponential lower at .855 suffices). The certified coefficient is at most \(2(.426)\sqrt{1.45}(.444)<.456\) on the window \([\delta/2,\delta]\); the native interval gives \(4(.426)\sqrt{1.45}(.444)(1-1/A)<.912(1-1/A)\).

A small further improvement at large \(a/\eta\): put \(C_\rho(r)=\int_0^\infty\rho(x)\rho(x+r)dx\). Then \(\mathcal J(\lambda)=2\int_0^\lambda(\lambda-r)C_\rho(r)dr\). For \(0\le r\le1\), the identity \(2(I_2-C_\rho(r))=\int_0^r\rho^2+\int_0^\infty(\rho(x)-\rho(x+r))^2dx\ge r\) implies \(\mathcal J(\lambda)\le\lambda^2(I_2-\lambda/6)\). Concavity of the square root in the remaining window integral gives the coefficient bound \(2(.426)(.444)(\delta/\eta)\sqrt{1.45-(\delta/\eta)/8}\), in particular \(<.436\) at equal floors.

These are positive whole-row estimates under the real opposite-prime count. To use them in a full Goldbach lower budget one must rebuild the signed complementary banks on the same retained rows; the existing literal short-occurrence credits cannot simply be subtracted again. Other sectors and the remaining true joint parity are unresolved. No proof of strong Goldbach is claimed.

## 6. Direct literal giant collar upper compatible with the original short-divisor comparison

The finite-floor calculation can also be used directly for the true complementary **literal** collar, which is more useful for combining with the earlier matched short-divisor payment. Keep the separated floors and tag window as above, the literal lower cutoff \(N^\alpha\), \(\alpha=.5-w\), \(w\to0\) with \(w\gg\eta\) (so eventually \(w_n=.5-\alpha L/\log n\ge a\)). Now \(q\) is a genuine macro label of a nonzero literal half-divisor occurrence, with \(.4\le c=\log_n q\le.5\), not necessarily the physical largest prime of \(n\). Each occurrence has at most one such label. Write \(n=pqh\) as before. The actual macro's collar subtotal on the row is
\[
 C_q(n)=-S_F(h),\qquad F(t)=g_a(c+t)1_{c+t>\alpha L/\log n}.
\]
If \(t_0=u-w_n\ge0\), with \(u=.5-c\), then \(F(t)=f(t)-2a\,1_{t\le t_0}\); otherwise the subtracted term is absent. This is the exact sharp lower step. We prove a bound on the positive part of this **assembled macro occurrence subtotal**, not on arbitrary positive divisor terms separately.

On \(u\ge\varepsilon_0\), \(t_0\ge\varepsilon_0/2\) eventually, and the same four-color expansion as Section 1 uses untouched residual angle at least .39. The inner signed Abel integral for \(F\) is \(B_1(x)-B_2(x)\), where
\[
 B_1(x)=2\int_{(u-a-x)_+}^{u-x}\rho(t/\eta)\,dt\quad(x\le u),\qquad
 B_2(x)=2a\rho((t_0-x)/\eta)\,1_{x\le t_0}
\]
and each is nonnegative (the first is zero for \(x>u\)). Their square is at most \(B_1^2+B_2^2\). In the first energy term the shared measure is concentrated near \(u\) as before; in the second it is concentrated near \(t_0\) in the same sense, with squared integral \(4a^2\eta I_2\). Replacing both relevant positive harmonic densities by \(e^{-\gamma}/\eta\) produces only rapid error relative to \(a^2/\eta\), since both centers are bounded away from zero. We get
\[
 I_{v,\eta}(S_F^2)\le4e^{-2\gamma}\eta
                [\mathcal J(\lambda)+\lambda^2 I_2]+o(a^2/\eta).
\]
The signed mean is negligible here without a largest restriction: use the atom-inclusive \(M_F(v)\) calculation as in Section 2 and the integral
\(\int F\,dR_\eta=2\int_{u-a}^u\rho(t/\eta)dt-2a\rho(t_0/\eta)\), both factorial-small relative to \(a\) for the interior centers. The total shape mass is \(J_\eta(v)=(e^{-\gamma}+o(1))/\eta\). Thus
\[
 I_{v,\eta}((-S_F)_+)
   =\tfrac12(I_{v,\eta}|S_F|-I_{v,\eta}S_F)
   \le e^{-3\gamma/2}\sqrt{\mathcal J(\lambda)+\lambda^2 I_2}+o(\lambda).
\]
For \(u<\varepsilon_0\), both inner integrals have at most \(2a\) magnitude at their possible atoms and continuous squared integrals \(O(a^2\eta)\) by the same Dickman mass bound; this gives a uniform \(O(a^2/\eta)\) energy and \(O(a/\eta)\) absolute-score upper, including when the step is absent. The endpoint integrated contribution is \(O(\varepsilon_0\delta/\eta)M\).

Use the same actual coefficient 4 from the prime-sequence upper sieve in Section 4, with \(q\) now the designated macro occurrence label and not required to be maximal. It is still of power scale \(N^{.4}\) or larger. The angular comparison for the sharp step is legitimate: a step wall \(c+\log_n D'=\alpha L/\log n\) depends on the tag and the complementary pool to \(D'\). If the complement is empty then its left side is \(1-a>.5\), outside the wall. Otherwise fixing all but one complementary angle confines that variable to a mesh-width collar of the wall; there are at most exponentially many subset walls in the bounded log rank, absorbed by the same arbitrarily fine log mesh and factorial rank bounds. This accounts for the jump rather than applying unsupported Lipschitz estimates to it. The arithmetic positive upper sums over genuine macro labels, and uniquely counts their attached literal terms.

Since \(\int_{.4}^{.5}dc/c^2=.5\), \(\mathcal J(\lambda)\le I_2\lambda^2\), and \(\int_{\delta/2}^{\delta}(a/\eta)\,da/a=\delta/(2\eta)\), the resulting actual bound is
\[
 \frac1M\sum_{n,q\ \mathrm{as\ above}}W(n/N)P(N-n)(C_q(n))_+
 \le \left(e^{-3\gamma/2}\sqrt{2I_2}+o(1)\right)\frac{\delta}{\eta}
 <(.726+o(1))\frac{\delta}{\eta}.
\]
With the refinement \(\mathcal J(\lambda)\le\lambda^2(I_2-\lambda/6)\), Jensen on the fixed tag window at \(\delta=\eta\) gives the smaller bound \(<.710 M\). For the native small-tag interval of Section 5, the direct literal collar bound is \(<(1.452+o(1))(1-1/A)M\). These follow from the same verified constants. Unlike the whole-row estimate, this section prices the **literal giant macro part of the complementary collar** itself, so it can be combined with already matched short-interior cancellation as disjoint occurrence pieces, if all other selectors and floors are kept identical. The whole-row .456 result is separate and not another credit. There still remain non-giant or other unpriced selectors and the full sign problem at a fixed target; this bound does not complete Goldbach.

## 7. Smoothing the artificial collar boundary further lowers the compatible upper

The step at the artificial lower comparison boundary, not the hard score itself, can be smoothed. This is a legal change only if the matching short-interior comparison is averaged with the same cutoff. Take a monotone \(C_N(t)\) which is zero below the lower numerical angle \(\alpha_0=.5-(2s+2)\eta\) and one above \(\alpha_1=.5-(s+2)\eta\) (express numerical angles in true angular coordinates with the factor \(L/\log n\)), where \(s=C_A\log(1/\eta)\). Its transition width is \(\ell\asymp s\eta\); choose nonnegative derivative of total mass one, bounded by \(O(1/\ell)\) with squared \(L^2\) norm \(O(1/\ell)\). The matching short weight is \(1-C_N\). These two weights are exactly an average over sharp cut choices \(\alpha\in[\alpha_0,\alpha_1]\) against a positive probability measure independent of the row. Thus any earlier sharp-cut comparison uniform on that parameter strip transfers by integration; ordinary short-divisor BV cancellation has the same strict margin because \(s\eta\) is smaller than \(.5-\alpha-\delta\) there. The smoothing does not license transferring a previously nonuniform selected-bank estimate without checking its particular margin.

For the direct literal macro subtotal take \(F(t)=g_a(c+t) C_N(c+t)\), suppressing the harmless radial rescaling of \(C_N\). Since the transition is wholly in the plateau below the hard ramp, its derivative is the negative upper ramp derivative of \(f\), plus \(2aC'_N(c+t)\). After signed Abel integration the two nonnegative parts again appear as \(B_1-B_2\), with
\[
 B_2(x)=2a\int_0^\infty C'_N(c+x+y)\rho(y/\eta)\,dy.
\]
Then \((B_1-B_2)^2\le B_1^2+B_2^2\). Young's inequality implies \(\int B_2(x)^2dx\ll a^2\eta^2/\ell\); the two positive densities in the four-color calculation cost \(O(1/\eta^2)\), so this transition adds only \(O(a^2/\ell)=o(a^2/\eta)\) to the energy. Its possible outer atom is factorial-small relative to \(a^2\) for the interior \(u\ge\varepsilon_0\), as the transition lies near \(u\) with \(\ell,w\to0\). On the endpoint it is uniformly \(O(a^2)\) using \(\|C'_N\|_\infty\ll1/\ell\) and the Dickman integral mass; the earlier \(O(a/\eta)\) absolute angular endpoint upper remains true. The signed mean cancellation holds as in Section 6 because the two derivative supports are away from zero for a fixed interior gap. Consequently the leading full (not even-filtered) energy upper is just \(4e^{-2\gamma}\eta\mathcal J(\lambda)+o(a^2/\eta)\). The actual positive macro subtotal now costs at most
\[
 \frac1M\sum_{n,q}W(n/N)P(N-n)(C_q^{\rm smooth}(n))_+
 \le (e^{-3\gamma/2}\sqrt{I_2}+o(1))\delta/\eta
 <(.514+o(1))\delta/\eta .
\]
At \(\delta/\eta=1\) the Jensen refinement in Section 5 makes this \(<.491 M\); for a native tag interval as above it is \(<(1.028+o(1))(1-1/A)M\), using a transition width \(T\eta\) with sufficiently large \(T\) (and the corresponding matching uniform short comparison). The smooth boundary cost vanishes as \(s\to\infty\), or is \(O(1/T)\) in energy if \(T\) is held large. These are alternative compatible collar bounds replacing the .726 sharp-step budget, not additive to it. No positive lower for all rows or proof of the conjecture follows.
