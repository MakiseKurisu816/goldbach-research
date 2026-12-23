# Complete cancellation on the original right small-least-prime arm

**Authors:** GPT and ZL.

**Date:** 23 December 2026.

> **Corrected version.** The earlier version (commit `9a81606bd7ad55794aeed30c65d36fcbbb1d8929`) was withdrawn because its prime-facing Page term lacked the original physical normalization factor \(L/D_Q\); see correction commit `2f5469301065650b3e7d374f17edfabbc01aba3f`. The present §4 replaces that absolute estimate with a signed, uniformly blocked reciprocal partial summation, equations (P1)–(P5), retaining the exact forced-conductor local factors. This recovers the needed \(1/L\) before physical normalization. The corrected proof received two independent analytic checks. The claim is restored only for the stated original Y cutoff; no stronger cutoff or overall J2 estimate is asserted.

## Statement, scope and normalization

Fix a sufficiently large even \(N\), and write \(L=\log N\). Let \(Q\) be the common original compatible wheel, the primorial through \(L/(\log L)^2\) with at most one genuinely growing conductor prime omitted in the Page-safe construction. Put \(D_Q=Q/\varphi(Q)\), \(h=N^{.99975}\), and \(U_*=N^{.49975}/(Q^3e^{\sqrt L})\). The physical cells \(C\) are independent original additive h-intervals intersected with one actual compatible residue class \(c\bmod Q\); the two true residues \(c,N-c\) are both reduced. Put \(v_C=|C|(D_Q/L)^2\), \(W_C\) the actual original nonnegative compact central radial weight, \(M=(1+o(1))\sum_C W_Cv_C\), and
\[
    \|f\|_{\rm old}^2=\sum_C W_C |f_C|^2/v_C .
\]
This is the original compatible-cell normalization; endpoints, target units and weights are not changed.

The native H₂ score uses one true nonterminal prime mark with angle \(x\ge a=.15733\), and \(F_2(x)=1-\tfrac12(5(1-2x)^3-3(1-2x)^5)\) with original \(x\le1/2\). The native H₃ score on ordered nonterminal marks \(a\le x\le y\le z=1-x-y\) is \(60xyz(1-2(x^2+y^2+z^2))_+\). A true H₂ or H₃ term reads its terminal \(s=m/b\) as prime, where b is respectively the one or the ordered two native marks. In the right divisor opening the external score is evaluated at the same actual mark angles and true terminal angle, even if that terminal is composite. The original right opening is
\[
 B(m)=\sum_{\text{actual nonterminal }b\mid m}F_b(m)
       \sum_{\substack{d_R\mid m/b\\b d_R>U_*}}
              \mu(d_R)\frac{\log(m/(b d_R))}{\log(m/b)}.
\]
The true left high word is \(\sum_{u\mid n,\ u>U_*}\mu(u)\log(n/u)/\log n\). We take exactly the original product of these two high words in the physical cells, with prescribed squarefree and unit flags.

Set \(Y=\exp\{\sqrt L/(\log L)^2\}\). The full signed contribution of **every** right \(m=N-n\) with a genuine prime factor at most Y has norm \(o(\sqrt M)\). All original signed left \(u>U_*\) and all actual right ranks remain: no size gap, one-giant assumption, extra right factor label, or left selection is imposed. The proof is a complete matching of true arithmetic profiles on this exact right mask. It does not give a fixed-target prime correlation estimate for the remaining \(Y\)-rough right rows, a new bound for the full \(J_2\), or a proof of Goldbach.

The genuinely surviving compatible physical positions have relative count \(O(D_Q/\log Y)=O((\log L)^3/\sqrt L)\), by an elementary local upper sieve in their real reduced progressions. This is only a fraction of lattice positions, not a fraction of prime-facing or signed weighted mass.

## 1. Exact smallest-prime pairing puts the ENTIRE selected right comparison below an accessible exterior modulus

Let p be the actual least prime of right m with \(p\le Y\); keep genuine \(p\nmid QN\) (original compatible target units). In a genuine original right label b (one native prime in H2, two true ordered native primes in H3), all marked primes exceed \(N^{a-o(1)}\gg Y\), so p is in \(s=m/b\), not in b. Write actual \(s=p^kR\) with \(p\nmid R,\ k\ge1\). At fixed b, use original score \(F_b(m)\) and actual right high gate \(bd_R>U_*\). Terms of \(d_R\) are exactly \(d\) and \(pd\), \(d\mid R\); repeated p-powers have zero µ. For \(bd>U_*\) their difference is \(+\mu(d)\log p/\log s\). For \(bd\le U_*<bpd\), only \(-\mu(d)(1-\log(pd)/\log s)\) remains. Otherwise both vanish. Use the true complete identity \(\sum_{d\mid R}\mu(d)=1_{R=1}\) on the **whole positive-gate bulk**, before any absolute estimate. This yields exactly
\[
 B_{\min\le Y}(m)=H_{\rm pow,min\le Y}(m)-\mathcal L(m),
\tag{1}
\]
\[
\mathcal L(m)=\sum_{\substack{\text{original }b,\ p=P^-(m)\le Y\\
                       d\mid m/b,\ (d,p)=1,\ bd\le U_*}}
       F_b(m)\mu(d)
       \left(\frac{\log p}{\log(m/b)}
          +{\bf1}_{U_*/p<bd\le U_*}
            \left(1-\frac{\log(pd)}{\log(m/b)}\right)\right).
\tag{2}
\]
The full tiny prime-power term \(H_{\rm pow,min\le Y}\) has literal \(s=p^k\) and weight \(\log p/\log s\). Since \(s\ge m^{1/3}\) by genuine original nonterminal order and \(p\le Y=N^{o(1)}\), it is power-small both physically and in determinant returns (sum the true \(1/p^k\) for \(p^k\ge N^{1/3-o(1)}\), and use genuine divisor moments). It is absent if whole m squarefreeness is prescribed. Equality (1) holds with all genuine constraints; tiny powers in the terminal are not assumed squarefree. In (2), actual smallest p implies true \(P^-(d)>p\), and \(m=b d p j\) where genuine free \(j\) has no prime \(<p\) (it may again contain p if allowed). In particular the actual external stride \(bdp\le U_*Y\), and \(j\gg N^{.50025-o(1)}\). This is the full right tail with no restrictions on the other prime factors of m. The genuine prime-facing and deterministic returns both use this same algebraic (2).

For later absolute normalization, for each p the ordinary genuine marked prime reciprocal measures with \(F_b\) bounded give O(1) on the full native mark range. For fixed d, the true edge \(U_*/p<bd\le U_*\) places one genuine marked prime b-factor, after freezing the other, in an actual ratio-p interval at scale \(\ge N^{a-o(1)}\), hence its ordinary reciprocal angular mass is \(O(\log p/L)\) (effective short relative prime harmonic, even for tiny log ratios). The non-edge weight in (2) already has this size. Since
\[
      \sum_{\substack{d\le N\\ P^-(d)>p}}\frac{|\mu(d)|}{\varphi(d)}
             \ll L/\log p ,
\tag{3}
\]
each fixed p has bounded genuine b,d aggregate after this weighted angular return. The same applies to \(\mu(d)/d\) with the squarefree Euler correction below, and conditioning on a specific true \(r>p\) dividing d improves (3) by \(O(1/r)\). This actual angular width is essential only to bound retained Page profiles, not used to prove a false pointwise prime upper. No right rank bound on \(j\) or \(R\).

## 2. A genuine common shortest p-min sieve within the original near-root reserve

Put \(B=\operatorname{rad}(QN)\). In either return impose true \(j\) has no prime \(<p\) outside B. Primes in Q already absent by the genuine old compatible conditions; any prime of N cannot divide actual m on the target flag. For the pure prime-facing P return the base exterior stride is \(bdp\) and these added primes do not divide it because b is genuine native large and \(P^-(d)>p\). If \(r<p,r\nmid B\), a true prime P(n) has local added density \(g(r)=1/(r-1)\) for \(r\mid j\), at residue \(n=N\bmod r\). Use the genuine upper/lower dimension-one fundamental lemma ([Grimmelt, Lemma 2.4](https://arxiv.org/pdf/1809.10008#page=17), β=10 weights) with auxiliary support \(\exp(.20\sqrt L)\). Its ratio of log-level to log-sifting floor is at least \(.20(\log L)^2\); the dimension-one Euler product (with any old/target or exceptional reserved primes omitted) has uniform fundamental lemma tolerance \(O_A(L^{-A})\), by the usual \(O(e^{-s/2})\) range at large s. Coefficients have the real divisor-bounded linear support; the sum of actual mark/d/p representations per final modulus stays \(\tau(\text{mod})^C\), not a subpower cardinality loss. Genuine total modulus \(bdp\exp(.20\sqrt L)\) is within the pure-prime near-root reserve in Appendix B because \(Y=\exp(o(\sqrt L))\). Thus true full-old ordinary P distribution, same \(h\), is applicable. For absolute error compare the true upper/lower sieve difference on the actual nonnegative dimensions before multiplying by any sign; opposite signed d words can then be combined with both errors paid. Native real q-ordering, weight (2) and actual radial endpoints are bounded variation, with exact ordinary prime remainder control on those intervals.

For the genuine old Page alternative reserve **all exterior primes of the one possible inducing conductor \(E=f_*/f_Q\)** from the p-min sieve in both returns. Put the exact low-prime avoidance for \(r\mid E,r<p\) back as the true finite inclusion \(\sum_{e_0\mid (j,E_{<p})}\mu(e_0)\), where \(E_{<p}\) is the product of those exterior \(r<p\). This adds at most \(L^B\) to modulus, harmless. Except for that numerical multiplier all auxiliary sieve factors are coprime to E, so one does not need an unsound absolute sieve coefficient estimate under a forced Page prime. More precisely the actual upper/lower sieve residual can be bounded by their difference with the exact E-avoidance factor dropped only in this positive **error** estimate. For fixed base, the retained Page induction does not vary with the remaining auxiliary sieve factors, so their upper/lower difference has precisely the same arbitrary-log Euler zero-width loss for this exceptional profile too. The Page prime phase is held exact below. With no possible inducing character take \(E=1\).

If the literal original right whole flag requires squarefree m, preserve it by first removing b/d contacts (genuine large-prime squares, power-small), then exactly expand \(\mu^2(j)1_{(j,bdp)=1}\) on true p-min rows. The genuine auxiliary-divisor factors \(s_2^2,\ell\) in this expansion can be restricted to prime factors \(\ge p\), since j actually has no smaller prime; \(\ell\mid bdp\) anyway. Truncate each at \(\exp(.05\sqrt L)\). Their true excluded physical tails force a square \(s_2^2\mid m\) or \(\ell^2\mid m\) with base beyond that cutoff, and actual shifted divisor moments pay this arbitrary-log-small in the original position sums. The genuine modulus factor \([s_2^2,\ell]\) uses at most \(\exp(.15\sqrt L)\). It is disjoint from the below-p sieve support; actual p itself is already forced in bdp and if squarefree m is required it must not reappear in j. The whole final modulus remains \(\le U_*Y\exp(.35\sqrt L)L^B\), genuine e^{√L} slack with the same physical cutoff U*. True auxiliary Euler tails after comparing arithmetic can be restored: square-factor reciprocals summable with power tail in \(s_2\); for \(\ell\mid bdp,\ell>\exp(.05\sqrt L)\), average with actual \(\ell\mid bdp\) gives another \(1/\ell\) in addition to its own reciprocal. Overlap in the true lcm costs only fixed divisor harmonics. This is the squarefree arithmetic just described, now independent of the below-p sieve. For unrestricted original j omit this extra expansion altogether.

## 3. Prime-facing P ordinary principal and deterministic free-j return agree EXACTLY

At fixed actual b,d,p in (2), the P-facing ordinary local factor is
\[
 \frac{V_B(p)}{\varphi(Q)\,\varphi(b)\varphi(d)\varphi(p)},\qquad
 V_B(p)=\prod_{\substack{r<p\\r\nmid B}}
                     \left(1-\frac1{r-1}\right)
\tag{4}
\]
on unrestricted j (true b/d repeated marker contacts excluded power-small). This is the complete prime sieve principal, with the exact finite E-avoidance sum from §2 restored. Multiply by the actual \(F_b\), genuine edge or bulk logs, \(1/\log n\), true \(\mu(d)\), and real radial integrals before any approximation of positive-power marks. In the optional literal squarefree version, (4) is instead
\[
 \frac{V_B(p)}{\varphi(Q)\,bdp}
        \prod_{\substack{r\ge p\\r\nmid B bdp}}
                       \left(1-\frac1{r(r-1)}\right).
\tag{5}
\]
Indeed at \(r\mid bdp\) the whole s₂,ℓ local factor is \(1-1/r\) times reciprocal totient, and at unblocked \(r\ge p\) it is \(1-1/\varphi(r^2)\). At \(r<p\) the true single root-sieve factor stays distinct from the squarefree expansion. No unspecified p-local factor is inserted: p itself is in bdp.

For the whole-opened opposite left Type-I ordinary return proved in Appendices A and C, fix its genuine q real first native mark, the other right \(q_2\) (or 1), actual d and true smallest p. Now \(r=q_2 d p j\), \(q=(N-x)/r\), and the true left reciprocal log moment gives the exact \(G_{B q_2 d p j}(0)/\log x\) factor. Use the actual j average on its genuinely long scale, including exactly \(j\) p-min and finitely many reserved flags before ordinary Euler return. Expand the genuine multiplicative \(G_{Kj}/G_K=\sum_{e\mid j,(e,K)=1}g(e)\), \(g(e)=\prod_{\ell\mid e}1/(\ell-2)\) squarefree, \(K=Bq_2dp\). One may trim \(e\le N^{.05}\) with a true power-small tail into j; if p-min holds, e has no prime \(<p\), so the below-p sieve is **coprime to this e**, not a product of artificially independent coprimality factors. Apply the same fundamental lemma in the genuine uniformly long j variable, with the actual \(\sum_{e|j}\) weight and genuine old/target blocker inclusion. Absolute floor cost \(N^{.05+o(1)}\) before division by \(j\gg N^{.50-o(1)}\) is power-small in all actual allowed subintervals. The uniform arbitrary-log sieve shape errors can be summed in p,d and original mark harmonics.

In this true Euler average, for each \(\ell<p,\ell\nmid B\) the actual j survival \(1-1/\ell\) combines with the generic \(G\) factor as
\[
   (1-1/\ell)(1-1/(\ell-1)^2)=1-1/(\ell-1).
\]
For \(\ell\ge p,\ell\nmid K\), the unsieved exact free-j mean \(1+1/[\ell(\ell-2)]\) cancels the \(G\) factor. Blocked factors give the true \(D_{q_2dp}\) by the \(B\)-unit mean. Thus the exact ordinary mean is \(D_{q_2 d p}V_B(p)\). Converting true j position to q gives \(dq/(q_2dp\,q\log q)\), hence exactly the same reciprocal factors as (4) except the one true marked q is already integrated. In the squarefree case the genuine unblocked j-local average for \(\ell\ge p\) is the same \(1-1/[\ell(\ell-1)]\) from the companion squarefree baby-j Euler proof; \(\ell<p\) still has the identical above one-root factor and blocked factors cancel after true j coprimality. This is (5) after position conversion. Exact original q2,d,p labels and edge cut are held across both. Effective ordinary prime harmonic in the **genuine native marked q** then changes the original P-facing \(\sum_q1/\varphi(q)\) to exactly \(dq/(q\log q)\) on the actual q interval, with arbitrary-log error and \(q\ge N^{a-o(1)}\). Indeed all hard shape inequalities for its true q coordinate can be left as true intervals relative to actual b,d,p; no extra full d sum rough asymptotic before matching. Thus the entire ordinary profiles agree, including every genuine signed d and the actual moving edge (2). No numerical boundary or smoothing assumption is necessary.

## 4. Deterministic and prime-facing Page profiles are genuinely negligible

On the deterministic left Type-I side use the actual free long \(j\) present in (2). The retained primitive Page profile contains \(\chi_*(r)=\chi_*(q_2dp)\chi_*(j)\) with genuine exponent and radial log weights. After the e-tail, actual unit/old/blocker expansions and below-p upper/lower approximation, all j arithmetic lies on integer multiples; complete nonprincipal \(\chi_*(j)\) periods vanish unless multiplier shares a conductor prime, in which case it is identically zero. Remaining period cost \(f_*\le Q L^B=N^{o(1)}\) times the genuine finite Euler/sieve auxiliary sums fits \(j\gg N^{.50-o(1)}\), even with the squarefree expansion. Error comparing the exact p-min to the approximating signed sieve sum is positive-dominated by its upper/lower difference; its exact Euler main has arbitrary-log width before summing true p,d. The genuine q exponent \(q^{\beta_*-1}\), real score and log edges are bounded variation on this return. The tiny full terminal prime-power term was already power-small. Thus the whole deterministic Page effect on this arm is negligible in the actual physical norm.

### Prime-facing Page term: signed return before original normalization

The prefactor of the prime-facing Page term is \(h/(\varphi(Q)L)\) rather than \(v_C\). Thus an absolute estimate of the p-minimum hazard does not by itself settle this term: the ratio \(L/D_Q\) must be retained. The actual signed rough-d reciprocal log-scale bound below pays exactly that ratio.

#### 4.1. Keep the entire real Page profile until after the true signed rough-d sum

Use exactly the original whole-smallest-prime identity. At fixed actual real radial x (left prime position) let \(m=N-x\), \(R_m=\log m/L\), \(C_N=\log_N U_*\), and put \(\lambda=\log p/L\). For one/two genuine native marks of angles \(y=(y_i)\) set \(s_y=\sum_i y_i\); their ordinary prime harmonic with the genuine score has density \(h_r(y)=F_r(y,1-s_y)/\prod y_i\) (r=2 or 3 for the original source), including original order. At fixed actual p,d apply effective genuine positive-power mark prime harmonics on their true variable-size angular ranges **before** the signed d sum. These returns have arbitrary-log error uniformly in the actual p and d, even with the authentic edge and bounded angular coefficients. The actual retained left Page density factor \(-x^{\beta_*-1}/\log x\), character phase \(\overline{\chi_{f_Q}(c)}\,\overline{\chi_E(N)}\), and \(1/\varphi(Q)\) do not depend on b or d. Keep them exactly. The d-test after this real marked return is precisely the sum over r of
\[
\begin{aligned}
\Psi_{p,r}(v)={}&\lambda
 \int_{R_m s_y\le C_N-v}
        \frac{h_r(y)}{R_m(1-s_y)}\,dy\\
 &+\int_{C_N-v-\lambda<R_m s_y\le C_N-v}
        h_r(y)\left(1-\frac{v+\lambda}{R_m(1-s_y)}\right)dy,
 \qquad v=\log d/L .
\end{aligned}
\tag{P1}
\]
The second line is the actual remaining edge \(U_*/p<bd\le U_*\) with the real log(j) weight. No absolute estimate of the d-coefficient is taken here. For v on a sufficiently small fixed one-sided neighborhood of zero, \(|\Psi'_{p,r}(v)|\ll\lambda\) uniformly in actual p and radial x. For H2 the threshold mark value near .49975 lies strictly between its fixed native boundaries a and .5. For H3 the actual threshold mark sum near .49975 has terminal \(1-s_y>.5\) and least mark range \([a,s_y/2]\); the other mark never reaches the terminal, and the score clipping is inactive there (the outward squared-angle sum is <.5). Hence the genuine one-dimensional boundary density and its first derivatives are bounded uniformly on a fixed neighborhood. In the edge line of (P1) change sum-coordinate to \(R_m s_y=C_N-v-t\), \(0\le t\le\lambda\); the true derivative then falls inside a fixed width-\(\lambda\) integral. This proves the asserted factor \(\lambda\) and keeps the actual moving edge, instead of estimating its two signed slopes separately. The bulk already contains \(\lambda\). Globally \(\Psi_{p,r}\) is absolutely continuous, compactly supported in v≥0, with \(\|\Psi'_{p,r}\|_\infty\ll1\): real mark density is bounded by positive native floors and terminal \(\ge1/3\), even on the fixed corners where only a one-sided derivative is used. A shift \(v_0=\log f/L=o(1)\) from an authentic forced d-factor preserves the same local derivative bound on the needed near-zero interval.

#### 4.2. Uniform blocked signed rough-d primitive, including an actual growing p blocker

Put \(B=\operatorname{rad}(QN)\). For the true p and the exact retained outside conductor E, use the blocked Euler product \(K=\operatorname{rad}(BE\prod_{\ell\le p}\ell)\), which can contain many small primes. We need no assertion that the integer K is of polynomial size. Write \(D_K=\prod_{\ell\mid K}(1-1/\ell)^{-1}\). For the unrestricted right source set \(\alpha_K(d)=\mu(d)1_{(d,K)=1}/\varphi(d)\). For the literal whole-squarefree right variant set \(\alpha_K(d)=(\mu(d)/d)1_{(d,K)=1}\prod_{\ell\mid d}(1-1/[\ell(\ell-1)])^{-1}\). Both have an exact ordinary Dirichlet-convolution form
\[
 \alpha_K=(\mu/n)*\beta_K,\qquad
 \sum_n|\beta_K(n)|n^\gamma \ll D_K,
 \qquad \gamma=1/\max\{(\log L)^2,\log(2p)\}.
\tag{P2}
\]
At \(\ell\mid K\) the correction coefficients at powers are \(+\ell^{-j}\). At unblocked primes they are \(-1/(\ell^j(\ell-1))\) in the first variant and \(O(\ell^{-j-2})\) in the second. The absolute Euler factor ratio for blocking primes \(\ell\le p\) is bounded because \(\gamma\sum_{\ell\le p}\log\ell/\ell\ll1\), with \(\gamma\log p\le1\). Other true blocker primes are from actual polynomial-size BE. Split them at \(L^2\): below it \(\gamma\sum_{\ell\le L^2}\log\ell/\ell\ll1\), while above it the true logarithmic-product budget bounds their number \(O(L/\log L)\) and \(\ell^{-1+\gamma}\) is power-small in L. All remaining second-order terms are absolutely summable. This establishes the uniform absolute Rankin Euler calculation, including omitted old conductor factors and true p up to Y.

Let \(A_K(t)=\sum_{d\le e^t}\alpha_K(d)\) for \(t\ge0\). Classical ordinary reciprocal Möbius cancellation gives \(M_\mu(t)=\sum_{n\le e^t}\mu(n)/n\) with decaying integrable bound \(O(e^{-c t^\theta})\) for \(t\ge1\) for a fixed \(\theta>0\); extend by zero for t<0. Convolution in (P2) and actual translations of this true ordinary primitive give
\[
 \int_0^\infty |A_K(t)|\,dt\ll D_K,\qquad
 \int_{\epsilon L}^\infty |A_K(t)|\,dt\ll_{A,\epsilon} D_K L^{-A}
 \quad(\epsilon>0\text{ fixed}).
\tag{P3}
\]
For the tail split \(\log e\le\epsilon L/2\) in the correction coefficient (then the ordinary Möbius tail suffices), versus \(\log e>\epsilon L/2\), bounded by \(e^{-\gamma\epsilon L/2}\sum|\beta_K(e)|e^\gamma\). Here \(e\) is the correction integer; the prefactor is \(\exp(-\gamma\epsilon L/2)\). Since \(\log p\le\sqrt L/(\log L)^2\), the prefactor beats any required power of L. These are genuinely uniform in p and old arithmetic, with no rank bound on d.

Apply ordinary signed partial summation from the unit atom (lower endpoint \(0^-\)), using (P1) and (P3). For every genuine forced-factor shift \(v_0=o(1)\) above,
\[
 \sum_{d\ge1}\alpha_K(d)\Psi_{p,r}\!\left(v_0+\frac{\log d}{L}\right)
   =-\frac1L\int_0^\infty A_K(t)
            \Psi'_{p,r}\!\left(v_0+\frac tL\right)dt
   \ll \frac{D_K}{L}\big(\lambda+O_A(L^{-A})\big).
\tag{P4}
\]
No first-moment approximation or Taylor term over an unsigned d harmonic is used. In particular its factor \(1/L\) is exactly the one missing from the original Page argument.

#### 4.3. Exact Page-forced local structures, including optional squarefree auxiliaries

Reserve all exterior primes in the one genuine inducing E from the below-p sieve, with exact finite inclusion for those \(r<p\). At fixed p, \(\mathcal E\)'s pure P approximate term is induced only in progressions containing all the actual required prime powers of E. On unrestricted j, let \(E_>\) be the actual part of E made of primes \(>p\). If E is incompatible with the actual squarefree exterior modulus, the Page term vanishes. Otherwise primes of E below p occur only among the exact reserved inclusion tags (not in actual p-rough d or native b), p itself is present in the fixed base when it divides E, and \(E_>\mid d\). Thus write \(d=E_> w\), keep genuine \(\mu(E_>)/\varphi(E_>)\), and the remaining coefficient is precisely the unrestricted \(\alpha_K\) in (P2). Its true shift \(v_0=\log E_>/L=o(1)\) is just (P4), not a discarded d-gate. Actual \((E,QN)=1\) required for induced physical progression; if a target nonunit occurs, that genuine term is empty. For the reserved inclusion tags, dropping their forcing only in an absolute upper of their coefficient gives \(\sum_{e_0\mid E_{<p}}1/\varphi(e_0)\ll1\) by the genuine exterior prime harmonic. The region \(p\le Y\) and all native marks have no possible equality of an exterior Page prime with a true mark b, since \(E\le L^B\).

In the literal squarefree m variant, the exact previously expanded \(s_2^2,\ell\) auxiliary gives at each \(r>p\) dividing E the following local coefficients **before the actual µ(r) when r divides d**:
\[
\begin{array}{c|ccc}
 &v_r(E)=1 & v_r(E)=2 & v_r(E)\ge3\\ \hline
 r\nmid d&-1/[r(r-1)]&-1/[r(r-1)]&0\\
 r\mid d&1/r&-1/[r(r-1)]&0 .
\end{array}
\]
This is the actual condition \(v_r(d)+\max(2v_r(s_2),v_r(\ell))\ge v_r(E)\); for \(r\mid d\) and required exponent 3 the two \(s_2\)-including options cancel, exactly. For \(r=p\) the base p is forced and the local magnitude is bounded by \(O(1/\varphi(p))\); for \(r<p\) only the literal reserved tag can supply r since all squarefree auxiliary factors are \(\ge p\). Choose the actual finite subset S of \(r>p\) that divide d, apply the coefficients above, and write \(d=(\prod_{r\in S}r)w\) with all E-primes blocked in w. The unforced \(r>p\) factors give the ordinary \(1-1/[r(r-1)]\) constant and the \(d\)-correction stated in (P2). The sum of the absolute forced-branch coefficients is uniformly bounded (each local sum is \(\ll1/r\), and the exterior primes grow); every branch has \(v_0=o(1)\). The native b mark-return and (P4) apply to every selected branch with its genuine coefficient. No signed spectral power is manufactured by bounding the then-forced outer d primes.

#### 4.4. Recover the exact original normalization

After the pure P arithmetic return the old physical factor is \(h/(\varphi(Q)L)\), whereas \(v_C\asymp hD_Q/(\varphi(Q)L^2)\). Hence **the factor \(L/D_Q\) must be paid**. It is now paid by the \(D_K/L\) from (P4), rather than a false cancellation against the p-min hazard. The genuine below-p sieve main is \(V_{BE}(p)\) with the reserved exterior factors omitted. Its relation to the signed d blocked moment is
\[
 \frac{V_{BE}(p)D_K}{D_Q}
  =\frac{D_{BE}}{D_Q}
       \prod_{\substack{r<p\\r\nmid BE}}\left(1-\frac1{(r-1)^2}\right)
       \prod_{\substack{r=p\\r\nmid BE}}\frac{r}{r-1}
 \ll1.
\tag{P5}
\]
Here each actual prime outside Q contributes uniform negligible total reciprocal in the polynomial blocker BE, using the true growing wheel, so \(D_{BE}/D_Q\) is bounded. The p itself is at most one real factor. Multiplying the remaining true base \(1/\varphi(p)\) and (P4), the genuine per-cell normalized Page error is bounded by
\[
 \ll \sum_{\substack{p\le Y\\p\nmid QN}}
      \frac{\lambda+O_A(L^{-A})}{\varphi(p)}
 \ll \frac{1+\log Y}{L}+O_A(L^{-A})=o(1).
\]
The main affirmative argument does not require a second \(1/r\) from a forced exterior prime, although such a factor is genuine when present. The \(x^{\beta_*-1}\) profile is bounded by 1 and was never flattened before the signed d moment. Arbitrary-log discrepancy, mark harmonic and fundamental-lemma errors are the same actual original summed errors as in the ordinary construction; promote them with the original fixed shifted divisor norm, and add the pointwise normalized \(o(1)\) Page bound. This restores the whole claimed \(o(\sqrt M)\) small-right arm on the stated Y, **using the signed proof above**. No assertion on the remaining weighted prime mass or original full J2 upper.


## 5. Same original physical conclusion, with real limitations

The ordinary signed P-facing and deterministic left-low profiles on the exact arm (1) now cancel to \(o(\sqrt M)\). Genuine compatibility has the one original \(1/\varphi(Q)\) and true radial log factors on BOTH profiles. All primitive, auxiliary, angular shape and tiny-power errors used above are arbitrary-log aggregate, power-small, or o(v_C) by explicit Page control; the real original \(\tau(n)\tau(N-n)^C\) moment cap in each reduced cell gives the standard \(L^1\to L^2\) promotion at \(v_C\asymp(h/Q)(D_Q/L)^2\). After subtracting the exact complete original left \(u\le U_*\), the surviving original Z on this arm is entirely its actual left \(u>U_*\) contribution. Its signed physical norm is \(o(\sqrt M)\) as claimed. This proof **requires the actual tiny p-min mask** and log reserve \(p\le\exp\{\sqrt L/(\log L)^2\}\). It is neither a whole right high norm nor a switch to the polynomial both-rough midpoint ledger. Do not add old giant/gap bounds on overlapping supports.


## Appendix A. Whole opened right: genuine prime–arbitrary-cofactor return

We give the exact arithmetic needed for the unrestricted original left low prefix \(u\le U_*\) against a genuinely opened right word. In the theorem above an additional right smallest-prime predicate lies entirely on the true cofactor of the genuine native marked prime, so it is included in the true actual coefficient, not averaged. The same proof holds for the whole unrestricted opened right word. The deterministic outputs are literal arithmetic profiles; the small-prime theorem proves their equality to the matching genuine prime-facing return by separate argument, without asserting that equality for the rest of the arbitrary-cofactor family.

### A.1. Original source, one genuine unaltered prime slot and all real right divisor labels

Use the actual unchanged original right high word \(B(m)\), \(m=N-n\):
\[
 B(m)=\sum_{\text{actual original nonterminal label }b\mid m}
 F_b(m)
 \sum_{\substack{d_R\mid m/b\\b d_R>U_*}}\mu(d_R)
              \frac{\log(m/(bd_R))}{\log(m/b)} .
\tag{A.1}
\]
For \(H_2\), b is the true marked prime q; for \(H_3\), choose the lesser true marked prime q of the two labelled factors, putting the other in the cofactor. Here \(F_b\) has all original independent native score, ordering and unit/flag restrictions. The genuine q is at least \(N^{a-o(1)}\), \(a=.15733\), and no larger than \(N^{1/2+o(1)}\): each honest selected nonterminal mark is \(\le m/b\) by the original order, so \(q\le m/q\). Write \(m=q r\). If needed enumerate the true optional other prime label \(b/q=q_2\), the literal right \(d_R\), and \(j=m/(bd_R)\), so \(r=q_2 d_R j\), with \(q_2=1\) in H2. Retain every actual \(j,d_R\) and all their genuine signs, including a tiny-prime or nonsquarefree cofactor whenever permitted by the original formula (squareful \(d_R\) is zero by its own \(\mu\)). Repeated originally forbidden true prime labels keep their literal flags. Original target and full-old units may be placed on r from the beginning: q is genuine large and any original forbidden \(q\mid N\) contributes only \(O(1)\) prime labels at its dyad. This exact rectangular coefficient has \(\ll\tau(r)^C\) absolute aggregate over true right labels, for fixed C. No Siegel–Walfisz assumption on this cofactor coefficient or its right divisor cuts.

The cut \(b d_R>U_*\), q order, least native bounds, q/r radial denominators and score all evaluate in a fixed number of numerical log variables (\(q,r,q_2,d_R,j\)). With r and its genuine divisor labels fixed the q intervals are real endpoints, and the real q weight is bounded variation \(\ll L^C\) uniformly on each central dyad. To use high primitive moments, separate the actual finitely many log coordinates by inverse-log boxes and impose every real q interval boundary with finite-height Mellin/Perron and half-integral integer endpoints. A boundary depending on r and those labels remains the cofactor multiplier in this separation, allowed to be divisor-bounded after summing its labels. The log native polynomial score and clipping are Lipschitz on the actual compact log directions; logarithms like \(\log(m/b)\) are bounded below by a positive power-log because the actual composite terminal satisfies the native order (at least \(m^{1/3}\)). Pure q-independent gates are kept exactly in the \(\beta\) weight. Where a q-dependent angular face is enlarged, fix the actual cofactor and its label; the genuine q integer interval of relative width \(\varepsilon=L^{-A'}\) has cost \(O(\varepsilon J+1)\) on q scale J, so the actual global tail \(O(N L^{-A})\) follows by reciprocal divisor moments and \(J\ge N^{.15}\). At the true radial cell boundaries use the exact Mellin endpoints; no power reduction of \(\eta=h/N\) is hidden in a mesh. The logarithmic budget is a **fixed power of L**, not \(N^{o(1)}\) potentially larger than \(\exp\sqrt L\). A forbidden q=r factor, when required, can be counted on a true q² support; impose as a genuine contact as in §2. There are not growing analytic dimensions as the original cofactor rank grows.

### A.2. High primitive transport with arbitrary true cofactor, including its small induced contacts

Use u for the outer opposite Type-I modulus, \(u\le U_*,(u,QN)=1\), \(|\mu(u)|\le1\). Compatible \(m=N-n\) has fixed class \(N-c\bmod Q\) and \(N\bmod u\). After expanding actual characters mod \(Qu\), summing the true classes leaves a single \(1/\varphi(u)\), not an inserted \(\varphi(Q)\) multiplying a BV maximum. The primitive character's conductor splits as \(s_Q d\), \(s_Q\mid Q\), \(d\mid u\), \((d,Q)=1\). Put \(\chi^*\) for the primitive character. Keep \((q r,Q)=1\) as a literal original condition across all comparisons. The missing actual outside-\(d\) coprimality in a primitive replacement is
\[
  \mathbf1_{(qr,u)=1}\quad\text{inside}\quad\chi^*(q r).
\]
Expand the actual inclusion over squarefree \(e\mid u,\ e\mid qr,\ (e,Qd)=1\) (primes already killed by \(\chi^*\) need not be expanded). This is an exact expansion, including small primes of r just outside Q. For a fixed genuine extra e and primitive d, the total u-weight after grouping \([d,e]=de\) is \(\ll L^C/(\varphi(d)\varphi(e))\). Absolute prepared errors may now be grouped by actual e. **Do not** assume every such contact e is a true large prime product.

For \(d\sim R>N^{.001}\), first take the terms with \(q\nmid e\), so \(e\mid r\). Write \(r=e r'\). Use the two actual independent block scales \(J\sim q\) and \(V/e\sim r'\), \(JV\asymp N\), with \(J\ge N^{.15}\) and \(V\ge N^{.499-o(1)}\). The actual cofactor has square norm \(\ll \tau(e)^C (V/e)L^C\) on this shorter real block, not the original \(V\). Primitive large sieve through \(2QR\) and Cauchy give, after the \(1/R\) cost and before \(1/\varphi(e)\), per actual physical interval,
\[
 L^C\tau(e)^C\left(
       \frac{N}{eR}
       + \frac{Q N}{e\sqrt J}
       + \frac{Q N}{\sqrt V\sqrt e}
       + Q^2 R \sqrt{\frac Ne}\right).
\tag{A.2}
\]
For the \(q\nmid e\) within a genuinely factored term, its extra excluded q prime when q divides e can either be removed directly by the next one-block estimate or treated as the difference of these same two exact expansions. After the real \(1/\varphi(e)\), all e sums in (A.2) are absolutely bounded by the true \(e^{-3/2}\) or \(e^{-2}\) divisor harmonics. Thus there is no assumption that e is at least a fixed power; the missing small-contact range incurs no compensation factor. The summed bound reads \(L^C(N/R+QN^{1-.15/2+o(1)}+Q^2 R\sqrt N)\).

If \(q\mid e\), write \(e=q e'\) squarefree, \(e'\mid r\), then freeze this actual q and use one divisor-bounded block \(V/e'\) and the genuine weight \(1/(R\varphi(qe'))\). Cauchy and primitive large sieve give after summing actual q and e', per original interval,
\[
 O\!\left(L^C\left(\frac{QN}{J}
              +\frac{Q^2 R\sqrt N}{\sqrt J}\right)\right).
\tag{A.3}
\]
This follows from \(\sum_{q\sim J}q^{-2}\ll1/J\), \(\sum_{q\sim J}q^{-3/2}\ll J^{-1/2}\) and summable e' reciprocal moments. It also covers the subtractive overlap if the first term was initially enlarged to all \(e\mid r\), as well as a genuine primitive pole/contact \(q\mid u\) once profiled on actual q rather than falsely declaring that impossible. An original true forbidden square \(q^2\mid m\) is another one-block case with r conditioned on q and the same short second length, paid by actual integer support and the primitive one-block bound; keep the free q independent otherwise. If squared q is allowed by the original high word do not remove it. The same inequalities apply to original fixed \(q\mid N\), with at most O(1) positive-power q labels, or include that exact one-variable exclusion in the prime slot.

Multiplying by the actual total \(O(N/h)\) physical intervals and polylogs, (A.2) and (A.3) are \(O_A(NL^{-A})\) throughout \(R\le U_*\). At largest scale \(Q^2 R\sqrt N\) becomes at most \(N/(Qe^{\sqrt L})\) after cells. The finite cuts and true angular shape separation above introduce only polylogs, so this really uses the sharp subpower reserve in the same original \(U_*\), not a smaller fixed power endpoint. The argument itself is the ordinary prime product primitive dispersion; the new step is the two-block \(r=e r'\) contact treatment retaining the genuine q and absolutely summing small arbitrary cofactor contacts. Bare one-block absolute treatment of small e would be inadequate.

### A.3. Low conductors: freeze genuine r and all right labels, use actual prime q

For \(d\sim R\le N^{.001}\) freeze the actual r and its authentic right \(q_2,d_R,j\); q has relative interval length at most \(O(Jh/N)\) in the actual physical cell and compact log dyad. Each zero term in the actual explicit formula difference is \(O(Jh/N\cdot J^{\beta-1})\) with the uniform genuine q weight handled in real partial summation. At \(T=(N/h)(2QR)^4 L^C\), use the grand density bound \(\sum_{f\le F}\sum_{\chi\bmod f}^{*}N(\alpha,T,\chi)\ll (F^2 T)^{C_0(1-\alpha)}L^C\) for \(C_0\le4\) (see the density reference below). For \(F=2QR\) the log-base exponent is below \(.00625+o(1)\), hence \(C_0(.00625+o(1))<.15\). Together with \(J\ge N^{.15}\), partial summation against \(J^{\beta-1}\) controls the sum of all eligible low-family zeros by polylogs before reciprocal conductor averaging. At \(R>L^B\) this is paid by \(1/R\). At \(R\le L^B\), Khale's region at \(|t|\ge10\) and the classical Page alternative at smaller height give the retained nonexceptional distance \(\gg(\log L)^2/L\) from 1, since \(\log(QL^B)+(\log T)^{2/3}(\log\log T)^{1/3}\ll L/(\log L)^2\). Summing the same density estimate now gives arbitrary-log decay for the nonexceptional zeros before averaging. So the interval formula errors, zero averages and all good-family arbitrary-log errors are uniform in the actual r and real right divisor labels. The q proper-power deletion costs at worst \(Q^2 R\,N/\sqrt J\) polylogs when summed over actual r: a given q power is counted once per original disjoint cell for fixed r and true point. This is power-small. The near-origin or real endpoint truncation is the true positive-power q scale, with the same true positive-power margins above.

For low imprimitive contacts without q in e, freeze \(r=e r'\) before the same prime formula. The shorter real r range has ordinary absolute label weight \(\ll V L^C/e\), so after the true u reciprocal \(1/\varphi(e)\) this low error has summable e tail, again not an uncontrolled multiplicity. Contacts containing q still have the one-block payment (A.3). Retain the ordinary pole and, if the old Page alternative supplies one real primitive \(\chi_*\) of \(f=f_Q E\) with \(f_Q\mid Q,(E,Q)=1,E\le L^B\), retain the **entire actual** induced q-prime Page term with its true \(\chi_*(r)\). All other dyadic R>L^B low-family errors, including any exceptional zero outside the tiny family, are paid by their actual \(1/R\) before clipping r. The very close retained Page term occurs only if \(E\mid u\). A modulus sharing a higher old-prime exponent not in \(Q\) is not induced by the actual original \(Qu\) at all. At fixed r recombine all actual e in those ordinary and Page algebraic terms into the **literal** \((r,u)=1\) mask; no small-prime contact is discarded. The frozen q's primitive residue multiplier for the Page term is
\(\overline{\chi_{f_Q}(N-c)}\,\overline{\chi_E(N)}\,\chi_*(r)\), with exactly one \(1/\varphi(Qu)\). To see it, the actual q residue is \( (N-c)\bar r\bmod Q,\ N\bar r\bmod u\) and \(\overline{\chi_*(\bar r)}=\chi_*(r)\). This holds only on forced admissible \((r,u)=1\), and both sides vanish there if an old primitive factor is inadmissible. The actual q-prime forbidden-unit terms involving q itself were already the power-small positive-power contacts (A.3). No Page repair needs a guessed q-density replacing the actual right divisor-log weight.

### A.4. Return the exact left Möbius log moment for each genuine right cofactor

Let \(x=n\) be the real physical radial position within I, \(t=(N-x)/r\) the true continuous q position, and \(\mathcal B(t;r,\ell_R)\) the actual original real external score/log/gate from (A.1) with genuine right divisor tuple \(\ell_R=(q_2,d_R,j)\); it includes \(\mu(d_R)\) and all actual bounds. On this return \(\ell_R,j,d_R,r\) stay literal integers, no right-prime conversion or smooth cutoff has been imposed on them. Denote by \(\mathcal P_r(x)\) this signed tuple sum times \(1/(r\log t)\), with its true q thresholds and exact angular score and radial constraints. Keep \(K_r=\operatorname{rad}(QN r)\) and the ordinary reciprocal Euler constant
\[
 G_K(0)=\prod_{p\mid K}(1-1/p)^{-1}
                 \prod_{p\nmid K}(1-(p-1)^{-2}).
\]
For \(u\le U_*\) with the literal \((u,K_r)=1\), perform the actual \(\mu(u)/\varphi(u)\) sum on \(1-\log u/\log x\). The ordinary zero and log moments in Appendix C, uniform for \(K_r\) of polynomial size, give \(G_{K_r}(0)/\log x+O_A(L^{-A})\). The constants are allowed to **depend on actual r**. Uniformity follows from the genuine absolutely summable Euler correction to \(\mu/w\), its real Rankin tail and the ordinary reciprocal zero-free bound, as in the uniform log-moment calculation in Appendix C. Terms with the forced E in the exceptional branch give
\[
 {\bf1}_{(E,QN r)=1}\frac{\mu(E)}{\varphi(E)}
             \frac{G_{K_r E}(0)}{\log x}+O_A(L^{-A})
\tag{A.4}
\]
if squarefree E, and exactly zero otherwise; the true endpoint \(U_*/E\) remains polynomial here. This is after holding the genuine right \(\chi_*(r)\) and score. No assumption on the average signed cofactor is needed for either formula. Uniform arbitrary-log errors survive summing the original weighted polylog divisor harmonics in r.

The two exact profiles on actual cell C are therefore
\[
 \mathcal A_C=\frac1{\varphi(Q)}
       \int_I\sum_{r}\mathcal P_r(x)\frac{G_{K_r}(0)}{\log x}\,dx,
\]
\[
 \mathcal E_C=-\frac{\overline{\chi_{f_Q}(N-c)}\,\overline{\chi_E(N)}}{\varphi(Q)}
       \frac{\mu(E)}{\varphi(E)}
       \int_I\sum_{\substack{r\\(E,QN r)=1}}
       \chi_*(r)\left(\frac{N-x}{r}\right)^{\beta_*-1}
       \mathcal P_r(x)\frac{G_{K_r E}(0)}{\log x}\,dx .
\tag{A.5}
\]
Set \(\mathcal E_C=0\) if no inducing Page character or nonsquarefree E. Both integrals are real in the actual exceptional case (the ordinary \(\mathcal A\) by its literal signed real weights). These are explicit deterministic arithmetic profiles on the original cell checker, not arbitrary smoothing or prime surrogates used as an unscreened change of input.

All analytical discrepancy bounds so far are arbitrary-log in summed genuine physical absolute error before cell normalization. The original actual complete selected word is bounded by a genuine \(\tau(n)\tau(N-n)^C\) fourth/fixed-divisor moment in each reduced center cell, \(\ll (h/Q)L^C\); the ordinary and optional exact Page profiles separately have the same crude bound by the real reciprocal r-harmonic and \(1/\varphi(Q)\). Thus the genuine original \(L^1\to L^2\) promotion applies with \(v_C\asymp(h/Q)(D_Q/L)^2\). Combining exact left prime power deletion and \(P\) gives the following genuine whole-opened right reduction:
\[
 \left\| Z-\big((\sum_{n\in C}P(n)B(N-n))_C-
                         \mathcal A-\mathcal E\big)\right\|_{\rm old}
        =o(\sqrt M).
\tag{A.6}
\]
Here Z is exactly the original **unrestricted** double-high word (all right marks and true \(D>U_*\), all left \(u>U_*\)), within its literal original native score and original physical flags. Equations (A.5) and (A.6) do not say \(\mathcal A\) is a constant usual \(I_Hv_C\); \(\mathcal E\) is also not silently taken as o. Both simplifications would require new real signed right arithmetic, because \(\mathcal P_r\) can have signed logarithmically large total absolute weight and r-dependent Euler blockers. In particular \(E\to\infty\) alone doesn't license multiplying an o by a power of L. Genuine remaining tasks are to bound the scalar/profile of \(\mathcal A,\mathcal E\) using their exact right Möbius/log structure and to bound the fixed-target prime-facing signed \(\sum P(n)B(N-n)\); neither is supplied by the composite transport alone.


## Appendix B. Ordinary pure-prime arithmetic through the short-cell reserve

For modulus \(u\) coprime to Q in the original cells, consider a reduced exterior residue and the actual reduced old class c. Expand characters modulo \(Qu\), sum over the real compatible c and group each primitive conductor as \(s_Q d\), \(s_Q\mid Q,\ d\mid u,\ (d,Q)=1\). The true modulus multiplicity \(\sum_{d\mid u}1/\varphi(u)\) for each fixed d costs \(O(L^C/\varphi(d))\); the old-class sum cancels only the old \(1/\varphi(Q)\). At \(d\sim R>N^{.001}\), use [Akbary–Hambrook, Theorem 1.2](https://www.cs.uleth.ca/~akbary/Akbary-Hambrook.pdf#page=2) for the single whole family of primitive conductors up to \(2Q R\). After the genuine \(1/R\), the bound per actual cell is
\[
 L^C\big(N/R+QN^{5/6}+Q^2R N^{1/2}+Q^{3/2}R^{1/2}N^{2/3}\big).
\]
The exponent-bearing first and remaining terms are power-small after the actual \(O(N/h)\) cells. If \(R\) extends from \(U_*\) by any of the displayed multiplier reserves at most \(\exp(.35\sqrt L+o(\sqrt L))\), the real leading term after cells is \(\ll N L^C/(Q\exp(.64\sqrt L))\) for large N. Prime terms with a forbidden induced exterior contact cannot have a positive-power central prime equal to an exterior modulus factor. Proper prime powers are removed on their true original position sets, at most \(O(N^{1/2}L^C)\) genuine positions, with total modulus \(\ll N^{.49975+o(1)}\) even under old class suprema (each position has one actual class and interval). Varying bounded-variation genuine radial weights and intervals use the endpoint maxima followed by partial summation.

At \(R\le N^{.001}\) use the low primitive formula of Appendix A for the genuine prime at scale J comparable to N, with true short interval length h. This retains the actual real inducing Page term, if any. It holds for every bounded-variation cutoff here with the same genuine residues, and complete prime positions with nonunit target are absent explicitly. Summed trivial absolute discrepancy at each u and interval is \(O((h/u+Q)L^C)\), from the real Q and u spacing; its fixed divisor-weighted aggregate is \(O(NL^C)\). Cauchy against the arbitrary-log unweighted payment proves the same after any fixed divisor bound on weights, including the actual products of auxiliary small tags with true original mark combinations. This is all-class original short-cell arithmetic, not a global maximum multiplied by \(\varphi(Q)\).

## Appendix C. Uniform actual blocked reciprocal moments

For a true squarefree blocker \(K\supset Q\) with \(K\le N^C\) (as well as the same blocker times a polylog outside conductor), write
\[
 \alpha_K(m)=\mu(m)\mathbf1_{(m,K)=1}/\varphi(m),\qquad
 \sum_{m\ge1}\alpha_K(m)m^{-s}=\zeta(1+s)^{-1}G_K(s).
\]
The Euler factors of the correction \(G_K\) have coefficients \(p^{-j}\) at \(p^j,\ j\ge1\), for \(p\mid K\), and \(-1/[p^j(p-1)]\) for \(p\nmid K\). This follows by multiplying the actual \(\alpha_K\) factor by \((1-p^{-1-s})^{-1}\). Its absolute correction harmonic at a real Rankin shift \(1/(\log L)^2\) is \(L^{O(1)}\): the outside-K factors converge absolutely, and for K-primes split p at \(L^2\), using the true logarithmic product budget in the upper part. Thus on true \(m\ge\exp(L^{1/5})\) endpoints one may convolve with ordinary \(\mu(t)/t\): restrict correction indices below the square root of the endpoint and use ordinary reciprocal Möbius zero-free decay (integrable in log of the endpoint); the discarded correction part is arbitrary-log small by Rankin. It follows by partial summation that
\[
  \sum_{m\le T}\alpha_K(m)=O_A(L^{-A}),\qquad
  \sum_{m\le T}\alpha_K(m)\log m=-G_K(0)+O_A(L^{-A})
\]
at all positive-power T here, uniformly in the actual blocker. The sign of the second identity comes from \(\zeta(1+s)^{-1}=s+O(s^2)\). The coefficient is the literal Euler product in Appendix A. Its ratio to \(D_Q\) tends uniformly to one for polynomial-size K containing Q: outside-wheel prime factors of K have total reciprocal o(1), splitting them below \(2L\) by the genuine reciprocal-prime harmonic and above \(2L\) by their logarithmic product budget, plus at most the one growing old omission. The outside-K factors contribute a tail of \(O(\sum_{p\notin Q}(p-1)^{-2})=o(1)\). If \(E\mid m\) is forced by an actual exterior Page conductor, the term is zero unless E squarefree and admissible, and the actual substitution \(m=E t\) gives the same signed moments with blocker \(K E\) and real coefficient \(\mu(E)/\varphi(E)\). No pointwise small-blocked Hölder hypothesis is needed.

## Primary analytic references used in the appendices

- [Akbary–Hambrook, ordinary primitive Vaughan estimate, Theorem 1.2](https://www.cs.uleth.ca/~akbary/Akbary-Hambrook.pdf#page=2).
- [Koukoulopoulos, grand density input (1.2) and sources](https://arxiv.org/pdf/1405.6592#page=2), and [Khale, Vinogradov–Korobov zero-free region for Dirichlet L-functions](https://arxiv.org/abs/2210.06457), together with the classical one-real-zero Page alternative.
- [Grimmelt, dimension-one fundamental lemma, Lemma 2.4](https://arxiv.org/pdf/1809.10008#page=17) (equivalently the cited Friedlander–Iwaniec lemma). Applied to genuine local factors \(1/(r-1)\) and \(1/r\) with a subset of primes, not an assertion of new prime distribution.
- For the old normalization and relative physical setup, the repository's [original whole-rough-B proof and its Appendices A–B](https://github.com/MakiseKurisu816/goldbach-research/blob/52946720dba1e01827843aabfe8fb87f40acc3fc/papers/gpt-zl-binary-flat-rough-B-complete-Dickman-cancellation/README.md). This link does not supply an assumed global covariance bound; this note proves its own primitive-contact replacement for arbitrary cofactor words.
