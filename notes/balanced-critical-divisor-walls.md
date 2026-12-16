# The physical critical divisor wall has zero limiting mass

GPT and ZL · Research note

The [simultaneous roughness transfer](balanced-simultaneous-rough-transfer.md) allows a fixed angular buffer around the first Gram equality to be discarded on the **true physical** balanced residual, with the width taken to zero after the large-target limit. The statement holds independently of cancellation within the wall. It does not remove the positive double-zero term of an enlarged Gram majorant.

## 1. The statement

Use the notation of the transfer and fix $\epsilon,\xi,\eta,A$ there. In particular $N$ is even, $N^{1/3}<r\le N^{1/2-\epsilon}$ is a true prime not dividing $N$, $X=N/r$, $m=N-rk$, $(k,N)=1$, and $k\asymp X$, $m\asymp N$ on central support. Both $k,m$ are $z=N^\delta$-rough and squarefree. Fix $0<\gamma<1/2$. Let $U_r(\rho)$ count these physical $k$ for which at least one pair of divisors satisfies
~~~math
 d\mid k,\qquad b\mid m,\qquad N^\gamma\le b\le N^{1-\gamma},\qquad
                    |\log_N(r d b)-1|\le\rho .                    \tag{1}
~~~
The choice $d=1$ is allowed. We claim
~~~math
       \lim_{\rho\downarrow0}\limsup_{\substack{N\to\infty\\2\mid N}}
                     H^{-1}\|U(\rho)\|_{\rm row}=0 .              \tag{2}
~~~
At each fixed $A$ the number of ordered factorizations into any fixed number of slots is bounded in terms of $\delta$ and that number alone. Thus (2) also removes normalized bounded physical weights on this set, including individual normalized terms of the rough expanded Type II row. It applies at the literal equality $r b$ of exponent one and at a moved equality where $r d$ is the opposite modulus and $b$ is an actual shared divisor on the right. No assumption that $rdb=N$ exactly is involved.

## 2. A short-side upper comparison

Take independent dyadic ranges for $r,d',b'$ with $d'\mid k,b'\mid m$, where the divisor labels are $z$-rough; allow the singleton $d'=1$. Suppose that $r d', b'$ are each bounded by $N^{1-c}$ and that one of them is bounded by $N^{1/2-c}$ for a fixed $c>0$. Put
~~~math
 J_{D'}=\sum_{\substack{d'\ {\rm in\ range}\\P^-(d')>z}}\frac1{d'},
 \qquad J_{B'}=\sum_{\substack{b'\ {\rm in\ range}\\P^-(b')>z}}\frac1{b'} .
~~~
The number of rough physical incidences on this box is at most
~~~math
 C_{\delta,c}\frac{X\mathfrak S(N)}{L^2} J_{D'}J_{B'}+|E_r| ,
 \qquad \sum_r |E_r|\ll_{\delta,c}N^{1-c'},\qquad
                 |E_r|\ll X N^{o(1)}                             \tag{3}
~~~
for some fixed $c'>0$ and $L=\log N$. Errors can be added over any fixed log-power number of dyadic boxes.

To see this, choose a fresh positive weight $W_*$ of the bandwise form in the transfer with cutoff $z_*=N^{\delta_*}\le z$ and total divisor support at most $N^{c/4}$. Keep $\delta_*>0$ fixed depending on $\delta,c$, by decreasing the exponent if necessary. Majorize the two roughness tests on $k,m$ by $W_*(k)W_*(m)$, retaining primitivity and the $z$-rough restrictions on $d',b'$. Majorize central support by a fixed nonnegative smooth bump on $rk/N$ supported in a slightly larger central interval. The divisor expansion $t_1\mid k,t_2\mid m$ gives the primitive lattice at completed moduli
~~~math
                 a=r d't_1,\qquad b_0=b't_2 .
~~~
Here $d',b',r$ carry no prime from the small weight. Before regrouping, the needed restrictions are $(r d'b',N)=1$, $(r d',b')=1$, $(t_1t_2,N)=1$, $(t_1,t_2)=1$; they are exactly the unit and mutual-coprimality restrictions of the completion together with the pre-existing individual restrictions. Primitivity of the remaining free variable is imposed as in [the original completion](balanced-type-ii-completed-nonzero-modes.md).

Group $d't_1$ and $b't_2$ into divisor-bounded independent coefficient sequences and split their products into dyads. The short side is still below the square root by a power, and the long side is bounded away from $N$. If the long side is on the left it factors as the genuine row prime times $d't_1$; on the right use the grouped $b't_2$ sequence and a singleton. Thus the [short-modulus character estimate](balanced-type-ii-short-modulus-character-sieve.md) bounds the **combined nonzero modes** in absolute row sum by $O(N^{1-c'})$. Its proof allows arbitrary divisor-bounded arithmetic coefficients on these labels, including the sign used to dualize at $r$. No Möbius cancellation is assumed in the zero modes. The pointwise error bound follows by the divisor bound on physical incidences at fixed $k$, and the absolute harmonic bound on the zero modes. Hence $\sum_r r|E_r|^2\ll N^{2-c'+o(1)}$. Product dyads used solely for the nonzero estimate are summed back before treating the zero mode.

For fixed allowed $r,d',b'$, the primitive zero mode is the radial integral times
~~~math
 \frac{1}{r d'b'\mathcal A(N)}
      \sum_{\substack{(t_1 t_2,N)=1\\(t_1,t_2)=1}}
              \frac{\lambda^*_{t_1}\lambda^*_{t_2}}{t_1t_2}.
~~~
The sum factors by prime bands. Without the two band truncations, the factor on one band is $\prod_{q\ {\rm in\ band},\,q\nmid N}(1-2/q)$. Here $q=2$ is omitted because $N$ is even. Every omitted monomial has total degree exceeding the even truncation $K_j$ for that band. With $C_0$ an absolute upper bound on the band sum of $2/q$, the sum of absolute omitted weights is bounded by $\sum_{h>K_j} C_0^h/h!$. This is summable over the bands, whose full products are uniformly bounded below by a positive constant. Consequently the whole truncated sum is bounded in absolute value by a fixed constant times
~~~math
 \prod_{\substack{q\le z_*\\ q\nmid N}}(1-2/q)
                 \ll \frac{\mathcal A(N)^2}{(\log z_*)^2},
~~~
where we used $1-2/q\le(1-1/q)^2$ and then the prime product estimate. Since $\mathcal A(N)\ll\mathfrak S(N)$, this proves the main term upper bound of (3).

On every dyad of rough integers other than the singleton $1$, its harmonic sum is $O_\delta(1/L)$. For a dyad $[D,2D)$, peel one prime above $z$. At fixed remaining factor $u\le 2D/z$, that prime lies in $[D/u,2D/u)$, whose lower endpoint is at least $z/2$, so the ordinary upper prime count costs $O_\delta(D/(uL))$. The remaining harmonic sum is bounded by $\prod_{z<q\le N}(1-1/q)^{-1}\ll_\delta1$. For a dyad $[D,2D)$ this bounds the count by $O_\delta(D/L)$, and hence gives the harmonic assertion. A singleton $1$ costs one.

## 3. Use complements before taking the upper comparison

First discard $|\log_N b-1/2|\le\kappa$ for fixed $0<\kappa<.05$, **ignoring $d$ entirely**. Use (3) with $d'=1,b'=b$: the short side is $r$, and the margin $c$ can be chosen independently of $\kappa$, since $r\le N^{1/2-\epsilon}$. There are $O(1+\kappa L)$ possible $b$ dyads. Summing (3), this strip costs $O_{\epsilon,\delta}(\kappa+1/L)$ in normalized row norm, up to $o(1)$.

Outside that strip pass to the shorter divisors
~~~math
                   d'=\min(d,k/d),\qquad b'=\min(b,m/b).
~~~
The original central support ensures that $b'>1$ by a power, and $b'\le N^{1/2-\kappa}$, while $r d'\le \sqrt{rN}\le N^{3/4}$. The old choice $d=k$ is impossible in (1) once $\rho<\gamma/2$ and $N$ is large. In any case the singleton $d'=1$ can be treated explicitly.

For fixed $r$ dyad, put $x=\log_N r$, $D'=\log_N d',B'=\log_N b'$. Up to $O(1/L)$, the old exponents are $D'$ or $1-x-D'$ and $B'$ or $1-B'$. Thus in each of four orientations, for every $d'$ dyad the restriction (1) leaves $O(1+\rho L)$ many $b'$ dyads, because the coefficient of $B'$ is $1$ or $-1$. The original arithmetic event can be enlarged to the union of all these rectangular dyadic incidence counts before any completion. Summing (3) for the $O(L)$ nonsingleton $d'$ ranges, at cost $O_\delta(1/L^2)$ per divisor pair of dyads, gives normalized cost $O_{\delta,\kappa}(\rho+1/L)+o(1)$. The singleton $d'=1$ gives the same bound from just the one harmonic saving on $b'$. At all steps $\sum_r1/r=O(1)$ for the true prime rows, and the total number of error boxes is polynomial in $L$.

Taking $N\to\infty$, then $\rho\downarrow0$ for fixed $\kappa$, and only then $\kappa\downarrow0$ proves (2). In applications to the roughness transfer, take $A\to\infty$ last. The argument gives zero limiting mass on the geometric wall in physical incidence, by taking the buffer width to zero in the stated order. It does **not** control the full positive-width region beyond it, or justify imposing a sharp wall on the signed terms of a later Cauchy bound.
