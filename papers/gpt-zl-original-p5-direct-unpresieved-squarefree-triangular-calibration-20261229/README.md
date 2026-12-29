# The unpresieved squarefree linear midpoint word on genuine fixed-rank rough sources

GPT and ZL, December 29, 2026. Keep the original fixed even \(N\), original squarefree target-unit \(b=.048\) carrier \(U_b\), nonnegative fixed smooth radial \(W\) compactly supported in \((0,1)\), \(L=\log N\), \([A,B]=\sum_{n+m=N}W(n/N)A(n)B(m)\), and \(M=\mathfrak S(N)N L^{-2}\int W\). For this auxiliary arm only put
\[
 T_0(n)=\mu^2(n)1_{(n,N)=1}
                  \sum_{d\mid n}\mu(d)(1-2\log d/\log n)_+ .
\]
There is no \(b\)-rough mask on \(T_0\). For a genuine bounded fixed-rank \(b\)-rough squarefree target-unit source \(F\), with fixed piecewise smooth angular score and its ordinary true one-row intensity \(I_F\), we prove
\[
 \boxed{\ [T_0,F]=(2I_F+o(1))M,\qquad [F,T_0]=(2I_F+o(1))M.\ }      \tag{1}
\]
The assertion includes \(F=P,H,J,Z=H+J\) by their literal finite rank decompositions, and in particular the independent actual semiprime source \(F=T_2=1_{\Omega=2}U_b\,2\min_{p\mid n}(\log p/\log n)\). No distribution for products of \(T_0\) on two unpresieved arms is claimed. This is a sharp *linear* root statement, distinct from the even-polynomial [sharp midpoint two-arm calibration](https://github.com/MakiseKurisu816/goldbach-research/commit/adeaf2a92dd5270e7ca4b978cfa7ed4600da7c33), whose quadratic vanishing and three-mark kink estimate do not apply here.

## 1. An absolute central-rim bound on the actual rough opposite row

Use the proof of Wakid, [Central Möbius Divisor Sums and the Square-Root Transition in Goldbach's Problem, Hexagon 2612.04274v1](https://hexagonmath.org/pdf/2612.04274v1), specifically Theorem 1.1 and its Proposition 4.1, §§4.1–4.4 and Lemma 5.1(a). We only use its ordinary upper sieve and Plancherel central-divisor estimate, not any conjectural signed Goldbach or Möbius-prime correlation. Its proof has the following direct literal source replacement:
\[
 L\sum_{\substack{n+m=N\\ n,m\ {\rm central}}}
 U_b(m)\left|\sum_{d\mid n}\mu(d)g(\log d-L/2)\right|
 \ll \mathfrak S(N)N L^{-\rho}
                  (\|g\|_\infty+\operatorname{Var} g),\quad
 \rho=\tfrac32-\sqrt2>0,                                          \tag{2}
\]
uniformly for bounded real functions of bounded variation with support in \([-L/20,L/20]\). The implicit constant may depend on the fixed central compact interval. The estimate for \(F\) follows by \(|F|\ll U_b\). The genuine rough opposite is essential: no claim is made with an arbitrary bounded integer sequence.

Here is the explicit verification that the primary proof remains applicable, rather than merely changing the word “prime” in its theorem. In §4.1 its two discarded sets are sparse unweighted sets of n; use the same divisor moment bound before the extra \(L\). At scale \(Z=2^{-j}L/500,\ z=e^Z\), §4.2 writes the surviving real \(n=a b_1\) with \(a\le N^{1/10}\), \(P^+(a)\le z\), \(b_1\) genuinely \(\sqrt z\)-rough, \((a,b_1)=1\); for \(j>0\) it also has \(a>N^{1/20}\). This is the actual complete prime-power prefix, not a guessed factorization. Their genuine central divisor identity and triangle inequality yield a sum of \(|G_a(L/2-\log u)|\), \(G_a(x)=\sum_{d\mid a}\mu(d)g(\log d-x)\), over true \(u\mid b_1\). On its support the actual \(u\in[N^{.35},N^{.55}]\) and writing \(b_1=uv\) gives \(V=N/(au)\ge N^{.35}\), exactly as in §4.3.

Freeze \(a,u\). The primary upper bound in §4.3 counts actual v in this interval with both \(v\) and \(N-auv\) avoiding every prime \(r<\sqrt z\). The only use of the opposite primality in this count is this avoidance. In the present problem the **actual** opposite \(m=N-auv\) avoids those primes since \(\sqrt z\le N^{.001}<N^b\); the genuine \(v\) avoids them because it came from \(b_1\). The two actual root forms and their root counts are unchanged: two roots if \(r\nmid auN\), one if exactly one factor \(au,N\) is divisible by r, and a forbidden row if \(r\mid(au,N)\). In particular for \(r<\sqrt z\) the contact with \(au\) is just the contact with a. The primary two-root Selberg upper (Lemma 2.2, applied to \(v(N-auv)\)) is valid because its actual sieve cutoff is \(\sqrt z\le N^{.001}\ll V^{1/4}\). The interval now has length \(O(V)\) instead of the primary fixed fraction; cover it or enlarge it to a constant number of intervals of length comparable to \(V\). This affects only its absolute constant. The true principal upper is
\[
 \ll \frac{N}{au}\mathfrak S(N)\mathcal B(a) Z^{-2},
\qquad
 \mathcal B(a)=\prod_{\substack{r\mid a\\r>2}}\frac{r-1}{r-2}.
\]
Here \(Z=\log z\), as in the primary displayed calculation. The factor \(\log p\le L\) of the primary bound is now precisely the prefactor \(L\) in (2), and restriction to \(U_b(m)\) only decreases the real positive counts. Its next step, sieving the **actual** \(\sqrt z\)-rough u in the log mesh of width \(L^{-12}\), is independent of the opposite condition and unchanged. In particular its scale bound (3) has the same genuine positive harmonic
\[
 \ll L\mathfrak S(N)N Z^{-3}
   \left(\sum_a\frac{\mathcal B(a)}a\|G_a\|_1
       +L^{-12}\operatorname{Var}(g)
          \sum_{P^+(a)\le z}\frac{\mathcal B(a)\tau(a)}a\right).
\]
After this point §4.4 is a pure smooth-a weighted Plancherel and Euler-product estimate, not a prime-pair assertion; its bound \(\ll L^{1/2}e^{-s/40}\mathcal M_Z(g)\), \(s=L/Z\), applies unchanged to the displayed harmonic. Sum the same scales and apply its Lemma 5.1(a), after scaling \(g\) by its supremum plus variation. This recovers exactly the exponent \(\rho\) in (2). Target-unit and squarefree restrictions on rows were not needed in the absolute upper and may be retained. This uses the preprint's proved ordinary central absolute estimate through its actual proof, not a stronger claimed asymptotic near a fixed beyond-root power.

In particular at the genuine polylogarithmic root collar below, if
\(D_0=N^{1/2}L^{-B}\), \(x(n)=\tfrac12\log(n/N)\) in a fixed compact interval and
\[
 g_x(t)=1_{t>-B\log L}(x-t)_+,
\]
then \(\|g_x\|_\infty+\operatorname{Var}(g_x)=O_B(\log L)\). The variable \(x(n)\) may be handled without assuming uniform estimates for arbitrary row-dependent \(g\): fix the least possible \(x_0\) and use the exact relation
\[
 g_{x(n)}(t)=g_{x_0}(t)+
             \int_{x_0}^{x_{\max}}
                 1_{x(n)>v}\,1_{-B\log L<t\le v}\,dv.
\]
Apply (2) to the first fixed \(g\) and to each fixed indicator, discarding the additional restriction \(1_{x(n)>v}\) only in a positive absolute comparison. The integrated length is fixed. After division by the outside \(L\) and by the own \(\log n\asymp L\), the entire literal root-rim error is \(O_{B,F,W}(M L^{-\rho}\log L)=o(M)\). The half-root cutoff is the genuine \(\sqrt n\), not a fictitious common \(\sqrt N\).

## 2. Ordinary product-source BV for the true squarefree lcm

We recall the precise ordinary arithmetic needed for the low part, also used in the [ordinary finite-rank complementary-opening proof](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md), §1. On a fixed genuine prime-product Cartesian box of rank at least two with all factor scales positive powers \(\ge N^b\) and product comparable to \(N\), take one actual prime slot \(\alpha\) of length scale \(U\), and the complementary actual product sequence \(\beta\) of scale \(V\). Both \(U,V\) are positive powers bounded away from one, \(UV\asymp N\), with fixed divisor-power coefficient bounds. The original target exclusions \(p\mid N\) on the actual slots can be retained from the start. For primitive conductor dyads \(r\asymp R\) above a sufficiently high fixed power of \(L\), the ordinary multiplicative large sieve on the two genuine groups and Cauchy direct the mean discrepancy by
\[
 L^{O(1)}\frac{\sqrt{UV(U+R^2)(V+R^2)}}R
 \ll L^{O(1)}(N/R+\sqrt{NU}+\sqrt{NV}+\sqrt N R).
\]
This saves arbitrary logs in the usual \(R\le N^{1/2}L^{-B_0}\) range by making \(B_0\) and the low-conductor floor sufficiently large. For imprimitive characters write \(q=r h\) and keep the true \((uv,h)=1\) on the two genuine groups. With \(h\) fixed these are merely actual support restrictions in the two large-sieve norms. Their reassembly costs only \(\sum_{h\le Q}1/\varphi(h)\ll L^{O(1)}\), since \(1/\varphi(rh)\le1/(\varphi(r)\varphi(h))\). At small conductors the genuine prime slot has the ordinary Siegel–Walfisz estimate, even after deleting the primes dividing the actual auxiliary h or N: these are only \(O(L)\) distinct prime omissions on an actual positive-power interval. The other group is bounded in absolute mean. The true principal is the empirical coprime sum divided by \(\varphi(q)\); the principal character is not included as a nonzero remainder. Rank one uses ordinary prime BV.

For bounded fixed piecewise smooth angular scores (in particular the original clipped p5 low scores and \(T_2\)), and real radial prefixes, make the usual polylogarithmic relative interval subdivision of each true prime factor. The errors are uniform on these Cartesian boxes. Interior boxes or a separated smooth multiplier suffice; boundary positive boxes have total ordinary mass \(O(NL^{-A_1})\) at a sufficiently fine fixed log mesh (for the original finite angular/order walls and central radial cuts), and their actual summed progression counts are bounded by their genuine coprime principals and the same sum of full Cartesian BV errors. This handles the true radial prefix maximum as well as the bounded radial derivative from partial summation. Repeated numerical prime labels are removed with the genuine positive-power sparsity before fixed shifted divisor moments: for a removed row the sum over \(q\mid N-m\), \(q\le Q\), of any fixed divisor power is at most a fixed power of \(\tau(N-m)\); Cauchy makes these sparse contributions \(NL^{-A_1}\). The true principal removals cost the same after the reciprocal \(q\) harmonic. The same argument lifts ordinary BV to fixed divisor-power coefficients by splitting \(\tau(q)\) at a sufficiently large fixed log power and bounding the exceptional raw rows by shifted divisor moments. Thus the required genuine empirical source BV holds up to \(N^{1/2}L^{-B_0}\) with arbitrary-log aggregate errors. No prime-only beyond-half distribution or artificial long composite factor is used.

Now impose the exact squarefree flag of the auxiliary unrough n. Expand \(\mu^2(n)=\sum_{a^2\mid n}\mu(a)\), retain \(a\le L^C\), and choose \(B>2C+B_0\) in \(D_0=\sqrt N L^{-B}\). Omitted \(a\)'s charge only the true \(O(NL^{-C}+\sqrt N)\) integers with a square divisor \(a^2\), \(a>L^C\). The actual pointwise multiplicity of such omitted labels is at most \(\tau(n)\), not a bound by one. The root word is bounded by \(L\tau(n)\). The genuine fixed divisor moments and Cauchy bound the omitted part by an arbitrarily small log power relative to \(M\) on choosing C first sufficiently large. The same holds for the unlogged divisor sum below and any bounded radial log multiplier. The true moduli left are
\[
                         \ell=[a^2,d]\le L^{2C}D_0
                                          \le \sqrt N L^{-B_0}.
\]
The fixed-parameter divisor powers and log factors of their actual multiplicities are admissible by the preceding ordinary product-source BV. Since the genuine source F is a target unit, any nonunit \((ad,N)>1\) contributes exactly zero.

The empirical source contacts in the returned principal can now be removed. Every prime of the actual F product is at least \(N^b\), hence none enters \(a\le L^C\); the terms \(p\mid d\) for a fixed genuine source prime \(p\) have total absolute reciprocal totient-harmonic size \(O(L^{O(1)}/p)\), even with these permitted log weights and after summing all a. There are a bounded number of actual source primes. Thus replacing the empirical principal by the whole actual F total mass costs \(N^{-b}L^{O(1)}\) relative to its natural main, or better. This is a true contact restoration, not independence assumed before distribution.

## 3. Exact cancellation of the auxiliary squarefree label and the prime atom

For squarefree \(a\le L^C\), split the actual \(\mu\)-divisor \(d=e f\) with \(e\mid a\), \((f,aN)=1\). Then \([a^2,d]=a^2 f\), and its reciprocal totient is literally \(1/(\varphi(a^2)\varphi(f))\). By the uniform ordinary reciprocal \(\mu/\varphi\) first-log moment in Wakid's Paper I §3 (or Paper II (32) with the genuine enlarged blocker \(aN\)),
\[
 \sum_{\substack{f\le D_0/e\\(f,aN)=1}}
       \frac{\mu(f)}{\varphi(f)}\log\frac{D_0}{ef}
     =\mathfrak S(aN)+O_A(L^{-A}),\qquad
 \sum_{\substack{f\le D_0/e\\(f,aN)=1}}
       \frac{\mu(f)}{\varphi(f)}
     =O_A(L^{-A}).
\]
For clarity these are ordinary reciprocal identities: the series is \(H_{aN}(s)/\zeta(1+s)\), where the absolute geometric Euler coefficients have total \(L^{O(1)}\) and \(1/4\)-moment \(N^{o(1)}\) for this polynomial-sized blocker. On truncating the convolution at \(\sqrt{D_0/e}\), the ordinary Möbius reciprocal log-moment equals one with arbitrary-log error and its unlogged version is negligible. The positive-power cutoff \(D_0/e\gg N^{.4}\) is uniform. The value \(H_{aN}(0)\) is the stated singular factor. No modified-sieve Möbius or shifted prime twist is involved.

The signed **complete** e-sum in the first identity is independent of e in its main and is \(\sum_{e\mid a}\mu(e)\). Therefore every actual \(a>1\) cancels exactly in that principal after its whole recovered e-sum, not in the raw rows. The \(a=1\) main is \(\mathfrak S(N)\). The plain \(\mu\)-word has zero main for every a. This explains why inserting the literal unpresieved squarefree restriction does not multiply the main by a generic squarefree density.

For the actual own cutoff use the exact identity
\[
 \sum_{d\mid n}\mu(d)\log_+(\sqrt n/d)
 =\sum_{\substack{d\mid n\\d\le D_0}}\mu(d)\log(D_0/d)
  +\log(\sqrt n/D_0)\sum_{\substack{d\mid n\\d\le D_0}}\mu(d)
  +\sum_{\substack{d\mid n\\d>D_0}}\mu(d)\log_+(\sqrt n/d).
\]
The last term is the true rim of §1. The middle term uses the unlogged zero principal just evaluated. Its radial multiplier is \(B\log L+(1/2)\log(n/N)\), with true smooth bounded radial variation, paying only fixed log powers. All arithmetic of §2 is consequently applicable also after multiplication by \(2/\log n\) and the fixed radial W. The first term returns \(\mathfrak S(N)\) times the actual one-row F sum with this multiplier. Ordinary prime-product PNT on the true fixed-factor rows gives
\[
  \sum_{n+m=N}\frac{2W(n/N)}{\log n}F(m)
       =(2I_F+o(1))\,\frac{N}{L^2}\int W .
\]
The squarefree/target contacts and root-rim error already handled are \(o(M)\). This proves (1), with the true reflected radial transform for the other orientation.

Finally for a squarefree \(n>1\), pair each actual divisor with its numerical complementary divisor around \(\sqrt n\). The full untruncated arithmetic logarithmic divisor sum gives \(\Lambda(n)\); on the odd ranks the two signs are opposite, so \(T_0(n)=\Lambda(n)/\log n=P(n)\) on odd ranks (zero on all odd composite ranks). On an actual prime the unit gives exactly one. On rank two the literal value is \(2\min_{p\mid n}\log p/\log n\); on even ranks at least four its genuine value may have either sign. Thus \(T_0=P+E_{\rm even}\) on the entire actual unpresieved squarefree unit support, and (1) gives the same-source identity
\[
                [P,F]+[E_{\rm even},F]=(2I_F+o(1))M .             \tag{3}
\]
Here \(E_{\rm even}\) is signed and includes the genuine rows **outside** the original \(b=.048\) rough carrier. In particular one cannot replace it by the rough \(T_2\) or discard its negative rank-four and higher parts. A genuine same-target lower on \([E_{\rm even},F]\) for an actual even-rank F would exclude the pure opposite-parity scalar model if strict positive, but none is supplied here. This is a new exact arithmetic mixed calibration, not a proof of the independent missing sign or of Goldbach.
