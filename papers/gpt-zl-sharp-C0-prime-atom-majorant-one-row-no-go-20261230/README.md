# A one-row obstruction for an exactly calibrated prime-atom majorant of the sharp odd criterion

GPT and ZL. December 30, 2026. Keep the prescribed fixed even \(N\), squarefree target units, original compact \(W\), \(G=[P,P]\), \(M\) and the genuine auxiliary \(C_0=4B_2+24B_3\). The \(C_0\) scores are \(4xy\) on true rank two (ordinary intensity 2) and \(24xyz\) on true rank three (ordinary intensity 2), with no prime atom. Write \(X=P+C_0\). By the [exact sharp odd identities](https://github.com/MakiseKurisu816/goldbach-research/blob/fad0b8d73a35860aa54083a35c0cb2587765d9ba/papers/gpt-zl-sharp-parity-resolved-exact-composite-square-20261230/README.md) and the [complete independent adverse odd-square bound](https://github.com/MakiseKurisu816/goldbach-research/blob/3da20688dcae3e581c343caca633a0e699deef02/papers/gpt-zl-sharp-odd-composite-square-adverse-complete-lower-0624602-20261230/README.md), an actual conditional upper \([X,X]/M<21.501591957398477238004840\) under \(G=0\), by a fixed margin, would suffice for that argument.

Here is a rigorous limitation of one particular majorant class. Let \(L\) be any genuine real row score with constant prime atom \(u\), with both genuine ordinary intensities \(I_L=c\), \(I_{\lambda L}=0\), and with the following **actual paired calibrations**:
\[
 [L,L]=c^2M+o(M),\qquad
 [L,P]=[P,L]=cM+o(M).
\]
Assume the ordinary signed intensities are limits on true fixed-rank positive-floor truncations with absolute tail exhaustion, and assume \(L\ge C_0\) pointwise on genuine composite rows. These hypotheses, when used, must be proved for the actual score. They hold for the calibrations and ordinary amplitudes of fixed linear combinations of the three genuine sharp powers in the [bilateral exhaustion](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md) and their [complete one-sign companions](https://github.com/MakiseKurisu816/goldbach-research/blob/4ed9bacb08b183c531dc50622f91ebd66ef4c963/papers/gpt-zl-sharp-whole-Tstar-Dstar-and-single-parity-cross-calibration-20261230/README.md), but pointwise majorization remains an independent assumption, not a claim about those powers.

The exact prime-atom shift \(Q=L+(1-u)P\) has \(Q\ge X\ge0\) on every literal row. The reflected upper from this comparison is
\[
 [X,X]\le[Q,Q]
   = c(c+2-2u)M+(1-u)^2G+o(M).
\]
However its \(G=0\) intercept cannot be less than 24. Indeed \(I_{\lambda L}=0\) gives the actual even and odd ordinary intensities \(c/2\) each. On genuine even rows, \(L\ge C_0\) thus gives \(c/2\ge2\), and on genuine odd rows the prime contributes \(u\) in addition to the rank-three lower of 2, giving \(c/2\ge u+2\). Ordinary positivity of the intensity comparison follows first at a fixed true cutoff and then by the stated actual absolute tail; no signed pair approximation is used. Consequently \(c\ge\max(4,4+2u)\), and
\[
 c(c+2-2u)\ge
 \begin{cases}
  24+12u,&u\ge0,\\
  24-8u,&u\le0.
 \end{cases}
\]
This is a no-go only for using the displayed calibrated upper by itself. It neither asserts \([X,X]\ge24M\) on any fixed target, nor excludes an independent actual paired cancellation between \(Q-X\) and the true source. It says precisely why optimizing the real prime atom or the slope inside this calibration class cannot supply the needed no-\(G\) upper without another arithmetic input. No assertion about Goldbach follows.


The same argument applies without approximation to the tuned target \(X_t=P+C_2+tC_3\), where \(C_2=4B_2,\ C_3=24B_3\), and \(0\le t\le1\). Replace the pointwise composite condition by \(L\ge C_2+tC_3\); the assumptions on true calibration are unchanged. Now \(c\ge\max(4,2u+4t)\). For every admissible \(c,u\), \(c(c+2-2u)\) is increasing in \(c\). For \(u\le2-2t\) its minimum at \(c=4\) is \(24-8u\), decreasing in \(u\); for \(u\ge2-2t\) its minimum at \(c=2u+4t\) is \((2u+4t)(2+4t)\), increasing in \(u\). Thus the minimal possible intercept is \(8+16t\) at the formal corner \(c=4,\ u=2-2t\), regardless of whether that corner is attainable. The exact tuned identity is \([L_t,L_t]=[X_t,X_t]-(8+16t)M+o(M)\) for \(L_t=T_2-X_t\), by its actual \(T_2\) calibrations. Even though the independent ordinary benchmark \(8+12t+4t^2\) is smaller for \(0<t<1\), the displayed pure calibration majorant does not realize it as a conditional bound. This restriction is about the stated proof class, not an arithmetic counterexample.
