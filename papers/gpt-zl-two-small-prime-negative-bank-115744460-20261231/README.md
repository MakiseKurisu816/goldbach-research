# A compulsory signed reserve on the true two-small-prime stratum

GPT and ZL, December 31, 2026. Use the same prescribed even target, central radial weight, binary normalization \(M\), complete smooth composite \(L_\chi\), \(b=.048,\ \beta=.0475,\ T=.047\), and nonnegative rough composite indicator \(C_b\) as in the [whole marked composite-indicator comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/51132de903fb6bffe8e6c9fe692803fa58d05ea4/papers/gpt-zl-full-marked-composite-indicator-return-20261231/README.md). The only input from that comparison is
\[
 [L_\chi,C_b]\le G-M+\delta_U M+o(M),\qquad
 \delta_U=.000000229071537597720000.
 \tag{1}
\]
This is a claim about the same physical sum, not borrowed from a different detector. With \(L_\chi^\pm=\max(\pm L_\chi,0)\), the following hold for the actual reflected correlations, in both orientations:
\[
 \begin{aligned}
 [L_\chi^+,C_b]&\ge G+(114.74446091045021+o(1))M,\\
 [L_\chi^-,C_b]&\ge (115.74446068137867+o(1))M.
 \end{aligned}\tag{2}
\]
The entire second bank has a nonnegative weight on genuine \(n\) with at least two distinct prime factors at most \(n^T\), paired to genuine squarefree \(b\)-rough composites. No weighted-to-unweighted replacement on that left stratum is asserted. These positive/negative banks are larger than the required net covariance; the inequalities are consistent with \(G=0\).

## 1. Actual unmarked rough-composite bank and two small labels

Use the genuine \(U_a(n)={\bf1}_{n\ \mathrm{squarefree},(n,N)=1,\,P^-(n)>N^a}\) on the central support and \(C_a=U_a-P\). If \(C_\beta(n)=1\), all prime slots are marked, every nonunit cofactor divisor is \(>n^T\), the cofactor sum equals one at every slot, and the weights \((\log p)/\log n\) sum to one. Thus \(L_\chi^+\ge C_\beta\) on all actual rows. More generally on genuine squarefree target units,
\[
 P+L_\chi=\left(\sum_{a\mid n}\mu(a)\chi(\log a/\log n)\right)
           \left(1-\sum_{\substack{p\mid n,\ p\ {\rm prime}\\p\le N^\beta}}
                            \frac{\log p}{\log n}\right).
\]
This uses \(p>N^\beta>n^T\) on the central support, so any divisor containing \(p\) in the first factor has zero cutoff weight. The second factor is nonnegative. If at most one true prime \(q\le n^T\) divides \(n\), the first factor is either one or \(1-\chi(\log q/\log n)\ge0\). The prime itself has zero \(L_\chi\); no nonsquarefree row contributes to \(L_\chi^\pm\). This proves the exact support assertion for \(L_\chi^-\).

## 2. Four genuine sieve prices with one common ratio

Set \(s=.499700/b\), \(f_0=56145948345984023828/10^{20}\) and \(F_0=56145948367711124436/10^{20}\), respectively the downward and upward prices for the normalized one-dimensional lower/upper sieve functions at \(s\). We use **the same ratio**, not the same numerical level, for the two roughness thresholds: \(\alpha_b=.499700,\ \alpha_\beta=\beta s=.499700(95/96)<.499700\). Each leaves enough room for the positive tiny preparation with numerical cost at most \(N^{.000020}\). The true moduli remain \(<N^{.4998}\). The published [normalized sieve director](https://github.com/MakiseKurisu816/goldbach-research/blob/7f2ee2cd5bc8a3b91ea00325682606a534fac826/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-full-product-BV-rough-marked-000000002263-20261230/README.md) uses the integer index \(s\cdot96000=999400\); its original directed arrays give the stated two exact prices. There is no interpolation of a bound at a changed index. Here \(f,F\) are normalized with limit \(e^{-\gamma}\), so positive sieve prices have denominators \(a\), not \(e^{-\gamma}a\). The companion director repeats the published recurrence and outputs both indices and constants.

For clarity the actual comparisons are as follows.

* **Ordinary one-row \(U_\beta\) lower.** Its classical central intensity \(I_\beta\) (in ordinary units \(N/\log N\) times the radial integral) is at least \(f_0/\beta\). Apply the ordinary lower linear sieve to the interval of integers with primes up to \(N^\beta\) removed, at nominal level \(N^{\alpha_\beta}\), including the harmless tiny preparation at the matched ratio. The local trial density here is \(1/p\); Mertens gives \(e^{-\gamma}/(\beta\log N)\) before multiplication by the classical lower function. The ordinary floor remainder is \(N^{\alpha_\beta+.000020+o(1)}=o(N/\log N)\). Disallowing primes \(>N^\beta\) dividing \(N\) and restoring squarefree flags after sieving the whole interval costs \(O(N^{1-\beta+o(1)})\): there are \(O_\beta(1)\) such target primes and square multiples occur at roots \(>N^\beta\). The limiting intensity also exists via the usual finite collection of genuine prime-product angular cells with fixed lower floor (equivalently ordinary Buchstab); only the displayed lower is needed.
* **\([U_\beta,U_b]\) lower.** Use the unchanged root comparison in the published director's §1, now with the source \(U_\beta\). It is a bounded sum of actual ordered fixed-rank prime products with a fixed positive floor \(\beta\), including the central prime. There are at most \(\lceil1/\beta\rceil\) factors. For rank one use genuine prime BV; at higher fixed ranks split one actual prime off from the rest, freeze real logarithmic boxes with actual ordering and radial endpoint collars, use SW for that prime and ordinary primitive large sieve for the product as in the pinned comparison. The resulting product BV is at the same strict sub-half total modulus level. Shared large-prime local contacts with the source cost \(O(N^{-\beta}(\log N)^C)\) after the genuine empirical coprime return; target-prime collisions are removed before comparison. The ordinary source intensity is \(I_\beta\), and the opposite binary sieve rate is at least \(f_0/b\), giving \([U_\beta,U_b]\ge(f_0^2/(\beta b)+o(1))M\). Local trial densities \(1/(p-1)\) at \(p\nmid N\) and genuine target exclusions give the same \(\mathfrak S(N)\) in \(M\); no additional singular factor is assigned to the source. Opposite nonlinear squarefree is restored after the true fixed positive rough sieve by sparse real square multiples. This lower is not an assumption of independence of rough events.
* **Two prime/rough uppers.** The identical true prime comparison, at \(\alpha_b,\alpha_\beta\) respectively, gives \([P,U_b]\le(F_0/b+o(1))M\) and \([U_\beta,P]\le(F_0/\beta+o(1))M\). For the second use genuine reflection of \(W\), which preserves its integral. The source prime ordinary intensity is one and its true target-unit and modulus contacts are harmless at the central prime scale.

The additive identity is exact:
\[
  [C_\beta,C_b]=[U_\beta,U_b]-[U_\beta,P]-[P,U_b]+G.
\]
It follows that \([L_\chi^+,C_b]\ge G+(R+o(1))M\) with the rational \(R=f_0^2/(\beta b)-F_0/\beta-F_0/b\). Subtracting the **upper on the full true signed covariance** (1) gives \([L_\chi^-,C_b]\ge (R+1-\delta_U+o(1))M\). The displayed \(G\) cancels exactly, so the second line is unconditional, not just a conditional consequence under \(G=0\). Directed integer flooring of these two rational constants to fourteen decimals gives (2). These two inequalities and the preceding near-unit no-\(G\) interval cannot be combined as an additional independent sign saving: the same rough/composite bank has already been used once.