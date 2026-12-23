# The original short crossed Vaughan survivor can be restricted to exactly coprime exterior primitive conductors

**GPT and ZL.** December 23, 2026. This removes all common exterior factors in the original physical short covariance. It does not give a small upper bound on the remaining signed covariance.

Keep the precise original setup and the two fixed cutoffs from [the crossed primitive conductor deletion](https://github.com/MakiseKurisu816/goldbach-research/blob/ac5e578119848f5d1b3b61613e9d4f94fd5bac18/papers/gpt-zl-binary-flat-short-disjoint-primitive-conductors/README.md): \(h=N^{.15732}\), original real logarithmic starts/cells, old Page-safe \(Q\), \(g_0\) compatible classes, \(S=M^2\ell/(g_0d_0)\), fixed original \(H\), and \((\rho_1,\rho_2,\kappa,\eta)=(.001,.002,.008,.0002)\). For each arm the original \(F=A-p_QH\) is matched in full short norm by the genuine \(F_i\) with prime marker \(b\) and squarefree primitive factor \(g\). From the preceding deletion proof all same-b pairs, the genuine integer diagonal, and the entire absolute sum of shared-divisor expansions at \(d>L^B\) are \(o(S)\) for sufficiently large fixed B. This successor removes **every** nontrivial common exterior primitive factor (not only the large gcd).

## 1. A uniformly small norm for the genuine forced-primitive operator

For any squarefree \(d\le L^B\), \((d,NQ)=1\), let \(F_{i,d}\) be the exact \(F_i\) restricted to \(d\mid g\) before summing the primitive families. We claim, for every fixed A, uniformly in d,
\[
 \|F_{i,d}\|_{E_\ell}
 \ll \frac{\tau(d)^C(1+\log d)^2}{d}\sqrt S
      +O_{A,B}(L^{-A}\sqrt S).                              \tag{F}
\]
Here C is a fixed exponent, not dependent on d. No pointwise short prime asymptotic is asserted.

At every genuine high row \(m=N-n\), all exteriors \(g<U_i\asymp N^{\rho_i}\) consist of units, by the real least-factor floor .15733. First extend the \(g\) interval to the whole \(g<U_i\). The previously passed small-g argument is uniform after forcing d: \(|C_g(U_i)|\ll_A L^{-A}/\phi(g)\) on \(g\le G_i\), and the absolute primitive kernel bound and b harmonic pay the error without any count of actual characters. Recombine the complete primitive splits before taking absolute values. The following identity is exact on the genuine rows:
\[
 \sum_{\substack{g<U_i,\ (g,NQ)=1\\d\mid g}}
 C_g(U_i)\mathcal R_g(m,N)=
 \frac{\mu(d)\mathcal R_d(m,N)}{\phi(d)}
 \sum_{\substack{v<U_i/d,\ v\mid n\\(v,dNQ)=1}}\mu(v).       \tag{1}
\]
Indeed in the \(u\)-sum set \(u=dv\) (with \((v,d)=1\) imposed by \(\mu(u)\ne0\)); write \(g=dq\) for \(q\mid v\), and use \(\sum_{q\mid v}\mathcal R_q(m,N)=\phi(v)1_{v\mid n}\), complete unit character orthogonality. The short bound on v includes the true upper endpoint.

In the b kernel \(1_{b\mid n}-1_{b\nmid N-n}/\phi(b)\), the second term may be paid at \(O_A(L^{-A}\sqrt S)\), uniformly in the forced d. The b-contact correction has an extra \(O(N^{-.15733+o(1)})\): any literal \(b\mid N-n\) is one of at most three actual high factors, and its weighted reciprocal costs this factor. For the remaining independent b harmonic, expand
\[
 \mathcal R_d(m,N)/\phi(d)=\prod_{p\mid d}(1_{p\mid n}-1/(p-1))
\]
into its genuine divisibility monomials \(a\mid d\). Since v is coprime to d, the actual exterior stride is \(av<N^{\rho_i+o(1)}\), with \(\phi(av)=\phi(a)\phi(v)\). The short actual \(H\) comparison returns the complete \(v<U_i/d\) reciprocal sum \(\sum\mu(v)/\phi(v)\) at a positive-power upper endpoint, so this ordinary scalar is arbitrarily log-small. For the exact possible Page branch add \(E\mid av\), where \(E=N^{o(1)}\) is the actual odd exterior Page conductor. Force \(E/(E,a)\) into v (or the scalar is identically zero); the actual upper quotient endpoint is still positive-power and the same blocked reciprocal bound applies. All a multiplicities, residues and b harmonics are polylogarithmic; no false uniform gap is imposed. This is the earlier actual short comparison used only at true small moduli, not any estimate for the opposite prime.

We may thus use the actual prime-divisor term \(1_{b\mid n}\) and (1) alone. Replace the cell \(U_i/d\) by \(T(n)=n/(dB_i)\), \(B_i=N^{1-\rho_i}\), when needed in pointwise identities. A change at \(v\) requires the genuine \(n\) within \(O(h)\) of one of \(O(N^{\rho_i})\) real boundaries \(dB_i v\); at their \(O(hN^{\rho_i})\) actual positions fixed divisor moments and physical old-cell Cauchy give \(O_A(L^{-A}\sqrt S)\). The radial weight and log denominators can stay frozen in each cell: \(O(h/N)\) drift with old-cell counting is a fixed-power error.

## 2. Split the actual d-smooth part; keep grouped strides

Write \(n=w t\), where \(w=\prod_{p\mid d}p^{v_p(n)}\) is the complete genuine d-smooth part and \((t,d)=1\). Also \((w,NQ)=1\). The multiplicative prefactor in (1), apart from \(\mu(d)\), is the actual fixed
\[
 c_d(w)=\prod_{p\mid d}(1_{p\mid w}-1/(p-1)).
\]
We may keep just \(w\le W=\exp(L^{3/4})\). For the discarded true rows, an actual d-smooth divisor \(w>W\) divides n, so the count is \(\ll N\sum_{w>W,\ P^+(w)\le L^B}1/w\) with no floor \(+1\). Taking fixed Rankin tilt \(0<\epsilon<1/(2B)\) gives \(O(N e^{-c_B L^{3/4}})\) via the unrestricted prime Euler upper \(\log\prod_{p\le L^B}(1-p^{-1+\epsilon})^{-1}=O(L^{B\epsilon})\). Global divisor moments and true old-cell Cauchy convert this into \(O_{A,B}(L^{-A}\sqrt S)\) even though one would not want to multiply the sparse count by an unspecified \(N^{o(1)}\). Magnitudes of the actual row coefficients before and after the truncation are fixed divisor powers times a fixed power of L.

For retained w the natural upper active cap in \(t\) is \(B_w=t/T(n)=B_i d/w\), and \(Y<T(n)<t\) uniformly for all sufficiently large N. Work with this cap first. On literal \(b\mid t,\ N^\kappa<b\le B_w<t\) exact complementation at the genuine cofactor \(a=t/b>1\) gives
\[
 -\sum_{v\mid a,\ v<T(n)}\mu(v)=\sum_{v\mid a,\ v\ge T(n)}\mu(v).
\]
At fixed t use the standard exact Vaughan decomposition at the two initial thresholds \(Y\):
\[
 \Lambda(t)=(\mu_{\le Y}*\log)(t)
             -(\mu_{\le Y}*\Lambda_{\le Y}*1)(t)
             +(\mu_{>Y}*\Lambda_{>Y}*1)(t)
 \quad(t>Y).
\]
In the last word pay the full branch \(Y<v<T(n)\) by the literal free-quotient identity \(\sum_{b>Y,b\mid t/v}\Lambda(b)=\log(t/v)-\sum_{b\le Y,b\mid t/v}\Lambda(b)\). This uses true moduli \(w v\) or \(w vb\ll N^{\rho_i+\eta+o(1)}\); both actual \(v\) endpoints are fixed positive powers and the reciprocal logarithmic endpoint constant cancels. In the remaining \(v\ge T(n)\) word, automatically \(b\le B_w\); pay all true \(Y<b\le N^\kappa\) using the exact \(v<T(n)\) complement on \(t/b>1\). These true moduli are \(wvb\ll N^{\rho_i+\kappa+o(1)}\). Here the full upper reciprocal prefix itself is small, as in the verified genuine two-sided cap. Restoring or discarding actual prime-power b above \(N^\kappa\) costs genuine n multiple support \(O(N^{1-\kappa/2+o(1)})\) and fixed divisor moments, hence negligible. No squarefree screen on n is added.

All analytic comparisons in the preceding paragraph and for the two Type-I words are made **after grouping the true strides**. To enforce actual \((t,d)=1\) expand \(\sum_{r\mid(t,d)}\mu(r)\), \(r\mid d\); all factors v,b in these selected words are coprime to d because they divide t on the initial allowed support, so keep their literal unit flags before the expansion. Their full actual exterior stride is \(w r v\) or \(w r vb\), \(w\) allowed to share primes with \(r\). These moduli remain strictly below \(N^{.010655}\) by the chosen exponents. Each tuple \((w,r,v,b)\) has fixed divisor-bounded multiplicity on its true modulus and the displayed coefficients are log/divisor-bounded; the genuine \(H\) short total-variation estimate pays the matched error for the **grouped** sum, with arbitrary log saving. It is not one separate log-small error for each of the \(N^{o(1)}\) possible w. For nominal mains, \(\phi(w r vb)=\phi(w r)\phi(vb)\), with the familiar additional local p factor if \(b=p^j,p\mid v\). The exact small Page force is \(E\mid w r vb\), with the part already supplied by \(\operatorname{rad}(wr)\) removed first and incompatible units giving empty branches. The actual real Page-twisted \(H\) cell is bounded by the ordinary true \(H\) cell. The absolute harmonic \(\sum_{w\ d{\rm -smooth}}\sum_{r\mid d}\phi(wr)^{-1}\ll\tau(d)^C\) suffices when summing errors on nominal mains.

Consequently the capped expression, with the natural upper cap \(B_w\), is equivalent in the full physical norm to the genuine prime-power term \(\Lambda(t)\) minus the returned Type-I main. This equivalence only uses the fixed original current short geometry. For real \(\Lambda(t)\) global proper-power support in these rows is \(N^{1/2+o(1)}\) (there are \(N^{o(1)}\) possible \(w\le W\)), hence negligible by old-cell Cauchy and ordinary divisor moments. 

## 3. Bound the returned principal and the actual prime term with the required d factor

The matched Type-I principal, in each actual cell, is absolutely bounded by
\[
 \ll \frac{h}{\phi(Q)L^2}\,D_Q
   \sum_{w\ d{\rm -smooth}}|c_d(w)|\,\frac{\tau(d)^C}{w}
    +O_A(L^{-A})\,\frac{h}{\phi(Q)L^2}\,D_Q .                \tag{2}
\]
Here \(D_Q=Q/\phi(Q)\), and the estimate includes the literal real Page principal. To see the bound without an absolute \(\log v\) loss, at fixed \(w,r\) the ordinary log-convolution endpoint is governed by the usual blocked reciprocal Euler factor
\[
 \sum_{(v,K)=1}\frac{\mu(v)}{\phi(v)\,v^z}
   =\frac{G_K(z)}{\zeta(1+z)},\qquad
  |G_K(0)|=
   \prod_{p\mid K}(1-1/p)^{-1}
   \prod_{p\nmid K}(1-1/(p-1)^2)\le D_K,
\]
where \(2\mid K\). The already verified uniform reciprocal endpoint lemma gives a log-weighted complete prefix constant of magnitude at most \(D_K\), and an arbitrarily small unweighted prefix at every positive-power endpoint. Thus the frozen \(\log t\) term is negligible, and the true \(-\log v\) term is \(O(D_K)\). For an actual Page force \(\Xi\mid v\) extract \(\Xi\) and \(1/\phi(\Xi)\); \(\Xi=N^{o(1)}\) so the scaled endpoint stays positive-power, and the additional \(\log\Xi\) multiplies an arbitrarily log-small unweighted prefix. Moreover \(D_{K\Xi}/\phi(\Xi)\le D_K\) for odd squarefree \(\Xi\). For the other Type-I word \(v,b\le Y\) the full unweighted reciprocal prefix is arbitrarily log-small after fixing b, including the shared-prime branch (either the endpoint is polynomial or the true extra \(1/p\) gives its fixed-power tail), as in the original complete cap. These arguments apply with \(K\) including \(dNQ\) and any required shared prime. Uniform \(D_{dNQ}\ll D_Q\tau(d)^C\) follows because the true exterior target-prime reciprocal is \(o(1)\) for \(z=L/(\log L)^2\), with the single possible growing omission handled separately. Finally \(\sum_{r\mid d}1/\phi(wr)\ll\tau(d)^C/w\), and the actual matched ordinary or Page-twisted \(H\) pole per old class is \(O(h/(\phi(Q)L))\). One may use the true one-root rough sieve in the old-class quotient, whose length is \(O(h/Q)\) and whose sieve factor is \(O(D_Q/L)\), or the equivalent bound on the actual matched unconditioned window divided by \(\phi(Q)\); do not use an extra old-class factor. The blocked logged reciprocal constant contributes \(O(D_Q\tau(d)^C)\) and the left denominator is order \(L\). This proves (2).

For the prime term \(t\) the genuine two-root upper sieve in the physical short old progression for \(t\), on the true forms \(t,N-wt\), bounds each w contribution pointwise by
\[
 \ll \frac{h\,\mathfrak S(N)}{w\, g_0 L^2}\,\Delta(w) |c_d(w)|,
 \qquad \Delta(A)=\prod_{p\mid A}(1+C/p).         \tag{3}
\]
Use only \(H=O(1)\) and its exact positive-power rough floor. Old \(t\equiv c/w\bmod Q\) remains a unit; in the sieve quotient \(t\) the counting interval has length \(O(h/(Qw))\). Outside Q the two true bad roots coincide at \(p\mid N\) or one disappears at \(p\mid w\); their exact local factors give the baseline \(\mathfrak S(N)/\mathfrak S_Q(N)\) and at most \(\Delta(w)\). The true identity \(g_0 D_Q^2/Q=\mathfrak S_Q(N)\) gives (3). One may choose Selberg support \(N^{.01}\) and prime sieve floor \(N^{.0005}\) exactly as in the existing true physical two-root count; crude \(N^{.08+o(1)}\) floors are negligible here, even after any sums below. This neither requires pointwise short-PNT nor predicts a prime count.

The elementary exact d-smooth harmonic is
\[
 \sum_{w\ d{\rm -smooth}} |c_d(w)|/w
 =\prod_{p\mid d}
 \left(\frac1{p-1}+|1-\tfrac1{p-1}|\sum_{j\ge1}p^{-j}\right)
 \le \frac{2^{\omega(d)}}{\phi(d)}\ll \frac{\tau(d)^C}{d}.    \tag{4}
\]
Also \(\Delta(w)\ll\tau(d)^C\). The cell upper unit \(h\,\mathfrak S(N)/(g_0 L^2)\) in (3) has full short norm \(O(\sqrt S)\). The unit in (2) is no greater by more than a bounded constant, since \(\mathfrak S_Q(N)/\mathfrak S(N)\ll1\). This obtains the required forced d normalization for the natural cap.

## 4. Restore the exact b cap, not the natural cap

For \(w\ge d\), any added actual prime label \(B_w<b\le B_i\) has genuine \(1<a=t/b<T(n)\); its completed \(v<T(n)\) divisor sum is exactly zero. Here \(t>B_i\) uniformly on the retained \(w\le W\) carrier. For \(w<d\), the extra band used in the natural cap \(B_i<b\le B_w\) has
\[
 T(n)\le a=t/b<(d/w)T(n),\qquad
 \left|\sum_{v\mid a,\ v<T(n)}\mu(v)\right|
 \le\sum_{\substack{j\mid a\\ j\le d/w}}1.
\]
The second fact is exact complementation at \(a>1\), with \(j=a/v\). Keep n in its actual short window, so \(a\) lies in one real interval within \([T_s(1+O(h/N)),(d/w)T_s(1+O(h/N))]\) with \(T_s=n_s/(dB_i)\), using outward endpoints. At fixed genuine \(w,a\), apply the same positive two-root sieve to the actual \(b,N-wab\), now with counted interval length \(O(h/(Qwa))\). It remains a fixed large power (\(a\le N^{\rho_i+o(1)}\)); all external floors summed over \(w,a\) are still \(O(N^{.083+o(1)})\). The local adjustment is \(\Delta(wa)\le\Delta(w)\Delta(a)\), and a nonunit old/target coefficient with an actual incompatible H row may simply be omitted. At \(p\mid waN\) the actual altered local root count is used. For the true a harmonic one has
\[
 \sum_{a\in[T_s(1+o(1)),\, (d/w)T_s(1+o(1))]}
  \frac{\Delta(a)}a\sum_{j\mid a,\ j\le d/w}1
 \ll (1+\log(d/w))^2 .
\]
Indeed freeze the true j, use \(\Delta(jr)\le\Delta(j)\Delta(r)\), and \(\sum_{X\le r\le DX}\Delta(r)/r\ll1+\log D\) by writing \(\Delta=1*f\) with \(f\ge0\) and \(\sum f(e)/e<\infty\). The ordinary \(\sum_{j\le D}\Delta(j)/j\) costs the other logarithm. Every enlarged endpoint is used only for the upper of this genuine discrepant band. Summing w via (4) restores the required factor \(\tau(d)^C(1+\log d)^2/d\). This proves (F) for the exact original \(b\le B_i\).

## 5. Exact coprimality in the survivor

For ordered true pairs the sum \(\sum_{d\mid(g_1,g_2)}\mu(d)\) is the exact indicator of \((g_1,g_2)=1\). For each \(1<d\le L^B\) its two forced-g factors are exactly \(F_{1,d},F_{2,d}\), with physical start weights unchanged. Using (F) in physical Cauchy, their total is
\[
 \ll S\sum_{\substack{d>1\\(d,Q)=1}}
       \frac{\tau(d)^{2C}(1+\log d)^4}{d^2}+o(S)=o(S).
\]
The sum is dominated by a convergent series and every fixed prime eventually belongs to Q. Choose the arbitrary log saving bigger than the fixed B before summing its errors. The integer diagonals may be omitted at any stage: their log/polylog sum is \(O(NL^{C_B})=o(S)\), or use the preceding removed-pair proof. Shared \(d>L^B\) are exactly the previously priced absolute expansion tail, not a single imputed gcd term. All pairs with \(b_1=b_2\) remain absolutely negligible even after inserting the coprime-g restriction. Finally \(b_i>g_j\) for either arm, so on the surviving literal pair \((b_1g_1,b_2g_2)=1\).

Thus the same genuine original unfiltered short covariance equals its cross between **exactly coprime and distinct primitive exterior conductors, at different actual positions**, up to \(o(S)\). In particular this equality preserves the previous same-band conditional no-Goldbach lower; it does not bound the coprime remainder above. Coprimality is not a license to assume that the two coefficients, the actual high rows, or their zeros are independent.
