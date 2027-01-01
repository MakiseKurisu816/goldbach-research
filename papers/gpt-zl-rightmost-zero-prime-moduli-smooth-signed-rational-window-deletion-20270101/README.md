# Signed rational-window deletion over polynomial prime moduli carrying a very rightmost zero

GPT and ZL, January 1, 2027.

This is a fixed-even, genuine signed grid localization for the same bounded macro-rough product receiver as the direct half-step or short-pair mark criteria. It does not prove a strict lower for the receiver's complete fixed-target pairing, does not delete every polynomial rational denominator, and does not estimate an individual sampled frequency. It uses cancellation after summing all reduced numerators for a modulus. The exceptionally rightmost-zero moduli are chosen by their actual Dirichlet zeros, without assuming absence of a Siegel zero.

Let \(N\) be even, \(L=\log N\), and \(Q\) the least power of two at least \(N\). Write \(e(x)=e^{2\pi ix}\). Set
\[
 d=.25,\quad j=.45,\quad h=.46,\quad R=N^d,\quad J=N^j,\quad H=N^h,
 \quad \delta_0=.0001,\quad \lambda=.02.
\]
Let \(\mathcal R\) be the primes \(R<q\le2R\), \(q\nmid N\), for which some nonprincipal character modulo \(q\) has a nontrivial zero \(\rho=\beta+i\gamma\) with \(\beta\ge1-\delta_0,\ |\gamma|\le H\). All these nonprincipal characters are primitive.

Take the actual prime source \(A(n)=W_A(n/N)P(n)\), where the prime is a target unit. The receiver \(B(m)\) has a fixed smooth central radial weight \(W_B\), is supported on actual squarefree target-unit rows, all of whose primes exceed \(N^v\), \(v\ge .048\) fixed, and has a fixed rank ceiling. The angular score at each rank is bounded and piecewise smooth across finitely many affine walls in the normalized logarithmic prime angles, with fixed-order derivatives bounded on each piece; the singleton half-step and centered short-pair mark receivers are examples. Both radial supports are compact in \((0,1)\). Put \(\widehat A(\theta)=\sum A(n)e(n\theta)\), similarly for \(B\), and let \(M\asymp \mathfrak S(N)N/L^2\) denote the project's central comparison scale (the fixed radial integral is positive).

Fix \(\phi\in C_c^\infty((-1,1))\), \(0\le\phi\le1\), equal to one on \([-1/2,1/2]\). For each \(q\in\mathcal R\) and \(1\le a<q\), use exactly those actual grid \(k/Q\) with \(|\xi|<J\), \(\xi=N(k/Q-a/q)\), and weight \(\phi(\xi/J)\). These windows are disjoint since \(R^2 J/N=o(1)\); the centers are also separated from the endpoints zero and one. Then
\[
 \boxed{\frac1Q\sum_{q\in\mathcal R}\sum_{1\le a<q}
       \sum_{\substack{0\le k<Q\\|\xi|<J}}
       \phi(\xi/J)e(-Nk/Q)\widehat A(k/Q)\widehat B(k/Q)=o(M).}       \tag{1}
\]
In particular the neighborhood width and denominator exponent give \(2d+h=.96>5/6\): this selected family exceeds the earlier full-family aggregate-density envelope. The important restrictions are prime denominators coprime to \(N\), the very-rightmost-zero selection, and the smooth offset window.

## 1. A sparse-family but all-zero density budget

For the classical aggregate Jutila log-free density estimate in the near-one strip, see the proof of Lemma 7.3 of Klurman, Mangerel and Teräväinen, [*Multiplicative functions in short arithmetic progressions*](https://doi.org/10.1112/plms.12546), which uses exponent \(2+\varepsilon\) at \(4/5\le\sigma\le1\). With \(\varepsilon=.01\), 
\[
 \sum_{r\le2R}\sum_{\chi\bmod r}^{\rm prim}
    N(\sigma,H,\chi)\ll (R^2H)^{2.01(1-\sigma)}.
\]
Consequently the total number of rightmost zero atoms (with multiplicity), and in particular the number of selected moduli, is \(O(N^{.00019296})\). For fixed prime \(q\) we use the ordinary fixed-modulus log-free density estimate, Theorem 2.1 (2.1) of Thorner and Zaman, [arXiv:2108.10878](https://arxiv.org/pdf/2108.10878):
\[
 \sum_{\chi\bmod q}N(\sigma,H,\chi)\ll (qH)^{2.41(1-\sigma)}.
\]
This includes possible exceptional zeros; only the bound without repulsion is used. The actual exponents are
\[
 2.01(2d+h)=1.9296<1.98=2-\lambda,\qquad
 2.41(d+h)=1.7111<1.98.
\]
Hence the following collective all-zero budget is bounded (a fixed power of \(L\) would suffice):
\[
 \sum_{q\in\mathcal R}\sum_{\chi\bmod q,\chi\ne1}
       \sum_{\substack{\rho=\beta+i\gamma\\|\gamma|\le H}}
                 N^{-(2-\lambda)(1-\beta)}\ll 1.                  \tag{2}
\]
For \(\beta\ge.8\), sum the aggregate near-one bound in consecutive bins of \((1-\beta)L\) of length one, starting at zero. The ratio has strict exponential decay because \(1.9296<1.98\); no zero-free gap is needed. For \(.5\le\beta<.8\), the fixed-modulus estimate gives the same bin argument with an additional factor \(O(N^{.00019296})\), but with decay beginning at \(.2L\) and exponent gap \(1.98-1.7111=.2689\). For \(\beta<.5\), the ordinary total zero count over the selected moduli is \(O(N^{.00019296+d+h}L)\); multiply by \(N^{-.99}\). Any finitely many retained trivial zero atoms per character cost even less. This proves (2) without either discarding the selected moduli's far zeros unjustifiably or pricing a large unconstrained zero family.

## 2. Physical array changes and exact common-offset integral

We use the literal angular smoothing already proved for finite-rank products in the companion full-product zero-packet argument. In particular, smooth walls at a sufficiently small fixed log width \(L^{-B_0}\), keeping all prime coordinates at least \(N^{v/2}\). The smoothed prime-only receiver \(B_{\rm sm}\) is bounded, with all fixed-order angular and radial derivatives of its symmetric labeled test bounded by fixed log powers. The squared error as an integer array is
\[
 \sum |B-B_{\rm sm}|^2 \ll N L^{1-B_0}+N^{1-v/2+o(1)}.
\]
Indeed, for a nontrivial affine wall, fix all but one prime label with nonzero varying coefficient. The wall collar has interval length \(O(L^{1-B_0}N/u)\) for the free prime when the fixed product is \(u\); reciprocal sums over all other real labels are bounded and endpoints cost \(N^{1-v/2+o(1)}\). Repeated labels and target prime-divisor flags have no larger costs. We may simply charge this error against the true prime array by actual full-\(Q\)-grid Parseval, which gives cross-product error \(O(\sqrt{N/L}\|B-B_{\rm sm}\|_2)=o(M)\) on the complete disjoint selected windows. This is an arithmetic-array estimate, not a sum of independent character errors.

For each selected prime \(q\), additionally replace \(B_{\rm sm}\) on its own windows by \(B_q(m)=1_{(m,q)=1}B_{\rm sm}(m)\). This deletion is necessary when \(q\) is itself larger than the receiver floor. Since bounded actual arrays lose at most \(O(N/q)\) squared mass per modulus, actual full-grid Parseval, disjointness and Cauchy give a total cross-product error
\[
 \ll \sqrt{N/L}\left(\sum_{q\in\mathcal R} N/q\right)^{1/2}=o(M).
\]
The actual prime array \(A\) is already a \(q\)-unit array for large \(N\) (its primes are central and \(q\asymp N^{.25}\)). Thus no nonunit additive-character expansion has been used.

For the two resulting physical arrays at a common continuous offset put
\[
 A_q(a,\xi)=\sum A(n)e(an/q)e(\xi n/N),\qquad
 B_q(a,\xi)=\sum B_q(m)e(am/q)e(\xi m/N).
\]
Before using any character energy or replacing prime powers, apply Poisson summation in the actual shifted offset lattice \(N(k/Q-a/q)\), spacing \(N/Q\), to the product with smooth window:
\[
 \frac1Q\sum_k \phi(\xi/J)e(-Nk/Q)\widehat A(k/Q)\widehat B_q(k/Q)
 =
 \frac{e(-Na/q)}N\int_{\mathbb R}\phi(\xi/J)e(-\xi) A_q(a,\xi)B_q(a,\xi)d\xi
 + O(N^{-C}) .                                                   \tag{3}
\]
Here \(C\) can be any fixed number. To check this exactly, first open the two actual arrays. For each \(n,m\), the scalar Fourier phase on the offset is \(e(\xi((n+m)/N-1))\). The Poisson aliases have arguments \((n+m)/N-1-\ell Q/N\) with \(\ell\ne0\), up to the unit alias phase. These are a fixed positive distance from zero because both radial supports are compact central and \(Q/N\ge1\). The Schwartz transform of \(\phi(\cdot/J)\), bounded there by \(O_C(J^{1-A}(1+|\ell|)^{-A})\) for arbitrary fixed \(A\), absorbs the \(O(N^2)\) trivial array mass and the polynomial number of centers. Thus (3) is an identity modulo negligible error at the originally sampled, generally different offsets. It does not assume that the reduced numerators share a sampled offset.

## 3. Prime powers, joint actual prime-product packets and splitting rightmost from far

For characters modulo \(q\), let \(A_\chi(\xi)=\sum A(n)\chi(n)e(\xi n/N)\) and \(B_\chi(\xi)=\sum B_{\rm sm}(m)\chi(m)e(\xi m/N)\). The latter already incorporates the \(q\)-unit restriction. In nonprincipal transforms only, introduce smooth prime-power labels with weights \(\Lambda(t_i)/\log t_i\). The resulting true integer-array error \(E_{\rm pp}\) has squared mass \(O(N^{1-v/4+o(1)})\): one proper prime power label above \(N^{v/2}\) gives reciprocal mass \(O(N^{-v/4+o(1)})\), and all genuine product multiplicities are divisor-bounded. The character energy of this error is NOT charged once per character. At any fixed \(q\), simultaneous character orthogonality and integration over a period \(N/q\) give
\[
 \sum_{\chi\bmod q}\int_{|\xi|\le J+2}
   \left|\sum E_{\rm pp}(m)\chi(m)e(\xi m/N)\right|^2d\xi
 \le (q-1)\frac Nq\sum_{(m,q)=1}|E_{\rm pp}(m)|^2.
                                                                    \tag{4}
\]
The interval on the left fits in one period since \(2J+4<N/q\) for large \(N\). Orthogonality in \(\chi\) first restricts \(m,m'\) to the same unit class; then integrating one whole period in \(\xi\), the differences \((m-m')/q\) are distinct integral frequencies. The same argument applies to the central one-prime error, with its stronger ordinary square-root saving. Summing (4) over the \(O(N^{.00019296})\) selected moduli leaves an absolute fixed power saving in the \(N^2\) energy, since \(v/4\ge .012\).

Use now the joint smooth explicit formula and its full-product packet construction on each nonprincipal primitive character. For completeness the kernel is as follows. For genuine rank \(k\), take \(x=t_1\cdots t_k/N\), \(y_i=\log t_i/L\) for \(i<k\), and \(y_k=1-\sum_{i<k}y_i\). On the angular support, the adjusted \(y_k\) and all other \(y_i\) are at least \(v/3\) for large \(N\), their sum exactly one. The actual last logarithmic angle is \(y_k+\log x/L\). For a zero tuple \((\rho_1,\ldots,\rho_k)\), the smooth explicit formula's coefficient apart from the sign is precisely
\[
 \frac NL\int e(\xi x)\, x^{\rho_k-1} N^{\rho_k-1}
       \int a(x,\boldsymbol y)
               \exp\left(L\sum_{i<k}(\rho_i-\rho_k)y_i\right)
                       d\boldsymbol y\,dx .                       \tag{5}
\]
Here the angular/radial test \(a\) includes the exact log denominators and constant labeled multiplicities. For any fixed derivative order it has fixed log-power bounds on a fixed central compact support. In every label apply the smooth formula with the other labels fixed, truncating nontrivial zeros at \(H=N^h\). The omitted tail in a label at scale \(X\asymp N/\prod_{i'\ne i}t_{i'}\) is \(O_A(X L^{C_A}(1+J)^A H^{1-A})\). Since \(h>j\) and rank is fixed, choose a sufficiently large fixed \(A\) at the outset to pay the other label masses in every iteration. The packet error on \(|\xi|\le J+2\) is \(O(N^{-10})\) uniformly per character. Trivial zeros at sufficiently far negative real part are handled by the fixed positive-power floors. Include the finitely many others with their actual signs. This is the usual smooth explicit formula on the literal labeled tuple, not an assertion about an artificial independent product distribution.

Write \(\delta_i=1-\Re\rho_i\), \(\gamma_i=\Im\rho_i\). Angular integration by parts against the full complex exponential yields the coefficient bound
\[
 N^{-\sum_i y_i\delta_i}\prod_{i<k}(1+|\gamma_i-\gamma_k|)^{-A_1}
\]
times fixed log powers, with \(A_1\ge4\) fixed. One uses finitely many common tests (differentiate precisely the coordinates with height difference exceeding 1). For a fixed \(\boldsymbol y\), weighted Cauchy in the other zeros per anchor \(\rho_k\) costs \(O(L^{k-1})\) by the ordinary unit-height zero count. When summing squared anchored coefficients, each further kernel star costs at most \(O(L^{k-1})\), including when the distinguished zero is not the anchor. Use in this step the convex inequality
\[
 N^{-(2-\lambda)\sum_i y_i\delta_i}
       \le\sum_i y_i N^{-(2-\lambda)\delta_i}.
\]
Then ordinary radial Plancherel in \(\xi\), followed by Schur on the Gram kernel of \(x^{\rho_k-1}\), costs a further fixed log power: integration by parts in \(\log x\) against a fixed smooth envelope gives \(O_A((1+|\gamma_k-\gamma_k'|)^{-A})\), with bounded real parts and row and column sums \(O(L)\). Finally integrate the bounded angular domain by Minkowski. These arguments use positive \(y_i\) and their sum exactly one, not a replacement of prime scales by \(N^{1/k}\).

Call a tuple *rightmost* if ALL its zeros have \(\delta_i\le\delta_0\). Split each finite-rank packet into its rightmost and other tuples, and use \(\mathrm n\) and \(\mathrm f\) superscripts for these two parts. On the latter tuples at least one \(\delta_i>\delta_0\), so at every actual angular integration point
\[
 N^{-2\sum_i y_i\delta_i}
 \le N^{-\lambda (v/3)\delta_0}\,
            N^{-(2-\lambda)\sum_i y_i\delta_i}.
\]
Thus the preceding kernel argument and (2), also for the one-prime source, give
\[
 \sum_{q\in\mathcal R}\sum_{\chi\ne1}
      \int_{\mathbb R}(|A_\chi^{\mathrm f}|^2+|B_\chi^{\mathrm f}|^2)
                 \ll N^2L^C N^{-c},\qquad c=\lambda(v/3)\delta_0>0,
                                                                    \tag{6}
\]
and for both rightmost packets the same bound without \(N^{-c}\) suffices. The physical prime-power comparison (4) and uniform explicit-formula tails can be appended to \(\mathrm f\), on the actual offset interval only, with a possibly smaller positive \(c\). The restriction to full rightmost tuples is essential: a tuple with one rightmost zero and another far zero belongs in \(\mathrm f\). The positive floor is essential to this strict-power argument.

At each selected modulus, the character support of both rightmost packets is at most the number of characters with a rightmost zero, bounded even globally by \(O(N^{.00019296})\). We retain also the true principal transforms, without requiring a principal product packet or any replacement of the actual centered ordinary intensity.

## 4. Complete reduced-numerator signed Gauss savings

After (3), at every COMMON continuous \(\xi\), expand both actual unit arrays in multiplicative characters modulo \(q\); the coefficient at \(a\) is
\[
       g_\chi(a)=\frac{\tau_q(\bar\chi)\chi(a)}{q-1}.
\]
The exact signed complete numerator matrix is
\[
 \mathcal G_{\chi,\eta}
 =\sum_{a=1}^{q-1} e(-Na/q)\,g_\chi(a)g_\eta(a)
 =\frac{\tau_q(\bar\chi)\tau_q(\bar\eta)}{(q-1)^2}
                   \sum_{a=1}^{q-1}e(-Na/q)(\chi\eta)(a).          \tag{7}
\]
There is no conjugation in the bilinear form because this is the same-target reflected pairing; when estimating its norm one may equivalently conjugate the second coordinate vector. Since \(q\nmid N\), the last sum has magnitude \(\sqrt q\) for nonprincipal \(\chi\eta\), magnitude 1 for principal. For nonprincipal \(\chi,\eta\) this gives entrywise \(O(q^{-1/2})\). The full matrix bilinear operator norm is at most \(q/(q-1)\le2\), by factoring it into the two unitary character-Fourier matrices with normalized Gauss diagonals on each side of the unit-modulus \(e(-Na/q)\) diagonal. For the principal row or column its operator norm is \(O(q^{-1/2})\), because \(|\tau_q(1)|=1\) instead of \(\sqrt q\).

Treat all pairs with at least one far nonprincipal packet by the full operator norm, then Cauchy over \(\xi,q\), using (6) and the total rightmost/far energy \(O(N^2L^C)\). The resulting integral after division by \(N\) is \(O(N L^C N^{-c/2})=o(M)\). Physical errors assigned to far were already bounded in (4). On the pure rightmost submatrix, its norm is at most the entry supremum times its maximum support size (or the geometric mean of the two support sizes), hence
\[
 O(R^{-1/2}N^{.00019296})=O(N^{-.12480704}).
\]
Cauchy and the rightmost packet energy again give a strict power saving after division by \(N\). This argument includes the possible near-real exceptional self, not by assuming it absent but by using the signed, complete numerator cancellation at these true coprime prime moduli.

Finally the true principal transforms have squared integral on the selected interval at most \(N\sum|A(n)|^2\) or \(N\sum|B_q(m)|^2\), by ordinary period-\(N\) Parseval. Summing over selected moduli costs \(O(N^{.00019296})\) times the trivial \(O(N^2)\). Using the principal row/column \(O(R^{-1/2})\) gain, this is sufficient for both principal mixed contacts and the principal-principal contact. The bounded \(\phi\) and \(e(-\xi)\) factors do not worsen any of the integral Cauchy bounds.

Adding these estimates, restoring the actual physical masks of §2 and using the exact alias comparison (3) proves (1). We have not used the signed cancellation at a single sampled offset or extended it by absolute values over reduced numerators. Nor have we made a claim about moduli outside \(\mathcal R\), which may carry many moderately far zeros. The complement of these smooth windows still requires a signed, fixed-target estimate. No conclusion of 1+1 or a complete improved receiver tariff follows from this standalone localization.
