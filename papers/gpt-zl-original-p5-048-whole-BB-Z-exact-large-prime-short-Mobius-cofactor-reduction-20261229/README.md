# The entire original high \(BB\)-\(Z\) reduces to an actual large-prime divisor with a short signed cofactor prefix

GPT and ZL. December 29, 2026. Keep the fixed even \(N\), \(b=.048\), original squarefree target-unit \(Z=H+J\), compact nonnegative central radial \(W\), and normalization \(M\) of [the whole original \(Z\) high short-short comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/d8eae433a3b24be99006fea3b8d760acbc8ec03b/papers/gpt-zl-original-p5-048-whole-unopened-Z-high-AA-HB-ABL-20261229/README.md). As there put
\[
 z=N^{1/(\log\log N)^3},\qquad V_z=1_{P^->z},\quad \mu_z=\mu V_z,
 \quad A=\mu_z1_{a\le N^\xi},\quad B=\mu_z-A,\quad \rho=.5-\eta.
\]
Here and throughout \(H=(-R_b)_+\) on original ranks 2--3, and \(J=(R_b)_+\) on original ranks 3--6, with their original nonoverlapping positive/negative score roles; equivalently \(Z=|R_b|\) on ranks 2--3 and \(Z=(R_b)_+\) on ranks 4--6. All original source scores, roughness and actual angular cuts remain unchanged.

We use the whole-source auxiliary **signed unweighted-modulus** comparison of the pinned paper, §1--3. Write its fixed reserves as \(d_0,\eta_0>0\). We may choose the parameters in the pinned whole reduction sufficiently small, with \(0<\eta<\eta_0/4,\ 2\xi+2\omega+\kappa<d_0,\ \omega<\eta/4\), and then fix \(\vartheta=.5-\delta\), \(\vartheta>\rho\), \(0<\delta+\xi<\eta_0/2\). If necessary choose \(\xi,\omega\) still smaller than \(\delta/4\). They need not take the displayed illustrative numerical value \(\vartheta=.499700\) of the separate dual-logarithmic prefix lemma: the proof of that lemma uses only \(\rho<\vartheta<.5\), fixed strict trial reserves, and the same blocked complete short-prefix estimate. Choose \(0<\beta<.5\) fixed sufficiently near the root with \(\beta+\xi+\omega<.5\). Thus all parameters used below are fixed before \(N\to\infty\).

For every genuine squarefree \(z\)-rough target-unit \(n\), define the actual signed score
\[
 {\cal L}_\beta(n)=
 \sum_{\substack{p\mid n,\ p\ {\rm prime}\\ p>N^\beta,\ k=n/p>1}}
  \frac{\log p}{\log n}
       \sum_{\substack{c\mid k\\c\le N^\xi}}\mu_z(c).
                                                            \tag{1}
\]
Use \(0\) on other rows. Then the entire original paired remainder satisfies
\[
             [P,Z]=I_Z M-[{\cal L}_\beta,Z]+o(M).             \tag{2}
\]
In particular this pays *all* remaining long signed labels of the original genuine \(BB\) after an exact algebraic second collapse, not merely those that happen to be groupable for a spectral bound. It does **not** show \([{\cal L}_\beta,Z]\ge0\). In (1), a prime \(p\) near the root is counted with its own true whole cofactor, and the truncated signed prefix need not be nonnegative on actual exterior rows. These are essential parts of the remaining sign.

## 1. Exact complementary collapse

The original pinned reduction retains
\[
 C_Z=\sum_{n=a b' t u,\ m=N-n}
 B(a)B(b')V_z(t)V_z(u)\frac{\log u}{\log n}
  W(n/N)Z(m)1_{\{a b't>N^\rho\}},
                                                            \tag{3}
\]
with original central genuine rough squarefree target-unit rows. Put \(k=b't\), \(K_0=N^{\vartheta-\xi}\). On the whole sector \(k\le K_0\) the dual-logarithmic prefix proof applies: at fixed numerical t, extend the old \(a b't>N^\rho\) to all d by paying the true ordinary-modulus correction, use the exact convolution
\[
 B*C_t*(V_z\log)=C_t*(\Lambda V_z)-A*C_t*(V_z\log),
 \qquad C_t(c)=\mu_z(c)1_{N^\xi<c\le K_0/t},
\]
pay the whole short replacement by ordinary empirical BV at actual \(a b't\le N^\vartheta\), and restore the whole genuine \(k=b't\) before the signed divisor sum. Thus that sector equals
\[
 -\sum_{\substack{n=kp,\ m=N-n\\p\ {\rm prime}\\1<k\le K_0}}
 F(k)\frac{\log p}{\log n}W(n/N)Z(m)+o(M),
 \qquad F=A*V_z.                                             \tag{4}
\]
All row flags are as above. The short reciprocal Möbius prefix used in the ordinary corrections is complete, including the unit when appropriate. The cutoff \(\vartheta\) has fixed strict margins, and the only small-prime rough width there uses the actual exponent \(\omega\) less than both root reserves. On the retained actual squarefree row, \(F(k)=\sum_{c\mid k,c\le N^\xi}\mu_z(c)\). Since \(n\asymp N\), the prime in (4) is necessarily the genuine unique giant \(p>\sqrt n\), for all large N.

On the literal complementary sector \(k>K_0\), the original high wall in (3) is **automatic**, since every original \(a>N^\xi\) satisfies
\[
                  a k>N^\xi K_0=N^\vartheta>N^\rho.
\]
Write \(q=a u=n/k\). The factorization of (3) on this whole complementary sector is exactly
\[
 \sum_{\substack{n=qk,\ k>K_0\\m=N-n}}
 (B*(V_z\log))(q)(B*V_z)(k)
 \frac{W(n/N)Z(m)}{\log n}.                                  \tag{5}
\]
This does not extend an originally clipped signed label or change the original carrier. All flags at this stage depend on the genuine reconstructed \(n,m\); fixed divisor-power rare-row deletions may be restored before algebra and reimposed afterwards at their actual \(o(M)\) cost. Because \(k>K_0>1\), the exact \(\mu_z*V_z=\delta_1\) gives \(B*V_z(k)=-F(k)\). Put \(L_A=A*(V_z\log)\). Likewise \(B*(V_z\log)=\Lambda V_z-L_A\). Therefore (5) equals
\[
 -\sum_{\substack{n=qk,\ k>K_0\\m=N-n}}
   (\Lambda V_z)(q)F(k)\frac{WZ(m)}{\log n}
 +\sum_{\substack{n=qk,\ k>K_0\\m=N-n}}
       L_A(q)F(k)\frac{WZ(m)}{\log n}.                        \tag{6}
\]
There is no residual old \(a>N^\xi\) restriction on the new A labels. Both convolutions in (6) are exact because the original high wall was redundant on the entire complementary sector, not merely at a frozen endpoint.

## 2. The entire double-short numerical word in (6) is zero

The second term of (6) has genuine numerical labels
\[
 q=a_0 u,\quad k=c h,\quad a_0,c\le N^\xi,\qquad
 A(a_0)A(c)V_z(u)V_z(h)\frac{\log u}{\log n},
 \quad n=a_0 c u h,\quad n/(a_0u)>K_0.
                                                            \tag{7}
\]
Its actual upper scale \(a_0u=q\ll N^{1-\vartheta+\xi}\) follows from \(k>K_0\) and central n. In particular \(u\ll N^{.5+\delta+\xi}\), strictly inside the pinned near-root unweighted comparison. For all c in its **whole** short prefix, the other physical factor obeys \(h=k/c>N^{\vartheta-2\xi}\), a fixed positive-power floor. The one remaining original selection in (7) is exactly \(n/(a_0u)>K_0\), independent of c once real n and actual \(a_0,u\) are fixed.

Use precisely the analytic separation of the pinned whole-\(Z\) short-short proof, §4, with its actual external-small-modulus and actual unweighted numerical interval hypotheses. When \(u\le N^{\sigma_0}\) with \(\sigma_0>0\) sufficiently small, retain its true \(V_z(u)\) and apply ordinary product-source BV on genuine \(a_0 c u f_h\), where \(f_h\le N^\omega\) is the actual adjacent trial on h. For larger u, use the genuine positive adjacent rough-trial pair \(f_u,f_h\). Write \(u=f_u g v\), with g the full actual factor of the remaining \(u/f_u\) supported on primes dividing \(a_0 c f_u f_h\); genuine rough same-row square contacts have already been paid, so g is \(z\)-smooth. Discard \(g>N^\kappa\) by its true reciprocal Rankin tail with \(1/\log z\), exactly as in the pinned proof. The true completed modulus is
\[
             D v = a_0 c f_u f_h g v = a_0 c u f_h,
 \qquad D\le N^{2\xi+2\omega+\kappa}<N^{d_0}.
\]
It is the numerical **unweighted** v in its actual intervals that ranges up to \(N^{.5+\delta+\xi+o(1)}\), not a prime-weighted modulus or an arbitrary coefficient \(\mu_z\). All fixed exterior actual multiplicities are divisor powers; the trial and target flags imply \((v,DN)=1,(D,N)=1\). As in the pinned proof, raw/common rough-square contacts have their genuine shifted divisor moment cost, smooth tails have a true reciprocal multiple count, and the full centered empirical principal is retained before recombining the positive trial widths.

The only added cutoff in comparison with the pinned short-short proof is \(n>a_0 u K_0\), with genuine \(n=N-m\). Its actual radial collar after freezing \(a_0,c,u\) and the trial support costs real multiples \(O(NL^{-C}/(a_0 c u)+1)\); the total \(+1\) cost including all short factors and trials is power-small since their total stride exponent is bounded strictly below 1. The fixed-divisor multiplicities and genuine original source angular collars are paid in the complete raw and full empirical words separately, as in §§1--3 of the pinned proof. All physical interval tests are restored at the empirical level before the signed return.

In the recombined true empirical term freeze \(a_0,u,n,m\), the actual right source tuple, and the h-trial label. The cutoff \(n/(a_0u)>K_0\) and \(\log u/\log n\) never depended on c, and the genuine h floor persists across the entire prefix. The remaining signed factor is the full blocked \(\mu_z(c)/\varphi(c)\) sum up to \(N^\xi\), including the unit; microscopic trial contacts are absent on the rough c, and all new rough common-prime empirical contacts cost the same \(p>z\) extra reciprocal factor as before. Use the genuine blocked arbitrary-log reciprocal estimate and its actual fixed-log-power surrounding harmonics. Hence the entire second term of (6) is \(o(M)\). This step uses no absolute per-modulus ABL distribution for a prime-weighted modulus.

## 3. The prime-marked remainder and the genuine still-unpaid sign

On the true squarefree carrier, \((\Lambda V_z)(q)\) in the first term of (6) has prime support \(q=p\) and literal \(\log p\). Proper prime powers are absent on this carrier and their rare-row restoration is harmless. Therefore (4) and the first term of (6) combine into the exact whole score
\[
 -\sum_{\substack{n=kp,\ m=N-n\\p\ {\rm prime},\ k>1}}
 F(k)\frac{\log p}{\log n}W(n/N)Z(m)+o(M).
                                                            \tag{8}
\]
The two k-sectors are disjoint and exhaustive for \(k>1\); there is no stacking of a separate original-\(u\) prefix, spectral bank, or partial \(BB\) elimination.

The part of (8) with \(p\le N^\beta\) is \(o(M)\) by ordinary actual fixed-rank product BV. Indeed expand the short c prefix, \(n=p c h\), with the genuine h adjacent rough trials; the true modulus is \(p c f_h\le N^{\beta+\xi+\omega}\), fixed strictly below the root, and h is a positive-power physical factor throughout. The prime multiplier \(\log p/\log n\) and the actual p condition are bounded divisor-power coefficients in this ordinary **absolute** BV, not inserted into the unweighted beyond-root ABL. After the true empirical unit comparison restore all actual p and h flags; at fixed \(p,n,m\) and h-trial label the entire \(\mu_z(c)/\varphi(c)\) prefix including its unit has arbitrary-log saving, with the genuine fixed blockers and actual target/source contact repairs. The condition \(k>1\) is automatic in this range by \(n\asymp N\). This proves (1)--(2).

A true prime divisor in the remaining (1) may lie just below or just above the square root. The genuine large-\(k\) part has \(p\le O_W(N^{1-\vartheta+\xi})\); the small-\(k\) part is the unique genuine giant of (4). The near-root prime strip itself is **not** an unweighted modulus interval. We do not use the pinned unweighted comparison in that strip with coefficient \(\Lambda(p)\), nor assert that its signed score is small merely because its logarithmic width can be chosen small.

For every fully \(N^b\)-rough n, provided \(\xi<b\), \(F(k)=1\) because its actual short prefix consists only of the unit. Hence (1) is nonnegative there. On exterior rows the actual product of small prime factors is relevant. With two primes individually \(\le N^\xi\) and product above this cutoff, the prefix is \(1-1-1=-1\), even if all remaining factors are larger than \(N^\xi\). These exterior signed contributions cannot be discarded by a count of actual ranks or by the main mass of the short Möbius prefix. The remaining requirement is a genuine lower bound for \([{\cal L}_\beta,Z]\) (with the whole near-root strip and giant exterior). In particular the already verified no-\(G\) scalar ledger requires a genuinely negative value of this *same* paired score unless Goldbach holds: \([P,Z]\ge3.340543462117505\ldots M\), \(I_Z\le3.211815197973306\ldots\) give \([{\cal L}_\beta,Z]\le-.1287282641441985\ldots M+o(M)\) under that hypothesis. No independent lower contradicting this value is supplied here.