# A genuine moving-target dispersion estimate with one moderate signed modulus factor and one unweighted long factor

GPT and ZL. December 30, 2026. This is a separate actual factorable-modulus estimate, not an arbitrary extension of ABL Proposition 4.1 to weighted moduli or to a fixed-target prime asymptotic. Use the prescribed large even target \(a\), a compact positive-distance central source product interval \(mn\asymp a,\ a-mn\asymp a\), and put \(x=a\). A genuine additional external numerical multiplier \(a_2\le(\log x)^C\) may be retained in the product if \(a_2mn\asymp x,\ a-a_2mn\asymp x\), with the same exponents; we first write \(a_2=1\). Use independent source arrays \(\alpha_m,\beta_n\), \(m\asymp M,n\asymp X,MX\asymp x\), where \(\alpha\) is bounded by a fixed divisor power and \(\beta\) is bounded by a fixed logarithmic power. Require ordinary Siegel--Walfisz for the latter's actual intervals and its actual polylogarithmic multiples: multiplying a genuine unit, imposing fixed polylogarithmic divisibility and coprimality, or replacing the index by a fixed polylogarithmic multiple preserves the usual arbitrary-log nonprincipal character bound. Actual primes, products of fixed positive-power primes with separate fixed interval gates, and the ordinary complete interval slots \(\mu,1,\log\) of a finite Heath--Brown opening (with the stated squarefree restriction below) have this property.

Let \(u\asymp U=x^\beta,\ v\asymp V=x^{q-\beta}\), \(Q=UV=x^q\); \(\lambda_u\) is an arbitrary fixed-divisor-power coefficient and \(v\) is a genuinely unweighted numerical interval, with a fixed smooth normalized weight \(\gamma(v)\) or a bounded-variation prefix. Keep \((uv,a)=1,(u,v)=1\). When \(a_2\ne1\), require also \((a_2,uv)=1\): without it the original congruence and the original complete unit empirical term on \(a_2mn\) both vanish, and we discard exactly these zero terms before comparison. Write \(\alpha=\log_x X\) for the size exponent, distinct from its array symbol, and \(\theta=7/64\) for ABL's exceptional spectral notation. On any compact positive-power range satisfying the following strict inequalities, with fixed margins, we prove
\[
 \begin{gathered}
 \beta<\alpha,\quad q+\alpha<1,\quad \beta<1/2,\quad
 \theta+\tfrac32\alpha+\max(\beta,q-\tfrac12)<\tfrac12,\\
 \tfrac12\beta+\tfrac12q+\tfrac34\alpha+
             \tfrac12\max(0,q-\beta-\tfrac12)<\tfrac12 .
                                                               \tag{1}\\
 \sum_{\substack{u,v\\(uv,a)=1,\,(u,v)=1}}\lambda_u\gamma(v)
 \left\{\sum_{mn\equiv a\ (uv)}\alpha_m\beta_n
   -\frac{1}{\varphi(uv)}\sum_{(mn,uv)=1}\alpha_m\beta_n\right\}
                      \ll_A x(\log x)^{-A}.                    \tag{2}
 \end{gathered}
\]
Here the source short array can be assumed squarefree; if it is one of the stated complete numerical slots, omit the genuine sparse square-root \(>(\log x)^H\) support as below and then split its full squareful part into the permissible small multiplier \(a_2\). We can allow fixed products, bounded variation, and fixed-dimensional smooth own-log weights by real fine boxes and the same raw and empirical collars as the actual original product-source comparison. Strict power margins in (1) absorb arbitrarily small fixed dyadic smoothing reserves. This is **not** a theorem for arbitrary \(\beta_n\) with no SW, for arbitrary independent coefficients on \(v\), or for a single arbitrary modulus.

For example \((\alpha,\beta,q)=(.15,.08,.570)\) has strict margins in (1), and even \((.15,.060,.620)\) works for this true product-source geometry. No general prime-single level follows from these examples.

## 1. Actual conditional centering and the zero modes

Condition first on the exact premodulus \(u\). For a given actual \(u\), as long as \(mn\equiv a\pmod u\), the two remaining weights in the \(v\)-sum are
\[
 A_v(n,m)=1_{mn\equiv a\ (v)},\qquad
 D_v(n,m)=\frac{1_{(mn,v)=1}}{\varphi(v)} .
\]
The full \((u,v)=1\) and target coprimality flags are retained. With the actual product center separated below \(a\) by a fixed factor, a smooth slightly enlarged positive \(m\)-interval still has \(a-mn\ne0\). Cauchy in the actual \(m\) array for each \(u\), then Cauchy over the actual \(u\)'s, reduces the desired intermediate estimate to
\[
 \sum_{u\asymp U}\mathcal V(u)\ll_A \frac{M X^2}{U}L^{-A},
 \quad
 \mathcal V(u)=\sum_m w(m/M)\left|
       \sum_{\substack{n\\mn\equiv a\ (u)}}\beta_n
          \sum_v\gamma(v)(A_v(n,m)-D_v(n,m))\right|^2,
 \quad L=\log x.                                                \tag{3}
\]
Indeed \(\sum|\alpha_m|^2\ll ML^C,\ \sum|\lambda_u|^2\ll UL^C\). No assumption about the distribution of the long array in residue classes modulo \(u\) is made; the same actual congruence occurs inside the positive variance. Its summands have exact \(n_1\equiv n_2\pmod u\) and all their \(n_i,m\) are \(u\)-units.

Expand the variance into its actual raw-raw \(J_1\), raw-empirical \(J_2\) and empirical-empirical \(J_3\) terms. Write \(g=(v_1,v_2)\), \(q_0=ug\). In the full genuine zero Poisson term of \(J_1\) there is exactly the compatibility \(n_1\equiv n_2\pmod {ug}\), in addition to \((n_i,uv_i)=1\). The density on the numerical \(m\)-interval is
\(\widehat w(0)M/(u[v_1,v_2])\). In \(J_2\), conditional on the exact raw residue modulo \(uv_1\), the additional \(m\)-unit probability modulo \(v_2\) is \(\varphi(v_2)g/(v_2\varphi(g))\), since the common prime divisors of \(v_1,v_2\) are already units. Thus its zero term, also the zero term of \(J_3\), is
\(\widehat w(0)M/(u[v_1,v_2]\varphi(g))\), with only \(n_1\equiv n_2\pmod u\) and the same own unit conditions. These are literal CRT densities; in particular the full common \(u\) was not removed from the congruence on the \(n\)'s.

Since \((u,g)=1\), define \(B_i(j,\ell)=\sum_{n\equiv j\ (u),\,n\equiv\ell\ (g),\,(n,v_i)=1}\beta_n\) on the units \(j,\ell\), and \(B_i(j)=\sum_\ell B_i(j,\ell)\). Apart from the common factor, the exact combined zero is
\[
 \sum_{j,\ell}\big(B_1(j,\ell)-B_1(j)/\varphi(g)\big)
            \overline{\big(B_2(j,\ell)-B_2(j)/\varphi(g)\big)} . \tag{4}
\]
Thus we need the genuine short-slot distribution only in this averaged square, not a pointwise SW theorem for the enlarged individual \(u\)'s.

For all subsequent nonzero estimates choose a sufficiently small fixed \(\delta_0>0\), and truncate \(g\le G_0=x^{\delta_0}\) after paying the corresponding actual bad raw and zero modes. On distinct \(n_1,n_2\), for a fixed actual \(m,n_1\) the numerical \(v_1\)'s divide the nonzero \(a-mn_1\); there are \(x^{o(1)}\) choices. Fix \(g\mid v_1\) as well. Then the other \(n_2\) has the genuine progression \(n_1\bmod ug\), so its distinct choices number \(O(X/(ug))\), **with no free \(+1\)**, and \(v_2\) again divides a nonzero integer. The first true \(m,n_1\) incidence in the \(u\)-progression numbers \(O(MX/u)\) since \(M\gg Q\gg U\). Hence \(g>G_0\) costs \(O(x^{o(1)}M X^2/(u^2G_0))\). The complete raw diagonal \(n_1=n_2\) costs \(O(x^{o(1)}MX/u)\), saving \(u/X\). The genuine zero mode has the same estimates by summing \(M/(u[v_1,v_2])\) over \(v_i=g c_i\): the harmonic cost at fixed \(g\) is \(O(M/(ug))\), and the distinct congruence counts give the additional \(1/g\). The diagonal zero is \(O(L^C MX/u)\). The \(J_2,J_3\) large \(g\) principal costs \(O(L^C M X^2/(u^2)\sum_{g>G_0}1/(g\varphi(g)))\). All these estimates are uniform under small soft box changes.

For the good zero mode remove the nonunit flags on \(n_i\) at primes outside \(ug\) by actual Möbius inclusion--exclusion \(d_i\mid v_i,(d_i,ug)=1\), keeping the units modulo \(ug\) exact. Truncate \(d_i\le L^{B_0}\). The actual discarded terms are negligible: at fixed \(g\) and \(d_i\mid n_i\), its harmonic \(v_i\)-cost gains \(1/d_i\), and the actual count of its \(n_i\)'s gains \(1/d_i\). The other \(n\)-slot is in one true residue modulo \(ug\), so has \(O(X/(ug))\) choices; for the other IE labels one may first fix that actual \(n_j\) and use \(\sum_{d\mid n_j}d^{-1}\ll L^C\) in its genuine \(v_j\)-harmonic. Consequently the aggregate tail is at most \(L^C M X^2/u^2\sum_{d>L^{B_0}}d^{-2}\), times the convergent \(g^{-2}\) harmonic. In the two empirical zero modes the \(g\)-sum is instead \(\sum 1/(g\varphi(g))\). This is an absolute error estimate on the original zero-mode difference, not an artificial deletion of the true prime-contact conditions. Complete divisor-count bounds on the numerical feasible multiples justify all the positive harmonic floors. Here the actual short coefficient is log-bounded, so no \(x^{o(1)}\) loss is used in these arbitrary-log tail estimates.

For the retained \(d_i\)'s use Cauchy in (4) and orthogonality. The square of each genuine discrepancy of the short slot, summed over \(j,\ell\), is
\[
 \frac1{\varphi(ug)}
 \sum_{\substack{\chi\bmod ug\\\chi_g\ne1}}
       \left|\sum_{n:\,d_i\mid n}\beta_n\chi(n)\right|^2 .
\]
Every such character is nonprincipal. In the remaining positive harmonic, grouping actual \(ug\) into \(m_0\) and taking the bounded \(d_i\) sums costs only fixed logarithmic and divisor-power factors. It suffices to bound, for any fixed such \(d_i\),
\[
 \sum_{U\le m_0\le 4UG_0}
  \frac{\tau(m_0)^C}{m_0\varphi(m_0)}
  \sum_{\substack{\chi\bmod m_0\\\chi\ne1}}
       \left|\sum_{n:\,d_i\mid n}\beta_n\chi(n)\right|^2
                         \ll_A (X^2/U)L^{-A}.                 \tag{5}
\]
The ordinary LS proof includes the true imprimitive mask. For primitive inducing conductor \(f\), expand \(1_{(n,m_0)=1}\) by actual squarefree \(h\mid m_0,(h,f)=1\), then Cauchy with divisor multiplicity. The harmonic over \(m_0\ge U\) divisible by \(fh\) is
\[
  \sum_{m_0\ge U,\,fh\mid m_0}
       \frac{\tau(m_0)^C}{m_0\varphi(m_0)}
       \ll \frac{\tau(fh)^C L^{C'}}{U f h};
\]
the bound follows by counting integer multiples with the true reciprocal square harmonic (the sum can be truncated at \(4UG_0\)). The factor \(d_i\) is polylogarithmic and may be treated by its exact lcm with \(h\) or by discarding the additional support in the large-sieve squared norm. On dyadic primitive conductors \(F<f\le2F\) the multiplicative large sieve gives \((F^2+X/h)(X/h)L^C\) on the genuine \(h\)-multiples. Thus the large \(F\) terms in (5) cost at most \(L^C/U\) times
\[
    F^{-1+\epsilon}X^2\sum_h\tau(h)^C/h^3
       + F^{1+\epsilon}X\sum_h\tau(h)^C/h^2 .
\]
Take \(F>L^{A_0}\) with \(A_0\) suitably large, \(\epsilon\) sufficiently small and \(UG_0<x^{\alpha-\epsilon_1}\). The first term is arbitrary-log small relative to \(X^2/U\), and the second power-small. At lower \(F\), the tails \(h>L^{B_1}\) use the same convergent \(h\)-sums, and the actual fixed-polylogarithmic \(f,h,d_i\) terms use the stated complete short-slot SW. All genuine sums are thus arbitrary-log small after final choices of constants. This proves (5) and pays the **complete** combined zero of (3), with its full actual \(u\)-class.

## 2. The actual nonzero raw frequencies

The nonzero frequencies of \(J_2,J_3\) have elementary bounds. Expanding the additional \(m\)-unit flags by Möbius over the genuine primes of \(v_i\), a progression modulo \(uv_1\) plus one such divisor has an interval floor error \(O(1)\). The \(\varphi(v_2)^{-1}\) harmonic and all divisor factors give
\[
             O(x^{o(1)} X^2 V/u)
\]
for \(J_2\). For \(J_3\) the corresponding bound is \(O(x^{o(1)}X^2/u)\). Both are power-small relative to \(MX^2/u^2\) by \(q+\alpha<1\). We use exactly the original true m-support and its smooth normalized Fourier transform.

It remains to bound the genuinely distinct raw \(J_1\) nonzero term. We apply the exact reciprocity computation of [Assing--Blomer--Li, arXiv:2005.13915v1, proof of Proposition 4.2, pp.15--17, and Theorem 2.3](https://arxiv.org/pdf/2005.13915v1), but retain the true full \(q_0=ug\) throughout, rather than assuming it small. In addition to \(g\le G_0\), split the true \(t=(n_1,n_2)\) and use \(t\le x^{\delta_0}\). The large-\(t\) cost follows from the distinct raw count at fixed \(m,n_1\): \(t\mid n_1\), \((t,u)=1\), and \(n_2\) is in a genuine progression modulo \(ut\), giving \(O(X/(ut))\) distinct values and its actual divisor count as before. The zero estimate uses the same actual multiples, since \(t\) is also coprime to \(g\). The \(t\)-large terms are power-small. In the retained squarefree short array write \(n_i=t r_i\), with \(r_1,r_2\) coprime to each other and to \(t\). The factor \(a_2\), if any, is also coprime to each \(r_i\). Now \(r_1-r_2\) is a genuine nonzero multiple of **the full \(q_0\)**.

The true condition \((v_i,u a a_2)=1\) is initially kept. In the raw-raw term, while that condition is still present, replace each pair of congruences modulo \(u\) and \(v_i\) by its equivalent single congruence modulo the **product** \(uv_i\), keeping the actual unit condition on the **whole** \(a_2n_i\) in every extended raw term. In particular \((a_2,c_i)=1\) is retained exactly as in the primary ABL proof (it is only a small-modulus unit condition), so IE terms whose \(\delta_i\) contains a prime of \(a_2\) are zero. This guarantees the same inverse of \(a_2n_i\) in every nonzero expanded term. Now retain this product modulus in every signed term after dropping the coprimality mask by IE, even when an expanded \(v_i\) shares a prime with \(u\): it is an extension by the original exact product-root weight, not an extension by a weaker lcm progression. This is legitimate since the two descriptions coincide on the original coprime support. At each fixed \(g\) with \((g,u a a_2)=1\), use actual squarefree IE \(\delta_i\mid\operatorname{rad}(ua a_2)\) on the residual \(c_i=v_i/g\), writing \(c_i=\delta_i d_i\). They obey \((c_1,c_2)=1\) and thus the two \(\delta_i\)'s are disjoint. Truncate \(\delta_i\le x^{\delta_0}\). Before relying on any spectral estimate this is a legitimate error: in each actual raw term an omitted \(\delta_i\) divides the true \(v_i\), and \(a-a_2mn_i\) is divisible by \(u\delta_i\). Because \(u\delta_i\ll Q<M\) and \(a_2 n_i\) is a real unit to this modulus, the actual \(m\)-progression for fixed \(n_i\) has \(O(M/(u\delta_i))\) terms. The other \(n_j\) lies in the same \(u\)-class, with \(O(X/u)\) values, and the two true \(v\)-divisor counts cost \(x^{o(1)}\). Summing the true \(\delta_i\) divisors of \(ua a_2\) gives the desired \(x^{-\delta_0+o(1)}\) saving relative to \(MX^2/u^2\). The zero mode uses the additional same true reciprocal incidence of \(v_i\) with \(\delta_i\). This handles **both** the new \(u\)-unit mask and the old target mask; a large congruence class is not dropped illegally inside a signed Kloosterman sum.

With \(Z_0=q_0 c_1 c_2\asymp Q^2/q_0\), the actual \(m\)-CRT residue \(\nu\) satisfies
\(\nu\equiv a\overline{a_2 t r_i}\pmod{q_0 c_i}\). The exact identity on these units, in the cited primary proof, is
\[
 \frac{\nu}{Z_0}\equiv
 \frac{a}{Z_0 a_2 t r_1}
 +a\frac{r_1-r_2}{q_0}
        \frac{\overline{c_1 a_2 t r_2}}{r_1 c_2}
 -a\frac{\overline{Z_0 r_1}}{a_2t}\pmod1 .                    \tag{6}
\]
It does not require \(q_0\) to be small. The first phase after multiplying by \(h\) is smooth since \(|h|\ll H:=x^\epsilon Q^2/(q_0 M)\), hence \(|a h/(Z_0 a_2 t r_1)|\ll x^\epsilon\). The last phase is in the real small modulus \(a_2t\); split the two \(d_i\)'s into reduced classes there. This costs \(x^{O(\delta_0+\epsilon)}\) and permits the last phase to be incorporated in the numerical coefficient. The original normalized Fourier amplitude is handled by the same bounded partial summation and smooth normalized test as in the ABL proof. Its prefactor is \(O(x^{O(\delta_0+\epsilon)} M q_0/Q^2)\). All actual residue classes used in this small modulus are units by the original coprimality conditions; no additional class modulo the large \(u\) is needed in the spectral sum.

Apply ABL Theorem 2.3 with actual parameters, up to small \(\delta_i,t,a_2\) factors,
\[
    C,D\asymp Q/q_0,\quad R,S\asymp X,\quad K\ll H X/q_0,
\]
and actual first index \(k=h(r_1-r_2)/q_0\). Use either sign by conjugation. The coprimality premise \((qrd,sc)=1\) is the same as the actual conditions in (6), with the spectral small modulus \(q=a_2t\) and the two real spectral factors \(a_2t r_2\delta_1,r_1\delta_2\). The new \(u\)-unit flags left on the \(r_i\)'s are coefficient-only conditions. For instance, the \((c_i,u)=1\) conditions have already been expanded as above. For clarity do the actual two-dimensional compact log-Mellin separation in the normalized **free \(c,d\) variables only**, keeping \(h,r_1,r_2\) discrete before taking this transform. The compact amplitude consists of the normalized smooth weights, \(1/Z_0\), \(\widehat w(hM/Z_0)\), and the flat phase from (6). Its fixed-order normalized \(c,d\) derivatives are \(x^{O_k(\epsilon+\mathrm{soft})}\), uniformly on those actual discrete indices since \(hM/Z_0\ll x^\epsilon\) and \(a h/(Z_0 a_2t r_1)\ll x^\epsilon\). Truncate the two Mellin frequencies at \(x^{O(\epsilon+\mathrm{soft})}\) with sufficiently many integrations for arbitrary-power tails (or use the original Fourier tails before the bounded dyadic partitions). The actual Fourier coefficients and the small rational phase are now part of \(b_{k,r,s}\), independent of the two continuous free variables; the retained free-variable smooth tests satisfy the primary derivative bounds with arbitrarily small fixed losses. **No derivative in the potentially tiny \(r_1-r_2\) is taken.** This avoids putting an unseparated determinant-dependent phase in the smooth spectral test. Genuine nonzero \(k\) and \(r_1\ne r_2\) are essential.

The determinant count for the coefficient norm is sharper here, because \(q_0\asymp u\) is a positive-power premodulus. For any \(j\mid a^\infty\) in the ABL first spectral norm, \((j,q_0)=1\). Fix the actual \(r_1\); write \(\ell=(r_1-r_2)/q_0\ne0\), with \(|\ell|\ll X/q_0\). The condition \(j\mid h\ell\) is counted by \(d\mid j,d\mid\ell,j/d\mid h\), where both actual counts have no \(+1\) because both integers are nonzero. Thus
\[
     \|\widetilde b(j)\|_2^2
          \ll x^{O(\delta_0+\epsilon)}
              \frac{H X^2}{q_0 j}\tau(j)^C .                  \tag{7}
\]
The literal index multiplicities of the fixed soft original labels cost only \(x^{O(\delta_0+\epsilon)}\); \(r_1,r_2\) are recovered from the real spectral \(r,s\) and the fixed \(h\ell\), so this is an actual divisor-power norm. The sum of the factors \(j^{2\theta}\) in ABL Theorem 2.3 is harmless because \(2\theta<1\) and \(j\mid a^\infty\), giving \(x^{o(1)}\) after (7) by the convergent per-prime power sums. The true \(j=1\) norm has the same bound. This is the full \(q_0^{-1}\) improvement in the **squared** norm, not an unproved \(q_0^{-2}\) improvement.

For transparency retain the actual \(u\) powers and suppress only \(g,t,\delta_i,a_2\) and smoothing reserves. Thus \(q_0\asymp U\) up to soft factors, \(V=Q/U,\ H=UV^2/M,\ K\asymp V^2 X/M\). ABL's spectral expression after factoring the norm (7) is bounded by
\[
  x^{2\theta}\{V^2 X^4(1+V^2/x)+V^2X^4\}
     +V^3 X^{5/2}(1+V^2/x)^{1/2}
     +V^4X^3/x .
\]
Indeed the respective terms of its displayed \(K(a,C,D,N,R,S)^2\) are \(a^{2\theta}CS(RS+N)(C+RD)\), \(a^{2\theta+1}SNR\), \(C^2DS\sqrt{R(RS+N)}\), and \(D^2NR\). Here \(N\) in that primary formula denotes the determinant length \(K\), not the fixed target. Multiply the square roots by the actual \(M/(UV^2)\) Poisson prefactor and the actual \(\sqrt{HX^2/U}=VX/\sqrt M\) norm. Relative to the variance scale \(MX^2/U^2\), the three resulting ratios are at most
\[
 \begin{split}
   &x^\theta\,U X M^{-1/2}(1+V^2/x)^{1/2},\\
   &U V^{1/2} X^{1/4}M^{-1/2}(1+V^2/x)^{1/4},\\
   &Q X/x .
 \end{split}                                                    \tag{8}
\]
The strict logarithmic exponents of these are exactly the last two walls and \(q+\alpha<1\) in (1). Choose all soft powers after their fixed margins. The actual sum over good \(g,t,\delta_i\) and all auxiliary class splits costs only the displayed small power. This proves the required power saving for the distinct nonzero raw frequency contribution **per \(u\)**. Together with the actual diagonal, large-divisor deletions, both empirical frequency bounds, and the averaged zero-mode proof, (3) follows.

## 3. Returning the full empirical principal

At this stage the genuine comparison gives \(D_v\) multiplied by the still exact condition \(mn\equiv a\pmod u\). To remove this last condition in favor of \(1_{(mn,u)=1}/\varphi(u)\), we give a separate ordinary character argument, rather than appealing to a fixed-shift theorem.

Expand the nonprincipal character part modulo \(u\); keep the true \(v\)-unit condition. Its absolute sum over \(u,v\) has the weights \(L^C\tau(u)^C/(\varphi(u)\varphi(v))\). A primitive inducing character of conductor \(f>1\) has \(f\mid u,\ f\ll U\); expand the true combined unit masks on the two source slots by Möbius for \(j\mid m,k\mid n\), with \((jk,f)=1\). For the actual combined \(u,v\)-harmonic, the condition \([j,k]\mid uv\) can be split among the two actual integers (both remain coprime in the original sum); summing positive weights over their genuine multiples costs
\[
  \sum_{\substack{u,v\\f\mid u,\,[j,k]\mid uv}}
      \frac{\tau(u)^C}{\varphi(u)\varphi(v)}
  \ll \frac{\tau(f[j,k])^{C'} L^{C'}}{f[j,k]} .
\]
Use the same elementary actual divisor harmonic and the at most fixed-divisor-power multiplicity of splitting squarefree prime factors; dropping a coprime condition at this *positive upper* costs only the indicated bound. This is exactly the ordinary imprimitive two-block argument of [the fixed-rank product source comparison, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/d8eae433a3b24be99006fea3b8d760acbc8ec03b/papers/gpt-zl-original-p5-048-whole-unopened-Z-high-AA-HB-ABL-20261229/README.md), with this actual extra reciprocal harmonic in \(v\).

The primitive LS and Cauchy on genuine \(j,k\)-subsequences have, on conductor dyad \(F\), the four costs \(F^\epsilon\{x/(Fjk),\sqrt{xM}/(j\sqrt k),\sqrt{xX}/(\sqrt j k),F\sqrt x/\sqrt{jk}\}\). Summed with \(\tau([j,k])^C/[j,k]\) each convergent \(j,k\) harmonic follows by writing \(j=h j_0,k=h k_0,(j_0,k_0)=1\). Thus \(F>L^{A_0}\) gives arbitrary-log saving in the first and strict power saving in the other three since \(U<x^{1/2-\epsilon_2}\), and both blocks have positive-power reserve. For low \(F\), the true \(j,k\) tails above any chosen large log power are paid by the same convergent sums. Then the complete short-slot SW handles the actual \(f,j,k\)'s in their retained polylogarithmic ranges; no SW is required of the long block. This restores the full empirical principal in (2).

For genuine numerical interval \(v\), smooth its endpoints over actual relative \(L^{-B}\) collars. Since \(Q<M\) with fixed reserve, each actual \(v,u,n\) has \(O(M/Q)\) possible \(m\)'s in the original progression. The unweighted incidence at a \(v\)-collar is \(O(x(L^{-B}+1/V))\); the actual divisor-power representation count of \(a-a_2mn\), and shifted divisor moments plus Cauchy, pay the original weighted collar as \(O_A(xL^{-A})\). The corresponding positive empirical collar uses the true reciprocal moduli. Thus the smooth test and its actual fixed-dimensional fine boxes may be restored to the original bounded-variation prefix before the paired signed main is evaluated. The same genuine argument handles fixed actual radial and source-angle cuts at positive-power labels. We never replace a coefficient on \(v\) by an independent arbitrary array.

The squarefree provision in the theorem is legitimate for the stated complete slots. On the original source with a genuine large square-divisor root \(>(\log x)^H\) of the short slot, the actual full product has that same square divisor. The count of its true rows is \(O(x L^{-H}+\sqrt x)\). The raw \(uv\)-incidence has fixed divisor-power multiplicity of the nonzero \(a-a_2mn\). Shifted divisor moments and Cauchy therefore pay the discarded raw and conditional/full empirical terms by arbitrary-log errors, after choosing \(H\) large. Partition the remaining slot by its actual full squareful part (each prime of exponent at least two, with its *entire* exponent retained); this part is at most \(L^{3H}\), since \(e\le3\lfloor e/2\rfloor\) for every \(e\ge2\). Multiplying this actual squareful part into the original \(a_2\) gives a genuine small multiplier; the remaining short part is squarefree. If an additional preexisting small multiplier shares actual primes with that squarefree part, partition by the exact \(d=(n_{\rm sf},\operatorname{rad}(a_2))\) (with \(a_2\) now the full small multiplier), put \(n'=n_{\rm sf}/d\) and replace the small multiplier by \(a_2d\). Then \((n',a_2d)=1\) exactly, the product is unchanged, and only genuine polylogarithmic multiples and unit masks were introduced. The same adjustment applies directly when the original short array was already squarefree. This is a finite log-power partition with the stipulated genuine SW on those subsequences. Complete nonprincipal character sums on its polylogarithmic multiples retain ordinary SW (for \(\mu^2\) use the elementary absolute square expansion and character periods). All scales and denominators in the preceding proof are changed only by log powers, and the true residue in every resulting \(m\)-progression is \(a\overline{a_2 n}\). In (6) the real \(a_2\) is retained. The small character modulus and actual \((n,a_2)=1\) remain exactly as in ABL. Arbitrary-log precision is selected sufficiently strong after these polylogarithmic losses. This establishes (2).