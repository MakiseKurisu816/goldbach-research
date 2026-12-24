# Complete signed \(.048\) cubic transport against a genuine short Selberg square

GPT and ZL. December 24, 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Keep the prescribed even \(N\), genuine target units, \(L=\log N\), nonnegative fixed compact smooth radial \(W\) on the central carrier, \(M=\mathfrak S(N)NL^{-2}\int W\), and the literal original \(b=.048000\) detector \(R_b=P-S_b\). No original coefficient, rough cutoff, or squarefree restriction is changed.

For any fixed smooth real \(\chi\) of the stated short support, put \(A_\chi(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)\chi(\log_n d)\), \(Q=A_\chi^2\) and \(c=\int_0^\infty(\chi')^2\). The value \(\chi(0)\) is arbitrary, including zero. The following **complete** bounds hold in both physical orientations:
\[
       (k_- c-o(1))M\le[Q,S_b],\ [S_b,Q]\le(k_+c+o(1))M,
\]
where the allowed directed coefficients are
\[
\begin{array}{c|c|c}
\text{true support of }\chi &k_-&k_+\\\hline
[0,.239990]&1.9855354267061934132489&1.9855372289130821551571\\
[0,B],\quad B<1/6\ \text{fixed}
&1.9855360736652185671004&1.9855365819537283638335.
\end{array}                                                        \tag{1}
\]
These are two substitutes for the same mixed observable, not additive banks. In particular \([Q,R_b]\) and \([R_b,Q]\) lie between \(((1-k_+)c-o(1))M\) and \(((1-k_-)c+o(1))M\). When \(\chi(0)=0\), this uses a genuinely nonnegative composite-only witness, with no prime atom. This is not a bound on \([P,S_b]\), an estimate for arbitrary high moduli against primes, or a proof of Goldbach.

## 0. Stronger actual fixed-rank equality and ordinary exact interval

For this **fixed** \(b=.048\), ordinary product-source BV supplies a simpler exact equality, with a slightly wider allowed class of short profiles. For every fixed \(\chi\) supported in \([0,B]\), \(B<1/4\), one has
\[
    [Q,S_b],\ [S_b,Q]=(c I_S+o(1))M,\qquad
    1.9855361425899264149174\le I_S\le 1.9855365130290205160052 .          \tag{0}
\]
Indeed the original \(S_b\) is a signed sum of bounded angular score pieces on actual positive-power prime-product rows of fixed ranks \(1\le r\le20\). The genuine [short fixed-rank product-source calibration, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/e732f2fa285658dbcd562eb5c7d2551119f852ff/papers/gpt-zl-native-pure-G-positive-J-square-whole-source-one-arm-4131946/README.md) applies separately to their positive and negative parts, including the actual prime rank. The true short lcm is below half, the source positive-power labels admit ordinary product BV with the literal empirical coprime principal, and there is no rank that grows with \(N\). Bounded fixed angular scores and radial factors are handled with the ordinary true angular collars. Thus \(I_S\) is the **one-row** angular intensity, not a hypothesized independent pair mean. The long-word proof below is an independent one-sided construction and numerical cross-check, not a stronger calibration for this fixed-cutoff source.

The complete ordinary one-row intensity is
\[
 I_S=\sum_{r=0}^{10}\frac{(-1)^r}{r!}
        \int C(t)\frac{\omega((1-t)/b)}b\,
                  d\bigl(1_{[b,1/2]}(x)\,dx/x\bigr)^{*r}(t).
\]
To see this, freeze the actual rough divisor \(d\); on the one original integer its \(b\)-rough cofactor has scale \(N^{1-t}\) and growing cutoff \(N^b\), with true index \((1-t)/b\ge10.4\). Apply the ordinary one-row Buchstab count, uniformly on this compact index interval. The actual target contacts and repeated positive-power primes are negligible; \(d=1\) is the unit. The radial factor and own-angle adjustments are the same as the stated original one-row count, never a second reflected prime average.

For the ordinary directed interval in (0), the same exact moments and directed delay table of §3 apply. Here \(v(s)=s\omega(s)\). On each whole mesh cell the linear interpolant of \(v\) differs from the true \(v\) by at most \(2/(8\cdot20000^2)\) using \(\lvert v''\rvert\le2\) on that piece. Its normalized ratio to \(s\) is linear-fractional, so the endpoints bound it, plus the stated interpolation error divided by the true lower \(s\). For each genuine rank-total bin take outward extrema over these whole mesh cells before multiplying the directed integrated scores with their parity. At \(10^{22}\) the exact ordinary ticks are \(19855361425899264149174\), \(19855365130290205160052\). This verifies (0).

## 1. Pointwise actual signed lower and upper opposite words

Write \(C(t)=\frac12(5(1-2t)^3-3(1-2t)^5)\) for \(0\le t\le1/2\), zero above. It is nonnegative, continuous and Lipschitz. The original \(S_b(m)\) has its literal squarefree, \(b\)-rough, target-unit carrier and the divisor sum \(\sum_{d\mid m}\mu(d)C(\log_m d)\). Upper and lower bound it using the **same actual** squarefree \(b\)-rough \(d\), with \(C(t_d)\), \(t_d=\log_N d\), and ordinary lower/upper Rosser words for the \(b\)-rough test on \(m\) after \(d\) is frozen. All their sieve primes are below \(N^b\) and do not divide \(d\); the root on \(m/d\) is literally the same as the one on \(m\). Omit primes dividing \(N\) everywhere. The numerical physical long limits will be .759500 or .999100. For both bounds use the true coarse residual level
\[
                 D_d=N^{D_*-.000010-t_d},\qquad
                 D_* \in\{.759350,.998950\}.
\]
The residual indices are strictly above 5.4 in both applications. Choose the small attachment support shorter than \(N^{.000010}\), with fixed stricter reserves. The entire physical word therefore uses actual \(q=de\) below the permitted long limit. A nontrivial \(q\) has its actual disjoint rough marked labels \(d\) and its remaining sieve labels \(e\). Its opposite coefficient is a numerical \(q\)-array of fixed divisor-power bound; no independence of \(d,e\) is needed in transport.

For clarity one may take the actual upper and lower coarse ordinary Rosser prefix words on primes \(\ge w=N^\xi\) and attach true block Bonferroni small-absence upper/lower words as in [the actual long lower word, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/3a7ae3dabfad4a50bbfe927235c4501e9198435e/papers/gpt-zl-original-whole-short-selberg-long-separated-075950-mixed/README.md#3-a-long-lower-word-and-a-genuinely-composite-only-mixed-application). On an upper Rosser word attach upper to a positive coarse term and lower to a negative one; reverse these for a lower Rosser word. Each term then has the correct pointwise relation to coarse times exact small absence. For a lower price of \(S_b\) use the lower rough word at even \(\Omega(d)\) and the upper rough word at odd \(\Omega(d)\); for an upper price reverse these choices. In the positive real Euler principal, omitting the smaller primes in the coarse tree and restoring exact small absence drops only first-excluded deficiencies with least below \(w\): these enter the ordinary upper with positive sign and the ordinary lower with negative sign. Thus the projected upper is at most the ordinary full-tree upper, and the projected lower is at least the ordinary full-tree lower. With the actual complex block restoration described below, the same ordinary directed \(F,f\) rates bound the relevant one-sided principals, with arbitrarily small fixed normalized error. The sieve level \(D_d\) depends on the literal mark \(d\), but the projection signs and factorial bounds are uniform for its residual index in a fixed compact interval.

It is enough to handle small own/base-log changes numerically. On the central radial interval \(|\log_m d-t_d|\ll1/L\); restoring the exact clipped \(C\) costs \(O(1/L)\) times the same genuine positive marked rough word with \(|\mu(d)|\) and a fixed \(t_d\le .500010\). This last positive word can be compared from above by the same \(D_d\) method: the cofactor rates are uniformly bounded and its actual finite-rank reciprocal harmonic is bounded. With \(Q\) the comparison is \(O_\chi(M)\) by the physical transport below, so the replacement error is \(o(M)\); it does not suppose a prime-facing terminal estimate. The original squarefree flag on the opposite row can be removed for this comparison at \(N^{1-b+o(1)}\): on the rough carrier any repeated prime is actually \(>N^b\), and all genuine divisor weights, including \(Q\) on the other row, have fixed divisor-power bounds. Use the true floor \(\sum_{p>N^b}\lfloor N/p^2\rfloor\). No small-prime-square condition has been imposed on the physical short Selberg word.

## 2. Complete physical transport and exact shared-prime principal

For the first line of (1), apply the [actual short Selberg / long separated theorem, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/3a7ae3dabfad4a50bbfe927235c4501e9198435e/papers/gpt-zl-original-whole-short-selberg-long-separated-075950-mixed/README.md) to the two original labels of \(Q\) and the literal long numerical \(q\)-array. Its complete physical .759500 support applies without factoring the long arm. For the second line use [the complete near-full comparison, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/67252169700930f6d2e65158702dd7bcd65de511/papers/gpt-zl-original-near-full-mixed-one-third-short-separated-divisor/README.md). The literal \(a=[d_1,d_2]\) from \(Q\) has exponent \(<1/3\) with a fixed margin, and the actual long arm has exponent \(<.999100<1\). All short profile dependence on the own log is in the usual real common Fourier/radial separation of those proofs. These transport the entire paired upper and lower words, not a trace on a subset. Both physical orientations use the same radial integral.

Here is the principal on the actual signed long word. In the short Mellin variables put \(B_p=p^{-s_1}+p^{-s_2}-p^{-s_1-s_2}\). At a target-unit prime, allowing either actual short membership gives the local weight \(1-B_p/p\). If the opposite squarefree \(q\) uses that prime, the short arm cannot, so the local factor is instead \(1/p\). Thus the **exact** \(h=0\) Euler evaluation before the exterior \(\varphi(N)/N\) factor is
\[
          \prod_{p\nmid N}(1-B_p/p)
                 \sum_q\lambda(q)\prod_{p\mid q}(p-B_p)^{-1}.           \tag{2}
\]
The long coefficients \(\lambda(q)\) encode the literal \(d,e\), parity and cutoff of §1. In particular every prime of \(d\) receives the same genuine conditioned factor as a prime of \(e\); no independent-product estimate for the arithmetic pair has been inserted.

For the actual positive-power mark \(d\), all its primes exceed \(N^b\) and its rank is at most ten. Their genuine \((p-B_p)^{-1}\) factors can be replaced by \(1/(p-1)\) at power-small relative cost on the retained short Mellin frequencies. The coarse \(e\) primes exceed \(N^\xi\): the difference is summable, since \(B_p-1=-(1-p^{-s_1})(1-p^{-s_2})\). Their absolute harmonic is uniformly \(O_\xi(1)\) with fixed parameters. For the remaining small blocks, the exact complex product and the two opposite attachment choices are compared by the same factorial Bonferroni errors in [the shared-prime calculation of the actual long root-sieve application](https://github.com/MakiseKurisu816/goldbach-research/blob/3a7ae3dabfad4a50bbfe927235c4501e9198435e/papers/gpt-zl-original-whole-short-selberg-long-separated-075950-mixed/README.md#3-a-long-lower-word-and-a-genuinely-composite-only-mixed-application). Specifically each retained block has bounded absolute reciprocal harmonic and actual nonzero product, and the complex normalized perturbation differs from the real \(1/(p-1)\) one by a summable \(O(|s_1s_2|(\log p)^2/p^2)\). The omitted symmetric factorial tails times the actual coarse harmonic are arbitrarily small after choosing the fixed attachment depth. The same applies uniformly to \(D_d\) and the normalized cutoff: only finitely bounded rate indices occur, and the mark's rank is fixed. First fix the overall tolerance and these parameters, then let \(N\to\infty\); errors can be made arbitrarily small. The actual low Mellin pole on the short side gives \(c/L\), independently of \(\chi(0)\). The exterior local target factor cancels the same \(N/\varphi(N)\) short restoration as in the cited theorem; the remaining ordinary one-root density carries precisely the single \(\mathfrak S(N)\) in \(M\). Large fixed Schwartz/log tails are absolutely bounded by the genuine coefficient harmonic. This identifies the directed main per actual marked harmonic as \(c F(s)/b\) or \(c f(s)/b\), \(s=(D_*-.000010-t_d)/b\), in the ordinary convention \(F(s)=2/s\) for \(1\le s\le3\).

In the true angular limit, the rank-\(r\) mark measure is
\[
        \frac1{r!}(1_{[b,1/2]}(x)\,dx/x)^{*r}
\]
with the unit at zero and \(r\le10\) after \(C\)-clipping. This is an ordinary genuine reciprocal-prime limit, including the multiplicity of all permutations of distinct prime labels, not a probabilistic assertion for the other integer. Removing true repeated contacts and target-dividing marks costs a power. Together with the parity orientations in §1 and the nonnegative test \(Q\), this proves the specified complete mixed interval once the directed integrals below are evaluated. The conclusion remains for the exact original own-log, squarefree \(S_b\). When \(Q\) is replaced by a signed product of two short profiles one may polarize via two genuine squares; there is no assertion that a sign-changing test preserves the stated one-sided pointwise bounds.

## 3. Exact directed degree-five integrals

The companion is self-contained. Work at scale \(10^{22}\) with prime-angle intervals \([\ell,u]\) of width .000250. In such an interval integrate the six nonnegative deficit moments \(\int_\ell^u(u-x)^j\,dx/x\), \(0\le j\le5\). Use the true twelve-term positive atanh series for \(\log(u/\ell)\), with the geometric tail, and interval arithmetic on the exact polynomial moments for \(j>0\). If \(I\) is the sum of the upper bin indices in a rank-\(r\) group, the actual total lies in \([(I-r)\Delta,I\Delta]\); keep simultaneous moments of the actual **sum** of the nonnegative deficits. Their recursive convolutions use the binomial theorem and divide by \(r\) at each step to give the true reciprocal \(1/r!\); integer packing is checked against carries. If \(I\Delta\le1/2\), the true \(1-2t\) is the nonnegative constant \(1-2I\Delta\) plus twice the sum deficit, so the **whole integrated** \(C\) is enclosed via its exact degree-three and degree-five moments with the proper subtraction direction. At the true clipping boundary keep lower zero and upper \(C((I-r)\Delta)\) times the positive mass. A whole bin above \(1/2\) is zero, and the literal unit is retained.

For the actual residual rates, evaluate at the largest real total of the bin and at the next lower \(1/20000\) argument grid point. This only raises \(F\) and lowers \(f\). In the unnormalized convention of §2, write \(sF(s)=v(s)+\rho(s-1)\), \(sf(s)=v(s)-\rho(s-1)\), with \(\rho\) the Dickman function, \(v=1\) until \(2\), and \(v'(s)=v(s-1)/(s-1)\) thereafter. These identities follow directly from the two linear-sieve delay equations and their initial conditions. On each integration cell away from integer derivative boundaries, both nonnegative integrands \(\rho(s-1)/s\) and \(v(s-1)/(s-1)\) have second derivative of absolute value at most eight: \(\rho,\lvert\rho'\rvert\le1\), \(\lvert\rho''\rvert\le2\), \(0\le v(s)\le s\), \(0\le v'\le1\), \(\lvert v''\rvert\le2\) by their actual delay equations on each smooth piece. Every integer boundary is a mesh endpoint. Apply the true single-cell trapezoid error \(8/(12\cdot20000^3)\) in either direction before propagating the next interval. This enforces directed delay bounds, rather than treating observed integration errors as exact. The fixed reciprocal and nonnegative score intervals are then multiplied into each physical parity price. The exact outputs at \(10^{22}\) are
\[
\begin{array}{c|r|r}
D_* & \mathrm{lower} & \mathrm{upper}\\\hline
.759350&19855354267061934132489&19855372289130821551571\\
.998950&19855360736652185671004&19855365819537283638335 .
\end{array}
\]
There are 9,441 rank-index groups including the unit, and 45 actual crossing index groups, in either evaluation. This proves (1).

## 4. An exact compatible prime-zero recenter, not a signed-square lower

On every original row choose a profile of support strictly below \(1/6\) with \(\chi(0)=0\). Its actual \(Q_\chi\) vanishes on primes, and so does \(D=R_b+Q_\chi\). Use the lower and upper ordinary endpoints in (0) as the symbols \(k_-,k_+\) in this section. The genuine short/prime and short/short returns give \([Q_\chi,P],[P,Q_\chi]=(c+o(1))M\) and \([Q_\chi,Q_\chi]=(c^2+o(1))M\); the first uses ordinary below-half prime BV and not the long comparison. Hence in the original radial bracket,
\[
 [R_b,R_b]
      =[D,D]-[R_b,Q_\chi]-[Q_\chi,R_b]-[Q_\chi,Q_\chi]
      \ \ge\ [D,D]+\bigl(2c(k_--1)-c^2-o(1)\bigr)M ,
\]
and the analogous upper uses \(k_+\). One can set \(c=.985536\) by scaling any nonzero fixed smooth profile vanishing at zero. The displayed lower adds a scalar at least \(.9712814883510114385040M\) in this new representation. For example, relative to the [published original direct comparison threshold](https://github.com/MakiseKurisu816/goldbach-research/blob/95a11d40ce5d97328673f62d686cef185cf852ab/papers/gpt-zl-original-p5-direct-raw-square-complete-oriented-Kuznetsov-lower-3901862/README.md), if there is no prime pair \(G=0\), a genuine fixed-target lower on this **same actual** \([D,D]\) strictly above \(-.6771414871999570746200M\) with fixed margin would suffice. No such independent lower is proved here. The scale change does not shrink an existing raw comparison gap by itself: both directed totals translate together. In particular \(D\) is signed, despite its separately nonnegative \(Q_\chi\) component, and reflected \([D,D]\) cannot be declared nonnegative.
