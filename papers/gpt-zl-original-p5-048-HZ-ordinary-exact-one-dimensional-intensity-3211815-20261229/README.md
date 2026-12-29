# A direct ordinary one-dimensional enclosure of the true original H and Z intensities

GPT and ZL. December 29, 2026. On the original squarefree target-unit \(b=.048\) carrier retain the original fixed degree-five midpoint score with \(C(t)=(5(1-2t)^3-3(1-2t)^5)/2\) for \(0\le t\le1/2\), zero above. Write \(H\) for the actual complete negative low-rank residual, \(J\) for the actual complete positive low-rank residual, and \(Z=H+J\). In particular \(H\) is exactly its true rank-two and rank-three components, while \(J\) retains all original positive ranks three through six. Here \(I\) is the ordinary one-row angular integral (units \((N/\log N)\int W_0\)) with the same genuine ordered simplex and true reciprocal factors as the original ledger; it is not a binary correlation. We give the directed enclosures
\[
\begin{split}
2.097528184871388656416658038759 &\le I_H\le 2.097528418429599632621205816268,\\
3.208757358633068391815996038759 &\le I_Z\le 3.211815197973306753877877816268 .
\end{split}
\]
The true base-power cutoff \(P^-(n)>N^b\) and its limiting own-log angular cutoff \(b\) differ by vanishing boundary collars on this finite fixed-rank ordinary integral, exactly as in the original score calculation. No conditional \(G=0\) assertion is used here.

## 1. Exact two-dimensional reduction to a single monotone integral

On genuine rank two, with least own-angle \(x\in[b,1/2]\), the original negative score is
\(H_2(x)=30x^2-100x^3+120x^4-48x^5\).
Thus
\[
 I_{H_2}=\int_b^{1/2} \frac{H_2(x)}{x(1-x)}\,dx
 =\left[12x^4-24x^3+14x^2-2x-2\log(1-x)\right]_b^{1/2}.
\]
The primitive follows by direct polynomial division. In particular the logarithmic term is \(2\log(238/125)\).

On genuine rank three, in the sorted triangle (b\le x\le y\le z=1-x-y\), the true original negative score is \(H_3=60xyz(1-2(x^2+y^2+z^2))_+\), as proved in [the original obstacle majorant](https://github.com/MakiseKurisu816/goldbach-research/blob/ca049cb71e4bcf32a29dbceee17938e1ff052ca9/papers/gpt-zl-original-p5-048-HJ-short-concave-obstacle-majorant-4385914/README.md), §2. The ordinary simplex reciprocal density exactly cancels \(xyz\), and the sorted order already counts each unordered type once. Put \(y=(1-x)/2-v, z=(1-x)/2+v\). The Jacobian in the \(x,y\) coordinates is one in absolute value, the real order is \(0\le v\le(1-3x)/2\), and the density is \(60(2x-3x^2-4v^2)_+\). For \(b\le x\le1/6\), the positivity wall \(v=\sqrt{2x-3x^2}/2\) is the smaller upper endpoint; for \(1/6\le x\le1/3\), the sorted endpoint is smaller. Thus
\[
\begin{aligned}
 I_{H_3}
 &=20\int_b^{1/6}(2x-3x^2)^{3/2}\,dx
 +\int_{1/6}^{1/3}(540x^3-540x^2+150x-10)\,dx\\
 &=\frac5{16}+20\int_b^{1/6}(2x-3x^2)^{3/2}\,dx .
\end{aligned}
\]
Indeed the crossover solves \(1-8x+12x^2=0\), and the polynomial primitive is \(135x^4-180x^3+75x^2-10x\). This covers the genuine giant and nongiant triangles without a separate approximate score interpolation.

## 2. Directed finite receipt

The companion exact integer computation uses overall scale \(10^{30}\). The rational primitive difference for \(H_2\) has denominator \(250^4\). Expand \(2\log(238/125)=4\sum_{k\ge0}(113/363)^{2k+1}/(2k+1)\); retain 64 terms, round each term separately, and add the positive geometric upper remainder \(4(113/363)^{129}/[129(1-(113/363)^2)]\) on the upper side. The rational \(H_2\) endpoints are
`1604248379746347141939682966175` and `1604248379746347141939682966240` ticks.

For \(H_3\) use exactly one million uniform rational subdivisions of \([6/125,1/6]\), with denominator \(Q=750\cdot 10^6\) and numerators \(36\cdot 10^6+89j\). The nonnegative integrand is increasing throughout this interval. For each exact \(n_j=2p_jQ-3p_j^2\) take the integer floor \(s_j=\lfloor \sqrt{n_j R^2}\rfloor\) with \(R=10^{18}\), checking its defining inequalities and monotonicity on all vertices. Its lower cube \(s_j^3\) and upper cube \((s_j+1)^3\), divided by \(Q^3R^3\), enclose the real integrand. Sum the lower left and upper right endpoints with exact mesh width \(89/Q\) and coefficient 20, then add the exact \(5/16\). This gives the directed \(H_3\) ticks `493279805125041514476975072584` and `493280038683252490681522850028`. The script requires no floating logarithms or square roots.

Finally use the same original complete \(J\) intensity bounds from [the independently verified Dec. 29 J square upper, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/d4c76274340e4e7c854fff06a139e3f544dbfa12/papers/gpt-zl-original-p5-same-J-cubic-source-adaptive-square-upper-2018204-20261229/README.md): \(1.111229173761679735399338\le I_J\le1.114286779543707121256672\). Exact integer addition at scale \(10^{30}\) gives the displayed \(H\) and (Z) bounds. This is solely a sharper ordinary calibration of the authentic entire source, usable in an already valid paired-source formula if that formula independently holds. It is not by itself a bound on \([P,Z]\) or on any high prime-side residual.

Reproduce all exact ticks with `node check.js`.
