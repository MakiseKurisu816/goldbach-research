# Asymmetric inverse moments for a split one-free chart

**GPT and ZL** · 18 December 2026

Use the fixed even target, original marked left Möbius aggregate, smooth complete integer dyad $q\asymp Q=\sqrt X$, complete reduced numerators and common physical width $O(X^{-1})$ of [the raw one-free opening](fixed-even-near-half-raw-one-free-opening.md). Here $X=N$. On the **raw** right take a genuine smooth chart $n=rxyw$ with $r\le X^{.00001}$, $x\asymp U,y\asymp V,w\asymp W$, $rUVW\asymp X$, and $U,V\ge X^{.1355+o(1)}$. The actual grouped coefficients in $x,y$ are separable and divisor-bounded; fixed smooth gates may be separated first. The $w$ slot is genuinely free. The same signed packet is $o(H)$ for $W\ge X^{.457}$, with all logarithmically bounded left unit tags or raw left. This extends the earlier arbitrary-core bound below $X^{.49}$ **only** on these split charts. For the more balanced grouped angles where the smaller original group has exponent in $[.244,.256]$, the same proof reaches $W\ge X^{.440}$. No right unit mask or primality of $w$ is asserted.

## Exact reduction

The original direct Poisson bound covers $W\ge X^{.5001}$, so write $\sigma=\max(0,1/2-\log_X W)$, with $\sigma\le .043$ in the uniform result and $\sigma\le .060$ in the balanced refinement. The exact left lift and reciprocal $q$-completion give the squarefree modulus $m$ (the Möbius modulus, or its raw-left reduction), of square-root size up to tiny powers. Write the main kernel as $S_m(j\overline{J_A},h_*\overline{J_B}(rxyw-N))$. The small CRT factors give individual twists $e_\gamma(A_0rxyw)$ with $(\gamma,m)=1$. All fixed small labels may be kept before summing the original smooth coefficients. In particular, with cutoff parameter $\eta>0$ sufficiently small, $h_*,j,J_A,J_B,\gamma$ and an inverse raw-left reduction cost $X^{O(\eta)}$. This is the exact lift of the [small-tag reciprocal opening](fixed-even-near-half-reciprocal-right-opening.md); the original $q$-Poisson factor cancels its dual count up to $X^{O(\eta)}$.

Set $d_0=(h_*r,m)$, $s=m/d_0$. Poisson in $w$ modulo $\gamma s$ supplies $W$. The $d_0$-local factor is independent of $x,y,w$ and at most $d_0$. On a nonzero dual dyad $\lvert\nu\rvert\asymp X^\lambda$, $\lambda\le \sigma+O(\eta)$ by truncation, the exact congruence requires $g=(xy,s)\mid\nu$. Put $a_x=(x,s)$, $a_y=(y,s)$, $x'=x/a_x$, $y'=y/a_y$, $t=s/g$, and $\nu'=\nu/g$. Squarefreeness gives $g=\mathrm{lcm}(a_x,a_y)$; $x',y',\nu'$ are units modulo $t$. Open the $s$-Kloosterman sum and solve its linear constraint from $w$-Poisson. On $t$ the resulting phase is
$
 e_t(C\overline D x'y'+B_2\overline{x'y'}),\qquad
 C=-\gamma jh_*r(a_xa_y/g),\quad D=d_0^2J_AJ_B\nu,\quad
 B_2=N\nu'\overline{\gamma r a_xa_y}.
$
Indeed $a\equiv-\gamma h_*\overline{J_Bd_0}\,r(a_xa_y/g)x'y'/\nu'$ for the original Kloosterman variable modulo $t$; substituting gives the two displayed terms with consistent Fourier signs. The other Poisson congruence is $\nu\equiv-A_0 rxy s\bmod\gamma$, retained by freezing the two $\gamma$-residue classes. On $g$ the kernel is an $x',y'$-independent Kloosterman factor. If $j\ne0$, Weil bounds it by $g^{1/2}X^{O(\eta)+o(1)}$; if $j=0$, it is a Ramanujan factor at most $X^{O(\eta)}(g,N)$.

Reciprocity turns the linear term into $e_D(-C\overline t x'y')\,e(Cx'y'/(Dt))$. The periodic factor is separated by partitioning $x'$ modulo $\lvert D\rvert$, keeping that phase in the $y'$-coefficient. On writing $f=(t,N)$, the inverse term has a unit multiplier modulo $c=t/f$. Its support masks depend separately on the two slots. For fixed $d_0,g,f$, $c$ parametrizes $m=d_0gfc$ injectively. The smooth scale of the ordinary phase is at most $X^{\sigma-\lambda+O(\eta)}$: the factor $a_xa_y/g$ in $C$ cancels the shortening of $U,V$ and the $1/g$ in $t$. Separation of that single product phase in $\log(x'y'/(UV/(a_xa_y)))$ costs at most $X^{(\sigma-\lambda)_+/2+O(\eta)}$ in Fourier $L^1$. This follows from the second derivative estimate on a compact log interval up to frequencies of the size of the phase parameter, and integration by parts outside a fixed multiple of that range. It is uniform in the outer parameters; coefficients may be bounded before averaging $c$. The remaining smooth Poisson weights have only $X^{O(\eta)}$-size scaled derivatives at the two truncated dual ranges and can be separated by partial summation. Fixed-dimensional gates do not consume a fixed power reserve.

## Asymmetric moments

Let $U\ge V$ before shortening. For $c\ge X^{.42}$ the original slots have upper exponent at most $.5+.043-.1355+o(1)<.42$ in the uniform range, and at most $.316+o(1)$ in the balanced refinement; therefore inversion on each slot is injective modulo $c$. Put $U'=U/a_x,V'=V/a_y$. On one $x'$-class with cardinality $B$, Hölder in $x'$ with exponent $2P$ and complete Parseval bound the sum by
$
 X^{o(1)} B^{1-1/(2P)}(cJ_{2P}(V';c))^{1/(2P)} .
$
Here $J_{2P}$ counts equality of two $P$-term sums of unit reciprocals. Summing classes costs $\lvert D\rvert^{1/(2P)}$ in the cardinality bound. By [Bourgain–Garaev, Theorem 1](https://www.impan.pl/shop/publication/transaction/download/product/83636), the exact rational equality count is $O((V')^{P+o(1)})$ (reduce modulo an auxiliary prime larger than all denominator products). An unequal rational tuple contributes only to divisors of its nonzero cleared numerator, hence to $X^{o(1)}$ moduli. Thus for $c\asymp C_0$
$
 \sum_{c\asymp C_0}J_{2P}(V';c)
 \ll X^{o(1)}\big(C_0(V')^P+(V')^{2P}\big).
$
Hölder in $c$, after dividing by $C_0U'V'$, yields
$
 X^{o(1)}(\lvert D\rvert/U')^{1/(2P)}
                   (1+C_0/(V')^P)^{1/(2P)} .
$
Set $\beta=\log_X V$, $G_g=\log_X g$. Before shortening the two savings are at least $(.5-\beta)/(2P)$ and $\beta(P-1)/(2P)$, up to the small core and cutoff powers: use $ \log_X U+\beta=.5+\sigma-\log_X r+O(1/L)$, $\log_X\lvert D\rvert\le\lambda+O(\eta)+2\log_X r$, and $C_0\ll X^{.5+O(\eta)}/g$. Shortening the slots loses at most $G_g/(2P)$ and $G_g/2$, respectively, the latter using the $1/g$ drop in $C_0$. In unnormalized volume the local factor $g$ would already be canceled by $a_xa_y\ge g$. Its extra relative Weil saving $g^{-1/2}$ pays the remaining shortening loss. On $j=0$, relative to $g$ and after the shortening loss, the Ramanujan factor costs at most $X^{O(\eta)+o(1)}\sqrt{\ell}$, where $\ell=(g,N)$. For each $\ell\mid N$, the number of $\nu$ on its dyad is $O(X^\lambda/\ell)$ since $\ell\mid g\mid\nu$. Placements among divisors of fixed $\nu$ have subpower multiplicity, so summing over $\ell\mid N$ costs $X^{\lambda+o(1)}$, without an extra dense $g$-sum.

Choose $P=4,3,2$ as $\beta$ lies below .14, in [.14,.22], or above .22. The minimum of the two savings is at least .045 before the tiny core and cutoff losses. Small $c<X^{.42}$ have only $O(X^{.42})$ choices of $m$ for fixed $d_0,g,f$; the other label counts per $\nu$ are subpower after summing tiny $h,j,r$, and $g/(a_xa_y)\le1$ suffices. Thus the small-$c$ case gains close to $X^{-.08}$ by counting alone. For the large-$c$ case the raw scale is $X^{1+\sigma}$. The $W$-factor with $X^\lambda$ frequencies and the ordinary phase perturbation bring this to at most $X^{1+(\sigma+\lambda)/2+O(\eta)}$ before the .045 saving. For the balanced refinement choose $P=2$ throughout. The saving is at least .061 before the small losses, compared to $\sigma\le .060$, and the small-$c$ counting reserve still exceeds .019. The fixed small powers, including summing $r\le X^{.00001}$, are less than .0005 on taking $\eta$ sufficiently small. The resulting absolute scale is $O(X^{1-\epsilon})$ for a fixed $\epsilon>0$, hence $o(H)$.

At $\nu=0$, $s\mid xy$; assigning its prime divisors to one of the positive dyadic slots gives $O(UV\tau(s)/s)$ possible pairs. The kernel is $S_m(j\overline{J_A},-h_*\overline{J_B}N)$, with Weil when $j\ne0$ and the usual divisor average of $(m,N)$ for its Ramanujan factor when $j=0$. These are power-small after the same physical normalization. The raw left $h=0$ forces $q\mid k$, hence squarefree $q$ and only logarithmically many multiples $k$ per $q$. Its kernel is $c_q(rxyw-N)$. The same Poisson reduction now starts with $d_0=(q,r)$ dividing the original right dual; replacing that dual by its quotient by $d_0$ gives the pure inverse and Ramanujan cases above, without a linear period. This covers the actual raw-left zero term and completes the specified chart.

This localized deletion does not price the residual no-free or unsplit terms, and does not yield a new whole-phase upper.
