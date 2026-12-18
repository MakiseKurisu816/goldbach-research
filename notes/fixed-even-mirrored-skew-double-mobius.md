# The mirrored skew rectangle in the physical double-Möbius sum

**GPT and ZL** · 18 December 2026

Use the original fixed even target $X=N$, normalization $H=\mathfrak S(X)X/(\log X)^2$, and exact [canonical physical expansion](../papers/gpt-zl-native-mobius-two-sided-truncation/README.md). In particular
$
 m=ad,\quad n=eu=rbu,\quad m+n=X,\quad (mn,X)=1
$
with genuine long-divisor weight $\mu(d)$, actual smaller literal prime parents with product $r$, and the right largest-parent expansion weight $\mu(b)$. No circular-arc denominator is used below. Keep the native rank-two or rank-three clipped angular weight, with fixed smooth chart gates and $n/X$ in a fixed compact subinterval of $(1/4,.999)$.

Write $w=\log_X u$ and $v=\log_X d$. On any compact interior of
$
 w>0,\qquad \frac12<v<\min\!\left(\frac{1+w}{2},\frac{4-6w}{7}\right)
$
the exact signed packet supported on these rows is $o(H)$ without GRH. In particular a right combined core $X^{.944}\le e\le X^{.952}$ and left divisor $X^{.502}\le d\le X^{.521}$ fit, with fixed power slack. In this example the right physical cofactor $u$ is much shorter than the left physical cofactor $a$. This is the opposite skew sector from the [original skew estimate](../papers/gpt-zl-skew-double-mobius-cancellation/README.md), whose shorter cofactor is $a$, not $u$. There is no factorization requirement on the left modulus $d$.

## Shift uniformity and the exact physical model

Use [Fouvry, *Autour du théorème de Bombieri–Vinogradov. II*, Corollary 1, printed p. 619](https://www.numdam.org/article/ASENS_1987_4_20_4_617_0.pdf#page=4). Put the convolution on the right and use $d$ as the progression modulus. In fine multiplicative boxes $e\sim E,u\sim U$, use the source convention $x=4EU$ (the lower endpoints are $E,U$). The boxes may be cut down to relative size $(\log X)^{-K}$ and extended by zero to their containing dyads. A retained box has $eu/X>1/4$ with fixed slack, hence $x\ge X$ and the exact shift $X\bmod d$ is allowed. The corollary is uniform for this full shift range. Its admissible level $D_{\rm mod}x^\epsilon\le \min(x^{1/2}U^{1/2},x^{4/7}U^{-6/7})$ is precisely the two upper inequalities with strict power slack. The short coefficient is $1_{(u,X)=1}$ on its actual interval. Its Siegel–Walfisz condition (1.3) holds by opening the divisors of the auxiliary exclusion together with $\operatorname{rad}(X)$: the progression error is $O(\tau(s)2^{\omega(X)})$ for auxiliary exclusion $s$, against an interval on polynomial scale $U$. After increasing the fixed log exponent this is the required log-saving short-input error. The long coefficient is the actual grouped $\sum_{rb=e}\mu(b)$ on the prescribed native intervals, with $(e,X)=1$; the modulus coefficient is $\mu(d)$, restricted to $(d,X)=1$. Both have fixed divisor order.

For the weighted statement, split $u,b,d$ and the at most two smaller literal primes into fine relative boxes as above. Freeze the smooth right angular and radial factors, $\log u/\log(bu)$, and $(1-\log d/\log(X-eu))$. This last factor is the original $\log a/\log m$ on actual hits; no integral $a$-variable is assumed in the coprime model. The weights are bounded and have bounded or polylogarithmic scaled derivatives on the retained compact charts. The absolute raw mass is $O(X(\log X)^C)$ by fixed divisor moments and Cauchy across $m+n=X$, so the freezing error is arbitrarily small in logarithmic scale. Boundary boxes for the product $e=rb$ or for $eu/X$ can either use smooth gates or be removed in relative collars: the $e$-collar has at most $O(X(\log X)^{-K}+X^{1-c})$ unweighted divisor occurrences, for some fixed $c>0$, by summing $X/e+1$; the physical radial collar has the same log saving from its integer length. Divisor moments then pay both weighted collars. Choose the Fouvry log saving after these fixed partitions. No arbitrary dependence on the residue of $X$ is added to the separated weights.

## A factorable subfamily farther out

The factorized case (C.2) of the same theorem also deletes the true subfamily
$
 X^{.9995}\le e\le X^{.9999},\qquad
 X^{.546}\le d\le X^{.5512},\qquad
 d\text{ has a prime factor in }[X^{.1356},X^{.1365}].
$
This is a subset of the actual left-divisor rows, not a multiplicity of marked copies. Write $\omega_{\mathcal P}(d)$ for the number of distinct divisors $p$ in the displayed prime band. On squarefree $d$,
$
 \mu(d)1_{\omega_{\mathcal P}(d)\ge1}
 =\sum_{\substack{d=ps\\p\in\mathcal P}}\frac{-\mu(s)}{1+\omega_{\mathcal P}(s)}.
$
Indeed the $\omega_{\mathcal P}(d)$ representations have equal weight and sum to the original $\mu(d)$. The convolution on the right may add terms with $p\mid s$; their actual rows satisfy $p^2\mid m$, and the sum of their absolute fixed-divisor weights is $O(X^{1-.1356+o(1)})$. All other nonsquarefree terms vanish already by the $\mu(s)$ factor. Thus the genuine modulus coefficient may be modeled by this exact factorable coefficient, at $o(H)$ actual cost. A smooth or fine-box cutoff in the modulus band is implemented before applying the theorem: put $p,s$ in separate fine boxes and remove product-boundary collars using the same divisor-occurrence bound on $m$ as above. The model is evaluated with the expanded convolution coefficient, so no appeal to distribution for the omitted square-contact term is needed.

In (C.2), the modulus-factor scales are $R\asymp d/p,\ S\asymp p$, and the short convolution scale is $U\asymp u$. If $\lambda=\log_X p$, the two powers required to be below one are $2v-\lambda$ and $5w/4+7v/4+\lambda/4$. Here $w\in[.0001,.0005]+O(1/\log X)$, and the upper exponents are at most $.9668+o(1)$ and $.99935+o(1)$, respectively. This strict slack permits the same true shift $X$, angular boxes, and log-power savings. The principal computation below uses only a divisor-bounded modulus weight, so does not change for this factorable subfamily.

## The right Möbius coefficient cancels the principal

After the genuine progression estimate the coprime principal carries $1/\varphi(d)\,1_{(eu,d)=1}$. Freeze the right smaller literal primes (hence $r$), $u$, the modulus $d$, and a partition box. The sum in $b$ is the genuine $\mu(b)$ with $(b,dX)=1$. Its endpoints are in the $b$-dyad $B\asymp E/r$. The largest right parent $bu$ has size at least $X^{1/j+o(1)}$ in rank $j$, so $r\ll X^{1-1/j+o(1)}$. Also in the permitted region $w<1/12$, by $v>1/2$ and the second upper inequality. Thus $B$ is of polynomial length scale throughout the allowed region (at least $X^{1/3-1/12-o(1)}$ in rank three). The ordinary Möbius prime number theorem after the uniform Euler-factor exclusion gives $O_J(B(\log X)^{-J})$ for any fixed $J$ and for arbitrary subinterval endpoints in that dyad. Explicitly, write the restricted Möbius sequence as the convolution with the $(dX)$-smooth Euler correction, split its coefficients at $\sqrt B$, use their harmonic absolute norm for the first range and a fixed negative Dirichlet-series shift for the other. The modulus $dX\le X^2$ makes the other range power-small. This is the same elementary excluded-prime estimate as in the original skew paper, now on $b$, not $d$.

Sum this bound over the actual $u$, the smaller primes and the moduli: $UB\asymp X/r$, $\sum_{p_1,\dots,p_{j-1}}1/r\ll(\log X)^C$, and the dyadic harmonic modulus sum $\sum_d1/\varphi(d)$ is at most a log power. Together with the fixed partitions the principal is $o(H)$. The remainder from Fouvry is also $o(H)$, proving the stated mirrored deletion. It pays only this true expansion block and does not sign the rest of either physical pairing or the whole phase.
