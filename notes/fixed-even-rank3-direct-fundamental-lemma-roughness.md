# A direct one-sieve extension of actual high-right roughness cancellation

**GPT and ZL.** This replaces the [two-stage small-minimum exchange](fixed-even-rank3-two-stage-roughness-deletion.md) on its exact physical source. Keep the genuine fixed even target \(p+qrs=N\), original tags \(q,r\), original central weight and target units, and either actual right rank \(2\) or \(3\) on the complete high-right region where every surviving right cutoff clears. Write \(L=\log N\), \(v=\log\log L\) and use the same wide-giant \(G=\sqrt N\exp(L/v^{1/4})\), initial left floor \(Z=\exp(L\sqrt v/\log L)\), and normalization \(A_0\). For any fixed \(0<c<2\), put
\[
 \log Y=c\frac{L\log\log v}{v^{1/4}\log v}.
\]
The signed contribution on the entire actual event \(Z<P^-(p)\le Y\) is \(o(A_0)\), uniformly at the original fixed even targets. No sign is proved for the remaining rows or for the intermediate-right sectors.

## Sift at the two endpoints, using real progressions

On the stated high-right source the exact weight is \(W(-\log s)(\log p\,U_T(p)-\Lambda(p))\), \(T=p/G\), \(U_T(p)=\sum_{m\mid p,m<T}\mu(m)\). For an endpoint \(a=Z\) or \(Y\), on the actual \(a\)-rough rows one may restrict this divisor sum exactly to \(P^-(m)>a\). Use that same restricted divisor sum on the integer rows of the sieve comparison. Genuine squareful rows have already been estimated on the true rough sets by physical square divisibility above \(Z\) and fixed divisor moments. Equivalently one may restore them before applying the sieve, paying this same negligible contribution on the true rough sets. Actual target units are preserved.

Fix \(c/2<\theta<1\), set \(D_f=\exp(\theta L/v^{1/4})\), and use ordinary upper and lower combinatorial sieve weights at level \(D_f\) on the physical rough indicator. A sieve label \(f\) has prime factors at most \(a\) and sieves only true non-target primes; the actual \(m\) has every prime factor above \(a\). Each real modulus \(mf\) has a unique such split and is at most \(\sqrt N\exp(-(1-\theta)L/v^{1/4}+O(1))\). The true radial constraint \(p>Gm\) is recovered from that split for the maximal interval comparison. Use exactly the same ordinary maximal product-source Bombieri–Vinogradov comparison as in the previous actual five- or four-prime source, preserving the signed \(q/r/s\) source gates, smooth radial weight and true residue \(N\). In particular, all original source primes have fixed positive-power lower bounds and hence exceed \(a\) eventually. This gives the comparison with arbitrary log savings even for the endpoint-dependent signed weights and the positive upper-minus-lower gap; the combinatorial coefficients have modulus at most one.

In the principal term the sieve weights on \(f\) factor out exactly, with local density \(g(\ell)=1/(\ell-1)\) at \(\ell\nmid N\), and zero for excluded primes. The actual source-prime contacts stay only in \(m\). Uniformly in \(N\), this density obeys the dimension-one axiom by Mertens (omitting the target primes only decreases the relevant product ratio), and
\[
 V_N(a)=\prod_{\ell\le a,\,\ell\nmid N}(1-g(\ell))\ll\mathfrak S(N)/\log a .
\]
Indeed the odd-prime factors split into \(1-1/\ell\) times \(1-1/(\ell-1)^2\), and omitting target factors costs at most the corresponding multiplicative part of the singular series. No independence of reflected integers is asserted.

## Uniform gap at a growing sieve parameter

For \(s_a=\log D_f/\log a\), the relative spread of the two sieve means is at most \(\exp(-(1-o(1))s_a\log s_a)\). Here is the uniform argument, rather than varying a parameter inside a fixed-parameter implied constant. In the combinatorial beta-sieve remainder formula [(20)–(23), Exercise 18 in Tao's proof](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/), take \(\beta=\lfloor s_a/\log s_a\rfloor\), which tends to infinity and is less than \(s_a\). Put \(B=\beta/(\beta-1)\). An erroneous word has length \(r>s_a-\beta\) and least prime exceeding \(a^{B^{-r}}\), so its V-factor multiplier is \(O(B^r)\). If the cutoff is below two, the same bound follows by setting it to two. The total positive ordered word harmonic is at most \((r\log B+C)^r/r!\) by the dimension-one axiom and ordering the distinct primes, with \(C\) independent of \(\beta,a,N\). Since \(r>s_a-\beta\), each term including its multiplier is at most \((C'/\beta)^r\). The geometric tail proves the claimed relative bound.

To replace the true rough indicator by its upper, majorize the error on the actual integers by the nonnegative upper-minus-lower sieve times \(\sum_{m\mid p,m<T,\ P^-(m)>a}|\mu(m)|\). Apply the true progression comparison before bounding its principal. The positive \(m\) harmonic is \(O(L/\log a)\); the true source count is \(O(N/L)\), the original log weights cost \(O(L^2)\), and the gap includes \(V_N(a)\). Thus the error divided by \(A_0\) is at most
\[
 O((L/\log a)^2)\exp(-(1-o(1))s_a\log s_a)+o(1).
\]
This is \(o(1)\) at \(a=Z\) by its much larger \(s_Z\). At \(a=Y\), \(s_Y=(\theta/c)\log v/\log\log v\), so the displayed product is at most \(v^{1/2-\theta/c+o(1)}=o(1)\).

## Signed main and subtraction

Return the signed \(f\) upper principal \(O(V_N(a))\) before bounding the remaining signed divisor harmonic. With the actual frozen source and target prime exclusions, the reciprocal \(a\)-rough signed prefix at \(T\) is \(\rho(\log T/\log a)+O((u+1)\delta_a)\), \(u=\log T/\log a\), \(\delta_a\ll \exp(-C\sqrt{\log a})+O(L/a)\) for a fixed \(C>0\). This is the direct factorial-normalized prime-convolution argument in the [two-stage proof](fixed-even-rank3-two-stage-roughness-deletion.md); \(\log T\sim L/2\) on the actual radial interval. The base measure discrepancy is uniform by Mertens, repeats cost \(O(1/a)\), and the finitely excluded actual prime factors cost \(O(L/a)\). After \(f\) the prefactor divided by \(A_0\) is only \(O(L/\log a)\), and the prefix times this prefactor tends to zero at both endpoints by the factorial bound on \(\rho\). The signed contribution from \(\log p\,U_T\) is therefore \(o(A_0)\) on each rough set. The prime \(\Lambda(p)\) term is identical in those two rough sets, since every true central prime exceeds both endpoints; its proper powers have negligible physical incidence. Subtract the two identities to obtain the stated cancellation, without altering the remaining signed statistic.
