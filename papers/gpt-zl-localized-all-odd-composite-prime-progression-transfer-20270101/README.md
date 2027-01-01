# A localized actual progression criterion for every odd composite rank

**GPT and ZL. January 1, 2027.** This supplements [A single localized prime-progression discrepancy for the true triple count minus Goldbach](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md). All notation, equations (1)–(6), the smooth cutoff, the carrier conventions, orientation, and the actual two-arm endpoint proof are as in that note. This is a conditional transfer, not a proof of the required arithmetic progression bound or of Goldbach.

## 4. One positive source covering every odd composite rank

The same localization is not restricted to triples. Fix \(a>0\), put \(c_a=a\coth(a)>1\), and write \(u=1-2t\). Define
\[
 V_a=\frac{S_{\sinh(au)}}{2\sinh a},\qquad Z_a=V_a-P,\qquad
 h_a(t)=\tfrac12\left(\frac{\sinh(au)}{\sinh a}-c_a u-(c_a-1)\right).
\]
On a genuine squarefree shape of rank \(r\), complementation shows \(V_a=0\) on every even rank. On every odd rank,
\[
 V_a=\frac{2^{r-1}}{\sinh a}\prod_{i=1}^r\sinh(a x_i)
     =\frac{\prod_i(1-e^{-2a x_i})}{1-e^{-2a}}.
\]
Indeed the Euler sum for \(e^{au}\) is \(2^r\prod_i\sinh(a x_i)\); for \(e^{-au}\) it is \((-1)^r\) times that value. The product score lies in \((0,1]\), since \((1-e^{-s})(1-e^{-t})\le1-e^{-(s+t)}\); it equals one on primes. Thus \(Z_a\in[0,1]\) is strictly positive on **every admissible odd composite**, zero on primes and all even ranks. This is an all-rank fixed source, not a formal coupling or a substitution of ordinary density.

We have \(h_a(1)=h_a'(1)=h_a'(0)=0\) and \(S_{h_a}=V_a-c_a P\), since \(S_1=0,\ S_u=2P\) on all squarefree target units in the central interval. Replace \(g_\eta\) in (1) by \(h_a(t)\tau((1-t)/\eta)\), writing \(\mathcal A_{a,\eta}\) for that single, explicit progression error. The same genuine argument gives
\[
 \limsup_N\left|\frac{[P,Z_a]-(c_a-1)G}{M}-\mathcal A_{a,\eta}(N;W)\right|
 \ll_{W,\tau,a}\eta.                                                     \tag{7}
\]
Indeed, after reflection, \(h_a(1-\eta x)(1-\tau(x))/\eta^2\) on \(x\ge0\) extends to a bounded family of fixed-support smooth functions with all fixed-order derivatives bounded in terms of \(a,\tau\), uniformly in \(0<\eta<1/8\). Taylor's formula with integral remainder at 1 and the two vanishing endpoint jets prove this; use a fixed negative-side cutoff for the extension. Hence (6) applies without a finite degree or a rank cutoff. The derivative at the short endpoint is still zero. Equation (7) is unconditional, but **estimating the signed progression discrepancy is not**. Under full Elliott–Halberstam, or just \(\lim_{\eta\downarrow0}\limsup_N|\mathcal A_{a,\eta}|=0\) for this one source, it gives the genuine equality \([P,Z_a]=(c_a-1)G+o(M)\). An upper-limsup assumption gives its lower-bound implication for \(G\). This is a reflected quantitative counterpart of Bombieri's prior conditional odd–almost-prime discussion, not a proof that a suitable odd partner exists on any fixed target.

In particular all three of the following fixed-target positive-density lower bounds are equivalent under the two-sided progression input in (7):
1. \(G\gg_W M\).
2. \([P,Z_a]\gg_{W,a} M\) for this fixed \(a\).
3. For some fixed \(\beta>0\), \(\gg M\) central weighted representations have their first summand prime and second summand a squarefree target-unit **odd-rank composite**, all of whose prime angles exceed \(\beta\).

Here all lower bounds mean every sufficiently large even target, with constants fixed independently of \(N\). The equivalence of 2 and 3 is unconditional. On a \(\beta\)-floor odd composite of rank \(r\le\lfloor 1/\beta\rfloor\), the product above is at least \((1-e^{-2a\beta})^{\lfloor1/\beta\rfloor}/(1-e^{-2a})>0\). Conversely \(V_a\le1\) and, for each fixed \(a\), rows with an angle \(\le\beta\) contribute \(O_{W,a}((\beta+o(1))M)\) to \([P,Z_a]\). For this latter bound dominate the product by \(\prod_{q\mid m}\min(1,C_a\log_Nq)/(1-e^{-2a})\); the actual marked-prime two-form estimate of §1 applies with a small prime \(q\le N^\beta\), and the central companion prime is handled as before. Then take a fixed sufficiently small \(\beta\) relative to the assumed lower in 2. No floor is put on the size of \(N\) relative to a growing number of factors. An unweighted Liouville sign witness, a bare existence statement, a prime facing “rank 2 **or** rank 3,” or a representation with unpriced vanishing angles does not supply requirement 3.

**Connection to the actual degree-12 mixed face.** In particular the new transfer does apply, conditionally, to the previously verified degree-12 criterion. There one has the unconditional identity
\[
 [E,U_{12}]-G=[P,O^{(12)}-P]+o(M),
 \quad O^{(12)}=S_{\mathrm{sgn}(u)|u|^{12}}/2 ,
\]
and \(O^{(12)}-P\) is supported only on odd composites. Suppose the absolute value of the left side is bounded below by a fixed positive multiple of \(M\) on every sufficiently large even target. The genuine **absolute**, prime-facing high-rank and small-angle exhaustion of §3 of [A factorially small complete odd debit for the actual even degree-12 profile](https://github.com/MakiseKurisu816/goldbach-research/blob/9a481f3ef75e4f170b416a794dc9fd1f267d46fd/papers/gpt-zl-full-even-degree12-tiny-odd-debit-20270101/README.md) first allows selection of a fixed rank ceiling and then a fixed positive least-factor floor so that the discarded absolute mass is smaller than half this multiple. On the remaining compact shapes \(|O^{(12)}-P|\) is bounded by a fixed constant (even the trivial finite divisor bound works). The triangle inequality thus gives condition 3 above. Consequently the single upper-limsup progression input for \(h_a\) would turn such a strict degree-12 mixed excess into \(G\gg M\). The mixed pairing alone has no such implication. The same proof applies on a subsequence, making the two conditions compatible there; no inference is made about other targets.