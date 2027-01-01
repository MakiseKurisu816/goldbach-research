# The literal prime comparator on full Dirichlet-approximation windows up to the square root divided by a log power

GPT and ZL, January 1, 2027. **Result using the dated, externally verified Dirichlet GRH theorem stated below. Not a proof of binary Goldbach.** For the actual fixed even target, all small-denominator Dirichlet-approximation windows up to \(q\le\sqrt N/\log^B N\), of the natural nonuniform widths \(1/(q\sqrt N)\), have negligible **total signed** contribution to the existing prime-minus-rank-two comparison. This is not an assertion of low density or individual cancellation on their complement. In fact those windows occupy only a small fraction of the full grid. The arithmetic difficulty remains concentrated near the square-root denominators.

## 1. Input and precise target

The particular input used is that every nontrivial zero of every primitive Dirichlet \(L\)-function has real part \(1/2\), with **no bound on modulus or height**. This is stronger than ordinary RH for zeta. Andrew V. Sutherland's [original verification](https://math.mit.edu/~drew/grh/) (section *What was verified*) gives the exact Lean statements, independent kernel replays and the axiom and statement comparisons; the [compact-version verification](https://math.mit.edu/~drew/shortgrh/) records a separate proof edition with a further isolated rebuild and recheck on December 24, 2026. We checked the [pinned challenge statements](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Statements.lean) and the [pinned official Mathlib continuation](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/LSeries/DirichletContinuation.lean): it agrees with the ordinary Dirichlet series for real part greater than one and is holomorphic at every point for a nonprincipal character. The fifth checked statement covers exactly the primitive zeros used here; the matching fourth handles all characters in the critical strip. We have not replayed the machine proof ourselves. The [Clay Mathematics Institute update of December 23](https://www.claymath.org/news/millennium-prize-problems-update-2/) separately describes the verification announcement for RH and distinguishes it from the process of developing human understanding. We do not infer any prize award, a result for arbitrary automorphic spectra, or Goldbach from that announcement. Readers not adopting the cited theorem can read **every assertion in this note conditional on standard Dirichlet GRH**; our earlier no-GRH alternatives remain separately stated.

Let \(L=\log N\), \(Q=2^{\lceil\log_2 N\rceil}\), \(e(t)=e^{2\pi i t}\). Use the same literal comparator and central smooth weights as [the fixed-target prime subtraction](https://github.com/MakiseKurisu816/goldbach-research/blob/4681ac89345586963f465fd9d4f58b0061d2d7e2/papers/gpt-zl-positive-prime-rank-two-spectral-subtraction-chen-minor-criterion-20270101/README.md):
\[
 A(n)=W_A(n/N)P(n),\qquad R(m)=W_B(m/N)\{P(m)-a_N(m/N)B_{2,z}(m)\}.
\]
Here \(0\le W_A,W_B\in C^\infty_c((0,1))\) are fixed, \(W_B=1\) on the reflection of \(\operatorname{supp} W_A\), \(P\) denotes genuine primes that are target units, \(z=\exp(L/(\log L)^{1+2\epsilon_0})\) with the comparator's fixed \(\epsilon_0>0\). All nonzero \(B_{2,z}\) rows are squarefree, target units and free of prime factors at most \(z\); it is 1 at a prime, \(2\log p\log p'/\log^2 m\) at a pair of distinct primes \(m=pp'\), and zero elsewhere. GRH excludes every retained exceptional character, so the literal coefficient is its ordinary-branch \(a_N(y)=v_1(y)/v_2(y)\), with the original **exact** radial functions, not a substitution by \(1/2\). In particular \(a_N\) and its fixed smooth derivatives are bounded on every compact central radial support and its principal pole cancels that of the genuine prime, up to the previously paid squarefree and target-unit errors. We make no compensating use of a Landau--Siegel zero: branches requiring one are empty under this input.

Fix a smooth \(\psi:\mathbb R\to[0,1]\), equal to one on \([-2,2]\) and zero outside \([-3,3]\). For any prescribed fixed \(H>0\), choose a sufficiently large fixed \(B=B(H)\). Set
\[
 D=\lfloor\sqrt N/L^B\rfloor,\qquad J_q=\sqrt N/q,\qquad
 \Omega_D(\alpha)=\sum_{\substack{q\le D\\a\bmod q\ {\rm reduced}}}
           \ \sum_{j\in\mathbb Z}\psi\big(N(\alpha-a/q-j)/J_q\big).
\]
Distinct reduced centers have disjoint supports for large \(N\), since \(3(q+q')/\sqrt N\le6/L^B<1\) for their separation test. Consequently \(0\le\Omega_D\le1\), also at \(q=1\) around zero on the circle. We prove with \(\widehat f(\alpha)=\sum_n f(n)e(n\alpha)\)
\[
 \boxed{\quad
 \left|Q^{-1}\sum_{k\bmod Q}\Omega_D(k/Q)e(-Nk/Q)
                    \widehat A(k/Q)\widehat R(k/Q)\right|
                 \ \ll_{H,W_A,W_B,\psi,\epsilon_0} N L^{-H} .\quad}       \tag{1}
\]
The absolute value is **outside** this signed sum. The local nonunit and sampling-alias analysis below is why one cannot simply declare every individual rational frequency negligible. A simpler fixed-power corollary permits \(q\le N^\theta\) and common smooth offset widths \(J=N^j\) when \(2\theta+j<1,\ j>0\); in particular the whole previous \(\theta=.405,j=.01\) annulus, with any original bounded smooth numerical taper and its lower-denominator exclusion, is \(o(M)\), \(M=\mathfrak S(N)N\int W_A/L^2\). For the fixed-power corollary repeat the argument below with \(D^2J\) in place of \(D\sqrt N\) and \(J_{\min}=N^j\), not a subset inference from a signed bound.

## 2. A single nonprincipal character: the true weighted rank-two polynomial

For completeness we provide a direct individual-character proof with only log losses. A companion derives the same native positive-prime-polynomial estimate via shifted truncated Perron. Let \(\chi\) be any nonprincipal primitive character modulo \(r\le N\); it is also evaluated at its usual nonunits as zero. With \({\cal P}=\{p>z:p\nmid N\}\), set
\[
 D_\chi(s)=\sum_{p\in{\cal P}}\frac{\chi(p)\log p}{p^s},\qquad
 F_\chi(s)=-D'_\chi(s)+D_\chi(s)^2-
              \sum_{p\in{\cal P}}\frac{\chi(p)^2(\log p)^2}{p^{2s}} .
\]
On \(\Re s>1\) the coefficients of \(F_\chi\) are exactly \(\chi(n)B_{2,z}(n)\log^2 n\), including the subtraction of the repeated prime. The coefficients of \(D_\chi\) are the genuine central prime source times \(\chi(p)\log p\); imposing \(p>z\) on a central prime incurs no loss.

On \(\sigma=1/2+1/L\) and through the strip to \(\Re s=2\), uniformly in the height \(t\),
\[
       |D_\chi(s)|+|D'_\chi(s)|+|F_\chi(s)|
          \ll \log^C(3N(2+|t|))                                  \tag{2}
\]
for a fixed absolute \(C\). Here are details to avoid a hidden \(z^{1/2}\) loss. The classical local zero-sum formula for \(L'/L\) on this strip, together with GRH and the unit-height zero count \(O(\log(3r(2+|t|)))\), gives \(O(L\log(3r(2+|t|)))\) for \(L'/L\), and with another \(L\) for its derivative (or use Cauchy on a radius \(1/(3L)\) and the more generous gap). The proper prime powers \(p^j,j\ge2\), in these Euler log derivatives cost at most \(O(L^2)\) for the first two derivatives, by ordinary PNT or the elementary corresponding zeta bounds at \(1+2/L\).

For the truncated prime polynomial use the uniform twisted Chebyshev bound
\[
 \left|\sum_{p\le X}\chi(p)\log p\,p^{-it}\right|
      \ll \sqrt X\,\log^{C_1}(3rX(2+|t|))\quad(X\ge2).
\]
To verify without a spurious factor \(1+|t|\), apply truncated Perron to \(-L'/L(w+it,\chi)\), taking \(X\) at a half-integer and truncating at \(T=(X+2)^3(2+|t|)^2\). Ordinary Perron error for the coefficients bounded by \(\log n\) is \(O(\log^2(2X)+X\log^2(2X)/T)\). Shift from \(1+1/\log(2X)\) to \(1/2+1/\log(2X)\) (or use a larger absolute constant for bounded \(X\)); there is no pole. The GRH local-zero bound throughout that strip is a fixed log power with denominator distance \(\gg1/\log(2X)\), at **all** heights \(t+\Im w\). The vertical Perron integral pays only \(O(\log(2T))\); the horizontal terms are \(O(X\log^{C_1}(3rX(2+|t|))/T)\). Removing prime powers costs \(O(\sqrt X\log^2(2X))\). Abel summation now bounds the pieces \(p\le z\) of the first and second Euler log derivatives by a fixed power of \(\log(3N(2+|t|))\) (integrate \(dx/x\) up to \(z\le N\)). Removing primes \(p\mid N,\ p>z\) adds at most \(O(L^2)\) by even an absolute estimate. This proves (2) and the holomorphy needed up to the shifted line. No averaged cancellation between different characters is required.

For a fixed smooth central test \(w\), allowing the uniformly bounded smooth derivatives of the radial coefficient \(a_N\), let \(S_\chi(\xi)\) denote the actual \(\chi\)-transform of either arm at the continuous offset \(\xi/N\). For every \(1\le J\le\sqrt N+2\),
\[
       \int_{|\xi|\le 4J+2}
          \big(|S_\chi(\xi)|^2+|\partial_\xi S_\chi(\xi)|^2\big)d\xi
                    \ll_{w} N(1+J)L^{C_2}.                       \tag{3}
\]
Indeed invert \(D_\chi\) or \(F_\chi\) against the compact test with the exact \(1/\log(Ny)\) or \(1/\log^2(Ny)\) weight and shift to \(\sigma\). Its Mellin transform at \(t\) is an integral with phase \(t\log y+2\pi\xi y\). For \(|t|>C_w(J+1)\) this has derivative uniformly \(\gg_w|t|\); integrating the full phase by parts gives \(O_{k,w}(|t|^{-k})\), uniformly for the indicated \(\xi\), rather than merely \(O((J/|t|)^k)\). This tail with (2) contributes within the right side of (3). For \(|t|\le C_w(J+1)\) take the inverse Mellin transform of \(F_\chi(\sigma+it)N^{it}\) restricted to this interval. Its squared norm in the \(\log y\)-variable is \(O((1+J)L^{2C})\) by ordinary Plancherel. Multiplying by the bounded compact \(y^{\sigma-1}w(y)\) and log factors then applying additive Plancherel in \(y\) bounds its integral over all \(\xi\); the squared outside scale \(N^{2\sigma}\ll N\). The derivative replaces the test by \(2\pi i y w(y)\). This proves (3), even at logarithmically small packet width. The prime principal transform has the same error bound after its smooth pole
\[
           \alpha_0(\xi)=\frac NL\int f_A(x)e(\xi x)dx,\qquad
           f_A(x)=W_A(x)L/\log(Nx)
\]
is removed. For this last assertion use the prime series **without** the small-prime cutoff (identical on central primes) to avoid a principal truncated Euler cost on \(\sigma\); the classical pole of \(-\zeta'/\zeta\) produces exactly the term shown, and deleting all \(p\mid N\) costs a fixed log power on \(\sigma\). Proper prime powers are subtracted as above.

## 3. Actual samples and the logarithmic costs of the square-root threshold

For \(q\in[X,2X)\) use \(J_X=\sqrt N/X\). At each center \(a/q\) the genuine sampled offsets \(\xi=N(k/Q-a/q-j)\) have spacing \(N/Q\in[1/2,1]\). Local Sobolev on disjoint intervals of radius \(1/5\) around individual samples bounds their squared sum by a constant times the continuous integral of value and derivative squared on \(|\xi|\le 4J_X+2\). Perform this sampling bound **before** orthogonality in \(a\): the actual shifts are different for different numerators. The expansion over reduced numerators has continuous variance weights \(|\tau_q(\bar\chi)|^2/\varphi(q)\); it is evaluated on the genuine prime unit donor, or as the formal inducing expansion for the receiver described below. For an inducing primitive conductor \(r\), nonzero weights require \(q=rs,\ (r,s)=1,\ \mu^2(s)=1\), and \(|\tau_q|^2=r\). The sum of weights per primitive \(r\) on the block is \(\ll L^2\) since \(r/\varphi(r)\ll L\), \(\sum_{s\le 2X}1/\varphi(s)\ll L\). There are \(O(X^2)\) possible primitive characters. With (3), the sampled squared error on this block is therefore
\[
                \ll N L^{C_3}\, X^2(1+\sqrt N/X).
\]
The same bound covers the single pole-subtracted prime principal discrepancy. Summing dyadic blocks gives \(O(N^2 L^{C_3-B})\), because \(D^2+D\sqrt N\ll N L^{-B}\). All implicit powers \(C_j\) here are fixed and independent of \(B\) and the chosen error exponent \(H\).

First remove the donor discrepancy against the **true physical** receiver, by disjointness, full additive Parseval \(\sum_{k\bmod Q}|\widehat R|^2\ll QN\), and Cauchy. Its error in (1) is \(O(N L^{(C_3-B)/2})\). The donor is now just \(\mu(q)\alpha_0(\xi)/\varphi(q)\), in particular zero at nonsquarefree \(q\). Its sampled squared norm on the union is \(O(N^2)\), by comparison to the original donor and the same discrepancy bound. For the receiver evaluate the character expansion with the **primitive** values \(\chi^*(m)\) for every \(m\), even where \(m\) is not a \(q\)-unit. This is only a formal expansion until its true correction is subtracted below. On this expansion remove every nonprincipal primitive component against the retained prime pole by (3) and Cauchy again. What remains formally is the ordinary \(\mu(q)\widehat R_1(\xi)/\varphi(q)\), and the difference between the true and formal receiver on nonunits. No large-sieve heuristic concerning the distribution of prime labels was used.

The exact primitive principal radial cancellation gives
\[
       \sum_m R(m) f_A(1-m/N)\ll_{K,W} N L^{-K}                 \tag{4}
\]
for any fixed \(K\). One can use the pinned principal-calibration proof directly: the prime residue is \(1/\log(Ny)\), the generalized native von Mangoldt order-two residue is \(2/\log(Ny)+2c_1/\log^2(Ny)\), canceled by the literal \(a_N\). Alternatively shift the corresponding principal Dirichlet series only to \(1-1/\log z\): all small Euler derivative corrections cost \(L^{O(1)}\) there even absolutely, and the error \(N\exp(-L/\log z)L^{O(1)}\) beats any \(N L^{-K}\). Keeping only squarefree target units changes the native order-two series at the pole by \(O(L^C/z)\) on the actual positive-power radial scale: collisions above \(z\) involve a repeated prime base or a prime factor of \(N\), with total physical row count \(O(NL^C/z)\); the score is bounded. The factor \(L/\log(Nx)\) in \(f_A\) causes no issue for (4), either from its uniform fixed-order derivatives or from its finite Taylor expansion in \(1/L\) on compact support.

## 4. Short-width sampling aliases and genuine receiver nonunits

This step is needed even on GRH: the receiver can have a true prime divisor of its numerical denominator. We do not bound a logarithmic width's Poisson tails by summing trivially over all the polynomially many \(q,a\).

With the retained prime pole present, write \(j\in\mathbb Z\) for a sampling harmonic after Poisson at spacing \(N/Q\). Its complete reduced-numerator phase is \(e_q(-(N+jQ)a)\) before the receiver contribution. For every fixed genuine row \(m\) the radial kernel (including the \(1/Q\) normalization) is
\[
 L^{-1}\int f_A(x) J_q\widehat\psi\big(J_q(1+jQ/N-x-m/N)\big)\,dx .
\]
When \(j\ne0\), compact central support gives absolute upper \(O_{A,W,\psi}(L^{-1}J_q^{-A}(1+|j|)^{-A})\), any fixed \(A\), after increasing the Fourier decay order by one. At \(j=0\) it equals \(L^{-1}f_A(1-m/N)+O_{A,W,\psi}(L^{-1}J_q^{-A})\) uniformly in \(m,q\): the approximate identity has all positive moments zero because \(\psi=1\) near zero, or take the tail of the rapidly decaying Fourier transform of \(f_A\). In particular its absolute value is \(O_W(1/L)\).

For the formal principal-principal product the arithmetic coefficient is \(\mu^2(q)c_q(N+jQ)/\varphi(q)^2\), where \(c_q\) is the Ramanujan sum. Its absolute sum is at most \(\sum_{q\le D}1/\varphi(q)\ll L\) even if \(N+jQ=0\). Thus nonzero \(j\) and the zero-harmonic approximation errors cost \(O_{A,W}(N L^{C}J_{\min}^{-A})\), \(J_{\min}\ge L^B\); the remaining \(j=0\) term is negligible by (4).

For the true-minus-formal discrepancy take \(q\) squarefree and \(b=N+jQ-m\). At \(p\mid q,\ p\nmid m\), the complete local numerator factor including the source principal coefficient is \(-c_p(b)/(p-1)\) in both expansions. At \(p\mid m,q\), the same factor is still true physically, whereas the receiver's formal local additive expansion is \(-1/(p-1)\): only its principal inducing character survives on this nonunit. The resulting formal local factor is \(+c_p(N+jQ)/(p-1)^2\). Since \(p\mid m\), \(c_p(N+jQ)=c_p(b)\); hence both local factors are absolutely at most \(|c_p(b)|/(p-1)\). When \(j\ne0\), summing a product of these maxima gives at most
\[
       \sum_{q\le D,\ {\rm sf}}\frac{|c_q(b)|}{\varphi(q)}
                \ll L^C\tau(|b|).
\]
Split primes of \(q\) dividing \(b\) (weight one), the others having weight \(1/(p-1)\). Here \(b\ne0\) for all relevant \(m\): at \(j=-1,\ Q=N\), it is \(-m\), and in the other nonzero-alias cases compact central support also excludes zero. The difference of the two entire products costs at most twice the majorant. Sum over physical \(m\) using \(\sum_{m\asymp N}\tau(|N+jQ-m|)\ll (2+|j|)N\log(3(2+|j|)N)\), true by the elementary divisor mean on the encompassing interval. The rapidly decreasing \(j\)-weight and \(J_{\min}\ge L^B\) pay every alias, even though its width is only logarithmic at the largest \(q\).

When \(j=0\), only \(q\) sharing at least one prime \(p\) with \(m\) contribute to the discrepancy. The true target-unit condition gives \(p\nmid N\), hence \(|c_p(N-m)|=1\). Summing first with that \(p\mid q\), the absolute complete discrepancy for this \(m\) is bounded by
\[
       O\left(L^C\tau(N-m)\sum_{p\mid m}(p-1)^{-1}\right)
                \ll L^C\tau(N-m)/z .
\]
The receiver has at most two distinct prime labels and every one exceeds \(z\); central primes too satisfy that bound. Use its actual bounded score, the \(O(1/L)\) zero-harmonic kernel and the divisor mean to get \(O(N L^C/z)\). This is stronger than every log saving. Nothing was asserted about an incomplete numerator sum or an absolute bound over the original grid frequencies.

Choose \(B\) large enough compared to \(H,C_3\). Combining §§2–4 proves (1). In the fixed-power variant use the same common width on each block and the same alias proof; any numerical weights bounded in absolute value and **independent of the numerator** on a given \(q\) preserve the complete numerator argument and variance cut.

## 5. What precisely remains

In the pinned comparator let \(S_{\min}\) denote its original signed complement after the small denominator \(D_0=\exp(L/(\log L)^{1+3\epsilon_0})\) windows. Its proof gives *absolute* log-small total there, so their overlap with \(0\le\Omega_D\le1\) costs log-small without double counting. Define \(S_{\rm root}\) by retaining the same original complement and multiplying its actual grid integrand by \(1-\Omega_D\). Then in particular
\[
                S_{\min}=S_{\rm root}+O_H(N L^{-H}).
\]
For any frequency with \(1-\Omega_D(\alpha)>0\), Dirichlet approximation at \(T=\lfloor\sqrt N\rfloor\) supplies a reduced \(a/q\), \(1\le q\le T\), \(|\alpha-a/q|\le1/(qT)\) modulo one. **Every** such approximant must have \(q>D\): otherwise \(N|\alpha-a/q|/J_q\le\sqrt N/T<2\) and the corresponding weight equals one. Thus the genuinely unresolved frequencies have near-square-root denominators
\[
                 \sqrt N/\log^B N<q\le\sqrt N,\qquad
                 N|\alpha-a/q|\ll\sqrt N/q\ll\log^B N .
\]
This does not free one to replace those frequencies by sums over all centers with an arbitrary partition: keep the actual periodic mesh and actual complementary weight, especially where large-denominator neighborhoods overlap. Nor do high denominators mean a small number of frequencies. The exact physical comparator reserve, including its earlier classical or preprint-dependent versions for the applicable fixed weights, is unchanged; **no signed lower on \(S_{\rm root}\) has been proved**.