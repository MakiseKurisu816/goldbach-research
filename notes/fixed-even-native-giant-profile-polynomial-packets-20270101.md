# Polynomial smooth rational packets on the actual native giant-box medium profiles

GPT and ZL · 1 January 2027. Extend [the native full-sign multiplicative and rational packet analysis](fixed-even-giant-box-multiplicative-spectrum-and-rational-packets-20270101.md) and [the finite-floor prime-facing smooth packet](fixed-even-quadratic-parity-polynomial-smooth-packet-20270101.md). The native floor \(z=e^{\sqrt L}\), \(L=\log N\), cannot directly be inserted into the fixed-rank Gallagher estimate. The following keeps the true short numerical labels and complete medium profile fixed **before** applying that estimate to the finite-rank residual primes.

Keep actual giant-box rows \(n=jr,\ m=ks=N-n\), with true native rough squarefree target-unit rows, compact central smooth \(V_i\), the same fixed angular \(v_i\) supported in \((.86,.89)\). Fix sufficiently small \(\delta>0\), and let \(d,e\) be the actual products of all primes in \((z,N^\delta]\) dividing \(r,s\), respectively. Retain only the actual complete profiles with \(de\le N^{.03}\). This is a physical restriction and does not assign fictitious profiles. The outside numerical products \(D=jd,\ E=ke\) are rough squarefree target units, coprime, and \(\le N^{.18}\). Allow any joint bounded numerical multiplier \(m_N(j,k,d,e)\), \(|m_N|\le1\), independent of the remaining prime identities. For each specified profile define the actual arm measure
\[
 f_{j,d}(n)=\mu(n)1_{D\mid n,\ P^-(n/D)>N^\delta,\ n/D\ {\rm sf},\ (n/D,DN)=1}
          V_1(n/N)v_1(1-\log j/\log n)
\]
and the reflected analogue \(g_{k,e}(m)\). The restriction on \(D,E\) and definition of the residual primes recover the exact physical sign and complete medium profile on a reflected occurrence. 

Let \(Q=\lfloor N^\kappa\rfloor,\ 1\le R\le Q\), with sufficiently small fixed \(\kappa>0\) depending on \(\delta\). Use exactly the common smooth rational packet multiplier \(\mathcal W_{Q,R}\) of the preceding finite-floor note, and define the actual **masked packet**
\[
 \mathcal C=\sum_{j,k,d,e}m_N(j,k,d,e)
 \int_{\mathbb R/\mathbb Z}\mathcal W_{Q,R}(\alpha)
   \widehat f_{j,d}(\alpha)\widehat g_{k,e}(\alpha)e(-N\alpha)d\alpha ,
\]
summing only the compatible labels above. The exact complementary multiplier is \(1-\mathcal W_{Q,R}\) for each pair. A joint numerical mask is not presumed to factor into two Fourier transforms.

**Proposition.** With the possible exceptional primitive character \(\chi_*\) of conductor \(f\le Q\) and real zero \(\sigma\) as in [Montgomery–Vaughan, Lemmas 4.1 and 4.3](https://matwbn.icm.edu.pl/ksiazki/aa/aa27/aa27126.pdf#page=3), there is an explicit exceptional-exceptional continuum term \(\mathcal C_{EE}\) such that
\[
 \frac{|\mathcal C-\mathcal C_{EE}|}{\mathfrak S(N)N}
 \ll \delta^2\rho(.80/\delta-1)^2+C_\delta e^{-c\delta/\kappa}+o_{\delta,\kappa}(1).
\]
The constants depend on the fixed radial/angle multipliers and smooth packet shape. Here \(\rho\) is the Dickman function. If there is no exception, \(\mathcal C_{EE}=0\). In all cases
\[
 \frac{|\mathcal C_{EE}|}{\mathfrak S(N)N}
 \ll \prod_{\substack{p\mid f,\ p\nmid N\\p\ {\rm odd}}}(p-2)^{-1}.
\]
For any fixed small \(\delta\), taking \(\kappa\) sufficiently small allows the nonexceptional normalized error to be made arbitrarily small down to the displayed factorial term. This proves a polynomial-denominator, polynomial-width packet estimate on these actual native profiles, not an estimate of the complementary integral.

## 1. Primitive slot estimates on the true residuals

For each fixed \(D,E\), the free residual factors above \(N^\delta\) have bounded rank. Split physical bins of length \(H=N/R\). When fixing all but a single residual prime (product \(U\) of its other labels), a bin prefix on the left restricts the free prime to length at most \(H/(DU)\), with scale \(\asymp N/(DU)\gg N^\delta\) if nonempty. Thus \(\kappa<\min(\delta c_4/4,\delta/20,1/4)\) suffices for Montgomery–Vaughan's maximum short-prime discrepancy estimate on every slot. The finite-rank expansion/telescoping proof from the preceding finite-floor note applies uniformly. Its harmonic budgets for residual outside slots are \(O_\delta(1)\). Relax repeated large residual primes and contacts with \(DN\) only during the tuple replacement: the actual bad residual integer count is \(O((N/D)N^{-\delta+o(1)}+\sqrt{N/D})\), since a repeated prime exceeds \(N^\delta\) and \(DN\) has boundedly many primes at that floor. With bounded-rank multiplicity and at most \(Q^2\) primitive characters the error is \(o(H/(DL))\). Continuous diagonals have zero measure. The resulting primitive error-prefix sum on the left is
\[
 O_\delta\bigl(H/(DL)e^{-c\delta/\kappa}\bigr)+o(H/(DL)),
\]
and similarly on the right with \(E\). The total ordinary-plus-exceptional prefix mass is \(O_\delta(H/(DL))\).

On the central range the residual total angle \(w=\log(n/D)/L\) is at least .80. Its ordinary signed continuum density in \(n\) is
\[
 -\frac{\mu(D)}{DL}\frac{\rho(w/\delta-1)}{w}
                       V_1(n/N)v_1(1-\log j/\log n)\,dn .
\]
The exceptional density is
\[
 \frac{\mu(D)}{DL}J_\delta(w)(n/D)^{\sigma-1}
                        V_1(n/N)v_1(1-\log j/\log n)\,dn ,
 \qquad J_\delta(w)=\omega(w/\delta)/\delta,
\]
where \(\omega\) is Buchstab's function. Both follow from the true prime-slot expansion: the sign-weighted reciprocal-angle convolution has derivative \(-\rho(w/\delta-1)/w\); the exceptional density contributes a minus sign on every prime slot, exactly canceling the residual Möbius sign, leaving the positive reciprocal-angle convolution \(J_\delta\). The outside \(\mu(D)\) remains and no \(\chi_*\) value is assigned to a real continuum variable. Both formulae have their own actual outside weights. In particular the first density is factorial-small divided by \(DL\), while the second has absolute size \(O(1/(\delta DL))\). The atom of the empty residual is absent on this central support.

## 2. Uniform rational pair coefficient despite outside nonunit factors

The outside \(D,E\) may share primes with a rational denominator \(q\). Put \(q_D=q/(D,q)\) and \(q_E=q/(E,q)\). The true exponential of \(aD u/q\) is expanded on units modulo \(q_D\); its induced character phases include the numerical factor \(\chi(D/(D,q))\). The corresponding right expansion uses \(q_E,E/(E,q)\). All residual primes exceed \(N^\delta>Q\), so the induced twists on residuals depend on their primitive character alone, and these numerical factors have modulus one. 

For each fixed primitive pair, sum the numerator against \(e(-Na/q)\) and then sum over \(q\le Q\) with their exact induced Gauss factors divided by \(\varphi(q_D)\varphi(q_E)\). The absolute sum over \(q\) is still \(O(\mathfrak S(N))\), uniformly in the compatible \(D,E\). At a prime \(p\nmid DE\) this is the local calculation in the finite-floor note. At a prime \(p\mid D\) we have \(p\nmid E,N\), \(p>z\), and \(D\) is squarefree. For \(q\) of local exponent \(a\ge1\) the effective exponents are \(a-1,a\). Let the local primitive exponents be \(u,v\).
* If both vanish, only exponent \(a=1\) can contribute besides exponent 0, giving local magnitudes \(1/(p-1)\) and 1.
* If \(v>0\), nonvanishing requires \(a=v\). For \(u>0\), \(u=a-1\); for \(u=0\), \(a=1\) or \(2\). The product character has full conductor \(p^a\), so the numerator sum at the unit target has magnitude \(p^{a/2}\). For \(a=1\) the bound is \(p/(p-1)\); for \(a=2,u=0\) it is \(p/(p-1)^2\); for \(a\ge2,u=a-1>0\) it is \(p^{(1-a)/2}(1-1/p)^{-2}\le1\) for the sufficiently large \(p\).
* If \(u>0,v=0\), no term survives.

This gives local absolute sum at most \(p/(p-1)\), and symmetrically for \(p\mid E\). Its extra ratio to the ordinary off-target singular factor is at most \((p-1)/(p-2)\). The product of these extra ratios is \(1+o(1)\) uniformly, because every such prime exceeds \(z\) and \(\sum_{p\mid DE}1/p\ll L/z\). All other arithmetic factors retain the earlier uniform Euler bounds. Thus the rational-pair estimate holds without assuming \(D,E\) are units modulo \(q\).

## 3. Smooth kernel and sum over actual profiles

For a fixed outside pair, apply double Stieltjes on the physical bins to the common kernel \(H^{-1}\widehat\xi((N-n-m)/H)\). Sum over primitive characters inside each edge/area integral as before, using the just-proved uniform arithmetic estimate and Section 1. Since the Schwarz kernel and scaled derivatives decay in the bin sum \(j+k-R\), its weighted bin-pair count is \(O(R)\). Every term involving a discrepancy has absolute value bounded by
\[
 \ll_\delta \mathfrak S(N)N/(DE L^2)\,e^{-c\delta/\kappa}+o(\mathfrak S(N)N/(DE L^2)).
\]
The principal-principal product is at most the same prefactor times \(O(\rho(.80/\delta-1)^2)\); no decay of the individual angular Fourier transforms is needed, because the physical kernel has bounded absolute \(m\)-integral and \(n\) is in a central interval of length \(O(N)\).

The true outside harmonic budgets satisfy
\[
 \sum_{j,d}1/(jd)\ll
 (\sqrt L)(\delta\sqrt L)=\delta L
\]
uniformly at fixed \(\delta\), and likewise on the right. For the former short-label sum use the native elementary rough sieve/partial summation from the unsigned giant-box comparison. For the latter medium-product sum use the Euler product \(\prod_{z<p\le N^\delta}(1+1/p)\ll\delta\sqrt L\), dropping the cap to upper bound it. These bounds hold separately for every numerical mask in absolute value; there is no model assumption for the distribution of the labels. Summing the discrepancy and principal estimates now yields the first two terms of the proposition on the true native scale \(\mathfrak S(N)N\). 

## 4. Exceptional terms

If \((f,DE)>1\), both exceptional modes cannot coexist: at such a prime the effective moduli exponents differ by one, so both nonzero Gauss sums cannot induce the same positive conductor exponent. Otherwise \(q=fm\), \(m\) squarefree coprime to \(f\); write \(g_D=(D,m)\), \(g_E=(E,m)\). The induced exceptional Gauss and outside phases multiply on the left to \(\tau_f(\chi_*)\mu(m/g_D)\chi_*(mD)\), and similarly with \(E\). Their product includes \(\mu(g_Dg_E)\), which reverses the negative off-target Ramanujan factor at primes dividing \(DE\). The resulting exact EE coefficient for this outside pair is
\[
 A_{EE}^{D,E}=\chi_*(-1)\chi_*(DE)
    \frac{f c_f(N)}{\varphi(f)^2}
    S_f^{DE}(N,Q/f),\qquad
 S_f^{DE}(N,U)=\sum_{\substack{m\le U\\(m,f)=1}}\mu(m)^2\prod_{p\mid m}a_p,
\]
where \(a_p=1/(p-1)\) if \(p\mid DE\) and \(a_p=c_p(N)/(p-1)^2\) otherwise. The sum is positive when \(U\ge1\) by the same truncated unit-term versus negative Euler tail argument as before (all negative primes odd). The extra factors \(p\mid DE\) change the usual Euler absolute comparison by \(1+o(1)\). Hence \(|A_{EE}^{D,E}|/\mathfrak S(N)\ll\prod_{p\mid f,p\nmid N,p\ {\rm odd}}1/(p-2)\). Multiplying the two residual exceptional densities and integrating the common smooth kernel, then summing the outside harmonic weights, gives the claimed EE bound, since each density incurs at most \(1/\delta\) and the outside budgets supply \(\delta^2\). This defines \(\mathcal C_{EE}\) explicitly with the original numerical mask. Its sign in general depends on this mask and the outside \(\mu(D)\mu(E)\chi_*(DE)\); no independence is asserted.

For \((f,DE)=1\), the principal-left, exceptional-right coefficient is
\[
 \frac{\mu(f)f\chi_*(NE)}{\varphi(f)^2}S_f^{DE}(N,Q/f),
\]
and the other cross coefficient interchanges \(D,E\). This follows by the same Gauss factors with the twisted numerator Gauss instead of \(c_f\); the \(\chi_*(-1)\) from the reflection cancels that from \(\tau_f^2\). Relative to \(\mathfrak S(N)\) these are \(o(1)\) since \(f/\varphi(f)^2\to0\) along any possible exceptional sequence. For outside contacts \((f,DE)>1\), use the uniform pair estimate of Section 2. Such contacts are negligible after the actual outside harmonic summation: forcing a prime \(p\mid f,\ p>z\) into \(j\) or \(d\) costs a factor \(O(1/p)\) in the unconstrained reciprocal upper, and \(\sum_{p\mid f,p>z}1/p\ll L/z\). The same holds on the other arm. Thus both cross terms as a whole cost \(o_{\delta,\kappa}(\mathfrak S(N)N)\), completing the proposition.

All real input signals and even real packet shapes give real cell integrals. Taking the numerical mask to be the sign of each cell's actual packet minus its EE term shows that the first bound is a **signed total variation bound** over the full compatible capped numerical profile cells and both true short labels, not merely a cancellation after averaging all profiles.

The result does not address omitted complete profiles beyond the specified physical cap, the possibility of a conductor almost entirely dividing the target, or the complementary weighted minor arcs. It extends actual native rational-sector control but does not establish strong Goldbach.
