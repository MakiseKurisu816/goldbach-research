# The additive major arcs of the fixed-target native prime–product correlation

**GPT and ZL**

We evaluate the additive major contribution for the genuine correlation of a prime against the original rank-two and rank-three angular weights, at each prescribed even target. On subpower denominator families the same value holds on much wider arcs, of any fixed radius \(N^{-\tau}\) with \(1/6<\tau<1\). The wider part requires a mean-square estimate for the **prime arm only**. An exceptional term, when present, enters with its actual sign on the two native ranks. We do not estimate the remaining signed minor contribution.

## Statement

Let \(N\) be even, \(L=\log N\), and let \(W\) be the original fixed nonnegative compact radial weight of bounded variation, supported inside \((0,1)\). As in the [original scalar normalization](https://github.com/MakiseKurisu816/goldbach-research/blob/4db88e369339898bafd82fb28c9a11159e42bcbb/papers/gpt-zl-binary-flat-high-exact-zero-one-shift/README.md), put
\[
M=\mathfrak S(N)\frac{N}{L^2}\int W(t)\,dt.
\]
The prime indicator \(P\) and native product weights \(H_2,H_3\) carry the same genuine target-unit and squarefree conditions as there. Their floor is \(a=.15733\) in the actual own logarithms. Write \(C(t)=(5(1-2t)^3-3(1-2t)^5)/2\) on \([0,1/2]\). On a genuine rank-two row of own angles \(x\le 1-x\) the score is \(1-C(x)\); on a genuine rank-three row of own angles \(x\le y\le z,\ x+y+z=1\), it is \(60xyz(1-2(x^2+y^2+z^2))_+\). Let \(I_j\) be the corresponding angular intensity: integrate the score over the ordered simplex where all own angles are at least \(a\), against \(\prod x_i^{-1}\,dx_1\cdots dx_{j-1}\). Define the arc subcorrelation by the additive Fourier integral described in §1.

Choose \(R_0=N^\delta\), with either \(0<\delta\le 10^{-5}\) fixed, or \(\delta\to0\) and \(\log R_0/\log L\to\infty\). Set \(F=R_0^4\) and \(T=R_0^{32}\) for the narrow calculation. Landau–Page specifies at most one exceptional real primitive character \(\chi\) of conductor \(f\le F\) with real zero \(b>1-c_0/\log F\) for a sufficiently small absolute \(c_0\). Use \(R=R_0^4\) **only** if that specified \(f\) exists and is \(\le R_0\); then retain its term. Otherwise set \(R=R_0\) and retain none. In particular \(R_0<f\le F\) in the second branch does not induce on any actual chosen denominator, and is not declared to have a regular zero-free gap.

For retained \(\chi\), also write \(\chi_*=\chi,\ \beta_*=b\) for later use and put \(v=N^{b-1}\) and use actual compatible unit pairs modulo \(f\):
\[
 \mathcal U_f(N)=\{u\bmod f:(u(N-u),f)=1\},\quad
 \ell_\chi(N)=\mathbb E_{\mathcal U_f(N)}\chi(u),\quad
 K_\chi(N)=\mathbb E_{\mathcal U_f(N)}\chi(u)\chi(N-u).
\]
The set is nonempty for even \(N\). Set the \(\chi\)-dependent terms to zero in the branch without a retained character. On all reduced \(A/q,\ q\le R\), with actual radius \(R/(qN)\), the contribution is
\[
 \boxed{\quad
 [P,H_j]_{\mathfrak M}
 =I_j\{1+((-1)^j-1)v\ell_\chi(N)-(-1)^jv^2K_\chi(N)\}\,M
       +O(e^{-c/\delta}M)+o(M),\qquad j=2,3 .
 \quad} \tag{1}
\]
Here \(c>0\) and the O-constant are independent of \(N,\delta\) for the fixed weights and floor. At fixed \(\delta\) this is an arbitrarily small fixed tolerance when \(\delta\) is sufficiently small, not a claim that the first error is \(o(M)\) at fixed \(\delta\).

If moreover \(\log R_0=o(L/\log L)\), then for any fixed \(1/6<\tau<1\) the same formula, with simply \(o(M)\) error, holds on the enlarged common radius \(N^{-\tau}\) at every \(q\le R\). Both the original and enlarged collections are disjoint for sufficiently large \(N\). Examples of the subpower base are \(R_0=\exp(L^{1/4})\) and \(R_0=\exp(L/(\log L)^2)\); an example of the enlarged radius is \(N^{-.167}\).

The total ordinary value in the unretained branch is \(I_HM\), where \(I_H=I_2+I_3\). With a retained character it is \((I_H-2I_3v\ell_\chi-(I_2-I_3)v^2K_\chi)M\). From the [same fixed-target high lower and angular director](https://github.com/MakiseKurisu816/goldbach-research/blob/7fe815db4fa39e73812e3e24fe4fab5e0d0c7396/papers/gpt-zl-binary-flat-global-eight-band-high-lower/README.md), in the unretained branch and on a hypothetical target with zero original prime-pair count, the remaining signed contribution on the complement of the enlarged arcs must be at least
\[
 (.165312294129136490070194-o(1))M.
\]
This is a necessary inequality on that branch, not an attained upper or a conclusion that any such target exists.

## 1. Same radial scalar, literal prime factors and a common primitive profile

Write \(X=N\). Use the Fourier convention \(e(t)=e^{2\pi it}\) and put \(\widehat P_W(\alpha)=\sum_n W(n/X)P(n)e(\alpha n)\). Multiply \(H_j(m)\) by a fixed smooth compact \(U(m/X)\) equal to one on the reflected support of W. The signed arc contribution means the integral of \(\widehat P_W(\alpha)\widehat H_j(\alpha)e(-X\alpha)\) on those actual arcs, with this one fixed choice of U. Its full-circle counterpart is exactly the original scalar. For the original fixed bounded-variation compact W, any original exterior cell value sampled within its actual real interval differs from W there by at most the interval's variation. The squared sum of this radial error is O(h Var(W)^2) on the original physical grid of interval length \(h=\lceil N^{.99975}\rceil\) (increase the constant for bounded endpoint overlaps); pairing by Parseval against the other O(√X) sequence gives o(M) on every arc subset. For smooth W the stronger pointwise O(h/X) is also immediate. The old unit condition is automatic for all genuine factors, whose minimum is ≫X^a, since the original old wheel satisfies \(Q=X^{o(1)}\). A genuine prohibited target factor divides X and exceeds X^{a-o(1)}; the total underlying integer support for such m is \(O(X^{1-a+o(1)})\). Removing or restoring this set even inside an arc integral costs o(M) by ordinary additive Parseval and Cauchy. The squarefree native words are the literal increasing distinct-prime labels; one can keep their strict ordering at every stage. No squareful proxy is inserted.

Use the [grand log-free zero count of Thorner–Zaman, Thm. 1.2](https://arxiv.org/pdf/2208.11123#page=2) at parameter 2T for primitive characters of conductor at most F and heights at most T+1; its exponent 99 suffices. Use the standard zero-free region and Landau–Page at F (see [the same primary source, §2.2](https://arxiv.org/pdf/2208.11123#page=3)). Every zero actually included, except the retained real one, has gap at least c₁/(δL); for possible low real zeros this follows from the specified one-zero choice, and for nonreal zeros use the usual \(\log(f(2+T))\) gap. In the narrow branch the possible exceptional zero with \(f>R_0\) is not in these sums, since its character cannot induce. For each primitive character fix a truncation height \(T_\chi\in[T,T+1]\) once for **all** its lifts. Define \(S_\chi=\sum'_\rho X^{-\xi(1-\Re\rho)}\) over its retained-height nonexceptional zeros, where \(\xi=a/2=.078665\). Then
\[
 \sum_\chi S_\chi\ll e^{-c_2/\delta}+X^{-c_3}. \tag{2}
\]
Indeed near one, at \(\sigma\ge39/40\), the density is \(O(\exp((99\cdot32\delta L+O(1))(1-\sigma)))\) with no log loss. Since \(99\cdot32\delta\le.03168<\xi\), integrate starting at gap \(c_1/(\delta L)\). Below \(39/40\), the elementary individual zero count gives sum \(O(F^2(T+1)L^C X^{-\xi/40})=O(X^{-c_3})\): \(40\delta\le.0004<.001966625=\xi/40\). One can restrict the actual primitive family in the narrow branch to f≤R₀ before (2).

At each prime variable in a positive-power dyad, apply the usual truncated explicit formula to \(\sum_{p\le x}\chi(p)\log p\), with main derivative
\[
 k_\chi(x)=1_{\chi=1}-1_{\chi=\chi_*}x^{b-1}
                   -\sum'_\rho x^{\rho-1}.
\]
The genuine prime counting measure has model \(k_\chi(x)\,dx/\log x\). Apply the explicit formula to differences from a fixed real endpoint in the same dyad, so all constant terms, including those at zero, cancel before partial summation. The raw error for such real differences at dyad scale P₀ is \(O(P_0L^C/T)\). To see the elementary reserves: take half-integer endpoints first; the usual truncated remainder and trivial-zero terms fit, proper prime powers are \(O(P_0^{1/2}L^C)\), and moving an endpoint by at most one changes the retained profile by \(O(TL^C)\). These both fit since \(T^2\ll X^{a-o(1)}\). Inductions have the same primitive values on the real factors, which exceed q. Each of P and H_j uses its one primitive χ on the **actual product**, hence all native factors of an H_j term use the same χ.

For H_j use all its genuinely ordered prime labels, with original native angle scores and the actual compact product support. Replace one prime counting measure at a time by its above signed continuum derivative. At fixed remaining variables, the true own-log floor inequalities, ordering and compact product support give finitely many interval pieces and the bounded clipped polynomial score has bounded variation on those pieces. In more detail, the floor for the changing variable is a lower power bound and the other floor constraints are upper power bounds; the score entries are ratios of real logarithms and their positive parts. The sole Fourier phase is \(e(\eta\prod p_i)\), with derivative variation on its true product support \(O(1+|\eta|X)\). Its factor costs at most O(R) here. The genuine dyads have product ∼X and at most \(O(L^j)\) choices; the other real prime/continuum measures have total variation bounded by their scale times fixed log powers by (2). Thus the raw error per primitive transform is \(O(XR L^C/T)\), with the very same estimate for the one prime. This argument avoids approximating the exact angular cuts by a different weighted source.

After all replacements the genuine continuous profile of H_j is a function of m alone. At fixed \(m=\prod x_i\) put \(z_i=\log x_i/\log m\) for the first j−1 coordinates; then \(z_j=1-\sum z_i\). The exact Jacobian of \(\prod dx_i/\log x_i\) is \((dm/\log m)\prod_i z_i^{-1}\prod_{i<j}dz_i\). Therefore the principal and isolated exceptional profiles are respectively \(I_j U(m/X)/\log m\) and \((-1)^j I_j U(m/X)m^{b-1}/\log m\). The latter follows from \(\prod x_i^{b-1}=m^{b-1}\), with one real minus per genuine prime. For P the corresponding factors are \(W(n/X)/\log n\) and \(-W(n/X)n^{b-1}/\log n\). Any other continuum term uses at least one nonexceptional zero. Its aggregate density sup on the actual support is \(O(S_\chi/L)\), since \(|x_i^{\rho-1}|\le X^{-\xi(1-\Re\rho)}\) and the true angular density has finite mass. Separate all regular terms for each primitive χ; their physical L² norm is \(O(\sqrt X S_\chi/L)\). The pole and eligible Page norms are \(O(\sqrt X/L)\). These profiles have no dependence on the inducing q, on A, or on the additive \(\eta\). There is no cost from integrating a pointwise bound over a long \(\eta\)-band.

Raw post-character-expansion errors per additive transform are at most \(O(XR^2 L^C/T)\), by summing at most q≤R Gauss coefficients with modulus at most 1. The full major arc measure is \(O(R^2/X)\); the other full transform is \(O(X)\) by the original coefficients, and its continuum expansion differs by this smaller raw error. The resulting raw mixed integral is \(O(XR^4 L^C/T)=o(M)\), because \(R^4/T\le R_0^{-16}\) and \(\log R_0/\log L\to\infty\) (also at fixed δ).

## 2. Sum the true numerators before any absolute loss

For q and unit A, let \(C_{q,\chi}(A)=\tau_q(\bar\chi)\chi(A)/\varphi(q)\), with a zero if χ does not induce modulo q. The lifted Gauss factor is nonzero only if \(q/f\) is squarefree and coprime to the primitive conductor f; then its absolute value is \(\sqrt f\) before division by \(\varphi(q)\). This is the ordinary additive expansion on genuine units, never an average in N.

A fixed pair of primitive characters χ,ψ with f,g and \(d=[f,g]\) can contribute only on \(q=dk\), with squarefree \(k\) coprime to d. Its true numerator sum is
\[
 A_q(\chi,\psi;X)=\sum_{A\bmod q}^{*}
 e(-AX/q) C_{q,\chi}(A) C_{q,\psi}(A).
\]
By CRT its absolute value is the d-part times \(|c_k(X)|/\varphi(k)^2\). On p^r||d and p|X, use the trivial \(\varphi(p^r)\) in the last character sum: the local prefactor is at most \(p^r/\varphi(p^r)\), exactly the binary singular factor there. If p does not divide X, the numerator is a unit and the last Gauss sum is at most \(p^{r/2}\). The ratio to the true local singular factor \(p(p-2)/(p-1)^2\) is at most \(p^{1-r/2}/(p-2)\), ≤1 for p≥5, bounded by √3 at 3. The prime 2 divides X. Hence
\[
 \sum_q |A_q(\chi,\psi;X)|\ll\mathfrak S(X)
\]
uniformly in both actual conductors and X. The outside-k Euler product causes only a constant: at p|X its absolute term is the true local series term, and off X the ratio between plus and minus reciprocal squares is absolutely convergent. An absolute estimate taken before summing A would not give this.

The additive \(\eta\)-integral for each fixed pair has the same true width for every numerator at its fixed \(q\), so the exact above sum applies before taking absolute values. Cauchy and additive continuum Plancherel bound that integral by the product of the actual profile L² norms. Thus (2), and the preceding uniform q bound for each pair, give \(O((e^{-c/\delta}+X^{-c_3})M)\) for all terms involving a regular zero in either arm, without a time, Q, \(\log X\) or class factor.

## 3. Return the exact principal and Page products

For the retained pairs the additive continuous transforms are \(O((X/L)(1+|\eta|X)^{-1})\) by bounded variation of the fixed compact radial weights and the uniform ordinary/Page derivatives. The product is integrable and its tail beyond \(|\eta|X\ge\sqrt R\) saves \(R^{-1/2}\). Thus extend \(\eta\) to the real line first for \(q\le\sqrt R\). The remaining q tail and the corresponding omitted singular tail are o(M). Here is a uniform elementary check even when the retained conductor grows: in the Page branch \(f\le R_0\) and \(\sqrt R=R_0^2\), so \(q>\sqrt R\) entails genuine \(k=q/f>R_0\). In the no-Page branch only the principal case, \(k=q\), occurs. At fixed power δ a fixed small Rankin power immediately bounds the absolute k-tail. Uniformly for the shrinking δ range use \(t=1/\log L\) in Rankin. The p|X excess in the ratio of the tilted series to the true local product is \(\sum_{p\mid X}(p^t-1)/(p-1)=O(1)\): for p≤L² use \(p^t-1\ll t\log p\) and prime Mertens weighted sum \(O(\log L)\); for p>L² use at most O(L/\log L) real primes and \(p^{-1+t}\le (L^2)^{-1+t}\). The off-X product ratio is bounded uniformly. The actual tail factor \(Y^{-t}\) with \(Y\ge\sqrt{R_0}\) tends to zero by the stated log R₀/log L condition. This proves extension without requiring absolute sum over all numerators.

Principal × principal gives \(\prod_p(1+c_p(X)/(p-1)^2)=\mathfrak S(X)\). For principal × Page, if f is not squarefree this coefficient is zero; equivalently its 2-power primitive component has average zero on the actual compatible odd residues. Otherwise the CRT/Gauss sum at q=fk is
\[
 \frac{\mu(f)f\chi(X)}{\varphi(f)^2}\frac{\mu(k)^2 c_k(X)}{\varphi(k)^2}
\]
on its true coprime support, with \(\chi(X)=0\) if X is not a unit. Relative to the singular series this is exactly \(\ell_\chi(X)\): for each odd p|f, the compatible u have lost only the residue X if p∤X, giving \(-\chi_p(X)/(p-2)\); if p|X the character sums to zero. The lift factors \(\chi(k)\) from both Gauss computations square to one. For Page × Page the q=fk coefficient is
\[
 \chi(-1)\frac{f c_f(X)}{\varphi(f)^2}
             \frac{\mu(k)^2c_k(X)}{\varphi(k)^2}.
\]
Its normalized ratio is exactly \(K_\chi(X)\). This follows at odd p by Jacobi summation, giving \(\chi_p(-1)\) for p|X and \(-\chi_p(-1)/(p-2)\) otherwise (or from the just-displayed Ramanujan factor). For \(2^r\Vert f,\ r=2,3\), the actual average is \(\chi_{2^r}(-1)c_{2^r}(X)/\varphi(2^r)\) by the complete real Gauss square. Thus it vanishes unless \(2^{r-1}\mid X\), and otherwise equals \(\chi_{2^r}(-1)(-1)^{X/2^{r-1}}\). These are local formulas at the given X, not averaged limits.

Finally the four full additive integrals are their real convolution at X. The branch without a retained character uses only the original \(N\int W/L^2\). The others differ by the powers v or v² because \(n,X-n\asymp X\), \((1-b)=o(1)\) in the real branch and the actual \(\log n,\log(X-n)=L+O(1)\). The Page sign is − on P and \((-1)^j\) on H_j, proving (1). This is an actual payment of all rational arcs just specified, without claiming an upper on the signed minor remainder or an individual long J₂ bound.

## 4. Short-interval mean for the single actual prime arm, at the common old-free primitive family

Write \(b_0=N^\tau/2\), and choose fixed \(t<1\) such that \(t>1-\tau\) and \((12/5+\epsilon)t<2\) for some fixed \(\epsilon>0\). Take \(T=N^t\). At \(\tau=.167\), for example, use \(t=.83315,\epsilon=.0002\), giving \(2.4002\,t=1.99972663\). For primitive χ of conductor \(\le R\), use a single \(T_\chi\in[T,T+1]\) for all its lifts. The continuum pure prime profile is
\[
 F_\chi(u)=\frac{W(u/N)}{\log u}\big(1_{\chi=1}
                             -1_{\chi=\chi_*}u^{\beta_*-1}\big),
\]
with just the actual eligible Page term. A genuine Page conductor \(f>R_0\) in the narrow branch is not included in this family.

Let \(\mu_\chi=\sum_p W(p/N)\chi(p)\delta_p-F_\chi(u)\,du\). Then for every A,
\[
 \sum_{\substack{f\le R\\\chi\bmod f\text{ primitive}}}
 \int_{|\eta|\le N^{-\tau}}|\widehat\mu_\chi(\eta)|^2\,d\eta
                 \ll_A N L^{-A}.                                  \tag{3}
\]
Use Gallagher's elementary interval inequality for a finite signed measure, obtained by convolution with the real interval of length \(b_0\) and Plancherel: on the displayed band the interval transform has absolute value \(\gg b_0\), so it is enough to bound \(\sum_\chi\int|\mu_\chi((x,x+b_0])|^2dx/b_0^2\). This bound is on a mean of the actual pure prime array, not uniform in x. For the analytic return one can first put \(\Lambda(n)/\log n\) in place of the prime atom: the genuine sum of squared proper-power coefficients on the full compact interval is \(O(N^{1/2}L^C)\) per primitive χ, hence its total over \(R^2=N^{o(1)}\) primitives and the band is power-small after additive Parseval. The actual additive expansion below still uses only true primes, which are all units at its q.

Use differences of the usual truncated explicit formula for the von Mangoldt sums at **all real endpoints**, anchored at a common endpoint in the same compact dyad, and a common height \(T_\chi\); in the compact range its uniform error is \(O(NL^C/T+L^C)\). One may use the standard distance-to-the-nearest-integer form, with its \(\min(1,\cdot)\log N\) term bounded by \(\log N\); do not shift the zero density by hand between arbitrary real endpoints at this high T. Partial summation with \(W(u/N)/\log u\) gives the same permissible raw error for the weighted interval, and the remaining density is exactly the integral, on the real \((x,x+b_0]\), of
\[
 -\frac{W(u/N)}{\log u}\sum_{\rho}'u^{\rho-1}.
\]
Here the prime pole and actual Page zero have been subtracted in Fχ. The weighted Cauchy inequality in \(u=x+s,0<s<b_0\) bounds its integrated square by \(O(b_0^2/L^2)\int_{cN}^{CN}|\sum_\rho' u^{\rho-1}|^2du\). In the latter mean the exact kernel is \(O(N^{\Re\rho+\Re\rho'-1}/(1+|\gamma-\gamma'|))\). There are \(O(L)\) zeros in any height interval of length one for each primitive χ, so row summation of this kernel after extracting \(N^{\Re\rho-1}\) gives \(O(L^2)\) by the elementary Schur inequality. Thus that mean is
\[
 \ll NL^2\sum_\rho' N^{-2(1-\Re\rho)}.
\]
This pays the short explicit-formula profiles without a time-length loss.

For the grand sum with \(\Re\rho\ge1/2\), use [Koukoulopoulos (1.2), and the primary bounds cited there](https://arxiv.org/pdf/1405.6592#page=2), exponent \(12/5+\epsilon\) with fixed log powers, with parameter \(R^2(2T)\). Its exponent in N is \(t+o(1)\); the strict \( (12/5+\epsilon)t<2\) is the required margin. The [uniform Khale region (1.4)](https://arxiv.org/pdf/2210.06457#page=1) for \(|\gamma|\ge10\), and the ordinary low-height/Page gap otherwise, imply \((1-\Re\rho)L/\log L\to\infty\) uniformly for the nonexceptional zeros in this subpower family. Indeed the possible denominators in the gap are \(O(\log F+L^{2/3}(\log L)^{1/3})=o(L/\log L)\). The grand sum is therefore arbitrary-log small after partial summation. For \(\Re\rho<1/2\) the trivial \(R^2 T L^C\) count against \(N^{-1}\) saves power, since \(t<1\). Finally the whole actual raw remainder costs \(O(N R^2 L^C (N/T+1)^2/b_0^2)\) after the interval mean normalization, again power-small since \(t>1-\tau\). This proves (3).

## 5. Exact additive old-independent Gauss return and shoulder removal

For a character modulo \(q\), write \(\chi^{\rm prim}\) for its inducing primitive character. At \(\alpha=A/q+\eta\) use the exact ordinary unit-character expansion of the *true* prime Fourier row. On each actual prime \(\asymp N\), an induced character equals its primitive one. For fixed q, summing the squared error over the actual reduced A gives by character orthogonality
\[
 {1\over\varphi(q)}\sum_{\chi\bmod q}|\tau_q(\bar\chi)|^2
            \int_{|\eta|\le N^{-\tau}}|\widehat\mu_{\chi^{\rm prim}}(\eta)|^2d\eta .
\]
Summing q across the real arcs costs only fixed log powers, because for one primitive conductor f the nonzero induced Gauss support is \(q=fk\) squarefree in the added k and coprime to f, with \(|\tau_q|^2=f\), and \(\sum_{q:f\mid q}f/\varphi(q)\ll L^C\) on that support. Thus the total true additive squared error is \(O_A(N L^{-A})\). Pair it against the full original H_j Parseval norm \(O(\sqrt N)\). This proves that on the full broad arcs the only relevant contributions from P are the two displayed real profiles. No spectral assumption on H_j was used on those shoulders.

Take the common **inner** radius \(R_0^6/N\) at all q≤R. By actual compact bounded variation of W, the pole and Page Fourier profiles are \(O((N/L)(1+N|\eta|)^{-1})\), uniformly for the possible real \(\beta_*\). Sum their squared shoulder norms by the same reduced-A character orthogonality used above, now for just the at most two literal principal/Page characters. The actual induced q arithmetic is only \(O(L^C)\), not the number of fractions. The continuum tail at \(N|\eta|>R_0^6\) therefore has total squared norm \(O(NL^C/R_0^6)\), arbitrary-log small. Pair with genuine H_j by Parseval again. This removes the whole enlarged shoulder.

On the uniform inner radius apply the narrow-arc native H_j product proof, still at the distinct small height \(R_0^{32}\). Its literal BV/explicit-formula raw per-character error now uses \(1+|\eta|N\ll R_0^6\), the subsequent character expansion costs at most \(R_0^4\), and the true total arc measure is \(\ll R_0^{14}/N\). Hence the full raw pairing is \(O(NL^C R_0^{24}/R_0^{32})=o(M)\). Its other steps are unchanged: exact true log-angle Jacobian, isolated ordinary and all-j-Page tuples, log-free low-height return (now \(\delta=\log R_0/L\to0\)) with exact signed q numerator averaging. The actual centers still sum to the same normalized \(\ell_\chi,K_\chi\) values, and the BV \(\eta\)-tail extension only improves at the common inner radius. This proves the broad assertion of the theorem.
