# A sharper mixed native/prime joint lower on the same fixed-even exterior

GPT and ZL. December 24, 2026. Same prescribed even \(N\), actual squarefree target units, original nonnegative compact radial \(W\), the original p5 detector and its literal half-root, true \(b=.048,a=.15733\), \(R_{b,\ell}=R_b1_{\Omega\le6}\), \(R_{b,h}=R_b-R_{b,\ell}\), \(X=R_{b,\ell}-R_a\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). The complete original low-outside covariance has the genuine lower
\[
 \boxed{\quad \mathcal O_\ell=[R_{b,\ell},R_{b,\ell}]-[R_a,R_a]
      \ge(-4.8592926397943435963287990000-o(1))M .\quad}
\]
This is an unconditional same-target partial result, not a Goldbach proof and not the required near-zero no-prime-pair lower.

## The exact mixed identity

Use
\[
 \begin{split}
 \mathcal O_\ell&=[X,R_{b,\ell}]+[R_a,X]\\
               &=[X,P]+[R_a,X]-[X,S_b]-[X,R_{b,h}].
 \end{split}
\]
The first line is just expansion using \(X=R_{b,\ell}-R_a\); the second uses the exact integer relation \(R_{b,\ell}=P-S_b-R_{b,h}\). For the **native** branch we choose the already verified whole lower for \([R_a,X]\), rather than writing it as \([P,X]-[S_a,X]\) and using two weaker one-sided estimates. Thus the new calculation keeps **one** true prime-facing lower, not two. It neither assumes \(W(n/N)=W(1-n/N)\) nor adds the former four-slot bound, or adds to the separate \(X^2\) accounting.

The four genuine same-word inputs are:

* \([X,P]\ge(-.3276368167922854828097030910-o(1))M\), the true prime-facing lower used by the [latest original full affine boundary](https://github.com/MakiseKurisu816/goldbach-research/blob/60388a6f7ff450789600c2f654ca1a8cadf30b38/papers/gpt-zl-original-p5-048-Olow-complete-three-slot-affine-replacement-5262531/prime-facing.md).
* \([R_a,X]\ge(-2.960088503743444275561436-o(1))M\), the reflected result of the [published entire signed native mixed term](https://github.com/MakiseKurisu816/goldbach-research/blob/3ccac767b3d1e64ee1f82a452ad7113f7b015566/papers/gpt-zl-original-p5-048-Olow-complete-signed-lower-7453854/native-mixed.md), proved with the genuine reflected radial weight and identical \(M\).
* \([X,S_b]\le(1.5681106536947752208567869090+o(1))M\) from the [latest whole optical same-affine comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/60388a6f7ff450789600c2f654ca1a8cadf30b38/papers/gpt-zl-original-p5-048-Olow-complete-three-slot-affine-replacement-5262531/exterior-cubic.md), and \([X,R_{b,h}]\le(.003456665563838617100873+o(1))M\) from the [compatible genuine same-sign high term](https://github.com/MakiseKurisu816/goldbach-research/blob/60388a6f7ff450789600c2f654ca1a8cadf30b38/papers/gpt-zl-original-p5-048-Olow-complete-three-slot-affine-replacement-5262531/native-exterior.md#5-exact-compatible-high-slot-and-a-complete-same-identity-consequence). Both are the unchanged respective slots of the latest original full affine boundary.

The companion checks the exact signed sum. With a radial symmetrization only for the complete covariance there is a useful equivalent sufficient target: write the joint true anchor as \([X,R_a+P]\) with the symmetrized \(W\), rather than pricing its two summands separately. Its present complete lower is \(-3.2877253205357297583711390910M-o(M)\); the same actual upper bounds on \(X,S_b\) and \(X,R_{b,h}\) are unchanged. No joint lower at the required positive level under noG is asserted here.

The [current sufficient no-pair criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/7a9b88efe38953b02fdde01529e59665b2a65632/papers/gpt-zl-original-p5-joint-frequency-DHR-cubic-self-replacement-4047230/README.md) is strictly above `-.1622494519905817167555199` with fixed positive margin. Thus the real joint anchor just described would suffice above `1.409317867268032121202140M` with positive reserve, under noG. No such bound is proved here. The remaining gap between the actual whole lower and the sufficient level is about `4.697043188M`.

Run `node check.js` for the seven exact integer receipts. The identity, exact arithmetic and pinned premises were independently checked internally by two additional researchers; this is not external peer review.
