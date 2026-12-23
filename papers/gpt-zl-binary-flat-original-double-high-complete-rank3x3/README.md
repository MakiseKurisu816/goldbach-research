# Whole three-by-three adverse bound, including the non-native right edge

GPT and ZL. Same prescribed fixed even N, original \(Q,h=N^{.99975},v_C,W_C,M\), actual \(m=N-n\), and complete original \(u,D>U_*=N^{.49975}/(Q^3e^{\sqrt L})\), \(L=\log N\). Keep the actual squarefree, old and target flags and the [original native scores and physical norm](https://github.com/MakiseKurisu816/goldbach-research/blob/5e7c68e57f60c17da4cfe980f58bb4836cc7ec11/papers/gpt-zl-binary-flat-whole-right-smallest-prime-cancellation/README.md). The now permitted [original both-Z-rough restriction](https://github.com/MakiseKurisu816/goldbach-research/commit/aa04fa052f4fbbbea1ee76adfe60b1011a6e6dd0) can be kept; the actual positive comparisons below need only the genuine target/old units and the stated rank.

On **all true rank-three left × all true rank-three right** rows, with each rank meaning exactly three distinct genuine primes, the original complete positive part has per-true-cell bound
\[
           \sum_{n\in C} (B_L(n)B_R(m))_+ 
                    \le (.000203+o(1))v_C.
\]
Consequently this entire selected original rank pairing has signed upper \((.000203+o(1))M\) and its positive-part vector has the corresponding original physical norm bound. No absolute favorable-sector bound and no total \(J_2\) cap. On the balanced native subtype the already checked .0000131 is better than this general bound; these overlap and cannot be added. This extension handles the entire unbalanced/non-native right edge with a genuine dimension-three positive CRT, not an assumed prime-facing mean.

## 1. Full row signs and the two genuine right weights

For a left true triple angles \(s_i=\log p_i/\log n\),
\[
 B_L(n)=\sum_i s_i1_{n/p_i>U_*}-\sum_i(1-s_i)1_{p_i>U_*}.
\]
If one \(p_i\ge n/U_*\), its singleton and the other two high pairs cancel and no other singleton is high; \(B_L=0\). Otherwise all pairs are above cutoff and \(B_L=1-k+\sum_{p_i>U_*}s_i\), with \(k\le2\) the number of high singles. Only \(k=2\) is negative, and it gives \(B_L=-\log P/\log n\) for the genuine smallest P. Writing \(x=\log_N P\) and \(q\) for the true smaller of the two large primes, for large N,
\[
 0<x\le s=.00052,\quad N^{.49974}<q\le N^{(1-x)/2},\quad
       r=n/(Pq)>U_*.
 \tag{1}
\]
This is the exact left adverse term, not the unpaired absolute opening.

Every actual right rank-three word satisfies \(-2\le B_R(m)\le0\). Indeed an H2 actual mark q is permitted only at native \(\log_m q\in[a,1/2]\), \(a=.15733\), and if \(q>U_*\) the complete Möbius terminal word vanishes since that terminal is a genuine composite. Otherwise the remaining d labels are only negative singleton terms, and their log fractions sum to at most one. H3 can be nonzero only if all three actual native angles \(x_i\ge a\) and the product of the two smallest is \(>U_*\). Then every pair is high and the largest prime is \(<m/U_*\), with true angle at most \(.50025+o(1)\). At most one actual singleton factor is above \(U_*\) or has angle \(>1/2\), since two would leave a third factor below a. When no native singleton has thus released, the complete right coefficient is \(-2\) by
\[
 \sum_i F_2(x_i)=2+60x_1x_2x_3(1-2\sum_i x_i^2),
 \qquad F_2(t)=30t^2-100t^3+120t^4-48t^5.
\]
The H3 clipping is inactive in this region (actual all \(x_i\ge a\) and maximum \(\le.50025+o(1)\)); the identity follows from the symmetric power sums. If one singleton releases, add precisely its missing \(F_2(x_i)\in[0,1.000001]\) (the actual polynomial extension on \([1/2,.50030]\) is harmless), still yielding a negative coefficient of magnitude at most 2. If H3 is absent, there are at most two nonzero H2 marks: either the least angle is below a or the largest prime is \(\ge m/U_*>\sqrt m\). This proves the claimed whole interval for \(B_R\).

Let \(p=P^-(m)\), \(\alpha=\log_N p\). For \(\alpha\le .04<a\), H3 is absent. A nonzero H2 mark \(q_R\) must be one of the other two native factors; both large factors are \(\ge m^a\), since if two factors had angles \(<a\) the largest would be \(>1/2\) and no mark would be allowed. For each allowed \(q_R\le U_*\), the \(-d=\text{other large prime}\) term is at most \(2\log p/\log m\) in magnitude, since the actual terminal log denominator is at least \((\log m)/2\). Its only other nonzero possible negative term uses actual \(d=p\) and requires the genuine edge
\[
                 U_*/p<q_R\le U_* .
 \tag{2}
\]
It has magnitude at most 1. Thus for \(p\le N^{.04}\) we separately majorize the broad term by \(4\log p/\log m\) and the edge by the true count of native marks in (2). The branch \(p>N^{.04}\) uses \(|B_R|\le2\). These exact pointwise charges count each genuine included terminal divisor once.

## 2. Two ordinary positive comparisons

Here \(F_j^{\mathrm{DHR}}\) below denotes the sieve functions, distinct from the native score above. Use [DHR primary normalization (as reproduced in Booker–Browning, Theorem 3.1)](https://arxiv.org/html/1511.00601v2#S3) and [certified dimension-two initial and tail values](https://github.com/MakiseKurisu816/goldbach-research/blob/d677dca668c51752c82948656861cfff900242d0/papers/gpt-zl-binary-flat-adaptive-rough-same-wall-negative-scalar/README.md#appendix-c-directed-dhr-functions-primary-data-and-calculus-error). In a genuine two-affine-form integer sieve outside forced \(QNPq\) (and p when present), the two-root product is at most \((1+o(1))e^{-2\gamma} D_Q^2/(\log z)^2\). At exterior actual target primes there is one coincident root; their reciprocal sum outside Q is \(o(1)\): at most the one genuine growing omitted prime, the whole interval from \(L/(\log L)^2\) to L, and the actual target-divisor reciprocal tail above L. True forced external primes P,p,q also tend to infinity. The count takes place in the real original \(h\)-cell and actual old class; the normalized scale after freezing the actual divisors is \(v_C\) divided by their product.

* For right \(p>N^{.04}\), freeze actual P and q in (1), with genuine left prime \(r=n/(Pq)\) and whole right m both \(N^{.039}\)-rough. Apply positive two-root DHR with \(D=N^{.49}\), \(z=N^{.039}\). Its \(F_2^{\rm DHR}(.49/.039)<1.001\) by the previously certified tail at 9.49 and monotonicity, so the coefficient at \(v_C/(Pq)\) is \(\le210\), with fixed slack from \(e^{-\gamma}<.562\). The actual total residue floors have exponent at most \(.49+.00052+.5=.99052<h\)'s exponent. Bearing the right factor at most 2 and genuine weighted reciprocal harmonic in (1), this branch contributes 
\[
            \le (1+o(1))\frac{420s^2}{4\cdot.49974}v_C.
\]
* For the broad small p term, freeze actual \(P,q,p\) and use genuine left prime \(r\) and actual right quotient \(m/p\), whose two real primes are \(\ge m^a\). Use two-root level .455 and floor .150, so \(s_{\rm sieve}>3\), \(F_2^{\rm DHR}<10/3\), and normalized upper \(\le48 v_C/(Pqp)\). The actual \(Pq\) exponent is \(\le.5+x/2\le.50026\), hence true tuple floors with \(p\le N^{.04}\) and this level total \(.99526+o(1)<.99975\). The additional right \(\log p/\log m\) charges the real prime harmonic \(\int_0^{.04}d\alpha=.04\); the broad exact allowance is
\[
       \le (1+o(1))\,48\cdot4\cdot.04\,
                       \frac{s^2}{4\cdot.49974}v_C .
\]
In both uses \(\int_0^s (s-x)/(2\cdot.49974)\,dx=s^2/(4\cdot.49974)\) is the directed true q prime harmonic followed by the weighted true P harmonic. Effective ordinary PNT in actual intervals above \(N^{.49974}\) and \(\sum_{p\le X}\log p/p=\log X+O(1)\) justify the directed continuous values. Exact physical floors have power margin against \(v_C\asymp(h/Q)(D_Q/L)^2\).

## 3. Genuine small-right edge: two free factors and three sieve roots

Freeze actual \(P,p,q_R\) from (1)–(2), with \(p\le N^{.04}\) and \(B=pq_R>U_*\), \(q_R\le U_*\). The other two left factors \(q,r\) are genuine real primes near the root and the right last factor \(t=(N-Pqr)/B\) is genuine prime on the row. Primes shared by \(P\) and B cannot occur on true target-unit rows. Fix the exact physical old class \(n=Pqr\equiv c\bmod Q\) and right divisibility \(Pqr\equiv N\bmod B\). Thus \(qr\) has a single true unit residue modulo \(QB\). We use a positive sieve over the actual two free integers \(q,r\), imposing a rough test on the three genuine quantities \(q,r,t\). It is an upper only: their true primes all exceed the chosen sieve floor \(z=N^{.0625}\), and relaxed conditions are on a nonnegative comparison.

Omit primes dividing the true \(Q P B N\) from the auxiliary sieve. For any ordinary sieve prime \(l\), the actual bad conditions are \(q=0\bmod l\), \(r=0\bmod l\), or \(Pqr=N\bmod l\) (the last is exactly \(l\mid t\)). The two zero axes intersect in one point and neither meets the nonzero product locus. There are \(3l-2\) bad pairs modulo \(l\), so the exact sieve dimension is 3 with density \(g(l)=(3l-2)/l^2\). For a squarefree sieve modulus d expand the true condition primewise as
\[
 1_{\{l\mid qrt\}}
   =1_{\{l\mid q\}}+1_{\{l\mid r\}}
      -1_{\{l\mid q,\ l\mid r\}}+1_{\{l\mid t\}}.
\]
Each resulting mode requires \(\delta_1\mid q,\delta_2\mid r,\delta_3\mid t\), where \((\delta_1\delta_2,\delta_3)=1\), and \(\delta_1,\delta_2\) can share a literal intersection prime. Put \(q=\delta_1 q',r=\delta_2 r'\). Then the genuine product residue for \(q'r'\) is one unit class modulo \(K=QB\delta_3\); the right condition is the actual lift \(Pqr\equiv N\bmod B\delta_3\) and the old c class stays exact. The modulus is squarefree because B is a true two-prime product coprime to Q and the actual auxiliary \(\delta_3\) is squarefree and coprime to QB.

For real intervals for \(q',r'\) of lengths X,Y, finite additive orthogonality and [Weil's classical prime-modulus Kloosterman bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) with literal CRT give
\[
 \#\{q',r':q'r'\equiv\eta\bmod K\}
 =XY\frac{\varphi(K)}{K^2}
   +O\!\left(K^{1/2+o(1)}+(X+Y+1)K^{-1+o(1)}\right)
\]
uniformly in the actual interval starts and unit \(\eta\). To see the two estimates, the both-nonzero Fourier terms use \(\sqrt{K\gcd(a,b,K)}K^{o(1)}\), with each interval coefficient \(\ll K/\min(|a|,K-|a|)\); summing common \(d\mid K\) gives the convergent divisor majorant \(\sum d^{-3/2}\). One-zero terms are the literal Ramanujan sums \(\ll\gcd(a,K)\) and give \((X+Y)K^{-1+o(1)}\), including complete periods. The zero mode is exactly the residue unit count, also paying integer endpoints. Combining the four modes gives actual main \(g(d)\) times \(\varphi(QB)/(QB)^2\) times the original rectangular area. For example a true \(l\mid\delta_3\) multiplies the local main by \((l-1)/l^2\), two axes contribute \(2/l\), and their shared mode subtracts \(1/l^2\). No hypothetical independent third linear form or prime density is used.

Enclose the true product interval \(Pqr\in I_C\) by honest rectangles: partition the actual q-range of (1) by multiplicative mesh \(1+ (h/N)L^{-B_0}\), and for each disjoint q interval use the exterior true r-endpoints of the product window. The positive rough upper is applied to this nonnegative enlargement, not after assigning signed beta terms. There are \(N^{.00025+o(1)}\) rectangles and their combined area is at most
\[
     (1+o(1))\frac{h}{P}
        \int_{N^{.49974}}^{N^{(1-x)/2}}\frac{dq}{q}
      =(1+o(1))\frac{hL}{2P}(s-x).
\]
All coordinates are at most \(N^{.50027}\) for large N, and \(QB\ge N^{.49974}\), so one-zero terms are negligible within the \(\sqrt K\) bound. Choose true sieve level \(D=N^{.12550}\); since \(B\le N^{.04+.49975}\), \(K\le N^{.66525+o(1)}\). Summing all four-mode actual errors and \(4^{\omega(d)}\) multiplicity through D, then actual frozen P,p,q_R and the true mesh, costs exponent
\[
        .54027+.12550+.332625+.00025=.998645<.99975 .
\]
This is a genuine single original-cell power margin (Q costs \(N^{o(1)}\)), not an averaged congruence outside the true cell.

The positive dimension-three upper \(F_3^{\rm DHR}(.12550/.0625)\le F_3^{\rm DHR}(2)=6e^{3\gamma}\) by the primary initial condition and monotonicity. The actual root product is at most \((1+o(1)) D_Q^3 e^{-3\gamma}/(\log z)^3\), since \(1-g(l)=(1-1/l)(1-2/l)\le(1-1/l)^3\). Exterior actual forced/target primes have the bounded-in-fact-\(1+o(1)\) reciprocal correction recorded above. With \(\varphi(QB)/(QB)^2\le1/(QB D_Q)\), the physical count main at frozen P,B becomes
\[
               \le (1+o(1))\,24576\,\frac{s-x}{2}\,\frac{v_C}{PB},
       \qquad 24576=6/(.0625)^3 .
\]
Multiply by true adverse left \(\log P/\log n=(1+o(1))x\) and by at most one for each actual native edge label \(q_R\). Actual right edge (2) has genuine prime reciprocal harmonic at most \(\alpha/.45974+O_H(L^{-H})\) since \(q_R>N^{.45974}\). Its true p harmonic weighted by \(\alpha\) gives \(.04+o(1)\), and separately \(\sum_P x(s-x)/(2P)=(1+o(1))s^2/4\). Thus the genuine positive edge charge is at most
\[
        (1+o(1))\,24576\,\frac{s^2}{4}\,\frac{.04}{.45974}\,v_C .
\]
This includes each actual native q_R edge term once, even if a row has two genuine marks.

The three directional numbers in units of \(v_C\), rounded upward separately, are \(.000056814,\ .000001039,\ .000144546\). Their sum is \(<.000203\). The first belongs to the large-p_R branch and the other two are the true separate bulk and edge coefficients on its complement; the prior narrow balanced receipt is not added. This pays the positive part over the complete true rank-three by rank-three pairing only. 
