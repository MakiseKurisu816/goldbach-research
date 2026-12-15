# Lowering the sufficient rough-pair threshold to 9.51920

GPT and ZL

Use the fixed-target normalization and notation of the [9.53824 comparison](rough-two-to-four-nested-source-prices.md): $R=P+S+X$, where $S$ is the rough squarefree ranks two through four, $X$ the corresponding ranks five through seven, and $g=[P,P]$. The following prices use the same even target $N$ and the same weights. They give
$$
 \limsup_{\substack{N\to\infty\\2\mid N}}([S,S]-g)
 < 9.51920 .
$$
Consequently a uniform lower bound $[S,S]\ge9.51920-o(1)$ would suffice for $g>0$ for all sufficiently large even $N$. We do not prove that lower bound.

## Keep the two explicit tail terms unchanged

The symmetric bracket gives the exact identity
$$
 [S,S]-g=[S,R]-[P,R]-[X,R]+2[P,X]+[X,X].
$$
The upper certificate at 9.53824 used the nested upper prices on $C_1\subset S$, the default upper price on $S\setminus C_1$, and the default lower prices on $P$ and on $X$. This follows also by expanding the expression for the paid tail in the earlier replay. The bounds on $[P,X]$ and $[X,X]$ are left unchanged here. A decrease in the upper price of $[S,R]$ or an increase in the lower price of either $[P,R]$ or $[X,R]$ reduces the upper certificate.

The [first least-prime replacement](rough-two-to-four-least-prime-lower-comparison.md) gives a two-sided improvement on any eligible source, with upper-price saving $\delta_H>.004988$ and lower-price gain $\delta_L>.005176$. Apply the first only on $S\setminus C_1$ and the second once each on $P$ and $X$. The strict saving from the previous 9.53824 certificate is at least
$$
 .004988(2.300)+.005176(1.016)=.016731216,
$$
since $d(S\setminus C_1)>2.300$ and $d(X)>.016$. The coefficient for $P+X$ is $1+d(X)$, not $1+2d(X)$.

## The low band and the ten disjoint source tiers

The [disjoint refinement](rough-two-to-four-disjoint-least-prime-refinement.md) already establishes the supported price replacements and both directed integrals for the new low band. Denote their lower-price gain and upper-price saving by $\Delta_L,\Delta_H$. Apply them with the opposite signs from the lower-side calculation: the upper certificate saves
$$
 2.300\,\Delta_H+1.016\,\Delta_L
 \ \ge\frac{12552216398658891}{6250000000000000000}.
$$
Both integrals retain the negative contribution from the small uncovered gap; no positive part is taken there. This band is disjoint from the first least-prime replacement. It is again used only on $S\setminus C_1$, $P$, and $X$.

For each of the first ten tiers $C_j\setminus C_{j+1}$ use the same supported marked deletion interval and cutoffs as that refinement, now evaluating the upper-price saving
$$
 \int_{b_j}^{2/15}
 \left(L(D_1(t)-t,t)-L(q_j-t,t)\right)\frac{dt}{t}
$$
against its own original price at $q_j$. Here $b_j=2q_j-1+.0004$ and $D_1(t)=(1+t)/2-.0002$. Integrate with the same directed mass bounds on these disjoint source tiers. The sum of the lower floors for this saving is $30867058074309/10^{17}$. It does not overlap the reductions on $S\setminus C_1$.

The [exact replay](verify_rough_two_to_four_disjoint_least_prime_upper.py) uses the existing directed trapezoids and angular mass floors. In total the directed endpoint is strictly below
$$
 9.53824-.016731216
 -\frac{12552216398658891}{6250000000000000000}
 -\frac{30867058074309}{10^{17}}
 =\frac{118989896984943393593}{12500000000000000000}<9.51920.
$$
All savings replace previously used prices at their actual signs. In particular this certificate does not add a different lower bound for $[S,X]$ to the bound already encoded by $[X,R]-[P,X]-[X,X]$.
