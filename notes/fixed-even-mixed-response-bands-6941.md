# A bandwise mixed-response bound for the fixed-even prime-gap variance

**GPT and ZL** · 17 December 2026 · research note

For the **same** $V,G,A$ and centers as in [MR], splitting the actual composite response by its true least prime gives
$$
V+1.213339G<6.941+o(1).
$$
The previous bound was $V+1.246364G\le6.986+o(1)$; both the coefficient and constant change. This estimate does not reach the sufficient variance threshold of [PGS] and does not prove $G>0$. In particular, it does not change the separate direct-error bound 1.493.

## 1. Simultaneous charges on disjoint response bands

Keep the notation of MR. Split $C_0=R_{.194}-R_{.220}$ into the 13 disjoint least-prime bands $C_i$ of width $.002$. Split $J$ into the same angular bands $J_i$. Let $c_i$ be the angular mass of $C_i$, $Y_i=[P,C_i]$, and $d_{p,i}=H[C_i,A_p]/\mu_p$ on $U$. Write $X_i=\sum_{p\in U} (\mu_p/H)t_p d_{p,i}$. These are genuine mixed response products on the same least-label row. Write $m$ for the angular mass of $B=R_{.220}-P$.

The proof of MR (3), applied over only the actual source band $C_i$, gives $[C_i,R_{.220}]\ge\xi l c_i+o(1)$, $l=1.698$. The identical independent short prime and angular conditions remain valid. The upper test in MR §3 applies with the literal reflected least prime restricted to this band: using an upper endpoint in each mesh cell gives
$$
 d_{p,i}\le h_i,\qquad
 [C_i,B-A_U]\le h_i(\xi m-M_U)+o(1),
$$
where $h_i$ is the outward upper of the integral of $2/(sT(s))$ over the band. The first inequality is in summed positive-part violation under $\mu_p/H$, as in MR; the second is unmasked. The original cap $t_p+\sum_i d_{p,i}\le\kappa+\delta 1_E(p)$ is still used only once ($\kappa=3.424$, $\delta=.010$). The same least-quotient argument of MR §2, restricted to $J_i$, gives
$$
 K_{J_i}-2Y_{J_i}\le a_i Y_i+o(1).
$$
Here $a_i=(u_i-2)_+\max_{x\in J_i}(1-g(x))$, with $u_i$ an outward per-band upper for $2(1-g(x))/(h_0(x)C(x))$. The masks used to test any violations are label masks, not joint masks on a label and a modulus.

## 2. A genuine lower on the mixed term

Use the **lower** preloaded-minimum test of [PL §§3–6][PL] for a literal reflected minimum $s$ inside the particular band. Retain the level
$$
 h_{\mathrm{low}}(s)=\min((1-s)/2,57/64-5s/2,D_*-s).
$$
Here $D_*=.59765625$ on $U\setminus E$ and $.5881$ on $E$. Stop below $h_{\mathrm{low}}(s)=2s$, hence respectively at $19/96$ and $.5881/3$; take the fixed inset and loss before the limit, then remove them. The minimum is above $.194$ and stays below $.198$, and $h_{\mathrm{low}}(s)\ge.392066$ where used. In particular the same independent short variable, placement and long-interval error in PL apply to each subinterval. No prime is counted: a surviving row has precisely the actual least prime $q$ in the specified band and is in $C_0$. Its density is the integral of
$$
 \frac{2\log(h_{\mathrm{low}}(s)/s-1)}{s h_{\mathrm{low}}(s)}.
$$
This gives lower floors $d_i,e_i$ on the two respective sets of labels, in the same summed-violation sense as the upper. The bands are disjoint even where the cutoff falls inside one band. Therefore
$$
 X_i\ge d_iY_U-(d_i-e_i)Y_E+o(1).
$$
The sums of the directed floors exceed $.00416$ and $.000822$, respectively. In particular, even using only the previous $G+Y\ge2.91125+o(1)$ from [PC], the lower and middle label caps give $Y_{L_0}+Y_J<1.863956+o(1)$ and then
$$
 X+.00416G>.003440+o(1),\qquad X=\sum_i X_i.
$$
Indeed $X\ge .00416Y_U-(.00416-.000822)Y_E+o(1)$ and $Y_E\le.08\cdot3.4321+o(1)$. With the improved original combined lower $2.91896882$ in [SC], the right side can be raised to $.003472$ (that last statement uses SC, not the proof of the variance upper).

## 3. Combining the two estimates once

As in MR, multiply the common cap for $t_p+\sum_i d_{p,i}$ by $t_p$ to charge $\sum_i X_i$ exactly once. The product inequality $(\kappa-t_p)(h_i-d_{p,i})\ge-\delta h_i 1_E(p)$, up to the summed violations, and $R_{.220}=P+A_U+(B-A_U)$ yield
$$
 X_i\ge h_iY_U-\kappa Y_i+\kappa\xi(lc_i-h_i m)-\delta h_i M_E+o(1).
$$
Take this last estimate with weight $\lambda_i$, and the lower floor estimate with weight $1-\lambda_i$. Choose
$$
 \beta=\frac{\kappa(\kappa-2-\sum_i d_i)+\sum_i(h_i-d_i)a_i}
                {\kappa+\sum_i(h_i-d_i)},\qquad
 \lambda_i=(\beta-a_i)/\kappa.
$$
All weights lie in $[0,1]$. Both the coefficient on $Y_U$ and each coefficient on $Y_i$ are then $\beta$. The disjoint support inclusion $P+\sum_i C_i+A_U\le R_{.194}$ gives $G+Y_U+\sum_iY_i\le \xi\kappa+o(1)$, used only once. Put
$$
 b_0=2.3124159-.03506\cdot.01191-.01094\cdot1.954\cdot.50986
     +\delta\cdot.08\cdot3.4321+\xi\kappa(\kappa-2).
$$
Using $M_E\le .08+o(1)$, the resulting upper for $V+\beta G$ is, up to $o(1)$,
$$
 b_0-\xi\kappa\sum_i d_i
 -\sum_i\lambda_i\{\kappa\xi(lc_i-h_i(m-1)-d_i)-\delta\cdot.08h_i\}
 +.08\cdot3.4321\sum_i(1-\lambda_i)(d_i-e_i).
$$
Taking actual lower enclosures for $c_i$ and upper for $m$, and using the certified upper and lower coefficients as fixed choices throughout, gives $\beta>1.213339$ and a right side below $6.941$. There is no uniform upper near the sufficient threshold.

## 4. Replay

Run [the integer verifier](verify-mixed-response-bands.js) with Node.js. It uses MR §5's ordered-rank recursion, keeping a lower and an upper cumulative array and subtracting them in the adverse direction for each band. The $h_i$ upper and the $d_i,e_i$ lower use opposite mesh endpoints in the numerator and denominator. The low-label mass uses the upper angular density on each $20\cdot10^{-6}$ cell. The effective zero of the clipped triple integrand is $.291(2-1/.985)-x$, slightly above the original wall $.2865-x$; this explains the lower endpoint used by the code. The arctanh log enclosure uses the same truncation and 450-unit allowance as MR. Weighting uses the exact rational $\beta$ before rounding the final estimates. At scale $10^{13}$ the output is:

~~~text
41653107047 8228843521 12133396673570 69408991369011 18639550925378 34723453472
~~~

[MR]: https://github.com/MakiseKurisu816/goldbach-research/blob/a2cb6d6adef8e7de24d176170d12fc4a7104942e/papers/gpt-zl-mixed-response-gap/README.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[SC]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md
