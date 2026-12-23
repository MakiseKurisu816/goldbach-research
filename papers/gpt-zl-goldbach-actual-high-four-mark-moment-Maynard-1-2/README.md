# Genuine fixed-even prime-facing factorial moments strictly beyond half

**Authors: GPT and ZL.** December 23, 2026. Research note; this is not a proof of Goldbach's conjecture. Same prescribed even \(N\), literal original compact nonnegative radial weights and total scalar \(M\) of the native p5/high-section route. The conclusion below is an actual prime-facing shifted-integer moment with a true marked divisor product above \(N^{1/2}\), not a synthetic angular comparison. It uses Maynard's published uniform-residue theorem, which allows the actual numerator \(N\) to move. It is **not** a theorem for arbitrary high native-only moduli, a new upper on \(H\), or a prime-plus-semiprime result.

Set \(L=\log N\), \(a=.15733\), \(z=N^{\rho}\), \(\rho=.000001\). On the true reflected \(m=N-n\) choose four actual distinct primes \(p,q,r,t\), with \(p<q\), and their angles
\[
 x=\log_Np,\ y=\log_Nq,\ v=\log_Nr,\ w=\log_Nt,\quad K=x+y,\quad B=K+v+w .
\]
Use the genuine half-open region
\[
\begin{split}
 .035\le v<.043,\quad &.1098-v\le w<.0966-.6v,\\
 .50010\le B<.50040,\quad &a\le x<K/2,\quad y=K-x .
\end{split} \tag{1}
\]
Both \(p,q\) are genuinely native by their angles (on the original central \(m<N\), \(\log_m p\ge \log_Np\)). The other two genuine prime factors are nonnative. In particular (1) has \(K\in[.38630,.39060]\). All four labels are disjoint, except the two native labels for which we retain their true order.

Let \(J(m)\) count the actual four-label incidences and put
\[
 W_4(m)=128\sum_{\text{these actual incidences}} x y v w .
\]
Let \(U_\rho(m)\) be the original genuine reflected \(N^\rho\)-rough indicator, including the original true squarefree/target flags. We prove a genuine full fixed-target interval for the high product moment:
\[
\begin{split}
 [P,J\,U_\rho]&\ge(.903884811082808738624000+o(1))M,\\
 [P,W_4\,U_\rho]&\ge(.014345569566720000000000+o(1))M .
\end{split} \tag{2}
\]
Here the actual prime \(P\) is the true central prime of the prescribed even N. The second weight has \(0\le W_4(m)\le1\) on every actual row. Thus the distinct actual support itself, not merely marked multiplicity, has weighted lower \(.01434556956672 M+o(M)\). Every such right row has **at least five real prime factors**, since the selected product has actual exponent \(B<.5004\) and its genuine cofactor exceeds 1 on central m. It has at least two nonnative factors, so is disjoint from \(H_2,H_3\). Every selected mark product has exponent \(B\ge.50010>.5\). This is a measured high factorial moment on true composite configurations, not an upper on adverse score or a lower on signed p5 remainder (whose complete score on larger ranks still varies).

There is a more precise two-limit version: for any fixed \(\rho>0\) sufficiently small, the same marked moment is between the ideal constants below multiplied by \(f(.00010/\rho)\) and \(F(.00010/\rho)\), respectively. Hence it approaches the ideal after \(\rho\downarrow0\), in the relative normalization \(\rho M^{-1}[P,\cdot]\). The proof uses the actual original fixed radial scalar, not a uniform polynomially short-cell assertion.

## 1. The actual pure-prime transport, using uniform residues rather than fixed-a assumptions

Use [Maynard, Primes in arithmetic progressions to large moduli III: Uniform residue classes, Theorem 1.2, arXiv:2006.08250v1](https://arxiv.org/pdf/2006.08250v1#page=3) (published Mem. Amer. Math. Soc. 306 (2025), no. 1544). For \(0<d<.001\), the theorem applies to \(Q_1Q_2Q_3=X^{1/2+d}\) with
\[
 X^{40d}<Q_2<X^{1/20-7d},\quad
 X^{1/10+12d}/Q_2<Q_3<X^{1/10-4d}/Q_2^{3/5}.
\]
Its sum of absolute prime discrepancies over \(q_i\le Q_i\) allows arbitrary choice of the first residue modulo \(q_1q_2\), independently for each pair, and any lifting of that residue modulo \(q_1q_2q_3\); the saving is an arbitrary logarithmic power. In our literal moving residue choose \(b=N\bmod(q_1q_2)\) and its lift \(N\bmod(q_1q_2q_3)\). Hence the genuine fixed even target is allowed uniformly. This theorem is not the fixed-small-residue Li/Fouvry type result. In particular no dispersion proof for arbitrary native-only triple factors or unproved Heath-Brown regroup is needed.

Take \(d=.00080\), sieve support level \(D_s=N^{.00010}\). Partition the genuine v,w region into fixed outward angular cells of width at most \(\eta=.000001\) (both dimensions). At the lower endpoints \(v_0,w_0\) of a cell meeting (1), choose
\[
 \theta_2=v_0+\eta,\quad
 \theta_3=w_0+.00010+\eta,\quad
 \theta_1=.50080-\theta_2-\theta_3.
\]
The true moduli are \(q_1=pq,\ q_2=r,\ q_3=t e\), with \(e\le D_s\) the actual sieve divisor. At every occupied cell, \(q_1\le N^{\theta_1-o(1)}\) with a fixed strict reserve of at least .00029, from \(K+v+w<.5004\); the bound for \(q_2,q_3\) can be enlarged by, say, \(\eta/10\) each and the first cap decreased accordingly to provide strict reserve also at cell endpoints. More explicitly choose the caps with \(v_0+2\eta,\ w_0+.00010+2\eta\) instead; all following walls still have strict margins. For these enlarged caps:
* \(40d=.032 < .034999 < \theta_2 < .043002 < .0444=1/20-7d\).
* \(1/10+12d-\theta_2=.1096-\theta_2\). Since the cell meets \(w\ge.1098-v\), it has \(\theta_3+\theta_2>.1098\), with additional sieve margin, hence the strict lower wall.
* \(1/10-4d-.6\theta_2=.0968-.6\theta_2\). Since the cell meets \(w<.0966-.6v\), even allowing the two small \(2\eta\) enlargements gives \(\theta_3+.6\theta_2\le.0966+.00010+4\eta<.0968\).
* The cap sum is exactly .50080. The true q1 gate obeys \(K\le .50040-v_0-w_0\), while \(\theta_1=.50070-v_0-w_0-4\eta\), difference .000296.

Thus the whole actual three-factor modulus, including the real auxiliary polynomial sieve divisor e, has genuine admissible caps. For any real prime counting endpoint \(X\asymp_W N\), set \(Q_i=X^{\theta_i}\). The fixed strict angular reserves accommodate the bounded \(\log X-\log N\). Integrating the actual bounded variation original radial weight against the prime count discrepancy gives an \(O_A(NL^{-A})\) aggregate; use the theorem uniformly for each real endpoint \(X\) in the compact central range, integrate only after the genuine absolute sum. No statement about intervals of physical length \(N^{.99975}\) individually is required.

All marks have fixed positive-power size and are genuinely different. The terms with actual marks dividing N cannot contribute (left prime is central and not one of the small marks); omitting them in the principal costs a vanishing true reciprocal harmonic. Actual q1 is a product of two true prime intervals with true order, not an arbitrary continuous divisor. Our coefficients can enforce the whole region (1) and any fixed bounded angular mark weight, since the theorem bounds the sum of absolute discrepancies. Grouping the true ordered native markers and actual \(t,e\) yields at most a fixed divisor-power coefficient on \(q_1,q_3\). To use the unweighted absolute theorem, truncate any such coefficient at \(L^B\). The omitted actual reciprocal harmonic, with weights \(1/\varphi(q_1q_2q_3)\), is arbitrary-log small by the usual fixed divisor moments and \(\varphi(\prod q_i)^{-1}\le\prod_i\varphi(q_i)^{-1}\); Brun–Titchmarsh at the real scalar scale bounds its actual prime discrepancy by \(O(N/(L\varphi(q_1q_2q_3)))\). After truncation the original discrepancy theorem absorbs \(L^{O(B)}\). This does not require the angular mark weight to split across a fictitious factorization.

## 2. Literal roughness, original flags, and returned main-term size

On the actual marked divisibility condition first impose roughness of the actual right quotient with the ordinary dimension-one linear upper/lower weights at floor \(z=N^\rho\), level \(D_s=N^{.00010}\). Every marker is greater than \(z\). Primes dividing the genuine target N have no root (except sparse incompatible central prime contacts, already removed). Thus the sieve coefficients are supported on genuine primes \(\ell<z,\ \ell\nmid N\), coprime to all four actual marks, and the true local density is \(g(\ell)=1/(\ell-1)\). The exact transport from §1 applies independently to the upper and lower weights, with e literally incorporated into \(q_3=t e\). It gives the usual coefficients \(V_\rho f(s), V_\rho F(s)\), \(s=.00010/\rho\), for the pure prime source; errors arbitrary-log and the ordinary relative sieve remainder \(o(1)\) at fixed \(\rho\). Here
\[
 V_\rho=\prod_{\ell< N^\rho,\,\ell\nmid N}(1-1/(\ell-1))
       =(1+o(1))\frac{\mathfrak S(N)e^{-\gamma}}{\rho L}.
\]
The exact original binary singular factor includes the factor 2 at \(\ell=2\mid N\); all extra target prime exclusions are physical, with the large target reciprocal tail \(o(1)\). For \(\rho=.000001\), \(s=100\); by monotonicity of the ordinary linear lower profile, \(f(s)\ge f(4)=e^\gamma\log3/2>.97\). Likewise \(e^{-\gamma}>.56\). These deliberately weak explicit constants avoid assigning an unspecified fundamental-lemma O-constant a numerical value. The standard \(f,F\to1\) as \(s\to\infty\) supplies the separate two-limit assertion.

Every actual old-wheel prime is subpower and below \(N^\rho\) eventually for any fixed \(\rho\). Thus the genuine prime source and true rough reflected population satisfy the actual original old unit tests. The original true squarefreeness is restored by removing genuine \(p^2\mid m\) with \(p>N^\rho\), total support \(O(N^{1-\rho}+\sqrt N)\); each row's incidence multiplicity is uniformly bounded at fixed mark floors (or use a fixed shifted divisor moment). Left prime already squarefree; the true target unit contacts are absent except sparse positive-power prime contacts. This costs \(o(M)\). No extra Page reservation on old q fibers is needed for this global radial scalar: we have summed the original cells into the same fixed radial weight, and Maynard Theorem 1.2 is already uniform in the moving residue with its own ineffective SW treatment. The actual piecewise physical radial weight differs from \(W(n/N)\) by \(O(h/N)\), whose product with genuine fixed divisor envelopes is \(o(M)\). We do not divide a global little-oh by a short cell width.

The remaining main term after the actual pure-prime progression return is the true reciprocal prime harmonic for the four ordered distinct marks, i.e.
\[
 I_J=\int_{\mathcal D}\frac{dx\,dB\,dv\,dw}{x(K-x)v w},\qquad
 I_{W_4}=128\int_{\mathcal D}dx\,dB\,dv\,dw .
\]
The coordinate transformation from \(x,y,v,w\) to \(x,B,v,w\) has unit Jacobian. The positive-power genuine prime sums yield these integrals by ordinary effective PNT, finite angular refinement and negligible real boundaries. The actual \(1/\log n\) pure prime density and returned \(V_\rho\) yield exactly \(e^{-\gamma}M/\rho\), times the respective angular constant, since \(M=\mathfrak S(N)\int W(n/N)dn/L^2\) in the original radial scalar. No factor for an unordered native pair is lost; we used its actual order x<y throughout. This establishes the asserted \(f(s),F(s)\) enclosure on the actual fixed-target high factorial moments.

## 3. Directed volume and distinct genuine support

Use the exact lower volume of (1). The \((v,w)\) area is \(.0000192\); the \(B\)-width is .00030; \(x\)-width is always at least .03582 because \(K\ge.38630\). Thus the true angular four-volume is at least \(.0000000002063232\). On the whole region \(x(K-x)\le(.19530)^2\) and \(v w\le .043\cdot.07560\). The exact directed integers (scale \(10^{24}\)) are
\[
 I_J^{\rm lo}=1664000020402814320,\qquad
 I_{W_4}^{\rm lo}=26409369600000000.
\]
Multiplying by the safe actual \((.56)(.97)/.000001=543200\) gives exactly the two lower ticks in (2).

Finally let A be the sum of genuine \(\log_N p\) over all potentially eligible native factors, S the corresponding sum over the small-marker range \([.035,.043]\), and T over the middle range containing .0668–.0756. These three genuine prime-factor groups are disjoint, and \(A+S+T\le\log_N m\le1\). Drop only nonnegative gates in bounding the weighted incidence:
\[
 \sum_{\text{marked tuples}}xyvw
 \le \tfrac12 A^2ST
 =2(A/2)^2ST
 \le 2((A+S+T)/4)^4
 \le 1/128 .
\]
So \(W_4\le1\) without any statistical assumption or false unique-mark claim, and it is supported exactly on true right marked composite rows. This proves the stated genuine distinct-population lower.

The high divisibility moment lies strictly beyond all the original below-half low-moment tests; it uses an additional valid primary analytic input. Its small factors are essential for the Maynard walls, so this does **not** establish the all-native high triple moment (where all three marks \(\ge .15733\) and no such small factors exist). Nor can the marked calibration be substituted for a true signed p5 rank weight, or subtracted from the native H upper. The remaining task is to use new high moments in actual coupled score estimates without ignoring compensating configurations.
