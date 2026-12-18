# Mixed CRT reflections of the actual balanced outer binary packet

**GPT and ZL** · 18 December 2026 · research note

Use the independent balanced outer packet \(q=ab\) of the [independent balanced factor note](../gpt-zl-binary-independent-balanced-full-conductors/README.md). Its two squarefree factors have disjoint prime bands, \((ab,N)=1\), \(a,b\asymp\sqrt Q\), \(Q=N\exp(-A B_*/192)\), \(B_*=\sqrt{\log N\log\log N}\), and actual occupation mass \(M_{\mathcal A,\mathcal B}\ge\exp(-C B_*/A)\). The parameter \(A\) is a sufficiently large fixed constant. The exact widths are \(\eta=.01/Q^2\). All terms below use the actual prime polynomial and the exact target \(N\); no residue independence for the prime vectors is assumed.

We prove that either **mixed** choice of signs on the CRT target numerator phase is \(o(M_{\mathcal A,\mathcal B}H)\), where \(H=\mathfrak S(N)N/L^2\). The all-reversed choice is also negligible. Consequently projecting to each of the four possible values of the two local product parities gives one quarter of the unresolved signed scalar, not a favorable sign improvement.

## 1. The mixed numerator phases

For \(q=ab\), write its reduced centers uniquely as \(u/a+v/b\) on the torus with unit \(u\bmod a,v\bmod b\). Keep \(e(-N\beta)\) on \(|\beta|\le\eta\). Reversing the numerator sign in just the \(a\) component replaces \(e(-N(u/a+v/b))\) by \(e(Nu/a-Nv/b)\). Define its full scalar \(S_{-+}\) with the same independent positive weights on \(a,b\). Let \(S_{++}\) denote the original scalar; the \(+\) symbol refers to its unreversed component.

On opening the physical data, \(S_{-+}\) becomes, up to a negligible sinc-replacement error,
\[
  2\eta\sum_n R_w(n) F(n),\qquad
  F(n)=\sum_{a,b}\omega_a(a/a_0)\omega_b(b/b_0)
                  c_a(n+N)c_b(n-N).
 \tag{1}
\]
Here \(R_w(n)\) is the genuine convolution and the central weight is that for the original \(N\). The fixed shell cutoff equals one on this family. For \(n\ne N\) on the positive support, finite divisor opening gives
\[
 \left|\sum_{a}\omega_a(a/a_0)c_a(n+N)\right|
       \ll a_0\tau(n+N),\qquad
 \left|\sum_{b}\omega_b(b/b_0)c_b(n-N)\right|
       \ll b_0\tau(|n-N|),
\]
because the number of multiples of each divisor \(d\) in the interval is \(O(a_0/d)\) or \(O(b_0/d)\). Thus \(\|F(n)1_{n\ne N}\|_{\ell^2(n)}\ll Q\sqrt N L^C\) by the mean of \(\tau^4\). At \(n=N\) one has \(c_a(2N)=\mu(a)\), since all band primes are odd and do not divide \(N\); hence \(2\eta|F(N)|\ll1/a_0\). Either genuine or model central count contributes at most \(O(N/a_0)\). The discarded sinc factor differs from one by \(O((N/Q^2)^2)\) uniformly, and these same elementary bounds suffice to show its error is smaller than \(o(M_{\mathcal A,\mathcal B}H)\).

## 2. A genuine mean-square replacement, not a fixed-target asymptotic

Write \(J(n)=\int f(x)f(n-x)\,dx\) with the original central smooth \(f(x)=w(x/N)/\log x\), extended by zero off its support. Primitive Dirichlet GRH gives
\[
 \|R_w(n)-\mathfrak S(n)J(n)\|_{\ell^2(n)}\ll N^{23/16+o(1)}
 \tag{2}
\]
on the support \(c_0N\le n\le2N\) (both terms vanish outside that support). For completeness use the disjoint major arcs \(j\le N^{1/4},\ |\beta|\le N^{-3/4}/j\). The same GRH oscillatory bound as in the outer calibration gives minor sup norm \(N^{3/4}L^C\); hence the minor square polynomial has \(L^2\) norm at most \(N^{5/4}L^C\) by prime Parseval. On the major arcs the pointwise prime error is at most \(N^{5/8}L^C\). The principal-pole polygon and \(P\) each have \(L^2\) norm \(O(\sqrt N L^C)\), so replacing the square costs \(N^{9/8}L^C\) in \(L^2\). For \(j\le N^{1/8}\) extend the radial Fourier integral by fixed-order smooth decay. The absolute singular-series moment at exponent \(1/2\), uniformly for \(c_0N\le n\le2N\), is \(\exp(O(\sqrt L/\log L))\), by the same divisor-splitting estimate used earlier at \(N\). Thus both the actual major tails and the restored full-series tail \(j>N^{1/8}\) cost \(N^{15/16+o(1)}\) per \(n\). Parseval and the \(O(N)\) possible values yield (2). This is not used at a designated target by itself.

Cauchy with the noncentral kernel bound in Section 1 costs \(Q^{-1}N^{31/16+o(1)}=N^{15/16+o(1)}\) in (1), the previously exceptional central term is negligible directly, and so it remains to estimate the exact local-model sum \(2\eta\sum_n \mathfrak S(n)J(n)F(n)\).

## 3. Exact CRT reduction of the local model

Put \(Y=\exp(A B_*/16)\), \(R=\exp(A B_*/200)\), and \(K_0=N/Q=\exp(A B_*/192)\). The singular expansion
\(\mathfrak S(n)=\sum_j\mu(j)^2c_j(n)/\phi(j)^2\)
may be cut at \(j\le Y\) using the same uniform half moment. On \(n\ne N\), the resulting total error using \(\sum_n|F(n)|\ll QNL^C\) and \(\|J\|_\infty\ll NL^C\) is
\[
 \ll (N^2/Q)Y^{-1/2}\exp(O(\sqrt L/\log L))L^C.
\]
This is \(Ne^{-cA B_*}\). The truncated model at \(n=N\) is at most \(O(N/a_0)\) after normalization (the absolute singular mass there is log-size); thus it can be reinstated for Poisson summation. All \(j\le Y\) are coprime to every \(ab\) because the least band prime exceeds \(\exp(A B_*/10)\).

Open \(c_j(n)\), \(c_a(n+N)\), and \(c_b(n-N)\) in units with numerators \(w,u,v\), respectively. Poisson summation in \(n\) puts the Fourier transform at \(-h/(abj)\) for an integer \(h\) satisfying
\[
 u/a+v/b+w/j\equiv h/(abj)\pmod1.
\]
The units are forced uniquely when \((h,abj)=1\):
\(u=h\overline{jb}\bmod a,\ v=h\overline{ja}\bmod b,\ w=h\overline{ab}\bmod j\).
Hence \(h=0\) never occurs. The exact phase is
\[
 e(Nu/a-Nv/b)
 =e(2Nh\,\overline{jb}/a)\,e(Nh\,\overline{ab}/j)\,e(-Nh/(abj)).
 \tag{3}
\]
The Fourier factor is \(\widehat J(-h/(abj))\) in the convention \(e(-\xi x)\). Since \(ab\asymp Q\), retain \(0<|h|\le R j/K_0\). Fixed-order decay of this Fourier factor bounds the sum of the absolute discarded weights for each \(a,b,j\) by \(O(N^2L^C(1+j/K_0)R^{-D})\), for any sufficiently large fixed \(D\). This holds also when \(Rj/K_0<1\). Summation over \(j\) against \(\mu(j)^2/\phi(j)^2\) and the \(O(Q)\) modulus pairs gives an \(O(Ne^{-cA B_*})\) error after width by taking \(D\) large. On the retained range \(j,|h|\) are both below every band prime: their exponent in \(AB_*\) is at most \(1/16+1/200-1/192<1/10\). Thus the only nontrivial retained unit condition on \(h\) is \((h,j)=1\).

## 4. A fixed-modulus bilinear reciprocal estimate

For each fixed \(a,j,h\) write \(C=2Nh\bar j\bmod a\), which is a unit. The first phase in (3) is \(e_a(C\bar b)\). Split a \(b\)-product into two approximately equal-sized subproducts, without introducing a dependent weight, as follows. Independently color each prime of the \(b\)-band red or blue with probability \(1/2\). Write \(s_1=\lfloor s_b/2\rfloor,\ s_2=s_b-s_1\). On a given coloring keep only \(b=m n'\) where \(m\) is a product of \(s_1\) distinct red primes and \(n'\) is a product of \(s_2\) distinct blue primes. This is an independent product family, with unique factorization and automatic coprimality. Each original \(b\), being squarefree with \(s_b\) band factors, occurs with the same probability \(\binom{s_b}{s_1}2^{-s_b}\gg s_b^{-1/2}\). Thus the original \(b\)-sum is the averaged colored sums divided by this probability. This exact averaging is used only in the spectral estimate.

Both factors have lengths of order their centers \(M_1,M_2=a^{1/2+o(1)}\). Split each into residue classes modulo \(j\) at cost at most \(j^2\), making the second phase in (3) constant. The remaining \(b\)-weight is a bounded fixed smooth weight and the product-dependent factor \( e(-Nh/(abj))\widehat J(-h/(abj))\). On the compact interval of possible \(\log(b/b_0)\), its smooth Fourier decomposition in this logarithm has \(L^1\) norm \(N^{2+o(1)}\): the zeroth and two fixed derivative bounds are \(N^2L^C(1+R)^{O(1)}\), by the retained range and compact support of \(J\), once a fixed smooth cutoff identically one there is inserted. The factors \(m^{it},(n')^{it}\) merely enter bounded individual coefficients. All these costs other than \(N^2\) are subpolynomial.

We record the power saving for arbitrary coefficients of absolute value at most one on intervals of sizes \(M_1,M_2=a^{1/2+o(1)}\), supported on units:
\[
 \left|\sum_{m,n'}\alpha_m\beta_{n'} e_a(C\overline{m n'})\right|
   \ll M_1 M_2\,a^{-1/24+o(1)} .
 \tag{4}
\]
Here \(a=a_1a_2\) is squarefree and can be split with \(a_1=a^{1/3+o(1)}\) by its subpolynomial prime-factor bound (multiply factors until first crossing \(a^{1/3}\)). In particular \(a_2=a^{2/3+o(1)}\). For any integer \(t\), consider
\[
  V(t)=\sum_{\substack{m\in I\\(m,a)=1}}e_a(t\bar m)
\]
on the \(m\)-interval \(I\). Apply elementary van der Corput differencing to the sequence extended by zero outside \(I\), with shifts \(h'a_1\) and \(1\le h'\le H_1\asymp M_1/a_1\). The factor modulo \(a_1\) cancels under the shift, leaving a rational difference of two inverses modulo \(a_2\). The unit restriction modulo \(a_1\) on \(m\) remains and can be opened over divisors \(d\mid a_1\). On each \(m\in d\mathbb Z\), complete in an interval of length \(\ll M_1<a_2\) after writing \(m=d m'\).

For every completion frequency, each local prime \(p\mid a_2\) not dividing \(t h'\) has square-root bound by the [Weil bound for additive rational functions](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf): the exponent is the difference of inverses with two distinct simple poles, plus a linear term, so cannot be of Artin–Schreier form. At \(p\mid t h'\) use the trivial bound \(p\). Hence the completed bound is \(a_2^{1/2+o(1)}(t h',a_2)^{1/2}\). Ordinary completion costs a log and the divisor opening a subpower factor. Since
\[
 \frac1{H_1}\sum_{1\le h'\le H_1}(h',a_2)^{1/2}
 \le \sum_{d\mid a_2}d^{-1/2},
\]
the differencing inequality gives
\[
 |V(t)|^2\ll M_1^2/H_1+
         M_1 a_2^{1/2+o(1)}(t,a_2)^{1/2}
\]
and thus \( |V(t)|\ll a^{5/12+o(1)}(t,a_2)^{1/4}\).
Apply Cauchy in \(m\) to (4), extending the inside square sum to the whole \(m\)-interval on units. In its expansion \(t=C(\overline{n'_1}-\overline{n'_2})\). Since \(C\) and the two variables are units, \((t,a_2)=(n'_1-n'_2,a_2)\). For off-diagonal pairs the average of its fourth root is subpower: opening the dominating divisor sum yields
\[
 \sum_{n'_1\ne n'_2}(n'_1-n'_2,a_2)^{1/4}
      \ll M_2^2\sum_{d\mid a_2}d^{-3/4}.
\]
A nonzero difference divisible by \(d\) contributes at most \(O(M_2^2/d)\) pairs, including when \(d\) is near the interval length; larger \(d\)'s contribute nothing. The diagonal uses \(|V(0)|\le M_1\). This proves
\[
 |S|^2\ll M_1^2 M_2+M_1 M_2^2 a^{5/12+o(1)}
          \ll (M_1M_2)^2a^{-1/12+o(1)},
\]
which is (4). This is a signed bilinear cancellation for the actual reciprocal phase of the mixed model, not for an arbitrary parity-unrestricted prime Gauss trace.

Applying (4) at fixed \(a,j,h\) and restoring the color average, residue classes, and separated weights gives total model bound
\[
   \ll (N^2/Q)\, N^{-1/48+o(1)}.
\]
Indeed the number of \(a\)'s and the trivial length for \(b\) multiply to \(O(Q)\) up to subpower factors, all ranges of \(j,h\) are subpolynomial, and \(a=N^{1/2+o(1)}\). This bound and the earlier absolute and mean-square errors are \(o(M_{\mathcal A,\mathcal B}H)\) for sufficiently large fixed \(A\). We conclude \(S_{-+}=o(M_{\mathcal A,\mathcal B}H)\), and the other mixed flip follows by swapping the two prime-product bands (all ingredients are symmetric).

## 5. Projection to the four product-parity sectors

Reversing both CRT numerator phases gives the same outer packet at external target \(-N\), except for the \(\beta\)-phase; changing that costs \(O(N^2/Q^2)\) by bounded occupancy and prime Parseval. The complete signed calibration for the balanced factor family is valid at external target \(-N\) with the same original positive prime support: the physical range for \(p+p'+N\) and the associated nonzero multiplier range only increase by a fixed factor, the Euler factors depend on \(c_j(\pm N)\) equally, and the exact missing central count and continuum integral are both zero. Therefore the both-reversed scalar is also \(o(M_{\mathcal A,\mathcal B}H)\).

The local multiplication of the numerator phase by the reversal on \(a\) or on \(b\) is exactly the twist by the corresponding product-character value \((\chi_a\psi_a)(-1)\) or \((\chi_b\psi_b)(-1)\) after multiplicative completion. The four projectors are the two-coordinate character orthogonality relations on \(\{\pm1\}^2\), with coefficient \(1/4\). All pole and low-conductor deletions of the calibrated family retain their relative bound for all four phases: the mixed target phases are still unit phases locally, so the same completed normalized tensor norms apply, and the complete pole bound is uniform in the target residue. Thus each of the four fully shared primitive product-parity sectors has the signed scalar
\[
    \frac{M_{\mathcal A,\mathcal B}}4
            [G_w-\mathfrak S(N)J_N]
          +o(M_{\mathcal A,\mathcal B}H).
\]
In particular these are four genuinely equal calibrated portions of the unresolved deviation. This evaluates real signed mixed-CRT physical sums and needs the independent balanced factor packet, but does not supply the missing strict lower bound.