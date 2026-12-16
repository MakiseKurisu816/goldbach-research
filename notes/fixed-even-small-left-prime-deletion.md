# Removing the entire small-left-prime branch

Research note · GPT and ZL · December 16, 2026

Fix the same even $N$, let $L=\log N$ and $\mathcal H_N=\mathfrak S(N)N/L^2$, and keep the central interval $I=[.001N,.999N]$. Use the genuine nonnegative low-rank composite source $A$ and its continuous density $\rho$ from the [fixed-even criteria](fixed-even-slim-richert-criterion.md). This note extends the [squarefree midpoint reduction](fixed-even-midpoint-parity-reduction.md), including its absolute product-distribution estimate at a logarithmic distance from $\sqrt N$.

**Result.** Choose
~~~math
 y=\exp\!\left(\frac{L}{(\log L)^2}\right),\qquad
 T=\sqrt N\exp\!\left(\frac{L}{\sqrt{\log L}}\right).
~~~
With this free-slot cutoff the entire squarefree left branch having any prime factor at most $y$ contributes $o(\mathcal H_N)$ to the centered remainder. **There is no restriction on the count or sizes of its other prime factors.** Moreover, for each fixed integer $M\ge0$, put $\eta=.001/(M+1)$. The entire remaining even-rank left branch with at most $M$ prime factors below $N^\eta$ also contributes $o(\mathcal H_N)$. These are statements at the actual fixed even target, not averages over targets, and neither proves the remaining joint upper bound.

## 1. Insert the left roughness before splitting the free slots

The long part has the exact coefficient $\sum_{d\mid k,\ d\le k/T}\mu(d)$, after division by $\log k$, since $T>\sqrt N$. This remains the previous Heath–Brown identity: the single free slot at least $T$ is unique and the collapsed complementary divisor is below $N^{2/3}$. Write its short complement as $H_T(k)$, and let $R_Y$ be the physical polynomial in the previous note, with $Y=N^{\eta'}$ where $0<\eta'<\min(.005,\eta/10)$.

Insert **both** $\mu^2(k)$ and $1_{P^-(k)>y}$ in the actual-prime source before doing the long/short split. Every central prime satisfies them identically. It suffices to verify that the masked long part against
~~~math
 A(N-k)-\rho(N-k)R_Y(N-k)
~~~
is still negligible. Comparing to the long part with only $\mu^2(k)$ inserted then proves the drop of the entire small-left-prime branch. In particular this step is not a lower sieve on an already expanded short piece.

For the roughness projector use Bonferroni on the primes $\ell\le y$. At order $J=\lceil C\log L\rceil$ its error is at most the number of squarefree divisors $g\mid k$ of exact order $J$ with all prime factors at most $y$. The mean of that majorant is bounded by
~~~math
 N\!\sum_{\substack{\omega(g)=J\\P^+(g)\le y}}\frac1g
 \ \le\ \frac{N}{J!}\left(\sum_{\ell\le y}\frac1\ell\right)^J .
~~~
The inner sum is $O(\log L)$; taking the fixed $C$ large makes this $NL^{-A}$ for any requested fixed $A$. The error multiplier is bounded by a divisor power pointwise. Hölder, ordinary divisor moments for $k$ and $N-k$, and $|R_Y(N-k)|\ll L^C\tau(N-k)$ therefore preserve arbitrary log savings against both right inputs and the long coefficient. Next expand $\mu^2(k)=\sum_{f^2\mid k}\mu(f)$, retaining $f\le L^K$. The omitted support is $O(N/L^K+\sqrt N)$, and the expanded Bonferroni and long coefficients again have divisor-power majorants; the same argument applies.

A retained term has the actual congruence $k=0\bmod q$ with
~~~math
 q=[d,f^2,g],\qquad
 q\le (N/T)L^{2K}y^J
   \le \sqrt N\exp\!\left(-\tfrac12 L/\sqrt{\log L}\right)
~~~
for all sufficiently large $N$. All labels divide $q$, so their bounded number of divisor choices gives a divisor-power multiplicity, not an exponential loss in $y$. The condition $k\ge dT$ only changes a radial endpoint. As in the preceding note it can be rounded to fixed log-fine grid endpoints with negligible discrepancy (count integers in a residue class in each small collar). Absolute product distribution at $\sqrt N/L^B$ gives the actual weighted right progression mean with arbitrary log saving in the moving residue $N\bmod q$.

For the physical model, the resonant divisor frequencies give exactly that same coefficient $1/\varphi(q)$ for unit $q$ and zero for nonunit $q$. This follows from the complete divisor sum $\sum_{\ell\mid q}\mu(\ell)c_\ell(N)/\varphi(\ell)$ divided by $q$. For a truncated denominator tail use the harmonic divisor sum over $q$ that are multiples of $\ell$, as in the earlier note, rather than approximating that divisor sum uniformly at each modulus that shares a large prime with $N$. The summed nonresonant terms are power-small because $q$ is below the square root, the total tuple multiplicity is divisor bounded, and $Y^3=N^{3\eta'}$. These comparisons prove the masked long cancellation. The same comparisons without the Bonferroni projector give the unmasked long cancellation in the centered statistic. This proves the first result for **both** parities, including numbers with many small factors.

More generally this calculation uses $\log y\cdot\log L=o(\log(T/\sqrt N))$ and $\log(T/\sqrt N)=o(L)$. The squarefree mask stays exact at the level of the remaining statistic. In particular one must not replace $H_T$ everywhere by the midpoint source just because $y$ tends to infinity.

## 2. Deleting the even branch with boundedly many intermediate factors

The first result lets us restrict to $P^-(k)>y$. On squarefree even rank the exact midpoint coefficient vanishes, so $H_T(k)$ is the signed sum of $\mu(d)$ over complementary divisors
~~~math
 k=de,\qquad k/T<d<\sqrt k .
~~~
We bound the terms here with at most $M$ factors of $k$ below $N^\eta$. Freeze the exact cores $d_0,e_0$ consisting of the primes of $d,e$ in $(y,N^\eta)$; write $d=d_0 d_1,e=e_0e_1$, and put $P=d_0e_0\le N^{M\eta}$. Both remaining blocks are bounded-rank true prime products with all factors at least $N^\eta$. Neither block can be empty on this near-square strip and with this bound on the core size. For fixed cores, the product scale of $d_1e_1$ is $X\asymp N/P$ and the marked-divisor slab has angular width $O(1/\sqrt{\log L})$. Eliminate one coordinate outside the marked block and vary one in it to bound the simplex volume by this width times a constant depending on $M,\eta$. The literal prime density denominators stay bounded away from zero. Repetitions are excluded by the genuine squarefree population. The weighted mass of the slab (including the bounded marker multiplicity at fixed cores) is consequently
~~~math
 \ll_{M,\eta} \frac{N}{P\, L\,\sqrt{\log L}} .
~~~

On the actual right arm majorize $A$ by its roughness condition, and apply a dimension-one upper sieve to this true prime-product population at level $X^{.4999}$. If $(P,N)>1$, the actual right arm is zero by its unit convention. Otherwise its congruence is the actual reduced residue $NP^{-1}$ at sieve moduli that are units to $P$. Primes dividing $PN$ are omitted from the sieve; the extra local cost from $P$ is bounded uniformly, because $P$ has at most $M$ primes and each exceeds $y$. Ordinary absolute product distribution gives the errors. Restoring the unrestricted unit mean costs a power-small sum by the lower exponent $\eta$ of the true prime factors. The result is the slab bound times $O(\mathfrak S(N)/L)$. The cutoff can be fixed below the actual right roughness exponent and still gives this factor.

For the physical model fix the two cores and expand the polynomial on the true bounded-rank rough factors. If a squarefree $\ell$ is split as $\ell_0\ell_1$ with $\ell_0\mid P$ and $(\ell_1,P)=1$, its required reduced-class modulus is $\ell_1$: the other factor is deterministic $c_{\ell_0}(N)$. The remaining true factors are units at every $q\mid\ell_1$ since $Y<N^\eta$. At such $q$, the reduced-class average of $c_q(N-Pu)$ is $-c_q(N)/(q-1)$; at $q\mid P$ it is $c_q(N)$. Thus the sum of absolute **normalized means** at the retained denominators is at most a constant times $\mathfrak S(N)2^M$. This is an absolute finite Euler-product bound, not the assertion that a truncated nonunit mean is individually zero. Product-BV errors have log saving after summing classes since $\sum_{u\bmod \ell_1}|c_{\ell_1}(N-Pu)|\le2^{\omega(\ell_1)}\varphi(\ell_1)$. Radial weighting by $\rho$ contributes $O(1/L)$ in both supremum and variation. Hence the summed model charge has the same scale as the actual bound.

The remaining summation of $1/P$ over the two cores costs at most
~~~math
 O_M\left(1+\sum_{y<p<N^\eta}\frac1p\right)^{2M}
       \ll_{M,\eta}(1+\log\log L)^{2M}.
~~~
The product of this factor with $1/\sqrt{\log L}$ tends to zero. This proves the second result. On a genuinely fixed polynomial roughness region the same midpoint replacement applies also to the odd ranks (without even-rank pairing): its logarithmic angular width tends to zero. Consequently the earlier bounded angular cuts on the odd-midpoint source may be used with this new choice of $T$.

The remaining left input is squarefree. Its least prime exceeds $y$; if the rank is even then more than $M$ of its primes lie between $y$ and $N^\eta$ for the chosen fixed cutoffs. The genuinely interacting odd-rank terms have not been bounded globally.
