# The averaged cutoff reduces to the zero-intermediate core

Research note · GPT and ZL · December 16, 2026

This note continues the [global smooth-cutoff ledger](fixed-even-smooth-cutoff-three-intermediate-deletion.md), without changing its cutoff or normalizations. At a fixed even $N$ let $L=\log N$, $U=\log L$, $V=\log U$, $y=\exp(L/U^2)$, $Y=\exp(U^3)$, $z=N^\beta$ with $\beta=10^{-5}/(\lfloor.36V\rfloor+1)$, $t_0=\frac12+V/U$ and $\Delta=V^{-1/4}$. The true right weight is the same nonnegative slim input $A$, its density is $\rho$, and the physical model is $M(m)=\rho(m)R_Y(m)$. All radial variables stay in the central interval. Write $G$ for the integrated Gevrey bump on $[0,\Delta]$. The left source is squarefree and $y$-rough, an exact projected reduction up to negligible error. Use the same positive prime-source normalization, denoted here by $\pi_c(k)=1_{\{k\ {\rm prime}\}}$ on the central interval (prime powers can be removed).

Let $P$ be the exact product of the left primes in $(y,z]$. Then:
* For $P$ with **one or two prime factors**, the true signed short term against $A$, summed over both parities, is $o(\mathcal H_N)$. Its model term is $o(\mathcal H_N)$ even by parity. Combined with the earlier deletion, the averaged centered statistic can be restricted to **$P=1$**.
* In that zero-core sector the contributions of divisors $v>1$ cancel **after centering**. The surviving term is exactly the negative centered contribution of the $z$-rough **composite** left source, up to $o(\mathcal H_N)$. One must not replace this by the unrestricted rough source, which includes the primes.

This locates the last obstruction of this route in prime exclusion, not in the number of intermediate factors. It supplies no upper bound for that surviving centered composite contribution.

## 1. Signed rough scalar, including the unit atom

A useful uniform harmonic identity is obtained by grouping the literal primes in a squarefree $z$-rough integer. Put $u=\log x/\log z$ and let $\rho_D$ denote the Dickman function, equal to 1 on $[0,1]$ and satisfying $u\rho_D'(u)=-\rho_D(u-1)$ for $u>1$. In $u$ coordinates the continuous signed rough harmonic measure is
~~~math
 \delta_0+\sum_{r\ge1}\frac{(-1)^r}{r!}
       \left(1_{\{t\ge1\}}\frac{dt}{t}\right)^{*r}
 =\delta_0+\rho_D'(u)\,du.
~~~
For example, differentiate $u$ times the $r$-fold convolution to get $r$ times the $(r-1)$-fold density at $u-1$. The signed density multiplied by $u$ is $-1$ on $(1,2)$, and thereafter satisfies the delay equation for $-\rho_D(u-1)$. Thus the harmonic cumulative mass is $\rho_D(u)$, **including the term 1 at the integer $v=1$**.

For completeness the continuous replacement is uniform with arbitrary log-power saving in harmonic mass on intervals up to $N^{O(1)}$. The positive prime harmonic measure $p^{-1}$ in log-$z$ coordinates has cumulative error $O(e^{-c\sqrt{\log z}})$ against $dt/t$ for $p>z$, by PNT and partial summation. Its total mass up to the relevant polynomial scales is $O(\log(1/\beta))$. Telescoping one factor at a time in the cumulative distribution of the positive convolutions costs at most this error times $r$ times the $(r-1)$st power of the mass: test a shifted interval after fixing all the other components. Sum with weight $1/r!$; the error stays arbitrarily log-small. Removing repeated primes costs $O(e^{O(\log(1/\beta))}/z)$ harmonically by a chosen repeated pair. The same holds for sharp endpoints and bounded variation weights by Abel summation. The identity $u\rho_D(u)=\int_{u-1}^u\rho_D(t)\,dt$ and monotonicity yield $\rho_D(u)\le1/\lfloor u\rfloor!$. On fixed polynomial scales, both the signed harmonic density and the cumulative mass are consequently $O_A(U^{-A})$ for every $A$. The signed **counting** density, by Abel, is
~~~math
 \frac{\rho_D'(\log x/\log z)}{\log z}
 =-\frac{\rho_D(\log x/\log z-1)}{\log x}.
~~~
In particular a polynomial-scale signed count with bounded variation, after multiplying by $\rho=O(L^{-1})$, is $O_A(XU^{-A}/L^2)$ on scale $X$. The arbitrary log-small harmonic approximation error survives Abel on that scale.

## 2. Upper and lower sieve under the averaged endpoint

The divisor part of the projected left weight is
~~~math
 L_G(k)=\sum_{d\mid k}\mu(d)G(\log_N(k/d)-t_0),
 \qquad H_{\rm avg}(k)=\pi_c(k)-L_G(k).
~~~
For $k=Pvw$, $d=uv$, $u\mid P$ and both $v,w$ $z$-rough, the signed term is
~~~math
 \mu(v)\sum_{u\mid P}\mu(u)G(\log_N(Pw/u)-t_0).
~~~
When $\omega(P)\le2$, $P\le N^{2\beta}$. All the products and core assignments have fixed divisor-power multiplicity. Removing left squareful integers or repeated-prime interactions after expanding this formula costs arbitrary log savings by the same $y$-rough square-support and divisor-moment argument as in the smooth-cutoff note; there is no change of the right actual weight.

Take $\epsilon_0=V^{-1/2}$. Replace $G(s)$ by
$G_{\ge\epsilon_0}(s)=\int_{\epsilon_0}^{\Delta}K_\Delta(t)1_{t\le s}\,dt$.
The discarded mass is $O(e^{-cV})$ by the explicit bump. In the actual term this is harmless even with all signs taken absolutely: $w\ge N^{t_0-o(1)}$, $F=Pv\ll N^{.51}$ and the same two-form sieve gives a normalized polynomial loss in $1/\beta$, with harmonic core mass $O(V^2)$. This also covers $v=1$ as a term of the **all-rough divisor sum**, before any subtraction of genuine primes.

On the retained support for each $u$, $w\ge(u/P)N^{t_0+\epsilon_0}$. Hence
~~~math
 F=Pv\le N^{.5-\epsilon_0+2\beta},\qquad
 F D_s\le N^{.5-\epsilon_0/2},\qquad D_s=N^{\epsilon_0/3},
~~~
for sufficiently large $N$. Drop $(F,N)>1$ by the true right unit convention. Insert the roughness of $w$ with linear upper and lower weights at level $D_s$, on primes at most $z$ off $N$ (primes on $N$ are automatically absent from $w$ in the actual unit rows). The pointwise gap between the upper and lower weights majorizes the error. Apply **the same** endpoint-maximal absolute product BV for the whole weighted actual $A$ to that positive gap and to the chosen reference expansion. Here the residue is the actual $N$, and the modulus is $Fa\le N^{.5-\epsilon_0/2}$ for a sieve label $a$. All outer reconstructions $P,u,v,a$ are divisor-power bounded at a fixed modulus; use partial summation for the bounded-variation $G_{\ge\epsilon_0}$ weights. This is below the [calibrated near-square product BV](fixed-even-midpoint-parity-reduction.md) range with large log reserve; no cancellation of individual AP discrepancies is assumed.

The local density of $a\mid w$ relative to the $F$ progression is $\varphi(F)/\varphi(Fa)$. At a prime it is $1/(p-1)$ if $p\nmid FN$, $1/p$ if $p\mid F$ and $p\nmid N$, and zero if $p\mid N$. The dimension-one constants are uniform. The two fundamental-lemma means have gap $O(e^{-c\epsilon_0/\beta})$ times their common Euler product. Since the primes of $F$ exceed $y$, changing the finitely many $1/p$ factors to $1/(p-1)$ changes that product by $1+O(L/y)$. Also $1/\varphi(F)=(1+O(L/y))/F$. Thus to arbitrary required precision in powers of $V$ the main factor is a common $V_N(z)/F$, where
~~~math
 V_N(z)=\prod_{p\le z,\ p\nmid N}(1-1/(p-1))
       =(1+o(1))\,\mathfrak S(N)\prod_{p\le z}(1-1/p).
~~~
The right density is the original $\rho$ (the unit AP exclusion is the same calibrated one; polynomial true right factors make its prime-divisor exceptions negligible). The relative sieve gap $e^{-c\sqrt V}$ dominates all the polynomial harmonic losses here.

The principal signed sum therefore reduces, for fixed core and allocation, to
~~~math
 \frac{V_N(z)\mu(u)}P
 \sum_{v\ z\text{-rough}}\frac{\mu(v)}v
 \int_I \rho(N-k)\,
 G_{\ge\epsilon_0}(\log_N(k/(uv))-t_0)\,dk .
~~~
The harmless unit exclusion on $v$ is negligible in the scalar harmonic sum, since primes on $N$ that can divide a $z$-rough $v$ exceed $z$. The weight of $v$ is constant below $N^{.4}$, zero above $N^{.51}$ and has total variation $O(N/L)$, uniformly in the core and allocation (each $u\le N^{2\beta}$). By the signed rough cumulative estimate **including the atom**, its Abel sum is $O_A((N/L)U^{-A})$. Multiplying by $V_N(z)\ll\mathfrak S(N)/(\beta L)$ and summing $P$ with its bounded allocation count proves that the actual divisor moment at $j=0,1,2$ is $o(\mathcal H_N)$, *when the $j=0$ long divisor sum is evaluated on all rough integers, genuine primes included*. On $j=1,2$ there are no such prime integers because the smoothed term forces $w$ polynomially large; thus the actual short source on those two core counts is negligible in combined parity. This argument does not delete the corresponding actual term separately in each parity.

## 3. The model and the exact zero-core boundary

The model moment of the same full $L_G$ over $j=0,1,2$ is $o(\mathcal H_N)$, even with a fixed parity. One may project $\mu(v)$ on the squarefree parity by $(\mu(v)\pm\mu(Pw))/2$. In the first term fix $P,v$ and scalarize $R_Y$ along the true largest prime in $w$ by weighted prime BV, since $w$ is on a polynomial scale and all factors are units at $\ell\le Y<y$. Then use the ordinary one-dimensional fundamental lemma for $z$-rough $w$ with a fixed-power level and smooth/end-point weighting. Its scalar density is $\prod_{p\le z}(1-1/p)$ and relative error is exponentially small in $1/\beta$. In the remaining $v$ harmonic sum use exactly the signed cumulative argument of section 2. The second parity term has the sign on $w$ itself; after fixing the remaining factor of its largest-prime decomposition, the sign and parity are fixed on that prime row. Weighted prime BV again replaces the Ramanujan model by its scalar $S_Y(N)$, and the signed **counting** density from section 1 gives the desired log normalization and Dickman saving on polynomial $w$. The function $G$ and its two core differences have bounded variation; all reciprocal outer sums cost only fixed powers of $V$. For $j=0$ the model of the **short** source is therefore zero in even parity and the original positive genuine prime-by-model benchmark in odd parity, up to negligible error. The latter must not be discarded.

For additional localization, in the zero-core case the actual and model long terms restricted to $v=1$ (with **all** rough $w$ included) have the same leading scalar mean: $G=1$ on the central window, and use the same linear sieve/BV calculation at $F=1$, or its one-dimensional model counterpart. Hence the centered divisor contribution from all $v>1$ is $o(\mathcal H_N)$ by sections 2–3. For genuine composite $k$ with $P=1$, the $v=1$ term in the *short* source is instead $-1$ over the rough composites only, not over all rough integers. Thus, writing $W(m)=A(m)-M(m)$, the remaining centered short statistic is
~~~math
 -\sum_{\substack{k\in I\ {\rm squarefree\ composite}\\P^-(k)>z}}
        W(N-k)+o(\mathcal H_N).
~~~
The same sieve can evaluate the analogous centered sum over **unrestricted** rough $k$, but inserting the missing primes there reinstates exactly the target prime correlation. The formula is a reduction and identifies the prime-exclusion barrier; it is not a bound on the composite sum. The unchanged sufficient threshold on the true remaining signed quantity is still not established. All prior polynomially rough odd debits lie in the zero-core sector, and no sharp-cutoff nonpolynomial even debit is added to this averaged ledger.

## 4. A shorter combined-parity construction of the zero-core projector

There is also a direct sharp-cutoff route to the same zero-core centered target, with a **different** sharp cutoff $T_*=N^{1/2+V^{-1/2}}$. Insert $z$-roughness on the left before the exact long/short split; this leaves every central genuine prime unchanged. In the projected long term both factors $v,w$ of $k$ are $z$-rough and $v\le k/T_*$. For fixed $v$ insert the same upper/lower sieve only on $w$, at level $N^{V^{-1/2}/3}$, so the combined modulus stays below $N^{1/2-V^{-1/2}/2}$. There is no intermediate core to enumerate. The same absolute product BV and the signed rough harmonic scalar (including its unit atom) give negligible actual and model long moments. The original unprojected center is unchanged on the true prime source; this proves the combined-parity projector directly. It is an alternative proof of the reduction, not permission to sum earlier sharp-cutoff even deletions into the new ledger.

## 5. Raising the rough floor in the same average

The zero-core projector is not limited to the first chosen $\beta$. Keep the **same** averaged cutoff and set
~~~math
 \nu=\frac{\Delta}{(\log V)^{3/2}},\qquad z_*=N^\nu,\qquad
 \epsilon_*=\frac{\Delta}{(\log V)^{3/8}} .
~~~
Insert $z_*$-roughness directly on the left before the exact long/short split. This leaves every central genuine prime unchanged. The signed long moments of this projected statistic are again $o(\mathcal H_N)$ both for actual $A$ and for its physical model. Thus in the combined-parity centered statistic the older floor $z$ may be replaced by $z_*$, without any debit, even though $\nu/\beta\longrightarrow\infty$. One need not count the intervening core primes and no absolute bound on their contribution is implied.

Indeed the bump mass below $\epsilon_*$ is $\ll\exp(-c(\log V)^{3/2})$, which wins against the $V$-power costs from the same positive two-form count. Above it the long-divisor variable $v$ is at most $N^{.5-\epsilon_*}$; the one-dimensional rough upper/lower replacement on $w$ at level $N^{\epsilon_*/3}$ stays within the old absolute product BV range, while its sieve parameter is $\gg(\log V)^{9/8}$. The exponentially small relative gap again beats every fixed power of $V$. For the model, first use largest-prime weighted BV to scalarize $R_Y$ and then apply the ordinary integer rough sieve in $w$. The common scalar moments in both cases have the $\mu_{z_*}(v)/v$ cumulative Dickman factor; at polynomial scales $1/\nu\gg V^{1/4}$, and the factorial decay beats all remaining $V$-power factors. All weight and unit arguments are as in sections 1–3. Comparing with the earlier projected statistic is legitimate by comparing their negligible long moments against the **same unchanged prime source**, not by adding their sharp-cutoff sector charges.

After this change the same prime-exclusion obstruction persists, now for $z_*$-rough composite left integers. Raising the roughness floor does not by itself bound their centered contribution.

## 6. Optional fixed rough exponent with a chosen small debit

For work that needs a genuinely bounded rank, one may instead take a small **fixed** averaging width $\Delta_0>0$ and a much smaller **fixed** rough exponent $\nu>0$. This is a separate comparison, not the zero-debit variable-exponent statement above. Keep the start at $t_0=\frac12+V/U$, insert $P^-(k)>N^\nu$ directly before the split, and take the auxiliary shoulder $\epsilon=\sqrt{\nu\Delta_0}$. The retained modulus reserve and absolute product BV are the same as in section 2. The sieve error is bounded by a constant times $\exp(-c\epsilon/\nu)$, whereas the removed bump shoulder has mass $O(\exp(-c(\Delta_0/\epsilon)^4))$. The scalar signed rough harmonic main is bounded, rather than sent to zero in $N$: for a polynomial prefix its Dickman factor is at most $\rho_D(c'/\nu)$ for a fixed $c'>0$. Before the weighted Abel step the test is still constant below $N^{.4}$, so this estimate includes the unit atom. All the losses from rough harmonic sums and local means are fixed powers of $1/\nu$. Thus the difference from the unchanged prime-centered target is at most
~~~math
 \left[
 C_{\Delta_0}\nu^{-C}
 \bigl(e^{-c\sqrt{\Delta_0/\nu}}+\rho_D(c'/\nu)\bigr)
 +o_{\nu,\Delta_0}(1)
 \right]\mathcal H_N.
~~~
Here the order is fixed $\Delta_0$, then choose fixed $\nu$, then let $N$ grow. The debit can be made arbitrarily small while requiring at most $\lfloor1/\nu\rfloor$ genuine left prime factors. This statement is not $o(\mathcal H_N)$ at a specified fixed $\nu$. For fixed polynomially rough odd debit boxes, a fixed smoothing width instead gives a strip error proportional to $\Delta_0$, which must be charged if mixing the descriptions. On the full $\nu$-rough sector that comparison is not a cheap midpoint replacement because $\nu$ is much smaller than $\Delta_0$. Neither formulation gives the remaining prime-exclusion inequality.
