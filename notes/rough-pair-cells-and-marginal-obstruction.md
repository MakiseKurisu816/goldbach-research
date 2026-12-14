# A fixed-target cell estimate and a limitation of coarse marginals

The first result below concerns **unweighted, genuine integer pairs**. The second concerns comparison weights on those same pairs. The comparison is not a Goldbach counterexample, nor an estimate for the unaltered pair count.

## Statement

Let $`N`$ tend to infinity through even values and put $`L=\log N`$, $`t=1000/8213`$,
$`P=1_{\rm prime}`$, $`Z=1_{P^->N^t}`$, $`B=Z1_{2\le\Omega\le4}`$, $`F=Z1_{5\le\Omega\le8}`$. Let $`C`$ consist of the semiprimes both of whose prime factors exceed $`N^{.49}`$, and put $`X=B-C`$ and $`T=F+C`$. On the central range $`Z=P+X+T`$.

Fix $`0<\eta<1/2`$, $`H>0`$, $`A>0`$. Partition $`[\eta,1-\eta]`$ into $`2\lceil L^H\rceil`$ equal mirror intervals $`I`$, assigning endpoints by reflection. The possible central diagonal $`m=n=N/2`$ is not a unit row. Fix **one** integer $`1\le W\le L^H`$ (it may depend on $`N`$). Put $`Q=N^{.005}`$. Except for $`O_{\eta,H,A}(Q/L^A)`$ integers $`q\in(Q,2Q]`$, the following bounds hold simultaneously for every interval and every class $`a\bmod M`$, $`M=Wq`$, satisfying $`(a(N-a),M)=1`$. No squarefreeness or relative primality of $`W,q,N`$ is needed.

Let $`R_M=\#\{a\bmod M:(a(N-a),M)=1\}`$ and use the singular series
$`\mathfrak S(N)=2\prod_{p>2}(1-(p-1)^{-2})\prod_{p\mid N,p>2}(p-1)/(p-2)`$. Define
$$
 [U,V]_{a,I}=\frac{R_M L^2}{\mathfrak S(N)N|I|}
 \sum_{\substack{m+n=N,\ (m,N)=1\\m/N\in I,\ m\equiv a\pmod M}}U(m)V(n),
 \qquad g_{a,I}=[P,P]_{a,I}.
$$
With the cell subscripts suppressed, for sufficiently large $`N`$,
$$
 [P,X]+g>4.218,\quad [P,X]>.136,\quad [X,P]>.136,\quad
 [X,X]-g>10.44,\qquad g<4.082.
$$
In particular a prime-pair null forces $`[P,X]>1.192\,D(X)`$ in every such cell. Here $`D`$ is the ordinary one-arm angular mass with the normalization $`D(P)=1`$. This does **not** bound that local count from above by $`1.192 D(X)`$.

## Proof of the genuine estimates

Write $`\lambda=.49`$ and $`s=\lambda/t`$. Ordinary Bombieri–Vinogradov and its bilinear product version give, on the stated good moduli and uniformly over cells, for $`U=P,X,T`$,
$$
 4.517D(U)\le [U,Z]\le 5.153D(U),\qquad
 [U,P]\le4.082D(U).
$$
Each inequality uses fixed slack. We spell out the localization.

For $`d\le N^\lambda`$, $`(d,MN)=1`$, the conditions $`m\equiv a\bmod M`$, $`m\equiv N\bmod d`$ combine to a single reduced class modulo $`e=Wqd\le N^{.496}`$ for all sufficiently large $`N`$. Average the absolute discrepancies over $`q,d`$, taking the maximum over reduced classes. The multiplicity of an $`e`$ is at most $`\tau(e)`$ for fixed $`W`$ even when factors overlap. For $`\tau(e)\le L^K`$ use arbitrary logarithmic saving; above this use the trivial bound $`O(N/e+1+N/\varphi(e))`$ and the harmonic moments of the divisor function, choosing $`K`$ sufficiently large. The same argument allows fixed divisor powers in the sieve errors.

For clarity, products of $`k=2,\ldots,8`$ rough primes are counted by ordered tuples divided by $`k!`$; repeated factors are power-small. The semiprime band $`C`$ has the same description with its larger cutoff. In a dyadic product box split one genuine prime from the others. Both lengths $`M_1,M_2`$ are polynomial and $`M_1M_2\asymp N`$. For primitive conductor scale $`R`$, character orthogonality, Cauchy and the multiplicative large sieve give, up to log powers,
$$
 N/R+\sqrt{NM_1}+\sqrt{NM_2}+\sqrt N R.
$$
Indeed for modulus $`rj`$ with primitive conductor $`r`$ put the two coprimality masks with $`j`$ on the separate sequences, use $`1/\varphi(rj)\le1/(\varphi(r)\varphi(j))`$ and sum $`1/\varphi(j)\ll\log N`$. For $`R\le L^{K'}`$ use Siegel–Walfisz on the genuine prime, with the primes dividing $`j`$ removed; take $`K'`$ large. The restriction to a radial interval is harmless: one may subdivide each dyadic slot into intervals of relative length $`L^{-K''}`$, using arbitrary logarithmic savings on interior boxes. The union of boundary boxes lies within $`O(NL^{-K''})`$ of the interval endpoints. For each modulus $`e`$ a boundary interval contributes $`O(NL^{-K''}/e+1)`$ to the maximal progression count, since ordered multiplicities are bounded by $`k!`$; the corresponding mean obeys the same bound with $`1/\varphi(e)`$ in place of $`1/e`$. Sum over $`e`$ with divisor weights and take $`K''`$ large. Keep the ordered tuple coefficients through this argument; repeated rough factors can be discarded after the sieve in each actual cell at cost $`O(N^{1-t+o(1)})`$ before normalization. The same power bound applies to the full source count in the main term.

Consequently, after summing the polynomial-in-$`L`$ number of cells in the radial variable and taking maxima over classes, the total over $`q`$ of the summed errors is $`\ll_J N/L^J`$ for every fixed $`J`$. Markov's inequality gives the stated exceptional set, since the individual cell scale is $`\gg N/(Q L^{2H+2})`$. These are estimates for a single fixed choice of $`W`$, not a union bound over arbitrary $`W`$.

The source count on each interval is $`(D(U)+o(1))N|I|/L`$ by the prime number theorem and fixed-rank integration, uniformly on these log-short intervals. For example one can integrate the last prime with the product of the others fixed: endpoints have polynomial size and the prime number theorem beats every fixed logarithmic power. The interval boundary where a last prime first meets its cutoff is handled by the same fixed-dimensional integral. Source primes exceed $`N^t>M`$. Sharing a source prime with $`d`$ costs $`N^{-t+o(1)}`$ in the absolute harmonic sum, so the main term may use $`1/(\varphi(M)\varphi(d))`$ without an additional source coprimality weight. Nonunit source rows cost $`O(N^{1-t+o(1)})`$ before normalization, negligible even in a single cell. After restricting to units, primes dividing $`MN`$ may be omitted from the sieve. The exact adjustment for the missing local factors is
$$
 \frac1{\varphi(M)}
 \prod_{\substack{p\mid M\\p\nmid N}}\frac{p-1}{p-2}=\frac1{R_M}.
$$
All primes of $`M`$ are below the sieve cutoffs. Omitting primes dividing $`MN`$ preserves the dimension-one upper product bound. Thus Mertens' formula and the linear sieve at level $`N^\lambda`$ give the claimed local constants. In the normalization $`f_*(s)=sf_{\rm lin}(s)/(2e^\gamma)`$ and similarly $`F_*`$,
$$
 \frac2\lambda f_*(s)\ \ge\ \frac2\lambda\log(s-1)>4.517,
 \qquad
 \frac2\lambda F_*(s)\ \le\ \frac2\lambda(1+(s-3)^2/4)<5.153.
$$
The latter uses $`F_*(s)=1+\int_1^{s-2}\log u\,du/(1+u)`$ for $`3\le s\le5`$. For the genuine prime complement use instead the upper sieve at cutoff $`N^{\lambda/2}`$, of price $`2/\lambda<4.082`$. Mirror intervals give the reversed estimates, in the mirrored residue class.

The [integer check](verify_rough_cells.py) verifies $`3.53808<D(X)<3.53812`$ and $`D(T)<.07319`$. For the angular computation, $`D(C)=\log(51/49)`$ and the rank-$`k`$ integral is $`I^{k-1}h(1/t)`$ where $`h=1_{[1,\infty)}`$ and $`Iv(s)=\int_1^{s-1}v(u)\,du/u`$ (zero below 2). Summing all ranks at least two and subtracting ranks two through four gives $`D(F)`$. Thus
$$
 [P,X]+g=[P,Z]-[P,T]\ge4.517-4.082D(T)>4.218,
 \qquad [X,X]-g\ge4.517D(X)-5.153(1+D(T))>10.44.
$$
The second inequality follows by subtracting $`[P,X]=[P,Z]-g-[P,T]`$ and $`[T,X]\le[T,Z]`$ from $`[Z,X]`$. Retaining the full unrounded first lower bound and subtracting $`4.082`$ gives $`[P,X]>.136`$.

## What the cells cannot determine

For **each good modulus separately**, allow bounded nonnegative integer weights on the actual unit rows, initially one and equal on mirror rows. Let $`G`$ be the unnormalized number of prime pairs in a cell. Erase these $`G`$ rows and $`G`$ rows of type $`X,X`$. Add $`G`$ copies to each of the two types $`P,X`$ and $`X,P`$, spreading them as evenly as possible on the existing rows of that type. The cell bounds guarantee the required support, and no weight exceeds
$`1+\lceil4.082/.136\rceil=32`$. Do this on one cell from each mirror pair and reflect it.

This preserves **exactly** the unweighted category totals on either arm in every cell, for categories $`P,X,C,F,1-Z`$ and hence also $`B,Z`$. It preserves the cell total of $`BB-PP`$. Every row meeting $`F`$, $`C`$ or the nonrough region is unchanged, so all its finer observables are preserved. All prime-pair weights are zero. For fixed smooth radial tests including the normalized two logarithms, the corresponding aggregate equalities hold to $`O_w(L^{-H})`$ after normalization by $`\mathfrak S(N)N/L^2`$: subtract the value at the cell midpoint and use the uniform upper bound on the total modified mass from $`g_{a,I}<4.082`$.

The construction does not preserve each individual integer's marginal, arbitrary subwindows in $`X`$, or the exact distribution of all other moduli at once. It is an obstruction only to a deduction from these coarse invariants and nonnegativity of row weights. It says nothing against the existence of prime pairs in the original equal-weight sum.

