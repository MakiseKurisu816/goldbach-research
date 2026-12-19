# Complete top arcs with prime denominators: a genuine ternary payment

**GPT and ZL.** Retain the [fixed-target complete top dyad](fixed-even-native-15733-top-dyad-signed-reproduction.md), with its original fixed even $N$, true chart weights, $Y=N/m$, $L=\log N$, $Q=L^B$, $D=Y/Q$, $D_i=\alpha_iD$ and $0<\alpha_1<\alpha_2<1/2$. We use genuine terminal-prime charts: $U(n)$ is the actual bounded weighted prime at length $Y$ and $C(k)$ is the actual bounded weighted prime $N-mk$ on the original compact progression. The fixed-power true labels in $m$ are coprime to $N$; $m$ has the original fixed-power slack below $N^{1/2}$, and a bounded literal presentation by the frozen primes. The result includes single least-prime charts and the genuine giant-terminal rank-three subchart with $m=pq$ below that wall. As usual all progression errors below are summed over the actual labels, with bounded reciprocal-prime harmonics. Put $T(h)=\sum_{n-k=h}U(n)C(k)$ and use the same genuine continuum $F(h)=\int a(k+h)c(k)\,dk$ and normalization as in the original top dyad.

On the complete reduced-numerator arcs with **prime** denominator $D_1<r\le D_2$ and inner half-width $Q/(rY)$, the original signed integral is $o(M)$. With a real multiplier $\log r$ on each complete arc, the clean union instead reproduces $2(\alpha_2-\alpha_1)(T(0)-\mathfrak S(N)F(0))$, up to the inherited adjustable fixed error and $o(M)$, in the same aggregated sense. This shared endpoint does not come from the earlier [periodic-selector proof](fixed-even-top-dyad-periodic-selector-obstruction.md): there is now a third literal prime in the off-diagonal arithmetic.

## The actual extra prime

For a prime $r$, $c_r(h)=r\,1_{r\mid h}-1$. Let $b(r)$ denote either $1$ or $\log r$, and put $w(t)=b(t)/\log t$. The original sinc replacement, with at most one additional log in the error, reduces the selected integral to
$$
 \frac2D\left\{\sum_{D_1<r\le D_2\atop r\ {\rm prime}}
           b(r)\sum_{j\in\mathbb Z}T(rj)
   -\left(\sum_{D_1<r\le D_2\atop r\ {\rm prime}}\frac{b(r)}r\right)
            \sum_hT(h)\right\}.
$$
The term in braces with $j\ne0$ is not a progression count in an interval: $(n-k)/j=r$ must be prime. It is instead the genuine ternary integral in $\theta$ with transforms $\widehat U(\theta)\widehat C(-\theta)\widehat R(-j\theta)$, for $R(r)=b(r)1_{r\ {\rm prime}}1_{D_1<r\le D_2}$. The live shifts satisfy $0<|j|\ll Q$. The prime-weighted sum and the unweighted sum are calculated separately by this same formula; division of a signed bound by an approximate logarithm is not used.

Take a common major family in $\theta$ of denominators at most a sufficiently large log power $K_1$ and half-width $K_1/Y$. It contains **all** preimages under $j\theta$ of the smaller log-denominator major family for $R$ at length $D$: the new denominator is at most $|j|$ times the old one and the new half-width at most the old half-width divided by $|j|$. Choose the log powers in that order. Off the common family the [classical Vaughan prime exponential-sum bound](https://terrytao.wordpress.com/2015/03/30/254a-notes-8-the-hardy-littlewood-circle-method-and-vinogradovs-theorem/) and partial summation in $w$ give $|\widehat R(-j\theta)|\ll D L^{-A}$ for arbitrary fixed $A$. The two original arrays have energies $O(Y/L)$, using the prime bound on the actual progression (or use the trivial $O(Y)$). Cauchy–Schwarz, the $O(Q)$ shifts and the $2/D$ prefactor make this an arbitrarily log-small payment.

On the common family the $U$ and $R$ principals follow by prime Siegel–Walfisz and partial summation: the reduced denominator for $R$ is $q/(q,|j|)$ and $D|j\beta|\ll K_1$. For $C$, return the true individual progressions at modulus $mq$ and take its weighted principal. The actual error per numerator is at most a fixed log power times $q$ times the maximal prime AP error at $mq$; summing numerators and $j$ costs only fixed log powers. Integrating the common width $K_1/Y$ with the trivial bounds $O(Y)$ and $O(D)$ on the other arrays, then multiplying by $2/D$, leaves a fixed log power times that very error at $mq$. With $q$ log-powered and all literal primes of $m$ fixed-power large, $mq$ determines $m$ and $q$, up to bounded presentations already allowed in the physical charts. Prime BV with the stipulated slack pays the aggregate. Smooth radial weights and fixed interval endpoints are treated by the same maximal error and bounded variation, not by averaging the even target.

At primitive $a/q$ the three returned arithmetic factors, summed over numerators, give
$$
 A_j(q)=\frac{\mu(q)^2 c_q(Nm^{-1})}{\varphi(q)^2}
       \frac{\mu(q/(q,|j|))}{\varphi(q/(q,|j|))}
       \quad ((q,m)=1).
$$
The displayed finite moduli are coprime to $m$; the completed coefficients at $q$ sharing a prime of $m$ are zero because the true opposite progression is then unrestricted at that prime in the $k$ variable. The prime contacts are thus already included in the density $c$ (which carries $m/\varphi(m)$), and are not counted a second time. For the series tail, factor out the squarefree part supported on primes of $j$, bounded by $|j|\ll Q$. The remaining absolute coefficients are $O((\ell-1)^{-2})$ at primes, allowing a fixed positive Rankin tilt, and the finite $j$-part costs at most a fixed log power. Taking $K_1$ large pays the discarded singular-series tail after all $O(Q)$ shifts. The radial tail is also negligible: the transforms of $a,c$ each have decay $O(Y/(L(1+Y|\beta|)))$ by bounded variation, while the third profile is $O(D)$ in sup norm. These returns give, with the stated aggregated errors, the principal
$$
 \sum_{r\ {\rm prime}} b(r)T(rj)
       \ \leadsto\ \mathcal L_j \int_{D_1}^{D_2} w(t)F(jt)\,dt ,
 \qquad \mathcal L_j=\sum_{q\ge1}A_j(q).
$$

## Exact continuum cancellation and the original endpoint

For $\ell\nmid m$, the local factor of $\mathcal L_j$ is $G_N(\ell)$ if $\ell\mid j$ and $u_\ell=1-c_\ell(N)/(\ell-1)^3$ otherwise. For odd primes this also follows directly by averaging the two affine roots over the genuine third-prime residue $r\ne0\bmod\ell$. The identity $(1-1/\ell)u_\ell+G_N(\ell)/\ell=1$ is exact. At $2$, since $N$ is even and the literal frozen primes are large, the local factor is $2\,1_{2\mid j}$. For primes dividing $m$ the actual factor is $1$. They all exceed the live $|j|$; restoring their formal $u_\ell$ factors costs a fixed power saving even before the continuum cancellation. Thus one can use, within negligible error, the lattice expansion
$$
 \mathcal L_j=2\,1_{2\mid j}u_*\sum_{d\mid j}g(d),\quad
 u_*=\prod_{\ell>2}u_\ell,\quad
 g(\ell)=G_N(\ell)/u_\ell-1\quad(\ell>2),
$$
with $g$ supported on odd squarefree integers. The Euler identities are $u_*\sum_d g(d)/d=1$ and $2u_*\sum_dg(d)=\mathfrak S(N)$.

Now sum the full bilateral lattice of $j=2dk$ with $k\ne0$. It has continuum density $(2dt)^{-1}$ and endpoint $-F(0)$. As in the original top dyad use the derivative estimate for $d\le\sqrt Q$ and the absolute tilted Euler tail otherwise; $g(\ell)=O(\ell^{-2})$ away from $N$ and $O(1/\ell)$ at primes of $N$. Uniformly for $t\asymp D$ this gives
$$
 \sum_{j\ne0}\mathcal L_j F(jt)
 = t^{-1}\int F-\mathfrak S(N)F(0)
   +O\bigl((Q^{-1/2}+e^{-B/2})\mathfrak S(N)Y/L^2\bigr).
$$
Multiplying by $w(t)$ and integrating, the continuum term cancels the negative scalar term in the exact prime kernel: the prime sum of $b(r)/r$ returns $\int w(t)\,dt/t$, and the actual $\sum_hT(h)=(\sum_nU(n))(\sum_kC(k))$ returns $\int F$, by ordinary PNT and genuine BV at $m$ with its inherited aggregate interpretation. Each of those returns can save arbitrarily many fixed log powers, which is needed before multiplying by $Q$. The original $j=0$ term returns the remaining diagonal with the same coefficient as the endpoint. It follows that the signed contribution equals
$$
 \frac2D\int_{D_1}^{D_2}w(t)\,dt\cdot
       (T(0)-\mathfrak S(N)F(0))
$$
with the adjustable error multiplied by $O(\|w\|_\infty)$, and summed $o(M)$. For $b=\log$, the coefficient is $2(\alpha_2-\alpha_1)$; for $b=1$, it is $O(1/L)$ and the true two-form upper sieve on $T(0)$ pays this entire selected union at $o(M)$.

The unweighted result also survives the [old mask corrections](fixed-even-native-15733-top-dyad-signed-reproduction.md#removing-the-old-paid-masks), because the old absolute overlap payments dominate the unweighted prime subset in the same projected chart. No such inference is needed for the log-weighted formula, stated on the clean family. Nothing here pays an arbitrary outer phase clipping or changes the fixed-target signed upper required for strong Goldbach.
