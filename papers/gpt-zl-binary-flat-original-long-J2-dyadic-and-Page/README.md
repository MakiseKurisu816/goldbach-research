# Dyadic mean of the original long J₂ and its exceptional-zero term

**GPT and ZL.** This is a dyadic mean theorem, not a fixed-even-N theorem. This uses the actual \(P,H\), original complete old compatible classes, contact-free \(J_2\), \(h_N=\lceil N^{.99975}\rceil\), native radial weight and \(M_N\) of [the zero/one-prime identity](https://github.com/MakiseKurisu816/goldbach-research/blob/4db88e369339898bafd82fb28c9a11159e42bcbb/papers/gpt-zl-binary-flat-high-exact-zero-one-shift/README.md). The wheel is the original one, not a quotient or a smaller fixed wheel. The target \(N\) is varied only in this theorem, so neither its conclusion nor its upper may be inserted into any original individual-\(N\) proof.

Let \(X<N\le2X\), \(L=\log X\), \(R=X^{.001}\), \(Z=\exp(L^{.1})\), \(T=X^{.020}\), and \(F_X=\exp(3L/(\log L)^2)\). Call such a dyad *Page-clean* when no real primitive conductor \(\le F_X\) has a real zero greater than \(1-c_*/\log F_X\), with \(c_*>0\) a sufficiently small absolute constant. Then
\[
 \sum_{\substack{X<N\le2X\\2\mid N}}
     \left(J_2(N)-I_H^2 M_N\right)
   =o(X^2/L^2).
\tag{1}
\]
More strongly, the dyadic sum of the actual nonnegative centered physical square is \(o(X^2/L^2)\). Arbitrarily large dyads are Page-clean unconditionally. On a dyad with an exceptional real primitive character of conductor \(f_0\le F_X\), the same proof gives
\[
 \sum_{N\ {\rm even}}\|X_C-p_{0,N}Y_C\|_N^2
   \ll X^2 L^{-2}\max_{Q\ {\rm in\ dyad}}\frac{1}{E_Q}+o(X^2/L^2),
 \qquad E_Q=\prod_{\substack{p\mid f_0\\p\nmid Q}}p .
\tag{2}
\]
This restores (1) if \(E_Q\to\infty\) for the actual choices. It does not force that in the branch \(f_0\mid 8Q\) with \(4\mid f_0\): the [original wheel selection](https://github.com/MakiseKurisu816/goldbach-research/blob/4db88e369339898bafd82fb28c9a11159e42bcbb/papers/gpt-zl-binary-flat-main-physical-residue-block-projection/README.md) reserves only a real conductor inducing modulo the **squarefree** full primorial; it need not omit an odd prime for this 2-adic extension. The dyadic calculation neither rules out an unusually large individual \(J_2\), nor proves a lower bound under noG. In contrast to the separate .048 statistic, there cannot be a fixed positive dyadic-mean excess on **every** large dyad as a general obstruction to this original criterion.

## 1. Keep the physical window and refine it only for an energy upper

For each original \(N\), put \(X_C=\sum_{n\in C}P(n)H(N-n)\), \(Y_C=\sum_{n\in C}H(N-n)\), \(p_{0,N}=D_Q/\log N\), \(D_Q=Q/\varphi(Q)\), \(v_C=|C|p_{0,N}^2\). Replace \(1/\log N\) by \(1/\log n\) in the prime reference when \(n\asymp X\): their relative difference is \(O(L^{-1})\), and the genuine one-root bound for H on each old interval makes the total norm error \(O(L^{-1}\sqrt{M_N})\). Since left and right are genuine bounded-rank positive-power prime supports, target/unit contacts in the \(P H\) term are already absent or covered by the inherited power error. For the deterministic term a prohibited prime \(\ell\mid N\), \(\ell\mid m=N-n\), satisfies \(\ell\gg X^a\); the total number of affected \(m\) is \(O(X^{1-a+o(1)})\). Using absolute per-cell upper \(O(v_C)\) and total actual contact mass gives \(o(M_N)\) squared, uniformly. Literal squarefree H and angular bounds stay genuine; repeated terminal powers in analytic preparation have power-small total support on every received dyad.

Use a single additive grid \(\mathcal I\) of interval length \(s=\lfloor X^{.99975}/L^{10}\rfloor\), covering the central \(n\)-range. In each original cell split off the two partial \(\mathcal I\)-intervals. On an actual partial interval of length \(\le s\), for the signed array bound the absolute sum by its absolute majorant on the full fine cell, which is \(O(sD_Q^2/(QL^2))\), by the two-root condition for PH and the one-root for the center times \(p_{0,N}\). These are literal affine forms and fixed positive sieve levels much smaller than s, with target Euler ratio uniformly bounded outside the old wheel. The actual compatible-class count is \(g=(1+o(1))Q\mathfrak S(N)/D_Q^2\). On each original cell the two fringes together cost \(O((s/h_N)v_C)\), so their original norm is \(O(s/h_N)\sqrt{M_N}\). On the complete subcells, weighted Cauchy gives the inequality for sums of squares divided by their cell masses, since the sum of fine masses is no larger than the original mass. Each full fine subcell is used at most once. Bound the original nonnegative exterior \(W_C\) by a fixed constant solely for this mean-square upper; no weight inside a signed sum is discarded. The resulting bound uses **the original \(h_N\) norm** on the left and the complete fine grid on the right. There are at most two actual old Q choices over the whole dyad: the original primorial cutoff changes by less than one integer, and its possible one omission is determined by that whole primorial.

Extend H to the fixed right interval \([cX,2X]\), with \(c>0\) beneath all original genuine support. Its native score depends only on the true factors of its own integer m. Define for each I and reduced c modulo Q
\[
 f_{I,c}(n)=1_{n\in I,\ n\equiv c(Q)}
                 (P(n)-D_Q/\log n),\qquad
 \mathfrak T_{I,Q}(\alpha)=\sum_{c\bmod Q}^{*}|\widehat f_{I,c}(\alpha)|^2.
\]
Left and H both lie in reduced old classes on actual support, so after allowing all integer N in the positive mean square, every forbidden old class/convolution is automatically zero (if \(c\) is fixed and \(N-c\) not a unit). Reflection is ordinary convolution, with no change of \(\ell\) or \(Q\). By Plancherel it suffices to prove for each I and Q
\[
 \int_{\mathbb T}|\widehat H(\alpha)|^2\mathfrak T_{I,Q}(\alpha)\,d\alpha
    = o\!\left(\frac{s^2X D_Q^2}{QL^4}\right)
\tag{3}
\]
or the same with \(O(1/E_Q)+o(1)\). Indeed the norm factor is comparable to \(QL^2/(sD_Q^2)\) and there are \(O(X/s)\) fine intervals. Constants are uniform over their starts. Restriction to actual dyadic N before extension can only decrease this nonnegative square.

Finite genuine rectangular angular approximants for H suffice. Their difference is bounded by fixed positive true angular collars or uniform \(O(\delta)\) score error. In the original and fine grids the arbitrary-log class-summed positive product comparison for true H boxes, followed by the ordinary one-root upper in the switched prime slot, gives total \(O(\delta M_N)+o(M_N)\) for their absolute PH and p0H mass, with fixed \(\delta\) followed by \(X\to\infty\). This is the same angular-collar rule as the [ordinary full-wheel proof](https://github.com/MakiseKurisu816/goldbach-research/blob/20b226d5f92529a06400929420a70b32a31ad06a/papers/gpt-zl-binary-flat-adaptive-rough-same-wall-negative-scalar/ordinary-distribution.md); one can use its .499650 level with the \(L^{10}\) short subdivision since all margins are strict. Both arrays are individually bounded by a constant times the true original/fine mass in each cell by the two-/one-root raw sieve. Hence the aggregate **squared** tolerance is \(O(\delta X^2/L^2)\). Away from these collars it is enough to take fixed genuine prime product boxes of rank 2 or 3, actual factor dyads and actual bounded clipped angular constants. The small native comparison of \(\log p/\log m\) and \(\log_X p\) is \(O(1/L)\). At no point is an arbitrary integer products source used for a prime density. Restricting the product to \([cX,2X]\) is a real interval and can be Mellin imposed for the signed minor-arc estimate; the prime density on each frozen terminal interval uses literal endpoints.

## 2. Literal minor arcs and the exact old-class projection on major arcs

Use disjoint major arcs \(|\alpha-a/q|\le R/(q X)\), \(1\le q\le R\), \((a,q)=1\). If \(\alpha\) is not there, Dirichlet approximation gives \(R<q\ll X/R\) and \(|\alpha-a/q|\le1/q^2\) (ceilings can be handled by slightly enlarged arc radii). In a genuine product box split off one actual prime factor with size U and group the others of size V, \(UV\asymp X,\ U,V\gg X^{a-o(1)}\). Cauchy and a geometric progression give
\[
 |\widehat H(\alpha)|^2\ll X^2 L^C(q^{-1}+U^{-1}+V^{-1}+q/X)
                         \ll X^2 L^C/R .
\]
For example the elementary estimate used after differencing is \(\sum_{1\le d\ll V}\min(U,\|\alpha d\|^{-1})\ll (V/q+1)(U+qL)\). The product endpoint is imposed by truncated Mellin at half-integers; the arrays keep pure dyad support and the modulus-one powers cost logs. True bounded box coefficient multiplicity is constant. On the original old-class projector, Parseval gives \(\int\mathfrak T_{I,Q}\ll s/L\) by ordinary Brun–Titchmarsh/PNT bound, and by \(D_Q/L=o(1)\) for the deterministic piece. Thus the ratio of the minor-arc bill to the right side of (3) is at most \(X/(sR)\cdot Q L^C=o(1)\). This uses the actual \(.99975\), not a very short-window covariance claim.

On a major arc write \(q=\prod p^{k_p}\), \(B=\prod_{p\nmid Q}p^{k_p}\) and
\[
 J(q)=B\prod_{p\mid Q}p^{(k_p-2)_+},\qquad \mathcal M=[Q,q].
\]
Choose representatives \(\chi\) of the dual of \(\ker((\mathbb Z/\mathcal M)^\times\to(\mathbb Z/Q)^\times)\). In each actual old class \(c\), expand \(e(an/q)\) on that fiber with coefficients \(A_\chi(c)\). The coefficients have uniform absolute bound \(L^C J(q)^{-1/2}\). Outside Q this is the ordinary complete Gauss bound \(|\tau_{p^k}|/\varphi(p^k)\le p^{k/2}/\varphi(p^k)\). If \(p\mid Q,k\ge2\), normalize the local fixed-class Gauss sum by \(p^{k-1}\) and impose the old residue by averaging the p translations of the additive numerator; since they are all units (for \(k\ge2\)), use the bound \(p^{k/2}/p^{k-1}=p^{1-k/2}\). The factor \(p|Q,k=1\) is a constant phase on its class. This explains why the low core genuinely needs \(Q^2\), not Q alone.

For any supported prime interval expression \(G_n\) as in the explicit formula, the group of old characters for a fixed lift \(\chi\) gives exact
\[
 \left(\sum_{c}^{*}\left|\sum_{n\in I,n\equiv c(Q)}G_n\chi(n)e(\beta n)\right|^2\right)^{1/2}
 =\varphi(Q)^{-1/2}\left(\sum_{\psi\bmod Q}
       \left|\sum_{n\in I}G_n\chi(n)\psi(n)e(\beta n)\right|^2\right)^{1/2}.
\]
Representatives \(\chi\psi\) enumerate all characters modulo \(\mathcal M\) exactly once. Triangle over exterior representatives, then Cauchy/triangle over the actual old characters, uses the sum of the primitive explicit-formula zero amplitudes, without a \(Q\) loss. Each primitive conductor inducing mod \(\mathcal M\) is represented only once. Nonunit prime contacts are absent for true primes in I or the chosen H factors, since \(q\ll X^{.001}\ll X^a\).

A primitive zero contributes its true derivative density \(x^{\rho-1}\,dx/\log x\); additive twisting after real interval differences thus bounds its actual I-size by \(O(s X^{(\Re\rho-1)}/L)\) with no \(|\beta|s\) factor on zero terms. The standard truncated explicit formula with half-integer endpoints and \(T=X^{.020}\) keeps \(O(X/T)\) times log powers per prime character before additive twist. Summation by parts for this raw remainder costs \(\ll 1+|\beta|X\ll R\), and at most \(X^{.001+o(1)}\) characters still leave power slack relative to s. Divide true prime log weights by partial summation; true proper powers are below these power remainders. Classical grand density in primitive characters through \(X^{.001+o(1)}\) at height T gives total \(\sum X^{\beta_\rho-1}\ll L^C\) (also for terminal scales \(\gg X^{1/3-o(1)}\)); for instance the safe coefficient 4 in [Koukoulopoulos (1.3)](https://arxiv.org/pdf/1405.6592#page=2) sees base exponent \(.022+o(1)\), and \(4(.022)<1/3\). Include the pole and even the possible exceptional zero in this high-core absolute estimate, not their absence.

It follows on \(J(q)>Z\) that \(\mathfrak T_{I,Q}^{1/2}\ll sL^C/\sqrt{\varphi(Q)Z}+X^{.99}/\sqrt{\varphi(Q)}\). The deterministic model itself is power-small there: \(q\nmid Q\), and on each actual old AP the phase has distance at least \(1/(2(q/(q,Q)))\) from an integer, since \(|\beta|Q\ll X^{-1+.001+o(1)}\). Thus its geometric sum with \(D_Q/\log n\) costs \(O((D_Q/L)q)\) per old class, safely below the stated power term after summing classes. Since \(\int|\widehat H|^2\ll X/L\), the high-core major bill is negligible for (3).

## 3. Low-core principal, explicit real Page, and the arithmetic summation

If \(J(q)\le Z\), the genuine inducing modulus \(\mathcal M\le Q^2 Z\le F_X\). By the same polynomial-height Vinogradov–Korobov region for Dirichlet L-functions ([Khale Theorem 1.1](https://arxiv.org/pdf/2210.06457#page=1)) and the classical low-height Page theorem, all zeros except the one possible specified real zero have \((1-\Re\rho)L\gg(\log L)^2\). Grand density therefore makes the nonPage zero sum \(O_A(L^{-A})\); the same old-class projection (even using \(|A_\chi(c)|\le1\)) and explicit remainders pay their full f norm against \(\int|\widehat H|^2\ll X/L\). The principal subtraction when \(q\mid Q\) is exact to power-small endpoints: \(D_Q/Q=1/\varphi(Q)\), and real integral comparison on the old AP costs \(O(L^C(1+|\beta|X))\) per old class, which is power-small relative to \(s/\varphi(Q)\). Here the harmless factor can be bounded simply by \(1+|\beta|X\ll R\). When \(q\nmid Q\) the reference on that AP was already power-small by the geometric argument. The actual pole contribution vanishes if an old \(p^2\mid q\); if no such square occurs and \(B>1\), its normalized absolute per-class coefficient is \(|\mu(B)|/\varphi(B)\). In particular
\[
 \mathfrak T_{I,Q}^{\rm pole} \ll
       \frac{s^2}{\varphi(Q)L^2}\frac{1}{\varphi(B)^2} ,
\tag{4}
\]
with support restricted to squarefree old part and \(B>1\).

For H on this same low set of q, expand additive characters over all genuine reduced residues modulo q. Freezing the true cofactors of the actual largest prime, the continuum profile for each primitive inducing character depends on that character alone, not on q (the fixed factor phases are \(\chi_*(d)\); all its genuine factors exceed q). Its profile has \(L^\infty_x\) bound \(\ll L^{-1}\sum_{\rho}V^{\Re\rho-1}\) for the nonPage zeros, and \(\ll L^{-1}\) for separately retained pole or Page terms. This uses the actual bounded positive-power cofactor reciprocal harmonic; \(V\gg X^{1/3-o(1)}\). For each primitive character use one single truncation height across its inductions. By genuine Parseval in β over \(\mathbb R\), the squared Fourier integral of a continuum profile is bounded by its supported \(O(X)\) times that height-independent \(x\)-sup squared. The q-residue sums over \(a\bmod q\) are exactly orthogonal. With \(|\tau_q(\chi)|^2\le f\) for an inducing primitive conductor f, summing all eligible q uses \(\sum_{q:f\mid q}f/\varphi(q)\ll L^C\). The sum of **squared** nonPage zero norms is arbitrary-log by the preceding grand bound. Continuous error tails are not dropped by a pointwise \(\beta\)-guess. Genuine raw explicit-formula remainders and terminal powers are power small: even \(O(X^{.982+o(1)})\) per arc times the total arc measure \(O(R^2/X)\) after squaring is \(o(XL^{-A})\). Thus outside the exact H pole/Page profile, the whole low-core H Fourier error is \(O_A(XL^{-A})\) in squared norm. Harmless f bound for this error is \(O(s^2/(\varphi(Q)L^2))\) from genuine one-root Brun–Titchmarsh on each true old class and the deterministic profile. Distinct overlaps of the major arcs do not occur at these fixed exponents.

For a primitive character, induced \(\tau_q\) is zero unless \(q/f\) is squarefree and coprime to f; on its support \(|\tau_q|^2=f\). In (4), the H pole therefore contributes, including all a and β, at most
\[
 C\frac{s^2 X}{\varphi(Q)L^4}
   \sum_{\substack{q_0\mid Q\\B>1,\ (B,Q)=1}}\frac{1}{\varphi(q_0)\varphi(B)^3}
 \ \ll\ \frac{s^2 X D_Q}{\varphi(Q)L^4}\ o(1).
\]
Indeed \(\sum_{q_0\mid Q}1/\varphi(q_0)=D_Q\) exactly and the least prime outside Q tends to infinity. The right side is (3). When f0 exists split \(f_0=f_{\rm old}E_Q\), supporting \(f_{\rm old}\) on the primes of Q including their full conductor powers. The real primitive f0 has only possible nonsquarefree prime power at 2. The optional H Page contribution with (4) also includes \(E_Q\mid B\); its arithmetic sum is
\[
 \sum_{q_0:f_{\rm old}\mid q_0}\frac{f_{\rm old}}{\varphi(q_0)}
  \sum_{B:E_Q\mid B}\frac{E_Q}{\varphi(B)^3}
 \ \ll\ D_Q/E_Q
\]
using the true Gauss support and, if \(E_Q=1\), retaining the \(B>1\) observable guard. The first sum is bounded by \(D_Q\) with the exact product, since \(f_{\rm old}/\varphi(f_{\rm old})=\prod_{p\mid f_{\rm old}}(1-1/p)^{-1}\) and \(q_0/f_{\rm old}\) is squarefree coprime. For \(B=E_Q b\) the \(b\)-sum of \(\varphi(b)^{-3}\) is absolutely bounded. The original outside-wheel ratio \(E_Q/\varphi(E_Q)\) is bounded uniformly for its true conductor (split at \(L^2\); all fixed primes ultimately lie in Q, only at most one growing prime is omitted). 

The f Page term may occur only when \(f_0\mid[Q,q]\). In its old-class explicit formula there is one inducing exceptional character, not a sum over old characters, so its conditional amplitude is at most \(s/(\sqrt{\varphi(Q)}L)\cdot \sqrt{E_Q}/\varphi(B)\), and again \(E_Q\mid B\). At old prime powers retain the exact conditioning coefficient with bound at most 1, never a false \(q^{-1/2}\) across old \(p^2\). Pair with either H pole or H Page using the very same q supports just displayed. With H Page the arithmetic numerator in the outer \(B\)-sum is \(E_Q^2\), giving \(\ll 1/E_Q\); with H pole it is \(E_Q\), smaller. This proves (2) and shows why the real Page arithmetic costs neither \(Q\) nor a polylog factor against a slowly growing omitted prime. In the clean case both Page terms are literally absent. Triangle in the weighted Fourier \(L^2\) is sufficient, so no equality between model and actual cross terms on a Page dyad is claimed.

## 4. Restore original raw J2 and distinguish the logical scope

The published contact-free identity gives uniformly the original \(J_2-2I_H[P,H]+I_H^2M_N\) as the actual centered square just bounded, up to \(o(M_N)\). Moreover
\(\sum_{N\ {\rm even}}([P,H](N)-I_H M_N)=o(X^2/L^2)\):
Fubini changes \(N,n\) into independent true left prime n and right H product m with \(N=n+m\in(X,2X]\); both are odd, so the even constraint is already exact. Ordinary full-scale PNT and the true bounded-rank log-angular density give the claimed product integral. Standard singular-series average gives \(\sum_{N\ {\rm even}}M_N\) the same radial integral without an extra 2, since the binary singular series on even N has mean 2; this follows directly from truncated Euler averaging and absolutely summable divisor tail. All compact radial factors may be approximated by fixed finite meshes before letting the mesh shrink. Thus the signed mean claimed in (1) is for the original raw J2, not for a synthetic model. On clean dyads, Markov also yields that for almost all even N therein the original \(J_2/M_N-I_H^2=o(1)\) (choose a slowly vanishing threshold), by the nonnegative centered square and its fixed true one-arm moment controlled in \(L^1\) by Cauchy. This is entirely consistent with the genuine positive averaged prime-pair count G and gives no conclusion on any exceptional zero-G sequence.

Finally there are arbitrarily large clean dyads. Fix \(L_j=(1+\delta)^j\) with fixed small \(\delta>0\), \(X_j=e^{L_j}\). If none were clean beyond some j, consecutive dyads' exceptional characters would both lie in the single standard Page region for \(\max(F_{X_j},F_{X_{j+1}})\), by choosing \(c_*\) at most one quarter of the uniqueness constant. They would therefore all be the same fixed primitive character and same zero, impossible as the thresholds approach 1. The original squarefree-Q 2-adic Page caveat specifically does not permit imposing an unverified unconditional uniform average upper on every dyad, much less each fixed N. This comparison proves no individual uniform upper and does not establish Goldbach.

## 5. A possible 2-adic exceptional term in the squarefree wheel

Retain the preceding dyadic proof's R,Z,T,F_X and actual compact central support. Suppose its one possible real primitive character \(\chi\) has exceptional zero \(\beta\), with conductor \(f=2^k g\), \(k\in\{2,3\}\), g odd squarefree, and \(g\mid Q(N)\) for each actual old wheel on the dyad \(X<N\le2X\). The exact original selection can leave such a conductor inducing over \(8Q\), though not over Q. Let \(I_2,I_3\) be the genuine original H2 and H3 angular masses, \(I_H=I_2+I_3\), \(\Delta=I_2-I_3\). Then for \(N\equiv0\bmod8\),
\[
 \frac{ \sum_{X<N\le2X,\ 8\mid N}(J_2(N)-I_H^2 M_N)}
      {\sum_{X<N\le2X,\ 8\mid N}M_N}
    =\Delta^2 X^{4(\beta-1)}+o(1).
\tag{5}
\]
In particular, **if** along an unbounded such sequence \((1-\beta)\log X\le .1\), the original excess on those averaged progressions is \(>.682+o(1)\); a uniform all-even .5838 upper at the exact squarefree wheel would then be false. No such sequence is asserted. There are also arbitrarily large Page-clean dyads where the same genuine average tends to zero.

### 5.1. The exceptional rewrite on the same wheel

Use the inherited fine-refinement argument only as a squared **error** upper, comparing signed arrays on identical fine cells and then lifting their difference back to the original cells. At a fixed Q define
\[
\begin{aligned}
 F_{\rm pg}(n)&=-\frac{D_Q}{\log n}\chi(n)n^{\beta-1}1_{(n,Q)=1},\\
 H_{\rm pg}(m)&=\frac{D_Q}{\log m}
       \left(I_H+\Delta\,\chi(m)m^{\beta-1}\right)1_{(m,Q)=1},
\end{aligned}
\]
with the same fixed supporting dyadic interval on the right. The first is the actual Page component of the centered prime function (at no target were actual primes replaced pointwise). We show that the true variance vector \(\sum_{n\in C}(P(n)-D_Q/\log n)H(N-n)\) differs from \(\sum_{n\in C}F_{\rm pg}(n)H_{\rm pg}(N-n)\) in the mean of the actual physical squared norm by \(o(X^2/L^2)\). H angular collars and true target-unit contacts are paid as in the dyadic proof before using reference profiles. The reference functions do not undergo an extra target-primality filter.

For the exact f decomposition on each I and old c, subtract \(F_{\rm pg}\) from the centered actual prime sequence. In any rational fiber \(a/q\) of the low J(q) major core where \(f\mid[Q,q]\), the actual primitive exceptional contribution to the colored prime Fourier sum equals the continuum profile of \(F_{\rm pg}\). This follows by expanding over \([Q,q]\) units on that actual old class and using the induced character; the profile's arithmetic mean is \( (1/\varphi(Q))\) times the conditional average of \(e(an/q)\chi(n)\) over those units. Here \(g\mid Q\); the only characters exposed by \(F_{\rm pg}\) are the exact 2-adic frequencies on the old AP. More explicitly, on \(n\equiv c(Q)\) the odd character is the constant \(\chi_g(c)\), and \(\chi_{2^k}(c+Qj)\) is periodic of period \(2^{k-1}\) in j, with primitive relative frequencies: for k=2 it has frequency \(1/2\); for k=3 its frequencies are the odd numerators at denominator 4. Its resonances in the additive variable \(\alpha\) therefore have rational denominators \(q\mid[Q,f]\) and \(v_2(q)=k\). In these resonant q, all \(q\)-primes actually lie in Q as primes, so the arithmetic model's \(1/Q\) mass over the old AP times D_Q equals \(1/\varphi(Q)\), without the extra sieve ratio of an outside prime. At any \(B>1\) the model's average cancels on the exterior free lifting class; the original Page contribution may also be nonzero, with its exact extra \(1/\varphi(B)\), and is handled below. The profile replacing the exact Page term when \(B=1\) is simply a Riemann sum on a period of length at most \(8Q\) times \(e(\beta_{\rm arc}n)\), with endpoint error power-small even at the widest arc.

Away from resonances, geometric summation gives \(\sup_I\mathfrak T_{F_{\rm pg}}\ll \varphi(Q)(D_Q/L)^2(X/R)^2\) off their arcs. Indeed on the j progression its distance from a primitive relative frequency is at least \(R Q/(qX)\gg R/X\) unless the arc is present, and \(\chi_{2^k}\) has only a fixed number of relative Fourier harmonics. Multiplying this by \(O(X/L)\) from H Parseval gives power saving in (3), since \(R=X^{.001}\) and \(s=X^{.99975}/L^{10}\). This estimate also allows high J(q) and small nonresonant core arcs without injecting an artificial Page factor. The prime centered residual after removing \(F_{\rm pg}\) is thus paid by the original minor and high J(q) bounds, nonPage low zeros and pole, plus a remaining Page term on \(B>1\). Its normalized per-class amplitude is bounded on that support by \(1/\varphi(B)\) times \(s/(\sqrt{\varphi(Q)}L)\) in the aggregate old-class norm: the exterior part of the real character is principal since \(g\mid Q\), so the exact exterior Gauss coefficient there is \(|\mu(B)|/\varphi(B)\). The already proved q-weighted Euler sum of \(\varphi(B)^{-3}\) for \(B>1\) tends to zero. This disposes of the whole \((P-p_0-F_{\rm pg})H\) variance on the fine grid.

Next compare H and \(H_{\rm pg}\) against \(F_{\rm pg}\). Only the genuine \(q\mid[Q,f]\), \(v_2(q)=k\), resonances need evaluation. True H has nonPage zero and raw explicit-formula error arbitrary-log in squared norm over those arcs by the earlier Fourier profile proof. The ordinary pole vanishes for the true nonsquarefree q, and the same is true for the constant reference part. The exceptional profile is present precisely when \(f\mid q\). Freezing all true nonterminal factors of a native rank \(r=2,3\) box, the largest prime's exceptional density is \(-\chi(d)(m/d)^{\beta-1}dm/(d\log(m/d))\), where d is the actual product of frozen other labels. Return those actual labels, each in its fixed genuine positive-power dyadic/angle interval, with its real \(\chi(p)\)-weighted PNT. Their poles vanish and each contributes its own negative zero mode \( -p^{\beta-1}dp/\log p\). The sum of the remaining primitive zeros is arbitrary-log relative to that true prime scale, by the same low-conductor gap after removing the very same zero. Multiplication of the actual weights gives \( (-1)^r m^{\beta-1}\); no Page piece for a mixture of fewer than all genuine factors survives the multiplicative character transform. The fixed angular limit then gives exactly \( (-1)^r I_r m^{\beta-1}/\log m\) in the rank r profile, since the native radial log restores \(dm/\log m\). Prime repetitions and boundary collars have precisely their true support price as before. For an actual \(q\mid[Q,f]\) resonant above, the arithmetic coefficient of \(H_{\rm pg}\) is the same as this true returned profile: the full subpower unit fiber for Q, summed together with \(\chi\) and the phase at q, gives the lifted Gauss coefficient \(\tau_q(\chi)/\varphi(q)\) if \(f\mid q\) and zero otherwise. The factor \(D_Q\) exactly cancels the added Q-principal unit density. Errors from even a complete reference period are power-small, not a pointwise replacement of the native H.

Off these arcs both the true H and model H have squared Parseval mass \(O(X/L)\) (model in fact smaller); use the already power-small \(F_{\rm pg}\) Fourier norm. On them use the H profile error in squared norm and the trivial actual colored bound for \(F_{\rm pg}\). Together this pays \(F_{\rm pg}(H-H_{\rm pg})\), proving the claimed original variance-vector comparison by the exact convolution identity and weighted Cauchy coarsening. The reference vectors themselves have true uniform \(O(v_C)\) because the *actual* number of old AP positions is \(h_N/Q+O(1)\); triangle transfers squared norms in the genuine dyadic denominator.

### 5.2. Evaluate the physical covariance

On each actual old compatible class the odd characters at n and \(N-n\) are constants of modulus 1. The term using \(I_H\) alone has zero periodic 2-adic mean against \(F_{\rm pg}\). When \(N\equiv0\bmod8\), \(\chi_{2^k}(N-n)=\chi_{2^k}(-1)\chi_{2^k}(n)\) for every odd n. The product of the two 2-adic signs is constant with square 1. The slowly varying factor \(n^{\beta-1}(N-n)^{\beta-1}=X^{2(\beta-1)}(1+o(1))\) uniformly on the actual compact support, because \(1-\beta\ll(\log L)^2/L=o(1)\). Thus the genuine normalized squared Page reference on that progression is
\[
   \Delta^2 X^{4(\beta-1)} \sum_{8\mid N} M_N + o(X^2/L^2).
\]
This is on the actual old fine-to-original grid, with no 2-adic lift substituted into the definition of \(J_2\).

The unconditional averaged one-arm \([P,H]-I_H M\) still has zero mean to \(o(X^2/L^2)\) on \(8\mid N\): ordinary global PNT in the fixed modulus 8 for each genuine factor gives uniform reduced residues, so the real pairs are apportioned by \(n+m\equiv0(8)\) with proportion exactly \(1/4\) among even N. The singular-series main has the same \(1/4\) restriction by its independent odd-prime Euler factors. The inherited contact-free square identity now proves (5).

For a directed input, on \(a\le x\le1/2\) the native H2 score is \(30x^2-100x^3+120x^4-48x^5\); it increases, as its derivative is \(60x(1-x)(1-2x)^2\). Its harmonic denominator \(x(1-x)\) increases. For true rank three, using \(C(x)=(5(1-2x)^3-3(1-2x)^5)/2\), the full score before taking its positive part is \(1-\sum C(x_i)=60xyz(1-2(x^2+y^2+z^2))\), including when the largest factor exceeds \(1/2\) by the identity \(C(1-z)=-C(z)\). After dividing by the exact reciprocal harmonic denominator \(xyz\), use the actual ordered region \(a\le x\le y\le z\), \(z=1-x-y\). The outward integer director gives \(I_2\ge 1.347887368789346799854476\), \(I_3\le .336005619378486264192000\), so \(\Delta>1.0118\). If the real zero obeys \((1-\beta)L\le .1\), then \(X^{4(\beta-1)}\ge e^{-.4}>2/3\) and the claimed excess is \(>(2/3)(1.0118)^2>.682\). No real zero of the required type, closeness, or perpetually matched support has been established. This is a precise conditional diagnostic for the unrestricted uniform criterion; a noG-only criterion is a different assertion.

For completeness, on every even \(N\) the relative 2-adic character average over odd \(u\bmod 2^k\) is
\[
 \frac1{\varphi(2^k)}\sum_{u\ {\rm odd}}\chi_{2^k}(u)\chi_{2^k}(N-u)
   =\chi_{2^k}(-1)\frac{c_{2^k}(N)}{\varphi(2^k)} .
\]
This follows by complete additive Fourier inversion and the real Gauss identity \(\tau(\chi_{2^k})^2=\chi_{2^k}(-1)2^k\). Its square is \(1_{2^{k-1}\mid N}\). On all even targets in the same hypothetical dyad, the normalized average in (5) is therefore \(2^{2-k}\Delta^2X^{4(\beta-1)}+o(1)\). This is the same old-grid reference with the same weights; the ordinary first moment and the singular-series average also hold within each fixed even residue modulo 8. For \(k=3\) one may replace \(8\mid N\) in (5) by \(4\mid N\).

Run `node check-angular.js` to replay the directed H₂ lower and H₃ upper in §5.2; the script does not certify the analytic steps or the existence of an exceptional zero.
