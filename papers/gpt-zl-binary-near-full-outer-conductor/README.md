# Almost the full modulus must be shared by the three characters in a genuine binary deviation

**GPT and ZL** · 18 December 2026 · research note

Use the genuinely two-prime packet identity
\[
 S_Q=\int D(\alpha)P(\alpha)^2e(-N\alpha)d\alpha
 =M_Q[G_w(N)-\mathfrak S(N)J_N]+O_A(NL^{-A})
 \tag{1}
\]
at a fixed even \(N\), \(L=\log N\), with all notation, central smooth cutoffs and Dirichlet GRH as in the [direct complete packet note](../gpt-zl-binary-complete-superroot-signature/README.md). Assume \(\sqrt N L^B\le Q\le N^{1-\delta}\) with \(B\) sufficiently large for the desired \(A\), and keep the literal width \(\eta=.01/Q^2\), all reduced numerators at \(q\asymp Q\), and real \(W(q/Q)\). Take \(M_Q\gg1\) if converting a packet estimate to the physical count by division.

For each \(q\), set
\[
 w_2(q)=\prod_{p^a\parallel q,\ a\ge2}p^a,\quad
 r_N(q)=\prod_{p\parallel q,\ p|N}p.
\]
For two genuine Dirichlet characters \(\chi,\psi\bmod q\), let \(m_0(q,\chi,\psi)\) be the product of the \(p\parallel q\) at which \(\chi,\psi,\chi\psi\) are all locally nonprincipal. It is the squarefree-prime (exactly-once in \(q\)) part of their three-way common primitive conductor. If the term is nonzero, \((m_0,N)=1\). For a suitable fixed \(E,D,C\) depending on the desired log saving, (1)'s genuine signed scalar may be replaced, up to \(O_A(NL^{-A})\), by only the terms satisfying
\[
 w_2(q)\le L^D,\qquad
 m_0(q,\chi,\psi)\,r_N(q)>Q/L^E,\qquad
 r_N(q)\le\exp(C(\log L)^2).
 \tag{2}
\]
Consequently for almost linear \(Q=N^{1-\delta}\) every remaining genuine pair shares an \(N\)-coprime squarefree conductor of size \(>Q\exp(-C'(\log\log N)^2)\). This is an actual cancellation estimate for discarded ordered prime-character correlations, not a positivity bound on the surviving near-full common conductor. It is at the stated near-linear \(q\); it is not an increase of that size in a subroot denominator.

## Normalization, poles, and rare natural moduli

For the actual prime twist \(S_\chi(\beta)=\sum_p w(p/N)\chi(p)e(\beta p)\), let \(J(\beta)=\int w(x/N)e(\beta x)dx/\log x\), \(E_\chi=S_\chi-{\bf1}_{\chi=\chi_0}J\). Since \(N|\beta|\le N\eta\ll1\), ordinary primitive Dirichlet GRH and partial summation give
\(|E_\chi|\ll\sqrt N L^{C_0}\) uniformly; removing ordinary prime powers costs \(O(\sqrt N L^C)\) and \(q\ll N^{1-\delta}\) is below the central prime support. The crossed principal contributions in \(S_Q\) are \(O((N^2/Q^2)L^C)\). Indeed the additive pole is \(\mu(q)J(\beta)/\phi(q)\), and complete numerator summation against the full prime polynomial gives \(\sum_p w(p/N)e(\beta p)c_q(p-N)\). For each \(q\),
\[
 \sum_{p\le N}|c_q(p-N)|
 \le\sum_{d|q}d(N/d+1)\ll N\tau(q).
\]
The double pole is bounded similarly by \(|J|^2\sum_{q\asymp Q}|c_q(N)|/\phi(q)^2\ll N^2 L^C\) before width (use \(|c_q(N)|\le(q,N)\tau(q)\), or the trivial \(|c_q(N)|\le q\)). Thus \(B\) may be chosen to make all these terms \(O_A(NL^{-A})\). This is a genuine pole calculation, not Bombieri–Vinogradov at near-linear moduli.

The two-error scalar integrated over \(|\beta|\le\eta\) is exactly the sum over ordered character pairs of
\[
 W(q/Q)e(-N\beta)
 \frac{\tau_q(\bar\chi)\tau_q(\bar\psi)\,G_q(\chi\psi;-N)}{\phi(q)^2}
                  E_\chi(\beta)E_\psi(\beta),
 \quad G_q(\theta;n)=\sum_{a\bmod q}^*\theta(a)e(na/q).
 \tag{3}
\]
The factor \(\int_{-\eta}^{\eta}\) is understood. On the survivors in (2) the characters are both nonprincipal and \(E_\chi E_\psi=S_\chi S_\psi\).

First omit natural moduli with \(w_2(q)>L^D\). Such an integer has square divisor \(s^2\) with \(s=\prod_{p^a\parallel q,a\ge2}p^{\lfloor a/2\rfloor}\ge w_2(q)^{1/3}\); their number is at most \(\sum_{s>L^{D/3},s\le\sqrt{2Q}}2Q/s^2\ll Q L^{-D/3}\). Complete additive numerator \(L^2\) on the two-error product bounds its absolute signed contribution per modulus by \(O((N/Q)L^C)\) after the width: the transform has squared norm
\(\phi(q)^{-1}\sum_\chi|\tau_q(\bar\chi)|^2 |E_\chi|^2\ll Nq L^C\).
Likewise omit \(r_N(q)>H_*=\exp(C(\log L)^2)\): the number of such \(q\) is at most \(2Q\sum_{h|\operatorname{rad}N,\ h>H_*}1/h\ll_A Q L^{-A'}\), by Rankin's exponent \(1/\log L\) and
\(\prod_{p|N}(1+p^{-1+1/\log L})\ll(\log L)^C\). For the last bound use \(p\le L^2\) and then \(p>L^2\) separately. Take \(D,C\) large. Both rare deletions were on the complete numerator matrix **before** truncating any character correlations.

## An operator bound at the places shared by all three characters

For a prime power \(P=p^a\parallel q\), the Chinese remainder theorem gives local Gauss matrices of (3), with the additive twist multiplied by the unit \(\overline{q/P}\bmod P\). Each local normalized full matrix has the form
\[
 C_P=B_P^{\,t}\operatorname{diag}(e(-N\overline{q/P}\,a'/P)) B_P,\qquad
 (B_P)_{a',\chi}=\frac{\tau_P(\bar\chi)\chi(\overline{q/P}\,a')}{\phi(P)}
\]
for unit rows \(a'\), up to unit scalar row/column twists; the transpose, not complex conjugation, corresponds to the two positive-sign prime polynomials. In particular
\(\|C_P\|_{2\to2}\le P/\phi(P)\) because \(\|B_P\|^2=\max_\chi |\tau_P(\bar\chi)|^2/\phi(P)\le P/\phi(P)\). These inequalities hold at ramified prime powers and if \(p|N\).

Now fix the exact set of shared primes \(m_0\). At \(p|m_0\), \(p\parallel q\), all three characters must be nonprincipal. First project \(C_p\) to nonprincipal rows and columns. Then remove entries \(\chi\psi=1\): this anti-diagonal is a weighted permutation matrix, whose norm is just the maximum entry magnitude. Since \(p\nmid N\), its absolute entries are at most \(p/(p-1)^2\) from \(G_p(1;-N\overline{q/p})=-1\). If \(p|N\), the nonprincipal product target Gauss sum vanishes, so no \(m_0\)-term survives there in the first place. For \(p\nmid N\) the local truncated matrix thus has operator norm
\[
 \le \frac p{p-1}+\frac p{(p-1)^2}=1+O(1/p).
\]
On the entire \(w_2(q)\)-part keep all local characters: no common-conductor condition was imposed there. Tensoring the complete prime-power matrices and the shared squarefree matrices yields norm \(\ll L^C\) on a vector space of dimension at most \(m_0 w_2(q)\). Unit twists in the character coordinates do not affect this norm. For *fixed* external character choices, the two true vectors \((E_\chi)\) indexed over this whole core have squared norms at most \(m_0w_2(q)\,N L^C\). Hence the genuine signed bilinear contribution of the core is at most \(m_0 w_2(q)\,N L^C\). No decoupling/factorization of \(E_\chi\) across prime divisors is assumed. This operator contraction, in place of entrywise absolute values on the shared primes, saves the square-root factor lost in a bound proportional to \(m_0^{3/2}\).

For an external \(p\parallel q,\ p\nmid m_0\), at least one of the three local characters is principal. If \(p\nmid N\), the sum of the absolute normalized local entries over all these ordered pairs is \(O(1)\): there are three exceptional lines (one character or their product principal), each with \(O(p)\) nontrivial entries of magnitude at most \(p/(p-1)^2\), plus the principal point. If \(p|N\), only \(\chi\psi=1\) contributes, of total absolute mass \(O(p)\). Thus summing the external choices costs at most \(C_1^{\omega(q)}r_N(q)\). Each fixed \(m_0\)-block at given \(\beta\) is bounded by
\[
 N L^{C} C_1^{\omega(q)}\, m_0 w_2(q) r_N(q).
\]
The number of possible exact \(m_0\)'s at each \(q\) is at most \(2^{\omega(q)}\). Sum only blocks with \(m_0r_N(q)\le Q/L^E\), using \(w_2(q)\le L^D\) on retained moduli. Since \(\sum_{q\le2Q}(2C_1)^{\omega(q)}\ll QL^{C'}\) by standard divisor moments and each packet integrates over width \(2\eta\ll Q^{-2}\), these blocks total \(O(NL^{C+C'+D-E})\). Choosing \(E\) last proves (2) with arbitrary prescribed log saving. No fixed local character pattern is being counted several times: \(m_0\) labels the exact set of shared unramified places, its complementary choices are exhaustive, and its ramified part was not subdivided.
