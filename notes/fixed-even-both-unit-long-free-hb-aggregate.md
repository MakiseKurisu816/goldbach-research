# Signed long-free Heath–Brown packets with both unit masks

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be fixed even, $L=\log X$, and $H=\mathfrak S(N)X/L^2$. Use complete reduced numerator fibers at $q\asymp Q$, $\sqrt X\ll Q$, with common radial half-width $O(Q^{-2})$. On the left open $\Lambda(m)/\log m$ by the order-three Heath–Brown identity and take **the signed aggregate** of terms that have a free slot longer than $W_0$, where
$$
 Q L^D \le W_0\le X^{1-\nu},
$$
$\nu>0$ is fixed, $D$ is a sufficiently large fixed constant, and both endpoints are scales of the actual free variable, not endpoints in the product angle. Keep the original common smooth radial weight at $m\asymp X$, supported in $m\le X$, and impose $(m,q)=1$. Pair it with the true opposite polynomial restricted to $(n,q)=1$, with deterministic coefficients $B(n)$ on $n\asymp X$, $\sum |B(n)|^2\ll X L^{C_B}$ for fixed $C_B$. The actual three-prime opposite arm has this coefficient norm by bounded multiplicity and its bounded or fixed logarithmic weights. Smooth scaled radial seminorms are bounded by fixed powers of $L$; a sharp interval in the common radial variable also works in the argument below. Bounded $q,\beta$-only prefactors are permitted. Then the specified long-free aggregate contributes $o(H)$. There is no claim for an individual HB summand, varying slot-dependent cutoffs, an arbitrary numerator clip, or the whole signed phase.

## 1. Aggregation before completion

Write $c_j=(-1)^{j-1}\binom3j$ for $1\le j\le3$ and $M=\lceil X^{1/3}\rceil$. In [Heath–Brown's order-three identity](https://doi.org/10.4153/CJM-1982-095-9), each term has $j$ factors $\mu_{\le M}$, $j-1$ free factors $1$, and one free $\log$. Since $W_0>\sqrt X$ up to a growing logarithmic factor, the selected free slot $w>W_0$ is unique. Put $k=m/w<X/W_0<M^2$. On this range
$$
 \mu_{\le M}^{*j}(k)=\mu^{*j}(k)-j\bigl(\mu_{>M}*\mu^{*(j-1)}\bigr)(k),
$$
since two truncated-out factors cannot occur. The same identity is usable inside any convolution of total argument $k$. We have
$$
 \sum c_j=1,\quad \sum j c_j=0,\quad
 \sum (j-1)c_j=-1,\quad \sum j(j-1)c_j=0 .
$$
Consequently the long-log placement contributes exactly $\mu(k)\log w$: convolve with $1^{*(j-1)}$, and the possible one truncated-out factor cancels by the second sum. The long plain placement (there are $j-1$ of them) contributes exactly $-(\mu*\Lambda)(k)=\mu(k)\log k$, by $\mu*1=\mathbf 1_{\{1\}}$, $\mu*\log=\Lambda$, the third sum, and cancellation of the truncated-out factor by the fourth. Division by $\log(kw)$ now leaves precisely $\mu(k)$. This does not replace a weight on an individual term: it is an exact identity after grouping all selected signed placements with the **same** free-slot and radial gates. The physical product $m=kw$ and its unit mask stay intact.

Thus, with $F_\beta(m)=F(m)e(\beta m)$ absorbing the common radial test and phase, the left sum at a reduced numerator $a$ is
$$
 \sum_{\substack{k\le K\\(k,q)=1}}\mu(k)
 \sum_{w>W_0} F_\beta(kw)e(akw/q)1_{(w,q)=1},\qquad K=X/W_0 .
$$
The original target factor outside both arms is $e(-aN/q-\beta N)$.

## 2. A modulus-dependent unit large sieve

Here is the complete square-norm bound used for the **actual** right unit mask:
$$
 \sum_{q\asymp Q}\sum_{a\bmod q}^{*}
 \left|\sum_{(n,q)=1} b_n e(an/q)\right|^2
 \ll (Q^2+J)\sum_n |b_n|^2
$$
for coefficients on an interval of length $J$. In particular it holds with $b_n=B(n)e(\beta n)$ at every common $\beta$, and for any subfamily. To prove it, multiplicative Parseval gives the left side as the energy of $\sum_n b_n\chi(n)$ weighted by $|\tau_q(\bar\chi)|^2/\phi(q)$. If $\chi$ is induced from primitive $\chi_*\bmod f$, then $q=fv$ and the Gauss sum is zero unless $v$ is squarefree and $(f,v)=1$; in the surviving case its squared norm is $f$. This follows by expanding the extra unit mask in its Gauss sum and applying the primitive Gauss identity, or directly by CRT when $v$ is coprime to $f$.

Expand the remaining condition $(n,v)=1$ over $h\mid v,n$. Weighted Cauchy with $W(v)=\sum_{d\mid v}d^{-\eta}$, for fixed $0<\eta<1$, costs $W(v)\sum_{h\mid v}h^\eta|\sum_m b_{hm}\chi_*(m)|^2$ (the omitted unit factors $\chi_*(h)$ have modulus at most one). At fixed $f,h$ we have
$$
 \sum_{\substack{v\asymp Q/f\\h\mid v\\v\ \mathrm{squarefree}}}\frac{W(v)}{\phi(v)}
 \ll \frac{W(h)}{\phi(h)} .
$$
Indeed $v=hu$ is coprime at the two factors, and the unrestricted dyadic harmonic sum of $J_0(u)=uW(u)/\phi(u)$ is bounded. The positive divisor increments $J_0=1*g$ have $\sum g(d)/d<\infty$ by their Euler factors ($g(p)=O(p^{-\eta})$, $g(p^k)=O(p^{-k\eta})$ for $k\ge2$). Apply the classical [primitive multiplicative large sieve](https://doi.org/10.1017/9781009445030.005) on $f\ll Q/h$, with weight $f/\phi(f)$ and interval length $J/h+O(1)$. The remaining sum is bounded by
$$
 \sum_{h\ll Q} h^\eta\frac{W(h)}{\phi(h)}
       (Q^2/h^2+J/h)\sum_m |b_{hm}|^2
 \ll (Q^2+J)\sum_n |b_n|^2,
$$
using convergence of $\sum_h h^{\eta-1} W(h)/\phi(h)$. As usual $+1$ in the length can be absorbed by $Q^2/h^2$ on the given range. No fixed rough support for $b_n$ is assumed. This is a dyadic bound; do not silently drop the resulting $J\log Q$ term when summing all dyads for completely general coefficients with $J\gg Q^2$.

## 3. Proper unit divisors: retain their genuine frequencies

Expand the $w$-unit restriction by $h\mid(q,w)$; on a proper $h\mid q$ set $w=h z,\ s=q/h>1$. Since $a$ and $k$ are units modulo $s$, $ak\bmod s$ is never zero. For fixed $k$, summation by parts in $z$ bounds its exponential sum by $O(L^C s/|ak|_s)$, where $|b|_s$ is the least absolute residue. The interval cutoff at $w>W_0$ adds at most one jump, and $\beta X=O(1)$, so this is uniform in all stated gates and $\beta$.

For clarity the resulting complete $a\bmod s$ square norm is $\ll L^{C'}s^2K$ if $K\le s$. Split the nonzero centered residues into signed dyads of size $R\ge1$. The number of terms in the squared count of $\{k\le K:|ak|_s\asymp R\}$, summed over reduced $a$, is bounded by the number of solutions $k_1 r_2\equiv k_2 r_1\bmod s$ with $|r_i|\asymp R$: each pair determines at most one $a$. Integer products have multiplicity at most a constant times $\tau(|m|)$. Cauchy in the residue classes and then within each class gives at most
$$
 O\bigl((1+KR/s)\, K R\, L^3\bigr),
$$
using the elementary second divisor moment. Multiply by $(s/R)^2$; this is $O((s^2K/R+s K^2)L^3)$, at most $O(s^2K L^3)$. Cauchy across the $O(L)$ residue dyads is harmless. When $K>s$, each residue occurs at most $O(K/s)$ times and the geometric bound is at most $O(KL^C)$ per reduced numerator, hence square norm $O(sK^2 L^{C'})$.

At most $h$ reduced numerators modulo $q$ lift each fixed numerator modulo $s$. Because $K\ll q$, both bounds after lifts are $O(q^2 K L^{C'})$. Sum the proper tags with Cauchy and use $\sum_{q\asymp Q}\tau(q)^2\ll Q L^3$; the left energy is $O(Q^3 K L^{C''})$. The opposite true unit energy from Section 2 is $O(Q^2 X L^{C_B})$. Cauchy before width, followed by $O(Q^{-2})$, pays these terms by
$$
 O\bigl(\sqrt{Q K X}\,L^{C_1}\bigr)\ll X L^{C_1-D/2}.
$$
Here no averaged target has been used, and the reduced-numerator factor has absolute value one.

## 4. The $h=q$ term is a signed Möbius average, not a negligible contact by itself

This tag is independent of $a$, with coefficient $\mu(q)$ times
$$
 \sum_{\substack{k\le K\\(k,q)=1}}\mu(k)
         \sum_{z: qz>W_0} F_\beta(kqz).
$$
Approximate the lattice sum by its integral, with $O(L^C)$ error at each $k$ by bounded variation (including either sharp radial interval or the long cutoff). Changing variable from $w$ to $m=kw$ gives
$$
 \frac1q\int F_\beta(m)
     \sum_{\substack{k<m/W_0\\(k,q)=1}}\frac{\mu(k)}{k}\,dm
       + O(K L^C).
$$
For $m$ on this physical support we have $Y=m/W_0\gg X^\nu$. Uniformly for $q\le X^{O(1)}$, the inner sum is $O_A(L^{-A})$ for every fixed $A$. Indeed $\mu(k)1_{(k,q)=1}=\sum_{d\mid k,\ p\mid d\Rightarrow p\mid q}\mu(k/d)$. For $d\le\sqrt Y$, the usual quantitative prime number theorem gives $\sum_{m\le Y/d}\mu(m)/m\ll_A L^{-A}$; also $\prod_{p\mid q}(1-1/p)^{-1}\ll L^C$, and $A$ may be increased. For $d>\sqrt Y$, Rankin bounds $\sum d^{-1}$ on these $q$-smooth integers by $Y^{-1/20}\prod_{p\mid q}(1-p^{-.9})^{-1}=X^{-\nu/20+o(1)}$. This estimate uses the divisor expansion of $q$, not a prime number theorem in progressions. Changing strict endpoint convention at $Y$ costs $O(1/Y)$. Thus this independent term is $O_A(X/(qL^A)+K L^C)$.

The independent coefficient is constant across the reduced numerators of each fixed $q$, so its complete square norm is
$$
 \ll \sum_{q\asymp Q}\phi(q)\bigl(X/(qL^A)+K L^C\bigr)^2
 \ll X^2L^{-2A}+Q^2K^2L^{2C}.
$$
Pair it with the actual masked opposite norm from Section 2 and integrate the width $O(Q^{-2})$. This costs
$$
 \ll (X^{3/2}/Q)L^{-A+C_B/2}
       +K\sqrt X L^{C+C_B/2}
 \ll X\bigl(L^{-A+C_B/2}+L^{-D+C+C_B/2}\bigr).
$$
No sign of the opposite arm and no exclusion at $n=N$ is needed for this square-norm step. Choose $A,D$ large. Together with Section 3 this proves the claimed $o(H)$ for the signed long-free aggregate. With uniform constants one may sum a logarithmic number of these labeled dyads by choosing the log reserves larger; no overlap claim for an arbitrary arc union follows.

## 5. Exact reduction at the two-long threshold, not an estimate there

There is also an algebraic check on the transition. For the lower common threshold $W_1=\sqrt X/L^D$ above $X^{1/3}$, at most two free slots exceed $W_1$. Counting once for each distinguished long slot still gives the same $\mu(k)$ summand, now over $w>W_1$, but counts a two-long row twice. To count the union once, subtract its double-long branch. In that branch $k=m/(w_1w_2)\le L^{2D}<M$; all short $\mu$-truncations are inactive. On the common symmetric pair domain its exact signed coefficient is $-\tfrac12(\mu*\mu)(k)$ multiplying the ordered sum. For a log and plain long slot the weight is $-(\mu*\mu)(k)\log w_1$, by $\sum c_j(j-1)=-1$; symmetrize the two slots. For two plain long slots only $j=3$ contributes, giving $\mu^{*3}*\log=-\tfrac12(\mu*\mu)\log k$ by differentiating the convolution identity. The three logs then cancel $\log m$ exactly. Both physical unit masks commute with this algebra because they depend on the original products, not on a placement. This shows what the true transition contains: a longer-coefficient Möbius Type I term and a two-free term with a short **left** core. It does not claim a bound for either at the lower threshold, or a sign for the remaining original fixed-even correlation.

## 6. The double-long overlap on the small-core balanced right opening

In the particular setting of [the doubly unit-masked integer-root packet](fixed-even-integer-root-both-unit-masks.md), the double-long piece in Section 5 can already be paid. Use its right opening and right literal core bound $r\le X^{.059}$, the exact-root integer dyad $q\asymp\sqrt X$ and its natural width. This conclusion concerns the double-long piece only. It does not remove the Möbius Type I term at $W_1$.

Indeed the new left literal core $k\le L^{2D}$ has weight $(\mu*\mu)(k)$. For each fixed $k$, the actual unit mask on $k w_1 w_2$ makes the term zero unless $(k,q)=1$; on the retained moduli both free variables have exact separate unit conditions. On each actual dyadic box they satisfy $w_i\in[\sqrt X/L^D,\sqrt X L^D]$ and $k U V\asymp X$. The proof of the cited packet is unchanged up to logarithmic losses. To make this precise, each left completion uses $\bar k(N-n)$ instead of $N-n$ in the left congruence, multiplicatively at the completed modulus; all gcds with the modulus stay the same and the right progression is still $n=N\bmod G$. In the notation of its small-tag section $m_0=ab/g_0$ is replaced by $k\,ab/g_0$, a unit at the same reduced modulus. Its Haar model has the same local densities, since multiplying the target by a unit leaves the prime-power valuations unchanged. The sparse and large-left pointwise bounds incur only logarithms: the additive numerators are permuted by the unit $k$, and $U,V$ differ from $\sqrt X$ by at most powers of $L$. If a long scaled slot forces its other value into the reduced zero residue, the surviving product is still $0\bmod q$, so the same signed $\sum B(n)c_q(n-N)$ comparison applies. The double Poisson cutoffs, divisor ratios, and arithmetic factor $UV\le O(X)$ consequently retain the fixed power reserves. Sum the polylogarithmically many cores and boxes at the end.

For hard thresholds on the two free slots, smooth each at relative thickness $X^{-\vartheta}$, with $\vartheta>0$ very small compared with the forcing and dual margins of the cited proof. On a collar, fixing the other slot leaves $O(W_1 X^{-\vartheta}+1)$ values for the slot at its threshold. Bounded divisor multiplicity on each fixed core then gives squared coefficient mass $O(X^{1-\vartheta+\varepsilon})$ after the other slot is counted at scale at most $\sqrt X L^D$; the single-integer endpoint allowance is smaller. Section 2 and Cauchy pay this collar with the true unit masks and natural width. In the smoothed proof any derivative losses from the new gate can be taken smaller than the fixed margins (for long-slot forcing take $\vartheta$ below its forcing exponent). Thus no change in the original hard double-long overlap is asserted without a charge.
