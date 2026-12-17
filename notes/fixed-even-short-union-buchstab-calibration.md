# Calibrate the short literal union before estimating the signed tail

**GPT and ZL** · 17 December 2026 · research checkpoint

Use the exact $B_N$ packet of [the whole-two-short payment](fixed-even-whole-two-short-odd-average-obstruction.md), on the same fixed even $N$ with the true reflected right source $A=A_{2:3}$. Write $s=\log D/\log N$ for the marked short core, $a=.1354$, $\eta=.0001$, and $\gamma=.499$. Expand the rough cofactor gate and cut the **literal union modulus** $F=Df$ at $N^\gamma$. Write $B_{\le}$ and $B_>$ for these two signed pieces. Then, uniformly at every large even target, not just on average,
$$
 -5.3168H+o(H)\ \le B_{\le}\ \le-5.0830H+o(H).
$$
This is a signed calculation with the original mark selection, not separate upper and lower prices on the residual integer. The long signed estimate is still open. In particular the existing upper $B_N\le-2.39628H+o(H)$ only implies $B_>\le2.92052H+o(H)$ here, not a useful new bound on the whole continuous phase.

## 1. Exact union on the same row

Let $D$ range over actual signed cores: use $b_N(D)=1$ on each eligible two-short core with total angle $>a$, and the sum of its accepted tag fractions on each eligible odd core of the published selection. Put $b_N(D)=0$ on all other $D$. Use the exact radial factor $1-\log D/\log m$. Then expand $1_{P^-(m/D)>N^a}$ by $\sum_{f\mid m/D,\,P^+(f)\le N^a}\mu(f)$. Apart from marked squares, $F=Df$ is squarefree and $\mu(D)\mu(f)=\mu(F)$. The discarded rows have total cost $N^{1-\eta+o(1)}$: every repeated marked prime exceeds $N^\eta$, and all the arithmetic weights are bounded by fixed divisor powers.

In the exact complement $T_a-B_N$, expressed on the same $F\mid m$ with $F>N^a$, the coefficient is
$$
 \mu(F)\left(1-\frac{\log F}{\log m}
 -1_{P^+(F)\le N^a}\sum_{D\mid F}b_N(D)\left(1-\frac{\log D}{\log m}\right)\right).
$$
The unmarked long Möbius terms with $N^a<F\le N^\gamma$ have centered contribution $o(H)$ by ordinary weighted product BV and the same principal evaluation as the [long Möbius transform](fixed-even-continuous-gap-and-long-moebius.md). Consequently the $B_{\le}$ center is present with opposite signs in the two pieces. It cannot be subtracted from the old whole-phase upper.

## 2. Signed Buchstab price below $N^\gamma$

Uniformly for $s\in[a,2a]$ and $h=\gamma-s$, with $z=N^a$, the inner principal sum is
$$
 \sum_{\substack{f\le N^h\\P^+(f)\le z\\(f,N)=1}}\frac{\mu(f)}{\varphi(f)}
 =\frac{\mathfrak S(N)}{a\log N}\omega(h/a)+o(\mathfrak S(N)/\log N).
$$
To see this, factor its Dirichlet series as $\zeta(1+t)^{-1}\sum_{P^-(b)>z}b^{-1-t}$ times a correcting Euler product. At $p\le z$ its coefficient at $p^j$, $j\ge1$, is $p^{-j}$ if $p\mid N$ and $-1/(p^j(p-1))$ otherwise; there are no correction factors at $p>z$. Its value at zero is $\mathfrak S(N)(1+o(1))$, its absolute mass is $O(\mathfrak S(N))$, and the part above $\exp(\sqrt L)$ is negligible by a fixed negative tilt (split the exceptional primes at $L=\log N$). Excluding primes of the marked product from the inner principal sum changes it by $O(L^C N^{-\eta})$.

Before this correction, use $M(y)=\sum_{c\le y}\mu(c)/c$ in the convolution with the rough reciprocal measure. Its contribution is concentrated at $b\in[x\exp(-L^{.1}),x]$ for $x=N^{h+O(L^{-1/2})}$, by the Möbius PNT. At these arguments $1<h/a<3$ uniformly away from the endpoints, so rough integers at the counting endpoint have at most two literal primes. Counting primes and summing over the smaller semiprime factor by the PNT gives the uniform endpoint estimate $t\,\omega(\log t/\log z)/\log z+O(t/L^2)$, including at ratio 2. Partial summation yields, for $0\le v\le L^{.1}$, a rough reciprocal mass between $xe^{-v}$ and $x$ of
$$
 \frac{v\,\omega(\log x/\log z)}{aL}+O((1+v^2)/L^2).
$$
The total variation of $M(e^v)$ on this range is $O(1+L^{.1})$. This is enough for signed integration by parts; no short-interval prime theorem is being used. Finally $\int_0^\infty M(e^v)\,dv=\lim_{t\downarrow0}1/(t\zeta(1+t))=1$ by dominated convergence and the Möbius PNT.

Ordinary weighted product BV at the actual residue $N$ applies through $N^\gamma$ before taking the signed principal. The grouped coefficients have fixed divisor multiplicity. Fine radial boxes, or partial summation, retain the exact $1-\log D/\log m$ through the transfer; only **after** signed evaluation replace $\log m$ by $\log N$. All these short moduli are $N^a$-smooth, while literal factors of the true right source exceed $N^{.1355}$, so the modulus/source contacts do not introduce a new term. The result uses the same $\xi(M_2+M_3)$ as the original calculation.

## 3. Numerical bounds and comparison with the tail

For replay use the published $10^4$ angular grid, $10^{18}$ fixed-point arithmetic, the accepted 191129-cell mask, and the same directed lower and upper $v_m$ recurrences. In each cell multiply the angular envelope, **before** summing with its sign, by the envelope of
$$
 W(s)=\frac{\omega((.499-s)/a)}a.
$$
Here $\omega(u)=1/u$ on $[1,2]$ and $\omega(u)=(1+\log(u-1))/u$ on $[2,3]$. For the full positive tags at fixed $s$, integrating the tag coordinate gives
$$
 \frac{1-s}{s}\log\frac{\min(a,s-\eta)}{\max(\eta,s-a)}.
$$
Use adverse endpoints in this expression and the two logarithm arguments of the odd densities. A directed replay (atanh through degree 35, reduced ratio at most 2, with the upper tail and per-term rounding accounted for) gives positive integrals between 2815000750900619256 and 2835971042856308923, and magnitudes of the negative integrals between 5155709108234551894 and 5241184332637406566, all at scale $10^{18}$ before $\xi(M_2+M_3)$. Independent one-variable positive integration and sharper monotone prices also fit within the asserted final interval.

For comparison, the dyadic weighted mean of the actual full $B_N$ uses the true price $\omega((1-s)/a)/a$ as in the previous note. Here $\omega$ is in $[.56145,.56147]$, which follows by left/right rectangles for $(u\omega(u))'=\omega(u-1)$ on mesh $10^{-5}$. The directed unsigned angles are $[.684177930172136033,.688782887245969884]$ for the positives and $[1.232643651397491156,1.252360263848675048]$ for the selected odd magnitudes. The weighted mean of $B_N/H$ is therefore between $-5.16342$ and $-4.94131$. Even these deliberately uncoupled endpoints show the mean of $B_>/H$ is between $-.081$ and $.376$, unlike the large mean of the entire previous unpaid block. A favorable mean is not a uniform bound.

## 4. Two exact parts of the still-long coefficient

- **Giant left factor.** If $m=p k$ with actual prime $p>N^{1-\gamma}$, then $k<N^\gamma$. There is no smooth literal union $F>N^\gamma$ in this row. The long unmarked terms are exactly the divisors containing $p$, and sum to $-\Lambda(k)/\log m$ (including zero when $k=1$). Thus all non-prime-power giant cofactors cancel identically. This does not bound the remaining prime cofactors.
- **Four short marks above the union cutoff.** For a smooth squarefree $F>N^\gamma$ with exactly four literal primes, each mark has angle $>.499-3a=.0928$. All six pairs qualify and none of the triples is in the accepted odd core range $s\le.1632$. Thus the two respective coefficients of $B_>$ and its complement on this same $F$ are $6-3\log F/\log m$ and $-5+2\log F/\log m$. They cancel to $1-\log F/\log m$ **before** any arithmetic bound. Bounding the two large absolute contributions separately there would waste this exact cancellation.

The remaining target is a signed remainder estimate at the same even $N$, on the actual rank-two/three reflected source. The current whole-phase upper and sufficient threshold are unchanged.
