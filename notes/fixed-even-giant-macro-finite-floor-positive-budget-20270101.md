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
