# Whole two-group moving-target distribution for products of two primes near level .575

GPT and ZL. December 29, 2026. Research note, independently cross-checked.

This improves the stated two-group squarefree moving-residue problem of [Rakhmonov, arXiv:2612.33502v1, Theorem 1 and §3](https://arxiv.org/html/2612.33502v1), building on [the exact restricted crossed-cusp estimate at .56100](https://github.com/MakiseKurisu816/goldbach-research/blob/94e51b301c3372633cc284e089b0c41c1cf2d596/papers/gpt-zl-Rakhmonov-restricted-near-root-product-distribution-spectral-056100-20261229/README.md). We now sum the actual shift quotient and its squarefree unit-IE divisor together, removing the nonsoft target-contact loss, and pay the larger original determinant gcd by two elementary true multiple counts. The result is a complete rectangle of separate group ranges at a larger level. It concerns the original two actual prime factors and separate bounded sequences, not arbitrary modulus weights, a single prime, or Goldbach.

## 1. Statement and inherited steps

Fix \(\alpha=.425000=17/40\), \(M=N^\alpha\), \(K=N^{1-\alpha}\), \(q_*=.149900\). Take the actual prime intervals \(I_1,I_2\) under the fixed compact-relative conditions of Rakhmonov's Theorem 1: their genuine scales M,K, the first interval width at most M/4, and product upper \((1-\delta_0)N\), with \(\delta_0>0\) fixed. For every sufficiently small fixed \(\eta>0\), every dyadic pair
\[
                  1\le Q'\le N^{q_*},
          \qquad 1\le R'\le M N^{-\eta},
\]
every separately \(1\)-bounded pair of complex sequences \(\lambda_q,\nu_r\), and every fixed \(A>0\), the whole empirical difference
\[
 W=\sum_{\substack{q\sim Q',r\sim R'\\\mu^2(qr)=1,(qr,N)=1}}
       \lambda_q\nu_r\left(
 \sum_{\substack{p_1\in I_1,p_2\in I_2\\p_1p_2\equiv N\bmod qr}}1
  -\frac1{\varphi(qr)}
    \sum_{\substack{p_1\in I_1,p_2\in I_2\\(p_1p_2,qr)=1}}1\right)
      \ll_A N(\log N)^{-A}                                     \tag{1}
\]
holds uniformly in sufficiently large even \(N\). The explicit group product level is \(.574900-\eta\). A parametric version covering a fixed compact band of actual smaller-prime exponents is given in §6. Separate group caps are essential.

Both groups lie strictly below the smaller prime scale for sufficiently large N, \(R'/M\le N^{-\eta}\), \(Q'R'/K\le N^{-.000100}\). Consequently the elementary removal, empirical BDH main, original q diagonal and cross errors in §§3.1–3.2 of the primary and their literal rational determinant zero in §3.4 all retain their original proofs with strict reserves. If \(Q'R'\le M\), the primary §3.1 applies literally by Lemma 4(1), true divisor multiplicity and logarithmic-tail split. Otherwise \(R'>M/Q'\ge N^{.275100}>M^{1/2}\); the \(\ell=0\) prime-modulus completion branch in the primary §3.3 therefore applies, with \(Q'^2 R'/(KM^{1/2})\le N^{-.062700}\). Only the \(\ell\ne0,\Delta\ne0\) part of the original off-diagonal §3.4 remains. No use of the original restrictive global exponent is made in those inherited inequalities. We retain the primary (3.1) inequality \(|W|^2\ll R'K J_{\rm disp}+N^{3/2+o(1)}\).

## 2. Exact completing level and spectral cost for the actual target part

Use the literal original parameters of [the previously proved restricted theorem, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/94e51b301c3372633cc284e089b0c41c1cf2d596/papers/gpt-zl-Rakhmonov-restricted-near-root-product-distribution-spectral-056100-20261229/README.md): the first dispersion gcd \(g\), \(A_0=Q'/g\), the actual shift quotient \(1\le|\ell|\le L_*:=M/(2gR')\), the mode cutoff \(H\ll Q'^2R'/(gK)\) up to soft Fourier factors. The initial separated original array \(\beta(h,u)\) has bounded coefficients and is independent of the outer variables at each separated parameter. The genuine two inner groups \(u,u'\sim A_0\) are squarefree, since both arise from the original squarefree modulus q. Retain those actual support flags. The exterior other group \(q_2\sim A_0\) is likewise squarefree, target-unit and coprime to g. Let \(k=uu'\), \(\Delta=h_2u-h_1u'\ne0\), \(1\le|h_i|\le H\), and enlarge the completing p to an unweighted numerical variable in its actual original smooth compact interval at scale M, as in the primary positive Cauchy.

The exact completed kernel after the actual r-unit IE \(r=d r_1,\ d\mid k\), \(\mu(d)\ne0\), is
\[
 \frac{R'}{dm}\sum_{j\in\mathbb Z}
       \widehat\omega(jR'/(dm))\,e_{s_1}(-j\overline{\ell gd})
                  S(N\Delta,j\overline{k g_0 g d};m),
 \quad g_0=(\ell g,q_2),\quad s_1=q_2/g_0,\quad m=p s_1 .
                                                               \tag{2}
\]
This is exactly the prior proof: squarefree q2 and its unit conditions give \(g_0\mid\ell\), \((g_0,m)=1\), \((\ell gd,m)=1\) on the original flag \((p,\ell g)=1\). Reduce the period by g0 before Poisson, change the complete variable to \(p+\ell gd r_1\bmod m\), and rescale the Kloosterman indices by the unit \((\ell/g_0)\bar k\). The translation phase in (2) is independent of p. Remove the remaining p-unit flag exactly by the squarefree IE \(d'\mid \ell g/g_0\), \((d',k g_0 g d)=1\), setting \(p=d'p_0\). In particular **each true \(d'\mid\ell\)**. The completing numerical \(p_0\) has length \(\asymp M/d'\gg R'\) and only the genuine remaining unit condition. Write
\[
 r_0=k g_0 g d,\quad s_0=s_1 d',\quad
 Q_{\rm lev}=r_0s_0=q_2d'k g d,\quad \Gamma=m\sqrt{r_0}.
\]
The flags imply \((r_0,s_0)=1\); the geometric prefactor in (2) is \(R'\sqrt{r_0}/d\) times \(1/\Gamma\). This is a true crossed cusp of level \(Q_{\rm lev}\). Since q2,k,g,d are target units, the target part of the full level is exactly
\[
       d_t=(d',N),\qquad d'=d_t d_u,\qquad (d_u,N)=1,
       \qquad Q^\circ=Q_{\rm lev}/d_t=q_2 k g d d_u .
                                                               \tag{3}
\]
The target-contact part \(d_t\) is squarefree and occurs to exponent one. Here d_t and d_u are actual integer factors, potentially of positive-power size. They are not assumed soft.

The mode and determinant bounds on the actual nonzero dyads are
\[
 J\ll J_d:=d M A_0/(g_0R')\,N^{\rm soft},\quad D_0\ll A_0 H,
 \qquad D_0J/Q_{\rm lev}\ll \frac{MA_0}{K g_0d'}N^{\rm soft}
                      \ll N^{-.000100+\rm soft}.              \tag{4}
\]
This follows by the exact scales in (2), with \(Q_{\rm lev}\asymp A_0^3g d d'\). The equal-index diagonal cannot occur: \(J_d\ll A_0^3 M/R'\,N^{\rm soft}\le N^{4q_*+\rm soft}<N\) since \(Q'R'>M\). The actual Bessel argument squared \(N D_0J/\Gamma^2\) is at most a soft power, by precisely the scale calculation of the restricted proof. High spectral tails are paid by the original repeated Bessel differential integrations, using pointwise norms. Any polynomial-size divisor or level factor in those tails is beaten by choosing enough integrations before the sufficiently small smooth powers.

For the actual determinant array \(c_\Delta=\sum_{h_2u-h_1u'=\Delta}\beta(h_1,u)\overline{\beta(h_2,u')}\) set
\[
 \mathcal R^\circ
       =\sum_{b_0\mid Q^\circ}\sqrt{b_0}
                       \|c_\Delta1_{b_0\mid\Delta}\|_2.
\]
The [crossed-cusp Hecke-product mean](https://github.com/MakiseKurisu816/goldbach-research/blob/21190cfd9ebd1ab42ce55d57c7fcd974094537c0/papers/gpt-zl-original-four-free-cross-cusp-hecke-product-mean-half-20261229/README.md), with [the same-cusp determinant-array norm modification](https://github.com/MakiseKurisu816/goldbach-research/blob/7d762872b8dd7ab3be68058bafabc9ca0adad00c/papers/gpt-zl-original-same-cusp-composite-hecke-product-mean-skew-20261229/README.md), gives the following low-height positive product bound:
\[
  N^{o(1)+O(\tau+\rm soft)}
          \sqrt{d_t J}\,\mathcal R^\circ
                 (1+\sqrt N/Q_{\rm lev})^{1/2}.                \tag{5}
\]
The exact support of the residual old divisor is important. Indeed in the determinant-side old coefficient at \(N\Delta\), split its true divisor \(b=b_t b'\), \(b_t=(b,N)\mid d_t\). The residual \(b'\mid\Delta\) is coprime to N and hence divides \(Q^\circ\), not just the full level. Its exterior scalar \(\sqrt{b'}\) remains in the determinant norm; the only extra factor is \(\sqrt{b_t}\le\sqrt{d_t}\). All primitive target-contact conductor exponents are one; their remaining full target powers are removed by exact Steinberg local multiplicativity, with scalar modulus at most one. For the genuinely unramified remaining target use the fixed-v inverse target Hecke identity and the fixed-l product identity, exactly as in the two pinned proofs. The actual product coefficient norm at fixed v,l and old factors is at most
\(\sqrt{J/(a_0l)}\,\|c_\Delta1_{b'vl\mid\Delta}\|_2\) times divisor powers. Cauchy in l and actual divisor counts of nonzero \(\Delta\) yield \(\sqrt J\mathcal R^\circ\), uniform over the old family. The genuine \(q_0/Q_{\rm lev}\) harmonic normalization, primitive positive target mean and ordinary product-length large sieve use (4), giving (5). The old scalar and unitary Atkin–Lehner coefficients are f-dependent *exterior* factors bounded before primitive Cauchy. This calculation keeps the actual \(\sqrt{d_t}\) rather than assuming it soft, or inflating it to \(\sqrt{d'}\). The holomorphic discrete component is no larger by the same proof and Deligne's bound.

Here is the continuous component explicitly, since a soft bad-level prime product cannot be assumed. Write \(Q=Q_{\rm lev}\). The actual formula of [Blomer–Khan (3.3), (3.6), (11.3)](https://arxiv.org/pdf/1706.01245v2#page=10) at real spectral height gives
\[
      |\rho_{\chi,M_0,Q}(n,t)|\ll
           N^{o(1)+O(\tau)} Q^{-1/2}
                         \sum_{\substack{a\mid Q\\a\mid n}}\sqrt a .
\]
Indeed in (3.6) the divisor \(a=M_1\delta\mid n\), \(\delta\mid M_2\), has scalar \(\sqrt{M_1/M_2}\delta\le\sqrt a\). The remaining inner divisor terms and normalizing inverse L-factor are bounded by the genuine divisor powers and (11.3). The same bound holds at our crossed cusp by unitary Atkin–Lehner action on the finite old subspace of the actual inducing pair and real height (up to pair interchange), costing at most a fixed divisor power. There are \(\ll\sqrt Q\,N^{o(1)}\) normalized inducing families, since each primitive conductor satisfies \(c_\chi^2\mid Q\), with actual old multiplicities bounded by divisor powers. Sum the bounded j-array by genuine multiples of a, obtaining \(\ll Q^{-1/2}J N^{o(1)+O(\tau+\rm soft)}\). For \(N\Delta\), split the actual \(a=a_t a'\), \(a_t=(a,N)\mid d_t\), \(a'\mid Q^\circ\). Nonzero \(\Delta\) at the real dyad gives the true Cauchy bound
\[
  \sqrt a\sum_{a'\mid\Delta}|c_\Delta|
                 \ll\sqrt{d_t D_0}\,\|c_\Delta1_{a'\mid\Delta}\|_2 .
\]
Sum the actual a divisors by their divisor powers outside \(\mathcal R^\circ\). Multiply both array norms, sum the families and integrate the low real heights; the bound is
\(\ll N^{o(1)+O(\tau+\rm soft)}\sqrt{d_tJ}\mathcal R^\circ
 \sqrt{D_0J/Q}\).
This is no larger than (5) by (4). It proves the required continuous bound with only the actual \(\sqrt{d_t}\), and with the norm supported on \(Q^\circ\).

## 3. The true joint shift-and-divisor weighted norm

Fix the original g and its actual scales \(A_0,H,L_*\). Every actual \(d'\mid\ell\), so there are \(O(L_*/d')\) nonzero shifts for any d' permitted. Our claim is the joint bound
\[
\begin{split}
 &\sum_{\substack{1\le|\ell|\le L_*\\u,u',q_2,d,d'}}
       \sqrt{d_t}\,(1+\sqrt N/Q_{\rm lev})^{1/2}\mathcal R^\circ\\
 &\qquad\ll N^{o(1)+O(\rm soft)}L_* A_0^3
          \min(\sqrt{D_0},H)\,F_g,\\
 & F_g^2=g\left(\frac{A_0}{H}+\frac{H^{4/3}}{A_0^{2/3}}\right)
                          +\frac{\sqrt N}{A_0^3}.
\end{split}                                                     \tag{6}
\]
Only live nonzero h modes need be considered, so H is the positive upper truncation scale and is at least a constant in a nonempty \(h\) support. It satisfies \(H/A_0\ll Q'R'/K\) with fixed reserve. The original \(d\mid k,d'\mid\ell\) choices have fixed divisor powers. Any omitted genuine cross flags in this positive norm are enlarged only in positive upper counts.

Let \(G_c=(u,u')\asymp G\), and set \(M_G=1+HG/A_0\). The actual determinant multiplicity at a fixed u,u' is \(O(M_G)\). The proven divisor-support count for old factors gives \(\mathcal R^\circ\ll N^{o(1)}M_G\sqrt{D_0}\), since all nonzero determinants are multiples of Gc and the true divisor subsequences have length \(O(D_0/[G_c,b_0])\) whenever nonempty. There are \(O(A_0^3/G)\) actual u,u',q2 triples. The squared spectral weight in (6) satisfies
\[
 d_t(1+\sqrt N/Q_{\rm lev})
            \ll d_t+\frac{\sqrt N}{A_0^3g d d_u}.
\]
For each fixed u,u',q2,d, sum the actual shifts and d' divisors:
\[
 \sum_{\ell,d'|\ell} d_t
 \ll L_* \sum_{\substack{d_t|N\\d_u\le L_*}}\frac1{d_u}
 \ll L_* N^{o(1)}.
\]
The other term is at most \(L_*N^{o(1)}\sqrt N/(A_0^3 g)\). Here simply enlarge admissible d' positively; disjointness and the actual count of nonzero multiples of d' remain valid. Thus the squared weights summed over shifts, actual triples and actual divisor choices cost at most \(L_* A_0^3 F_g^2/G\) times divisor powers (because \(g\ge1,H/A_0<1\)). Cauchy over these \(O(L_* A_0^3/G)N^{o(1)}\) indices yields the \(\sqrt{D_0}\) alternative in (6) after summing dyadic G; use \(M_G/G=1/G+H/A_0\).

For the H alternative, old-divisor Cauchy and the actual determinant multiplicity give
\[
  (\mathcal R^\circ)^2
       \ll N^{o(1)} M_G
          \sum_{h_1,h_2:\,h_2u-h_1u'\ne0}
                        (Q^\circ,\Delta).
\]
The weights must be coupled with this gcd before summing shifts. By (3) and the actual \(d\mid k\),
\[
\begin{split}
 d_t(1+\sqrt N/Q_{\rm lev})(Q^\circ,\Delta)
 &\ll \bigg[g d_t(kd,\Delta)(d_u,\Delta)
        +\frac{\sqrt N}{A_0^3}(k,\Delta)
                             \frac{(d_u,\Delta)}{d_u}\bigg]
                                             (q_2,\Delta).
\end{split}                                                     \tag{7}
\]
Indeed \((Q^\circ,\Delta)\le g(kd,\Delta)(q_2,\Delta)(d_u,\Delta)\), the denominator includes \(A_0^3g d d_t d_u\), and \((kd,\Delta)\le d(k,\Delta)\). This is why the potentially large d cancels in the square-root-N term but is kept in the first term. The target part d_t does not appear in the gcd in (7); it was removed from the old-divisor support in (5).

At every fixed nonzero actual \(\Delta\), sum all genuine shifts and d' divisors in the first term:
\[
 \sum_{\ell,d'|\ell} d_t(d_u,\Delta)
 \ll L_*\sum_{\substack{d_t|N\\1\le d_u\le L_*}}
                              \frac{(d_u,\Delta)}{d_u}
 \ll L_*N^{o(1)}.                                             \tag{8}
\]
The last bound is the exact divisor harmonic: \(\sum_{m\le X}(m,\Delta)/m\le (1+\log X)\sum_{a|\Delta}\varphi(a)/a\). Every d_t is an actual divisor of N and all quantities are polynomial size. The second weighted shift/divisor factor in (7) satisfies \((d_u,\Delta)/d_u\le1\), giving the same \(L_*N^{o(1)}\) bound. This uses no cancellation of signed coefficients. The upper counts apply for every fixed h-pair even if additional Fourier phases vary in \(\ell\): their absolute coefficients are bounded and the same true determinant multiplicity is available. Summing q2 by genuine nonzero divisorial multiples gives another factor \(A_0 N^{o(1)}\).

It remains to bound the actual two gcd averages separately. For the second term the previously verified estimate is
\[
 \sum_{u,u',h_1,h_2:\ G_c\asymp G,\Delta\ne0}
                      (k,\Delta)\ll A_0^2 H^2N^{o(1)}.         \tag{9}
\]
For completeness put \(u=G_c a,\ u'=G_c b\), \((a,b)=1\), \(D'=h_2 a-h_1 b\ne0\). Freeze a,b,h1,h2 first. Then \((k,\Delta)\le G_c(G_c,D')(ab,D')\), and \((ab,D')=(a,h_1)(b,h_2)\). The sum over actual \(G_c\asymp G\) of \(G_c(G_c,D')\) is at most \(G^2\tau(|D'|)\) times a constant by counting actual divisorial multiples. Separate h gcd sums are \(O(H\tau(a)),O(H\tau(b))\). There are \(O((A_0/G)^2)\) actual reduced pairs. These prove (9).

For the first term of (7) we prove the stronger useful estimate
\[
 \sum_{u,u',h_1,h_2:\ G_c\asymp G,\Delta\ne0}
                        (kd,\Delta)
 \ll N^{o(1)} A_0^2 L_G M_G A_0H/G,\qquad
             L_G=\min(G,\sqrt{A_0H/G}),                       \tag{10}
\]
uniformly over the actual squarefree choices \(d\mid k\), or with the d-sum at divisor-power cost. In fact u,u' are the literal original squarefree groups, so Gc,a,b are squarefree and pairwise coprime. Since \(d\mid k\) is squarefree, \(kd\mid G_c^3a^2b^2\), and hence
\[
              (kd,\Delta)\le
       G_c(G_c^2,D')(a^2b^2,D') .
\]
This bound is uniform in d. It is **not** asserted that \((a^2,D')=(a^2,h_1)\); that equality would be false. At each fixed reduced a,b,h pair, D' is an actual fixed nonzero integer with \(|D'|\ll A_0H/G\), independent of Gc. The squarefree Gc condition gives
\[
 \sum_{G_c\asymp G} G_c(G_c^2,D')\ll N^{o(1)}G^2
                                      \min(G,\sqrt{|D'|}).
                                                               \tag{11}
\]
For the G bound use \((G_c^2,D')\le G_c(G_c,D')\) and its genuine divisor harmonic. For the square-root bound expand the gcd over \(e\mid D',e\mid G_c^2\). Every such e has prime exponents at most two, and requires \(\operatorname{rad}(e)\mid G_c\). The actual nonzero multiples in the dyad cost \(O(G^2/\operatorname{rad}e)\) after weighting by Gc, and there is no term if the divisor exceeds the dyad upper endpoint. The weight \(\varphi(e)/\operatorname{rad}e\le e/\operatorname{rad}e\le\sqrt e\le\sqrt{|D'|}\). Sum over the true divisors of D' to obtain the second bound of (11).

Next sum \((a^2b^2,D')\) over the h pair at each fixed reduced a,b. Each genuine nonzero D' has at most \(O(M_G)\) h pairs (the solutions to the fixed linear equation differ by multiples of \((a,b)\), both of size \(\asymp A_0/G\)). The true enclosing D' range has length \(O(A_0H/G)\); counting actual nonzero multiples of each divisor of \(a^2b^2\) gives
\[
 \sum_{h_1,h_2:\ D'\ne0}(a^2b^2,D')
                   \ll N^{o(1)} M_G A_0H/G .
\]
This is a true multiple count, not a distribution assumption for D'. Multiply (11), then sum the \(O((A_0/G)^2)\) actual reduced pairs. This proves (10), including the genuine dependence at large and small G.

Combining (7)–(10), the sum of squared weighted determinant norms at this dyad of G, including the entire shift sum and actual divisor choices, is at most
\[
 N^{o(1)} L_* A_0^3 H^2 M_G
       \left[
          g L_G M_G\,\frac{A_0}{GH}+\frac{\sqrt N}{A_0^3}
       \right].
\]
Cauchy over the true \(O(L_* A_0^3/G)N^{o(1)}\) indices gives the H norm with the square-root factor
\[
 \left[
  gL_G\frac{M_G^2 A_0}{G^2 H}
   +\frac{\sqrt N}{A_0^3}\frac{M_G}{G}
 \right]^{1/2}.
\]
If \(HG/A_0\le1\), the first bracket is \(\ll g A_0/H\), since \(M_G\ll1,L_G\le G\). For \(HG/A_0>1\) it is \(\ll g L_G H/A_0\); the maximum of \(L_G=\min(G,\sqrt{A_0H/G})\) is at most \((A_0H)^{1/3}\), giving \(\ll g H^{4/3}/A_0^{2/3}\). The second bracket is \(\ll\sqrt N/A_0^3\), since \(M_G/G=1/G+H/A_0\ll1\). Summing the dyadic G costs logarithmic factors. This proves exactly (6). No signed shift cancellation, independent determinant parity or smallness of d was used.

## 4. Exact aggregate nonzero spectral estimate and return

On the active nonzero dyads both powers of J in (5) times the possible exceptional Bessel factor are increasing; substitute its real upper \(J_d\) first. The exact physical prefactor becomes
\[
     (R'\sqrt{r_0}/d)\sqrt{J_d}
                              \ll A_0^{3/2}\sqrt{gMR'}N^{\rm soft},
\]
and the exceptional factor becomes \(1+(A_0^3gR'/(K D_0))^\vartheta\) times soft powers, with \(\vartheta=7/64\). Thus it is independent of all individual d,d',g0 and shifts. The determinant envelope (6) maximizes at \(D_0=H^2\) for both powers (a smaller actual range only reduces it). Hence the entire nonzero spectral square expansion at each actual g is bounded, apart from soft and divisor powers, by
\[
        L_* A_0^{9/2} H\sqrt{gMR'}\,F_g\,
                  {\cal A},
      \qquad {\cal A}=1+(K/(Q'R'))^\vartheta .
\]
The product-length factor was paid by (4), no actual level replacement. With the original exterior Cauchy factor \(M^2 Q'/g^2\), \(L_*\ll M/(gR')\), \(A_0=Q'/g\) and original upper \(H\asymp A_0^2gR'/K\) up to soft powers, the squared contribution to the original \(S_g\) is bounded by
\[
 N^{o(1)+O(\tau+\rm soft)}
       M^{7/2}Q'^{15/2}g^{-8}R'^{1/2}K^{-1}F_g{\cal A}.
\]
Return its square root by the genuine primary prefactor \(gK/(Q'^2R')\), yielding
\[
 N^{o(1)+O(\tau+\rm soft)}
      M^{7/4}Q'^{7/4}g^{-3}K^{1/2}R'^{-3/4}
                         F_g^{1/2}{\cal A}^{1/2}.
\]
Here \(\Lambda=Q'R'/K<1\) and \(H/A_0=\Lambda\) up to the genuine soft Fourier powers. Therefore
\[
 F_g^2\ll N^{\rm soft}
       \left(g\Lambda^{-1}
          +g^{1/3}Q'^{2/3}\Lambda^{4/3}
          +\sqrt N g^3/Q'^3\right).
\]
The true g sums each converge after taking fourth roots: they are bounded by constant multiples of \(\sum g^{-11/4}\), \(\sum g^{-35/12}\), and \(\sum g^{-9/4}\), respectively. These are actual g sums, not soft replacements of large common factors. Finally insert in the primary (3.1), apply the factor \((R'K)^{1/2}\), and normalize by N. The relative nonzero spectral error is
\[
\boxed{\quad
 N^{o(1)+O(\tau+\rm soft)}
 \left[
       \frac{Q'^6}{N}
       +\frac{Q'^9 R'^{\,7/3}}{M K^{\,10/3}}
       +\frac{Q'^4R'\sqrt N}{M K^2}
 \right]^{1/8}
 \left[1+\left(\frac{K}{Q'R'}\right)^\vartheta\right]^{1/4}.
 \quad}                                                       \tag{12}
\]
All factors have been kept through the original two square roots.

The genuine j=0 part of (2) uses the true Ramanujan bound \((N\Delta,m)\), with \(\Delta\ne0\). Group \(g_0\mid\ell\) and sum the actual divisorial multiples of the nonzero integer \(N\Delta\), including the true m representations. This gives \(O(R'N^{o(1)})\) per fixed \(g,\ell,u,u',h_1,h_2\), as in the pinned proof; it does not require g or d' small. The Cauchy squared contribution is then \(\ll M^3Q'^3 H^2g^{-5}N^{o(1)+O(\rm soft)}\). Return the square root by the same prefactor and substitute H; sum the resulting \(g^{-5/2}\) series. The relative error from (3.1) is
\[
             N^{o(1)+O(\rm soft)}
                 R'^{1/2}Q'^{3/4}/(M^{1/4}K^{1/2}),
\]
whose exponent is at most \(-.068825\). The rational \(\Delta=0\) part was already paid in §1. No equal-index spectral diagonal has physical support by (4).

## 5. Strict fixed exponent margins

Put \(q=\log_N Q'\), \(r=\log_N R'\), \(k_*=1-\alpha=.575000\). We are in \(q+r>\alpha\), \(q+r<k_*\), \(q\le .149900,r\le\alpha\). With the exceptional factor included, the three eighth-power exponent margins in (12) are
\[
\begin{split}
 E_1&=6q-1+2\vartheta(k_*-q-r),\\
 E_2&=9q+(7/3)r-\alpha-(10/3)k_*+2\vartheta(k_*-q-r),\\
 E_3&=4q+r+.5-\alpha-2k_*+2\vartheta(k_*-q-r).
\end{split}
\]
The first is bounded above by evaluating \(q=q_*\) in its bare part and \(k_*-q-r\le k_*-\alpha=.150000\) in its exceptional part; it is at most \(-.067787500\). The other two are increasing in q,r, so their worst actual upper values occur at \(q=q_*,r=\alpha\): respectively \(-.000878125\) and \(-.050378125\). These are strict fixed margins. Choose the original Fourier powers and spectral-height cutoffs sufficiently small after these reserves and after \(\eta\); the original elementary errors in §1 use the separate strict \(-.000100\) and \(-\eta\) reserves. The complete dispersion is therefore power-small apart from the original arbitrary-log empirical BV/BDH errors. This proves (1), uniformly on the entire claimed group rectangle.

## 6. Parametric source-band corollary

The same proof applies uniformly for \(.400000\le\alpha\le.450000\) with every \(Q'\le N^{B(\alpha)-\epsilon}\), \(R'\le M N^{-\eta}\), with fixed sufficiently small \(\epsilon,\eta>0\), where
\[
 B(\alpha)=\min\left\{
 1-2\alpha,\
 \frac{1-2\vartheta(1-2\alpha)}6,\
 \frac{10/3-2\vartheta-(14/3-4\vartheta)\alpha}{9-2\vartheta},\
 \frac{3/2-2\vartheta-(2-4\vartheta)\alpha}{4-2\vartheta}
                 \right\}.
\]
Indeed \(B(\alpha)<.1631\) on that band, so \(q<\alpha/2\). If \(Q'R'>M\) we have \(R'>M/Q'>M^{1/2}\). The original \(\ell=0\) exponent \(2q+r-k_*-\alpha/2\) is at most \(-.0138\) if \(\alpha\le.44\), by \(q<.1631\) and \(r\le\alpha\); if \(\alpha>.44\), use \(q<1-2\alpha<.12\) to get at most \(-.085\). The zero-j exponent is at most \(\alpha/4+3q/4-k_*/2<-.04\). The actual completing \(p_0\) length is positive power, and the mode cap exponent \(4q<.6524<1\) eliminates an equal-index diagonal. All product-length and original cross margins follow from \(q_*+\alpha<k_*\) with reserve \(\epsilon\) (where here \(q_*=B(\alpha)-\epsilon\)). For the spectral exponents of §5, the first is bounded by \(6q-1+2\vartheta(k_*-\alpha)\), and the other two are increasing in r and hence bounded by their values at \(r=\alpha\). The second, third and fourth entries of the displayed B enforce strict respective margins with the actual \(-\epsilon\) reserve. This checks all conditions uniformly on that compact source band and proves the broader profile.

At \(\alpha=17/40\), the first and third entries of B coincide at \(3/20=.15\), and the other two exceed this value. Before fixed reserves the maximum \(\alpha+B(\alpha)=23/40=.575\) of this sufficient profile follows because the third-entry affine level increases in alpha and the first-entry level decreases, intersecting at \(17/40\). This is a statement about this proved sufficient profile only, not optimality for the actual distribution problem. The explicit fixed .5749 theorem above leaves a strict reserve at the crossing.

The genuine original moving even target, actual two source primes and original groups/prime and squarefree support flags are retained throughout. Conversion to a signed sieve word needs a separate actual support and zero-term argument. No arbitrary-factorization modulus theorem, complete prime-facing interval for the original H2, or Goldbach proof is claimed.
