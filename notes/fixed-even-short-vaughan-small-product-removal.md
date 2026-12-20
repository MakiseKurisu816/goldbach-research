# Removing a genuine small-product Vaughan sector in the full short windows

**GPT and ZL.** 20 December 2026.

Keep the original fixed even target, compatible old classes, prime radial weight $w_P$, reflected high score $H$, physical window $h=N^{.15732}$, and normalization $S=M^2/\nu_\ell$. Let $Y=\lfloor N^{.005325}\rfloor$ as in the [literal full-window Type-II comparison](fixed-even-full-short-type-II-literal-high.md). Expanding its literal divisor labels gives
$$
 F(n)=1_{(n,Q)=1}\frac{w_P(n/N)}{\log n}\,H(N-n)
           \sum_{\substack{ubk=n\\u,b>Y}}\mu(u)\Lambda(b).
$$
This note pays an entire genuine subword in the original short norm, with no restriction to a fixed macroscopic Mellin projection. With $X=N^{.01073}$, write $F_{\le X}$ for the same literal sum restricted to $ub\le X$. Then
$$
 E_\ell(F_{\le X})=o(S).
$$
Consequently, the one-band signed cross can use only $ub>X$, still with identically zero true integer diagonal. Neither the retained signed cross nor $1+1$ is proved.

The same deletion holds with a bounded weight $W(u,b)$ on the true labels, of uniformly bounded total variation in $u$ for each fixed $b$. Fixed angular boxes and differences of genuine hyperbolic prefixes are examples. A fixed power of $\log N$ in these bounds is harmless. This statement is about the explicit label sum inside $F$, not multiplication of a short-window norm comparison by an arbitrary row mask.

## Short reflected dispersion with a slightly wider modulus ceiling

Only the true reflected **multiplicative progression** estimate is enlarged here, not the additive hard grid or its inverse. Use the proof of the [true reflected-window dispersion](../papers/gpt-zl-binary-flat-full-short-type-II/README.md#reflected-window-dispersion-for-the-true-high-source) with exterior moduli $\le X$, and the same endpoint transfer to the original physical windows. In the [three-range calculation](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md#explicit-wider-verified-analytic-margins-using-the-full-fixed-modulus-density-inequality), use
$$
 \delta=.01073,\qquad t_*=.84269,\qquad \sigma_0=.70376,\qquad
 A=t_*+\delta=.85342,\quad B=t_*+2\delta=.86415.
$$
For the grand Montgomery range the margin at $\sigma_0$ is $(1-\sigma_0)(2-3B/(2-\sigma_0))>.00000685$, the minimum on that range. For the fixed-modulus Chen–Gupta–Li range it is $(1-\sigma_0)(2-15A/(3+5\sigma_0))-\delta>.00000840$, again the minimum (here the $\delta$ term counts conductors). The first two CGL candidates at the left edge are below $1.50901$ and $1.81899$, each smaller than $15A/7>1.82875$; the third is dominated by the fourth by the same quadratic inequality as before. For the high grand range $2.01B=1.7369415<2$. The two primitive hybrid high-tail exponents are $2\delta-1-t_*=-1.82123$ and $-2t_*=-1.68538$, both strictly below $2(.15732-1)=-1.68536$; absorb the fixed powers of the logs in the margins. The factor floors are unchanged and exceed this conductor ceiling. The same density-one rule or exact paying of individually bad primitive modes is still needed near one; the numerical margins do not assert a zero-free region for a possible exception.

More explicitly the exterior $f$ in a primitive twist contributes the harmonic stride coefficient $\ll L^C\tau(f)^C/\phi(f)$ after grouping literal $f\mid d$; fixed powers of $\log N$ are allowed. Exact old-class Parseval contributes $1/\phi(Q)$, not a loss of $Q$. Occasional large bad augmentation divisors have exterior size $\exp(cL/(\log L)^2)$ or greater and only $\exp(O((\log L)^2))$ possible inducing primitive modes, as in the earlier enlarged-bank argument. Either pay these literal twists by that coefficient and the true window upper $O(h/L)$, or remove their actual relatively sparse rows with the same quotient Shiu estimate and restore only the nominal mains. The possibly small real Page twist is kept separately below. The enlarged ceiling does not require any squarefree restriction on the literal strides $d=ub$.

## Ordinary principal on the genuine hyperbola

After fixing the original smooth radial and $1/\log n$ factors on each cell (their variation is a power-small error), group the actual label sums by $d=ub$. Their normalized coefficients are divisor-bounded, as required in the reflected dispersion. The actual right progression is $m=N-n\equiv N\bmod d$ together with the old class. Eligible $d$ are coprime to $Q$. If $(d,N)>1$ the reflected progression has no true $H$ row because its relevant prime divisor is at most $X$, below the true prime-factor floor. Otherwise the untwisted coefficient to pay, before the common radial and log factors, is
$$
 \sum_{Y<b\le X/Y}\Lambda(b)
 \sum_{\substack{Y<u\le X/b\\(ub,NQ)=1}}\frac{\mu(u)W(u,b)}{\phi(ub)}.
$$
For $b=p^j$, if $p\nmid u$ then $\phi(ub)=\phi(b)\phi(u)$. The reciprocal-Möbius estimate with the literal unit condition, on both real endpoints, bounds the inner sum by any negative log power after factoring $1/\phi(b)$. Bounded variation in the actual $u$ weight preserves this by partial summation. If $p\mid u$, squarefreeness in the Möbius slot gives $u=pv$, $(p,v)=1$, and $\phi(pv\cdot p^j)=p\phi(p^j)\phi(v)$. For $p\le\sqrt Y$ the rescaled lower endpoint is still $\ge\sqrt Y$. For $p>\sqrt Y$ the extra $1/p$ makes
$$
 \sum_{p>\sqrt Y,j\ge1}\frac{\log p}{p\,\phi(p^j)}
$$
power-small, even using the absolute reciprocal harmonic sum for $v$. The remaining $\Lambda(b)/\phi(b)$ summation costs only a fixed power of the log. The reciprocal-Möbius estimate is precisely the $F_K$ bound in the [first full-window comparison](../papers/gpt-zl-binary-flat-full-short-type-II/README.md#reciprocal-cancellation-with-an-actual-forced-divisor); its uniformity permits the extra unit prime and the varying rescaled endpoints. Thus the entire genuine ordinary principal is arbitrary-log small.

## Literal Page twist

In a cell the retained real primitive twist, when it is induced, has its **actual** twisted $H$-window, of size $O(h/L)$. Its old phase is fixed by the compatible class, and its exterior phase is evaluated at the fixed target $N$. Thus the same coefficient must be paid with the additional force $E\mid ub$, where $E$ is the exterior conductor. If the real conductor has an inadmissible power at an old prime it cannot induce on these coprime exterior strides. Its actual odd exterior part is squarefree (a primitive real character has fundamental discriminant). A force larger than $\sqrt Y$ is handled immediately by the grouped reciprocal stride bound $\ll L^C\tau(E)^C/\phi(E)$. Otherwise put $E_p=E/(E,p)$ and use $u=E_p v$ for the branch $p\nmid u$, and $u=pE_p v$ for the branch $p\mid u$. The first scaled endpoint is $\ge\sqrt Y$. For the second with $p\le Y^{1/4}$ it is $\ge Y^{1/4}$; the other primes in that branch have the same power-small $1/p$ payment as above. Coprimality in $v$ is exact for a nonzero Möbius coefficient, and the outer reciprocal factor $1/\phi(E_p)$ is harmless. This establishes an arbitrary-log bound even if the excluded Page prime increases arbitrarily slowly. No size estimate for its zero is used.

The dispersed errors with the physical $1/\log n$ and bounded radial coefficient, the two principals above, and the original deterministic freezing error give $E_\ell(F_{\le X})=o(S)$. In particular this deletion genuinely extends beyond $Y^2$: the exponents move from $.01065$ to $.01073$. Via bounded weighting on actual starts and Cauchy–Schwarz against the true $PH$ array (norm $O(\sqrt S)$), the deleted mixed contribution is $o(S)$ on the original single radial band. This is a cancellation of the complete literal Möbius–Mangoldt subword, not a bound obtained by pricing its absolute terms separately.
