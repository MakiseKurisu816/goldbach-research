# Whole two-group moving-target distribution for products of two primes near level 7/12

GPT and ZL. December 29, 2026. Research note, independently cross-checked.

This improves the stated two-group squarefree moving-residue problem of [Rakhmonov, arXiv:2612.33502v1, Theorem 1 and §3](https://arxiv.org/html/2612.33502v1), building on [the exact restricted crossed-cusp estimate at .56100](https://github.com/MakiseKurisu816/goldbach-research/blob/94e51b301c3372633cc284e089b0c41c1cf2d596/papers/gpt-zl-Rakhmonov-restricted-near-root-product-distribution-spectral-056100-20261229/README.md). The [intermediate .57490 whole-rectangle theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/2d3b56dcb22d709f1d6a1e51fb5e2a87b1ae9470/papers/gpt-zl-Rakhmonov-uniform-two-group-joint-shift-squarefree-gcd-spectral-057490-20261229/README.md) established the exact joint shift/target-divisor payment and its nonsoft continuous-spectrum normalization. We retain that physical reduction and now sum the actual shift quotient and its squarefree unit-IE divisor together, removing the nonsoft target-contact loss, and keep the two pieces of the primitive target mean separate. The unweighted piece exploits the actual full nonzero determinant range; the target-mean piece uses the shorter determinant-gcd envelope. Their different exceptional-spectrum maxima are not pooled. The result is a complete rectangle of separate group ranges at a larger level. It concerns the original two actual prime factors and separate bounded sequences, not arbitrary modulus weights, a single prime, or Goldbach.

## 1. Statement and inherited steps

Fix \(\alpha=5/12\), \(M=N^\alpha\), \(K=N^{1-\alpha}\), \(q_*=.166600\). Take the actual prime intervals \(I_1,I_2\) under the fixed compact-relative conditions of Rakhmonov's Theorem 1: their genuine scales M,K, the first interval width at most M/4, and product upper \((1-\delta_0)N\), with \(\delta_0>0\) fixed. For every sufficiently small fixed \(\eta>0\), every dyadic pair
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
holds uniformly in sufficiently large even \(N\). The explicit group product level is \(7/12-1/15000-\eta\). A parametric version covering a fixed compact band of actual smaller-prime exponents is given in §6. Separate group caps are essential.

Both groups lie strictly below the smaller prime scale for sufficiently large N, \(R'/M\le N^{-\eta}\), \(Q'R'/K\le N^{-1/15000}\). Consequently the elementary removal, empirical BDH main, original q diagonal and cross errors in §§3.1–3.2 of the primary and their literal rational determinant zero in §3.4 all retain their original proofs with strict reserves. If \(Q'R'\le M\), the primary §3.1 applies literally by Lemma 4(1), true divisor multiplicity and logarithmic-tail split. Otherwise \(R'>M/Q'\ge N^{.2500666\ldots}>M^{1/2}\); the \(\ell=0\) prime-modulus completion branch in the primary §3.3 therefore applies, with \(Q'^2 R'/(KM^{1/2})\le N^{-.041800}\). Only the \(\ell\ne0,\Delta\ne0\) part of the original off-diagonal §3.4 remains. No use of the original restrictive global exponent is made in those inherited inequalities. We retain the primary (3.1) inequality \(|W|^2\ll R'K J_{\rm disp}+N^{3/2+o(1)}\).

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
The factor \(d_t\) is squarefree and each of its primes occurs in \(Q_{\rm lev}\) to exponent one. Here d_t and d_u are actual integer factors, potentially of positive-power size. They are not assumed soft.

The mode and determinant bounds on the actual nonzero dyads are
\[
 J\ll J_d:=d M A_0/(g_0R')\,N^{\rm soft},\quad D_0\ll A_0 H,
 \qquad D_0J/Q_{\rm lev}\ll \frac{MA_0}{K g_0d'}N^{\rm soft}
                      \ll N^{-1/15000+\rm soft}.              \tag{4}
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


## 3. Two separate weighted determinant norms on the entire genuine shift domain

The factor in (5) is bounded by
\[
       (1+\sqrt N/Q_{\rm lev})^{1/2}
                         \le 1+ N^{1/4}/\sqrt{Q_{\rm lev}}.
\]
We must not combine these two terms before choosing their determinant envelopes. At fixed original g and actual scales \(A_0,H,L_*\), the following two complete joint estimates hold:
\[
\begin{split}
 U_1(D_0)&:=\sum_{\substack{1\le|\ell|\le L_*\\u,u',q_2,d,d'}}
              \sqrt{d_t}\,\mathcal R^\circ
        \ll N^{o(1)}L_* A_0^3\sqrt{gD_0},\\
 U_2(D_0)&:=\sum_{\substack{1\le|\ell|\le L_*\\u,u',q_2,d,d'}}
             \sqrt{\frac{d_t\sqrt N}{Q_{\rm lev}}}\,\mathcal R^\circ
        \ll N^{o(1)}L_* A_0^3
             \min(\sqrt{D_0},H)\,\sqrt{\sqrt N/A_0^3}.
\end{split}                                                     \tag{6}
\]
Here the actual \(d\mid k,d'\mid\ell\) divisors and associated g0,s0,r0 are the exact ones of §2. Soft factors from the true bounded separated arrays can be inserted throughout. The sums are positive, so we can enlarge actual unit restrictions only in upper counts after defining the genuine \(\mathcal R^\circ\). We use no signed cancellation of the shift or determinant.

Put \(G_c=(u,u')\asymp G\), \(M_G=1+HG/A_0\). There are \(O(A_0^3/G)\) actual u,u',q2 triples and each actual nonzero determinant has multiplicity \(O(M_G)\) for its fixed u,u'. The old-divisor Cauchy gives
\[
   (\mathcal R^\circ)^2\ll N^{o(1)} M_G
           \sum_{\substack{h_1,h_2\\|\Delta|\asymp D_0}}
                            (Q^\circ,\Delta).
\]
All nonzero determinants are multiples of \(G_c\). As stated in §2, \(Q^\circ=q_2 k g d d_u\) is the target-free residual old divisor support: the actual target part d_t was split off before the spectral estimate. This gives two separate weighted gcd bounds,
\[
\begin{split}
 d_t(Q^\circ,\Delta)
 &\le g d_t(kd,\Delta)(q_2,\Delta)(d_u,\Delta),\\
 \frac{d_t\sqrt N}{Q_{\rm lev}}(Q^\circ,\Delta)
 &\ll \frac{\sqrt N}{A_0^3}
            (k,\Delta)(q_2,\Delta)\frac{(d_u,\Delta)}{d_u}.
\end{split}                                                     \tag{7}
\]
Indeed \(Q_{\rm lev}\asymp A_0^3 g d d_t d_u\), and \((kd,\Delta)\le d(k,\Delta)\). The first retains the true large kd gcd, whereas the second genuinely cancels that d factor. Neither permits replacing a divisor by a soft scalar.

For a fixed nonzero genuine determinant \(\Delta\) and fixed u,u',q2,d, sum the true allowed \(\ell,d'\) first. Each d'=d_t d_u divides \(\ell\), so the actual number of nonzero shifts is \(O(L_*/(d_t d_u))\), and there is no extrapolated extra term when the count vanishes. Hence
\[
 \sum_{\ell,d'|\ell} d_t(d_u,\Delta)
   \ll L_*\sum_{\substack{d_t|N\\d_u\le L_*}}
                        \frac{(d_u,\Delta)}{d_u}
   \ll L_*N^{o(1)}.
                                                               \tag{8}
\]
Use the literal divisor harmonic \(\sum_{m\le X}(m,\Delta)/m
 \le(1+\log X)\sum_{a|\Delta}\varphi(a)/a\), and the actual divisor count of N. The second weight \((d_u,\Delta)/d_u\le1\) in (7) has the same upper sum. This count is uniform for every true determinant, and any separated bounded phases on the actual h-pair do not change the multiplicity upper. Summing the genuine q2 dyad with \((q_2,\Delta)\) gives \(A_0N^{o(1)}\) by the same ordinary nonzero divisor-multiple count. Retain the original \(d\mid k\) sum at divisor-power cost after the following uniform determinant estimates.

For \(U_1\) we use a direct fixed-pair multiple count, not an average of the kth gcd over hypothetical independent determinants. At fixed actual u,u', write \(u=G_ca,u'=G_cb\), \((a,b)=1\), and \(D'=\Delta/G_c=h_2a-h_1b\ne0\). Every fixed D' has \(O(M_G)\) true h-pair representations, since solutions of its coprime linear equation differ by steps \((a,b)\) with both coordinates \(\asymp A_0/G\). Also \(G_c\mid k d\) and
\[
                    (kd,\Delta)=G_c(kd/G_c,D').
\]
The enclosing actual nonzero D' dyad has \(|D'|\ll D_0/G_c\). A genuine nonzero multiple of a divisor e of \(kd/G_c\) has count \(O(D_0/(G_c e))\), with no term for an empty progression. Therefore
\[
       \sum_{\substack{h_1,h_2\\|\Delta|\asymp D_0}}
                         (kd,\Delta)
       \ll M_G D_0\tau(kd/G_c) .                              \tag{9}
\]
This estimate holds for each actual d and requires no squarefree-gcd enhancement or cancellation of its prime powers. It is important to use the true D0 dyad here, not a weaker whole-h upper at \(D_0\asymp A_0H\).

Combining first (7), (8), q2 harmonic, (9), and the actual \(O(A_0^2/G)\) u,u' pairs, the sum of squared \(U_1\) weighted norms at this dyad of G is
\[
            \ll N^{o(1)} L_* A_0^3 g M_G^2 D_0/G .
\]
Cauchy over the \(O(L_* A_0^3/G)N^{o(1)}\) actual shift/triple/divisor choices yields
\[
            \ll N^{o(1)}L_* A_0^3\sqrt{gD_0}\,M_G/G .
\]
The dyadic G sum costs only logarithmic factors since \(M_G/G=1/G+H/A_0\ll1/G+1\), with \(H/A_0\ll Q'R'/K\) by the original strict reserve. This proves the first bound of (6).

For the second bound use two alternatives. First, the pointwise old-divisor support gives
\(\mathcal R^\circ\ll N^{o(1)}M_G\sqrt{D_0}\), since all determinants are genuine multiples of \([G_c,b_0]\) and the number of multiples is at most \(O(D_0/[G_c,b_0])\) when nonempty. The second squared spectral weight satisfies
\[
           d_t\sqrt N/Q_{\rm lev}
                  \ll \sqrt N/(A_0^3g d d_u)
                  \le \sqrt N/A_0^3 .
\]
Counting actual shifts and divisor choices by their positive fixed divisor powers and summing G using \(M_G/G\) gives the \(\sqrt{D_0}\) alternative in \(U_2\).

For its H alternative use the second of (7), (8) and the true q2 harmonic. The known genuine k-gcd sum at fixed G is
\[
   \sum_{u,u',h_1,h_2:\ G_c\asymp G,\Delta\ne0}
                       (k,\Delta)\ll A_0^2 H^2N^{o(1)}.
\]
To recall its arithmetic proof, freeze coprime reduced a,b and h1,h2 so the actual nonzero D' is fixed; \((k,\Delta)\le G_c(G_c,D')(ab,D')\), and \((ab,D')=(a,h_1)(b,h_2)\). Sum actual \(G_c\asymp G\) by its divisor harmonic, giving \(G^2N^{o(1)}\), and the two separate h gcd counts by \(H\tau(a),H\tau(b)\). There are \(O((A_0/G)^2)\) actual reduced pairs. Thus the squared norms for \(U_2\) at this G are at most
\(N^{o(1)} L_* M_G(\sqrt N/A_0^3) A_0^3H^2\).
Cauchy over the true \(O(L_* A_0^3/G)N^{o(1)}\) choices and dyadic G summation by \(\sqrt{M_G/G}\) gives \(L_* A_0^3H\sqrt{\sqrt N/A_0^3}\) up to divisor powers. This completes (6). Both old-divisor norms are thus fully paid on their own genuine support.

## 4. Separate exceptional-spectrum maxima and the exact dispersion return

After multiplying (5) by the actual completing prefactor and the possible exceptional Bessel factor, both powers of the nonzero dual length J are increasing. Substitute its true upper \(J_d\) as in the pinned restricted theorem, giving
\[
 (R'\sqrt{r_0}/d)\sqrt{J_d}\ll A_0^{3/2}\sqrt{gMR'}N^{\rm soft}.
\]
The remaining possible exceptional factor is
\[
             1+(A_0^3 g R'/(K D_0))^\vartheta,\qquad
                       \vartheta=7/64
\]
up to soft powers. It is independent of the particular d,d',g0 and shift. For \(U_1\) the D0 factor is simply \(\sqrt{D_0}\), so **both powers are increasing up to the actual bound \(D_0\ll A_0H\)**, not just \(H^2\). On substituting this upper bound, the exceptional factor is soft because
\(A_0^3gR'/(K A_0H)\asymp1\) up to the genuine original Fourier powers. This gives the first complete nonzero spectral expansion at fixed g
\[
          V_{g,1}\ll N^{o(1)+O(\tau+\rm soft)}
                        L_* A_0^5 g\sqrt{MR'H}.
\]
There is no extra exceptional factor on this first term. For \(U_2\) the true envelope \(\min(\sqrt{D_0},H)\) maximizes at \(D_0=H^2\) for both powers. That term retains the exceptional quantity
\({\cal A}=1+(K/(Q'R'))^\vartheta\), and gives
\[
          V_{g,2}\ll N^{o(1)+O(\tau+\rm soft)}
               L_* A_0^{9/2} H\sqrt{gMR'}
                      \sqrt{\sqrt N/A_0^3}\,{\cal A}.
\]
The original product-length factor was paid by (4); the genuine high spectral tails and lost smooth phases were already treated before this low-height estimate. Summing mode dyads costs fixed logarithmic factors.

With \(A_0=Q'/g\), \(H\asymp Q'^2R'/(gK)\) up to soft powers, \(L_*\ll M/(gR')\), and the original exterior Cauchy factor \(M^2 Q'/g^2\), the first squared contribution to \(S_g\) becomes
\[
              \ll N^{o(1)+O(\tau+\rm soft)}
                 M^{7/2}Q'^7 g^{-15/2}K^{-1/2}.
\]
Take its square root and return by the literal primary prefactor \(gK/(Q'^2R')\), obtaining
\[
         \ll N^{o(1)+O(\tau+\rm soft)}
                M^{7/4} Q'^{3/2}g^{-11/4} K^{3/4}R'^{-1}.
\]
Sum actual g by the convergent \(g^{-11/4}\) series, insert the final (3.1) factor \((R'K)^{1/2}\) and square root, then normalize by \(N=MK\). The resulting relative error is
\[
              N^{o(1)+O(\tau+\rm soft)}
                              (Q'^6/N)^{1/8}.
\]
For the second contribution, the same original factors in the previous line for \(V_{g,2}\) give the squared bound
\[
        \ll N^{o(1)+O(\tau+\rm soft)}
           M^{7/2}Q'^{15/2}g^{-8}R'^{1/2}K^{-1}
                       \sqrt{\sqrt N/A_0^3}\,{\cal A}.
\]
After returning the square root its \(g^{-3}\) power times
\((\sqrt N/A_0^3)^{1/4}\) becomes a convergent \(g^{-9/4}\) series. With (3.1) its relative error is
\[
       N^{o(1)+O(\tau+\rm soft)}
          (Q'^4 R'\sqrt N/(M K^2))^{1/8}{\cal A}^{1/4}.
\]
Thus the actual complete off-diagonal relative bound is
\[
\boxed{\quad
 N^{o(1)+O(\tau+\rm soft)}
 \left\{
      (Q'^6/N)^{1/8}
      + \left(\frac{Q'^4R'\sqrt N}{M K^2}\right)^{1/8}
          \left(1+\left(\frac K{Q'R'}\right)^\vartheta\right)^{1/4}
 \right\}.
 \quad}                                                        \tag{10}
\]
In particular the first term does **not** carry the exceptional power belonging to the second. Pooling them before the determinant maximization would give a strictly weaker bound.

The actual j=0 part of (2) is \(O(R'N^{o(1)})\) per fixed \(g,\ell,u,u',h_1,h_2\), as in the pinned restricted proof: take the genuine Ramanujan bound \((N\Delta,m)\), group actual \(g_0\mid\ell\), and count actual nonzero divisorial multiples of the nonzero integer \(N\Delta\), including true m representations. No soft g or d' assumption enters. Its original exterior Cauchy squared bound is \(\ll M^3Q'^3H^2g^{-5}N^{o(1)+O(\rm soft)}\). Return the square root by \(gK/(Q'^2R')\), substitute H, sum the convergent \(g^{-5/2}\) series and insert (3.1). The relative error is
\[
          N^{o(1)+O(\rm soft)}
                    R'^{1/2}Q'^{3/4}/(M^{1/4}K^{1/2}),
\]
whose exponent is at most \(-.062550\). The primary rational \(\Delta=0\) part was paid separately in §1. No equal-index spectral diagonal occurs by (4).

## 5. Strict fixed exponent walls

For the fixed witness \(\alpha=5/12\), \(q=\log_NQ'\le.166600\), \(r=\log_NR'\le\alpha\), \(k_*=1-\alpha=7/12\), the two eighth-power exponent margins of (10) are
\[
       6q-1,\qquad
       4q+r+.5-\alpha-2k_*+2\vartheta(k_*-q-r).
\]
The first is at most \(-.000400\). The second is increasing in q and r, since \(4-2\vartheta>0,1-2\vartheta>0\), and at the outward endpoint \(q=.166600,r=\alpha\) it equals
\[
          - .000266666\ldots
                   +(7/32)(1/15000)
                 =-.00025208333\ldots<0.
\]
Choose the original Fourier powers and spectral-height cutoff sufficiently small after these strict fixed margins and after \(\eta>0\); the original cross term has the separate strict margin \(1/15000\). All complete nonzero and zero pieces are therefore power-small apart from the primary empirical arbitrary-log estimates, proving (1) on every actual dyadic pair in the claimed group rectangle. Taking \(\eta<1/15000\), for instance, gives a genuine two-group level above .5832.

## 6. Parametric whole source band

The exact same proof holds uniformly over the compact source band \(.400000\le\alpha\le.450000\) with every \(1\le Q'\le N^{B(\alpha)-\epsilon}\), \(1\le R'\le M N^{-\eta}\), with sufficiently small fixed positive \(\epsilon,\eta\), where
\[
  B(\alpha)=\min\left\{1-2\alpha,\ \frac16,\
       \frac{3/2-2\vartheta-(2-4\vartheta)\alpha}{4-2\vartheta}
                                  \right\},\qquad\vartheta=7/64.
\]
Indeed \(B\le1/6<\alpha/2\) and \(B+\alpha\le k_*\). If \(Q'R'\le M\) use the original ordinary lemma; otherwise \(R'>M/Q'>M^{1/2}\), so the verified large-R prime-modulus \(\ell=0\) branch applies. Its exponent \(2q+r-k_*-\alpha/2\le2q+1.5\alpha-1\) is at most \(-1/150\) if \(\alpha\le.44\), by \(q\le1/6\), and at most \(-.085\) otherwise by \(q\le1-2\alpha<.12\). The actual zero-j exponent is at most \(\alpha/4+3q/4-k_*/2\le -.0375\). The completing p0 length remains \(\gg R'\), and \(J_d\ll A_0^3 M/R'\,N^{\rm soft}\le N^{2/3+\rm soft}\) still precludes equal-index diagonal support. The product-length factor (4), original cross term and \(H/A_0\) have a uniform fixed reserve from \(q+\alpha\le k_*-\epsilon\). If the h cutoff has no nonzero mode its contribution is empty. The first spectral margin of (10) is at most \(-6\epsilon\); the second, increasing in r, has its upper bound at r=alpha and is at most \(-(4-2\vartheta)\epsilon\). All these reserves are uniform on the stated compact band after \(\epsilon,\eta\) are fixed.

At \(\alpha=5/12\) the three entries defining B all equal \(1/6\); the maximum of the proved sufficient group-product profile \(\alpha+B(\alpha)\) is \(7/12\) before the two fixed reserves. This follows directly from its two bounds \(\alpha+1/6\) and \(1-\alpha\), which meet there; the third entry is equal there as well. The numeric supremum concerns this proven sufficient profile only; no sharpness claim about the actual two-prime distribution problem is implied.

The theorem retains the genuine moving even N, two literal prime factors under the original compact-relative interval hypotheses, and their original two independent squarefree target-unit modulus groups. A separate proof of actual source/selector support and empirical signed return is still necessary for any particular sieve application. No unrestricted factorization theorem, complete single-prime distribution, full prime-facing original covariance, or Goldbach proof is claimed.
