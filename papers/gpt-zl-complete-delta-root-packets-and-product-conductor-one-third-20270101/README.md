# Complete numerators at the square root: removing every small product conductor from the literal Goldbach covariance

GPT and ZL, January 1, 2027. We use Dirichlet GRH in its all-primitive-character form, as in the [independent verification report](https://math.mit.edu/~drew/shortgrh/). This is an external theorem input, not a build performed for this note. The circle decomposition below is exact regardless of GRH. It applies to the original fixed-even physical prime-minus-positive-semiprime comparator, not to a substitute dyadic statistic or an arbitrary subcollection of frequencies. No bound of the needed sign is obtained for the remaining correlations.

## 1. Statement and the delta identity

Let \(L=\log N,\ T=\sqrt N\), with \(N\) even. Use the [literal comparator](https://github.com/MakiseKurisu816/goldbach-research/blob/4681ac89345586963f465fd9d4f58b0061d2d7e2/papers/gpt-zl-positive-prime-rank-two-spectral-subtraction-chen-minor-criterion-20270101/README.md). In particular \(A=W_A P,\ R=W_B(P-a_N B_{2,z})\), where the original moving \(z=\exp(L/(\log L)^{1+2\epsilon})\), the exact ordinary-branch pole coefficient \(a_N\), and the central fixed compact supports are unaltered. The two actual weights include the target-unit condition; \(B_{2,z}\) is one on primes and \(2\log p\log s/\log^2(ps)\) on genuine distinct eligible primes \(p,s\), zero otherwise. All Fourier transforms of physical arrays have convention \(\widehat f(\alpha)=\sum f(n)e(\alpha n)\), \(e(t)=e^{2\pi i t}\). The total \(S=\sum_{n+m=N}A(n)R(m)\) is exactly the same number obtained by dyadic-grid inversion. The previous \(S_{\min}\) differs from \(S\) by the already proved \(o(M)\) at its specified normalization \(M=\mathfrak S(N)N\int W_A/L^2\); no new shell is being identified pointwise with an old grid subset.

Fix \(\epsilon_0>0\) and a desired logarithmic saving \(H\). There are constants \(B,C\) (increase \(C\) after \(B\)) such that, up to \(O_H(NL^{-H})\), the following are the only terms left in an exact delta-symbol expansion of \(S\):

* numerical \(T/L^B<q\le 2T\);
* an original radial pole against a genuine root nonprincipal **unit** character of primitive conductor \(>T/L^C\), in either orientation; or
* two such genuine nonprincipal unit characters \(\chi,\psi\bmod q\), for which  
\[
                 \operatorname{cond}(\chi\psi)>N^{1/3-\epsilon_0}.
\]
In particular all conjugate-character diagonals and all small-conductor twists of those diagonals have been paid, without pretending the two off-diagonal zero distributions are independent. The small-product-conductor subblock itself is \(O(N^{1-3\epsilon_0/2+o(1)})\) when \(0<\epsilon_0<1/3\). The pole in the second arm can be its genuine \(p\mid q\) semiprime pole. We do not drop that mixed term.

Here are explicit definitions of the expansion. Choose a fixed nonnegative \(\omega\in C_c^\infty((1/2,1))\) of integral one. Put \(w_T=\sum_{j\ge1}\omega(j/T)=T+O_A(T^{-A})\), \(c_T=T/w_T\), and
\[
 h(x,v)=\sum_{j\ge1}\frac{\omega(xj)-\omega(|v|/(xj))}{xj}.
\]
With the second weight zero when \(v=0\), the identity
\[
 {\bf1}_{u=0}=\frac{c_T}{T^2}\sum_{q\ge1} c_q(u)\,
               h(q/T,u/T^2),\qquad c_q(u)=\sum_a^{*} e(au/q)
                                                               \tag{1}
\]
is exact. Indeed \(\sum_{q\mid d}c_q(u)=d\,{\bf1}_{d\mid u}\). Writing \(d=qj\), the first term in (1) sums \(\omega(d/T)\) over \(d\mid u\), the second sums \(\omega(|u|/(dT))\); divisors pair off for \(u\ne0\), and at zero the normalization is exact. This is the delta symbol of Duke–Friedlander–Iwaniec in the normalization of [Heath-Brown, *A new form of the circle method*, Theorem 1](https://doi.org/10.1515/crll.1996.481.149). We give details of the kernel to make the circular and scaling issues explicit.

Let \(\kappa\in C_c^\infty((-1,1))\) equal one on every possible \(v=x+y-1\) for the supports of the two radial weights. Define \(K_x(\xi)=\int\kappa(v)h(x,v)e(-\xi v)\,dv\). Then \(K_x=0\) for \(x>2\), and for \(x\le2\),
\[
                    |K_x(\xi)|\ll_a (1+x|\xi|)^{-a}.              \tag{2}
\]
For \(0<x<1,\ |v|\le x\), the \(k\)-th \(v\)-derivative of the product is \(O_k(x^{-1-k})\). Away from this range write the first sum as \(x^{-1}\sum_j\omega(xj)/j\) and the second as \(x^{-1}\sum_j\omega(|v|/(xj))/j\). Apply Poisson or smooth Riemann summation to \(\omega(w)/w\) at mesh \(x\) and to \(\omega(1/w)/w\) at mesh \(x/|v|\): both leading constants are \(\int\omega(w)\,dw/w\). Their remainders are \(O_a(x^{a})\) and \(O_a((x/|v|)^a)\) before the factor \(1/x\). Differentiating any fixed number of times (or applying the same summation to the differentiated compact function of \(w\)) costs \(|v|^{-k}\) on the latter, and has zero leading constant for derivatives of order \(k\ge1\). Thus the \(L^1\) norm of the \(k\)-th derivative of \(\kappa h\) is \(O_k(x^{-k})\). This proves (2); \(1\le x\le2\) costs only a constant. At \(q=1\) the reduced class is the trivial class.

By Fourier inversion and (1) the exact quantity is
\[
 S=\frac{c_T}{N}\sum_{q\le2T}\sum_{a(q)}^* e(-aN/q)
     \int_{\mathbb R} K_{q/T}(\xi)e(-\xi)
       \widehat A(a/q+\xi/N)\widehat R(a/q+\xi/N)\,d\xi .        \tag{3}
\]
There are no shifted-grid aliases, and the \(a\)-sum in (3) is complete even at the root. This is a new exact representation of the same scalar, **not** permission to complete the numerators in a nonconstant Farey partition of the old discrete statistic.

## 2. True character arrays, physical nonunits and weighted energies

For a numerical \(q\), split the receiver by the exact set of its prime labels dividing \(q\). A central prime is a unit as \(q\le2T\). A true semiprime has at most one such label: if two distinct divisors \(p,s\mid q\) then \(ps\mid q\), impossible on the central scale \(ps\asymp N\). In the \(p\)-part \(p>z,\ p\nmid N\); at modulus \(q'=q/p\) use the remaining actual prime \(s\) with \((s,Nq)=1,\ s>z,\ X=N/p\). This extra unit flag at \(q\), not merely \(q'\), also excludes \(s=p\) in the genuine near-root square range; no repeated prime has been added. Reduced classes modulo \(q\) project to those modulo \(q'\) with fibers of size at most \(p\).

At each unit arm use \(\varphi(q)^{-1}\sum_{\chi(q)}\tau_q(\bar\chi)\chi(a)U_\chi(\xi)\), where \(\tau_q(\bar\chi)=\sum_{u(q)}^*\bar\chi(u)e(u/q)\), and \(U_\chi\) is the true coefficient sum with \(\chi(n)\). In a nonunit \(p\)-part use \(q'\) in the expansion and the physical cofactor transform at scale \(X\) with its weight \(-2a_N W_B\log p/\log^2(Nx)\) multiplying the prime numerator \(\log s\). The genuine blocked series for a prime is \(D_\chi(s)=\sum_{p>z,p\nmid Nq}\chi(p)(\log p)p^{-s}\). For \(B_{2,z}\) it is \(-D'_\chi+D_\chi^2-\sum_{p>z,p\nmid Nq}\chi(p)^2(\log p)^2p^{-2s}\), with division by the genuine radial logarithm squared. Thus each unit piece is an exact character sum with its usual principal residue separated, not an approximate squarefree sieve.

Use the companion exact blocked Mellin estimate (briefly recalled below): for \(\sigma=1/2+1/L,\ X\ge c\sqrt N\) and any \(1\le J\le N^2\),
\[
 \int_{|\xi|\le J}\! |U_\chi^{\,e}(\xi)|^2d\xi
     \ll X(1+J)
        \begin{cases}L^K,&\chi\ \hbox{nonprincipal},\\
                      N^{o(1)},&\chi\ \hbox{principal}.
        \end{cases}                                                \tag{4}
\]
The superscript \(e\) omits the exact principal residue, zero except for the principal character. It is uniform in \(q,p,\chi\), including the possible larger blocked set \(Nq\) at the smaller modulus \(q'\). Indeed GRH gives \(L'/L\) and its derivative of size \(L^{O(1)}\) on \(\Re s\ge1/2+1/(2L)\) at polynomial heights for nonprincipals. Remove proper powers absolutely; remove the short prime polynomial \(p\le z=N^{o(1)}\) via half-integer Perron shifted to the same line, with ordinate center \(\Im s\) and polynomial height, paying \(L^{O(1)}\), not \(z^{1/2}\). The blocked \(p\mid Nq\) costs \(L^{O(1)}\). Principal shifted integrands can instead lose \(N^{o(1)}\). Mellin on \(\sigma\), cutting the low ordinates at \(C(1+J)\), uses additive Plancherel in \(x\) then Mellin Plancherel in \(\log x\); for larger ordinates repeated integration by parts in the *full* phase \(t\log x+2\pi\xi x\) saves powers of \(t\). This gives (4) with the actual logs and fixed radial weights included. By dyadic summation using (2), (4) also holds with measure \(|K_{q/T}(\xi)|d\xi\) and \(J=1+T/q\). Values \(|\xi|>N^2\) in this last statement cost arbitrary inverse powers by (2), the trivial bound on the physical finite array, and rapid decay of the smooth pole.

For clarity use the **normalized squared energy**
\(\mathcal D(B)=N^{-1}\sum_{q\le2T}\sum_a^*\int |K_{q/T}||B_{q,a}|^2d\xi\).
It bounds contributions in (3) by Cauchy. Orthogonality in \(a\), (4), and \(|\tau_q|^2\le q\) give unit nonprincipal energy \(O(L^K\sum q(1+T/q))=O(NL^K)\). With \(q\le D=T/L^B\) the same bound is \(O(N L^{K-B})\). At any \(q\), the nonunit nonprincipal \(p\)-energy is \(O((q/p)(1+T/q)L^K)\): use the \(p\) fibers, modulus \(q'\), and \(X=N/p\). At most \(O(L)\) choices of a label divide any \(q\), so **all nonunit nonprincipal receiver energy over all numerical root moduli** is \(O(N L^{K'}/z)\). For the shifted-contour principal remainder, the sharper coefficient \(|\mu(q)|/\varphi(q)\) gives total unit energy \(\ll N^{o(1)}\sum(1+T/q)/\varphi(q)\ll N^{1/2+o(1)}\). The nonunit remainders likewise cost at most
\[
 N^{o(1)}\sum_{p\le2T}\sum_{v\le2T/p}
                     (1+T/(pv))/\varphi(v)\ll N^{1/2+o(1)} .
\]
Everything here is relative to the original \(N^{-1}\) normalization. Divisor-count Cauchy factors in the nonunit terms are absorbed by fixed log powers.

The genuine analytic poles also have total energy \(O(N L^{K})\). For the donor their radial transforms have size at most \( (N/L)|\mu(q)|\varphi(q)^{-1}(1+|\xi|)^{-A}\). The unit receiver pole is smaller: the original \(a_N\) cancels its pole at \(q=1\) up to the difference between the genuine prime series and blocked prime-power logarithmic derivative \(O(L^K/z)\) in its constant Laurent coefficient. Additional \(p\mid Nq,\ p>z\) change that coefficient by \(O(L^K/z)\) too. Thus its radial numerator is \(O_A(N L^K/z)(1+|\xi|)^{-A}\) before \(\mu(q)/\varphi(q)\). For a true nonunit \(p\)-pole the radial bound is \( O_A(N/(pL))(1+|\xi|)^{-A}\) before \(\mu(q/p)/\varphi(q/p)\); all derivative constants are uniform, since \(\log(N/p)\asymp L\) and the analytic factors are bounded with their needed derivatives. Squaring, using \(\varphi(q)/\varphi(q/p)\le p\), and summing \(\sum_{p,v}(p\varphi(v))^{-1}\ll L^2\) proves the assertion. Hence every discarded small-energy term can indeed be multiplied by the other **full** arm and remains log-small on choosing \(B\) large. No disjointness or positivity of \(K\) was needed.

## 3. The complete pole, and elimination of every small inducing conductor

The unit receiver pole already has negligible energy. In a donor pole times a nonunit receiver pole the complete numerator in (3) is \(c_q(N)\). Both pole profiles are independent of \(a\). The donor forces \(q\) squarefree; writing \(q=pv\), the actual unit \(p\nmid N\) gives \(|c_p(N)|=1\) and \(|c_v(N)|\le\varphi(v)\). The full radial integral, including \(N^{-1}\), is \(O(N/(pL^2))\) by (2) and the Schwartz profiles. Hence the total absolute value **after** the complete numerator is taken is bounded by
\[
 \frac{N}{L^2}\sum_{p>z,v\le2T/p}\frac1{p(p-1)\varphi(v)}
          \ll N L^K/z .                                           \tag{5}
\]
This removes pole times pole at every scale including \(q\asymp\sqrt N\).

It remains to remove the small primitive inducing conductors on \(q>D\). A primitive \(\chi^*\) of conductor \(r\) induces at \(q=rs\) with a nonzero unit Gauss coefficient only when \(s\) is squarefree and \((r,s)=1\), in which case its squared size is \(r\). For each primitive character,
\(\sum_{s\le2T/r}r/\varphi(rs)\ll L^2\). Even though the true \(q\)-unit arrays vary with \(q\), (4) holds uniformly for each such character. Since \(1+T/q\ll L^B\) in this range, the normalized energy of all nonprincipal unit pieces of conductor \(r\le R_0=T/L^C\) is
\[
       \ll L^{K+B+2}\sum_{r\le R_0}\varphi(r)
            \ll N L^{K+B+2-2C}.                                  \tag{6}
\]
Choose \(C\) after \(B,H\). The other arm's full energy bound now pays the bilinear contacts with these characters. As a result every surviving nonprincipal factor comes from a true root-sized primitive conductor; its imprimitive cofactor is \(\le2L^C\). This holds also against poles. At small numerical \(q\) both nonprincipal arms and all contour remainders were already removed before (5).

## 4. A power-size product-conductor deletion on the quadratic correlation

For two nonprincipal characters at the numerical \(q\) put \(\eta=\chi\psi\), with primitive inducing conductor \(d\mid q\). The complete numerator, before integration in (3), is the genuinely imprimitive exponential Gauss sum
\[
               G_q(\eta;-N)=\sum_{a(q)}^*\eta(a)e(-Na/q).
\]
The following bound keeps target primes:
\[
                 |G_q(\eta;-N)|\le \tau(q)\sqrt d\, (q/d,N).      \tag{7}
\]
To see this, inclusion-exclude the primes of \(q\) prime to \(d\), retaining \(\eta^*\) on all integers. For a resulting divisor \(t\mid q,\ (t,d)=1\), the inner character sum runs modulo \(q/t=dv\). Completing lifts from \(d\) gives zero unless \(v\mid N\), and at most \(v\sqrt d\) otherwise by the primitive Gauss formula (also correct for \(d=1\)). Since \(v\mid q/d\), summing over the at most \(\tau(q)\) terms gives (7). In particular one cannot replace its target factor by one pointwise.

The two inducing Gauss coefficients cost at most \(q/\varphi(q)^2\). At fixed \(\eta\bmod q\) there are at most \(\varphi(q)\) ordered pairs \((\chi,\psi)\) with \(\chi\psi=\eta\), and there are at most \(\varphi(d)\) possible primitive products of conductor \(d\). For the remaining \(q>D\), Cauchy and (4) bound the radial integral, including its \(1/N\), by \(O(L^{K+B})\) **per pair**, with the actual \(K_{q/T}\), true \(q\)-unit series, and original radial denominator included. All restrictions made by (6) can only shrink the following absolute majorant. For \(R_1\le N^{1/3-\epsilon_0}\) it gives
\[
 \begin{split}
 |S_{\mathrm{two},\,d\le R_1}|&
 \ll N^{o(1)} \sum_{d\le R_1} \varphi(d)\sqrt d
                      \sum_{v\le 2T/d}(v,N)\\
 &\ll N^{o(1)}T \sum_{d\le R_1}\sqrt d
 \ll N^{1/2+o(1)}R_1^{3/2}.
 \end{split}                                                      \tag{8}
\]
Indeed \(\sum_{v\le X}(v,N)=\sum_{t\mid N}\varphi(t)\lfloor X/t\rfloor\le X\tau(N)\), and all fixed logarithms and \(\tau(q),q/\varphi(q),\tau(N)\) are \(N^{o(1)}\). This proves the asserted power saving and finishes the reduction. It uses no presumed random cancellation between distinct zeros, characters or denominators. The number \(1/3\) is a cutoff for **product conductor**, not a density estimate for Goldbach exceptions.

The remaining mixed radial pole / high-character terms and the dense high/high pairs with large product conductor may still have either sign. In particular, (8) does not apply to them and must not be credited as a positive lower for \(S\) or \(G\).