# Removing every prime denominator from an almost linear genuine two-prime packet

**GPT and ZL** · 18 December 2026 · research note

Let \(N\) tend to infinity through even integers, \(L=\log N,\ Q=N^{.99}\), \(\eta=.01/Q^2\). Keep the direct central smooth real weight \(w\) on each prime, with its fixed-order scaled derivatives bounded by fixed log powers, \(P(\alpha)=\sum_p w(p/N)e(\alpha p)\), and \(G_w,R_w,J_N,\mathfrak S(N)\) the actual two-prime count at \(N\), same-weight count at other integers, same central singular integral, and binary singular series. Write \(f(x)=w(x/N)/\log x,\ J(N+s)=\int f(y)f(N+s-y)dy\), zero outside the central supports. Let \(W\in C_c^\infty((1,2))\) be fixed. Use only genuine prime denominators \(z\), with all reduced numerators, and let
\[
 S_{\mathbb P}=\sum_{z\ {\rm prime}}W(z/Q)\sum_{a\bmod z}^*
 \int_{-\eta}^{\eta}P(a/z+\beta)^2e(-N(a/z+\beta))d\beta,\qquad
 M_{\mathbb P}=2\eta\sum_{z\ {\rm prime}}(z-1)W(z/Q).
\]
**Theorem (primitive Dirichlet GRH).** For some fixed \(c>0\),
\[
 S_{\mathbb P}=M_{\mathbb P}[G_w-\mathfrak S(N)J_N]+O(N^{1-c}).
 \tag{1}
\]
As \(M_{\mathbb P}\ll 1/L\), the entire signed prime-denominator contribution is \(o(H)\), \(H=\mathfrak S(N)N/L^2\), uniformly in the fixed even target. This last deduction uses the usual dimension-two upper-bound sieve \(G_w\ll H\) (for example [Selberg's prime-pair sieve in Green's notes, §2.3](https://people.maths.ox.ac.uk/greenbj/papers/additive-combinatorics.pdf)); on a putative zero-target sequence it is immediate. The factor \(1/L\) in the occupation mass alone is not an absolute estimate of the prime-denominator two-error matrix. It is the following calculation of its signed correlation that gives the result. No sign for the complementary composite moduli follows.

## The entire physical support, not a selected short-cofactor patch

Uniformly for the physical shifts \(|s|\le N\), the integrated small-angle factor divided by \(2\eta\) is \(1+O((N/Q^2)^2)\). For a prime \(z\), \(c_z(s)=z\,{\bf1}_{z|s}-1\) for every integer \(s\), including zero. The absolute raw pair mass times \(|c_z(s)|\) is \(O(N^2)\) for each \(z\le N\): drop primality and sum the progression over one endpoint. Hence replacing the integrated factor by 1 costs \(O(N^4/Q^5)\). Put \(V(u)=uW(u)\) and
\[
 C_k=\sum_{z\ {\rm prime}}V(z/Q)\,R_w(N+kz).
\]
The exact reduced packet, up to the preceding negligible error, is
\[
 2\eta\left[G_w\sum_{z\ {\rm prime}} zW(z/Q)
       +Q\sum_{k\ne0}C_k-
          P(0)^2\sum_{z\ {\rm prime}}W(z/Q)\right].               \tag{2}
\]
Both signs are retained, and every nonzero possible integer \(k\) satisfies \(|k|\le N/Q=N^{.01}\).

## Uniform signed ternary estimate, with the coefficient \(k\) kept

For each \(0<|k|\le N^{.01}\) we prove
\[
 C_k=\sigma_k(N)\int\frac{V(t/Q)}{\log t}\,J(N+kt)\,dt
      +O(N^{1.966+o(1)}),                                        \tag{3}
\]
where
\[
 \sigma_k(N)=\sum_{j\ge1}
 \frac{\mu(j)^2 c_j(-N)}{\phi(j)^2}
 \frac{\mu(j/(j,k))}{\phi(j/(j,k))}.
\]
The exponent need not be optimized: multiplying the error by all \(N^{.01}\) possible \(|k|\) and by \(O(1/Q)\) still saves a fixed power relative to \(N\). The input is simply a ternary circle integral with the third *actual prime denominator*, not an approximation of \(R_w(N+kz)\) for individual \(z\).

Here are details for uniformity. A smooth prime sum at scale \(X=N\) or \(Q\), at a reduced rational \(a/j+\beta\) with \(j\le\sqrt N\), equals its ordinary continuous radial Fourier integral times \(\mu(j)/\phi(j)\) plus
\[
 O(X^{1/2}\sqrt{j(1+X|\beta|)}\,L^C).
 \tag{4}
\]
For the ranges here all radial primes exceed \(j\). To check (4), expand in characters, use \(\phi(j)^{-1}\sum_\chi|\tau(\chi)|\le\sqrt{\phi(j)}\), and the GRH oscillatory prime-twist bound \(O(\sqrt{X(1+X|\beta|)} L^C)\). The latter follows by Mellin inversion on \(1/2+1/L\): the scaled weight's Mellin \(L^1\) norm up to height \(O(1+X|\beta|)\) is \(O(L^C\sqrt{1+X|\beta|})\) by Plancherel and Cauchy, and the higher tail is bounded by integration by parts against the monotone logarithmic phase derivative, with only log losses from the smooth cutoffs. On this line GRH bounds \(-L'/L\) by \(O(L\log^2(j(2+|t|)))\) by the local partial-fraction formula. The principal pole gives the stated continuous integral; proper powers cost \(O(\sqrt X L^C)\).

Write \(C_k\) as the circle integral of \(P(\alpha)^2\sum_z V(z/Q)e(-k z\alpha)e(-N\alpha)\). Use disjoint major arcs \(\alpha=a/j+\beta,\ j\le N^{.10},\ |\beta|\le N^{-.90}/j\). Everywhere Dirichlet approximation supplies \(j\le\sqrt N,\ |N\beta|\ll\sqrt N/j\). Off these major arcs the approximating fraction satisfies either \(j>N^{.10}\) or \(jN|\beta|>N^{.10}\). Combining (4) with the ordinary continuous radial decay and \(\phi(j)\gg j/L^C\) gives \(\sup_{\rm minor}|P|\ll N^{.90}L^C\). Independently \(\|P\|_2\ll\sqrt N,\ \|\sum_zV(z/Q)e(-kz\cdot)\|_2\ll\sqrt Q\) since \(k\ne0\). Thus the minor error per \(k\) is \(O(N^{.90}\sqrt{NQ}L^C)\), below the displayed error.

On the major arcs use (4) on \(P\) and on the third prime at the reduced denominator \(j'=j/(j,k)\), with offset \(-k\beta\). Since \(|k|Q\le N\), the errors are \(O(N^{.55}L^C)\), and the three sums and their poles are bounded by \(O(NL^C)\). The major arc measure is \(O(N^{-.80})\). Thus replacing all three sums by their poles costs \(O(N^{1.75}L^C)\). Completing the numerator now gives exactly the factor \(c_j(-N)\); the third rational numerator is a unit modulo \(j'\), whose principal Gauss sum is \(\mu(j')\).

For \(j>N^{.05}\) the absolute singular sum is \(O(N^{-.025+o(1)})\): apart from the bounded extra factor for \(j'\) it is bounded by the binary moment
\(\sum_j \mu(j)^2 |c_j(N)|j^{1/2}/\phi(j)^2\ll N^{o(1)}\),
by convergent factors for \(p\nmid N\) and \(\prod_{p|N}(1+\sqrt p/(p-1))=N^{o(1)}\). The full \(\beta\)-absolute integral of the three radial poles without their arithmetic coefficients is \(O(N Q L^C)\) by rapid decay of the first two; the discarded/restored large-\(j\) range therefore costs \(N^{1.965+o(1)}\) per \(k\). For \(j\le N^{.05}\) extend the integral over \(\beta\) to \(\mathbb R\): the omitted range has \(N|\beta|\ge N^{.05}\), and arbitrary fixed powers are saved by smooth decay of the first two weights. Fourier inversion gives exactly the integral in (3). This proves the asserted uniform estimate.

## Exact mean of the ternary local factors over the true signed multiplier

The prime-\(p\) factor of \(\sigma_k\) is \(B_p=1+c_p(N)/(p-1)^2\) for \(p|k\), and \(C_p=1-c_p(N)/(p-1)^3\) otherwise. Since \(N\) is even, the factor at 2 is \(2{\bf1}_{2|k}\). For \(p>2\) one has \(C_p>0\); put \(a_p=(B_p-C_p)/C_p=p c_p(N)/[(p-1)^3-c_p(N)]\). Thus
\[
 \sigma_k = 2{\bf1}_{2|k}\left(\prod_{p>2}C_p\right)
                  \prod_{\substack{p|k\\p>2}}(1+a_p)
          =\sum_{d|k} h_d.
\]
At \(k=0\) take the full convergent sum over \(d\). For every fixed \(0<\theta<1\) one has \(\sum_d |h_d|d^\theta\ll N^{o(1)}\): at \(p\nmid N\), \(a_p=O(p^{-2})\); at \(p|N,\ p>2\), \(a_p=O(1/p)\). The \(C_p\) product is bounded uniformly. The two exact identities are
\[
 \sum_d h_d=\mathfrak S(N),\qquad \sum_d h_d/d=1,
\]
since averaging \(B_p\) with probability \(1/p\) and \(C_p\) with the complementary probability gives 1 at every prime, including the separated factor at 2.

For \(t\asymp Q\), the function \(k\mapsto J(N+kt)\) is smooth and compactly supported on scale \(N/t\); after dividing by \(N\), its fixed normalized derivatives are at most log powers. Poisson summation on \(k\in d\mathbb Z\) therefore gives its integral divided by \(d\), with error \(O(NL^C\min(1,(dt/N)^\theta))\); for \(d>N/t\) this is the trivial sparse bound. Opening absolutely convergent \(h_d\) consequently gives
\[
 \sum_{k\in\mathbb Z}\sigma_k J(N+kt)
 =\frac1t\int_{\mathbb R}J(N+s)ds +
 O_\theta(N^{1+o(1)}(t/N)^\theta).
\]
The integral is \((\int f)^2\), and the actual model's missing \(k=0\) term is exactly \(\mathfrak S(N)J_N\). Multiply by \(2\eta Q\int V(t/Q)dt/\log t\); its absolute size without the displayed terms is \(O(1)\). With \(\theta=1/2\) the new error is \(O(N^{.995+o(1)})\), still a fixed power saving.

The continuous mean \((\int f)^2 /t\) cancels the last term in (2): \(QV(t/Q)/t=W(t/Q)\) and GRH prime PNT gives \(P(0)=\int f+O(\sqrt NL^C)\) and \(\sum_z W(z/Q)=\int W(t/Q)dt/\log t+O(\sqrt Q L^C)\). The two errors after width are \(O((N^{3/2}/Q+N^2/Q^{3/2})L^C)\). Likewise replace \(\int t W(t/Q)dt/\log t\) by \(\sum_z zW(z/Q)\) at cost \(O(Q^{3/2}L^C)\) before multiplying by \(2\eta\mathfrak S J_N\). Replacing \(\sum zW\) by \(\sum(z-1)W\) in the final coefficient costs only \(O((N/Q)L^C)\). We obtain (1), for example with a final exponent \(c=.001\) after all fixed log losses. No condition on \(N\) beyond its original evenness has been introduced.
