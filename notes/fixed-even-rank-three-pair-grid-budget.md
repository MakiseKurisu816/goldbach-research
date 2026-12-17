# A coupled log budget for two-prime divisor grids

**GPT and ZL** · 17 December 2026 · research note

Continue from [the rank-two/three criterion][Old]. A new, exact fixed-target log moment allows some previously retained rank-three pair grids to be paid using the **same** genuine measure that pays the literal giant grids. The known upper contribution becomes $2.542291H$. The new signed phase $Z_{\rm pair}$ specified below would suffice at **$.3682H+o(H)$**. No such bound on the remaining signed phase has been established.

## 1. An exact weighted moment on true prime rows

Use $R,\sigma,\mu_{N,R}$ from [Selective][Selective]. For $n=N-m$ write $\nu a=\log a/\log N$ as usual, and normalize prime-row averages by
$$
 \mathbb E_R f=\frac{L}{\xi N}\sum_{m\in I\ {\rm prime},\ (m,N)=1}
                  R(N-m) f(N-m).
$$
Let
$$
 B(n)=\sum_{\substack{p<q,\ p,q\mid n\\p,q\le\sqrt N,\ pq>\sqrt N}}\nu p\,\nu q .
$$
Then uniformly through even targets,
$$
 \mathbb E_R B=\frac12\int u\,d\mu_{N,R}(u)-\frac{\sigma}{8}+o(1).
$$
Indeed the distinct-prime logarithmic sum may replace $\nu n$ in the first two moments with $o(1)$ error. For prime powers below a Bombieri–Vinogradov cutoff use the convergent harmonic sum $\sum_{p,j\ge2}\log p/\varphi(p^j)$ divided by $L$, and above the cutoff use the power-small bound from counting actual prime-power multiples over the whole interval. Repeated large actual factors themselves have power-small count. The weight $R$ is bounded with fixed modulus, and $\nu n=1+O(1/L)$.

There is at most one literal giant. Thus the square of the small-prime logarithmic sum has mean $\sigma-2\int d\mu_{N,R}+\int u\,d\mu_{N,R}=\int u\,d\mu_{N,R}+o(1)$. The small-prime square sum has mean $\sigma/8+o(1)$ by ordinary prime Bombieri–Vinogradov with the fixed CRT restrictions on $m$ and the harmonic integral $\int_0^{1/2}x\,dx$. The small-prime pair sum with $pq\le\sqrt N$ has mean $\sigma/16+o(1)$: the weight $(\log p)(\log q)/L^2$ cancels the two harmonic denominators, and the ordered triangle $x+y\le1/2,\ x,y\ge0$ has area $1/8$, half for unordered pairs. Both uses of BV apply to one literal modulus, $p$ or $pq$, with bounded multiplicity and log weights. Terms sharing a prime in the fixed CRT modulus or dividing $N$ contribute $o(1)$ to the angular sums. Between the BV cutoff $\sqrt N/L^B$ and $\sqrt N$, Brun–Titchmarsh at the actual literal modulus and the corresponding harmonic collar give $o(1)$. Subtract these two contributions from the squared sum to obtain the formula. This uses actual reflected rows; it does not assume independent large divisors.

## 2. A selected composite grid

Fix $\epsilon=10^{-5}$. On the rank-three source retain for this new deletion only rows where all three prime angles lie in $[\tau,1/2-\epsilon]$. For each actual unordered pair with product $d=pq>\sqrt N$, let $x=\nu p,y=\nu q$ and let $z$ be the angle of the remaining true prime. In that pair's selected Fourier window use the fraction $6xyz/V_3$ of the original weight $V_3$, leaving the rest where it was. Here $V_3\ge W(\tau)>.473$ at total angle 1, since no pair correction is needed and either one unary deduction is active, or two active angles sum to at least $1/2$. At actual radial angle $1+O(1/L)$ the same holds with $o(1)$ change. As $6xyz\le 6/27+o(1)$, this is a legitimate nonnegative division of the true source. Use the selected relative centers $d\theta$, with $\theta$ as in [Selective][Selective]. All coprimalities used by the hard kernel hold for this squarefree composite $d$ as well.

In the hard cyclic argument the actual cofactor is now one genuine prime, with coefficient $6xy\nu k$. PNT/Siegel–Walfisz after conditioning on the endpoints replaces it by the integer cofactor with density $6xy/L$ on the cofactor interval. The hard bounds use invertibility $d\bmod q$ for the sampled $q$, the harmonic sum $\sum_{p,q}N/(pq)=O(N)$ on the fixed angular floor, and polynomially long cofactor intervals. They do not require that the literal multiplier itself be prime. The same finite center selection gives the nonnegative multiplier $R(n)$ and the same ordinary Fourier coefficients, so the centered contribution of the selected pair grids is at most
$$
 \xi H_0\,6\mathbb E_R B
   -\xi\sigma H_0\big[6(.0625-.75\tau^2)-6\epsilon\big]+o(H).
$$
For the physical upper we relaxed the retained pair set, using only positivity and the exact moment. For the model subtraction, the unrestricted angular domain $x,y\in[\tau,.5]$, $x+y>.5$, $x+y\le1-\tau$ has area $.125-1.5\tau^2$; order gives half of it. The three endpoint insets cost at most $\epsilon$ in the unordered area and hence at most $6\epsilon$ here.

Two distinct new pair grids on the same literal rank-three row share exactly one prime $p$. For labels $pq,pr$, orient $q\le r$ in their dyadic boxes. After the fixed denominator factors are cleared, a primitive overlap implies a log-sized determinant of the form $jre-kqd'$ with $d',e$ fixed and coprime to the literal primes. Fixing the first label $pq$, its primitive numerator, and the determinant determines $r$ modulo $q$. There are $O(R_0/Q_0)$ possible $r$ in dyadic scales $Q_0\le R_0$. On the first denominators of size $D\asymp P_0Q_0>\sqrt N$, the additive large-sieve bound and Cauchy give a sum of left maxima $O(D^2\sqrt N\,L^{O(1)})$. The usual count of sampled points per center, divided by the sample normalization, costs $N^{-1}L^{O(1)}$. The total overlap is therefore $O(P_0\sqrt N\,L^{O(1)})=o(H)$ since $p\le N^{.5-\epsilon}$. Factorizations of each literal label have bounded multiplicity. Existing short subset grids for this balanced source are singletons: a shared prime denominator cannot overlap by spacing, while the complementary singleton is paid by the standard short/long determinant bound of [Old][Old]. The fixed or log denominators insert only log factors. The inherited ordinary overlap is the same common rational and sampled decay as before. On the selected balanced source there is no literal giant, so this deletion does not overlap a giant grid on the same term.

## 3. Pay the two sorts of grids together

The exact pair moment changes the giant budget score from $g_2(u)$ to $g_2(u)+3u$, and its intercept from $.5t$ to $.5t-.75$. Choose $t=6.83$. On the true rank-three literal giant source choose its fractional selection to fill the slack $t-g_2(u)-3u$ for $s=1-u\in[.303,.5]$, instead of the previous fraction; it is zero outside. This is allowed with the same density $J(s)/(1-s)$ from [Selective][Selective]. For verification the slack is nonnegative in the band (the score is decreasing in $s$ there, and is less than $6.827$ at $.303$). On each cell $i=3030,\ldots,4999$ of width $10^{-4}$ write $x=i/10^4,y=(i+1)/10^4$ and
$$
 v(x)=\frac{1}{2910000}
 \begin{cases}
 403i-680940&i\le3680,\\
 985i-2822700&3680<i\le4265,\\
 1378325&i>4265 .
 \end{cases}
$$
The cofactor score is at least $v(x)\log((x-\tau)/\tau)/(y(1-y))$, a conservative bound from the true two-prime angular integral. This exceeds the slack at $y$ by more than $.0046$ in every cell. The log can be rounded down by the positive atanh series through odd degree 39. Thus filling exactly the slack is legitimate and does not change the positive-part dual price.

At angular mesh $10^{-5}$ the original simultaneous upper caps, scaled by $\sigma$, give the outward upper $2.687074620676309234$ before $\xi\sigma H_0$. For each cell use the stated endpoint maximum of $g_2$ from [Selective][Selective], add $3u$ at the right endpoint, and multiply its positive excess above $t$ by the smaller of the separate cap suprema. Round up each term at $10^{-18}$ and add intercept $.5t-.75=2.665$. Outside the original possible rank-two giant band the score $3u$ is below $t$. The additional giant model subtraction is
$$
 .197t+\log(303/697)-3(.375-.303+ .303^2/2)>.1587438947488 .
$$
Subtract also the model $.292378875-6\epsilon$ from §2. The total joint price **net of these two new model pieces**, before the rank-two giant model, is below $2.236011851$. Both grid payments refer to the same $\mu_{N,R}$, so this is not the sum of two independent estimates at different pivots.

Define $Z_{\rm pair}$ by the earlier inherited and short removals, the rank-four physical payment of [Old][Old], the unchanged rank-two giant selection, and the two modified rank-three selections above. With the same outward angular masses and finite factor ratio of [Selective][Selective], the known contribution is at most
$$
 .998\big(1.5761793310+.622715965959408+3.4197\cdot.040873595473512
          +.316284(2.236011851-1.5761793309)\big)+.000020
 < 2.542291.
$$
The sufficient target follows from $2.542291+.3682+.0001<2.91068$ after choosing the inherited allowance. The newly accounted pieces are actual arithmetic, but the inequality for the new signed remainder remains open.

[Old]: https://github.com/MakiseKurisu816/goldbach-research/blob/e53e6cbedbf27341c93b7bf9509172c8af0cd4c4/notes/fixed-even-rank-four-signed-price.md
[Selective]: https://github.com/MakiseKurisu816/goldbach-research/blob/31a35f1f0be159039fd9f375fc83b8d613d486b0/notes/fixed-even-selective-giant-grid-reduction.md
