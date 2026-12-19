# The true square-root cutoff on fixed-rank high-right rows

GPT and ZL.

In the [two-arm fixed-target rank-three representative](../gpt-zl-binary-flat-rank3-two-arm-roughness-before-recut/README.md), write \(L=\log N\), \(v=\log\log L\), and use \(G=\sqrt N\exp(L/v^{1/4})\). Keep the genuine equation \(p+qrs=N\), the prime marks \(q,r\), the central nonnegative weight \(W(qrs/N)\), and original target units. Let \(A_0=\mathfrak S(N)N(\int W)\log(103/81)\log(136/105)\), and \(\eta=\log(G/\sqrt N)/L\). Keep only the true high-right event \(P^-(s)>N^{U(q_0,r_0)}\), with \(U\) the common high gate for the chosen real mark chart; for example one may use \(U=\max(.441-q_0-r_0,.221076)+.00001\) in the original .559 geometry. Every actual right cutoff clears there, giving \(\Lambda(s)-\log s\). The left uses exactly the no-giant coefficient \(\log p\,S_{p/G}-\Lambda(p)\), where \(S_X=\sum_{m\mid p,\ m<X}\mu(m)\).

The comparison below is for **each fixed rank \(j\ge2\) separately**, on true squarefree \(p\), and holds at each fixed even target. In particular it is not uniform for growing rank. It allows the *wide* simultaneous-roughness choice, not just the older narrow collar. It makes no claim about the chart-dependent intermediate right component or the total sign.

The common positive counting input is the following. When the actual factor labels split into two true products at angles close to one half, each product contains a prime of fixed positive power. Open that actual prime for Siegel–Walfisz, holding the other labels fixed; within a fixed product interval its restriction is a genuine clipped interval. Ordinary convolution Bombieri–Vinogradov at \(N^{1/2-\epsilon}\) handles the two product arrays. On the right, upper-sieve the real quotient \(s=(N-p)/(qr)\) with genuine moduli \(qr f\le N^{1/2-\epsilon}\), taking level \(.261-\epsilon\) and sieve exponent one third as large. Preserve the local factor \(1/q\) or \(1/r\) if a sieve prime repeats a mark; actual contacts with the \(j\) source primes are accounted for in the positive principal, changing the relative harmonic products by \(O_j(L^{O(1)}/z_0)\), where \(z_0=\exp(L^{.04})\) is the original lower floor. Thus the upper provides the original \(O(\mathfrak S(N)/L)\) after the prime-tag harmonics. This is the actual one-arm sieve, not a signed transfer.

## Double support collar for the simultaneous stronger-floor representative

The fixed-even conclusion on the genuine high-right event also holds with the wider allowed giant threshold of the independently verified two-arm roughness theorem: \(G=\sqrt N\exp(L/v^{1/4})\), \(v=\log\log L\), and both genuine least-prime floors \(\exp(L\sqrt v/\log L)\). More generally write \(\eta=\log(G/\sqrt N)/L\to0\), and suppose that \(\eta L\to\infty\). The proof below uses only the original \(z_0\) for the true p minimum. On the original true high-right event where all the retained right cutoffs clear, the actual fixed even-rank rows give the stronger whole bound
\[
 O_j\!\left(A_0\,\eta(1+\log(1/\eta))^{j-2}\right)+O_{j,F}(NL^{-F})=o(A_0).
\]
For the stated wider \(G\), the bound is \(O_j(A_0 v^{-1/4}(1+\log v)^{j-2})+O_{j,F}(NL^{-F})\). This is a single alternative bound on the same actual rows, not a second credit. The more general displayed rate is understood in the pre-existing support convention \(G\gg \sqrt N\) and with the indicated \(O_{j,F}(NL^{-F})\) arbitrary-log accounting; if \(\eta\) lies below the original minimum angle, the small-minimum case is simply empty. No arbitrary intermediate-right claim is made: in that regime a chart-common absolute \(L^{1+o(1)}\) upper alone need not be dominated by this slower gain.

Let \(T=p/G\), let \(\tau=P^-(p)\) be the actual true smallest prime on a squarefree rank \(j\) row, and put \(t=\log\tau/L\). All rows with prime s have zero right weight; the actual high-right composite weight is \(-\log s\), at most \(L\) in absolute value. In the reassembled selected representative the even opposite bracket is still \(\log p\,S_T\), where \(S_T=\sum_{m\mid p,\,m<T}\mu(m)\); if no giant chart was re-cut first this follows from the same physical identity because every relevant right cutoff is clear on this event.

If \(t\ge\eta\), use the previous true even divisor complement: \(S_T=-\sum_{p/G\le m<\sqrt p,\,m\mid p}\mu(m)\). The real uniformly enlarged collar has logarithmic width \(\eta L+O(1)\); each of the two complementary products has angle \(1/2+o(1)\), hence one genuine prime \(>N^{1/(4j)}\). With all other labels fixed, the designated prime in the divisor collar has reciprocal mass \(O_j(\eta)+O_{j,F}(L^{-F})\) by the usual fixed-positive-power prime PNT, and the complementary designated prime supplies the \(N/L\) source terminal factor. All unmarked true primes lie above \(N^\eta\) in this case, so the other \(j-2\) reciprocal prime sums cost at most \(O_j((1+\log(1/\eta))^{j-2})\), or use the original lower \(z_0\) whenever it is larger. This is the old genuine two-product source with a fixed-radial first product collar, now with the better physical reciprocal sums \(O(1+\log(1/\eta))\).

If \(t<\eta\), use a **different** exact support. Write the true \(m_0,\tau m_0\) pairs:
\[
 S_T=\sum_{\substack{m_0\mid p/\tau\\T/\tau\le m_0<T}}\mu(m_0),\qquad p=\tau m_0 b.
\]
This identity at the literal endpoints is valid for every squarefree \(p\), independently of parity. Since \(p\asymp N\), both \(m_0\) and \(b\) have angle \(1/2+O(\eta)+O(1/L)\); the first lies between \(p/(G\tau)\) and \(p/G\), and \(b=p/(\tau m_0)\) lies between \(G/\tau\) and \(G\), with the inherited endpoint convention. Both products thus have at least one real designated prime exceeding \(N^{1/(4j)}\). In particular this case is empty for \(j=2\), which has only one prime after \(\tau\). For every other fixed even rank, take a finite union of the genuinely labelled subsets for \(m_0,b\) and the two designated factors.

Divide \(0<t<\eta\) into the fixed angle dyads \(h\le t<2h\), with \(h=\eta\,2^{-i-1}\), stopping at the true lower \(z_0\) (or stronger). Each visible dyad satisfies \(hL\gg L^{.04}\) up to an absolute factor, and the genuine reciprocal sum of \(\tau\) in it is \(O(1)\). In a fixed dyad enlarge the actual short support only for the nonnegative counting upper, to
\[
 [cN/(G\exp(2hL)),\, CN/G]\ni m_0.
\]
The first true product array is \(\tau m_0\) with the \(m_0\) interval internal to it, the other is \(b\); these are honest convolution arrays. All nondesignated actual primes may be relaxed to fixed floor \(N^h\) (and the original \(z_0\)) in this nonnegative comparison, so no cross-group ordering constraint is imposed afterwards. The reciprocal mass from the designated prime in \(m_0\), when the other labels are frozen, is \(O_j(h)+O_{j,F}(L^{-F})\), since its real interval after scaling has log width \(O(hL+1)\) and positive-power endpoints. The designated prime in \(b\) supplies the genuine \(N/L\) terminal scale. The other \(j-3\) harmonic factors are \(O_j((1+\log(1/h))^{j-3})\). We have not moved a signed contribution between dyads or used this enlarged upper as a signed principal.

For either case use actual two-product BV and the same true high-right one-arm upper proved above, now before summing the \(O(\log L)\) possible \(h\) dyads. The actual designated prime in each source array again gives uniform positive-power SW, with original units and fixed prime-factor counts, and the first source's internal collar is simply an exact interval after freezing the other labels. Modulus is the original \(qr f\) at the fixed one-arm level \(D=.261-\epsilon\); repeated true q or r in the sieve word retains its local \(1/q\) or \(1/r\) factor. Nonempty source contacts are accounted for as before against their actual reciprocal weight, rather than dropping units in a signed sum. The sieve factor \(O(\mathfrak S(N)/L)\) and the row absolute bound \(2^jL^2\) hold uniformly over these dyads. Finally
\[
 \sum_{h}h(1+\log(1/h))^{j-3}
 \ll_j\eta(1+\log(1/\eta))^{j-3},
\]
by summing the geometric series with the fixed power of its index, so it is bounded by the displayed overall rate. Thus the elementary collar gain survives the wider simultaneous-floor representative without a fixed positive-power p minimum, without a growing-rank assertion, and without silently transferring any high-right sign to intermediate charts.


## Fixed odd ranks too: replace the real endpoint by the true square root

On the same true high-right physical event, fix any squarefree p rank \(j\ge2\), now **even or odd**. The total absolute difference after replacing the no-giant left bracket \(\log p S_{p/G}\) by \(\log p S_{\sqrt p}\) is
\[
 O_j\!\left(A_0\eta(1+\log(1/\eta))^{j-2}\right)+O_{j,F}(NL^{-F}),
 \qquad
 S_X=\sum_{m\mid p,\ m<X}\mu(m).
\]
Here \(p\) is actually composite, so \(\Lambda(p)=0\). The same true physical right bracket \(\Lambda(s)-\log s\) is used before and after; the statement is about the sum of absolute row changes, not a replacement on an arbitrary earlier asymmetric chart. Keep the same high-right threshold and one-arm upper as above.

For true \(t=\log\tau/L\ge\eta\), the exact difference \(S_{p/G}-S_{\sqrt p}\) is simply the signed divisor collar \(-\sum_{p/G\le m<\sqrt p}\mu(m)\), independently of parity. The first half of the already proved double collar applies without change. For \(t<\eta\), pair at **both** cutoffs separately:
\[
 S_X=\sum_{m_0\mid p/\tau,\ X/\tau\le m_0<X}\mu(m_0),
 \qquad X\in\{p/G,\sqrt p\}.
\]
The first support is the one already priced. For the second both true products \(m_0,b=p/(\tau m_0)\) are again at angle \(1/2+O(\eta)+O(1/L)\). On the genuine dyad \(h\le t<2h\), its first product interval is enlarged only for the positive upper to \([c\sqrt N\exp(-2hL),C\sqrt N]\); the second product is the genuine \(b\). Both same real designated prime slots and all reciprocal costs give the same \(O_j(h(1+\log(1/h))^{j-3})\) row upper after the one-arm sieve, and \(j=2\) is still vacuous for this case. The absolute difference is at most the sum of these two positive bounds; no shared signed terms are counted as a further rebate. This proves the replacement for every fixed rank.

Also fix a small positive \(0<\kappa<.05\) and \(j\ge3\). On the genuine \(t\le\kappa\) event, either the original raw fixed-rank bracket at \(p/G\) or its square-root form contributes in absolute value at most
\[
 O_j\!\left(A_0\kappa(1+\log(1/\kappa))^{j-3}\right)+O_{j,F}(NL^{-F}).
\]
Apply the same \(X/\tau\le m_0<X\) support across all \(h\le\kappa\) in either window, taking the limit with \(\eta=o(1)\) as before. Their two genuine matched product groups now have angles \(1/2+O(\kappa+\eta)\), still giving each a true fixed-positive-power designated prime. Summing their \(O_j(h(1+\log(1/h))^{j-3})\) rates proves the asserted cap. For \(j=2\) on this actual small-minimum event the bracket is exactly zero for all large \(N\). This provides selectable fixed-power p-minimum truncation in these genuinely fixed ranks on the high-right event. It is not an unconditional estimate on a joint signed projection with unbounded rank.

### Exact physical signs for ranks three and five after this single replacement

If the largest actual prime \(P\mid p\) is \(>\sqrt p\), all divisors of \(p/P\) and no divisors containing \(P\) enter \(S_{\sqrt p}\); hence it is exactly zero whenever \(p\) is composite squarefree. Assume \(P<\sqrt p\). An equality at any proper divisor is impossible for true squarefree p.

* **Rank three.** The empty subset and all three singletons are below \(\sqrt p\); every pair is above it because its complementary singleton is below. Therefore \(S_{\sqrt p}=1-3=-2\). The genuine changed representative's adverse high-right rank-three mass is thus exactly \(2\log p\log s\) times the actual original nonnegative \(W\) on this physically non-giant rank-three support with s composite, up to the single vanishing collar error above. It vanishes on rank-three rows with \(P>\sqrt p\); it is not a model for the number of retained true rows.
* **Rank five.** Let \(k\) count unordered pairs of the five genuine p-prime factors whose product exceeds \(\sqrt p\). The \(10-k\) smaller pairs and the \(k\) smaller complementary triples enter \(S_{\sqrt p}\); the five true singletons all enter, no four-factor subset enters, and the empty subset enters. Thus \(S_{\sqrt p}=1-5+(10-k)-k=6-2k\). The pair edges counted by k cannot be disjoint: this would force four distinct prime factors to have product greater than p. A family of pairwise intersecting edges either lies in a star or has at most the three edges of a triangle (if \(\{a,b\},\{a,c\}\) and an edge missing a occur, the latter must be \(\{b,c\}\) and any other edge meeting all three is one of these three). Hence \(k\le4\). The case \(k=4\) is exactly the full star, with center at the actual largest prime, because any other center would also force its leaf that is the largest prime to be joined to the other leaves; a literal full star centered at the largest occurs precisely when the largest times the smallest prime exceeds \(\sqrt p\). Said equivalently, if the alleged star center were not largest, the edge joining it to a leaf other than the largest would remain above \(\sqrt p\) after replacing the center by the larger prime, contradicting uniqueness of the star. Thus rank five is adverse only on the true angular sector \(P<\sqrt p<P\cdot P^-(p)\), with value \(S_{\sqrt p}=-2\) there. It is exactly zero when \(k=3\), and favorable (relative to \(C=-\log s\)) when \(k\le2\).

Each statement is a fixed-even-target genuine sector classification, not an estimate of its signed mass except for the actual bounded-rank support errors. In particular it supplies no net sign for all remaining odd ranks, no lower bound on a prime-prime pair count, and no permission to stack the old high-right full composite compensation.
