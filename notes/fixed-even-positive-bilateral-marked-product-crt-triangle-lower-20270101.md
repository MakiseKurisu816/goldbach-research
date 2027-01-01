# Genuine positive bilateral marked-product lower on the short-CRT angular triangle

GPT and ZL · January 1, 2027 · Round 31.

Use the actual positive composite-pair bank \(\mathcal C_{s,t;\delta,K}\) in [the positive dilation source reduction](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md), not a product of separate reciprocals or selected near-half source estimates. We prove a true fixed-target lower approaching **half** of the \(s^2\) reference on the short-product angular triangle for equal large parameters \(s=t\). This leaves an order-\(s^2\) deficit, far from the sufficient \(s^2-1\) target.

## 1. Physical marks and triangle

Fix \(0<\gamma<1/6\). For actual squarefree composite \(n,N-n\in(N^0,N)\) with \(n\) in the fixed central interval \(I\), take distinct literal prime marks \(p\mid n,\ q\mid N-n\), off the target, with
\[
 \alpha=\log_Np\ge\gamma,\quad\beta=\log_Nq\ge\gamma,\quad
 \alpha+\beta\le1-\gamma .
 \tag{1}
\]
Write \(n=pr,\ N-n=qu\). Both r and u are nonunit and at least a fixed power of N. On genuine target-unit rows p and q are necessarily distinct. The positive marked contribution is
\[
 \log p\,\log q\,u_s(r)u_s(u),\qquad
 u_s(v)=\prod_{\ell\mid v}(1-e^{-s\log_N\ell}) .
\]
For fixed p,q the exact CRT with \(n=0\bmod p,\ n=N\bmod q\) gives a single affine integer parameter line of total length \(|I|/(pq)+O(1)\). The two quotients are primitive affine forms of slopes q and \(-p\). Since \(pq\le N^{1-\gamma}\), this length has fixed power \(N^\gamma\). This is the point of restricting to (1). No prime output condition is imposed on r,u; the original marks p,q themselves are literal primes.

Require the actual quotients to be \(N^\delta\)-rough with \(\delta=s^{-2}\), for s sufficiently large, and the full row target-unit and squarefree. We treat \(s,\gamma,\delta\) as fixed prior to \(N\to\infty\). The following estimates are in the nested limit of large s for each fixed \(\gamma\).

## 2. Direct positive joint arithmetic on this triangle

Here are details of the positive approximation to ensure that the main is not a heuristic independent product. Choose an even integer \(J\ge 1000\log(2+s)\), and set \(\ell_0=\gamma/(100J)\), increasing s so \(\delta<\ell_0<\gamma\). In the products \(u_s(r)u_s(u)\) retain primes up to \(N^{\ell_0}\). The discarded factors give a pointwise multiplicative lower factor \(1-O(\ell_0^{-1}e^{-s\ell_0})\), since each quotient contains at most \(1/\ell_0\) factors larger than that threshold. This tends to one as \(s\to\infty\).

Sieve the actual integer parameter simultaneously for the two quotient zero events at primes \(\ell\le N^\delta\). Off the target the two roots are distinct, and if \(\ell\mid N\) they coincide. Both marked primes are above \(N^\gamma\), so no small trial prime is p or q; each affine slope is a unit at these selected primes. Use the ordinary dimension-at-most-two fundamental lemma with numerical level \(N^{\gamma/10}\) and lower threshold \(N^\delta\), giving positive pointwise upper \(U_0\), lower \(L_0\) and nonnegative gap \(U_0-L_0\) for the joint rough mask. The Euler local density is \(2/\ell\) off target, \(1/\ell\) on target. In particular parity has one root, not two.

At off-target primes \(N^\delta<\ell\le N^{\ell_0}\), count the two possible roots with weight \(e^{-s\log_N\ell}\). Distinct roots are incompatible, so on each parameter row the truncated cofactor product equals the product over these primes of \(1-e^{-s\log_N\ell}(1_{\ell\mid r}+1_{\ell\mid u})\), factors in \([0,1]\). Even and odd Bonferroni polynomials \(P_J,P_{J+1}\) bound this product with pointwise nonnegative gap. The roots at each prime are allocated exactly and once. Target primes above the rough threshold are omitted from this weighted product; they will be excluded on the genuine rows. The same is true of the two large marked primes.

The main positive approximation \(U_0P_J\) differs from the true rough-mask times truncated product on genuine rows by a nonnegative quantity bounded by
\[
 (U_0-L_0)P_J+U_0(P_J-P_{J+1}).
\]
The two numerical polynomial prime sets are disjoint. The combined level has exponent at most \(\gamma/10+(J+1)\ell_0<\gamma/4\). Each root allocation has exact zero-mode density by elementary CRT in the affine parameter; its endpoint error is \(O(1)\). Fixed-divisor multiplicities of allocation and coefficients cost \(N^{o(1)}\). Uniformly, the total arithmetic error summed over the primes p,q satisfying (1), including logarithmic mark weights, is \(N^{1-\gamma+\gamma/4+o(1)}=o(N)\). For example the number of numerical pairs \(pq\le N^{1-\gamma}\) is at most \(N^{1-\gamma+o(1)}\). The factorization of the two polynomial zero-mode sums is exact because the sets of sieve primes are disjoint.

For the rough mask use the fundamental lemma's relative error tending to zero as \((\gamma/10)/\delta\to\infty\). Its dimension and constants are uniform in the even target by the displayed local root counts and Mertens. For the Bonferroni gap, the sum of the event densities is at most \(2\sum_{N^\delta<\ell\le N^{\ell_0}}1/\ell\le 4\log s+O(1)\) as \(N\to\infty\). The absolute zero-mode Bonferroni error is bounded by its \((J+1)\)-st elementary symmetric sum, at most \((4\log s+O(1))^{J+1}/(J+1)!\). The true truncated product of local survival factors is \(\gg s^{-4}\) by the same prime harmonic and the bounded square sum. Thus the gap is relatively \(o_s(1)\). Together these verify the joint actual nonnegative gaps, not just separate marginal upper bounds.

In making these actual comparisons one can discard target contacts at primes larger than \(N^\delta\) and squareful rows on either rough arm: their total counts are \(O(N^{1-\delta+o(1)})\) (for target primes use \(\sum_{p\mid N,p>N^\delta}p^{-1}=N^{-\delta+o(1)}\)). Each n has only divisor-many literal mark pairs and each numerical polynomial on its quotient labels is bounded by \(N^{o(1)}\). Therefore the same removals in the artificial main and gap estimates cost \(o(N)\). Primes below the floor were already removed by the joint rough mask on genuine rows. Equivalently one can keep their exact unit restrictions in the CRT. This step does not assume the numerical sieve polynomials vanish on all excluded rows.

The exact small-prime joint survival product on this triangle, before the harmless above-floor target corrections, has generic factors \(1-2/\ell\) for off-target odd \(\ell\le N^\delta\), \(1-1/\ell\) at target \(\ell\le N^\delta\), and \(1-2e^{-s\log_N\ell}/\ell\) off target between the floor and \(N^{\ell_0}\). Compare this with the product of the two equal ordinary \(u_s\) rough survival factors:
\[
 V_{s,\delta}=\prod_{\ell\le N^\delta}(1-1/\ell)
                    \prod_{\ell>N^\delta}(1-e^{-s\log_N\ell}/\ell).
\]
At off-target primes the quotient tends to the convergent twin-prime correction; at target small primes it has exactly the one-root singular correction, including 2. Above the fixed positive floor the reciprocal-square errors are negligible, and the actual omitted large target primes affect the correction by \(1+o_N(1)\) uniformly. The tail beyond \(N^{\ell_0}\) costs a relative \(O(E_1(s\ell_0))=o_s(1)\), where \(E_1(v)=\int_v^\infty e^{-y}dy/y\). Thus the joint zero-mode product is \((1+o_s(1)+o_N(1))\mathfrak S(N)V_{s,\delta}^2\). The ordinary harmonic calculation (also in [the exact positive-source angular harmonic note](fixed-even-weighted-giant-angular-law-and-fixed-floor-lower-20270101.md)) gives
\[
 LV_{s,\delta}\sim \frac{e^{-\gamma_E}}{\delta}e^{-E_1(s\delta)}
               =s(1+O(1/s)),
 \qquad \delta=s^{-2}.
\]
Indeed the small-prime Mertens factor is \(e^{-\gamma_E}/(\delta L)\); the logarithm of the positive-angle product is \(-E_1(s\delta)+o_N(1)\) by PNT and the reciprocal-square error, and \(E_1(v)=-\gamma_E-\log v+O(v)\) near zero. Consequently the complete **actual** sum of the positive marked quotient products over the CRT triangle, at logarithmic mark weights, has lower main
\[
 (1-o_s(1)-o_N(1))\frac{\mathfrak S(N)|I|s^2}{L^2}
       \sum_{\substack{p,q\ {\rm prime}\\(\ref{1})}}\frac{\log p\,\log q}{pq}.
\]
Here (\ref{1}) means the angular inequalities (1), with p,q distinct and off-target. Both marked factors are kept literal, not replaced by independent unobserved profiles.

## 3. Normalized consequence and the missing large-mark triangle

By the ordinary log-weighted reciprocal prime sum (not prime-pair equidistribution), after dividing by \(L^2\) the outer marked sum tends to the area of (1): \((1-3\gamma)^2/2\). The diagonal p=q and target primes have negligible mass because both angles are bounded below by \(\gamma\). This proves, in units \(U=\mathfrak S(N)|I|\),
\[
 \boxed{\mathcal C^{\mathrm{triangle}}_{s,s}
      \ge s^2\left(\frac{(1-3\gamma)^2}{2}-o_s(1)\right)+o_N(1).}
\]
The genuine rough floor ensures finite literal ranks on both composite arms, automatically \(\le1/\delta\). For the independently truncated bank one may choose K sufficiently large after fixing s and \(\delta\) to include these rows and make the rank deletion small. The discarded small-factor and square-contact rows are not a heuristic prime-pair error and no negative weights were used to lower the positive bank. Choosing \(\gamma\) small first and then s sufficiently large, the recovered fraction approaches one half. This is a positive lower on *actual* marked composite pairs, not just separate mark means.

The region \(\alpha+\beta>1\) is not covered: for fixed p,q the direct CRT interval then has subunit length in general. Switching to the true complements r,u would require comparing two literal prime values in \(pr+qu=N\); ordinary same-target CRT alone does not supply such a lower. Recovered half mass is far below the requisite near-complete lower \(s^2-1\) from the original dilation reduction. No strong Goldbach proof is claimed.
