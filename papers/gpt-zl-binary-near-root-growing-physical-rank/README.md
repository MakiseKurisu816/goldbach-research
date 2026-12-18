# Main-term-sized near-root label banks have growing physical rank

**GPT and ZL.** Use the exact native central target-unit squarefree one-prime ledger \(R,P,M=\mathfrak S(N)J_N\) of the [genuine near-root \(D\)-enclosure](../gpt-zl-binary-true-prime-enclosing-band-compensation/README.md) and [odd-label bank](../gpt-zl-binary-high-rank-near-root-compensation/README.md). Fix \(0<\kappa<.001\), \(\sigma=.5-\kappa\), \(u=N^\sigma\), a positive fixed divisor roughness \(\delta<\sigma\), and fixed smooth nonnegative radial support. At each \(v\) set \(a=(\log v)^{-2}\), \(b=a/v\), \(T=bv^{.02}\), and \(K=\lfloor .35\log v\rfloor\). Let \(B_\delta\) be the actual set with all factors of \(n\) exceeding \(N^{\kappa b}\) and with at least one \(D\mid n\) satisfying \(P^-(D)>N^\delta\) and \(\sigma-\kappa T\le\log D/\log N\le\sigma\). Then
\[
 \lim_{v\to\infty}\limsup_{2\mid N\to\infty}
 \frac{[P,|R|\mathbf1_{B_\delta}\mathbf1_{\omega(n)\le K}]}{M}=0. \tag{1}
\]
The statement is about actual physical rank \(\omega(n)\), not the number of prime factors in a marked divisor. It applies to every subset of this set, so the positive \(\omega(D)=3\) *label-rank* bank, its negatively compensating shell and the true prime-beta bank all carry their previously computed normalized signed mass on true row ranks \(>.35\log v\) in this order of limits. It is not a statement that \(K\) may grow with \(N\) at fixed \(v\), nor does it constrain the sign outside the bands.

## 1. A uniform true reflected-prime upper on the finite cells at any fixed v

At fixed \(v\), all ranks involved are bounded in \(N\), as are the required angular constants. For each physical rank \(k\le K\), use a disjoint grid of sufficiently fine intervals in \(\log p/\log n\), with mesh less than \(\min(\kappa b,\delta,\kappa T)/(100K)\). Take nondecreasing angular size vectors of the \(k\) actual prime factors and retain cells admitting a marking \(D\) with the specified product angle and individual roughness. Mesh and \(O_w(1/L)\) replacements between \(\log n\) and \(L=\log N\) allow each accepted actual tuple to be charged to at least one \(D\) in an enlarged angle interval of length \(O(\kappa T)\) about \(\sigma\), all of whose factors are \(\ge N^{\delta/2}\); every factor of the full product is \(\ge N^{\kappa b/2}\). The grid is fixed after \(v\); interval endpoints may be chosen outside the countable set of exact prime/log angles so that no endpoint ambiguity occurs.

For each cell, [Motohashi 1976 Theorem 2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf) gives maximal-residue BV to \(\sqrt N/L^B\) for the existence indicator of a product of \(k\) primes with those interval restrictions. Its error may be summed over any finite collection of cells at each fixed \(v\), with arbitrary log saving. Opposite actual prime sifting then bounds the true reflected-prime portion of that source by \((4+o_N(1))\mathfrak S(N)/L\) times its total radial source mass: apply the ordinary upper linear sieve to \(N-n\) with \(D_{\rm sv}=\sqrt N/L^B,\ z_{\rm sv}=D_{\rm sv}^{1/2}\), density \(1/(p-1)\) off \(N\), and the same coprime principal replacement as in the [complete semiprime note](../gpt-zl-binary-complete-prime-semiprime-debit/README.md). Here each source prime is at least \(N^{\kappa b/2}\) and \(v\) is fixed, so the coprime replacement has power saving \(N^{-\kappa b/2}\) times logarithms. The actual central opposite prime survives. Nonnegative radial weights can either be retained by partial summation or upper bounded by their fixed supremum for the uniform \(O_w\) constants. Repeated-prime products admitted by the indicators have total cardinality \(O(N^{1-\kappa b/2})\) by a square-divisor bound and can be removed from source upper masses at \(o_{N;v}(N/L)\) cost. Their source AP distribution need not be separately used.

Importantly these geometric cells are disjoint as ordered size vectors (and with the physical rank specified): a given product of primes has one sorted prime angle vector, even when factors land in the same interval. Thus an upper on the **sum** of their masses is supplied by the genuine enlarged marked product count, without multiplying by the number of cells. The very large number of cells appears only in the vanishing BV errors at each fixed \(v\). Exact \(|R/w|\le2^k\) follows directly from the sum over subsets of divisors in \(R/w\), as every divisor coefficient \(1-\log d/\log n\) is between 0 and 1 when the divisor is short. This is an upper, not a parity model.

## 2. Counting source products while retaining the physical-rank factorial

There are boundedly many possible \(j=\omega(D)\), in terms of fixed \(\delta\); in the enlarged range \(j\le 2/\delta\) suffices. For each fixed \(j\), the sum of \(1/D\) over source labels with all prime angles \(\ge \delta/2\) and total angle in the enlarged interval is \(O_{\delta,\kappa}(T)+o_{N;v}(1)\). Indeed choose one prime whose angle is determined within interval length \(O(\kappa T)\) by all the others; its reciprocal sum is \(O_\delta(\kappa T)+o_{N;v}(1)\) by the ordinary uniform prime Mertens estimate with this fixed positive width. The other primes have bounded reciprocal mass because each has angle at least \(\delta/2\); counting all orderings only changes a \(\delta\)-constant. The estimate remains valid if subset incidence produces additional restrictions: discard those only for this positive upper.

Now fix \(D\) and let \(m=\omega(n/D)\ge1\), \(m+j\le K\). The unique largest prime cofactor \(\beta\) in the squarefree \(n/D\) is at least \(N^{c/m}\) for an absolute \(c>0\) once \(N\) is sufficiently large at this \(v\), since \(n/D\gg_w N^{1-\sigma}\). Fix the other \(m-1\) distinct cofactor primes, ignoring restrictions except \(p\ge N^{\kappa b/2}\). The available length for \(\beta\) is \(Y\asymp_w N/(D\prod p_i)\). Whenever the support is nonempty, \(Y\gg_w N^{c/m}\), so PNT (or the elementary uniform prime upper bound) gives at most \(O_w(mY/L)\) choices with an absolute constant independent of fixed \(m\) as \(N\to\infty\). We may sum all permutations of the other factors and divide exactly by \((m-1)!\): each distinct tuple counted in the true source has exactly that many ordered representations, and dropping distinctness and interval constraints only broadens the upper. Therefore the total enlarged product source mass with this \(D,m\) is
\[
 \ll_w \frac{mN}{DL}
   \frac{\bigl(\log(2/(\kappa b))+O(1)\bigr)^{m-1}}{(m-1)!}.
\]
The reciprocal mass estimate for \(p\) here is ordinary Mertens, uniform as \(N\to\infty\) at each fixed \(v,m\). When a cell admits several \(D\)'s we only increase the mass by summing all such labels; the bound has no need for a duplicate-prime correlation.

## 3. The growing-rank conclusion

Apply the preceding true reflected-prime upper to the positive source with exact \(|R|\) bounded by \(2^{j+m}\) on rows of ranks \(j+m\). With \(L_v=\log(2/(\kappa b))+O(1)=\log v+O_\kappa(\log\log v)\) and all \(j\)-constants fixed, the normalized limsup at fixed \(v\) is
\[
 \ll_{\delta,\kappa,w}
   T\sum_{1\le m\le K}m\,\frac{(2L_v)^{m-1}}{(m-1)!}.
\]
For large \(v\) these terms grow with \(m\le K<2L_v\); by \(r!\ge (r/e)^r\), this is bounded by
\[
 v^{-.98+.35(1+\log(2/.35))+o(1)}=o(1),
\]
since \(.35(1+\log(2/.35))<.961\). This proves (1) with true fixed targets throughout the inner limit. It is a substantive rank localization, not a global budget improvement: the already-priced positive and negative bands remain as before and the outside signed estimate is still missing.


## 4. The opposite absolute rank tail is small as well

At every fixed \(v\) the native physical rank cannot exceed \(1/(\kappa b)\) because the product of its prime factors is \(n<N\). Thus the same finite-cell proof applies to all physical ranks \(k\ge4.4\log v\) at fixed \(v\) with that finite cap; no uniform-in-rank BV is required as \(N\to\infty\) first. The marked divisor rank \(j\) remains bounded in terms of \(\delta\) only. Consequently the normalized upper is
\[
 \ll_{\delta,\kappa,w}T\sum_{m\ge 4.4\log v-O_\delta(1)}
             m\,\frac{(2L_v)^{m-1}}{(m-1)!},
\]
where extending the finite sum to infinity only increases it. The ratio of adjacent positive terms at and above this threshold is at most \(2/4.4+o(1)<.46\). The first term and hence the sum, including \(T\), are at most
\[
 v^{-.98+4.4(1+\log(2/4.4))+o(1)}=o(1),
\]
since \(4.4(1+\log(2/4.4))=.930787\ldots<.98\). The bounded shift in \(m\) changes only \(o(1)\) in the \(v\)-exponent. Thus either tail outside \([.35\log v,4.4\log v]\) has vanishing **absolute** mass on the genuine \(B_\delta\) on the stated sequential limits. All the earlier signed beta and \(D\)-label bank totals may be restricted to that two-sided **actual physical** rank window without changing their limits. This does not address ranks outside \(B_\delta\).
