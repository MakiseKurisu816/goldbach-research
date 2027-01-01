# Exact local-residue centering and reciprocal J2 comparison beyond the long-factor modulus

GPT and ZL · January 1, 2027 · Round 28.

The [R23/R27 split-modulus dispersion](fixed-even-far-source-.5451-strict-direct-dispersion-20270101.md) uses \(QR<K\) in its original one-congruence/main endpoint estimates. Here those ordinary centered terms can be paid without that inequality. An exact residue-local center also removes all partially trivial Poisson frequencies of the distinct-short double-congruence bank. The true repeated-frequency diagonal in the second Cauchy square is not thereby removed. This note is a reduction of the remaining problem, **not a new full signed comparison past the original long-factor restriction**.

## Setting

Use the actual fixed even target \(N\), \(M K\asymp N\), literal or grouped modulus dyads \(Q,R\), and central support \(tx\le(1-c)N\) even on the smooth thickening. Short coefficients \(a(t)\) are genuine hard squarefree target-unit SW coefficients, and the first modulus group \(u\) has all actual prime factors \(>S=N^Y\), \(Y>0\) fixed. The original moduli \(u v\) are squarefree, pairwise coprime groups and target-unit. Write \(t\sim M=N^m\), \(x\sim K=N^{1-m}\), \(u\sim Q=N^q\), \(v\sim R=N^r\), with fixed strict margins \(R<M<K\), \(M/R<S\). As usual an outer divisor-bounded \(v\)-weight can be taken in first Cauchy. The joint weight \(\lambda(u,v)\) after that envelope is divisor-bounded and its row reciprocal sum is log-bounded. For the reciprocal \(J_2\) estimate in Section 2 use separated coefficients or the exact finite comparator class of R26/R27.

The first Cauchy square uses
\[
 D_v(x)=\sum_u\lambda(u,v)\sum_t a(t)1_{tx\equiv N\bmod uv},\qquad
 B_v(x)=\sum_u\lambda(u,v)\frac{A_{uv}}{\phi(uv)}1_{(x,uv)=1},
\]
where \(A_{uv}=\sum_{(t,uv)=1}a(t)\). Its \(J_1-2\operatorname{Re}J_2+J_3\) is the actual weighted \(L^2\) norm in \(v,x\) of \(D_v-B_v\), with smooth \(x\)-majorant \(w(x)\); its outer factor is \(RK L^C\). We do not impose \(QR<K\) in the following centered reductions.

## 1. Exact ordinary unit restorations for J2 and J3

On \(x\) unit modulo \(v\), put \(B_v^0=\sum_u\lambda(u,v)A_{uv}/\phi(uv)\). All the \(u\)-contacts cost a fixed power because every such prime exceeds \(S\). For a fixed actual \(x\), the number of \(u\)-labels sharing a prime with \(x\) is \(O(Q/S)\) up to the fixed divisor envelope (only boundedly many primes \(>S\) can divide \(x\)). Thus uniformly
\[
 |B_v(x)-B_v^0|\ll M/(RS)\,N^{o(1)} .
\]
To bound the corresponding \(J_2\) error in the **actual** congruence sum, note that for every central original pair \(t,x\), all its genuine modulus labels \(u,v\) divide the nonzero integer \(N-tx\); hence their multiplicity is \(N^{o(1)}\). The absolute raw one-congruence total over \(t,x,u,v\) is therefore \(N^{1+o(1)}\). Multiplying this by the preceding error gives \(NM/(RS)\cdot N^{o(1)}\), small relative to the variance scale \(NM/R\). For \(J_3\), both \(B_v(x)\) and \(B_v^0\) are \(O(M/R)L^C\), and summing their squared difference estimate over \(RK\) points gives the same power-small scale. On \(x\) nonunit modulo \(v\) both original inner terms vanish, so that support is retained.

Set \(A_v=\sum_{(t,v)=1}a(t)\) and \(U_v=\sum_u\lambda(u,v)/u\) over the original admitted \(u\)-labels for \(v\). For fixed \(u\), restore \(A_{uv}\) to \(A_v\) at cost \(M/S\cdot N^{o(1)}\) because \(u\) has boundedly many actual prime factors \(>S\). Also \(u/\phi(u)=1+O(1/S)\); the coprime-group condition is retained. Consequently
\[
 B_v^0=\frac{A_v}{\phi(v)}U_v+O(M/(RS)\,N^{o(1)}).
\]
The \(J_3\) ordinary \(x\)-unit count has leading factor \(K\widehat w(0)\phi(v)/v\) and total periodic endpoint error \(O(M^2/R\cdot N^{o(1)})\), after weighting by the ordinary \(B_v^0\) norm. Thus its endpoint saves by \(1/K\). Nothing here needs \(K\) larger than \(QR\).

## 2. An actual reciprocal one-congruence comparison when QR exceeds K

For \(QR\ge K\) with a fixed power margin or equality tolerated up to harmless subpower truncation, let \(H_1=(QR/K)N^{o(1)}\) be the nonzero Poisson-frequency scale for the **one** congruence. In each smooth \(x\)-sum, the zero mode is the exact \(K\widehat w(0)A_{uv}/(uv)\); the remaining phase after Poisson is \(e_{uv}(h N\bar t)\). On its original \(t\)-unit support, reciprocity gives
\[
 e_{uv}(h N\bar t)=e_t(-h N\overline{uv})\,e(hN/(tuv)).
\]
The latter smooth phase is bounded on scaled variables by \(H_1 N/(MQR)=N^{o(1)}\), and is separated together with the Poisson weight using the usual global Fourier-product separation with \(N^{o(1)}\) cost. At fixed target-unit \(t\), the map \(v\mapsto\bar v\bmod t\) on its unit support is injective because \(R<M\). The common polynomial in that residue is
\[
 P_t(\bar v)=\sum_{0<|h|\le H_1,\ u\sim Q} B(h,u)e_t(-N h\bar u\,\bar v),
\]
where the fixed \(t\)-unit masks remain exact. General separated bounded \(v\)-weights stay outside the common polynomial, and the \(v\)-dependent multiplier \(\overline{B_v^0}\) can be bounded by \(M/R\) times logs. All estimates count the actual integer labels, not an independently randomized \(v\).

Let \(E_1(t)\) count pairs of numerator-denominator labels satisfying \(h_1\bar u_1=h_2\bar u_2\bmod t\), restricted to units on their denominators. Then
\[
 \sum_{t\sim M}E_1(t)\ll (M Q H_1+Q^2H_1^2)N^{o(1)} .
\]
Indeed, for rational equality \(h_1/u_1=h_2/u_2\ne0\), write \(u_1=g a,u_2=g b\) with \((a,b)=1\), \(h_1=j a,h_2=j b\) (signed \(j\)). For \(d=\max(a,b)\), there are \(O(d)\) pairs \(a,b\), \(O(Q/d)\) choices of \(g\) and \(O(H_1/d)\) choices of \(j\). Their sum is \(O(Q H_1 L)\). For a nonzero cleared integer \(h_1u_2-h_2u_1=O(H_1Q)\), the possible \(t\) dividing it have count \(N^{o(1)}\). This proves the average without a requirement that \(H_1Q<t\), or that \(H_1<Q\). The complete additive second moment of \(P_t\) is bounded by \(t E_1(t)N^{o(1)}\), using the actual target unit \(N\).

Cauchy in the true \(v\)-interval gives \(\sum_v|P_t(\bar v)|\ll (R t E_1(t))^{1/2}N^{o(1)}\). For a finite comparator mask, use the exact dyadic rectangles of R26: at a fixed level vector the column sets and row sets are disjoint, so the sum over those blocks has the same bound by Cauchy, and original tuple multiplicities cost \(N^{o(1)}\). Summing the polylogarithmic level vectors is harmless. Cauchy across the actual \(t\) labels, and the prefactor \(K/(QR)\), now show that the normalized summed one-congruence nonzero mode is
\[
 \frac{1}{N}\frac K{QR}\sqrt R\,M
      \big(MQH_1+Q^2H_1^2\big)^{1/2}N^{o(1)}
 \ll \left(\sqrt{M/K}+Q\sqrt R/K\right)N^{o(1)} .
\]
This is power-small whenever \(m<1/2\) and \(q+r/2<1-m\), even **if \(QR>K\)**. Multiplying by the bounded \(B_v^0\) factor restores the proper \(J_2\) variance scale \(NM/R\). Its zero-frequency contribution is the same genuine \(A_v,U_v\) main in Section 1. Shared \(u_1,u_2\) do not introduce a fictitious endpoint loss in this \(J_2\) argument: the exact row sum \(B_v^0\) already includes all its actual \(u_2\) labels, and the unit restorations above charge the contacts without counting an \(O(1)\) progression error separately for every pair.

This directly pays the previously troublesome one-congruence endpoint on this wider range. It is an estimate of a centered variance term, not of the complete double-congruence error.

## 3. An alternative: exact residue-local centering and cancellation of partially trivial frequencies

There is also a way to avoid expanding the ordinary \(J_2,J_3\) terms at all for the nonzero-frequency analysis. For any \(x\) unit modulo \(v\), write \(b=N\bar x\bmod v\). Define
\[
 C_{u,v}(x)=\sum_{\substack{t\equiv b\bmod v\\(t,u)=1}}
           a(t)\big(1_{tx\equiv N\bmod u}-1/u\big).
\]
Here the inner mean is genuinely local to the **actual short residue class** \(b\), not a replacement of the actual short distribution by a marginal. Since \(u\) and \(v\) are coprime, this restores the true double progression on multiplying the local indicators and summing over \(t\). With \(A_v(b)\) as before,
\[
 D_v(x)-B_v(x)=\sum_u\lambda(u,v)C_{u,v}(x)
      +U_v\left(A_v(b)-A_v/\phi(v)\right)
      +O(M/(RS)\,N^{o(1)}).
\]
For the additional local restoration, sum the removed \((t,u)>1\) pairs with reciprocal weight \(1/u\): for each actual fixed short \(t\), the sum over \(u\) sharing one of its boundedly many hard primes is \(O(N^{o(1)}/S)\). There are at most \(O(M/R)\) short labels in the fixed class \(b\), so the pointwise error is exactly of the displayed size. The other restorations are those already audited in Section 1. Hence Minkowski in the first Cauchy variance permits replacing the inner difference by the single local-centered sum. Indeed the common \(U_v\) term has squared norm at most \( (K/R)L^C\sum_v E(v)\), where \(E(v)\) is the genuine short reduced-residue BDH variance. This uses only \(K>R\), not \(K>QR\). Its contribution after first Cauchy is arbitrary-log small by \(R/M<1\) and the actual short SW estimate, as before. The pointwise error has the fixed power margin \(S^{-1}\).

Expand the remaining local-centered square. For coprime \(u_1,u_2\) and two original short variables \(t,t'\) in the same residue class \(b\) modulo \(v\), with their own denominator units, the periodic centered product on the original \(x\)-class is
\[
 1_{x=x_0\bmod v}
 \left(1_{x=c_1\bmod u_1}-1/u_1\right)
 \left(1_{x=c_2\bmod u_2}-1/u_2\right).
\]
Its Fourier coefficient modulo \(u_1u_2v\) is **exactly zero** if \(u_1\mid h\) or \(u_2\mid h\), including \(h=0\). Indeed CRT factors the sum over the \(u_1,u_2\) residue coordinates, and at any trivial coordinate the centered mean vanishes identically. If neither coordinate is trivial, the coefficient is precisely the ordinary double-congruence root phase: the subtracted constants contribute only to trivial coordinate frequencies. For composite \(u_i\), this removes the additive-trivial condition \(u_i\mid h\), not every frequency with a nontrivial gcd. Thus these vanishings are genuine algebraic cancellations, not an assumed estimate for an uncentered main.

All needed preliminary contact banks of this local-centered expansion still pay without \(QR<K\):

* For \(u_1,u_2\) sharing a prime \(>S\), the double actual congruence forces \(t=t'\) as before since \(vS>M\). A mixed actual-times-constant term is bounded using each genuine \(t,x,u_1,v\) row, of total \(N^{1+o(1)}\), at most \(O(Q/S)\) companion \(u_2\) labels sharing a hard prime, at most \(M/R\) short companions in the same \(v\)-class, and denominator \(1/u_2\ll1/Q\). The cost is \(O(NM/(RS)N^{o(1)})\). For constant-times-constant the same bound follows from \(RK\) outer points, \(Q^2/S\) shared pairs, \(O((M/R)^2)\) short pairs and \(1/Q^2\).
* When \(t=t'\), double actual rows cost \(N^{1+o(1)}\) by the genuine modulus divisor multiplicities; mixed terms have one true congruence and only the bounded companion reciprocal harmonic, and the constant-times-constant bank costs \(RK\cdot(M/R)=N\) times log powers. Thus the entire local-centered short diagonal is power-small in the final normalization since \(R<M\).
* For the cross \((u_2,t)>1\), the double actual term uses the improved raw \(v,p\)-class/divisor count of R27 supplementary. In the mixed term with actual \(u_1\)-congruence, the \(u_2\) constant labels sharing a prime with fixed \(t\) cost \(O(Q/S)\) as above. In the other mixed term with actual \(u_2\)-congruence, the \(t\) companion belongs to a fixed class modulo \(v\) and shares a hard prime \(p\mid u_2\) with \(p\nmid v\), so its count is \(O(M/(RS)+1)\); summing its other reciprocal \(u_1\) weights costs only log powers. The resulting \(N^{1+o(1)}(M/(RS)+1)\) is power-small in normalized variance by \(S^{-1}+R/M\). For constant-times-constant the same count and its ordinary companion count \(M/R\), summed over outer \(RK\) points, give the identical scale. Unit restrictions are kept exact on the actual double-congruence rows. Thus the deletion needed to obtain the existing reciprocal phase is legitimate for the entire centered product.

We are left with distinct short labels, coprime split \(u\)-pairs, and nontrivial frequencies in both \(u\) coordinates. On this bank the same genuine CRT reciprocity phases of the preceding notes apply. In particular, when the \(u_i\)'s are literal primes, \(h/u_1\) is never an integer on either original Poisson slot. The rational equality \(h_1/u_1=h_2/u_1'\) in the second Cauchy square then forces \(u_1=u_1'\), \(h_1=h_2\), **even if the global frequency scale exceeds \(Q\)**: distinct prime denominators would otherwise force divisibility by the first prime, which was removed exactly by the local center.

## 4. What remains at the zero-frequency collision

The last exact cancellation does not remove a true repeated nontrivial reciprocal frequency. There are still \(O(QH)\) equal labels \(u_1=u_1',h_1=h_2\) at the double-congruence frequency scale \(H=Q^2R/K\); these are not the earlier trivial \(h\) multiples nor the raw short diagonal. In the old direct-Weil second-Cauchy expansion this bank contributes at most \(S_0^2\ll H M^4Q^3\), leading after both square roots and Poisson cancellation to the normalized bound \((QR/K)^{1/4}\). It still needs a genuinely new estimate when \(QR\ge K\). In particular the exact conditional center, or the reciprocal one-congruence comparison of Section 2, is not by itself a way to extend the entire dispersion theorem into this range. The mixed fourth-energy argument has its own analogous repeated-frequency and rational-energy limits. No new mean-zero premise for the remaining true collision has been inserted.

These reductions isolate the arithmetic obstacle more sharply than the original ordinary endpoint count, for actual fixed \(N\), and do not imply a general Goldbach proof.


## A concrete .547 far slab where only the repeated-frequency bound blocks this calculation

This is an obstacle-localization example, not a signed theorem. Take the original actual short hard coefficient (floor .08) and a genuine long literal prime coefficient, as in the far-source note. Use literal prime first modulus labels and a genuine second grouped label with the strict dyads
\[
 q\in[.08099,.08101],\qquad
 r\in[.46599,.46601],\qquad
 m\in[.46609,.46611].
\]
The total selected modulus exponent is \([.54698,.54702]\), beyond the common \(6/11\) ceiling of the existing complete bounds. Here \(m-r\ge.00008\), \(R<M<K\), \(q+r+m-1\in[.01307,.01313]\) (so \(QR>K\) genuinely), \(H=N^{\delta_H+o(1)}\) with \(\delta_H\in[.09406,.09414]\), and \(H>Q\). The hard prime \(u\)-factor still strictly exceeds .08 in angle. The local-centered derivation above pays the ordinary centered/endpoint terms and all preliminary contacts with fixed slack; the alternative \(J_2\) bound is also power-small here.

Use the direct nonzero-\(\Delta\) completion argument of the far-source proof. The \(h\) frequencies need not be units, since the actual Weil bound retains \((\Delta,a u_2)^{1/2}\) and the average divisor estimate applies unchanged (\(|\Delta|\ll HQ\ll MQ\)). The additional local Poisson masks \(u_i\nmid h\) are fixed-label restrictions. For \(\Delta\ne0\), the relative bound is power-small, since its inner squared exponent is
\[
 \tfrac12r+\tfrac54m+\tfrac94q-1\le -.002085
\]
by direct monotone endpoint substitution, giving normalized exponent at most \(-.0010425\). The other fixed-angle and radial unit hypotheses of the far direct completion are unchanged. At \(\Delta=0\), literal primality and the exact eliminated trivial modes force the same label and same frequency, leaving \(O(QH)\) genuine repeated terms. The existing normalized upper bound for that bank is \((QR/K)^{1/4}=N^{[.0032675,.0032825]+o(1)}\), which is insufficient.

Thus on this concrete actual convolution/modulus slab, it is possible to reduce precisely to the repeated reciprocal-frequency bank of the second-Cauchy argument: the formerly problematic ordinary \(J_2\) endpoint and the nonzero-\(\Delta\) completion are no longer obstacles. We have **not** shown that the remaining diagonal upper bound is attained by actual arithmetic or that it can be saved. A new bound for this true frequency bank (or a different first/second Cauchy structure) is still necessary before claiming any signed comparison on the .547 slab.
