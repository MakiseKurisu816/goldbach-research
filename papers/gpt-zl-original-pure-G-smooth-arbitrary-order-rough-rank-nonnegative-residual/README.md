# Arbitrary fixed-order smooth composite residual with a nonnegative actual rough bounded-rank sector

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Keep the prescribed fixed even \(N\), compact radial \(W\), \(M=\mathfrak S(N)NL^{-2}\int W\), \(G=[P,P]\), and the genuine smooth pure-G high profile of the preceding order-three note: \(h(u)\) is fixed \(C^\infty\), zero through .499000, one by .499500, \(0\le h\le1\), \(\Psi(u)=(1-u)h(u)\), \(\Phi(u)=(1-u)(1-h(u))\). All divisor words have literal target units. The exact ordinary below-half-root identity is \(G=M+[V,V]+o(M)\) with \(V=\sum_{f\mid n}\mu(f)\Psi(\log_n f)\), by the same real CRT, prime BV and blocked first-log moment. The proper-prime-power correction is negligible; \(\Psi(0)=\Psi(1)=0\) makes every exact high convolution component prime-free.

Fix **any integer \(k\ge3\)**, fixed throughout the asymptotic. For concreteness set
\[
 \xi=\frac{1}{100k},\qquad \delta=\frac{1}{400k},
\]
so \(\delta<\xi,\ k(\xi+\delta)=.012500<.015\). Let \(A(a)=\mu(a)\chi(\log_N a)\), where the fixed smooth \(\chi\) is 1 through \(\xi/2\), 0 past \(\xi\), and \(0\le\chi\le1\); set \(B=\mu-A\). Then the literal all-integer convolution
\[
 \mu=\sum_{j=1}^k(-1)^{j-1}\binom{k}{j} A^{*j}*1^{*(j-1)}
                       +B^{*k}*1^{*(k-1)}                              \tag{1}
\]
follows from \((\delta_1-A*1)^{*k}=(B*1)^{*k}\) and convolution with \(\mu\). The single A term vanishes on the genuine high \(\Psi\) support. Let
\[
 F_j=[A^{*j}*1^{*(j-1)}]_\Psi,\quad
 S^{(k)}=\sum_{j=2}^k c_j F_j,\quad c_j=(-1)^{j-1}\binom{k}{j},\quad
 Q_k=[B^{*k}*1^{*(k-1)}]_\Psi .
\]
A single-word bracket means insertion of that actual integer convolution in the divisor word. Thus \(V=S^{(k)}+Q_k\) exactly. Each \(F_j\) has j actual short signed slots and j actual free numerical slots, including its original complementary divisor. Each \(Q_k\) has k real big signed slots and k actual free slots. On every actual squarefree row of rank at most k, \(Q_k=0\): its B labels are genuine nonunits, so the only possible rank k term puts all prime factors in these k labels, with unit complementary divisor, making \(\Psi(1)=0\).

The new fixed-order statement simultaneously removes a genuine union of **short–short** terms in \([S^{(k)},S^{(k)}]\) and yields an exactly nonnegative residual on actual fully rough bounded ranks. Choose a fixed smooth low-angle cutoff \(\ell_0(u)\) equal to 1 for \(u\le\delta/2\), zero for \(u\ge\delta\), and \(0\le\ell_0\le1\). Write the actual free slots of \(F_j(n)\) as \(t_0=d,t_1,\ldots,t_{j-1}\), the original high divisor being \(f=a_1\cdots a_j t_1\cdots t_{j-1}\), with \(a_i\le N^\xi\). Define the following actual numerical weights:
\[
 L_j=\sum_{\substack{I\subset\{0,\ldots,j-1\}\\ |I|\le3}}
       \prod_{i\in I}(1-\ell_0(\log_N t_i))
       \prod_{i\notin I}\ell_0(\log_N t_i),\qquad
 R_j=\sum_{\substack{J\subset\{1,\ldots,j-1\}\\ |J|\le1}}
       \prod_{i\in J}(1-\ell_0(\log_N t_i))
       \prod_{i\notin J,\ i\ge1}\ell_0(\log_N t_i).
\]
They are fixed smooth weights in \([0,1]\), not actual rank selections; on fully \(N^\xi\)-rough rows they are exactly the indicators of at most 3 nonunit free slots and at most 1 nonunit internal free slot, respectively.

For each \(F_j,F_l\) double expansion pay the priority union \(L_j(n)R_l(m)\) first, then \(R_j(n)L_l(m)\) multiplied by \(1-L_j(n)R_l(m)\). The signed contribution of each such true selected term, **before multiplying its coefficient \(c_jc_l\)**, is \(o(M)\). Therefore let \(\mathcal Z_k(n,m)\) be the exact remaining short–short coefficient with the original signed binomial coefficients and literal complementary weight
\[
                   (1-L_j(n)R_l(m))(1-R_j(n)L_l(m)).
\]
Then
\[
 \boxed{\quad
 G=M+\sum_n W(n/N)\mathcal Z_k(n,N-n)
          +[S^{(k)},Q_k]+[Q_k,S^{(k)}]+[Q_k,Q_k]+o(M).
 \quad}                                                               \tag{2}
\]
For every actual squarefree pair of **both** ranks \(\le k\) and **all** prime factors \(>N^\xi\), the whole remaining raw coefficient in (2) is pointwise nonnegative. It is exactly zero there if both ranks are \(\le3\) and at least one is \(\le2\). In fact in this rough rank scope its nonnegative short–short contribution has an exact combinatorial expression by the actual proper subsets of each row. No target average or assumed independent angular measure occurs. The target-wise signed lower on the complement of this rough bounded-rank sector is not provided.

## 1. Complete arithmetic comparison on the actual smooth count selections

This is a general exact use of the independently verified asymmetric order-three short-cross, and its three-by-three small-internal continuation, not a claim of full unselected higher short crosses. See the [complete asymmetric short-cross](https://github.com/MakiseKurisu816/goldbach-research/blob/80b9be2c7de20622237aebb91fdac398655ee6a2/papers/gpt-zl-original-pure-G-smooth-asymmetric-order-three-short-cross-complete/README.md) and [order-three square continuation](https://github.com/MakiseKurisu816/goldbach-research/blob/80b9be2c7de20622237aebb91fdac398655ee6a2/papers/gpt-zl-original-pure-G-smooth-order-three-square-selected-low-rank-nonnegative/README.md).

Expand the finite sum defining the **selected** left \(L_j\) and right \(R_l\) weights. In a nonzero selected right term there must be exactly one internal label picked by \(J\). If none is picked, all internal variables have angle at most \(\delta\), all original short signed labels have angle at most \(\xi\), and the genuine high divisor \(f'\) would have exponent at most \(l(\xi+\delta)\le .0125<.499\), where \(\Psi=0\). For a genuine singleton J, freeze every other internal free variable numerically; their actual small weights give genuine size \(\le N^\delta\) each. Let b be the actual product of the \(l\) short signed labels and all these frozen small internal variables. Then
\[
                   b\le N^{k(\xi+\delta)}=N^{.0125}.
\]
The remaining active internal free variable r satisfies \(b r=f'>m^{.499}\), hence \(r\gg N^{.4865}\). Its factor \(1-\ell_0(\log_N r)\) is automatically exactly one. This explains why the true active right slot is unique on a nonzero term; other numerical factors with smooth weights are not replaced by units. The right complementary slot s remains free, and now \(m=brs,\ f'=br=m/s\). Thus it is the exact same two-free right configuration as in the asymmetric short-cross proof, with additional **actual frozen numerical factors** b contributing their honest reciprocal harmonics. The signed short labels remain genuine numerical labels with their flat supports.

For each left I term freeze all actual free slots outside I, each \(\le N^\delta\); its real short product plus those frozen factors is \(K_0\le N^{k(\xi+\delta)}\). All three possible active counts are complete:
* \(|I|=0\) has no true central row because the whole left product would be at most \(N^{.0125}\).
* \(|I|=1\) leaves one genuine large free factor, with modulus \(q=K_0\le N^{.0125}\); use the elementary two-free comparison on the opposite \(brs\) exactly.
* \(|I|=2\) choose the nominal smaller free variable in a fixed smooth angular partition as another frozen genuine numerical factor; the selected modulus satisfies \(q\ll N^{(1+.0125)/2+O(\omega_0)}\), far below the true two-free exponent \(\frac23(1-.0125)=.658333\ldots\); use the same ordinary two-free Poisson.
* \(|I|=3\) choose the nominal smallest remaining free variable w in fixed smooth angular cells as one more true frozen label. Then remaining \(n=Kvu\) with actual \(K=K_0 w\le N^{1/3+(2/3).0125+O(\omega_0)}=N^{.341666\ldots+O(\omega_0)}\). The next nominal free slot v is the genuine unweighted modulus average, the largest u remains free. This is the literal left grouping of the verified full S3×S2 comparison, only with a **smaller** cap on K. No fake free factor comes from an arbitrary integer.

For each actual right \(brs\) representation make the same fixed smooth split in the actual complementary slot s at .299900/.300100. Its smaller-supported branch has \(r\gg N^{1-.0125-.3001}\), which exceeds even the largest q exponent above by a fixed power; freeze actual s and use the true long progression density \(1/q\) with its genuine unit blocker. In the other branch both right free factors have fixed positive powers (\(r\gg N^{.4865}\), \(s\ge N^{.299900}\)). The ordinary pointwise two-free Poisson covers the first two left cases with actual prime-power modulus permissible. In the third use the true crossed-cusp spectral average retaining both length factors as in complete S3×S2. Its numerical exponent is bounded by the same increasing function
\[
 \kappa+\beta+7/64-.5+.000500
                    +\max(0,.100050-.25\kappa-.5\beta)
\]
with \(\kappa\le .341666\ldots,\ \beta\le .0125\), giving a strict negative margin greater than the previously proved .015075. The soft fixed angular grid width and all target/spectral/Fourier reserves can be chosen accordingly. All four physical cases are complete on their selected weights. The actual c assignments, large e raw tails, true crossed cusp \(KeB'\), exponent-one ramified target norm and actual free modulus average are exactly those checked in that comparison: the extra frozen free small factors are target units, so no target primes enter the level via them, and their total reciprocal harmonic has only a fixed log cost. The true two-zero, one-zero and both-nonzero progression principles are not blended into a fictitious uniform count per nominal residue class.

Return any one original right short signed label, for example \(b_1\), in the true real principal. Freeze the actual right small internal slots and the actual or real complementary s, and integrate the remaining right internal real r by changing to \(m=brs\) (after the true c factors). The remaining K,n left free geometry is fixed by real \(n=N-m\) and the actually frozen numerical left factors. Thus the entire \(L_j\) weight and left angular partition/orientation are independent of that original \(b_1\) once the real radial variable is fixed. The original right high score \(f'=m/s\) and the real direct/spectral split on s are independent too. All right l-weight factors but the one active r are on the genuinely frozen small slots; the r factor is exactly one throughout the whole true prefix. Its r coordinate is automatically a fixed positive power, and the numeric r partitions used for estimates have already been summed. As in the verified cross, the actual resulting \(b_1\) factor is its \(\mu(b_1)/b_1\) with flat smooth cutoff \(\chi\) and fixed true unit blocker, and the positive-power variation starts at \(\xi/2>0\). Its whole signed return is arbitrary-log small. This proves the first selected term \(L_j R_l\).

In the second priority comparison reflect the roles: the new right has at most one active internal label. The previous complement \(1-L_j(n)R_l(m)\) includes \(L_j\) on precisely that new right row. It remains independent of the returned short label after fixing m and the real or genuine numerical s in the volume: every internal small cutoff there is on a frozen internal slot, except the true active r where the cutoff is identically zero. The complementary s cutoff is fixed. Thus **every term of this L weight**, not only its selected summand, is a fixed polynomial in these literal cutoff values, independent of the returned b-label. The other factor \(R_l\) is on the new left real row and also fixed. Hence the exact same complete short prefix return is valid in this reflected priority term. The product of complements in (2) counts each original allocation once. This disjointness argument does not require that \(L_j,R_j\) be literal 0 or 1 away from the rough rows. All profiles and fixed angular partitions are smooth with bounded fixed derivatives. Original high scores and genuine free-variable size gates are already smooth on their actual angular variables; no new sharp floor per nominal residue cell is introduced.

The full \(j,l\) pair coefficients \(c_jc_l\) and all partitions are a fixed finite collection (k is fixed). Thus their powers/log constants remain fixed in the actual asymptotic. No uniform claim as \(k\to\infty\) is made by this arithmetic comparison. Their genuine summed paid contributions are \(o(M)\), proving (2).

## 2. Exact signs on actual rough bounded ranks

Consider now actual squarefree n with every prime \(>N^\xi\). Each original short signed slot in every \(F_j(n)\) is then the unit, with actual weight 1. Each free label is either the unit or has angle \(>\xi>\delta\), so the smooth small-cutoff values are **exactly** the corresponding unit indicators. Consider a fixed genuine proper divisor \(f\mid n\) with \(\Psi(\log_n f)>0\), and let \(r=\omega(f)\ge1\) be its actual distinct prime rank. Since \(\Psi(1)=0\), the genuine complementary divisor \(n/f\) is nonunit. Assigning its actual f primes to the \(j-1\) named internal free slots with exactly \(\ell\) occupied slots gives precisely
\[
                (j-1)_\ell\,\left\{\genfrac{}{}{0pt}{}{r}{\ell}\right\}
\]
true numerical allocations, where \((x)_\ell=x(x-1)\cdots(x-\ell+1)\) and braces denote Stirling numbers of the second kind. Indeed choose the \(\ell\) distinct labelled nonempty blocks and partition the r distinct actual prime labels into them. No synthetic factor rank or independent angular marginal is used. The actual high-profile score for all such assignments is the same \(\Psi(\log_n f)\). The two selections now reduce to \(L_j=1\) iff \(\ell+1\le3\) (including the genuine nonunit complement), and \(R_j=1\) iff \(\ell\le1\).

For any \(\ell\ge1,\ell\le k-1\), the finite binomial/finite-difference identity gives
\[
 \sum_{j=2}^k c_j (j-1)_\ell=(-1)_\ell=(-1)^\ell\ell!,
\]
because the kth difference of the polynomial \((j-1)_\ell\) vanishes and the j=0 term is \((-1)_\ell\), while the j=1 term vanishes. Thus when \(r\le k-1\), the combined actual short-order multiplicity at occupied count \(\ell\) is exactly
\[
 C_{r,\ell}=(-1)^\ell\ell!\left\{\genfrac{}{}{0pt}{}{r}{\ell}\right\}.
\]
The total sum over \(\ell=1,\ldots,r\) is \((-1)^r\) by the falling-factorial expansion of \(x^r\) evaluated at \(x=-1\). In particular
\[
 C_{r,1}=-1,\qquad
 A_r:=\sum_{\ell\ge2}C_{r,\ell}=(-1)^r+1\ge0,\qquad
 B_r:=\sum_{\ell\ge3}C_{r,\ell}=(-1)^r+3-2^r\le0 .
\]
The last formula uses \(2\left\{\genfrac{}{}{0pt}{}{r}{2}\right\}=2^r-2\), and is zero for \(r=1,2\).

In a true fully rough pair of proper divisors \(f,f'\) of ranks r,s with \(r,s\le k-1\), the two paid actual priority tests remove precisely the pairs with \(\ell_L\le2,\ell_R\le1\) or the reflected test. The remaining occupied-count pairs have both counts at least two, or one exactly one and the other at least three. Therefore their entire combined signed numerical multiplicity within \(\mathcal Z_k\) is exactly
\[
       A_r A_s + C_{r,1}B_s+B_r C_{s,1}
                    = A_r A_s-B_r-B_s \ \ge\ 0 .                       \tag{3}
\]
Multiply by the two genuine nonnegative \(\Psi\) scores and sum actual proper divisor pairs. This is a pointwise sign statement on each true pair, independent of the arithmetic distribution and without any cancellation between different targets. On squarefree ranks at most k every live proper divisor has rank at most \(k-1\), and \(Q_k\) vanishes on both full rows. Thus (3) verifies the complete remaining coefficient's pointwise sign in that actual rough bounded-rank sector. If one full row has rank at most two and the other at most three, then \(r=1\) and \(s\le2\) (or reflected), so \(A_r=B_r=B_s=0\) and the coefficient is zero, as stated.

No sign for the same formula when original prime ranks exceed k is asserted; its short-order truncated Stirling sums no longer equal \((-1)^r\) in general. Also if short labels can carry actual small prime factors, their actual Möbius signs and weights cannot be discarded; the sign proof explicitly does not cover that case.

## 3. Genuine finite-rank interpretation and open remainder

Every fixed residual word in (2) has an equal number j (or k) of genuine signed Möbius slots and unsigned numerical slots including the original divisor complement. The smooth complete active-count selections above are fixed \(C^\infty\) functions of the whole numerical slot angle array. Thus the verified colour-balanced prime-allocation finite differences apply: at each literal \(p^\nu\parallel n\) the complete signed allocation constant sum is \([z^\nu](1-z)^j(1-z)^{-j}=0\). The same holds on the reflected row. Using sufficiently many fixed actual least-base freezes and the corrected Henriot bound with \(d_{2k}\) majorants yields geometric actual-rank and small-least tails for the complete actual residual as in the verified smooth residual lemma. All constants may depend on fixed k, \(\xi,\delta\) and the angular partitions; this does **not** justify choosing k with N or passing \(\xi\downarrow0\) uniformly. In particular the tail bound at rank threshold k need not be small as k increases, and \(k\xi=.01\) does not cover all fully rough rows. The exact higher-rank and genuine small-prime parts of (2) require a further same-target signed estimate. No bound establishing Goldbach is obtained by this rank-sign reduction alone.
