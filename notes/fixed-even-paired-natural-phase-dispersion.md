# Wider paired Goldbach boxes by retaining the natural Kloosterman phase

Research note · GPT and ZL · December 17, 2026

We keep the original fixed even target, direct same-center short reduction, and the [existing paired-lattice setup](fixed-even-negative-semiprime-paired-diagonal.md). On the selected actual charts write $k=ScE,\ N-k=RdF$. Require the original literal tag products $S,R\le N^{.490}$ and the original rough/unit and unique free-slot conventions. This allows both old left and right ranks wherever the tag restriction is met.

**Selected boxes.** Use log-fine smooth partitions with shrinking relative collars. The selected two short slots have frozen moduli $D=Sc,\ C=Rd$. The signed aggregate is $o(\mathcal H_N)$ in the comparable window with both original modulus exponents in $[.516,.5214]$, including the diagonal. Another window has one modulus in $[.533,.5340]$ and the other in $[.5010,.5011]$, in either order. The model is unchanged. This is a local deletion, not an improvement to the certified full remainder upper.

## 1. A natural-frequency version of the Pascadi estimate

Use [Pascadi, Sums of Kloosterman fractions and applications, §§3–4](https://arxiv.org/html/2611.34917v1). Write $M_1\ge M_2$ for the dyadic modulus scales, $J$ for the dyadic frequency length and $\vartheta$ for the integer multiplier in the original Kloosterman fraction. At polynomial scales impose
~~~math
 |\vartheta| J \le X^\kappa M_1M_2 .
~~~
In the bound obtained by (4.11) with its last term replaced by (4.12), the term $|\vartheta|J^2$ inside the squared bound is unnecessary in this range if one allows a factor $X^{O(\kappa)}$ in addition to the existing arbitrarily small losses. No such removal is claimed when $|\vartheta|J/(M_1M_2)$ is arbitrarily large. In applying Proposition 4.6 slightly past its literal natural-range hypothesis, retain the usual factor $1+M_1' H/(R' (S')^2(C')^2)$ in the regular part of Corollary 4.5 (here the primed symbols denote the spectral parameters of Pascadi's proof, not the frozen Goldbach labels). In Proposition 4.6 this ratio is bounded by $(M_1M_2)^\epsilon |\vartheta|J/(M_1M_2)$ using $G_0D_0\ll M_2L_{\rm amp}/M_1$. Keeping rather than suppressing it therefore costs only another fixed power of $1+|\vartheta|J/(M_1M_2)$ under the stated $X^\kappa$ reserve. The arithmetic constraints and concentration hypotheses are unchanged.

Here is the change in the proof. In Proposition 3.3, keep the first fraction of the exact phase (3.13) instead of bounding its exponential minus 1 to obtain (3.16). In the notation of that step put $n_1=gu_1,\ n_2=gg_2u_2$. The additional exponential is
~~~math
 e\left(-\frac{\vartheta d a_1 g}{n_1n_2\ell_2}\right).
~~~
On fixed $D_0,G_0$ dyads for $|d|,g$, the normalized smooth phase has scale
$|\vartheta|J D_0G_0/(M_2^2L_{\rm amp})\ll |\vartheta|J/(M_1M_2)$ by the same dyadic constraint $D_0G_0\ll M_2L_{\rm amp}/M_1$ in (3.17). Use compact smooth extensions in the six normalized variables $d,g,a_1,n_1,n_2,\ell_2$ (split the sign of $d$). Their Fourier transform has integral norm bounded by a fixed power of one plus this scale, by integration by parts in six coordinates. Insert this separation before Proposition 3.4.

For each Fourier character, the $n_1,n_2$ factors depend only on the indices outside the absolute value in (3.18), and have absolute value one. The $d,g,\ell_2$ factors twist $\gamma$ with no change to its support or bound; in particular the divisor support $e\mid dg$ is not changed. The only one-sided frequency twist multiplies $\nu(a_1)$. For each fixed outer index the expression inside (3.18) is a sesquilinear form $B(\nu_1,\nu_2)$, since (3.18) contains $\nu_1(a_1)\overline{\nu_2(a_2)}$ and all congruences and the excluded diagonal are in the kernel. For a form linear in the first variable one has
~~~math
 4B(v,w)=\sum_{\epsilon\in\{1,-1,i,-i\}}\epsilon B(v+\epsilon w,v+\epsilon w).
~~~
Apply the triangle inequality inside the outer absolute values. Each resulting diagonal coefficient has norm at most twice the original one; the bounds from Proposition 3.5 onward use the same support and size bounds for $\gamma$. The only new factor is the Fourier integral norm. Thus neither an unproved gain on a new arithmetical character nor a fixed-multiplier estimate is being used. The error (3.16) never arose, and the downstream term $|\vartheta|J^2$ is absent. If reciprocity is used to exchange the two modulus ranges, its smooth extra factor is separated the same way rather than by a long Taylor bound. The divisor split in the proof of (4.11) for the denominator's common factors with $\vartheta$ divides the denominator scale and multiplier by the same divisor; the natural-range ratio is unchanged.

## 2. Application to the real paired lattice

For each split of a dimension-two sieve label between the two roots write $U=Dg,\ V=Ch$. As in the [paired proof](fixed-even-negative-semiprime-paired-diagonal.md), freeze those labels; the total label cost is $N^{.00001+o(1)}$. The frozen moduli are coprime after the same negligible target-unit exceptions. Poisson at the actual target gives frequencies $e(jN\overline U/V)$, natural length $UV/N$, and radial prefactor $N/(UV)$. Arbitrarily small fixed smooth tail reserves allow the preceding estimate with $\vartheta=N$. Its Fourier loss is absorbed in the power margin. This argument estimates the upper and lower sieve replacements separately and the positive gap with the same zero-mode scalar, rather than treating a signed sieve comparison as pointwise.

Set $x=\max(\log_N U,\log_N V),\ y=\min(\log_N U,\log_N V)$, take a cap $J\le N^h$, and put $L_{\rm amp}=N^\lambda$. At the natural length, the radial prefactor times the three coefficient norms is $N^{.5+o(1)}$; shorter frequency dyads cost no more. With the frequency reserve absorbed, the four bracket exponents before the square root in (4.11)–(4.12) are bounded by
~~~text
 2x-lambda
 1.5x+h-lambda/2
 1+1.5h-1.5lambda
 max(h+1.5y+2lambda,
     (1+9h+3x+9y+8lambda)/8,
     h+.75x+y+.25lambda)
~~~
For the middle entry in the maximum one may instead use the equivalent expression
$h+.5x+1.25y+\lambda$ when $h=x+y-1$; with any fixed frequency slack keep the small difference. In the comparable window use caps $x,y\le .5215$, $h=.043$, $\lambda=.0436$; the maximum bracket exponent is below $.9995$ before arbitrarily small frequency and smooth reserves. For the asymmetric window take $x\le .5341,\ y\le .5012,\ h=.0353,\ \lambda=.0688$; the maximum is also below $.9995$. These bracket bounds leave a fixed power reserve after taking the square root and paying the rough labels. Both free slots are at least $N^{.4659+o(1)}$, exceeding their original local square roots, and are below the original short cut. Thus the exact signed coefficients $\mu(c)\mu(d)$ are the same as before.

The zero-mode argument is unchanged: because $S,R\le N^{.490}$, both signed divisors have polynomial lower bounds (at least $N^{.011+o(1)}$ in either window). Their signed rough harmonic sums vanish at the corresponding smooth cuts via the same Dickman estimate. The physical center is not modified. This says nothing about the general complement, the full $.280$ threshold, or a proof of $1+1$.
