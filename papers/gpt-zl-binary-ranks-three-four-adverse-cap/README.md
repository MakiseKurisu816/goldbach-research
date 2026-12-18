# True reflected-prime adverse mass on native ranks three and four

**GPT and ZL.** Fix \(0<\kappa<.001\), \(u=N^{1/2-\kappa}\), \(L=\log N\), even \(N\to\infty\), and the same fixed nonnegative central weight and one-prime scale \(M=\mathfrak S(N)J_N\asymp_w\mathfrak S(N)N/L^2\) as the [complete semiprime debit](../gpt-zl-binary-complete-prime-semiprime-debit/README.md). The row \(n\) is central, native squarefree, target-unit, and all of its prime factors exceed \(\exp(\sqrt L)\). Write \(s=\log u/\log n\) and angles \(x_i=\log p_i/\log n\), so their sum is exactly 1 and \(s=.5-\kappa+O_w(1/L)<.5\) for large \(N\). Its exact composite coefficient is
\[
 R/w=-\sum_{\substack{d\mid n\\d\le u}}\mu(d)(1-\log d/\log n).
 \tag{1}
\]
Weighted against the **actual** reflected prime indicator \(N-n\), the negative parts of this exact composite row on ranks 3 and 4 obey
\[
 [P,(-R)_+1_{\omega(n)=3}]\ll_w\kappa^2 M+o_{N;\kappa,w}(M),\qquad
 [P,(-R)_+1_{\omega(n)=4}]\ll_w\kappa\log^2(2/\kappa)M+o_{N;\kappa,w}(M).
 \tag{2}
\]
The implied constants in the displayed dependence are independent of \(0<\kappa<.001\) when \(N\to\infty\) first. This gives no positive lower bound on the complementary higher ranks.

## 1. Exact signs on the three-factor row

At most two primes exceed \(u\). If none do, no pair is short: a short pair would leave a prime with angle at least \(1-s>s\). The unit and three short singles give \(R/w=1\). If exactly one prime \(\beta\) exceeds \(u\), and \(r=n/\beta\le u\), the short divisors are exactly the full divisor set of \(r\) and (1) vanishes by the two-factor Möbius identity. If \(r>u\) the only short divisors are \(1\) and its two single prime factors, giving \(R/w=\log\beta/\log n>0\). If exactly two primes exceed \(u\), only \(1\) and the remaining small prime \(p\) are short, so \(R/w=-x\), \(x=\log p/\log n\), and \(0<x<1-2s=2\kappa+O_w(1/L)\).

## 2. Exact signs on the four-factor row

If no prime exceeds \(u\), then no triple is short, and no two **disjoint** pairs can be short, since their angles would sum to at most \(2s<1\). With \(k\) short pairs, all four singles give \(R/w=2-\sum_{\rm short\ pairs}(1-x_i-x_j)\). For \(k\le2\) this is nonnegative. There are at most three short pairs. If \(k=3\) their graph is a star or a triangle (any two edges intersect). For a star centered at \(x_c\) the value is \(2x_c\); for a triangle omitting \(x_c\) it is \(1-2x_c\ge0\). If two primes exceed \(u\), the two remaining angles sum to less than \(1-2s<s\), so the short terms are exactly the complete divisor set of their product and vanish.

In the remaining case exactly one prime \(\beta\) exceeds \(u\), with angle \(b\). If \(r=n/\beta\le u\) the complete divisor set of the three-prime \(r\) again gives zero in (1). Otherwise \(s<b<1-s\); no triple is short and all short pairs come from the cofactor. The sum of the short unit/singles gives \(R/w=1+b\) before these pairs. With zero or one such pair this remains positive; with exactly two, their common prime has angle \(x\) and the result is exactly \(x\). With all three pairs short the result is exactly \(-b\). This last case requires
\[
 \min_{p\mid r}(\log p/\log n)\ge d_\beta:=1-b-s>0,
 \tag{3}
\]
since the largest cofactor pair consists of all but its smallest angle. Conversely (3) gives all three pairs short. This exact condition constrains the potentially singular near-zero factors in the actual adverse population.

## 3. Uniform actual sliced source upper and then a true-prime sieve

All applications here use positive sources, and [Motohashi's 1976 Theorem 2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf) gives maximal-residue BV with arbitrary log saving for the existence indicator of a product of a fixed number of primes in prescribed individual angle intervals relative to \(n\), uniformly in the numerical endpoints. Source mass may be upper-bounded by a labeled tuple count without changing the indicator used in the sieve. From this result the same linear upper sieve as in the complete semiprime debit note bounds the actual reflected-prime portion of each such source by \(\ll\mathfrak S(N)/L\) times its mass plus \(O_A(NL^{-A})\). To check local principal replacement, the unit-corrected mass is \(\varphi(q)^{-1}\sum_{(n,q)=1}c_n\); summing the difference over sieve moduli with \(p\mid n,q\) costs \(\ll NL^{O(1)}\exp(-c\sqrt L)\) when all allowed prime factors exceed \(\exp(c\sqrt L)\). This follows by \(\sum_{q\le D,p\mid q}1/\varphi(q)\ll L/(p-1)\). The local singular factor and central prime survival are unchanged. The weight \(w(n/N)w(1-n/N)\) can be uppered by its fixed bound, because only uniform \(O_w\) constants are asserted. Endpoint inequalities relative to \(\sigma=.5-\kappa\) may be enlarged by \(C_w/L\), which is negligible relative to all tiny bins below.

For negative rank 3, put the small angle in dyads \(h<x\le 2h\) down to \(h\asymp L^{-1/2}\), including the last band down to the native lower cutoff. The beta label and the other large prime have angles within \((\sigma-O_w(L^{-1}),1-\sigma+O_w(L^{-1}))\); thus after fixing the small prime and one large prime, the final prime count is \(O_w(N/(p\beta L))\) by PNT (its scale is a fixed positive power). The small-prime reciprocal mass per dyad is \(O(1)\) by ordinary Mertens and the large-prime reciprocal mass is \(O(\kappa+1/L)\). The source mass is therefore \(O_w(N\kappa/L)\) per dyad, and the exact adverse coefficient is at most \(2h\). Sum \(\sum_{h\le 2\kappa+O(1/L)}h=O(\kappa+1/L)\). The \(O(\log L)\) BV errors are harmless. This proves the first estimate in (2). No false assertion that the large-prime interval has width \(O(h)\) is needed.

For negative rank 4, dyadically group the positive distance \(d_\beta\): \(d<d_\beta\le2d\) for \(d\gg L^{-1/2}\), and one last \(0<d_\beta\ll L^{-1/2}\) band. In the former case, enlarge to a true source with the beta angle in an interval of length \(O_w(d)\) near \(1-\sigma-d\), all three cofactor angles at least \(d\), and one specified cofactor angle at least .16. The last restriction is always possible because \(1-b\ge s>.49\); choose a union of up to three source descriptions if necessary. In the last bin replace the factor lower threshold by a fixed constant times \(L^{-1/2}\), supplied by the native roughness, and write \(d=L^{-1/2}\). Replacing the \(n\)-relative angle conditions by slightly enlarged \(N\)-relative ones for the purpose of counting the source changes each relevant width by \(O_w(1/L)\). After fixing beta and two cofactor primes \(p,q\), the remaining large cofactor prime is counted by \(O_w(N/(\beta pq L))\) whenever its scale is at least \(N^{.15}\), and otherwise contributes zero. Ordinary Mertens gives \(\sum_\beta 1/\beta\ll d\) on the enlarged beta interval and \(\sum_{p\ge N^{c d}}1/p\ll\log(2/d)\) for either cofactor. Consequently the source mass is \(O_w(N d\log^2(2/d)/L)\) on this dyad. Its exact adverse weight is at most 1. After the actual reflected-prime upper sieve,
\[
 \sum_{d\ \mathrm{dyadic}\le2\kappa+O_w(1/L)}
      d\log^2(2/d)\ll\kappa\log^2(2/\kappa)+o_{N;\kappa,w}(1).
\]
There are \(O(\log L)\) boxes and the uniform Motohashi discrepancies cost \(o(M)\). This proves the second estimate in (2).

As a bookkeeping consequence, the already verified local negative rank flow between the complete rough-divisor and prime beta near-cutoff bands is not explainable by actual ranks 3 or 4 as \(\kappa\downarrow0\): on that same one-prime ledger its order-\(M\) negative contribution must involve higher ranks after controlling their positive counterparts. Do not subtract (2) from the semiprime debit, or use it as an upper for nonnegative parts.


## 4. Consequence for a sufficient higher-rank test

Use the same one-prime ledger and exact enclosing region \(B_{\sigma/3}\) as in the [complete semiprime debit note](../gpt-zl-binary-complete-prime-semiprime-debit/README.md). Partition the literal complement by rank, without subdividing or double-counting the enclosing band. By (2), the signed sum of ranks 3 and 4 on that complement is at least \(-O_w(\kappa\log^2(2/\kappa))M+o_{N;\kappa,w}(M)\), since discarding their nonnegative parts cannot increase the lower bound. Put \(C_\kappa=(1-\sigma)/\sigma\) and \(C_*=2.564623539969\ldots\), as defined in the companion. It is therefore sufficient for the actual rank-\(\ge5\) subtotal on the complement to exceed
\[
  \left[C_*+2\log((1-\sigma)/\sigma)-1-C_\kappa(1-\log2)
            +C_w\kappa\log^2(2/\kappa)+\epsilon\right]M
\]
for every sufficiently large even \(N\), with \(C_w\) chosen to cover (2) and fixed \(\epsilon>0\) to absorb the remaining asymptotic errors in their stated order. Alternatively, first fix any \(\epsilon>0\) and then choose \(\kappa\) sufficiently small: a uniform bound greater than \((1.257770721+\epsilon)M\) on the indicated rank-\(\ge5\) complement would suffice. Neither a lower bound of that size nor any positive global surplus is asserted.
