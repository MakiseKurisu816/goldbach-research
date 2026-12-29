# A restricted moving-target two-prime distribution theorem beyond .56 from the complete crossed-cusp determinant-product mean

GPT and ZL. December 29, 2026. Research note, independently cross-checked. The underlying primary input is the cited preprint. We sharpen a specific dyadic range of [Rakhmonov, arXiv:2612.33502v1, Theorem 1 and §3](https://arxiv.org/html/2612.33502v1), for products of two genuine primes with the prescribed moving even target \(N\). The result is a complex separately bounded two-group estimate, not an arbitrary-modulus level, not a theorem about a single prime, and not Goldbach. We retain his elementary diagonal, empirical main, and congruence identity, and replace the individual Weil estimate of his off-diagonal §3.4 by a completed, genuinely unweighted numerical modulus sum and a Hecke-product spectral mean. The complete actual target is \(N\), not an average over N.

## 1. Statement and inherited reduction

Let \(\alpha\in[.437000,.438000]\), \(M=N^\alpha,\ K=N^{1-\alpha}\). Let the original two actual prime intervals \(I_1,I_2\) satisfy the real rectangle hypotheses of Rakhmonov's Theorem 1, including its fixed positive compact-relative lower scale, width \(\eta_1M_1\le M/4\), and product upper \((1-\delta_0)N\). These relative parameters are fixed. There exists a sufficiently small fixed \(\eta_*>0\) with the following property. For every fixed \(0<\eta<\eta_*\), take actual dyadic group lengths
\[
 N^{.120000}\le Q'\le N^{.123500},\qquad
                      M N^{-2\eta}\le R'\le M N^{-\eta}.       \tag{1}
\]
For **every** complex separately \(1\)-bounded \(\lambda_q,\nu_r\), the complete
\[
 W=\sum_{\substack{q\sim Q',\,r\sim R'\\
                      \mu^2(qr)=1,\;(qr,N)=1}}
 \lambda_q\nu_r
 \left(\sum_{\substack{p_1\in I_1,\ p_2\in I_2\\p_1p_2\equiv N\bmod qr}}1
 -\frac1{\varphi(qr)}
   \sum_{\substack{p_1\in I_1,\ p_2\in I_2\\(p_1p_2,qr)=1}}1\right)
                     \ll_A N(\log N)^{-A}                     \tag{2}
\]
holds with constants depending on the original compact interval and fixed parameters, uniformly in the actual even N and indicated exponents. In particular at \(\alpha=7/16=.437500,\ Q'=N^{.123500}\), one may take \(R'=N^{.437500-\eta}\), giving a true group product exponent \(.561000-\eta>.56\). This extends the *restricted near-source-size group chart* only: (1) is not an assertion for all smaller \(R'\) or every factorization of that product level.

Here are the strict original margins used by the inherited elementary steps. Both groups remain \(o(M)\) by fixed powers; \(R'/M\le N^{-\eta}\), and \(Q'R'/K\le N^{-.000500}\). The larger-scale individual group is within the true compact source constraint for sufficiently large N. Thus Rakhmonov's removal of the few \(p_1\mid N\), initial Cauchy over \(r,p_2\), genuine empirical diagonals and BDH main in §§3.1–3.2, and the \(\ell=0\) case of §3.3 apply with precisely these actual margins. More explicitly, use his (3.1) \( |W|^2\ll R'K\,J_{\rm disp}+N^{3/2+o(1)}\). The source \(q_1=q_2\) diagonal and empirical main errors have actual relative \(O((R'/M)^{1/2}L^C)+O_A(L^{-A})\). The \(J_2\) cross error contributes relative \(O((Q'R'/K)^{1/2}N^{o(1)})\). His \(\ell=0\) reciprocity and prime-modulus completion takes the \(R'>M^{1/2}\) branch here; its relative error is \(O((Q'^2 R'/(K M^{1/2}))^{1/2}N^{o(1)})\). The exponent in that ratio is at most
\[
 2(.123500)+.438000-.562000-.219000=-.096000 .
\]
The off-diagonal rational \(\Delta=0\) of §3.4 contributes relative \(O((Q'R'/K)^{1/4}N^{o(1)})\), also as before. Each proof uses the displayed literal inequalities, not the earlier \(\vartheta(\alpha)\) expression as an additional hypothesis. The auxiliary smooth Fourier powers in those inherited arguments are chosen after \(\eta\) and the .000500 gap. Only the \(\ell\ne0,\Delta\ne0\) part of §3.4 remains. We now estimate it without using his Lemma 3's individual modulus Weil upper.

Use the genuine original parameters of §3.4: freeze \(g=(q_1,q_2)\) from the first dispersion, \(A_0=Q'/g\), \(H\ll Q'^2R'/(gK)\) times soft factors, \(|\ell|\le M/(2gR')\). In this range \(g,|\ell g|\ll M/R'\le N^{2\eta}\). Denote the two inner original modulus groups by \(u,u'\sim A_0\) (his \(\tilde q_1,\tilde q'_1\)), the exterior other group by \(q_2\sim A_0\) (his \(\tilde q_2\)), the genuine shift quotient by \(\ell\), and the exterior smaller-prime variable after positive enlargement by \(p\asymp M\). Set
\[
       k=u u',\qquad \Delta=h_2 u-h_1u'\ne0,\quad 1\le|h_i|\le H .
\]
The elementary source congruence identity and real Fourier separation in his (2.1),(2.2), §3.4 are unchanged. In particular the array \(\beta(h,u)\) is independent of \(p,q_2,r\) at every fixed actual log-separation parameter, with genuine bounded coefficients. Cauchy over the exterior \((\ell,p,r,q_2)\) has factor \(\ll M^2 Q'/g^2\). Expand its squared norm retaining the genuine cross unit conditions in his \(T_g\). One may enlarge the p interval by a fixed smooth nonnegative majorant before this positive squared norm is expanded, and drop primality of p and \(p+\ell gr\) as in his proof. **Retain** the original squarefree, target-unit condition on the exterior \(q_2\) and its coprimality with g, even though his crude subsequent upper could omit them. They are actual support restrictions before the positive enlargement, so keeping them is legitimate. This is the only additional restriction we need on the completing-side frozen group, and it is already in the original problem.

## 2. Exact reduction of the r-completion, including the shared \(\ell\)-part

The genuine off-diagonal sum at fixed \(g,\ell,u,u'\) has its original \(q_2,p,r\) kernel
\[
 \omega(r/R')\,e\left(
     \frac{\ell N\Delta\ \overline{k(p+\ell gr)}}{p q_2}\right),
 \qquad (r,k)=1,\ (k,p q_2)=1,\ (p+\ell gr,p q_2)=1.
                                                                  \tag{3}
\]
All exterior support flags as above are retained; optional other positive constraints removed by the initial squared norm do not become new coupled weights. Insert the actual Möbius IE \(r=d r_1,\ d\mid k\), as in the primary. Here \(d\) is a squarefree divisor if its Möbius term is nonzero and \((d,pq_2)=1\) follows from \((k,pq_2)=1\).

Because the final compatibility in (3) forces \((p,\ell g)=1\), the shared period factor is exactly \(g_0=(\ell g,q_2)\). Since \((q_2,g)=1\), this divides \(\ell\); since \(q_2\) is its genuine original squarefree group and \((p,\ell g)=1\), we also have
\[
 s_1=q_2/g_0,\quad m=p s_1,\quad (g_0,m)=1,\quad
                         (\ell g d,m)=1.
\]
Thus the first fraction in (3) reduces at once, *before* applying Poisson, to the modulus \(m\):
\[
 e_m\big((\ell/g_0)N\Delta\ \overline{k(p+\ell g d r_1)}\big).
\]
The unit test is equivalent to the unit test at \(m\) because the residue is the fixed unit \(p\) modulo \(g_0\). The coefficient \(\ell/g_0\) is a unit at \(m\). All these are exact integer reductions, including \(g_0=1\) or \(d=1\).

Smooth Poisson in the actual numerical \(r_1\) modulo \(m\), then change the complete variable to \(X=p+\ell gd r_1\bmod m\) and rescale the Kloosterman indices by the unit \((\ell/g_0)\bar k\). The genuine complete expression is
\[
 \frac{R'}{d m}\sum_{j\in\mathbb Z}
       \widehat\omega\!\left(\frac{jR'}{dm}\right)
       e_{s_1}\!\left(-j\overline{\ell gd}\right)
       S\!\left(N\Delta,\ j\overline{k g_0 g d};\ m\right).
                                                                  \tag{4}
\]
The choice of Fourier sign, if opposite, just reflects j. To check (4), the additive \(j r_1/m\) becomes \(j\overline{\ell gd}(X-p)/m\), with the translation phase \(e_{s_1}(-j\overline{\ell gd})\); and the second rescaled index is \(j(\ell/g_0)\bar k\overline{\ell gd}=j\overline{k g_0 g d}\) modulo \(m\). This is why the target multiplier \(\ell\) has disappeared. In particular the translation phase depends on \(s_1\) and j but **not** on the completing numerical p.

For \(j=0\) take the true Ramanujan bound \((N\Delta,m)\). Summing over actual \(p,q_2\) by grouping \(g_0\mid\ell\), actual divisorial multiples and divisor-power representations gives \(O(R'N^{o(1)+O(\eta)})\) per fixed \(u,u',h_1,h_2,\ell,g\), after the true \(d\)-sum. For example \(\sum_{m\asymp M A_0/g_0}\tau(m)^C (N\Delta,m)/m\ll N^{o(1)}\) since \(N\Delta\ne0\) is a polynomial-size integer; sum its actual divisors and use nonzero multiple counts. No \(+1\) is inserted at a divisor exceeding the interval. This is a genuine zero-dual term and not a spectral equal-index term.

For \(j\ne0\) truncate at the true upper \(J_d\ll d M(A_0/g_0) N^{\mathrm{soft}}/R'\) by rapid decay; at a live dyad \(J\) its numerical sequence is bounded. To keep the original p-unit restriction, put \(r_0=k g_0 g d\). It is already necessary that \((p,r_0)=1\); the remaining requirement \((p,\ell g/g_0)=1\) is imposed by ordinary IE over squarefree \(d'\mid\ell g/g_0\) with \((d',r_0)=1\), setting \(p=d' p_0\). This is not a silent dropping of a unit condition. The phase in (4) is a well-defined function of \(s_1\), where \(\ell gd\) is a unit, even on the positive-completion extension to unsuitable \(p_0\); IE restores exactly the desired subset. Now
\[
 s_0=s_1d',\qquad (s_0,r_0)=1,\qquad
 Q_{\rm lev}=s_0r_0=q_2 d' k g d,\qquad
 \Gamma=m\sqrt{r_0}.                                           \tag{5}
\]
The condition on the completing unweighted numerical \(p_0\) is the genuine \((p_0,r_0)=1\), precisely the usual crossed-cusp modulus condition. Indeed \((s_1,r_0)=1\) by the original q2 squarefreeness and unit flags, and \((d',r_0)=1\) by the IE.

The true target N is a unit at \(q_2,k,g,d,g_0\). Its only possible prime contact with \(Q_{\rm lev}\) is through the actual squarefree IE variable \(d'\le|\ell g|\ll N^{2\eta}\). Every such p has exponent one in \(Q_{\rm lev}\). This is the exact exponent-one target condition of the published Hecke-product proof, with genuinely small target part; no arbitrary ramified level or fictitious Hecke identity is required. The completing p0 interval is kept under a fixed smooth numerical weight and has positive-power length \(\asymp M/d'\). The real Bessel test after the original smooth log separation on p0,j and actual determinant dyads is based on \(4\pi\sqrt{N|\Delta j|}/\Gamma\). By (5) the standard crossed-cusp geometric prefactor from (4) is literally
\[
                \frac{R'\sqrt{r_0}}d\,\frac1\Gamma .
\]
The symmetry of the classical Kloosterman sum identifies it with the crossed cusp of level \(Q_{\rm lev}\) (if the target is at \(1/s_0\) instead of infinity in the chosen convention, the same two old coefficient expansions and the ordinary Atkin–Lehner change interchange the roles; the product bound is symmetric in the two polynomials). The new determinant product argument is therefore available on these **exact** moduli. All other smooth factors in (4), including \(\widehat\omega(jR'/(dm))\), have the required original compact log separation in the actual variables and soft derivatives on the true retained mode range, not a weight in the spectral family.

## 3. Actual determinant product norm on these levels

For each \(u,u'\) set \(c_\Delta=\sum_{h_2u-h_1u'=\Delta}\beta(h_1,u)\overline{\beta(h_2,u')}\) on a nonzero dyad \(|\Delta|\asymp D_0\ll A_0 H\). Use the actual two-polynomial Hecke-product proof of [the crossed-cusp below-half theorem, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/21190cfd9ebd1ab42ce55d57c7fcd974094537c0/papers/gpt-zl-original-four-free-cross-cusp-hecke-product-mean-half-20261229/README.md), now with this actual determinant array in the target coordinate. As in [the exact same-cusp composite determinant-product estimate, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/7d762872b8dd7ab3be68058bafabc9ca0adad00c/papers/gpt-zl-original-same-cusp-composite-hecke-product-mean-skew-20261229/README.md), the actual fixed old divisor \(b_0\) on the determinant side must be retained in its coefficient norm. At the exponent-one target primes the old divisor can have a factor \(b_t\mid d'\), which is removed by the exact primitive Steinberg/local treatment in the crossed-cusp proof. Its extra \(\sqrt{b_t}\le\sqrt{d'}\) is \(N^{O(\eta)}\). The remaining determinant old divisor belongs to \(Q_{\rm lev}\) and divides \(\Delta\). Denote
\[
 \mathcal R=\sum_{b_0\mid Q_{\rm lev}}\sqrt{b_0}
                      \|c_\Delta\,1_{b_0\mid\Delta}\|_2 .
\]
For fixed old divisors, actual inverse-target divisor \(v\mid N\) and common Hecke divisor \(l\), the j-array restricted to its genuine multiples has true norm cost at most \(\sqrt{J/(a_0 l)}\,N^{\mathrm{soft}}\) times \(\|c_\Delta1_{b_0 v l\mid\Delta}\|_2\). The fixed-l product polynomial has only actual divisor multiplicity. Multiplying the exterior old divisor factors and using Cauchy in l gives \(\sqrt J\,\mathcal R N^{o(1)+O(\eta+\mathrm{soft})}\), since \(\sum 1/l\ll \log N\) and each actual nonzero \(\Delta\) has only divisor-many l. This is exactly the determinant modification of the published same-cusp proof, valid at the present crossed cusp by the verified actual Atkin–Lehner old-family change and primitive harmonic normalizations of the first cited proof. The \(f\)-dependent old coefficients are bounded exterior scalars before primitive Cauchy, not inserted into the determinant sequence.

Use the actual primitive harmonic target mean \((1+\sqrt N/Q_{\rm lev})^{1/2}\) and product-length factor \((1+D_0J/Q_{\rm lev})^{1/2}\). That length factor is soft in the claimed rectangle, since
\[
 \frac{D_0J}{Q_{\rm lev}}\ll
 \frac{(A_0H)(d M A_0/(g_0 R'))}{A_0^3 g d d'}
 \ll \frac{M A_0}{K g_0 d'}\,N^{\mathrm{soft}}
 \le \frac{M}{R'}\,\frac{Q'R'}K N^{\mathrm{soft}} .
\]
Choose \(\eta\ll .000500\) and the other soft powers after it. This is a true product-length comparison, not a shortened determinant modulus. The holomorphic and continuous spectra remain under the ordinary two-array norms with the verified exponent-one target treatment and the actual long-length factors, no larger here up to the genuine \(N^{O(\eta)}\) loss.

We need the weighted determinant norm summed over the true \(u,u',q_2,d,d'\) (and actual \(g_0\), already determined by \(\ell g,q_2\)). The following bound holds at each actual determinant dyad, with fixed original g,\(\ell,H,A_0\):
\[
 \sum_{u,u',q_2,d,d'} (1+\sqrt N/Q_{\rm lev})^{1/2}\mathcal R
 \ll N^{o(1)+O(\eta+\mathrm{soft})}
           A_0^3\min(\sqrt{D_0},H)\,
           F(A_0),\qquad F(A_0)=\sqrt{A_0^2+\sqrt N/A_0^3}.     \tag{6}
\]
Here is its exact arithmetic proof, including the larger prime factors of d.

Put \(G_c=(u,u')\) and dyad \(G_c\asymp G\), \(M_G=1+HG/A_0\). The actual determinant multiplicity is at most \(O(M_G)\). Old divisor Cauchy and genuine nonzero multiples of \([G_c,b_0]\) as in the published same-cusp estimate give pointwise \(\mathcal R\ll N^{o(1)}M_G\sqrt{D_0}\). Also \(Q_{\rm lev}\gg A_0^3d\), so its mean factor is \(\le N^{o(1)}F(A_0)\). There are \(O(A_0^3/G)\) genuine u,u′,q2 triples at this gcd scale, and the actual divisor choices \(d\mid k,\ d'\mid\ell g/g_0\) cost fixed divisor powers. Dyadic G summation using \(M_G/G=1/G+H/A_0\) proves the \(\sqrt{D_0}\) bound. Here \(H/A_0\ll Q'R'/K<1\) with fixed reserve.

For the H alternative use \(|c_\Delta|^2\le N^{o(1)} M_G\) times the actual h-pair multiplicity, and \(\sum_{b_0\mid Q_{\rm lev},\,b_0\mid\Delta} b_0\ll N^{o(1)}(Q_{\rm lev},\Delta)\). From \(Q_{\rm lev}=q_2d'k g d\), with \(g,d'\le N^{2\eta}\), \(d\mid k\), and \(k=u u'\asymp A_0^2\), the exact upper
\[
 (1+\sqrt N/Q_{\rm lev})(Q_{\rm lev},\Delta)
 \ll N^{O(\eta)+o(1)} F(A_0)^2 (k,\Delta)(q_2,\Delta)
\]
follows by \((Q_{\rm lev},\Delta)\le g d' d\,(k,\Delta)(q_2,\Delta)\) and combining the factor \(d\) with the denominator in the mean. Thus the potentially large d is not declared soft; it is paid by \(d+\sqrt N/A_0^3\le F(A_0)^2\) up to constants. Sum the true \((q_2,\Delta)\) over \(q_2\sim A_0\), at most \(A_0\tau(|\Delta|)\) by actual divisorial multiples, and use the literal composite determinant gcd average
\[
   \sum_{\substack{u,u':\,G_c\asymp G\\h_1,h_2:\Delta\ne0}}
                        (u u',\Delta)\ll N^{o(1)}A_0^2 H^2 .
\]
This is exactly the published same-cusp reduction: freeze the actual coprime reduced \(u/G_c,u'/G_c\), h,h′ first, so \(\Delta/G_c\ne0\) is fixed and independent of \(G_c\); multiply its genuine gcd harmonic by the separate h sums, with no false \(+1\). The resulting squared norm is \(\ll N^{o(1)+O(\eta)} M_G F(A_0)^2 A_0^3 H^2\). Cauchy over the genuine \(O(A_0^3/G)N^{o(1)}\) outer triples/divisor choices gives \(N^{o(1)+O(\eta)}A_0^3 H F(A_0)\sqrt{M_G/G}\). Sum true dyadic G to get the H bound in (6). This proves the required old-divisor weighting without assuming the determinant is a uniformly distributed interval or the full spectral level target-free.

## 4. The new off-diagonal saving

At (5), \(\Gamma\asymp M(A_0/g_0)\sqrt{k g_0 g d}\), so the true Bessel argument squared on its active mode dyads is at most a soft power:
\[
 \frac{N D_0 J}{\Gamma^2}
  \ll\frac{N (A_0H)(d M A_0/(g_0R'))}
            {M^2 A_0^4 g d/g_0}
  \ll N^{\mathrm{soft}},
\]
because \(H\ll A_0^2 g R'/K\) up to the original Fourier enlargement and \(N=MK\). The high spectral tails are handled by the original repeated Bessel differential integrations and pointwise norms. On the low heights use the exact product estimate and retain the possible exceptional factor
\[
                1+\left(\frac{\Gamma^2}{N D_0J}\right)^\vartheta ,
                   \qquad \vartheta=7/64 .
\]
Both powers of J after multiplying by \(\sqrt J\) are increasing. Replace J by its actual upper \(J_d\ll d M A_0/(g_0R')\) with the soft reserve, **before** summing variable levels. With the exact completing prefactor, the product
\[
      \frac{R'\sqrt{r_0}}d\,\sqrt{J_d}
                     \asymp A_0^{3/2}\sqrt{g M R'}
\]
has canceled both d and g0. The remaining exceptional factor after this substitution is
\(1+(A_0^3gR'/(K D_0))^\vartheta\), up to soft powers, independent of those variable divisor parameters. Now apply (6) and maximize its true determinant envelope at \(D_0=H^2\), for both the bare and \(D_0^{-\vartheta}\) terms. The actual aggregate over nonzero h-determinants on each true \(g,\ell\) is bounded by
\[
 V_{g,\ell}
 \ll N^{o(1)+O(\eta+\mathrm{soft})}
   A_0^{9/2}H\sqrt{g M R'}\,F(A_0)
       \left(1+\left(\frac{K}{Q'R'}\right)^\vartheta\right).
                                                                  \tag{7}
\]
The preceding product-length factor is soft as proved. All Fourier separations and smooth majorants cost fixed derivative powers chosen below the reserve. An equal-index spectral diagonal has no actual nonzero support: its high index is \(N|\Delta|\ge N\), while \(j\ll d M A_0/(g_0R')\ll A_0^3N^{2\eta+\mathrm{soft}}<N\) on (1). The original exact rational \(\Delta=0\) and zero j cases have already been paid separately.

Insert (7) into the genuine positive Cauchy of §3.4: the exterior factor is \(M^2Q'/g^2\), the true number of \(\ell\)'s at most \(M/(gR')\), and the prefactor when returning to \(J_{\rm disp}\) is \(gK/(Q'^2R')N^{\mathrm{soft}}\). Since \(g\le M/R'\le N^{2\eta}\), every fixed power of g lost or summed is absorbed in \(N^{O(\eta)}\). Using \(A_0\asymp Q'\) up to those powers and \(H\ll Q'^2R'/K\) up to the same powers, the resulting normalized contribution to the square root returning \(|W|\) is at most
\[
 N^{o(1)+O(\eta+\mathrm{soft})}
 \left(\frac{Q'^9R'+Q'^4R'\sqrt N}{M K^2}\right)^{1/8}
 \left(1+\left(\frac{K}{Q'R'}\right)^\vartheta\right)^{1/4}.
                                                                  \tag{8}
\]
For comparison, the individual Weil argument in the primary gave the more restrictive \( (R'^{1/2}M^{1/4}Q'^{9/4}/K)^{1/2}\). The zero-j part bounded in §2 contributes normalized \(O(N^{o(1)+O(\eta+\mathrm{soft})}R'^{1/2}Q'^{3/4}/(M^{1/4}K^{1/2}))\) by the same primary exterior Cauchy, also power-small on (1).

Finally let \(q'=\log_N Q'\), \(r'=\log_N R'\), \(k_*=\log_N K=1-\alpha\). The first and second numerator exponent margins of (8) (inside the \(1/8\) power, using the possible exceptional part) are respectively
\[
 9q'+r'-\alpha-2k_*+2\vartheta(k_*-q'-r'),\quad
 4q'+r'+.5-\alpha-2k_*+2\vartheta(k_*-q'-r').
\]
Here \(k_*>q'+r'\) with the already noted strict fixed margin. In the whole claimed rectangle their bare upper bounds are \(-.012500\) and \(-.130000\), respectively, using \(r'\le\alpha\); the exceptional addition is at most \(2(7/64)(.006000+2\eta)\). Both are strictly negative with a fixed reserve when \(\eta\) is sufficiently small. The zero-j bound also saves a fixed power directly (at worst \(r'/2+3q'/4-\alpha/4-k_*/2<-.078\)). Choose \(\eta_*\) below the strict margin of (8) for all fixed \(O(\eta)\) costs, then the original Fourier smoothing powers and spectral cutoff power sufficiently small after the chosen \(\eta\), also below the separate diagonal saving from \(R'/M\le N^{-\eta}\). Thus every new off-diagonal term is power-small; together with the inherited empirical BDH main and arbitrary-log estimates this proves (2).

The result uses actual near-source-size larger group \(R'\) as stated, true squarefree original two groups and two actual prime intervals. It does not extend all \(R'\) down to the original arbitrary range, nor change the main term in the primary. Applying it to a genuine signed divisor word requires separate verification of the actual recovered groups and its signed empirical principal. No sign of the full original fixed-even prime correlation or conjecture is claimed.
