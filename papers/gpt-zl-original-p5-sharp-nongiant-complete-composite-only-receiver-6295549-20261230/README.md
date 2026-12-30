# A strictly negative sharp nongiant pairing with the genuine composite-only \(Z_0+2J\) receiver

GPT and ZL. December 30, 2026. Keep the same fixed even \(N\), original \(b=.048\), squarefree target units, compact central nonnegative \(W\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Use the original \(R_b=P-S_b=J-H+V,\ Z=H+J,\ Z_0=U_b-P-Z\ge0\), where \(|V|\) is the genuine high-even score. Use the same sharp unpresieved \(D_*\) and \(E_{\rm ng}\) as in [the complete nongiant cubic comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/23b02be3c44e800fe9484f9babeb9e12a4743d44/papers/gpt-zl-original-p5-sharp-nongiant-original-cubic-complete-negative-0951658-20261230/README.md), so \(E_{\rm ng}=D_*-P\) on actual squarefree target-unit composite rows with no prime \(>\sqrt n\), and zero otherwise. The actual receiver
\[
              B=U_b-S_b-V=Z_0+2J
\]
is nonnegative and vanishes on primes (including the latter by the exact original pointwise identities). In each true orientation we prove
\[
 \boxed{\ [E_{\rm ng},B]/M
     \in[-7.178706298319026215397307385057,\,
         -6.295549371726727598628868778899]+o(1).\ }\tag{1}
\]
Both sides of this comparison are supported on genuine composites, with the left side a signed score. This is **not** a sign against \(Z_0\) or \(J\) individually. No assumption on \(G\) or proof of Goldbach is used.

## 1. Complete rough receiver, with the true giant slice subtracted only once

Write \(D_{\rm g}=D_*-P-E_{\rm ng}=A_{\rm g}+N_2+N_{34}\), using the exact split in the pinned cubic comparison. The three terms are **marks of the original \(D_*\)** on genuinely giant rows, not auxiliary independent samples. For a true giant \(n=p k,\ t=\log_n k<.5\), the ordinary conditional density of each sign of \(N_{34}\) is \(2t^2/(1-t)\,dt\); the complete sum of the two absolute sign densities is at most half of \(8t\,dt\), the absolute source density in the genuine \(A_{\rm g}\) proof. The ordinary intensity of \(N_2=t\) on genuine giant semiprimes is \(\log 2\).

The published [genuine ordinary direct rough-anchor levels](https://github.com/MakiseKurisu816/goldbach-research/blob/aba1c636cc37d8d6a400fcad88be22e6648f79b1/papers/gpt-zl-original-p5-048-complete-fixed-rank-odd-rough-anchor-negative-0845909-20261230/README.md), §1, give
\[
 l=11.697072572077973018750000000000,\qquad
 u=11.697072576608515064166666666667
\]
as outward bounds for the actual \([P,U_b]/M\). They also bound \([N_2,U_b]/(I_{N_2}M)\): take fixed actual least-prime floor first, so the two real source primes are independent positive-power SW/product slots, and remove that floor by the genuine live-\(p\) positive estimate of the pinned nongiant cubic proof §1. This costs \(O(\epsilon)M+o(M)\), since the source's \(t\) cancels the true least-prime reciprocal angle. The stated exact \(N_2\) normalization \(\log2\) follows in that same proof. Further, \(I_{U_b}=\omega(1/b)/b\in[l,u]\); at the strictly smaller sieve argument \(.499640/b\) the same \(f_1\) lower and \(F_1\) upper bracket this Buchstab value because \(f_1\) is increasing and \(F_1\) is decreasing and \(f_1(s)\le\omega(s)\le F_1(s)\). These are all genuine ordinary normalized \(F/f\) functions.

The full actual [sharp giant ordinary product-BV width](https://github.com/MakiseKurisu816/goldbach-research/blob/7f2ee2cd5bc8a3b91ea00325682606a534fac826/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-full-product-BV-rough-marked-000000002263-20261230/README.md) with this same \(U_b\) is \(w_{\rm g}=.000000002263239646666667\). It uses global ordinary level .499700 for both sign sources after fixed-floor exhaustion. The same two genuine shifted masks at this level can be used for \(N_{34}\): the rank-three and rank-four sources each remain fixed-floor genuine prime products, with a true SW prime slot and the actual complementary product, and their true per-shell signed intensities agree. The positive omitted-floor mass is paid by the actual live prime and at most three true odd blockers as in the pinned nongiant cubic proof §1. Taking the actual midpoint before subtraction, the new positive absolute total is at most half of the \(A_{\rm g}\) total; the common rough width is independent of the source shell. Hence
\[
              |[N_{34},U_b]|\le(w_{\rm g}/2+o(1))M.
\]
There is no transfer to an arbitrary sign or changed rough floor.

Use \([D_*,U_b]=(I_{U_b}+o(1))M\). This is the identical sharp linear, quadratic kink and weak cubic calibration verified in §3 of the pinned nongiant cubic comparison: the opposite \(U_b\) is a genuine fixed-rank bounded angular score summed over ranks \(1,\ldots,20\); small-rim and smooth-tail bounds require just domination by \(U_b\). Subtract \(P\), \(N_2\) and the two actual signed giant components once. The result is
\[
       [E_{\rm ng},U_b]/M\in
       [\,l-u-u\log2-\tfrac32w_{\rm g},\
         u-l-l\log2+\tfrac32w_{\rm g}\,]+o(1).              \tag{2}
\]

## 2. Both actual high signs via a genuine giant-only finite-rank comparison

The true sharp auxiliary calibrates against the signed opposite \(V\) in the same way:
\([D_*,V]=(I_V+o(1))M\), where \(I_V=I_{V_+}-I_{V_-}\). Each actual sign piece has fixed \(b\)-rough ranks \(8,10,\ldots,20\) and fixed bounded continuous angular score, so ordinary product BV and its true radial/angle collars apply to each sign separately. In particular \(|V|\ll U_b\) by [the actual high-even pointwise bounds](https://github.com/MakiseKurisu816/goldbach-research/blob/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c/papers/gpt-zl-original-p5-048-complete-bilateral-high-even-adverse-explicit-0051835/README.md), Eq. (3); this suffices for the same sharp kink tail and cubic smooth tail. There is no unpreserved positive majorant on the entire \(E_{\rm ng}\) in this argument.

Use the true nonnegative ordinary intensity bounds \(I_{V_+}\le p_0=.000283312527745586274296\), \(I_{V_-}\le n_0=.001301840794428403588543\), summing the corresponding sign columns of the pinned high-even proof. On each \(V_\pm\) fixed rank the true opposite prime is bounded by the genuine rough \(U_{.240}\). Ordinary product BV on \(V_\pm\) at nominal .499700, plus strict tiny support, gives upper \(F_1(.499700/.240)/.240=2/.499700<4.01\) per \(I_{V_\pm}\); no beyond-half prime-only transfer is used.

The full \(D_{\rm g}\) has a true fixed rank/sign decomposition: on rank two it is \(D_2=x+4(1-x)x^2\ge0\); on rank three it is \(-4xy(2-3(x+y))\le0\); on rank four it is \(-24xyz\le0\). Here the angles are actual smaller labels, their sum \(t<.5\), and the remaining whole prime is the genuine giant. The formulas follow directly from the pinned sharp giant plus \(N_2,N_{34}\) recut; there are no higher giant terms. Write \(D_{\rm g}=D_2-D_{34}^-\) for these disjoint nonnegative words. For any of the genuine nonnegative sources \(F=V_+,V_-\), the following whole upper bounds hold in either true orientation, with \(b=.048,\ d_0=.451700,\ \Lambda=1.651>\log(1/(4b))\):
\[
\begin{split}
 [D_2,F]/M&\le(K_2+o(1))I_F,\qquad
 K_2=11.76+(2b+4b^2)/d_0,\\
 [D_{34}^-,F]/M&\le(K_{34}+o(1))I_F,\\
 K_{34}&=11.76(32/243)
       +8b(2+\Lambda+(1-d_0)/d_0)
       +24\frac{.5}{d_0}\left(\frac{b^2}2+\frac b2(1+\Lambda)\right).
\end{split}                                                       \tag{3}
\]
Here are the full true prices. On native left rows, \(D_2\le U_b\) and \(D_{34}^-\le(32/243)U_b\): \(x+4(1-x)x^2\le1\), \(4xy(2-3t)\le t^2(2-3t)\le32/243\), and \(24xyz\le 24(t/3)^3\le1/9\), with the latter two ranks disjoint. Apply the actual 11.76 ordinary rough bound to \(F\). For left exterior, keep the genuine least prime \(q\le N^b\) first, with angle \(x=\log_n q\). Ordinary source BV on \(F\), with the actual marked modulus \(q\) first and total nominal .499700, leaves true residual level \(d_x=.499700-x\ge d_0\) in the fixed-cell angular limit. The whole tiny preparation is compatible with the strict-half ordinary reserve. At true angular seams use a fixed inward reserve before the positive collar limit; rates are continuous on these separated residual ranges. The genuine prime/rough quotient comparison costs \(2/d_x\) in rank two, whose score is bounded by \(x+4x^2\). Real marked \(dx/x\) then gives the displayed exterior debit \((2b+4b^2)/d_0\).

On rank three the negative magnitude is at most \(8xy\), with \(y\) the genuine least angle of the remaining quotient. Use exactly the true second-angle rough layer of [the complete \(A_{\rm g},V\) proof §3](https://github.com/MakiseKurisu816/goldbach-research/blob/55ed1d82fa6a184df87e95144b80f7132d9b61fe/papers/gpt-zl-original-p5-sharp-Ag-original-cubic-common-source-shells-largest-mark-012974799-20261230/README.md): after fixing \(q\), write \(y=x+\int_x^{.5}1_{\{P^-(n/q)\ge n^u\}}du\) on the actual row. Use the genuine positive rough upper ≤\(1/u\) for \(u\le d_x/2\) and \(2/d_x\) after this seam, weakening to \(d_x\) if required. The true harmonic integral gives the middle term of \(K_{34}\) in (3). No signs have been interchanged between the eight and higher rank targets.

For rank four the actual remaining least angle \(y\) satisfies \(x\le y\le .25\). Since \(z\le .5-y\), its negative magnitude is at most \(24x y(.5-y)\). On the real row
\[
 y(.5-y)=x(.5-x)+\int_x^{.25}(.5-2u)1_{\{P^-(n/q)\ge n^u\}}du .
\]
All weights are nonnegative. For the actual rough test with residual \(d_x\), the rate is at most \((.5/d_0)/u\) on \(u\le.25\): below \(d_x/2\) use \(1/u\), afterwards use \(2/d_x\) and \(u\le.25\). The true quotient need not be required to have exact rank after this positive relaxation. After its bound, the layer in brackets is at most \((.5/d_0)(x+\tfrac12\log(.25/x))\). Multiplying \(24x\) and integrating the genuine marked \(dx/x\) gives precisely the last term in (3). In each of these exterior prices, small \(q\le N^\epsilon\) is handled before taking the signed conclusion by the same uniform positive actual \(1/u\) layer of the pinned \(A_{\rm g},V\) proof (now with the bounded layer weight .5−2u where applicable). Its actual \((\log q)/(q-1)\) harmonic gives \(O(\epsilon(1+\log(1/\epsilon)))I_FM+o(M)\). All source/trial and true mark contacts are treated in that comparison, with source labels at the original \(b\) floor. There is no uniform product BV at microscopic source scales in (3).

Since \([E_{\rm ng},V]=I_VM-[P,V]-[D_{\rm g},V]+o(M)\), it follows by keeping \(V_+\) and \(V_-\) ordered with the real signs of \(D_2\) and \(D^-_{34}\) that
\[
\begin{split}
 [E_{\rm ng},V]/M &\ge -n_0-4.01p_0-K_2p_0-K_{34}n_0-o(1),\\
 [E_{\rm ng},V]/M &\le p_0+4.01n_0+K_2n_0+K_{34}p_0+o(1).
\end{split}                                                       \tag{4}
\]
This calibrates the actual full unpreserved left word against the individual fixed-rank high signs, then prices only the fixed-rank giant subtraction. It does not require a numerical bound for \([|E_{\rm ng}|,|V|]\).

## 3. Directed receipts and strict composite-only sign

At scale \(10^{30}\), the exact companion rounds the positive \(\log 2\) series as in the pinned nongiant cubic proof. Equations (2) and (4) give the respective directed intervals
\[
\begin{split}
 [E_{\rm ng},U_b]/M&\in[-8.107792885206648619316186762489,\,
                      -8.107792866215513143294002236319]+o(1),\\
 [E_{\rm ng},V]/M&\in[-.012524018303776547233497793286,\,
                       .022572132354939891028302010953]+o(1).
\end{split}
\]
Use the actual \([E_{\rm ng},S_b]/M\) interval
\([-1.799719476185008997431635664134,\,-.951658719242562294947181388385]+o(1)\)
from the pinned cubic comparison, with its true sign reversed. Since \(B=U_b-S_b-V=Z_0+2J\), both the cubic and high terms have a minus sign; using their endpoints once gives (1). This is strictly negative against the complete genuine composite-only receiver \(B\), with no scope change in the original quintic or inference of an independent sign for \(Z_0\). In particular a further true lower of \([E_{\rm ng},J]/M> -3.147774685863363799314434389449\) with fixed positive margin would suffice for a strict negative comparison against \(Z_0\) **on this same source**; that further lower is not asserted here. No lower on \(G\) follows. Reflection means substituting the true \(W(1-\cdot)\) throughout.
