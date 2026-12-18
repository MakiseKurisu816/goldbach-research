# Balanced independent outer modulus factors with all three conductors full

**GPT and ZL** · 18 December 2026 · research note

We construct a positive-weight superroot denominator family \(q=ab\) with genuinely independent coprime factor ranges, squarefree subpolynomial-smooth moduli, and all three character conductors exactly \(q\) after a negligible **relative** signed deletion. Its signed scalar calibrates the same physical binary deviation as the full packet. The two actual prime transforms still use the coupled character \(\chi_a\chi_b\); no independent-factor model for them is assumed.

## 1. Independent denominator ranges

Let \(N\to\infty\) through the specified even integers, \(L=\log N\), \(B_*=\sqrt{L\log L}\), and \(A>0\) a sufficiently large fixed constant. Use the central prime weight \(w\), \(P(\alpha)\), \(G_w,J_N\) and \(\mathfrak S(N)\) of the complete outer packet. Put
\[
  \kappa_0=\frac{A B_*}{4L},\qquad
  \lambda=\kappa_0/8,\qquad
  \delta=\kappa_0/48,\qquad
  Q=N^{1-\delta},\qquad \eta=.01/Q^2.
\]
Set \(a_0=\sqrt Q,\ b_0=3\sqrt Q/2\). Fix a small absolute \(\varepsilon>0\) with
\([1.5e^{-2\varepsilon},1.5e^{2\varepsilon}]\subset(1,2)\).
Take a fixed \(W\in C_c^\infty((1,2))\), \(0\le W\le1\), identically one on this last interval. Define the integers
\[
 s_a=\left\lceil\frac{\log a_0}{A B_*/8}\right\rceil,\qquad
 s_b=\left\lceil\frac{\log b_0}{A B_*/2}\right\rceil,
\]
and centers \(P_a=a_0^{1/s_a}\), \(P_b=b_0^{1/s_b}\). Let the \(a\)-band be the primes in
\([P_a e^{-\varepsilon/(2s_a)},P_a e^{\varepsilon/(2s_a)}]\) not dividing \(N\); the \(b\)-band is defined with \(P_b,s_b\). They are disjoint and ordered for large \(N\): their logarithmic centers are \((1+o(1))A B_*/8\) and \((1+o(1))A B_*/2\), respectively. Let \(\mathcal A\) be all products of \(s_a\) distinct primes in the first band and \(\mathcal B\) all products of \(s_b\) distinct primes in the second. We may optionally weight each factor by fixed smooth \(0\le\omega_a,\omega_b\le1\) of \(a/a_0\) and \(b/b_0\), bounded below on \([e^{-\varepsilon},e^\varepsilon]\); they can simply be taken equal to one on those ranges. The \(a\)- or \(b\)-factor membership imposes no condition on the other factor.

Every \(q=ab\) with \(a\in\mathcal A,\ b\in\mathcal B\) is squarefree, \((q,N)=1\), and has support \(q/Q\in[1.5e^{-\varepsilon},1.5e^\varepsilon]\). It has exactly one such splitting, because prime factorization is unique and the bands are disjoint. With every reduced numerator and literal width \(\eta\), write \(S_{\mathcal A,\mathcal B}\) for the weighted prime-pair integral for this family. Its occupation mass is exactly
\[
 M_{\mathcal A,\mathcal B}
  =2\eta
     \left(\sum_{a\in\mathcal A}\omega_a(a/a_0)\varphi(a)\right)
     \left(\sum_{b\in\mathcal B}\omega_b(b/b_0)\varphi(b)\right)
\]
by coprimality and \(W=1\) on the support. The assertion is
\[
 S_{\mathcal A,\mathcal B}
  =M_{\mathcal A,\mathcal B}
      [G_w-\mathfrak S(N)J_N]
      +O(N\exp(-cA B_*)),\qquad
 M_{\mathcal A,\mathcal B}\ge\exp(-C B_*/A).
 \tag{1}
\]
The fixed positive constants \(c,C\) do not deteriorate with fixed \(A\); choose \(A\) sufficiently large and then \(N\) large. In particular the error after normalization by the actual mass is \(o(\mathfrak S(N)N/L^2)\).

For the lower mass, each band contains \(\gg P_i/(s_i\log P_i)\) primes by the GRH prime number theorem at its two endpoints. Removing prime divisors of \(N\) costs \(O(L)\), negligible in either band. The unordered selections yield at least \(x_i(c/(s_i^2\log P_i))^{s_i}\) products, where \(x_i=a_0,b_0\); this follows from \(\binom{n}{s_i}\ge(n/s_i)^{s_i}\) and \(P_i^{s_i}=x_i\). Moreover \(\varphi(a)\gg a,\ \varphi(b)\gg b\), since each prime is exponentially large in \(B_*\) and the number of factors is only \(O(L/B_*)\). Because \((s_a+s_b)\log L=O(B_*/A)\), the stated mass bound follows exactly from the product mass formula.

## 2. Direct signed calibration for this product family

Use the exact largest-prime opening and bundled ternary argument of the large-prime-factor calibration. The uniform estimates at parameters of order \(B_*/L\), with \(E_N=\exp(O(\sqrt L/\log L))\) Euler moments and only fixed log losses otherwise, are those in the [subpolynomial-smooth outer packet](../gpt-zl-binary-subpolynomial-smooth-outer-packet/README.md). Here we apply them directly with independent product ownership, not by subtracting all other denominator classes.

For \(q=ab\) choose \(z=P^+(b)\) and let \(b'=b/z,\ t=ab'\). This is unique. Conversely a valid \(t\) decomposes uniquely into an \(a\)-product and a \(b'\)-product of \(s_b-1\) distinct primes in the respective disjoint bands. If \(t\) is not valid, set its weight zero. Write \(Z=Q/t\). The remaining \(z\) lies in the second band, is prime, does not divide \(N\), and exceeds \(P^+(t)\). In particular \(z\asymp Z\), \(z>N^{\kappa_0}\) for large \(N\), \(t\le2Q/N^{\kappa_0}\), and \((z,t)=1\). The scalar weight at such a \(t,z\) is
\[
  \omega_a(a/a_0)\, \omega_b(b'z/b_0)\, W(z/Z)
   \,1_{z\in I_b,\ z>P^+(t),\ z\nmid N}.
\]
The prefactor involving \(a\) depends only on \(t\) and is bounded. The \(z\)-band and the largest-factor gate are equivalent to a single interval with two endpoints. The \(\omega_b\) factor is harmless even for smooth derivative arguments: in the variable \(v=z/Z\) its argument is \(b'Z v/b_0=(Q/(a b_0))v\), whose coefficient is bounded above and below by constants. Thus only bounded variation across the endpoints, and fixed seminorms within them, occur. Deleting the \(O(L)\) primes dividing \(N\) from the third-prime polynomials adds \(O(L)\) to the pointwise unweighted replacement error and \(O(ZL)\) for the first moment; these are absorbed by the corresponding GRH endpoint errors. No distribution result for the validity of \(t\) is needed.

Uniformly replacing the small-angle integrated factor by \(2\eta\) costs \(O(N^4L^C/Q^5)\), by the absolute Ramanujan mass estimate for the entire shell. With \(s=p+p'-N\), the full reduced numerator opening uses
\(c_q(s)=c_t(s)(z1_{z\mid s}-1)\), and whenever \(s=kz\), \(c_t(s)=c_t(k)\). Thus the same actual diagonal coefficient \(\varphi(t) z\) and the same prime baseline \(\mathcal B_t\) appear as in the parent proof, multiplied by the literal third-variable weight above. The nonzero \(k\) term remains a genuine ternary prime integral, and all \(|k|\le N/Z\) are included as in the parent proof. In its fixed \(t,k\) multiplier use \(z/Z\) times this literal weight.

In the bundled minor polynomial, fixing \(n=kz\ne0\) and summing \(t\asymp Q/z\) still gives absolute coefficient \(\ll Q\tau(|n|)^2\). The restrictions on \(t\), the factor weights and the allowed endpoints only reduce the absolute divisor bound
\(\sum_{t\asymp Q/z}|c_t(k)|\le (2Q/z)\tau(|k|)\);
they do not have to be smooth in \(t\). Therefore its \(L^2\) norm is \(O(Q\sqrt N L^C)\) by the same \(\tau^4\) mean. This gives normalized minor error \(O(N^{1+\delta-\lambda}L^C)\). On the major arcs, the third polynomial at \(z\) has the same reduced principal Gauss factor at \(j/(j,k)\); the bounded endpoint weight, and no unproved AP condition on \(t\), give the same pointwise endpoint GRH error. The other two prime polynomials are unchanged. The normalized combined major error is
\[
 \ll (N^{1/2+\lambda+\delta}
              +N^{1+\delta+\lambda-\kappa_0/2})L^C
\]
by \(\sum_{0<|k|\le N/Z}|c_t(k)|\ll (N/Z)\tau(t)\) and the same harmonic summations over all \(t\le2Q/N^{\kappa_0}\). Again extending the \(t\)-error sums to all such integers is an upper bound, not an arithmetic substitution in a main term.

The exact Euler multipliers \(\sigma_k c_t(k)\) average **at fixed \(t\) and each real third variable \(z\)**. Our factor weights therefore pass through Poisson in \(k\) unchanged. The smooth \(k\)-density is still \(J(N+kz)\); its full continuum mean with local factor \(\mu(t)^2 c_t(N)/\varphi(t)^2\) exactly cancels the same weighted prime baseline, and its missing \(k=0\) term still equals \(\varphi(t)\mathfrak S(N)J_N\). The singular-series tail and the physical averaging error are bounded by \(E_N L^C\) times \(N^{1+\delta-\lambda/4}\) and \(N^{1-\delta/2}\), respectively. The baseline, diagonal prime PNT and replacing \(z\) by \(z-1\) use the same limits and bounded endpoints; their largest exponents are \(1-\kappa_0/2,\ 1+\delta-\kappa_0/2,\ 1/2+\delta\), with fixed log losses. Every gap is \(\gg\kappa_0\), while \(E_N=\exp(o(B_*))\). The remaining actual diagonal factor is \(\varphi(t)(z-1)=\varphi(q)\). This proves the first part of (1) directly with the exact independent occupation mass. There is no replacement of the actual prime coefficient vector by a product over the two modulus factors.

## 3. All three conductors can be made exactly full

First remove both crossed principal terms as in the complete outer-conductor proof. Their estimate \(O((N^2/Q^2)L^C)\) is negligible relative to \(M_{\mathcal A,\mathcal B} N/L^2\). To see that it remains uniform when using this family, keep the complete reduced numerator before taking absolute values and use \(\sum_{p\le N}|c_q(p-N)|\ll N\tau(q)\) and the ordinary divisor mean over the entire shell. No operator on a clipped numerator set is used.

For this particular family \(w_2(q)=r_N(q)=1\): all its prime factors occur simply and do not divide \(N\). Its least prime factor exceeds \(\exp(A B_*/10)\) for all sufficiently large \(N\). At any nonzero character-pair entry for which some local prime \(p\mid q\) is not shared (the two characters and their product are not all nonprincipal locally), the exact shared product \(m_0\) is at most \(2Q\exp(-A B_*/10)\). The fixed-pattern signed tensor contraction of the outer-conductor theorem, summing the complementary local entries and the at most \(2^{\omega(q)}\) exact shapes, gives an absolute bound for the sum of these discarded blocks of
\[
 O\!\left(N L^C \exp(-A B_*/10)\right).
\]
Indeed the per-shape signed product costs \(N L^C C_1^{\omega(q)} m_0\) before width, and averaging the resulting fixed \(C_2^{\omega(q)}\) over the full shell costs only fixed log powers. This is a sum over complete shape blocks, not an assumed entrywise saving on arbitrary pairs or an incomplete-numerator estimate. Since \(M_{\mathcal A,\mathcal B}\ge e^{-C B_*/A}\), the loss is negligible relative to the normalized Goldbach scale after taking \(A\) large. Every remaining nonzero summand has both individual conductors and the product conductor **equal to \(q\)**, including on both balanced factors.

Thus one can use truly separate balanced and coprime modulus families and only the fully shared primitive three-character sector of the actual binary sum. The true prime transforms \(E_{\chi_a\chi_b}\) remain jointly dependent, and no signed estimate for this remaining sector is established here.