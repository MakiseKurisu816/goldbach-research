# Fixed-target cancellation in the dense double-Type-II product range

**GPT and ZL**, 20 December 2026.

For the high Goldbach test at a fixed even integer $N$, we show cancellation of a specified **signed double-Type-II component**, first by classical inverse-fraction bounds, then by a spectral refinement. The result is in the original fixed-band, polylogarithmic-wheel **projection**, not in the full physical short-window norm. It supplies no upper bound for the remaining projected statistic and does not prove Goldbach.

## Statement and fixed inputs

We retain the original compact radial, actual high weight $H$ (of ranks two and three on the hard floor $a=.15733$), and actual compatible old classes $c\bmod Q$ with $(c(N-c),Q)=1$. Write $L=\log N$, $g$ for the number of these classes, $\ell=\log(1+N^{.15732-1})$, $d_0$ for the carrier's fixed logarithmic length, and $\nu_0=gd_0/\ell$. We use exactly the [original fixed-band and old-denominator projection](https://github.com/MakiseKurisu816/goldbach-research/blob/576a6f9722eaf662c828b7c9fbf33c27d6e2ea2d/notes/fixed-even-high-fixed-mellin-polylog-conductors.md), with $|\xi|\le50000/d_0$, reduced old denominator at most $L^{12}$, the true old $1/Q$ normalization, and the original sinc-squared weight. Its arithmetic normalizer is $M\gg N/L^2$.

The [complete good hard grids](https://github.com/MakiseKurisu816/goldbach-research/blob/4e321dce443cfcf722d0813c722b54c6de956472/papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md) have $X=N^{.01065}$, $U=N^{.158}$; write $H_\Omega$ for the actual inverse hard return and $H_\perp=H-H_\Omega$. The [physical first Vaughan reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/2acb08ab90547d2fa70e78078343759d13503afe/papers/gpt-zl-binary-flat-full-short-type-II/README.md) has right weight $H_\perp(N-n)$ and left word $\mu(u)\Lambda(v)$, $n=uvk$, $u,v>Y=\lfloor N^{.005325}\rfloor$, normalized by the actual radial and $1/\log n$.

Here we select the genuine long-free-cofactor branch
$
 uv>D_0=\frac{\sqrt N}{Q^2e^{\sqrt L}},\qquad k\ge K_0=N^{.011},
$
and the genuine $H$-subpopulation $G$ with product $m_H\le N^{.490}$ of the actual nonterminal prime labels. Its terminal variable $s_H=(N-n)/m_H$ therefore satisfies $s_H\gg N^{.510}$. We use $G_\perp=G-G_\Omega$ for its own literal hard return with the same mask. The first step below removes the $G$-terminal Type-I terms and the $G_\Omega$ return on this branch. Its remaining literal signed word has the form
$
 n=uvk=d_1k,\qquad N-n=m_H a_H b_H c_H=d_2c_H,\qquad
 d_1=uv,\quad d_2=m_Ha_Hb_H,
$
with $a_H,b_H>Y_H=\lfloor N^{.002}\rfloor$, the signed factor
$\mu(u)\Lambda(v)\mu(a_H)\Lambda(b_H)$, the original true target and old unit flags, actual $G$ label and order constraints and genuine logarithms $\log n,\log s_H$. The letter $c_H$ here is the free terminal cofactor, not the old residue c.

**Result.** The contribution of this literal double-Type-II word is $O_B(NL^{-B})$, uniformly in each bounded $\xi$ and old Fourier numerator, on:
1. $d_1d_2\le N^{1.022}$, using the published Bettin–Chandee and Duke–Friedlander–Iwaniec inequalities;
2. $d_1d_2\le N^{1.030}$, and also $d_1d_2\le N^{1.0415}$ with $\max(d_1,d_2)\le N^{.5245}$, using the additional carefully specified refinement of Pascadi's inverse-fraction proof.

The second result replaces, rather than adds to, the first on overlaps. The remaining word on this branch has $kc_H\le N^{.970}$, and $kc_H\le N^{.9585}$ for surviving dyadics with $\max(d_1,d_2)\le N^{.5245}$, since $d_1d_2kc_H=n(N-n)\le N^2/4$. We give no sign or cap there, nor on the other first-Vaughan or genuine $H$ strata. A bound $O_B(NL^{-B})$ for the displayed coefficients is negligible in the original projected energy: there are $O(L^{24})$ selected old numerators and its prefactor is $\ell/Q$, while division by $M^2/\nu_0$ produces $O((g/Q) L^{28-2B})$. There is no inference about every original physical window or every unprojected frequency.

## The actual second Type-I release on the stated branch

Define $A(n)=\sum \mu(u)\Lambda(v)$ over the above literal long-$k$ constraints, before the radial and $1/\log n$ weights. The needed absolute weighted progression estimate on compact prefixes of A, including the flag $1_{(n,N)=1}$, is to exterior modulus $q\le N^{.494+o(1)}$ and actual compatible old classes. Nonprincipal induced characters reduce to primitive conductor $f\le Qr$, where $r=f/\gcd(f,Q)\mid q$. In the actual reduced classes, summing the old compatible residues against the factor $1/\phi(\operatorname{lcm}(Q,q))$ costs at most $1/\phi(q)$: before possibly restricting the reflected unit condition, the number of compatible old residues is $\phi(Q)/\phi((Q,q))$. On true H-terminal Type-I rows $q$ is in fact coprime $Q$ because $q\mid(N-n)$ and $N-n$ is an old unit.

On primitive exterior dyadics $r\asymp R\ge N^{.00275}$, group two actual blocks $u$ and $w=vk$, of scales $U_1,W_1$ with $U_1W_1\asymp N$, both at least $Y$. The true prefixes and $uv>D_0$ separate by truncated Perron at half-integer endpoints, at fixed logarithmic cost, before taking absolute errors. Remove imprimitive flags in the independent slots by exact divisor inclusion–exclusion, writing $u=t_1u'$, $w=t_2w'$ for actual forced factors coprime to $f$. The part $t_{\rm ext}$ of $\operatorname{lcm}(t_1,t_2)$ outside $NQ$ is required to divide q and is coprime to r. Summing the harmonic q weight, including fixed divisor powers, costs $L^{O(1)}/(R\phi(t_{\rm ext}))$ apart from fixed divisor weights in the forced factors and $N^{o(1)}$ in this fixed-power estimate. Primitive large sieve on each shortened actual block and Cauchy give
$
 L^{O(1)}\tau(t_1)^{O(1)}\tau(t_2)^{O(1)}
 \sqrt{(U_1/t_1+(2QR)^2)(W_1/t_2+(2QR)^2)\,N/(t_1t_2)} .
$
The $t_i$ summation after the reciprocal normalization has factors $1+O(p^{-3/2})$ outside $NQ$, and $1+O(p^{-1/2})$ inside $NQ$. The latter multiply to $N^{o(1)}$ by splitting at L. The complete high term is at most
$
 N^{o(1)}\bigl(N/R+QN^{1-.005325/2}+Q^2R\sqrt N\bigr).
$
All terms save a fixed power here. At exterior $r\le N^{.00275}$ fix actual $u,v$: the free actual k range is an interval, and each nonprincipal primitive character with exact induced and target units has k sum $O(f\tau(NQq))$ by complete periods and literal divisor inclusion–exclusion. There are at most $N^{1-.011+o(1)}$ u,v labels, so the conductor dyadic costs $N^{1-.011+o(1)}Q^3R^2$ after grouping with $1/R$. This is again power-small, without a zero-free hypothesis or an omitted Page term. The principal vanishes at arbitrary log precision by freezing v,k and summing the true $\mu(u)$ over its interval with the retained unit condition, uniformly in the polynomial sized blocked integer.

For clarity, the uniform elementary unit-Mertens input used here and below is
$
 \sum_{\substack{u\le x\$u,K)=1}}\mu(u)\ll_B xL^{-B},
 \qquad
 \sum_{\substack{u\le x\$u,K)=1}}\frac{\mu(u)}u\ll_B L^{-B}
 \quad (x\ge N^\eta,\ \operatorname{rad}K\le N^{O(1)})
$
for every fixed $\eta>0$. Convolve $\mu$ with the characteristic function of integers supported on primes dividing K. Split the resulting divisor at $\sqrt x$, using the classical Mertens estimates (including the signed reciprocal estimate) on the first part. For the tail, Rankin at $1/\log L$ costs $e^{-c L/\log L}$ times a power of $\log L$; the relevant Euler product is bounded by this power by splitting primes at L. Partial summation and differences of the two actual prefixes give the interval versions.

Now replace the genuine H terminal prime at $s_H\gg N^{.510}$ by $\Lambda(s_H)/\log s_H$. The actual proper powers affect at most $N^{1-.255+o(1)}$ label incidences and are power-small under fixed shifted divisor moments. In the ordinary Vaughan identity with cutoff $Y_H$, the isolated small term vanishes and every Type-I terminal divisor $t\le Y_H^2$ forces the actual congruence $n\equiv N\pmod{m_Ht}$, with modulus $\le N^{.494+o(1)}$. If it is nonunit at N the true target-unit row is empty. True label multiplicities per modulus are fixed divisor-bounded, and original terminal logarithm, order and shape are compact BV once the literal nonterminal labels are fixed. The preceding prefix estimate thus pays both genuine Type-I terms of this terminal. The same applies to their bounded real Mellin weights.

It remains to remove the true $G_\Omega$ in the selected left branch; we do not replace $G_\perp$ by an arithmetic product without this step. The already cited true hard model and its squared error remain valid for $G$: freeze its genuine high factors on log-fine boxes and restore the actual extra $m_H$ boundary by the same absolute finite-rank collar argument as for $H$; all original positive angular floors are unchanged. Cauchy against the actual divisor-bounded A source returns the common compact BV continuum $G_0$; the sampled-to-continuous pole error $O(U/L^2)$ in squared integer norm is power-small by the same true Ramanujan divisor envelope. For an actual left progression $n=uvk$ in an old unit class and a retained exterior squarefree r, write $r=g_r s_r$, $g_r=(r,uv)$. The arithmetic multiplier is
$
 c_{g_r}(N)c_{s_r}(uvk-N).
$
The complete mean in the true k progression is zero unless $s_r=1$, when it is $c_r(N)$. The incomplete weighted error after $1/\phi(r)$ costs only $N^{o(1)}$ per $u,v,r$ and old class: expand $c_{s_r}(x)=\sum_{t\mid s_r}\mu(s_r/t)t1_{t\mid x}$; on the real k progression each t imposes one class with floor error at most one, so the return costs $O(\sigma(s_r)/\phi(s_r))$. Summing over $uv\ll N^{1-.011}$ and $r\le X$ saves the fixed power $.011-.01065$. For the complete mean require $r\mid uv$. If $r\le\sqrt Y$, factor the genuine $r/(r,p)\mid u$ for $v=p^j$ and use the uniform unit reciprocal $\mu/u$ interval estimate, whose actual lower threshold is $>Y/(r/(r,p))$. If $r>\sqrt Y$, use the fixed-target absolute tail
$
 \sum_{r>\sqrt Y}\frac{\mu^2(r)|c_r(N)|}{r\phi(r)}
 \ll Y^{-1/4}N^{o(1)}
$
and the true bound $\sum_v\Lambda(v)(r,p)/v\ll L^{O(1)}$. The tail follows by Rankin at $1/2$ and the Euler factors $1+p^{-1/2}$ for $p\mid N$, $1+1/(\sqrt p(p-1))$ otherwise. This pays the actual $G_\Omega$ with the same radial and old phase. We have proved the asserted real double opening on the named physical branch, without presuming a signed estimate on it.

## Overview of the remaining proof

We now work only with the literal double opening just identified. The exact congruences for n are $n\equiv0\pmod{d_1}$, $n\equiv N\pmod{d_2}$, and $n\equiv c\pmod Q$, with its genuinely retained target-unit condition. We Poisson sum this single true progression. Its zero mode cancels by the original left $\mu(u)$ in a literal interval; to control the nonzero modes we combine an unrestricted bilinear inverse-fraction bound with a trilinear one in which the actual Poisson h is the third variable.

## Classical inverse-fraction argument: complete range through exponent 1.022

### 1. Exact independent boxes with a single real spatial weight

Restrict $(d_1d_2,NQ)=1$ and $(d_1,d_2)=1$. All omitted true rows are empty before any approximation: the true rows have $(n,N)=1$, and both $n,N-n$ are units modulo the old $Q$. Keep $(n,N)=1$ itself in addition to these restrictions.

First split each original frozen prime label and $d_1$ into intervals of ratio $1+L^{-B_0}$, with $B_0$ as large as prescribed. The actual $m_H\le N^{.490}$ imposed on the product of the frozen labels belongs wholly to the right arithmetic coefficient, so need not be smoothed. The exact physical gate $k\ge K_0$ equals $n\ge K_0d_1$. After replacing $d_1$ in this gate by its box representative and smoothing on scale $\ll NL^{-B_0}$ near the resulting boundary, all true affected k satisfy $k=K_0(1+O(L^{-B_0}))$: when the boundary is in the support, $K_0d_1\asymp N$; outside, act only when the collar touches it. The number of affected physical n is at most
$
 \sum_{k=K_0(1+O(L^{-B_0}))} (N/k+1)
 \ll N L^{-B_0}+N/K_0 .
$
Positive $\Lambda$ and signed $\mu$ open labels here are dominated by fixed $\tau(n)^C\tau(N-n)^C L^C$. Thus this cost is arbitrary-log by signed absolute Cauchy with the standard fixed divisor moments on each individual integer and then Cauchy between the two shifted moments. There is no use of distribution or cancellation of the other arm in this error.

After freezing the finitely many true frozen $m_H$ prime labels, all terminal/order/old fixed angular cutoff edges that involve the moving terminal are endpoints in $n$. For instance $s\ge p_{r-1}$ has actual edge $N-n=m_Hp_{r-1}$, and $p_i>(N-n)^a$ for genuinely fixed label $p_i$ has a single monotone endpoint. A central edge moves by $O(NL^{-B_0})$; fixed terminal positive-power/rank rules from the release also have this property. For every exact $m_H$ an allowed bad band contains $O((N/m_H)L^{-B_0}+1)$ integers in its actual $s$-range. Summing actual frozen tuples costs
$
 O\bigl(NL^{-B_0+C}+N^{.490}L^C\bigr)
$
incidences, using $\sum 1/m_H\ll L^C$ and fixed divisor multiplicity. The same true shifted divisor Cauchy pays every such moved or smoothed boundary. Radial or angular continuous score factors, positive parts included, are Lipschitz on their fixed central/rank domain, so freeze and smooth them with arbitrary-log absolute error and with any prescribed finite number of logarithmic derivative bounds. The genuine $1/\log((N-n)/m_H)$ is smooth uniformly at the frozen compact positive-power terminal and is frozen in $m_H$ only with the same arbitrary-log error. The fixed $\xi$-phase and left logarithm are simply real n functions.

Thus, up to $O_A(NL^{-A})$ over all physical n, it suffices to use a polylogarithmic family of true independent arithmetic boxes. In each,
- $\alpha_{d_1}$ is the actual sum of $\mu(u)\Lambda(v)$ with the retained genuine left arithmetic cuts $u,v>Y,d_1>D_0$ and exact selected $d_1$ box;
- $\beta_{d_2}$ is the actual sum of $\mu(a)\Lambda(b)$ over the genuine chosen frozen H labels, actual $m_H$ cut, and $a,b>Y_H$;
- the only moving physical weight is a fixed compact $f(n/N)$, smooth with $\|f^{(j)}\|_\infty\ll_j L^{C_j}$, absorbing the actual compact original $(b_0,\xi)$ weights except that the old phase is constant for each fixed old class;
- the exact product shell $d_1d_2\le N^{1.022}$ remains; do not approximate this mask by an unproved two-variable incidence count.

For the stated $\Lambda$ bounds, the resulting coefficients satisfy $|\alpha_d|,|\beta_d|\ll L^C\tau(d)^C$ with a fixed C. For each genuinely chosen box and d, freezing was done at literal tuple level before pooling. Multiplicities of the changes, including overlaps of finitely many native gates, were bounded on real rows. This reduction need no pointwise prime asymptotic.

### 2. Target-unit filtering also stays inside the original signed array

Write $V=\prod_{p\mid N,p\nmid Q}p$, so that on each actual compatible $n\equiv c_0\pmod Q$ the remaining literal condition is $(n,V)=1$. Set $p_0=\exp(\sqrt L/(\log L)^3)$ and $V_0=\prod_{p\mid V,p\le p_0}p$. The flag change from $V$ to $V_0$ on central actual n costs at most
$
 \#\{n\asymp N:\exists p\mid V,\ p>p_0,\ p\mid n\}
 \ll L(N/p_0+1)
$
before weights. Using the shifted divisor Cauchy as in §1, it costs arbitrary-log absolute overall. The independent conditions $(d_1d_2,NQ)=1$ are unchanged.

Use exact Bonferroni to depth $J=\lfloor(\log L)^2\rfloor$ for $V_0$. Its absolute pointwise error is bounded by the indicator sum of $t\mid n,\ t\mid V_0,\ \omega(t)=J+1$. To pay it here, count all actual n on the compact central carrier, before any competing d sums. The number having at least $J+1$ such divisors/prime contacts is bounded by
$
 O\!\left(N\frac{(\sum_{p\mid V_0}1/p)^{J+1}}{(J+1)!}
                 +\exp(O((\log L)^3))\right).
$
The uniform exterior reciprocal prime sum is $O(1)$ by the existing old-wheel bounds; even $O(\log L)$ suffices here. For the literal Bonferroni multiplicity, observe that its truncation error is at most the same indicator sum, not only the indicator of the error support; each n is charged at most $\binom{\omega(N)}{J+1}=\exp(O((\log L)^3))$ trivially, which would be too large to combine with the factorial saving. Instead use its second moment directly: writing $r=J+1,\ T(n)=\binom{\omega((n,V_0))}{r}$, each ordered pair of t indices with union size $j\in[r,2r]$ produces a squarefree actual union with weight $\le 3^{2r}$. Therefore
$
 \sum_{n\asymp N}T(n)^2
 \ll 3^{2r}\!\sum_{j=r}^{2r}
  \left(N\frac{(\sum_{p\mid V_0}1/p)^j}{j!}
                  +\binom{\omega(N)}j\right)
 \ll_A NL^{-A}.
$
Now Cauchy against the real fixed shifted divisor weight costs still arbitrary-log. Thus the expected-density argument never counts a dense progression with a fake O(1) total error. In each retained term $t$ the actual n lies in a unique old combined class $c'\bmod B$, $B=Qt$, with $c'\equiv c_0(Q)$ and $c'\equiv0(t)$. Here $B=N^{o(1)}$, since $\log t\le J\log p_0=O(\sqrt L/\log L)$; there are $\exp(O((\log L)^3))=N^{o(1)}$ such terms. As before $(B,d_1d_2)=1$. There is no synthetic multiplication of the old Fourier phases.

### 3. Exact Poisson phases and established inverse-fraction inequalities

For fixed $c',B$, the real constraints are
$
 n\equiv0\bmod d_1,\qquad n\equiv N\bmod d_2,\qquad n\equiv c'\bmod B .
$
The unique progression has period $B d_1d_2$. Use $\widehat f(z)=\int f(x)e(-xz)\,dx$. Poisson on that actual progression gives exactly
$
 {N\over Bd_1d_2}\sum_{h\in\mathbb Z}\widehat f\!\left({Nh\over Bd_1d_2}\right)
  e_{d_2}\!\left(Nh\,\overline{Bd_1}\right)
  e_B\!\left(hc'\overline{d_1d_2}\right).
$
There is no $d_1$ phase because its residue is zero. Old $e(b_0c_0/Q)$ remains a bounded constant. Work on dyadics $d_i\asymp D_i$, $P=B D_1D_2$, with $d_1d_2$ obeying the exact upper product cut. Exponential arguments here use the actual fixed target N. Since $\|f^{(j)}\|_\infty\ll_j L^{C_j}$, the real Fourier transform and any fixed derivatives decay by arbitrary powers of $|Nh/(Bd_1d_2)|$. With a fixed tiny $\zeta>0$, the frequencies $|h|>(P/N)N^\zeta$ contribute a fixed-power small total, by absolute summation and a sufficiently high fixed integration-by-parts order; the dyadic literal coefficient absolute moment is $\ll D_1D_2 L^C$. If $P\le N^{1-\zeta/2}$, every $h\ne0$ is in the region $|Nh/(Bd_1d_2)|\gg N^{\zeta/2}$ and the same decay pays all nonzero modes directly, by absolute summation. Otherwise $(P/N)N^\zeta\ge N^{\zeta/2}$, so the remaining actual cutoff is nonempty only on dyadics of genuinely allowable size.

Split literal $h,d_1,d_2\bmod B$ at subpower cost to make the $e_B$ factor constant. Write $X=B D_1$, $Y=D_2$, $s=\log(XY)/L$, $y=\log\max(X,Y)/L$. The first inverse phase is applied directly in variables $m=Bd_1,n'=d_2$; the $m$-sequence is simply supported on actual multiples of $B$. If desired for the elementary asymmetric estimate, reciprocity interchanges the inverse roles by keeping the exact extra smooth factor $e(Nh/(Bd_1d_2))$. The negative-frequency sign is handled by conjugating all coefficients. The coprimality in the inverse theorem is exactly $(Bd_1,d_2)=1$. Extra restrictions $(d_1,NQ)=(d_2,NQ)=1$ are independent slot masks.

The weight $\widehat f(Nh/(Bd_1d_2))$, with the optional reciprocity factor, and the normalized prefactor $P/(Bd_1d_2)$ are separable on each $h\asymp H_0$ dyadic and the two d dyadics with polylogarithmic integrated phase cost. Explicitly put a smooth fixed-product cutoff equal to one on these dyadics and smoothly periodically extend the weight in each logarithmic variable. Its finite normalized derivatives are bounded $L^{C_j}$, uniformly in $NH_0/P$, because Fourier derivatives satisfy rapid decay and the factor $e(\cdot)$ only costs polynomial powers of the same transform argument. Repeated integration by parts gives Fourier coefficient $\ell^1\ll L^C$ for the three variables. The literal upper product endpoint on $d_1d_2$ can separately be imposed by ordinary truncated Perron with integer-safe half-integer endpoints and polynomial height; its kernel $L^1=O(L)$ and its uniform pointwise truncation error is smaller than an arbitrary negative power (choose sufficiently large polynomial height); the underlying integers have bounded polynomial size. All power phases have absolute value one after absorbing the real part of Perron on these dyadics. This separates the genuine exact product cut without any approximation on rare lattice rows. The two coefficient $\ell^2$ norms satisfy the conservative bound $\|\alpha\|_2\|\beta\|_2\ll (XY)^{1/2}L^C$ by ordinary divisor moments, valid uniformly even after requiring the first actual variable to be a multiple of $B$.

We use two established primary statements: Bettin–Chandee, *Trilinear forms with Kloosterman fractions*, Theorem 1 (published Adv. Math. 328; https://arxiv.org/pdf/1502.00769v1), and Duke–Friedlander–Iwaniec, *Bilinear forms with Kloosterman fractions*, Theorem 1 (Invent. Math. 128; https://www.math.ucla.edu/~wdduke/preprints/bilinear.pdf). No reliance on the withdrawn all-numerator formula in the first draft of arXiv:2601.00292: [version 3](https://arxiv.org/pdf/2601.00292v3) restricts that paper's trilinear numerator size and is not used here.

For BC take actual $h\asymp H_0$ as the third variable, fixed multiplier $N$, $\|\nu\|_2\le O(\sqrt{H_0})$, and $NH_0/P\ll N^\zeta$. Including the $N/P$ Poisson scale, the two estimates are respectively
$
 \ll L^C N^{O(\zeta+\epsilon)}
  \left(N^{.15}P^{.70}(\max(X,Y))^{.25}
  +P^{.875}(\max(X,Y))^{.125}\right).
$
Indeed insert $H_0\ll(P/N)N^\zeta$ in
$
 {N\over P} P^{1/2}H_0^{1/2}
 \left(1+{NH_0\over P}\right)^{1/2}
 \big[(H_0P)^{7/20}(X+Y)^{1/4}
 + (H_0P)^{3/8}(H_0(X+Y))^{1/8}\big].
$
This is not a bound by summing the single-numerator BC estimate; using its actual h variable is important.

For DFI Theorem 1 one may estimate each actual $h$. The $N/P$ prefactor times the number of frequencies is $\ll N^\zeta$. DFI yields
$
 \ll L^C N^{O(\zeta+\epsilon)}
 \left(P^{1/2}(\max(X,Y))^{1/2}
 + P^{1/2}\min(X,Y)\right),
$
as $|Nh|/P\ll N^\zeta$; its positive numerator statement handles both signs by conjugation. The function bounds, integer splitting and exact product cut used above suffice to invoke both for completely arbitrary complex phase-twisted coefficients.

On actual shell dyadics $s\le1.022+o(1)$, with $y\le .862+o(1)$: old-CRT B is subpower, $d_1\ge N^{.5-o(1)}$; and $d_2\ge N^{.16132}$ for large N because the true high H has any first genuine prime at least $N^{.15733+o(1)}$ and $a,b>N^{.002+o(1)}$. If $y\le .5338$, the BC exponents are bounded by
$
 .70(1.022)+.25(.5338)+.15=.99885,\quad
 .875(1.022)+.125(.5338)=.960975.
$
If $y>.5338$, DFI gives exponents bounded by
$
 .5(1.022)+.5(.862)=.942,\quad 1.5(1.022)-.5338=.9992 .
$
All extra $o(1)$, subpower CRT splitting, bounded log costs, $\epsilon$, and $\zeta$ can be absorbed in the fixed gap. For example use $\epsilon,\zeta$ sufficiently small fixed that their total cost is $<.0002$, then take N sufficiently large. This pays all literal nonzero modes at fixed power.

### 4. Zero mode and exact surviving scope

The h=0 mode is the true CRT principal with factor $N/(Bd_1d_2)\int f$. Restore the finite target Euler density in that principal with arbitrary-log error, using the same Bonferroni reciprocal bound or directly keeping each signed t (the sum of $|\mu(t)|/t$ is polylogarithmic). The signed $u$ arithmetic is unchanged on each independent box: freeze actual $v,d_2$ and frozen labels. The allowed u are an interval intersected with $(u,NQd_2)=1$, with lower endpoint $\ge Y$; this combines $u>Y,\ uv>D_0$, the actual $d_1$ box, and the exact upper $uvd_2$ endpoint. Interpret a terminal endpoint via half-integers as above; empty interval contributes zero. The two prefix unit-Mertens reciprocal bounds established in the release above are uniform, yielding
$
 \sum_{u\text{ in actual interval},\,(u,NQd_2)=1}\mu(u)/u\ll_A L^{-A}.
$
Remaining reciprocal $v,a,b,m_H$ sums cost only fixed logarithmic powers, as does summing the actual log-fine boxes. The $\sum_{c_0}1/Q$ factor is at most one. This proves an arbitrary-log genuine signed zero-mode bound. Equivalently one can retain the frozen target Euler through the entire argument: it does not depend on u and is uniformly bounded after the absolute $\sum_t1/t$ summation.

Combining zero and both signs of the nonzero modes, and restoring exactly the true score, flags and cuts, gives $O_A(NL^{-A})$ bounded projected coefficients on the stated true product range. Any fixed polylogarithmic number of original old Fourier modes and the original finite Mellin band preserve the negligible error at the actual short projected norm normalization. A signed upper on the remaining $kc\le N^{.978}$ (and on the other original H/left physical pieces) is not supplied. No averaging over N and no new unprojected block or Goldbach claim.

## Spectral refinement: complete range through 1.030 and balanced extension

### 1. What the Pascadi proof discards, and why it is needed here

Use Alexandru Pascadi, [*Sums of Kloosterman fractions and applications*](https://arxiv.org/pdf/2611.34917v1), primary preprint, Proposition 3.3 and Theorem 4.7 proof (not the unmodified final theorem). Denote its dyadics by $M_*\ge N_*$, $A_*$ (actual first, second, third-variable scales), and its amplification length by $\mathcal L$ to avoid confusion with the fixed target $N$ or $\log N$. Let $\vartheta\ne0$ be the literal integer numerator multiplier. For our use assume
$
 T_*=1+\frac{|\vartheta|A_*}{M_* N_*}\le (M_*N_*)^\delta
$
for an arbitrarily small fixed $\delta>0$; the actual application has $\vartheta=N$ and $A_*\ll(M_*N_*/N)N^\zeta$. When $\vartheta A_*$ is comparable to $M_*N_*$, the displayed bound (4.11) or (4.12) of the preprint cannot by itself give cancellation, because the term $|\vartheta|A_*^2$ contributes at trivial size. We do not invoke the printed theorem as a black box outside its hypotheses.

The sole source of that term is Proposition 3.3: compare literal equations (3.13)–(3.16), and the subsequent combination in Proposition 3.8. In the notation of Proposition 3.3, the exact reciprocity phase contains
$
  e\!\left(-\frac{\vartheta\,d\,a_1}{g\,g_2\,u_1 u_2\,\ell_2}\right).
$
Pascadi replaces it by $1$ and bounds the difference in (3.16). In the physical application it is not necessarily $1+o(1)$: its exponent is only $O(|\vartheta|A_* /(M_*N_*))$. We keep it. It is smooth at all normalized dyadic scales and can be literally separated before the inner Cauchy stages.

### 2. Exact separation and preservation of the downstream proof

Use the notation $g\asymp G,\ g_2\asymp G_2,\ d\asymp D$ (split both signs of $d$), $u_1\asymp N_*/G,\ u_2\asymp N_*/(G G_2),\ \ell_2\asymp\mathcal L,\ a_1\asymp A_*$. The seven normalized variables lie in a fixed compact box bounded away from zero. The phase takes the form $e(-R F(\mathbf x))$, with F a fixed smooth quotient on that box and
$
 |R|\asymp \frac{|\vartheta| D A_* G}{N_*^2\mathcal L}
 \ll \frac{|\vartheta|A_*}{M_* N_*}
$
using the actual $D\le 30N_*\mathcal L/(GM_*)$ in that proposition. Multiply by a fixed smooth product cutoff equal to one on the box; periodically extend on a fixed larger rectangle. Its seven-variable Fourier expansion is a sum of products of true separate phases in $g,g_2,u_1,u_2,d,\ell_2,a_1$, with coefficient absolute sum $O(T_*^{C_0})$ for an absolute fixed $C_0$. For example, $L^2$ Sobolev of an integer order $>7/2$ bounds Fourier $\ell^1$ by finitely many normalized derivatives, each $O(T_*^{C_0})$. The coefficients in this expansion depend only on the dyadic indices and on $\vartheta$; they are NOT allowed to depend on the individual $u_i,a_i,\ell_i,d$.

Insert the expansion in the exact $S_2$ equality after switching $d$. Each term can follow Proposition 3.4, as:
- The phases in actual $g,g_2,u_1,u_2$ are independent of the inner summation and disappear only after the same triangle inequality in these outer variables as in (3.22). They are kept exact until then.
- Phases in $d,\ell_2$ multiply $\gamma_{\ell_1,\ell_2,d,g}$ of (3.19) by unit factors depending only on its existing indices. The downstream Cauchy and spectral proof requires only $|\gamma|\ll (M_*N_*)^{o(1)}$ and its original support $e\mid dg$ for some $e\in\mathcal E$ (see proof of Proposition 3.5 around p. 22: that support ensures the four amplifier primes do not divide $d_0\delta\delta'$, followed immediately by the triangle inequality using its size). Both are preserved. The right-hand $K$ and $\mathcal L$ arithmetic is not changed.
- The phase in $a_1$ replaces the first $\nu$ by a unit-modulated vector of the same norm, leaving the other unchanged. At the $S_4$ stage, for each fixed outer tuple and residue $r$, the inner map is sesquilinear in these two vectors (not presumed Hermitian). The ordinary complex polarization identity expresses $B(v,w)$ in four diagonals $B(v+i^j w,v+i^j w)$. Take the triangle in the same places as before, and use $\|v+i^j w\|_2\le 2\|\nu\|_2$. The original $a_1\ell_1\ne a_2\ell_2$ mask and precise residue normalization remain the same for every diagonal vector. All later estimates therefore use literal identical-vector hypotheses, also for the copied variables in the second Cauchy, with a harmless absolute factor.

Thus Proposition 3.3's exact switched term is bounded by the original Proposition 3.4/3.5/etc. forward estimates with the harmless $O(T_*^{C_0})$ cost **and no (3.16) error**. These modifications only use the promised fixed small exponent $\delta$; they do not assert a uniform all-$\vartheta$ theorem with asymptotic optimality. The initial (3.2) still allows $\mathcal L$ a fixed power as used below. For completeness Proposition 4.6 states the strict $|\vartheta|A_*\le M_*N_*$ condition. In its proof this sharp condition is used only to absorb $M_1 H/(R S^2 C^2)$ near (4.7), where $M_1 H/(R S^2 C^2)\ll (M_*N_*)^\varepsilon |\vartheta|A_*GD/(N_*^2\mathcal L)\ll (M_*N_*)^\varepsilon T_*$. Keep the same factor in Corollary 4.5 (4.6): it enlarges the first $(1+p+\cdots)^{1/2}$ factor by at most $(M_*N_*)^{O(\varepsilon)}T_*^{1/2}$. Its $XW$ admissibility and level/congruence blocks do not involve that ratio. The bounds (4.7)–(4.9) retain literal $|\vartheta|$ in their congruences and need only polynomial size. Thus the identical subsequent proof of (4.11)/(4.12) keeps the controlled $T_*^{O(1)}$ loss even for the tiny excess above the printed cutoff. The original (3.1) assumption $|\vartheta|,A_*\ll(M_*N_*)^{O(1)}$ holds. Both actual modulus variables are coprime to $N$ or else the true double row is empty; our second modulus, after either reciprocity orientation, is therefore coprime to $\vartheta=N$ except possibly for the fixed $B$ factor when it is in the modulus. **Avoid that exception explicitly:** either invoke the same final $(n,\vartheta)$ split as in the paper (details below), or reduce $B$ first by its target factor. We use the final split.

To see this last point completely, for a general denominator slot $n'\asymp N_*$, decompose $j=(n',\vartheta)$, set $n'=j n''$, $\vartheta'=\vartheta/j$, retain $(m,j)=1$ independently and $(n'',\vartheta')=1$. This gives exact inverse $e_{n''}(\vartheta'a\,\overline m)$. In the application, if $n'=d_2$ no division occurs; if $n'=Bd_1$, with $(d_1,N)=1$, the divisor $j=(B,N)=N^{o(1)}$ is fixed. Then $N_*'=N_*/j$ and $\vartheta'=\vartheta/j$, so the ratio $T_*$ is EXACTLY unchanged and every exponent shifts by $o(1)$. One may use the conservative old norm bound $\sqrt{M_*N_*}L^C$ still. If the original inverse is $e_{d_2}(Nh\,\overline{Bd_1})$ and we initially wanted $Bd_1$ as modulus, reciprocity gives $e_{Bd_1}(-Nh\,\overline{d_2})e(Nh/(Bd_1d_2))$, with the last factor retained exactly. Divide the additive character by $j=(B,N)$ to obtain modulus $(B/j)d_1$ and multiplier $-N/j$. Both reduced variables are now coprime to $N/j$ since $B$ is squarefree and $d_1,d_2$ were target-unit. If ordering changes after this reduction, use reciprocity on these now reduced variables, retaining its new exact smooth multiplier too. The two inversion lengths change by only a subpower, and the dyadic Sobolev separation still applies to each resulting external real phase. In the directly oriented case with denominator $d_2$, use $j=1$.

Consequently, on these actual arrays we get the raw squared trilinear bound from (4.11) and (4.12) with $|\vartheta|A_*^2$ deleted, multiplied by $T_*^{O(1)}(M_*N_*)^{o(1)}$. In full display, after dividing out $\|\alpha\|_2^2\|\beta\|_2^2\|\nu\|_2^2$, the bound we need is
$
 \frac{M_*^2}{\mathcal L}+\frac{M_*^{3/2}A_*}{\sqrt{\mathcal L}}
 +\frac{M_*N_*\sqrt {A_*}}{\mathcal L^{3/2}}
 +A_*N_*^{3/2}\mathcal L^2
 \left(1+\frac{|\vartheta|A_*M_*^3}{N_*^3\mathcal L^8}+
             \frac{M_*^6}{N_*^4\mathcal L^{14}}\right)^{1/8}.
\tag{S}
$
There is no need to optimize the general infimum in the printed Theorem 4.7, and we make no analogous statement for its arbitrary large $|\vartheta|$.

### 3. Apply to the previously frozen true physical CRT

Use precisely §§1–3 of the classical CRT proof above: same frozen true labels, log-fine true $k$ and genuine H cuts; same full target-unit Bonferroni with sparse small-prime support; same $B=Qt=N^{o(1)}$; same Poisson progression and actual old additive phase, and same true compact $\widehat f$. The h=0 literal unit-Mertens zero and rapid h tail are unchanged. For dyadic $d_1,d_2$, call $P$ the product of the two inversion scales; after the subpower divisions it differs by $N^{o(1)}$ from $D_1D_2$. Put $s=\log P/\log N$, $m=\log M_*/\log N\ge n'=\log N_*/\log N$, so $s=m+n'$ (this $n'$ is an exponent, not the physical integer). Before normalization the actual two arithmetic $\ell^2$ norms cost $P^{1/2}N^{o(1)}$, actual h coefficients cost $\sqrt{A_*}$, and the Poisson measure factor is $N^{1+o(1)}/P$. Consequently after multiplying by those factors, the norm-free square bracket (S) needs only be $\ll N^{1-\delta_1}$ for some fixed $\delta_1>0$: their product is $\le N^{(1+\zeta)/2+o(1)}$. The sole physical dyadics now used have $s>1.022-o(1)$; all powers with an $A_*$ term in (S) increase with $A_*$, so upper-bound by $N^{s-1+\zeta+o(1)}$.

Choose $\mathcal L\asymp N^{2m-1+\eta}$ with $\eta=.0003$. Because $s>1.022-o(1)$ and $m\ge s/2$, this $\mathcal L$ is well above the logarithmic floor. Ignoring all eventual $o(1)$ and $O(\zeta)$ that will be absorbed, the first three exponents in (S) are
$
 1-\eta,\qquad \tfrac12 m+s-\tfrac12-\eta/2,\qquad
 1+\tfrac32 s-3m-\tfrac32\eta\le 1-\tfrac32\eta .
$
The two exponents in the last parentheses are
$
 C_1=8-2s-10m-8\eta,\qquad C_2=14-4s-18m-14\eta .
$
Indeed $|\vartheta|A_*\le P N^{\zeta+o(1)}$, so the upper exponent for the first is $4m-2n'-8(2m-1+\eta)$; straightforward substitution yields the above $C_1$. The second is $6m-4n'-14(2m-1+\eta)$. Now $C_1-C_2=-6+2s+8m+6\eta\ge6(s-1+\eta)>0$. On both requested spectral regions below $C_1>0$, so the full last exponent equals at most
$
  \frac94s+\frac54m-2+\eta .
$
The choice of using (4.12), rather than its Kim–Sarnak two-factor version (4.11), is what makes this exponent independent of a $\theta$ penalty; its larger near-constant factor is dominated within these actual dyadics.

For $s\le1.030+o(1),\ m\le.5453+o(1)$, this last exponent is at most
$
 2.25(1.030)+1.25(.5453)-2+.0003=.999425.
$
The classical DFI alternative above treats $m>.5453$ in this same product range: its largest exponents are $.5(s+m)\le.950$ (the genuine lower exponent .16132 for the smaller modulus when $d_1$ is largest, or .5 when $d_2$ is largest), and $1.5s-m\le.9997$. Thus the entire $d_1d_2\le N^{1.030}$ is paid. For $s\le1.0415+o(1),\ m\le.5245+o(1)$, the last exponent is at most
$
 2.25(1.0415)+1.25(.5245)-2+.0003=.9993.
$
All other exponents have the displayed fixed margin on each region. Take the frequency tail exponent $\zeta>0$ sufficiently small to absorb the fixed $T_*^{O(1)}$ loss and the accumulated polylogarithmic/subpower phases. Use literal sharp product endpoints via Perron and literal separate $d_i$ upper masks for the two regions above. The same shell proof and compact zero mode are stable after these genuine interval endpoint changes, hence no double counting. On the full new range the remaining physical $k c_H$ is at most $N^{.970}$, and for surviving dyadics with $\max(d_1,d_2)\le N^{.5245}$ it is at most $N^{.9585}$. These statements concern only the genuine long-$k$ double-II release proved above. It supplies no upper on the remaining projected statistic and no conclusion about positivity at every even target.
