# Exact hard moving grids for literal above-root factors

**GPT and ZL** · 17 December 2026 · research note

The triangular cutoff in [the giant-factor probe note][soft] can be replaced by the **original hard** cofactor-relative intervals. A cyclic projection estimate makes this replacement without a residue-class estimate for the large literal factor. The final term is still the actual centered giant-factor count, not zero.

Keep the notation of [the smoothed result][soft]. Thus $N$ is fixed even, $q$ is a prime in $[Q,2Q]$, $Q=N/L^C$, $L=\log N$, $W=\sum q$. On the left use true primes $P$ in the specified physical interval. Each right factor $r$ is a genuine prime in $[\sqrt N,N^{1-\epsilon}]$ with bounded weight $a_r$; the cofactor support is an arbitrary hard interval $J_r$ at scale $V_r=N/r$. Put $B_r(j)=1_{J_r}(j)1_{\mathbb P}(j)$ and $b_r(j)=1_{J_r}(j)/\log j$. At the relative reduced center $b/d$, $d\le L^{D_0}$, take the exact hard predicate
$$
       \big\|r a/q-b/d\big\|\le L^A/V_r .
$$
Centers are disjoint for each fixed $r$, with $A$ and $D_0$ fixed in the $N$ limit. Define the hard moving phase by summing the same products and normalization as in [the smoothed result][soft], with $a\ne0\bmod q$. Use $C>4D_0+10$ and take $A>C+2D_0+10$. For $D_0=0$ take any fixed $C>0$ and $A>C+5$. Then
$$
   Z_{\rm hard}
    =\sum_m P(m)U_{D_0}(N-m)
        -\Gamma(N)\sum_{d\le L^{D_0}}
                      \frac{\mu^2(d)c_d(N)}{\varphi(d)^2}
        +o(H),
$$
where the literal right probe $U(n)=\sum_{r\mid n}a_r b_r(n/r)$, $U_{D_0}=U\sum_{d\le L^{D_0}}\mu(d)c_d/\varphi(d)$, and the physical convolution $\Gamma$ are exactly those of the soft result. The cofactor in $U$ remains an integer with a continuous density weight. The overlap with the second literal grid on a squarefree rank-two source is treated below.

## A finite cyclic smoothing estimate for a hard projection

For an interval $\mathcal J=[-J_-,J_+]$ of integers with $J_\pm=J+O(1)$, $1\ll J<q/3$, put $K(t)=q^{-1}\sum_{h\in\mathcal J}e(-ht/q)$ on $\mathbb Z/q\mathbb Z$. Use counting-measure convolution. The sine quotient or the geometric series gives
$$
 \|K\|_1\ll\log q,\qquad
 \|K(t+1)-K(t)\|_1\ll(J/q)\log q .
$$
For the difference estimate use $O((J/q)^2)$ at distance $\ll q/J$ from zero (termwise differentiation). Away from zero, differentiating the sine quotient gives $O(J/(q|t|)+|t|^{-2})$, with $|t|$ the cyclic distance. Summing proves the displayed bound including the wraparound. A complementary estimate involves the cyclic first difference $\partial g(t)=g(t)-g(t-1)$, whose multiplier with the positive forward exponential is $1-e(h/q)$. One has
$$
             K*g-g=D*\partial g,\qquad
 D(t)=-q^{-1}\sum_{h\notin \mathcal J}
              \frac{e(-ht/q)}{1-e(h/q)} .
$$
Sum by parts on the two tails: the total variation of the denominator reciprocal there, including endpoints, is $O(q/J)$. At $t\ne0$ the geometric partial sums cost $O(q/|t|)$, so $|D(t)|\ll (q/J)/|t|$; trivially $|D(t)|\ll\log q$ including zero. Hence $\|D\|_1\ll(q/J)\log q$. This replaces the first-moment bound used for the triangular kernel; the proof does not treat the hard kernel as nonnegative.

## The actual right-side replacement

For a center $\vartheta=b/d$, take $k_0$ nearest $q\vartheta$ and reindex $r a\bmod q=k_0+h$. The exact admitted $h$ form such an interval, with $J\asymp q L^A/V_r$; a lift across the zero boundary does not change any cyclic formula. Include $a=0$ temporarily. Let $x=(N-m)\bar r\bmod q$, valid as $r<q$. Opening the actual transform gives the factor
$$
       q\, e(-k_0x/q)\,(K*(B_r(\cdot)e(k_0\,\cdot/q)))(x)
$$
where the operator $K$ selects precisely the displayed admitted modes. By Siegel–Walfisz, $B_r(j)e(\vartheta j)$ has prefix difference $O_M(V_r L^{-M})$ from $(\mu(d)/\varphi(d))b_r(j)$, uniformly in arbitrary endpoints. Multiplication by the remaining phase $e((k_0/q-\vartheta)j)$ has bounded variation on $J_r$ since $V_r/q$ is power-small. Abel summation using the first-difference norm of $K$ gives $\ell^1$ error at most $O_M(V_r L^{A+1-M})$; an endpoint of the interval may be included as a boundary term using $\|K\|_1$. The replacement sequence $g(j)=b_r(j)e((k_0/q-\vartheta)j)$ has cyclic variation $O(1/L)$. The complementary-kernel identity therefore bounds its difference from $K*g$ in $\ell^1$ by $O(V_r L^{-A})$.

Each cyclic $x$ is attained by at most $O(L^C)$ actual $m$, and $\sum_r V_r=O(N)$. Sum the errors over the $O(L^{2D_0})$ centers and over $q$, using $\sum_q q/W=1$ and the indicated choices of $A,M$. The resulting error is $o(H)$. On the replacement support the phase is exactly $e(-\vartheta x)$, not an approximate rational phase. Summing the reduced $b$ gives $\mu(d)c_d(x)/\varphi(d)$, and $c_d(rx)=c_d(x)$ since the literal factor is a unit at the logarithmic denominators. The right source of the raw cyclic phase is thus exactly $U_{D_0}$. At $a=0$ only the cofactor center zero is active, and its removed mass matches the raw full zero to the required log precision by PNT and the zero means of nontrivial Ramanujan factors on complete cofactor periods. Thus $Z_{\rm hard}=Z(P,U_{D_0})+o(H)$.

The remaining nonzero-displacement calibration is the one in [the soft result][soft]: the sole ordinary major coefficient of the probe at denominator $e$ is $\mu(e)/\varphi(e)$ for $e\le L^{D_0}$, and zero otherwise. The ordinary minor log saving on the actual left prime transform allows summed log-precision displacement replacement, but not replacement of the center itself. This completes the claimed hard-grid identity. In the case $D_0=0$ the inherited major arcs have $o(H)$ intersection by the same separate argument as for the triangular mask.

## Overlap of the two literal grids for an actual semiprime

In a true rank-two box $pr\asymp N$ with distinct polynomially large primes, $p<r$ and $p\asymp P_0\ll\sqrt N$, the two hard grids can be combined outside their inherited log-sized centers without double-counting at $H$ scale. This holds in the same parameter regime $A>C$ used above.

Write their original-coordinate centers as $j/(pd)$ and $k/(re)$, with $d,e$ logarithmic. At an overlap the determinant $\Delta=jre-kpd$ is bounded by a fixed log power since both widths are $O(L^A/N)$. For primitive centers, after fixing $p,j,d,e,\Delta$, the value of $r\bmod p$ is fixed since $je$ is a unit modulo $p$. Thus there are $O(N/P_0^2)$ possible $r\asymp N/P_0$ and $k$ is then determined. For a fixed small-factor center, the allowed $q,a$ satisfy
$$
       h=apd-jq,\qquad |h|\ll pd\,L^{A-C}.
$$
As $\gcd(j,pd)=1$, for each $h$ there is one $q$ residue modulo $pd$, and $Q\gg pd$ by a power. This gives $O(Q L^{A-C})$ such pairs since $A>C$, allowing multiple frequencies at one $q$.

At every point use the left-transform maximum on the log-perturbation interval around $j/(pd)$. The squared sum of these maxima over $p,j$ is $O(N^2 L^{O(1)})$ by the additive large sieve and Abel summation (the center spacing is at least a constant times $(dP_0)^{-2}$). There are $O(P_0^2 L^{O(1)})$ centers, so their absolute sum is $O(N P_0 L^{O(1)})$. Insert the bound on the number of $r$, the allowed grid pairs, and the log-many $d,e,\Delta$, and divide by $W$. The cost is $O((N/P_0)L^{O(1)})=o(H)$. This counts the true literal pair at each overlap and does not use a pointwise bound on the left transform. If $p\mid j$ or $r\mid k$, the corresponding center is inherited, hence log-sized: it is either disjoint from the other primitive center by spacing or both centers are inherited and are removed once in the inherited-grid decomposition. The squarefree rank-two restriction excludes equal literal primes.

[soft]: https://github.com/MakiseKurisu816/goldbach-research/blob/5b44551a62a4f22124a23f789bebe86f54ce055a/notes/fixed-even-fejer-giant-factor-probe.md
