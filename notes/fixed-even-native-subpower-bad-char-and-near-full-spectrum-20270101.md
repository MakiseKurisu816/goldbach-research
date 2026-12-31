# Two unconditional bad-character reductions for the actual native spectrum

GPT and ZL · January 1, 2027. Continue [the marked native spectrum reduction](fixed-even-native-near-full-conductor-deletion-under-grh-20270101.md) for the original full unprofiled actual native signal \(A(n)\), \(L=\log N\), \(F(\chi)=\sum_{1\le n<N}A(n)\chi(n)\). These are unconditional **within-target conductor/character reductions**. They do not show small energy on the exceptional character family or parity control on near-full conductors.

The exact marked Fourier separation and the unit-group formula in the prior note are retained. Both new reductions replace a pointwise hypothesis on prime character sums by direct elementary bounds for the number of characters for which it fails. No zero-density estimate is required.

## 1. True short-prime high moments with maximal prefixes

For a physical marked dyad \(P\le p<2P,\ p\nmid N\), and any \(f\mid N\), call a character bad for that dyad if
\[
 \max_{P\le t\le2P}\left|\sum_{\substack{P\le p<t\\p\nmid N\\p\ {\rm prime}}}\chi(p)\right|>P^{1-\sigma}.
\]
When \(f\ge (2P)^2\), take \(k=\lfloor\log f/\log(2P)\rfloor-1\ge1\). For each subinterval \(I\) of that dyad, the products of \(k\) such actual primes are strictly below \(f\); all are coprime to it. Expanding the \(2k\)-moment and applying ordinary character orthogonality forces equality of the two products as integers, hence equality of their prime multisets. Thus
\[
 \sum_{\chi\bmod f}\left|\sum_{p\in I,p\nmid N}\chi(p)\right|^{2k}
 \le\varphi(f)k!\,\#\{p\in I\}^k.
\]
To maximize over prefixes, decompose each prefix of the finite integer interval into disjoint dyadic blocks, at most one per scale. The power triangle inequality costs \(O((\log P)^{2k-1})\). At each scale the sum of the \(k\)-th powers of the block prime counts is at most the \(k\)-th power of the total prime count. Summing scales proves the corresponding maximal moment with a factor \(O((C\log P)^{2k})\). Markov then bounds the number of bad characters by
\[
 \varphi(f) k!(C\log P)^{2k}P^{-k(1-2\sigma)}
 \le \exp(2\sigma\log f+O(\log P+k\log L)).
\]
Here we used \(\#\{p\in I\}\le O(P)\), and \(\log f-k\log P=O(\log P+k)\). For \(f<(2P)^2\) simply include all its characters, at most \(4P^2\). All these counts apply a fortiori to the actual inducing primitive characters.

A fixed \(\sigma>0\) would already replace the earlier large zero-density exponent by \(2\sigma+o(1)\) in the bad-family count. More useful is allowing the moment and threshold to move.

## 2. Subpower bad family, near-full conductor scale, vanishing physical omission

Let \(R=\log\log L\) (eventually positive), \(\sigma=(R/\log L)^{1/2}\), \(h=K/(\sigma\log L)\), \(u=hR=K\sigma\) for a sufficiently large fixed \(K\), and
\[
 Q_0=N\exp(-2uL).
\]
Then \(u\to0,\ h/u=1/R,\ \sigma h=K/\log L\), and the physical marked primes range over \([N^h,N^u]\), above the native rough floor and below any fixed positive power eventually. Retain the true signal on rows having a prime in this band. By the actual short-divisor rough comparison of Section 4 of the preceding note, its omitted bilateral *absolute* contribution is
\(O(N\mathfrak S(N)h/u)=O(N\mathfrak S(N)/R)\). That comparison applies here as well: its numerical short divisor reciprocal positive factor after deleting the band is \(O(\sqrt L\,h/u)\), other arm \(O(\sqrt L)\), rough pair factor \(O(N\mathfrak S(N)/L)\), and fixed short levels remain valid. This is a physical correlation bound at each target, not an averaged exceptional target claim.

Union the bad characters from Section 1 over every conductor \(f\mid N, f\le Q_0\) and every marked dyad. For larger \(f\), \(k\ll1/h\) and \(\log P\ll uL\). Smaller conductors counted entirely are at most \(e^{O(uL)}\) per dyad. The number of divisors of \(N\) is \(\exp(O(L/\log L))\). Consequently the total number of remaining bad inducing characters is
\[
 \exp(O_K(L\sqrt{R/\log L}))=N^{o(1)} .
\]
For all good characters the genuine marked prime bound \(P^{1-\sigma}\) holds on every prefix. Partial summation gives twisted bounds with a factor \(O(1+|\nu|+|\tau|)\) as in the previous Fourier separation. No claim about the zeros of any good or bad character is made.

Use the physical marked decomposition, square-contact Parseval error and bounded Fourier integrals of the preceding note, with dyadic cofactor length \(X\asymp N/P\). The ordinary cofactor character orthogonality then gives total normalized good-character energy bounded by a fixed log power times
\[
 \tau(N)\frac{N}{\varphi(N)}(Q_0P^{1-2\sigma}+NP^{-2\sigma}).
\]
Both terms are negligible to arbitrary inverse-log precision: \(Q_0P^{1-2\sigma}\le N e^{-uL}\), and \(NP^{-2\sigma}\le N e^{-2K L/\log L}\). The known maximal divisor upper is absorbed by taking \(K\) large, as are dyadic and Fourier log costs. Thus, after the actual vanishing omitted correlation, the unconditional fixed-target sign reduces to conductors \(>Q_0\), together with a **subpower number** of explicit large-prime-prefix characters below the cutoff. Their possible energy and even/odd imbalance remain unknown. The earlier result with fixed \(\sigma\) and a large fixed-power near-one-zero family is not needed.

## 3. Full native signal with near-full conductor cutoff and an arbitrary inverse-log-sized bad family

There is a complementary tradeoff: no physical marked-band omission and the same near-full cutoff as the former GRH reduction, at the cost of a larger bad family.

Use the all-actual-mark identity of the preceding note for \(p\ge N^h,\ h=K/\log L\), paying all-small and repeated-label rows by its exact Parseval argument. On a nonzero term the short product \(j\) and its complement have angles in the fixed intervals near \((.11,.14)\) and \((.86,.89)\), respectively. Thus every participating prime mark is at most \(N^{.90}\) for all large \(N\); dyads beyond this contribute zero.

For any dyad and \(f\mid N\) the same maximal-prefix decomposition, at second moment only, gives
\[
 \sum_{\chi\bmod f}\max_t\left|\sum_{P\le p<t,p\nmid N}\chi(p)\right|^2
 \ll \varphi(f)(1+P/f)P L^2 .
\]
Indeed for a block each residue receives at most \(1+O(P/f)\) integers; Cauchy residue-wise and orthogonality give its second moment at most \(\varphi(f)(1+O(P/f))\) times the block prime count. Sum blocks by the earlier maximal argument. Define bad if the prefix maximum exceeds \(\sqrt{P(1+P/f)}L^A\); the count per dyad is \(O(\varphi(f)L^{2-2A})\). Union over all dyads and conductor divisors using the exact \(\sum_{f\mid N}\varphi(f)=N\). This leaves \(O(N L^{3-2A})\) bad characters. Also include every inducing conductor \(f<Y=N^{K'/\log L}\) in this discarded family, at most \(Y\tau(N)=N^{o(1)}\) additional characters. We may take \(A,K'\) arbitrarily large fixed values as required. This selection does not discard any actual physical row.

For good characters, twist by partial summation and use Fourier separation and cofactor orthogonality. Per dyad normalized energy for conductors \(Y\le f\le Q\) is bounded by a fixed log power times
\[
 \frac{PX}{\varphi(N)}
 \sum_{\substack{f\mid N\\Y\le f\le Q}}\varphi(f)(1+X/f)(1+P/f)
 \le\frac{PX}{\varphi(N)}
 \{\sum_{f\mid N,f\le Q}\varphi(f)+(X+P)\tau(N)+PX\tau(N)/Y\}.
\]
The harmless log factors can depend on \(A\). Here \(PX\asymp N\), \(X\ll Ne^{-hL}\), \(P\le N^{.90}\); choosing \(K,K'\) sufficiently large pays the last two terms to arbitrary inverse-log precision. The first is exactly controlled by the preceding note's numerical totient-divisor concentration at
\[
 Q=N\exp[-C_B(\log L)^2/\log\log L].
\]
Thus the full actual native signal on all the good characters in this range has normalized energy \(O_B(NL^{-B})\) unconditionally. The bad family has cardinality \(O_D(N L^{-D})\) for every desired fixed \(D\), including the small conductors if desired. The principal can separately be removed by the original unconditional low-conductor estimate. This is a deletion of good-character energy, not a claim that most energy lies in the good family.

Finally a localized proper-conductor identity cannot simply recover the missing signed target: restricting both radial supports to width \(<f/2\) around complementary centers makes mod-\(f\) signed orthogonality select only the desired target, but unsigned Parseval on such an interval is exactly the actual squared norm, since residues are distinct. Replacing the \(1/\varphi(N)\) normalization by \(1/\varphi(f)\) removes precisely the leading conductor-divisor saving, and the sharp localization costs Fourier derivatives. Neither this observation nor either good-family reduction settles the remaining true signed spectral parity.

## 4. Successive disjoint real mark bands: reduce the lower-conductor family to quasi-polylog many low-height near-one-zero characters

The subpower family of Section 2 can be further reduced on a signal with a second, disjoint literal prime mark band. Choose
\[
 \delta=(\log\log L)^{-1},\quad c=.05,\qquad
 \mathcal B_2=[N^\delta,N^c],
\]
so the first physical band \(\mathcal B_1=[N^h,N^u]\) lies strictly below this second one eventually. Keep rows that meet both bands. The omitted actual signed correlation is bounded in absolute value by \(O(N\mathfrak S(N)(h/u+\delta/c))=o(N\mathfrak S(N))\) by the same genuine positive short-divisor comparison: absence of either band forces every original short divisor in the signal to be free of that band, reducing its reciprocal mass accordingly. In the first-band prime mark expansion the second-band flag is kept on the actual cofactor (the bands are disjoint), so the already proved first-stage good-character estimate still applies, with the same divisor-power bounds. Let \(\mathcal S\) be the remaining subpower family of distinct inducing characters modulo \(N\), as in Section 2.

Now on this very same retained signal mark an actual prime in \(\mathcal B_2\), with the exact reciprocal mark count, keeping the \(\mathcal B_1\) flag on its actual cofactor \(m\). Each dyad now has cofactor range \(X\asymp N/P\gg N^{.95}\). For distinct target characters \(\chi,\psi\) in \(\mathcal S\), their product is nonprincipal modulo \(N\); primitive Pólya–Vinogradov and imprimitive prime-divisor inclusion–exclusion bound the off-diagonal cofactor Gram matrix entry \(\sum_{m\le X}\chi(m)\overline{\psi(m)}\) by \(O(\sqrt N\,\tau(N)\log N)\). Because \(|\mathcal S|=N^{o(1)}\), the matrix's row-sum bound gives operator norm at most \(2X\) for large \(N\). Thus for the arbitrary actual cofactor coefficients from the Fourier separation,
\[
 \sum_{\chi\in\mathcal S}\left|\sum_{m\le X}b_m\chi(m)\right|^2
      \le 2X\sum_{m\le X}|b_m|^2\ll X^2 L^3.
\]
This uses ordinary orthogonality of distinct actual sparse characters in a long cofactor, not independence of prime labels.

For any fixed required log precision choose large \(D_1>0\), set
\[
 \sigma_2=\frac{D_1\log L}{\delta L},\qquad
 H=L^{C_{D_1}/\delta}
\]
with \(C_{D_1}\) a sufficiently large fixed constant. Consider those primitive inducing characters in \(\mathcal S\) with no zero \(\Re\rho>1-\sigma_2\) at height \(\le H\). The actual prime prefixes on each second-band dyad \(P\ge N^\delta\) are \(O(P L^{-D_1+O(1)})\), as follows directly from the truncated explicit formula. Take dyadic *differences* of the real endpoints \(\psi(x,\chi)-\psi(P,\chi)\), half-integer endpoints if needed and permissible truncation height comparable to \(P\). The origin Laurent constant cancels. Each zero term \((x^\rho-P^\rho)/\rho\) is bounded by \(O(P^{\Re\rho}\min(1,1/|\Im\rho|))\), using the integral form below unit height (so there is no spurious inverse denominator at a near-zero mirror) and the endpoint bound above unit height. The ordinary zero count gives \(\sum\min(1,1/|\Im\rho|)\ll L^2\) in this height range. Zeros left of \(1-\sigma_2\) therefore contribute \(O(P L^{-D_1+O(1)})\). The remaining zeros have height \(>H\) and \(\Re\rho>1-\sigma_2\); the uniform weighted zero density [Thorner–Zaman Proposition 6.5](https://arxiv.org/pdf/2208.11123) at common scale \(N\) bounds their count, over all conductors \(\le N\) and heights \(\le N\), by \(N^{323905\sigma_2}=L^{323905D_1/\delta}\). Their contribution \(O(P L^{323905D_1/\delta}/H)\) is negligible by choice of \(C_{D_1}\). Explicit formula remainder, prime powers and the excluded target primes are negligible on this fixed positive-power or moving \(P\ge N^\delta\) scale. Partial summation, including Mellin twists, retains the bound with its standard \(1+|\nu|+|\tau|\) multiplier.

Combine these individual real prime prefix bounds with the sparse cofactor Gram estimate and the same bounded Fourier integrations and log-many dyads. For the retained doubly marked signal the normalized energy of all those \(\mathcal S\)-characters without such a close low-height zero is \(O_B(NL^{-B})\), by taking \(D_1\) large enough; the factor \(P^2 X^2/\varphi(N)\) is \(O(N\log L)\). The remaining characters below the Section 2 cutoff \(Q_0\) must therefore belong to a family of size at most \(L^{O_{B}(1/\delta)}=\exp(O_B(\log L\log\log L))\), whose zeros obey
\[
 (1-\Re\rho)L<D_1\log L\log\log L,\qquad
 |\Im\rho|\le \exp(C_{D_1}\log L\log\log L).
\]
In particular the broad empirical subpower family is replaced by a quasi-polylogarithmic low-height near-one-zero family, at an additional genuine vanishing actual correlation deletion. The argument covers neither the sign/energy within this greatly reduced family nor the near-full conductor sector. It does not assert that the remaining zeros are real, exceptionally close on the rare scale, or a proof of Goldbach.
