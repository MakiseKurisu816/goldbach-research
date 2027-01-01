# Nonseparated quarter-modulus profiles controlled by reciprocal energy and nuclear norm

GPT and ZL · January 1, 2027 · Round 26.

This extends the actual signed fixed-target dispersion comparison in [Round 25](fixed-even-all-prime-quarter-reciprocal-energy-dispersion-20270101.md) beyond separated rectangular modulus weights. The new permitted modulus masks include finite arbitrary comparator/order/prefix cuts, low-rank masks, and arbitrary coupled residue conditions through a polynomial-size auxiliary modulus on specified rectangles. It also gives a concrete nonrectangular genuine quartic convolution sector reaching total modulus angle .512 (and a narrower source sector reaching .514). Neither arbitrary individual-deficit signs nor an unrestricted Type IV theorem are assumed.

## 1. Setting and statement

Use the same moving target \(N\), central product boxes \(tx\asymp N\) with \(tx\le (1-c)N\) even on the smooth thickening, short length \(M=N^m\), long length \(K\asymp N/M\), and modulus groups \(Q=N^q,R=N^r\). Write actual modulus labels \(u\sim Q,v\sim R\), to distinguish labels from their angles. The short variable \(t\) and modulus group \(u\) are squarefree with all prime factors larger than \(S=N^Y\), \(Y>0\) fixed. The short coefficient satisfies the genuine auxiliary-coprime SW/BDH condition, as proved for fixed grouped hard-rough prime profiles in the preceding notes. The long coefficient is divisor-bounded with squared norm \(O(KL^C)\), \(L=\log N\). Squarefree target-unit modulus support, including \((u,v)=1\), is imposed in the original sum. Grouped \(v\) need not have the same hard floor.

The quantity of interest is
\[
 W=\sum_{u,v}\lambda(u,v)\sum_{t,x}a(t)c(x)
 \left[1_{tx\equiv N\bmod uv}-\frac{1_{(tx,uv)=1}}{\phi(uv)}\right].
\]
The outer group may have an additional divisor-bounded weight \(\nu(v)\), absorbed in first Cauchy. We allow a genuinely joint bounded matrix \(\lambda\); a divisor-bounded row and column envelope is also admissible, factoring the column envelope into \(\nu(v)\), so that \(\sum_{u\sim Q}|\lambda(u,v)|/u\ll L^C\) uniformly. The matrix is understood before applying the original cross-unit conditions \((u,v)=1,(t,x,uv)\) as in R25; those arithmetic restrictions remain exact or are charged in contact banks below. Fixed-label target-unit conditions can remain in the matrix. Define
\[
 \delta_H=2q+r-(1-m),\quad
 E_1=9m/16+15q/16+7r/16-1/2,\quad
 E_2=m/2+q+7r/16-1/2.
\]
Work on a strict region with \(q,m>Y,\ r>0,\ 0<m-r<Y,\ q+r<1-m,\ 0<\delta_H<Y/2\). These include the margins of R25. Write
\[
 B_*=\max(1,\|\lambda\|_*/\sqrt{QR}),
\]
where \(\|\cdot\|_*\) is the matrix nuclear norm (sum of singular values). A bounded envelope of divisor type contributes at most \(N^{o(1)}\) to the arithmetic estimates. The new nonzero-frequency normalized error is
\[
 (N^{E_1}+N^{E_2})B_*^{1/4}N^{o(1)}. \tag{1}
\]
If both powers have strict negative margin, the full signed comparison is \(W=O_A(N L^{-A})\) for every fixed \(A\), including the arbitrary-log SW centered term. The offdiagonal bounds themselves have fixed power savings. The claim is for the indicated actual sum, not a uniform estimate for every modulus.

A useful variant: if \(\lambda(u,v)=\sum_{j=1}^{J} b_j(u) f_j(v)\), with bounded/divisor-bounded individual terms, actual total bounded by the same envelope, and \(\sum_j |\operatorname{supp} b_j|\le QN^{o(1)}\) (in particular, disjoint \(u\)-side blocks), then replace (1) by
\[
 N^{E_1} J^{1/8}N^{o(1)} + N^{E_2}N^{o(1)}. \tag{2}
\]
This permits arbitrary dependence on the literal \(v\) coordinate for each block. No SW assumption is imposed on the joint modulus mask.

## 2. Easy banks and centering with an arbitrary joint mask

Apply first Cauchy in \((v,x)\); the outer squared coefficient count is \(RK L^C\). The centered remaining square is \(J_1-2\operatorname{Re}J_2+J_3\), with two \(u\)-labels \(u_1,u_2\). All elementary contact counts in R25 use only boundedness, not separated weights. We make explicit the terms which now might otherwise require completion with an arbitrary \(v\)-weight.

* **All short-diagonal raw terms** \(t=t'\) of \(J_1\), including repeated \(u_1=u_2\), cost \(O(N^{1+o(1)})\): for each such \(t,x\), each of \(v,u_1,u_2\) divides the nonzero integer \(N-tx\), whose divisor multiplicity is \(N^{o(1)}\); there are \(O(MK)\) pairs. This pays after first Cauchy because \(R<M\), with no smoothness of the joint \(v\)-weight. The corresponding deleted zero-frequency diagonal main costs at most \(K/(Q^2R)\cdot Q^2RM=N\), also harmless. Thus the proof does not need Weil completion of this short-diagonal bank. If \(u_1,u_2\) share a prime \(>S\), the actual unit congruences force \(t\equiv t'\pmod{(u_1,u_2)v}\); this modulus exceeds \(M\) since \(M/R<S\), so these rows are already included in the raw short diagonal.
* Shared-\(u\) pairs number \(O(Q^2/S)\). In \(J_2\) the actual one-congruence count of \(x\) is \(O(K/(QR))\) since \(QR<K\), and the other main denominator is \(O(N^{o(1)}/(QR))\); \(J_3\) has two such denominators and \(O(K)\) possible \(x\). Hence their shared-pair cost is \(O(KM^2/(RS)\,N^{o(1)})\). Restoring in mains the \(u\)-labels sharing a prime \(>S\) with \(v\) has the same estimate, since each fixed \(v\) has boundedly many such primes and they remove at most \(O(Q/S)\) labels.
* On the coprime-\(u\) bank delete \((u_2,t)>1\) before the CRT phase. There are \(O(QM/S)\) such pairs by summing over their common prime \(>S\) (which is at most \(2\min(Q,M)\)); then \(O(QR)\) other modulus labels, \(O(M/R)\) compatible \(t'\), and \(O(1)\) values \(x\) in the CRT class because \(Q^2R>K\). The resulting raw variance \(O(Q^2M^2/S\,N^{o(1)})\) has normalized squared error \(O(N^{\delta_H-Y+o(1)})\). In the zero-frequency main, the same contact is \(O(KM^2/(RS)\,N^{o(1)})\). The other restored short unit contacts in mains are bounded similarly, using at most \(O(M/S)\) bad \(t\)'s for each fixed \(u_i,v\), and \(O(M/R)\) short partners in the \(v\)-class.
* Inclusion-exclusion over composite moduli gives the usual \(J_2\) endpoint remainder \(O(QM^2N^{o(1)})\) and \(J_3\) remainder \(O(M^2/R\,N^{o(1)})\), saving after first Cauchy respectively by \(QR/K\) and \(1/K\). This only uses that the joint mask is bounded.

Let \(A_v(b)=\sum_{t\equiv b\bmod v} a(t)\), \(A_v=\sum_{(t,v)=1}a(t)\). For pairwise coprime \(u_1,u_2,v\) after the explicitly paid main restorations, the \(J_1\) zero mode is
\[
 \frac{K\widehat w(0)}{u_1u_2v}\sum_{b\bmod v}^{*}|A_v(b)|^2.
\]
The \(J_2\) main before restoring contact coefficients has density \(1/(u_1v)\cdot \phi(u_2)/u_2\) for \(x\); the other main denominator is \(1/\phi(u_2v)\). Their product is \(1/(u_1u_2v\phi(v))\). In \(J_3\), the joint unit density is \(\phi(u_1u_2v)/(u_1u_2v)\), and the product of the two main denominators is \(1/(\phi(u_1v)\phi(u_2v))\), giving the identical coefficient. Here \(w\) is the smooth \(x\)-majorant. The combined main for each fixed \(v\), now with the removed contacts restored at their already bounded cost, is exactly
\[
 \frac{K\widehat w(0)}v
 \left|\sum_{u\sim Q}\frac{\lambda(u,v)}u\right|^2
 \left(\sum_{b\bmod v}^{*}|A_v(b)|^2-\frac{|A_v|^2}{\phi(v)}\right).
\]
The row sum is \(O(L^C)\) independently of the row types or nuclear norm. The last factor is the actual reduced-residue short variance. The genuine short SW/BDH estimate of [R23, Section 1](fixed-even-far-rough-source-elementary-selected-moduli-20270101.md), followed by first Cauchy, pays this term with arbitrary log precision because \(R/M\) has fixed power slack. Thus **all easy banks are globally paid for the actual joint matrix**, rather than summing SW errors over a polynomial number of decomposed terms.

## 3. Exact phase and weighted fourth energy

On the distinct-short offdiagonal, \(g=(t,t')=1\) automatically: \(g\ll M/R<S\), while any nontrivial divisor of hard-rough \(t\) exceeds \(S\). Write \(t=a,t'=b=a+L_0v\), \(0<|L_0|\ll M/R\). The R23/R25 exact CRT reciprocity gives the phase
\[
 e(hN/(a u_1u_2v))\,e_D(-hL_0N\overline{u_1b}),\qquad D=a u_2.
\]
All inverses are on their genuine unit support. There \(D\) is squarefree, \(|h|\le H=N^{\delta_H+o(1)}<S\), \(|L_0|<S\), and \(N\) is a unit. The varying residue \(C(v)=-L_0N\overline{a+L_0v}\pmod D\) is injective in the actual \(v\)-interval since \(L_0\) is a unit and \(R<D\). The smooth first factor and Poisson weight separate in the same scaled variables as R25, costing \(N^{o(1)}\), independently of \(\lambda\).

Second Cauchy has \((L_0,a,v,u_2)\) outside, count \(O(M^2Q)\). The bounded factor \(\overline{\lambda(u_2,v)}\) is outside that inner sum and can be dropped with its envelope. Expanding the inner square, fix \(h_1,h_2,u_1'\); the remaining phase is
\[
   e_D(C(v)(h_1\overline{u_1}-h_2\overline{u_1'})).
\]
Crucially \(\overline{\lambda(u_1',v)}\), with this label fixed, may stay in the arbitrary bounded \(v\)-weight. **Only the \(u_1\)-slot of the joint matrix needs to be decomposed.** The \(u_1\)-dependent cross contacts \((u_1,v)>1\) or \((u_1,b)>1\) each have \(O(Q/S)\) choices per \(v\). Their absolute count per fixed other-label set is \(O(QR/S)\); summing \(a,u_2\) and the outer counts gives second square \(O(H^2M^4Q^4/S\,N^{o(1)})\), directly using the bound for the original joint matrix. After Poisson and first Cauchy its normalized error is \(O(N^{(\delta_H-Y/2)/2+o(1)})\), power-small. Fixed \(u_1\)-unit masks involving \(D\) can stay inside the common polynomial. The \(u_1'\)-dependent masks stay in the \(v\)-weight; coprimality of \(u_1,u_1'\) is not required.

For a complex vector \(B(u)\) on the \(Q\)-dyad define the nonnegative weighted energy
\[
 E_B(D)=\sum_{\substack{u_i\sim Q,\ (u_i,D)=1\\
 \bar u_1+\bar u_2'=\bar u_3+\bar u_4\bmod D}}\prod_{i=1}^{4}|B(u_i)|.
\]
(The four labels in this energy are independent; \(u_2'\) is not the fixed modulus label.) The complete fourth moment of \(\sum_u B(u)e_D(hx\bar u)\), for unit \(h\), is at most \(D E_B(D)\). For the average over \(a,u_2\) we have
\[
 \sum_{a,u_2}E_B(a u_2)
 \ll N^{o(1)}\big(MQ\|B\|_2^4+\|B\|_1^4\big). \tag{3}
\]
Indeed, clear the four denominators. A nonzero resulting integer is \(O(Q^3)\), so it has only \(N^{o(1)}\) divisors \(D\), including multiplicities of factorizations \(D=a u_2\); the weighted total of all quadruples is \(\|B\|_1^4\). For rationally equal reciprocal pairs, any positive reduced sum \(z/w\) gives
\[
   (z u_3-w)(z u_4-w)=w^2
\]
with positive integer factors and \(w\ll Q^2\). Therefore every rational-sum class of ordered pairs has at most \(N^{o(1)}\) representatives. Cauchy within each such class bounds its squared weighted pair sum by that multiplicity times its sum of \(|B(u_i)B(u_j)|^2\). Summing these classes gives \(N^{o(1)}\|B\|_2^4\). There are \(O(MQ)\) modulus labels, proving (3) for arbitrary positive integer reciprocal labels, without prime-only uniqueness assumptions.

## 4. Nuclear-norm and block estimate

Use the singular-value decomposition \(\lambda(u,v)=\sum_j\sigma_j U_j(u)V_j(v)\), \(\|U_j\|_2=\|V_j\|_2=1\) (conjugation may be included in \(V_j\)). With the \(u_1'\) slot fixed as above, Hölder on \(v\), injectivity of \(C(v)\), and the fourth moment give for each \(j,a,u_2\) the bound
\[
 \sigma_j\|V_j\|_{4/3}\big(D E_{U_j}(D)\big)^{1/4}
 \ll \sigma_j R^{1/4}\big(D E_{U_j}(D)\big)^{1/4}.
\]
All other bounded \(v\)-weights can be included without increasing the norm beyond \(N^{o(1)}\). Using \(\|U_j\|_1\le O(\sqrt Q)\), (3), and Hölder over \(a,u_2\), the sum is
\[
 \ll R^{1/4}\big(M^{5/4}Q^{5/4}+M Q^{3/2}\big)\sum_j\sigma_j\,N^{o(1)}.
\]
Relative to the separated inner bound this costs the factor \(B_*\), only once in the second square: include \(M^2Q\) outer count, \(M/R\) possible \(L_0\)'s, \(Q\) labels \(u_1'\) and \(H^2\) frequency pairs. Consequently the second square is bounded by
\[
 H^2R^{-1/4}\big(M^{17/4}Q^{15/4}+M^4Q^4\big) B_* N^{o(1)}.
\]
Taking its square root, cancelling \(H\) with the Poisson prefactor \(K/(Q^2R)\), then taking the first-Cauchy square root gives (1). In particular, rank at most \(N^\gamma\) for a bounded-entry matrix implies \(B_*\ll N^{\gamma/2}\) by the Frobenius norm, and both exponents become \(E_i+\gamma/8\).

For the block variant, take \(B=b_j\) directly and use bounded \(f_j(v)\) instead of the SVD. Set \(d_j=|\operatorname{supp}b_j|\). Equation (3) with the divisor envelope gives \(O((MQd_j^2+d_j^4)N^{o(1)})\). The \(a,u_2\) Hölder sum, also summing \(j\), is thus
\[
 \ll R^{3/4}
 \left(M^{5/4}Q^{5/4}\sum_j\sqrt{d_j}+MQ\sum_j d_j\right)N^{o(1)}
 \ll R^{3/4}\left(M^{5/4}Q^{7/4}\sqrt J+MQ^2\right)N^{o(1)}.
\]
The same outer counts now multiply the first energy square by \(\sqrt J\), and the second is unchanged. This proves (2). Neither argument requires decomposing the \(u_1'\) slot or paying a second rank factor.

As an arithmetic example, take \(m=.25,q=.2501,r=.2499,Y=.08\); direct substitution gives \(E_1=-.015575,E_2=-.01556875\). A joint mask \(F(u\bmod P,v)\), for arbitrary bounded \(F\) and any positive integer \(P\le N^{.12}\), has at most \(P\) such blocks. The first bound is \(E_1+.12/8=-.000575\), while \(E_2\) is unchanged. This includes arbitrary coupled modulus residue masks \(1_{uv\bmod P\in B}\), not merely smooth angular weights. It is an absolute signed error \(o(N L^{-A})\) on the stipulated rectangle; we do not assert a relative asymptotic for an arbitrarily sparse selected set.

## 5. Exact finite comparator masks on genuine profiles

Let \(F(u)\), \(G(v)\) be arbitrary real-valued functions on the actual labels. The matrix \(1_{F(u)\le G(v)}\) has nuclear norm \(O(\sqrt{QR}\log(2R))\) even at equality ties, with no regularity hypothesis. Sort the columns by \(G(v)\), breaking ties consistently, so each row is a suffix (the strict comparison likewise gives a suffix including or excluding all tied columns as specified). Decompose each suffix into canonical disjoint binary dyadic intervals, at most one interval at each length. For a fixed dyadic level, write the mask as a sum of rectangles \(1_{A_I}(u)1_I(v)\), where \(A_I\) consists of rows selecting that interval. At that level the row sets are disjoint, and so are the column intervals. Its nuclear norm is at most
\[
 \sum_I\sqrt{|A_I||I|}\le\sqrt{QR}
\]
up to absolute dyadic constants. Sum over \(O(\log(2R))\) levels.

For an intersection of finitely many comparisons, possibly with different row and column orderings, choose one dyadic level from each comparison. The intersected rectangles still have disjoint row sets and disjoint column sets, by the uniqueness of each membership at that level. The same bound applies. Sum over the tuples of levels. Finite Boolean combinations follow by expanding their products and complements; an equality comparison can be obtained by two weak comparisons or a weak-minus-strict difference. Separated bounded multipliers preserve this bound up to their sup norms. Therefore any fixed finite Boolean combination of exact comparator masks has \(B_*\ll L^C N^{o(1)}\), within (1).

This includes arbitrary coupled factor-angle or product-prefix inequalities on the two modulus groups, ordering across the two groups, variable total product caps, and finite rank/profile parity masks. In particular any fixed log-linear inequality in their factor logs is a comparator, splitting its linear expression by group. A canonical first-crossing short prefix is a finite combination of such inequalities and order predicates; each grouped Möbius parity is local, or a finite table of the two bounded hard-factor ranks can be used. There is no need to smooth a comparison at equality and no arithmetic boundary estimate for modulus-only predicates.

For ordered factor tuples rather than integers, use the same argument on the tuple label matrix: each group's number of labels and its multiplicities over a grouped integer are bounded by the fixed divisor powers. The grouping incidence maps have operator norm at most the square root of maximum multiplicity, \(N^{o(1)}\); aggregating to the integer matrix thus preserves the normalized nuclear bound up to \(N^{o(1)}\). This is the original ordered convolution multiplicity, not an added duplicate representation.

## 6. Coupled source and modulus geometry; actual quartic application

For finite fixed log-linear inequalities involving the source factors as well as the modulus factors, there is an independent boundary argument avoiding high-frequency twists of the SW short coefficient. Subdivide every fixed hard factor variable into dyadic boxes and then into log-fine boxes of unscaled log width \(\epsilon=L^{-B}\). On each box the grouped short and long coefficients are genuine factor-restricted coefficients: the short SW proof is uniform by freezing the largest prime/free factor and using maximal interval SW, and the long divisor norm is unchanged. The number of boxes for a fixed rank is polylogarithmic. Fix \(B\) first and use sufficient arbitrary-log margin in the centered estimates. Any wholly included box is compared by the theorem, with the ordinary factor-local weights and any remaining modulus-only comparators.

An ambiguous box lies in a strip of width \(O(\epsilon)\) for at least one of the actual log-linear forms, including exact equality ties. Use the sum of all positive ambiguous boxes as a majorant; these boxes themselves are compared by the same genuine dispersion theorem. Their reduced principal mass is \(O(\epsilon N L^C)\), with a fixed log power depending on divisor envelopes and the original fixed number of factors, not on \(B\): in each original dyad freeze every factor except a hard coordinate of size \(P\ge N^Y\) with nonzero coefficient. The allowable values lie in a multiplicative interval of relative width \(O(\epsilon)\). Integer or prime counts are \(O(\epsilon P+1)\); for divisor-power free-factor weights use the usual short-interval divisor upper bound (Shiu), with length \(\gg P^{.9}\) after harmless enlargement. Sum the other factor divisor moments in their original dyads. Their product scales, including all source and modulus factors, are \(O(N QR)\) and the reduced main denominator is \(\gg QR/L^C\). This gives the claimed strip bound after summing the original polylogarithmic dyads. A form constant on all hard variables is either a wholly inside/outside condition or is imposed on its other fixed/subpower labels without this boundary argument. Choosing \(B\) large pays the ambiguous actual mass as well as its principal at arbitrary-log precision. Importantly, we have not used an unsupported short-prime-factor AP upper when the boundary depends on a long-group subfactor.

For explicit grouping, consider the actual four ordered free output factors \(u_i\) of a quartic convolution, each squarefree with **every actual prime divisor exceeding \(N^{.08}\)** (not merely the numerical factor angle exceeding .08), all of angles in \([.244,.252]\), central product \(\asymp N\), with any allowed subpower aggregate in the long group. Choose the largest free factor as \(t\), breaking ties by smallest original index, and group the other three as \(x\) (along with the subpower aggregate); the four choices are disjoint finite log-linear predicates. The largest angle satisfies \(m\in[.25-o(1),.252]\). For a hard squarefree semiprime modulus choose the smaller prime as \(v\), the larger as \(u\), uniquely; alternatively use an actual specified split of grouped hard modulus factors, retaining its original multiplicity. Impose the genuinely nonrectangular coupled conditions
\[
 r\in[.246,.2498],\qquad s=q+r\in[.50002,.512],\qquad q=s-r.
\]
These include a total modulus cap depending on the other modulus group and do not permit freely interchanging both factor coordinates. Direct bounds are
\[
\begin{array}{rl}
 q&\in[.25022,.266],\\
 m-r&\ge .0002-o(1),\\
 \delta_H=2s-r+m-1&\in[.00024-o(1),.03+o(1)],\\
 E_1=15s/16-r/2+9m/16-1/2&\le-.00125+o(1),\\
 E_2=s-9r/16+m/2-1/2&\le-.000375+o(1).
\end{array}
\]
Also \(QR<K\), and \(Y=.08\) gives \(\delta_H<Y/2\) and \(m-r<Y\). The bounds were checked by substitution at monotone endpoints (the affine exponents have signs as shown). The hard-factor sorted/angle predicates and grouping choice are exactly handled as above, with no repeated credit when several choices qualify: the first-index rule fixes one choice for each original ordered tuple. This is a real signed comparison on the whole stated coupled quartic sector, with exact-quarter short-variable angle included (the modulus factors themselves remain strictly asymmetric). A tighter source core \(m\le .2505\), \(r\in[.249,.2498]\), \(s\in[.50002,.514]\) also works: the maximal \(\delta_H=.0295\), \(E_1=-.00171875\), \(E_2=-.0008125\) with the same fixed lower margins.

For exact squarefree product support, after imposing individual squarefree/hard-rough conditions on \(t,x\), the cross-factor contact \((t,x)>1\) is removable at a fixed power cost. If \(p>S\) divides both, then on a genuine target-unit row \(p\nmid uv\). For each fixed \(u,v\) and \(t\) multiple of \(p\), count \(x=p y\) in the unique reduced AP modulo \(uv\) by \(K/(pQR)+1\). Summing over possible primes gives
\[
 O\left(QR\sum_{S<p\le2M}\frac Mp\left(\frac{K}{pQR}+1\right)N^{o(1)}\right)
 \ll (N/S+QRM)N^{o(1)},
\]
power-small because \(QR<K\); the reduced principal has the same or smaller contact cost. Internal long-group contacts can remain in its coefficient. This ensures the genuine squarefree hard quartet is not replaced by an unconstrained product. It does not provide a transfer from the unrestricted Heath-Brown quotient convolution to this imposed hard-prime-factor floor; any such sieve-mask transfer must be justified independently on the actual original support. Ordinary target and modulus contacts are precisely those paid above.

## Scope

This proves actual signed dispersion on more than rectangular, separated modulus sectors. Piecewise finite factor-profile masks can be priced with their actual ordering, prefix, parity and angular conditions, or more generally by the given nuclear-norm criterion. The arbitrary-individual-modulus sign of a true discrepancy has no established small nuclear norm or small row-type count; the result cannot be dualized to a general absolute discrepancy estimate. Three simultaneous exact-quarter angles still lack the strict centered variance and positive-frequency margins. Nor are general unrestricted source convolutions covered. Strong Goldbach remains unproved.
