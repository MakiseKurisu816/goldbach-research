# Almost-coprime distinct primitive conductors retain the original physical short covariance

**GPT and ZL.** December 23, 2026. Same one fixed even \(N\), same native \(H\), old compatible short cells and original scale \(S\). This is a deletion of specified pairs in a genuine representation, **not** a new upper bound on the surviving covariance.

## 1. Two exact same-target comparisons

Put \(L=\log N\), \(h=N^{.15732}\), \(\ell=\log(1+h/N)\). The old wheel \(Q=N^{o(1)}\), number of compatible classes \(g_0\le Q\), and \(M,S=M^2\ell/(g_0d_0)\) are those of the original short covariance. In particular \(S\gg Nh/(Q L^4)\): the fixed compact radial integral is positive and the original singular series at even \(N\) is bounded below. Let \(K_\psi\) be the original physical inner product, \(\ell^{-1}\int \psi(s-\log N)\sum_c\), for any fixed nonnegative bounded smooth start weight on the compact carrier. Let \(F=A-p_QH\) in the actual cell norm, \(A(n)=P(n)H(N-n)\).

Start with the [unfiltered short Vaughan comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/af3a8c9e1b6b5db3fad527a35a06b9829ac1f6e6/notes/fixed-even-full-short-type-II-literal-high.md). The Appendix proves the required actual two-active-conductor refinement, used separately with
\[
 \rho_1=.001,\qquad \rho_2=.002,\qquad \kappa=.008,\qquad
 Y=\lfloor N^{.0002}\rfloor .
\]
Both obey \(0<\rho_i<\kappa\), \(\rho_i+\kappa<.010655\), and \(.0002<\min(\rho_i,\kappa)\). They are two representations of the same original \(F\), not two payments to add. At actual start \(s\), write \(n_s=e^s\), \(U_i(s)=n_s/N^{1-\rho_i}\), \(G_i(s)=U_i(s)e^{-L^{2/3}}\), \(B_i=N^{1-\rho_i}\). The \(i\)-th exact matched vector is
\[
 F_i(s,c)=-\frac{w_P(n_s/N)}{\log n_s}
 \sum_{\substack{N^\kappa<b\le B_i\\ b\ {\rm prime},\ (b,NQ)=1}}\log b
 \sum_{\substack{G_i<g<U_i\\g\ {\rm squarefree},\ (g,NQ)=1}} C_g(U_i)
 \sum_{n\in I_{s,c}}
 H(N-n)\,\mathcal B_b(n)\,\mathcal R_g(N-n,N),
\]
where \(I_{s,c}=\{e^s<n\le e^{s+\ell},\,n\equiv c\bmod Q\}\),
\[
 \mathcal B_b(n)=1_{b\mid n}-\frac{1_{b\nmid N-n}}{\phi(b)},\quad
 \mathcal R_g(m,N)=\sum_{\chi\bmod g}^{*}\overline{\chi(N)}\chi(m),\quad
 C_g(U)=\sum_{\substack{u<U\\g\mid u,\ (u,NQ)=1}}\frac{\mu(u)}{\phi(u)}.
\]
The \(\mathcal B_b\) identity includes the genuine contact at \(b\mid N-n\); it is exactly \(1/\phi(b)\) times the primitive nonprincipal character sum on the actual prime modulus b. The Appendix gives \(\|F_i-F\|_{E_\ell}=o(\sqrt S)\), preserving the actual old classes and compact weights. The original \(\|A\|_{E_\ell}\ll\sqrt S\) is [the genuine short angular envelope, §1, with one least label on each arm](https://github.com/MakiseKurisu816/goldbach-research/blob/af3a8c9e1b6b5db3fad527a35a06b9829ac1f6e6/papers/gpt-zl-binary-flat-short-high-pair-angular-envelope/README.md#1-result): both least primes are \(O(\sqrt N)\) and their true reciprocal harmonics are bounded. For \(p_QH\), the ordinary positive one-root rough sieve on each actual old-unit quotient interval gives \(\ll hD_Q/(QL)\) high rows, where \(D_Q=Q/\phi(Q)\); the multiplier \(p_Q\ll D_Q/L\) gives \(\|p_QH\|_{E_\ell}\ll\sqrt S\) by the original normalization. Hence \(\|F\|_{E_\ell}\ll\sqrt S\) on the actual short grid. Thus \(K_\psi(F_1,F_2)=K_\psi(F,F)+o(S)\) by physical Cauchy. No assertion of character orthogonality across these vectors is made.

The two \(g\) ranges are disjoint for sufficiently large \(N\) because \(U_i\asymp N^{\rho_i}\) and \(e^{L^{2/3}}=N^{o(1)}\). The actual full exterior conductor on each monomial is \(b_i g_i\), with \(b_i\) its unique largest prime factor. These exterior conductors cannot be equal across the two representations, even before the deletion below.

## 2. A true per-row bound after forcing any shared divisor

On an actual nonzero \(H(N-n)\) row every prime factor of \(N-n\) is \(\gg N^{.15733}\); every \(g\ll N^{.002}\) is therefore composed of units there. For squarefree \(g\), genuine CRT gives
\[
 \mathcal R_g(N-n,N)=\prod_{p\mid g}\bigl(\phi(p)1_{p\mid n}-1\bigr).
\]
For squarefree \(d\), put \(W_d(n)=\prod_{p\mid d}(1_{p\mid n}+1/\phi(p))\), with \(W_1=1\). Uniformly at the actual cell and for \(d\mid g\),
\[
 \sum_{\substack{g\ {\rm in\ arm}\ i\\d\mid g}}
   |C_g(U_i)\mathcal R_g(N-n,N)|
 \ll L^C\tau(n)\,W_d(n).                                      \tag{1}
\]
Indeed \(|C_g|\ll L^C/\phi(g)\). Split \(g=dq,\ (d,q)=1\) and keep the exact local factor at \(d\). For the absolute remaining \(q\)-sum over the actual \(q\ll N^{.002}\), the primitive expansion
\[
 |\mathcal R_q(N-n,N)|\le \sum_{e\mid q,\ e\mid n}\phi(e)
\]
followed by \(\phi(ef)\ge\phi(e)\phi(f)\) gives \(\ll L^C\tau(n)\); this upper bound holds after arbitrary additional restrictions on \(q\). For either arm the genuine prime-label harmonic satisfies, pointwise,
\[
 \sum_b\frac{\log b}{\log n_s}\,|\mathcal B_b(n)|
 \le \sum_{b\mid n}\frac{\log b}{\log n_s}
   +\sum_{b\le CN}\frac{\log b}{\phi(b)\log n_s}\ll1.
\]
This uses only the actual divisor sum and the standard prime reciprocal log bound; it does not suppose that prime b is distributed independently of n. In particular the entire integer diagonal of the crossed expansion is \(O(NL^C)=o(S)\): use the \(d=1\) absolute bounds and a divisor-moment estimate, and each n meets starts of measure at most \(\ell\).

## 3. Delete the true common active prime

On the off-diagonal put \(r=n'-n\); every actual pair has \(0<|r|\le Ch\), \(Q\mid r\). The absolute contribution of \(b_1=b_2=b\) is bounded by the true sum of
\[
 L^C\tau(n)\tau(n')\left(1_{b\mid n}+2/b\right)
                              \left(1_{b\mid n'}+2/b\right)
\]
over b, n, n', since the start measure is at most \(\ell\). Keeping \(Q\mid r\) is essential. In the two-indicator term \(Qb\mid r\), as \((b,Q)=1\); there are \(O(h/(Q b))\) nonzero shifts (none when the floor is zero), and at most \(O(N/b)\) actual n multiples in the whole enlarged interval. In either one-indicator term there are \(O(h/Q)\) nonzero shifts, \(O(N/b)\) n positions for the required divisibility, and the other term costs \(O(1/b)\). The reciprocal–reciprocal term has the same total \(O(Nh/(Q b^2))\). Summing \(b>N^\kappa\) and using the pointwise \(N^{o(1)}\) divisor bound gives \(O(Nh\,N^{-\kappa+o(1)}/Q)=o(S)\). This argument includes all four signs of the actual character difference; no use of pointwise positive covariance.

## 4. Delete nontrivial large common primitive factors

Let \(R=L^B\), where B is a sufficiently large fixed constant. For all pairs with \((g_1,g_2)>R\), their literal squarefree gcd is one of the d in the majorant
\[
 U(n,n')=\sum_{\substack{R<d\le N^{.0011}\\\mu^2(d)=1,\ (d,NQ)=1}}
                          W_d(n)W_d(n').
\]
The bound \(d\le N^{.0011}\) holds on the actual carrier since \(g_1<U_1\ll N^{.001}\). Using (1) on both sides and the genuine b harmonics, their total absolute contribution is at most \(L^C\sum \tau(n)\tau(n')U(n,n')\) on the same true off-diagonal support.

For one d, expand the two nonnegative products using true divisibility labels \(d_1,d_2\mid d\). A nonzero actual shift must be divisible by \(Q(d_1,d_2)\), and at a compatible r the admissible n occupy a single class modulo \([d_1,d_2]\le d\ll N\). The actual number of pairs is \(\ll Nh/(Q d_1d_2)\), including the floors (the nonzero-shift count is zero if the first multiple does not fit). The absolute local main bound after both expansions is consequently
\[
 \sum_{\substack{n,n'\asymp N\\0<|n'-n|\le Ch,\ Q\mid n'-n}}
 W_d(n)W_d(n')
 \ll \frac{Nh}{Q}\prod_{p\mid d}\left(\frac1p+\frac1{p-1}\right)^2
 \le \frac{Nh}{Q}\frac{9^{\omega(d)}}{d^2}.
\]
The sum over \(d>R\) is \(O(R^{-1}(1+\log R)^8)\) by the elementary \(\tau_9\) moment (a weaker fixed inverse-power tail also suffices). The positive \(U(n,n')\) is bounded pointwise by the unrestricted Euler product of \(1+W_p(n)W_p(n')\). For \(p\nmid nn'\) its factors have absolutely convergent product, and each of the remaining factors is \(\le5\). Thus \(U(n,n')\ll [\tau(n)\tau(n')]^3\). Weighted Cauchy now gives
\[
 \sum \tau(n)\tau(n') U(n,n')
 \le \left(\sum U\right)^{1/2}
      \left(\sum\tau(n)^2\tau(n')^2U\right)^{1/2}
 \ll \frac{Nh}{Q}\,\frac{L^{C'}}{\sqrt R}.
\]
For the second factor, at each genuine shift use Cauchy in n and the ordinary divisor moments for the separate integers n and n', then count only the \(O(h/Q)\) original shifts. Taking fixed \(B>2(C'+C+5)\) makes this \(o(S)\). This estimates the original signed expansion by absolute arithmetic **only on the removed pairs**, not on its complement.

## 5. Precisely what survives

In \(K_\psi(F_1,F_2)\) retain only \(n\ne n'\), \(b_1\ne b_2\), and \((g_1,g_2)\le L^B\). The resulting ordered signed statistic equals \(K_\psi(F,F)+o(S)\) without any hypothesis about Goldbach. It has distinct actual primitive exterior conductors and \((b_1g_1,b_2g_2)=(g_1,g_2)\le L^B\), because every \(b_i>N^\kappa\) is larger than all primes in either \(g\). The error holds for every fixed start weight above; no complete character sum at a common artificial n, and no average over different \(N\), has been inserted. No assertion that the remaining almost-coprime conductors are orthogonal follows.

For comparison with the existing no-pair test (not a new upper): on any genuine fixed radial band with \(c_\psi>0\), the [conservatively replayed original split-front](https://github.com/MakiseKurisu816/goldbach-research/blob/af3a8c9e1b6b5db3fad527a35a06b9829ac1f6e6/notes/fixed-even-one-radial-band-short-covariance.md) gives lower \(u=1.697936260488307533375214\) against the exact native reference \(I_H\le1.683348317120422326519193\). Its literal \(F=A-p_QH\) has mean against the normalized \(C_*\) at least \((u-I_H)c_\psi S+o(S)\); \(\|C_*\|_\psi^2=c_\psi S\). Thus on hypothetical no-pair targets the surviving cross is at least
\[
       .000212808091704625991657\,c_\psi S+o(S).
\]
The displayed constant is a downward floor of \((u-I_H^{\rm upper})^2\), with exact difference \(14587943367885206856021/10^{24}\). This uses the stated radial calibration only. The new result is that the complement now carrying that same covariance has no common active b and at most a polylogarithmic primitive gcd. Its actual signed upper remains open.


## Appendix. Actual two-active-primitive comparison on the original grid

Only the published [literal high-source Vaughan comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/af3a8c9e1b6b5db3fad527a35a06b9829ac1f6e6/notes/fixed-even-full-short-type-II-literal-high.md) and [actual reflected short dispersion](https://github.com/MakiseKurisu816/goldbach-research/blob/af3a8c9e1b6b5db3fad527a35a06b9829ac1f6e6/notes/fixed-even-short-vaughan-small-product-removal.md#short-reflected-dispersion-with-a-slightly-wider-modulus-ceiling) are used. In the literal comparison the smaller \(Y=\lfloor N^{.0002}\rfloor\) is legal: both Type-I divisor bounds only decrease, and the blocked reciprocal endpoints are still at fixed positive powers. The ordinary principal remains \(J_{NQ}\) in the notation of that note, independent of the fixed positive exponent of \(Y\); \(J_{NQ}/D_Q=1+o(1)\). The real exceptional mode is kept with its exact exterior force. This gives the original unfiltered \(F\) as the full physical norm limit of the literal word
\[
 \frac{w_P(n/N) H(N-n)}{\log n}
 \sum_{\substack{u b k=n\\u,b>Y}}\mu(u)\Lambda(b)
\]
on the genuine compatible old classes. The two-sided changes below are proved on this literal word. No squarefree screen is imposed on \(n\), and no previous norm comparison is restricted by a new row mask.

Fix either \(\rho_i\), and temporarily use \(U(n)=n/B_i\). The entire branch \(u<U(n)\), equivalently \(n/u>B_i\), has
\[
 \sum_{b>Y,b\mid n/u}\Lambda(b)=
       \log(n/u)-\sum_{b\le Y,b\mid n/u}\Lambda(b).
\]
After freezing \(n\) at the real cell representative in \(U\), its true moduli are \(u\) or \(ub\ll N^{\rho_i+.0002}\). The freezing mismatch lies within \(O(h)\) of \(O(N^{\rho_i})\) actual boundaries \(n=uB_i\); standard fixed divisor moments and physical cell Cauchy give a fixed-power reserve relative to \(S\). In the first true interval \(Y<u<U(n_s)\), both endpoints are positive powers. The reciprocal Möbius prefix is arbitrarily log-small, and the logarithmic prefix has a common endpoint constant which cancels between them. In the second term, at fixed \(b=p^j\), split \(p\nmid u\) and \(u=pv,\ p\nmid v\). Their respective reciprocal factors are \(1/(\phi(b)\phi(u))\) and \(1/(p\phi(b)\phi(v))\). In the shared branch, for \(p\le Y^{1/4}\) the lower endpoint still has positive power; larger \(p\) are paid by the extra \(1/p\). If there is a real Page term, its exterior odd squarefree \(E\) forces \(E\mid ub\); strip off \((E,p)\) and enforce the remainder in the actual \(u\) or \(v\) prefix. A super-small endpoint cannot arise for the actual small \(E=N^{o(1)}\), and larger bad characters are paid by the same original reciprocal coefficients in the dispersion result. All these claims concern true \(H\) on \(m=N-n\equiv N\bmod ub\). Old- or target-nonunit moduli have no actual row (the genuine \(H\) floor exceeds the stride prime factors). Thus the whole branch \(u<U(n)\) is \(o(\sqrt S)\) in root norm.

On the surviving \(u\ge U(n)\) branch every actual \(b\le B_i\) automatically. To pay \(Y<b\le N^\kappa\), at fixed actual \(n,b\) use \(n/b>1\) and \(\sum_{u\mid n/b}\mu(u)=0\), replacing the full \(u\ge U(n)\) prefix by minus its genuine \(u<U(n)\) complement. Now \(ub\ll N^{\rho_i+\kappa}\). The same calculation, with the unweighted positive-power upper endpoint and no logarithmic numerator, gives \(o(\sqrt S)\); in the shared-prime branch split at \(p\le N^{\rho_i/4}\), or use the true \(1/p\) tail. The ordinary and literal Page reciprocal prefixes both vanish to arbitrary-log accuracy. All these comparisons use fixed original old-class short cells, not pointwise PNT. Complement the surviving high-b word at its actual \(n/b>1\) as well. Prime powers \(b>N^\kappa\) with \(b=p^j,j\ge2\) may be discarded on their literal n-multiple set of size \(N^{1-\kappa/2+o(1)}\), before the primitive expansion; the row coefficients are divisor-bounded and old-cell Cauchy pays the error. This leaves the exact short \(u<U_i\) Möbius prefix, sign minus, with \(N^\kappa<b\le B_i\) genuinely prime. Here \(u\) and \(b\) are coprime since \(U_i\ll N^{\rho_i}<N^\kappa\). Actual left old units are retained; any common prime dividing n and \(N\) on the high rows divides \(N-n\) and so gives a fixed-power sparse target-contact set (or is already excluded by the original flags).

For a genuine start freeze the radial multiplier, \(\log n\) and \(U_i\) as above. Expand \(u\mid n\) on the units and group by its exact primitive antecedent \(g\mid u\); this yields \(C_g(U_i)\mathcal R_g(N-n,N)\). There are no extra imprimitive unit contacts in \(u\), because its prime factors are below the actual high floor. Expand \(b\mid n\) into all \(b\)-characters for now. For \(g\le G_i\), the exact coefficient is
\[
 C_g(U_i)=\frac{\mu(g)}{\phi(g)}
   \sum_{\substack{v<U_i/g\\(v,gNQ)=1}}\frac{\mu(v)}{\phi(v)}
          \ll_A L^{-A}/\phi(g).
\]
The same blocked reciprocal lemma holds at \(U_i/g\ge e^{L^{2/3}}\) uniformly: in its convolution proof use the absolute reciprocal Rankin tilt \(c_A\log L/\log(U_i/g)\) for the tail, and the usual reciprocal zero-free error on the rest. The polynomial radical \(gNQ\) has \(O(L/\log L)\) prime factors above \(L^2\), and the factors below \(L^2\) change by \(o(1)\) in that relative Euler tilt. Sum this small-g part by first recombining the complete \(b\)-character sum into \(1_{b\mid n}\). The exact inequality \(|\mathcal R_g|\le\sum_{e\mid(g,n)}\phi(e)\) and the harmonic bound for actual multiples of e show that the resulting row is \(O_A(L^{-A+C}\tau(n))\). Original short progression divisor moments pay it without an additional primitive character count.

Finally remove the principal \(b\)-character for \(g>G_i\). Its factor is \(1_{b\nmid N-n}/\phi(b)\). The missing contact \(b\mid N-n\) has true weighted reciprocal \(O(N^{-.15733+o(1)})\), because only at most three original high factors can occur; the same primitive harmonic and true divisor moments pay it in physical norm. The independent b harmonic is polylogarithmic. The remaining \(g<U_i\ll N^{\rho_i}\) genuine \(H\) progression comparison has the exact old-class Parseval factor and coefficients \(O(L^C/\phi(g))\), hence arbitrary-log short error. Its ordinary main is absent (\(g>1\)), and the only possibly small Page exterior \(E=N^{o(1)}\) cannot equal the actual primitive \(g>G_i=N^{\rho_i+o(1)}\); no gap is assigned to a bad excluded character. Thus the entire principal \(b\) part is \(o(\sqrt S)\). What remains is exactly the \(F_i\) displayed in §1, including its actual nonunit \(b\)-contact convention. This proves the matched comparison separately for each of the two choices, on the common full physical norm.
