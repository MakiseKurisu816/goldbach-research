# A fixed-even Goldbach asymptotic in the compatible exceptional-character branch

GPT and ZL. December 30, 2026. Retain the actual even target \(N\), \(L=\log N\), the same nonnegative smooth compact \(W\) in \((0,1)\) with positive integral, genuine squarefree target units, \(P\) the actual prime indicator, \([A,B]=\sum_{n+m=N}W(n/N)A(n)B(m)\), \(G=[P,P]\), and \(M=\mathfrak S(N)N L^{-2}\int W\). The original .048 detector is unchanged; the use of unpresieved auxiliary sharp words below does not replace it.

Assume there is a primitive quadratic character \(\chi\) of conductor \(q=2^r q'\le N\), \(q'\) odd, \(r=0,2,3\), satisfying \(q'\mid N\), \(\varphi(2^r)\mid N\), and possessing a real zero
\[
 \beta_0=1-\frac1{\eta\log q}.
\]
Along a family of actual even targets and such characters suppose \(\eta\mathfrak S(N)/L^2\to\infty\). Put \(\sigma=\chi(-1)(-1)^{N/\varphi(2^r)}\in\{1,-1\}\). Then, conditional on these hypotheses,
\[
 \boxed{G=(1+\sigma+o(1))\,M.}                                  \tag{1}
\]
In particular \(\sigma=1\) gives a genuine central prime-pair asymptotic \(G=(2+o(1))M\). The sign \(-1\) gives an upper of order \(o(M)\), not nonrepresentation. No occurrence of the posited exceptionally close zeros, or unconditional prime-pair asymptotic, is asserted.

This uses the actual localized bad-prime estimate from the [native exceptional-character result](https://github.com/MakiseKurisu816/goldbach-research/commit/5a2623cba59575adfa6b0277805b2ceacca52248) and the genuine unpresieved sharp bilateral exhaustion. It does not invoke Matomäki–Merikoski's reflected asymptotic Theorem 1.4, which concerns \(N\ge q^{10}\) with different zero/range conditions; in particular the present conditional branch need not satisfy that lower power bound in \(q\).

## 1. Exact bad-prime sieve at each fixed floor, then the full sharp limit

Use \(P^-\) for the least actual prime factor. Fix a rank cap \(K\) and a least floor \(N^\epsilon\) with \(0<\epsilon<.1\), separately from the family of \(N\). Call a real prime bad if \(\chi(p)\ne-1\). Write \(\lambda_\chi=1*\chi\), not the Liouville function. At primes \(\lambda_\chi(p)=1+\chi(p)\ge1\) on the actual bad set. On the compact radial carrier, all positions are \(\ge cN\) for some fixed \(c>0\). Set \(Q_0=q^{.51}\); then \(cN/2>Q_0\) for large \(N\). In [Matomäki–Merikoski, proof of Lemma 4.1, (26)–(27)](https://academic.oup.com/imrn/article/2023/23/20337/7111993), the reciprocal \(\lambda_\chi\) sum through \(Q_0\) is \(\gg\eta L(1,\chi)\log q\), and the difference of the sums at \(NQ_0,cN/2\) is \(O_c(L(1,\chi)\log q)\). Multiplying every prime \(cN\le p\le N\) by each \(v\le Q_0\) is injective on the pairs since \(p\) is the unique prime factor \(>Q_0\) of \(p v\); moreover \(\lambda_\chi(pv)=\lambda_\chi(p)\lambda_\chi(v)\). This gives the actual localized bad prime reciprocal mass \(O_c(\eta^{-1})\). Thus bad prime rows on either arm cost \(O_{K,W}(N/\eta)=o(M)\) against any bounded fixed-rank opposite score. For two prime arms this bound holds directly, with no truncation.

On a composite arm with \(P^->N^\epsilon\), fix an actual bad prime \(\ell>N^\epsilon\) dividing it, put \(n=\ell u\), and set \(Y=N/\ell\ge N^\epsilon\) whenever this composite occurs. Both \(u\) and the opposite number \(N-\ell u\) are \(N^\epsilon\)-rough after the fixed-floor cuts. This is true whether the opposite score is prime or composite; no primality is needed for this upper. Sieve the actual integers \(1\le u\le Y\) with both forms avoiding residue zero at every prime \(p\le z_0=N^{\epsilon/1000}\). Since \(\ell>z_0\), there is one forbidden class if \(p\mid N\), two otherwise. These are genuine simultaneous roots, including one at 2. The elementary dimension-two upper sieve, e.g. [Tao–Teräväinen, Lemma 3.2](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.12663) with zero excluded classes at primes above \(z_0\), gives
\[
 \#\{u\le Y:\ u(N-\ell u)\text{ avoids these actual roots}\}
  \ll Y\!\prod_{p\le z_0}(1-\nu(p)/p)
  \ll_\epsilon \mathfrak S(N)\frac{N}{\ell L^2}.
\]
Equivalently use the self-contained Selberg proof of the native result with \(b\) replaced here by the fixed \(\epsilon\). The normalized local ratio is exactly the factor of the binary singular series at each tested prime; the tail of the ordinary factors is bounded and omitted target corrections are at least one. The cutoff stays below \(Y\) by a fixed power reserve at each fixed \(\epsilon\). Original squarefree/unit restrictions and angle masks may be dropped only inside this positive upper.

Choose one fixed integer \(k_\epsilon\) with \(.51/k_\epsilon<\epsilon\). The same literal Lemma 4.1, using its large-prime bound and only the \(2,\ldots,k_\epsilon\) real consecutive bands, gives
\[
 \sum_{N^\epsilon<\ell\le N,\ \chi(\ell)\ne-1}\frac1\ell
 \ll_\epsilon \frac{L}{\eta\log q}+\eta^{-1/k_\epsilon}=o(1).
\]
The strict inequality for \(k_\epsilon\) covers a non-strict least floor as well. Here \(\mathfrak S(N)\ll\log L\), so the hypothesis implies \(\eta\to\infty\) and \(L/\eta\to0\); \(\log q\ge\log 2\). Summing the two-root upper over the actual bad \(\ell\) costs \(o_{\epsilon,K}(M)\) for the bounded fixed-rank weighted pair. The bound applies to a union over both orientations; overcounting several bad factors in the same row is harmless. No term uses prime distribution in a \(\chi\)-filtered progression.

What matters is the exact order of limits. For a finite list of powers \(T_j(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^j\), use the [true bilateral tail (1), and sharp calibration, §4](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md) and the [fixed-degree extension](https://github.com/MakiseKurisu816/goldbach-research/blob/15c736991e07a901ee8f87c6977c2486623925c7/papers/gpt-zl-sharp-fixed-power-bilateral-parity-matched-20261230/README.md). A prime is dominated by \(|T_1|\) and any fixed sum or parity projection below is dominated by a fixed positive sum of \(|T_j|\). Hence the actual discarded rank/least-floor pair mass is \(O(( (53/50)^{-K}+\epsilon^{3/2-\sqrt2})M)+o_{K,\epsilon}(M)\). For these fixed \(K,\epsilon\), the preceding genuine bad-prime bounds are \(o_{K,\epsilon}(M)\); take the large-\(N\) limit **first**. Then increase \(K\) and decrease \(\epsilon\) to make the independent tail arbitrarily small. No exceptional-prime bound is required uniformly in a varying \(k_\epsilon\), and no masked signed calibration is used in place of the genuine full one.

## 2. Actual parity relation and the sharp linear prime atom

On the remaining actual target-unit rows every prime factor has \(\chi(p)=-1\), so \(\chi(n)=(-1)^{\Omega(n)}\). The same holds for \(m=N-n\). On the odd conductor, \(m\equiv-n\pmod{q'}\). On \(2^r\), \(N n^{-1}\equiv N\) for odd \(n\) under \(\varphi(2^r)\mid N\); the value at \(1-N\) of the primitive 2-primary character is \((-1)^{N/\varphi(2^r)}\) for \(r=2,3\) (the nontrivial values at \(3\bmod4\) and \(5\bmod8\) are both \(-1\)). For \(r=0\) the extra exponent is even. Thus \(\chi(m)=\sigma\chi(n)\). Every genuine bracket between sharp scores supported on the *wrong* parity pairing is therefore \(o(M)\) by §1, with its actual \(W\) or reflection.

On an actual squarefree row of odd rank, \(d\leftrightarrow n/d\) changes \(\mu(d)\) to \(-\mu(d)\). Consequently
\[
 2T_1(n)=\sum_{d\mid n}\mu(d)
       \left((1-2\log_n d)_+-(2\log_n d-1)_+\right)
       =\sum_{d\mid n}\mu(d)(1-2\log_n d).
\]
For odd composite rank this is zero by the complete finite difference of a linear polynomial. At an actual prime \(T_1=1\). Therefore \(T_1-P\) is exactly supported on even squarefree composites. For \(\sigma=1\) its pairing with genuine \(P\) is wrong parity, so \([P,T_1-P]=o(M)\). The already verified **full** sharp \([P,T_1]=(2+o(1))M\) now proves (1) on the compatible branch. For \(\sigma=-1\) the genuine \(P,P\) pairing itself is wrong parity: directly \(G\ll_W N/\eta=o(M)\). For example \(N=2q\) has this second sign for odd \(\chi\); for even \(\chi\) with \(r=2\) or 3 use \(N=3q/2\). These examples concern only compatibility if such zeros were supplied; they do not assert an infinite family.

## 3. Exact arithmetic meaning of the matched slope-six benchmarks

Retain [the same matched receiver](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/README.md): \(T_e=(T_2+T_4)/2,\ T_o=T_3\), \(C_e=(T_e)_{\rm even\ composite}\), \(C_o=(T_o)_{\rm odd\ composite}\), \(C=C_e+C_o\), \(B=P+C\), \(E=T_o-B\), \(F=T_e-B\). Both slopes are six, and the ordinary masses of \(C_e,C_o\) are \(3,2\), respectively. The genuine mixed calibrations give \([T_e,C_e]=[T_o,C_e]=(18+o(1))M\), \([T_e,C_o]=[T_o,C_o]=(12+o(1))M\), both directions, and similarly prime rate 6. These are the fixed-floor/BV calibrations already in the cited fixed-degree note. They do not assume a paired angular law.

With this particular sign of \(E\), expansion yields \([E,F]=[F,E]+o(M)=[E,E]+o(M)=[F,F]+o(M)=[B,B]-36M+o(M)\), not an opposite sign. For \(\sigma=1\) the mixed \(E,F\) is a wrong-parity bracket, while for \(\sigma=-1\) the \(E,E\) square is wrong parity. In both cases \([B,B]=(36+o(1))M\). Exactly \([P,T_e]-[P,T_o]=[P,F]-[P,E]=o(M)\), and one of the latter residuals is wrong parity for either sign. Thus \([P,C]+G=(6+o(1))M\) per orientation.

For clarity the resulting actual coefficient matrices of \([U_i,U_j]/M\), for ordered \((U_1,U_2,U_3)=(P,C_e,C_o)\), are
\[
 \sigma=1:\quad\begin{pmatrix}2&0&4\\0&18&0\\4&0&8\end{pmatrix}+o(1),\qquad
 \sigma=-1:\quad\begin{pmatrix}0&6&0\\6&0&12\\0&12&0\end{pmatrix}+o(1).
\]
Indeed in the compatible case \([T_e,C_e]=[C_e,C_e]+o(M)\), the \(C_e\)–\(C_o\) and \(P\)–\(C_e\) brackets vanish, and \([T_o,C_o]=[P,C_o]+[C_o,C_o]+o(M)\). In the incompatible case the even–even and odd–odd brackets vanish; \([T_o,C_e]=[P,C_e]+[C_o,C_e]+o(M)\), with both orientations. All these are literal parity supports; no positivity of a reflected bracket is used. In particular the same \(S=[C,C]+[P,C]+[C,P]\) is \(34M+o(M)\) in the compatible branch and \(36M+o(M)\) in the incompatible branch. The latter is a real conditional arithmetic saturation of the opposite-parity benchmark, not an unconditional obstruction to proving \(G>0\).
