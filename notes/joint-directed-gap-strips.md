# The two directed gap strips, with the entire integer profile retained

We use the original two-argument strip of [WP](two-sided-profile-erasure.md) and [HP](high-gap-profile-sign.md). In contrast to an estimate on the first-argument prefix alone, the norm here also separates every actual prescribed cell and sign of the **other** argument. We do not claim uniformity over arbitrary refinements of the cells. Both directions are estimated separately.

## 1. Statements

Use the notation of [LA](low-strip-alternation.md) and [HX](maximal-sign-classes.md). In particular \(m+r=N\) with m in either strict half of \(J=[N/L^8,N-N/L^8]\), r in the other,
\[
 \sigma=\eta^{.9995},\quad \rho=\eta^{.9988},\quad
 Y=N^\sigma,\quad Z=N^\rho,\quad B=\sqrt N/L^A,\quad D=B/N^\delta,
 \quad A\ge10^6,\quad\delta=\eta^{.999}.
\]
Set \(\nu=\log_N,\ L=\log N,\ H=\mathfrak S(N)N/(2L^2)\). All estimates have the limit convention of LA. For columns on m and r in that order let brackets indicate the sum over this orientation. All rows in this note are restricted to \(P^-(mr)>Y\). Write \(R_Y(m)=\mu^2(m)1_{P^-m>Y}\), \(L_s(m)=1_{s(m)=s}\), with \(s(m)\) the complete squarefree product through **Z**, and \(M_X(m)=\sum_{d\mid m,d\le X}\mu(d)\). Include \(s=1\). On the appropriate strict half of r use the actual WP weight U restricted to these rows. Thus, putting \(V=R_Y M_B-P-S_B\), the weight is \(V_+\) on the left and V on the right, where P indicates primes and \(S_B\) the squarefree semiprimes with both factors above B. Take \(G_j\) to be each nonnegative sign magnitude of this weight separately on the original gap cells, **further split into** the soft part \(Y<P^-r\le N^{.012}\) and hard part \(P^-r>N^{.012}\). The symbol j includes these qualifications. A zero magnitude may be discarded. The signs are restored only when using the results. Put \(b_j=(L/N)\sum_rG_j(r)\).

Precisely, the gap is \(\gamma(r)=.5-\max_{d\mid r,\ \nu d\le .5}\nu d\). The coefficient \(C_j\) on m always includes \(R_Y(m)\). On the indicated cells it is the sum of \(\mu(d)\) over \(d\mid m,\ D<d\le B\) subject to these conditions:
* Through .048 use LA §1: no divisor in \([N^{a_j},N^{.099}]\), \(a_j=\sup I_j+10\theta,\ \theta=\eta^{.9}\) or \(\eta^{.99}\), with WP's actual intervals \(I_j\) of width at most \(\theta\).
* Above .048 through .098 use the same absence and additionally \(\neg\Xi(d)\). Above .098 through \(.1-\epsilon,\ \epsilon=\eta^{.6}\), the moving cells have \(t\le .1-\gamma<2t,\ t=2^i\epsilon\) with the original clipping. Use no divisor in \([N^{.1-t+10\theta},N^{.1-t/2}]\), and \(\neg\Xi(d)\).
* Above \(.1-\epsilon\) only the **right** rank-three column with value \(-2\) has a strip, requiring just \(\neg\Xi(d)\). All other terminal strips, in particular on the rank-five columns, are zero, without changing those columns in the product.

Here \(s_0=\eta^{.19},\ g_0=\eta^{.20}\) and
\(\Xi(d)=\mathcal P_{2s_0}(d)\lor\mathcal P_{s_0}^{>g_0}(d)\). The predicate \(\mathcal P_\lambda\) requires two coprime divisors above 1 of exponents u,v with \(v-u\ge\lambda,\ u+v\ge .1+\lambda,\ v+.6u\le .1-\lambda\). The superscript requires **all** their primes to exceed \(N^{g_0}\).

Then
\[
 \begin{split}
 &\sum_{s,j}\left|[L_s R_Y M_X,G_j]\right|/H
             \ll_{\rm ls}\eta^{.043}\qquad(X=B,D),\\
 &\sum_{s,j\ {\rm hard}}\left|[L_s C_j,G_j]\right|/H
             \ll_{\rm ls}\eta^{.043}.                                 \tag{1}
 \end{split}
\]
In the first line each X is fixed throughout its sum. The hard strip estimate is **not** smaller than a principal term of order \(\delta\); no hard sign follows.

For the full strips put \(\mathfrak b_j=b_j\) on soft cells and zero elsewhere, \(d_b(y)=\varrho(y/.099)\). Combining (1) with LA yields
\[
 \boxed{\displaystyle
 \sum_{s,j}\left|\frac{[L_s C_j,G_j]}H
       -1_{s=1}\,2\delta\,d_b''(.5)\mathfrak b_j\right|
                           \ll_{\rm ls}\eta^{.043}.}                 \tag{2}
\]
Thus the norm **without** its scalar subtraction is \(O_{\rm ls}(\eta^{.04251})\). Both results also hold with the extra minimum \(P^-r>Z\) on every \(G_j\), using those actual masses in (2). The soft statements separately have the much smaller errors in LA.

## 2. A joint norm on the hard prefixes

The first line of (1) on the soft part follows directly from SPf (*A maximal physical-prefix estimate on the small-least-prime column*) (1). Apply its proof at X to each \(G_j\); these are exactly the LA tests. All log-saving estimates here are at fixed \(\eta\); the number of positive-length gap cells has order \(O(\theta^{-1}+1+\log(1/\eta))\) for WP's fixed grid. Equivalently one can charge only the joint mass of the \(G_j\) to the absolute sieve errors and Dickman tails. The first-line error here is rapid.

On the **hard** part one must not simply sum the error in HX over the cells. Use arbitrary phases \(\zeta_{s,j}\) of modulus at most one. We give the simultaneous version of the proof using MP (*Actual moving prefixes and the entire one-scale prime payment*) and AH (*Reflected angular tests of bounded rank on the nonempty-label branch*).

1. The steps leading to MP (7), with \(G_j\) in place of G, have rapid or \(o_\eta(1)\) errors. Each \(G_j\) has at most 83 original prime inputs and a fixed list of coefficient vectors: gap membership is determined by all subset comparisons at the three relevant thresholds (the two ends and .5), and the signs and \(S_B\) are also fixed Boolean combinations. The lists are the same across the cells with only the thresholds changing. The preliminary \(1+L^{-300}\) prime boxes of AH and its low-conductor argument are uniform in those thresholds. The rank-one row, if included in a comparison, needs only prime intervals. Exceptional primes of N cost \(O(N^{1-.012}L)\) rows before fixed divisor powers. Summing the rapid errors over the polynomial number of j is harmless, as is summing \(o_\eta(1)\) at fixed parameters. The unit-conductor term MP (9) has rapid price because X is at least \(N^{.1}\). This gives for each j a dual multiplier \(F_{a,j}(b')\) on MP's band \(k=ab'\), where a is its **entire** part through Z, and \(b'\le B\). By MP (8)
\[
 \sup_{b'}|F_{a,j}(b')|+\operatorname{Var}_{b'}F_{a,j}
                           \ll J_a=(\rho/\sigma)3^{\omega(a)}.
\]
This is uniform in j; there is no sum over j in this estimate.

2. For the separated-discrepancy terms of MP §§4–5 one may work at fixed j. They have arbitrary log saving with constants and the internal auxiliary cutoff chosen at fixed parameters. Freeze the measured parent products in the original angular cells before using any smooth release. The list of the 184 possible elementary positions in AH §§2–3, and the independent order-24 opening in AH §4, do not depend on j. The thresholds of the finitely many gap cells can be included in the boundary test of AH at fixed parameters. The phases of \(F_{a,j}\) are separated on the unrestricted modulus part **after fixing j**, exactly as in HX §1. No dependence on an individual genuine prime remains in a smooth test. On the small-complement giant the varying coefficient on the actual giant interval is frozen by its \(J_a\) variation as in MP §5, independently on that cell. Its mesh price is \(o_\eta(1)\). On the three-position fold the original angular tests are on the measured parents only and do not involve the artificial list. The rough-sieve positive brackets have rapid total price with each bounded fixed power of \(1/\sigma\) in AH and the same \(J_a\) inside the absolute upper bounds. These steps need no uniform progression theorem over the angular thresholds.

3. What remains are the **power-of-\(\eta\)** losses. Here use the partition before any loss depending on the number of cells. Each original tuple, and each tuple of the opening with its ordered parents reconstructed, carries at most one nonzero j. All membership tests can use a common mesh, with half-open endpoint conventions, since boundary costs were paid already. The coefficient at any such tuple is bounded by the absolute envelope for one test. In particular:
   * For thin conductors on the unopened column, use \(\sum_j G_j(r)\ll1_{P^-r>N^{.012}}\) with an absolute constant, and the positive HC (7) of *One primitive conductor band for both prime terms and the hard triples*. For the two- and four-wall prices of AH §3 take absolute values at the tuple level. Their restrictions on elementary positions are independent of the cell index, and the angles of the original parents supply a disjoint partition, not additional choices of a tuple. Thus the exponents .8258 and .8268 apply once.
   * For the small complement \(\nu(k/p_*)\le10^5\kappa\), \(\kappa=\eta^{.9986}\), of the single giant \(p_*\), the genuine walls in AH §4 are also measured-position conditions. The LS removal there can be made for each j before any remaining power cost; the interval and variation tests at fixed complementary factors are unchanged. The remaining \(N^{.012}\)-rough integer has at most 83 primes. For each assignment to the opened positions, take the \(J_a\) bound for its unique cell, before discarding the angular tests. Thus the separate exponent .99175 before logarithmic losses in AH is unchanged.
   * In the two-wall calculation GW (*Two independent walls against one genuine large conductor prime*) the sum over the full residual c is at fixed measured tuple, a, and \(p_*\). The gap and sign of its reconstructed parents do **not** depend on c. The coefficient is therefore tested with just \(F_{a,j}(p_*c)\), the full moving interval and the same bound \(O(J_a)\) for its variation. No phase is chosen depending on c. This last point is necessary for the signed cancellation in GW §2; it would be wrong to take absolute values per c. After its reduction to the true maximal divisor count, the remaining estimates are positive, and the disjoint tuple and bounded assignment argument of AH §4 applies. The cost is still \(O_{\rm ls}((1+R)\eta^{.04394})\), \(R=\log^2(1/\eta)\).

The geometry of these alternatives is the same as in MP §§4–5: the auxiliary scale \(\chi=\rho R+(4\lceil R\rceil+4)\sigma=o(\kappa)\), and all choices of decompositions and wall conditions use the sizes of the moduli and of the opened positions, not j. This proves the first line of (1) on the hard part after optimizing all \(\zeta_{s,j}\) simultaneously.

## 3. Removing the actual covered part of a strip

For a hard cell with a strip, subtract from
\(R_Y(M_B-M_D)\) the following **disjoint** divisor sets:
* \(\mathcal A\): \(D<d\le B\) with a divisor in the cell's slot, when such a slot is in use;
* \(\mathcal B\): \(D<d\le B\), no such divisor, and \(\Xi(d)\), on cells above .048, taking the absence condition to be automatic for the terminal rank-three test.

For the full difference use §2, not a below-half progression estimate. In particular \(\rho>\delta\); a sieve through Z would not let one send all the genuine moduli from the prefix at D through an ordinary half-level estimate. Only the two **covered** sets use the following argument.

The tail \(s>N^{\rho R}\) costs rapid total normalized error. The proof of SPf §2 also has this bound for hard \(G_j\) by direct positive sieving: on real rows take a squarefree product f of label primes first crossing \(N^{\rho R}\), so \(f\le N^{\rho(R+1)}\), and sum over \(d\le B,\ P^-d>Y\) squarefree. For \(l=[f,d]\) coprime to N, \(\nu l\le .5+\rho(R+1)<.51\). Count multiples of l with m rough through Y and r rough through \(N^{.012}\), the latter relaxed to \(N^{.001}\), as in HC (7). This costs \(O(H/(\sigma l))\); primes of l above Y change the density by a bounded factor. For \((l,N)>1\) a common prime exceeds \(N^{.012}\) on the supporting rows; fixed divisor moments or the pointwise divisor bound suffice. Summing \(1/[f,d]\) with the Rankin insertion \(e^{-R}e^{\nu f/\rho}\) costs \(e^{-R}\sigma^{-O(1)}\), including shared primes. The actual cell envelope was bounded absolutely before this argument.

For the remaining labels write \(m=s q f,\ d=xq,\ x\mid s,\ P^-(q f)>Z\). This is the exact parametrization on the squarefree line. Discard repeated primes and common primes with N on that line first at \(o_\eta(H)\) cost as in HP §2. Use the grouped through-Z inequalities of SPf at f, with even orders \(K+2i,\ K=2\lceil R\rceil\). The progression modulus is
\[
                 v=s q c,\qquad c\le N^{(2K+6)\rho}.
\]
Here c divides f, not m alone. One can retain primes of s in the sieve on f, with the rate \(1/p\) for \(p\mid s\), exactly as in SPf (4). Primes of N are omitted in this sieve; any hit there forces a common prime on r and has negligible true cost. Keep \((sq,N)=1\). The prime part above Z determines q, and there are at most \(4^{1/\sigma}\) choices of \(s,x\) per v, determining c, even when \(s,c\) are not coprime. This multiplicity is charged only to the arbitrary-log-saving discrepancies. The contributing v satisfy
\[
 D<v\le BN^{\mathfrak d},\qquad
 \mathfrak d=\rho R+(2K+6)\rho=o(\theta).
\]
Thus every selected slot of \(xq\) is **still in v** even though the additional through-Z part can exceed the strip width.

Here are the exact progression checks. On \(\mathcal A\) use OS (*A single modulus slot selected by the actual opposite half-divisor gap*) §2 as in RC (*A signed transfer of the single-small term to a narrow strip of rough-by-rough divisors*) §2 and MT (*A moving full slot at the one-tenth boundary of the rough strip*) §2. For the true hard \(G_j\) the balanced subproduct is supplied by its gap, and the full slot exponent lies between a and b as specified in §1. With \(Q_2\) the slot, \(Q_1\) the remainder, \(v\) of scale \(x_0^{.5+\Delta}\) on the true r-product scale \(x_0=N^{1+o(1)}\), we have \(|\Delta|\le 2\mathfrak d\) eventually. With \(0<\varepsilon_M\le\theta\) small, the three [Maynard III 5.3](https://arxiv.org/pdf/2006.08250#page=9) tests are
\[
  3.5+7\Delta+5b+o(1)<4-10\varepsilon_M,\qquad
  .5+3\Delta+\varepsilon_M-a+o(1)<.5-\sup I_j,\qquad
  .5+a-\Delta-\varepsilon_M+o(1)>.5 .
\]
In the moving case use \(.1-t\) for the gap supremum and \(b=.1-t/2\), \(t\ge\epsilon\gg\theta\). The positive first slack is then \(2.5t-O(\theta)\); elsewhere it is \(.005-O(\theta)\). The two modulus factors need not be coprime for this estimate. The first residue N is independent of \(Q_2\)'s individual factor. The interval restrictions and extra minimum \(N^{.012}\) leave the true-prime Siegel–Walfisz argument of OS unchanged.

On \(\mathcal B\) choose the two coprime divisors witnessing \(\mathcal P_{s_0}\), which both alternatives in \(\Xi\) imply. In the proof of HG (*A two-divisor deletion on the actual high-gap strip*) §2 use the same measured-rank test and a single representation per v, with \(|\Delta|\le 2\mathfrak d=o(s_0)\) and \(\varepsilon_M\le s_0/1000\). The switch in exponents at \(.5-(u+v')/2\) for slot exponents \(u,v'\) retains the \(s_0/3\) overlap in 5.2–5.3. The three-free-slot branch of 5.4 still has remaining exponent below .1 while \(u+v'\ge .1+s_0\) and \(u+v'\le .125-1.5s_0\). The actual r has minimum above \(N^{.09}\) by the gap estimate of HG; either orientation and its sign selection are allowed as in WP §2. All added c factors can be kept on the unselected part. In both cases the margins are strict at fixed \(\eta\), and the chosen representation identifies its v.

The model for either piece, up to rapid error summed in the stated norm, is therefore
\[
   \frac{2e^{-\gamma_E} b_j}{\rho s}
          \sum_{x\mid s}\mu(x)
              \sum_{\substack{P^-q>Z\\ xq\text{ in that piece}}}
                                    \frac{\mu(q)}q .                 \tag{3}
\]
Indeed use the real multiplicative rates SPf (4), the same unit-tail corrections at the principal term as in HP §2, and
\(\sum_s\tau(s)/s\ll(\rho/\sigma)^2,\ \sum_{P^-q>Z,q\le B}\mu^2(q)/q\ll1/\rho,\ \sum_{j\ {\rm hard}} b_j=O(1)\).
They multiply the factorial saving of the grouped brackets, not the number of boxes.

## 4. Reciprocal sums and conclusion

The full shifted strip \(D<xq\le B\) in (3) without its other test has rapid signed reciprocal mass by SPf (5). Thus for \(\mathcal A\) subtract the no-slot sum from the full one. Through .048 that no-slot sum is the integral LA (6), now with \(\omega=\nu x\le\rho R\), so is \(O_{\rm ls}(\delta\rho)\) uniformly. Its total normalized price is \(O_{\rm ls}(\delta(\rho/\sigma)^2)\).

Above .048 use HP §§3–4 with the following changes only in the scalar, not in the true slot tests. The small reciprocal variable has lower roughness Z and the shift obeys \(\omega\le\rho R=o(\theta)\), hence \(\omega<s_0/12\). Only in (3), replace \(\Xi(xq)\) by the \(>g_0\) alternative on q as in HP: stripping all factors through \(N^{g_0}\) from a \(2s_0\) pair still leaves an \(s_0\) pair unless that small product on q exceeds \(N^{s_0/4}\). The latter reciprocal cost is \(O(\rho^{-1}\exp(-s_0/(4g_0)))\). Put \(h=g_0\) on fixed and terminal cells and \(h=\min(g_0,t/4)\) on moving ones. The factors of x all have exponent below h. The true absence in the scalar is tested at the **whole** exponent \(z=\omega+\nu f_0\), \(f_0\) the through-\(N^h\) part of q. Thus HP (6)–(7) apply: the convolution lifting the upper prime cutoff and the bounds for the angular density are unchanged; the unrestricted signed cumulative has integral \(O(\rho)\), and the upper end \(a-\omega>.04\) (model truncation \(a=.05\) for the terminal test) has rapid error. This gives the signed reciprocal bound
\[
                     O_{\rm ls}(\rho\delta(h^{-2}+h^{-1}g_0^{-2}))
\]
both for absence alone and for absence with the pair. In (3) sum using the actual \(O(t)\) moving-cell mass of MT (2), exactly as in HP §4. The resulting cost is
\[
  \ll_{\rm ls}(\rho/\sigma)^2\delta
  \{g_0^{-3}+\epsilon^{-1}+g_0^{-2}(1+\log(1/\eta))\}
                 \ll\eta^{.3976}.
\]
This proves the hard bound of (1) by subtraction. Terminal rank five needed no strip estimate.

For soft cells LA (2) at rank zero and (3) with \(K_1=1\) give the stated unit main term and error \(O_{\rm ls}(\delta\rho\sum_{\rm soft} b_j)+\text{rapid}\). By JR (*Joint elimination of the whole negative rough half and the split high-minimum divisors*) §2 at the roughness exponent \(\sigma\), the last b-mass is \(O_{\rm ls}(\sigma^{-1+\kappa_0})\), \(\kappa_0=.0430356660\ldots\); taking the extra minimum Z only decreases it. Since
\[
           .999-.9995(1-\kappa_0)=.0425141481\ldots ,
\]
the error is smaller than \(\eta^{.043}\) and the main term is \(O_{\rm ls}(\eta^{.04251})\). This gives (2).

## 5. Scope on the same product

On the orientation **m right, r left**, replace \(R_Y M_B(m)\) by \(V(m)+P(m)+S_B(m)\) in the first line of (1). The \(S_B\) term costs \(o_\eta(H)\) in the whole norm by HX §2, and P occurs only at label one. Thus the actual U product with a left-cell selection has the negative of the associated positive-part prime payment up to that stated error, now in the summed absolute norm on both indices. On the orientation **m left, r right**, use instead \(R_Y M_B(m)=V_+(m)-V_-(m)+P(m)+S_B(m)\); the left negative magnitude \(V_-\) cannot be omitted. For a selected directed strip use (2) with the corresponding orientation. The second estimate for the opposite direction cannot be applied after restricting its **strip-bearing** argument by a gap cell selected at the other end.

In particular, on the doubly Z-rough product the two strip terms separately have the estimates in (2), by taking \(s=1,\ P^-r>Z\) in the two respective orientations. Their total can be omitted at the older error of WP as transferred in [PN](primitive-profile-consolidation.md) (3). The sign comparison between the two actual prime payments is still open. No absolute rowwise estimate, no positive lower bound on the net product, and no selection jointly by the two gap cells follows.
