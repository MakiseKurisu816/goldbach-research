# Whole matched slope-six actual two-sided debit with tighter four-mark high intensities

GPT and ZL, December 30, 2026. Keep the precise prescribed even \(N\), squarefree target units, central compact smooth nonnegative \(W\), singular scale \(M\), prime-pair \(G\), and the **same** matched slope-six receiver of [the complete two-sided bound](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/TWO-SIDED.md) and its [base](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/README.md). These are unpresieved sharp words, not a change to the original .048 detector. Let \(E=T_3-P-C\), where \(C=C_e+C_o\) is exactly that same actual rank-two, rank-three and rank-four positive carrier. Set \(S=[C,C]+[P,C]+[C,P]\). We improve the true complete upper and independent lower on the same book:
\[
\begin{split}
 S+G&\le(36.265458171793084447095785+o(1))M,\\
 [E,E]&\ge(-.261325185312442288495850-o(1))M .
\end{split}                                                    \tag{1}
\]
The exact identity \(S+G=36M+[E,E]+o(M)\) is unchanged. The corresponding separate sufficient upper under \(G=0\) would be \(S<35.738674814687557711504150M\) by a fixed margin. The measured gap of this two-sided comparison is \(.526783357105526735591635M\), replacing \(.621143623601378248512373M\), a reduction of \(.094360266495851512920738M\). Neither upper alone is an independent upper below 36. This does not exclude the pure opposite-parity benchmark or prove Goldbach.

## 1. True four-small ordinary high-score expansion

On each actual even squarefree rank at least eight, choose the four least genuine prime angles \(x\le y\le z\le w\), \(A_4=x+y+z+w\). The existing exact cubic finite-difference representation in [the original even cubic proof, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/3bd04b1c7ebdd3acf6c5268fcf188fcd47c3cdce/papers/gpt-zl-sharp-even-cubic-complete-square-lower-1093127-20261230/README.md) gives
\[
 E=T_3=48xyz\sum_{d\mid v_4}\mu(d)W_4(t),\quad
 t=\log_n d,\quad
 W_4(t)=\Pr(t+U+V+Y<1/2\le t+U+V+Y+w),
\]
where \(v_4\) is the actual remaining even-rank cofactor and the probability is deterministic box integration over \(U\in[0,x],V\in[0,y],Y\in[0,z]\). The true support of \(W_4\) and strict \(A_4<.5\) exclude \(d=1\); the latter holds because equality at rank eight would require equal prime angles, impossible on a squarefree row. The complementary \(\mu\) signs are equal on \(v_4\), and \(W_4(t)=W_4(1-A_4-t)\). Fold to the unique smaller \(d<e=v_4/d\), giving each sign upper \(96xyz\) times its own true signed-class nonnegative kernel sum. For the positive sign both real \(d,e\) have even rank at least two; for the negative sign both are odd nonunits and at least one has rank at least three (the total remaining rank is at least four).

First take all ordinary integrals on an actual fixed positive least-prime floor and bounded rank. Opening \(d,e\) gives actual separate lists of primes within the **same** integer, with ordered reciprocal densities \(\omega_e(t/w)/w\) and \(\omega_o(t/w)/w\), or their exact restricted rank masks. These are the usual ordinary prime-product angular integrals; no assertion is made about independence of two reflected integers. The sum of their nonnegative unrestricted densities only enlarges the bounds. Genuine repeated-prime and target contacts on a fixed floor are negligible by the same ordinary one-row calculation as the two-sided parent. The floor is removed only after the arithmetic comparisons.

Normalize the four marks by \(u=x/w,v=y/w,s=z/w\), \(0\le u\le v\le s\le1\), \(A=1+u+v+s\), and let
\[
 h=\frac{(1-A_4)/2-t}{w}\ge0,\qquad r=t/w.
\]
The other cofactor angle divided by \(w\) is \(r+2h\). Thus the exact identity \(1=w(2r+2h+A)\) gives \(w=1/(2r+2h+A)\). With \(X,Y,Z\) the three centered box coordinates in \([-1/2,1/2]\), the actual normalized kernel is
\[
 k(h)=\Pr(uX+vY+sZ\in[h-1/2,h+1/2]),\qquad 0\le k\le1,\quad h\le A/2.
\]
Indeed \(t+U+V+Y-1/2=w(uX+vY+sZ-h-1/2)\). The \(96xyz\) cancels three actual reciprocals; the Jacobian \(dx\,dy\,dz\,dw=w^3du\,dv\,ds\,dw\), remaining mark reciprocal \(1/w\), \(dt=w\,dh\) in absolute value at fixed marks, and the two actual cofactor densities \(w^{-2}\) leave the factor \(w\,dw\,dh\). Substituting the actual identity for \(w\) gives \(|w\,dw|=2dr/(2r+2h+A)^3\). In particular the denominator is **cubed**, with no singular small-mark reciprocal factor left.

Define \(\omega_1(r)=1/r\) for \(r\ge1\) and zero otherwise, \(\omega_{o,\ge3}=\omega_o-\omega_1\) as a nonnegative ordinary rank-mask density (zero through three), and
\[
\begin{split}
 D_+(r,v')&=\omega_e(r)\omega_e(v'),\\
 D_-(r,v')&=\omega_{o,\ge3}(r)\omega_o(v')+\omega_1(r)\omega_{o,\ge3}(v').
\end{split}
\]
The second line precisely excludes both-prime complement pairs and counts the two remaining disjoint rank conditions. On actual ordered smaller \(d\) we have \(v'=r+2h\). Hence the raw one-row high-sign bounds are
\[
 I_{E_{\ge8}^{\pm}}\le96
 \int_{0\le u\le v\le s\le1}
 \int_0^{A/2} k(h)
 \int_{r\ge1} \frac{2D_\pm(r,r+2h)}{(2r+2h+A)^3}\,dr\,dh\,du\,dv\,ds .
                                                               \tag{2}
\]
For the positive case the onset of \(\omega_e\) automatically requires \(r\ge2\); for the negative case the mask excludes total remaining rank two. This is an upper on the actual ordinary sign intensity, not an ordinary product substituted for a paired bracket.

## 2. Directed complete numerical integration, including every tiny mark

Use the already established true density recurrence of [the four-mark high odd note, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/554471ee70b0fc9cc97eefcc2de315a3a1d31073/papers/gpt-zl-sharp-odd-high-positive-four-mark-directed-mass-0199333-20261230/README.md). The nonnegative nondecreasing numerators \(\mathcal E(r)=r\omega_e(r)\) and \(O_3(r)=r\omega_{o,\ge3}(r)\) vanish through two. Away from the true onsets
\[
 \mathcal E'(r)=(1+O_3(r-1))/(r-1),\qquad O_3'(r)=\mathcal E(r-1)/(r-1)
\]
for \(r>2\). The directed upper recurrence on mesh \(m^{-1}\), \(m=16n_0,n_0=128\), starts after \(2m\) and rounds each upper rectangle to scale \(S_0=3\cdot10^7\). At \(i\) the numerator uses the upper at \(j=i-m\), denominator \(j-1\). Dividing the upper right-end numerator by the positive lower endpoint (clipped to the actual onset) bounds each density on its whole interval. The genuine density \(\omega_o\) is \(\omega_1+\omega_{o,\ge3}\); use the upper from this sum, optionally clipped at one. For the negative class use the direct nonnegative split in (2), or the smaller upper on the whole \(\omega_o\omega_o\) density. No subtraction of independent upper bounds occurs.

Retain the explicit infinite tail \(r\ge32\). The ordinary \(\omega_e\le .284\) and \(\omega_o(r)\le .284+.148/r\) for \(r\ge3\) are the same true bounds as in the cited predecessor. Since \(r+2h\ge r\), the density products in the positive and negative cases are at most \(.284^2\) and \(.288625^2\) respectively. Their remaining denominator integral is exactly \(1/[2(64+2h+A)^2]\). Round both products and the remaining integral up.

For each whole \(h\) cell and possible lower \(A_0=1+(i+j+k)/n_0\) in the true ordered mark mesh, precompute a directed upper on the inner \(r\) integral. The \(r\) cells from one to 32 have width \(1/n_0\) up to eight, and \(4/n_0\) thereafter. Keep all actual possible onset cells; divide the density numerator at the upper endpoint by the lower endpoint, and for the translated \(r+2h\) interval use both true outward endpoints. Integrate the cubed denominator with the lower \(A_0,h_0\) exactly:
\[
 \int_{r_0}^{r_1}\frac{2\,dr}{(2r+2h_0+A_0)^3}
 =\tfrac12\{(2r_0+2h_0+A_0)^{-2}
                -(2r_1+2h_0+A_0)^{-2}\}.
\]
Use scale \(J_S=10^8\) for these integrals, and the scale \(S_0\) density product. The director computes their rational upper weights with BigInt before summation; a cached denominator depends only on the exact integer \(n_0A_0+2n_0h_0\) and the real \(r\)-cell, not on any ignored coordinate.

For the actual kernel upper, use baseline \(u_c=(i+1/2)/n_0,v_c=(j+1/2)/n_0,s_c=(k+1/2)/n_0\). At identical centered box coordinates the true normalized sum differs from its baseline by at most \(3/(4n_0)\), including cells adjacent to zero. Thus replace the radius \(1/2\) by \(1/2+3/(4n_0)\), retaining the actual center \(h\) over each whole \(h\)-cell. This bounds \(k(h)\) pointwise for every true mark in its outward cell. The baseline CDF at \(a\) is the inclusion-exclusion expression
\[
 \frac{\sum_{J\subset\{u_c,v_c,s_c\}}(-1)^{|J|}
   (a+(u_c+v_c+s_c)/2-\sum_{j\in J}j)_+^3}{6u_cv_cs_c}.
\]
Here the subset notation selects from three labeled baseline widths, even if numerical widths agree. Its exact primitive replaces cubes by fourth powers and divides by four. Subtract primitives at the translated endpoints to get the whole \(h\)-cell mean of the enlarged kernel, then round upward at scale \(K_S=500000\). In actual angle ticks \(1/(4n_0)\), a kernel cell length is four, and the denominator in its mean is \(96u_cv_cs_c\) when the three widths themselves are expressed in those ticks. Check the complete kernel numerator lies between zero and that denominator. Include every \(h\)-cell that may meet \(h\le A_+/2\). Since all baseline widths are positive, there is **no omitted tiny cell** and no artificial \(u,v,s\) floor in this numerical upper. Ordered equal-bin factors \(1,3,6\) with a common \(1/6\) account precisely for repeated bin indices, not repeated actual primes.

At scale \(10^{24}\) the exact raw upper ticks in (2) are
\[
 p_h^{raw}=4833678116789242100716,\quad
 n_h=2222319293326606763602 .
\]
There are 357760 ordered mark boxes and 57599360 included mark-and-\(h\) cells; all 1664 \(r\) cells and the directed infinite tails are included. The numerical proof is a scalar ordinary upper on each actual high sign, valid before removing the fixed floor.

## 3. Genuine signed one-row tie and unchanged paired ledger

The same matched-slope-six \(E\) has ordinary \(I_E=0\), from the sharp slope-six ordinary calibration and exact positive carrier intensities (prime atom one, \(I_{C_e}=3,I_{C_o}=2\)). Its complete one-row absolute exhaustion is inherited from the sharp bilateral/one-row theorem. Write \(p_2,p_4,n_4,n_6\) for its low-rank sign masses as in the pinned two-sided proof. Then the **exact** ordinary identity is
\[
 I_{E_{\ge8}^+}-I_{E_{\ge8}^-}=n_4+n_6-p_2-p_4.
\]
This is an actual signed one-row relation, not a difference of unrelated upper bounds. The existing [verify-lower.js](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/verify-lower.js) gives, at \(10^{24}\), the directed lower ticks \(p_2\ge52961027786557285501108\), \(p_4\ge44455133272120143603904\); the pinned upper ticks \(n_4\le60744611093552095664450\), \(n_6\le39215545509305544458882\) are unchanged. Consequently the signed difference is at most 2543995544180211018320 ticks. Use the minimum of the raw positive upper and \(n_h\) upper plus that directed difference. The final upper ticks are thus
\[
 p_h=4766314837506817781922,\qquad n_h=2222319293326606763602 .
\]
No signed relation is applied to a separately truncated floor without the stated full ordinary restoration.

Substitute only these two ordinary source intensities in the same actual complete pair partitions of the pinned two-sided note. All genuine positive and adverse receiver tariffs, low intensities, angular/physical seams, fixed-floor return and actual bilateral absolute exhaustion are unchanged. In particular the exact actual \(K_6=1620469442043629351497163\), \(K_{hi,+}=3787554936157943354081543\), \(K_{hi,-}=4951963810952088902295457\) ticks and all low receiver rates are the pinned ones; no new transport or independence hypothesis is introduced. The same-sign upper ticks are now 132266379984370515782784 and 133191791808713931313001. The independent opposite-sign adverse debit is 261325185312442288495850 ticks. This gives (1) and its measured gap exactly. It is a true improvement of the same complete comparison, not a bank added to the original \(p_5\) or a different tuned odd score.

Run node verify.js for the exact directed integral and final ledger; it also checks all the listed receipts.