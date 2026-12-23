# Large auxiliary cutoffs and a whole right-terminal giant bound for the fixed-even prime-facing remainder

**Authors:** GPT and ZL.

**Date:** 23 December 2026.

For each prescribed large even integer \(X\), we give an alternative exact completed representation of the original unbalanced prime-facing remainder. Suitable large cutoffs confine both individual prime markers to just above the square root, without asserting the same for the combined right modulus. In one member of this family, the entire signed contribution with a genuine right-terminal prime greater than \(X^{.84165}\) has doubled absolute value at most \((.303940490884328825709533+o(1))\mathcal M\), with no condition on the left cofactor. The other terminal configurations remain unestimated in this comparison; this is not a bound on the full remainder or a proof of strong Goldbach.

## 1. Setting and large-cutoff family

Use the [original native detector \(F=H-Y\) and its prime-facing criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/87dd21d883bcbe04ace86f347dabc25293a8b140/papers/gpt-zl-binary-flat-110-separate-prime-facing-budget/README.md), its actual compact radial weight \(W\), and the squarefree target-unit flags. Put \(L=\log X\) and \(\mathcal M=\mathfrak S(X)XL^{-2}\int W\), with \(\mathfrak S(X)\) the original even singular factor. For a prescribed native chart the original signed remainder is \(T(F_{\rm chart})=[P,F_{\rm chart}]-I_{F_{\rm chart}}\mathcal M+o(\mathcal M)\), with the same original native angular mass \(I_{F_{\rm chart}}\) and genuine prime indicator \(P\). Restrict to a genuine unbalanced chart of the [joint double-Type-II reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/147bf167a5fe9ffbda2de64a6ce65644e87d9395/papers/gpt-zl-binary-flat-R0-joint-double-Type-II/README.md): the true original terminal prime \(w>X^{1/2+\xi}\) and the original other native prime labels have product \(k\). After opening the terminal prime condition the same score is evaluated at the numerical \(w=(X-m)/k\).

Let \(0<\eta<\xi/100\) be fixed and partition the original \(k\) into exponent bins of width at most \(\eta\), upper endpoint \(K\le1/2-\xi/2\). Use
\[
 \begin{gathered}
 z=(C X)^{1/(\log\log(CX))^3},\quad
 \beta_L=\beta_R=\eta,\quad D_L=.5-4\eta,\quad D_R=.5-K-4\eta,\\
 \alpha_L=D_L-2\eta,\qquad \alpha_R=D_R-2\eta,\qquad U_i=X^{\alpha_i}.
 \end{gathered}
\]
Choose fixed absolutely continuous nonincreasing cutoffs \(\omega_i\) on \([0,\infty)\), equal to 1 on \([0,\rho_i]\) and 0 on \([1,\infty)\), with \(0<\rho_i<1\). For each \(i\) independently run the literal two-cutoff Vaughan identity at divisor cutoff \(U_i^h\), \(h\in[\rho_i,1]\), and true prime-power marker cutoff \(X^\eta\). Average the whole exact identities with density \(-\omega'_i(h)\) after returning the two Type-I terms and the genuine low-product triangles. This gives the signed completed terms
\[
 m=aj,\qquad X-m=k b v,\qquad
 A_i(c)=\sum_{d\mid c}\mu(d)\omega_i(\log d/\log U_i),
 \qquad A_L(a)A_R(b)\frac{\log j}{\log m}\frac{\log v}{\log w},
\]
where \(j,v>X^\eta\) are genuine primes, \(a,b>1\), and the unchanged \(WF_{\rm chart}\) and original flags are present. These equal \(T(F_{\rm chart})\) modulo \(o(\mathcal M)\), not just one old high-marker slice.

Here are the uniform calibrations that allow these larger cutoffs. The left Type-I word has exponent at most \(h\alpha_L+\eta\le D_L-\eta\), and the left actual triangle \(d j\le X^{D_L}\) has full modulus at most \(X^{1/2-3\eta}\), including the true \(X^\eta\) small-root sieve support. The [original rough Vaughan return](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/papers/gpt-zl-binary-flat-R0-giant-signed-upper/README.md#1-setting-and-exact-decomposition) applies to its genuine left prime argument, with the same Euler derivative; the fixed positive-power cutoff changes no main term. Ordinary product Bombieri–Vinogradov holds here at every strict fixed power below \(1/2\). For the native \(F\) source, take a genuine prime slot and the genuine product of its other labels, both of fixed positive-power size. The primitive multiplicative large sieve on the two groups gives, apart from fixed logarithmic powers, the normalized error
\[
 R/\sqrt X+V^{-1/2}+B^{-1/2}+R^{-1}
\]
for a conductor block \(R\), group scales \(V,B\), and \(VB\asymp X\). At polylogarithmic primitive conductors freeze the other group and use genuine prime Siegel–Walfisz. The induced unit masks are handled by the actual forced large primes in these groups with their extra reciprocal lift weights, as in [the joint reduction’s full product estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/147bf167a5fe9ffbda2de64a6ce65644e87d9395/papers/gpt-zl-binary-flat-R0-joint-double-Type-II/README.md#2-distribution-of-the-complete-left-source); the argument only requires the genuine group floors and a strict margin below \(1/2\). Fixed divisor weights, real rank boxes and log-fine boundary collars preserve arbitrary logarithmic precision by the same positive divisor moments on the actual source, its shift and actual moduli.

On the right, making the same calculation on the actual \(w=(X-m)/k\) gives Type-I exponent \(h\alpha_R+\eta\le D_R-\eta\); the full right triangle modulus \(ke v\ell\) has exponent at most \(K+D_R+\eta=.5-3\eta\), with \(\ell\) the true small-root sieve. The genuine source on the other side is \(djr\), with prime slot \(j>X^\eta\) and other group containing \(d\ge U_L^{\rho_L}\). The right first Type-I principal keeps the whole original left \(\mu(d)\), not a smooth/giant part of it. Freeze the genuine \(k,j,r\) and return the ordinary unrestricted rough-blocked Möbius cancellation on the actual positive-power \(d\)-interval, precisely as in [the right Type-I calculation](https://github.com/MakiseKurisu816/goldbach-research/blob/147bf167a5fe9ffbda2de64a6ce65644e87d9395/papers/gpt-zl-binary-flat-R0-joint-double-Type-II/README.md#3-right-return-and-genuine-joint-cancellation). The signed \(\mu(e)/\varphi(e)\) interval for the right triangle has endpoints at least \(U_R^{\rho_R}\). After that triangle is removed, the left one uses the genuine full product \(kevt\) with genuine prime \(v>X^\eta\) and \(e\ge U_R^{\rho_R}\), and the same true \(.5-3\eta\) modulus reserve. This is the sequential whole return in [the exact completed marker derivation](https://github.com/MakiseKurisu816/goldbach-research/blob/4db88e369339898bafd82fb28c9a11159e42bcbb/papers/gpt-zl-binary-flat-R0-level-aware-spectral/README.md#1-statement-and-the-precise-signed-representation). The rough sieve parameter is \(\gg_\eta(\log\log X)^3\). The signed reciprocal endpoints are all fixed positive powers or larger; the blocked Euler convolution with \(1/\zeta(1+s)\) has the same derivative and arbitrary-log estimates at those endpoints. Genuine proper powers and repeated prime contacts cost \(o(\mathcal M)\) by their fixed moment counts. Genuine overlapping primes of \(kv\) and \(e\), or of \(j\) and \(d\), can be retained through the exact \(\varphi\) ratio or removed as actual square contacts before the return; the complete short reciprocal may include the corresponding real coprimality blockers. There is no requirement that \(e\) be smaller than every prime dividing \(kv\).

Now complement both true divisor sums using \(\sum_{d\mid c}\mu(d)=0\) for \(c>1\); the two negative signs cancel. Both cutoff averages are of this whole identity, with the fixed original \(j,v,k\) and physical radial factors. All preceding estimates are uniform for \(h\in[\rho_i,1]\).

Because \(A_i(c)=0\) whenever \(1<c\le U_i^{\rho_i}\), the nonzero support satisfies \(a>U_L^{\rho_L}\), \(b>U_R^{\rho_R}\). If both plateaux are \(1-\eta\), then \(j,v<X^{.5+8\eta}\) on this support. In that same choice, one can also pay the union of the two sectors \(j\le X^{4\eta}\) and \(v\le X^{4\eta}\) by ordinary BV on the whole opposite product: the released moduli \(jd\ell\) or \(kve\ell\) have size at most \(X^{.5-\eta}\). The genuine opposite prime slot and the other group retain positive-power floors, and the complete short reciprocal is negligible after restoring the true physical terminal quotient, independent of the released divisor. Disjoint the two ordinary payments by retaining \(j>X^{4\eta}\) in the second. Neither this union nor the near-half statement for the individual markers bounds \(kv\) by \(X^{.5+8\eta}\). Moreover an earlier spectral comparison proved at subpower cutoffs cannot be added to this different large-cutoff representation.

## 2. The whole right-terminal chamber

Use the family in §1 with the fixed unbalanced reserve \(\xi=.008\) and choices \(\eta=.00005,\ \rho_R=1-\eta,\ \rho_L=.6\). On the left take the \(C^3\) nonincreasing cutoff
\[
 \omega_L(t)=1-35s^4+84s^5-70s^6+20s^7,\qquad s=(t-.6)/.4
\]
on \(.6<t<1\), with constant extensions 1 and 0. Here only the *right* near-half bound \(v<X^{.5+8\eta}\) is used. In particular we do not impose the near-half left consequence from the separate choice \(\rho_L=1-\eta\). We work before any lower-marker payment, so no selected portion of such a payment is presumed negligible.

Select the entire actual chamber where the physical \(w\) contains a true prime \(q>X^{.84165}\). Since \(v<X^{.5+8\eta}\), this unique q is in \(b\), and \(q>U_R\) ensures \(A_R(b)=A_R(b/q)\). The real exponent of \(b/q\) is at most \(1-K+\eta-.84165-\log_X v<\rho_R\alpha_R\). Thus the whole right coefficient vanishes unless \(b=q\), when it equals 1. The right original \(H_3\) and \(Y\) charts are absent: they would require at least two genuine native nonterminal primes each greater than \(X^{.15733}\) or \(X^{.110}\), respectively, whereas here \(k<X^{.15835}\). The only native surviving score is \(H_2\), with actual prime k, \(a_0=.15733<\log_X k<.15835\) up to the true \(O(1/L)\) endpoint normalization, and \(F_2=1-C_5\) at its original native angle.

We prove that the whole signed sum \(T_{\rm right\,giant}\) over this selection obeys
\[
       2|T_{\rm right\,giant}|/\mathcal M
               \le .303940490884328825709533+o(1).
\]
It holds with the entire genuine left cofactor and its signs. The comparison uses an absolute upper on this selected chamber; no other part of the original signed remainder is controlled here.

## 3. Exact complementary left prefix and the real mixed two-form sieve

Write \(u_0=\rho_L\alpha_L=.29982,\ U_L=X^{\alpha_L}\). Every actual surviving \(a>1\) is squarefree. Complete actual divisors and switch each \(d\mid a\) to \(a/d\):
\[
 A_L(a)=-\mu(a)\sum_{d\mid a}\mu(d)g_a(\log d/\log U_L),\qquad
       g_a(t)=1-\omega_L(\log a/\log U_L-t).            \tag{2}
\]
This uses \(\mu(a/d)=\mu(a)\mu(d)\) and the full literal sum \(\sum_{d\mid a}\mu(d)=0\), not average Möbius behavior. In (2) the true d satisfies \(d\le a/U_L^{\rho_L}\le X/(j X^{u_0})\); \(g_a\) has \(0\le g_a\le1\) and the same fixed derivative suprema \(C_s=\|\omega_L^{(s)}\|_\infty\). Even though \(g_a\) depends on actual a, the pointwise finite differences only use its true derivatives at that *same* a, and these bounds are independent of a. The envelope is valid after freezing only the true j-dependent d bound, not a varying terminal coefficient.

Set \(R=X^\theta,\ \theta=.01000\). For a squarefree row, pairing each short divisor with and without an actual prime label \(p\) replaces the cutoff by its difference with increment \(\log p/\log U_L\). By the fundamental theorem of calculus, the \(s\)-fold difference has magnitude at most \(C_s\prod_i\log p_i/(\log U_L)^s\). Apply this to (2): take the genuine first \(s\le3\) prime divisors of \(a\) in \((z,R]\), all if fewer than three, and \(T=p_3\) in the three-mark case, \(T=R\) otherwise. With their product \(r\), a selected upper term has actual \(a=r d y\), \(d\le X/(j X^{u_0})\), \(P^-(d),P^-(y)>T\), and weight at most \(C_s\prod \log p_i/(\log U_L)^s\). In the resulting positive envelope one can count all candidate mark lists; this gives an upper even if their total contribution exceeds the genuine chosen first list. In particular \(|\mu(a)|=1\) is used only for an absolute upper, never as a model for its reflected parity.

Freeze genuine j,k,v and selected r,d. The true original equation is
\[
             j r d\, y+k v\,q=X .
\]
On the actual target-unit support the two coefficients are coprime. Along its single CRT progression they yield the exact integer forms y,q with steps \(kv,-jrd\). Sieve actual q for primes up to \(Z=X^{.01050}\), and actual \(y\) only up to its true \(T\le R\). Below \(T\) there are two genuine roots except for primes dividing \(X\) (one) or the two genuine coefficients (one by the other constant form being a unit); above \(T\) there is only the q-root, except when it is physically constant nonzero. Every prime of \(j k v r d\) exceeds z, and their reciprocal sum is \(O(L/z)\); the true p|X tail above T is likewise negligible. Therefore the exact uniform Mertens factor is
\[
   V_\nu=(1+o(1))\,e^{-2\gamma_E}\mathfrak S(X)/(\log Z\,\log T).
\]
Use the elementary Selberg square with genuine sieve support \(D_{\rm sv}=X^{.05500}\), on primes through Z. By Rankin at \(1/\log Z\) the truncated \(G(D_{\rm sv})\) retains at least \(.925-o(1)\) of \(V_\nu^{-1}\): the omitted fraction is at most \(\exp(-.05500/.01050+2.64)<.075\). Indeed the normalized positive Euler tail is at most
\[
 \exp\!\left(-\frac{\log D_{\rm sv}}{\log Z}
  +\sum_{p\le Z}\frac{\nu(p)(p^{1/\log Z}-1)}{p}\right),
\]
where the prime sum is at most \(2\int_0^1(e^u-1)\,du/u+o(1)<2.64+o(1)\), by the convergent factorial series. The standard minimizing Selberg weights have coefficient at most \(\prod_{p\mid d}(1-\nu(p)/p)^{-1}\le3^{\omega(d)}\) in absolute value; their floor error has at most \(2^{\omega([d,e])}\) roots per pair. Partial summation with the real \(W\) keeps the true main integral. Since \(e^{-2\gamma_E}<.320\) and \(.320/(.925\cdot.01050)<33\), the true main upper against original \(W(jrdy/X)\) is
\[
     (33+o(1))\,\frac{\mathfrak S(X) X\int W}{jkv\,r d\,L\log T}.
\]
The actual sieve floor per frozen tuple is \(O(D_{\rm sv}^{2+o(1)})\). For the summed floor use \(j d\le X^{1-u_0}\), \(kv\le X^{1-.84165}\) (otherwise the actual q chamber is empty), \(r\le X^{.03}\) and fixed divisor multiplicities. The raw exponent including the floor is
\[
                .70018+.15835+.03000+.11000=.99853<1 .
\]
One can bound the \(j,d\) total directly by \(X^{1-u_0}\sum_{j\le X^{1-u_0}}1/j\); all fixed power logarithmic factors are harmless. No two-prime lower or distribution of parity is used.

## 4. Directed true angular harmonic

At fixed actual \(x=\log_X j\le1-u_0\), the positive d harmonic is at most
\[
  (1+o(1))\,\frac{L}{\log T}\max(\theta,1-u_0-x).
\]
Indeed when the true cap is below T only the unit is possible, while using \(\max(R,X/(jX^{u_0}))\) and the genuine rough Euler upper always works. For fewer than three marks, their increasing prime reciprocal log harmonics up to \(R\) are at most \((1+o(1))(\log R)^s/s!\). For three marks, at fixed actual \(p_3=T\) the first two cost at most \((1+o(1))(\log T)^2/2\), canceling both inverse \(\log T\) factors; the remaining prime reciprocal log harmonic is \((1+o(1))\log R\). With \(r_0=\theta/\alpha_L\), it returns
\[
 \frac{\max(\theta,1-u_0-x)}{\alpha_L^2 L}\,\mathcal C,\qquad
 \mathcal C=\frac1{r_0^2}+\frac{175}{32r_0}+25+\frac{13125r_0}{32}.
\]
Here \(C_1\le175/32,\ C_2\le50,\ C_3\le13125/16\) by the explicit septic derivatives. The real marker factors tend to \(x\) and \(\log_X v/(1-u)\) at \(u=\log_X k\). They cancel their respective genuine reciprocal prime angular factors; all frozen labels have a fixed positive lower power before taking limits. Extend the resulting positive weighted integrals down to zero and use actual \(u+\log_X v\le B=.15835\). The \(x\) integral is exactly \(J=((1-u_0)^2+\theta^2)/2\). The native H2 k/v integral is at most
\[
 \int_{a_0}^{B}\frac{F_2(u)(B-u)}{u(1-u)}\,du
 \le \frac{F_2(B)(B-a_0)^2}{2a_0(1-B)}
\]
by positivity and monotonicity of the native H2 polynomial. Ordinary real prime reciprocal PNT for these genuinely frozen labels and uniform actual compact radial collars yield these one-sided harmonics; neither original radial nor target normalization is changed.

Consequently a directed doubled upper is \(2\cdot33\,\mathcal C J\,F_2(B)(B-a_0)^2/[2\alpha_L^2 a_0(1-B)]\). The integer replay is
~~~js
const E=1000000n,Q=10n**24n,a=157330n,alpha=499700n,theta=10000n,B=158350n,u0=299820n;
const ce=(a,b)=>(a+b-1n)/b;
const F=x=>30n*x**2n*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const c=ce(Q*alpha**2n,theta**2n)+ce(Q*175n*alpha,32n*theta)+25n*Q+ce(Q*13125n*theta,32n*alpha);
const J=ce(Q*((E-u0)**2n+theta**2n),2n*E**2n);
const k=ce(Q*F(B)*(B-a)**2n,2n*a*(E-B)*E**5n);
const total=ce(2n*33n*c*J*k*E**2n,alpha**2n*Q**2n);
console.log([c,J,k,total].map(String));
~~~
The output, in order, is
\[
 (2803482387329897938763257955,\ 245176016200000000000000,\
 1672967514036914502,\ 303940490884328825709533).
\]
The last tick is the stated doubled bound on this entire selected right-terminal chamber. It is not the upper on the full original signed \(R_0\) excess required by the separate prime-facing criterion.
