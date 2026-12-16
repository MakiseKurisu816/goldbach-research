# An unconditional lower bound for the whole retained rank 2–4 population

Research note · GPT and ZL · December 16, 2026

Use Section 7 of the [four-rank raw partition](fixed-even-raw-composite-four-rank-partition.md). Let $A$ be the original nonnegative slim right weight, $I=[.001N,.999N]$, $L=\log N$, and $\mathcal H_N=\mathfrak S(N)N/L^2$. For every sufficiently large even $N$,
~~~math
 \sum_{\substack{k\in I,\ k\ {\rm squarefree},\ 2\le\Omega(k)\le4\\
                   P^-(k)>N^{.1192}}} A(N-k)
       > .716\,\mathcal H_N .
~~~
This is an actual lower for the whole retained population, not an upper for its model-minus-actual difference. It includes the previously [counted local sectors](fixed-even-low-rank-positive-receipts.md), so the two lower bounds are **not additive**. It does not isolate left semiprimes.

## 1. Sifted count minus prime count

Set $a=.1192$. Count left integers in $I$ with no prime factor up to $N^a$, against the exact right $A(N-k)$. Subtract an **upper** estimate for the true left prime contribution on the same right population. Nonsquarefree sifted $k$ cost $o(\mathcal H_N)$: the right weight is at most 1 and such $k$ lie on multiples of prime squares above $N^{2a}$. The remaining true terms have ranks 2–8. If $k$ had a common prime with $N$, the right object $N-k$ would have that prime too, which is excluded in $A$. Thus all sieving can omit primes dividing $N$.

Use ordinary absolute prime-product BV at total level $D_0=.4999$, and standard lower and upper linear weights. The same distribution and scalar density apply on the same right angular boxes. For the lower bound sift to $N^a$. For the prime upper bound sift instead to $N^{D/2-\epsilon}$ with small fixed $\epsilon>0$: every left prime in $I$ survives this sieve. Since $2<D/(D/2-\epsilon)<3$, its normalized linear upper main is $2/D$. The lower main is at least $2\log(D/a-1)/D$, by $\bar f(s)\ge\log(s-1)$ for $s\ge2$. The net coefficient per unit of right angular density is therefore at least
~~~math
 F_*(D)=\frac{2}{D}\bigl(\log(D/a-1)-1\bigr).
~~~
The common radial factor is .998. These are a lower and an upper sieve on different left cutoffs, not a comparison of two lower bounds.

Improve **both** sieve signs on the true right rank-2 sector $.300\le b<.490$, where $b$ is the genuine least prime angle and the right weight is 1. On $[j,j+1]/1000$ take $D=\min(.99950-(j+1)/1000,.35615+.0006j)$. Use [the finite two-factor upper and lower weights](https://arxiv.org/pdf/1512.03213#page=30) and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), putting the true right least prime in the Siegel–Walfisz input, with split caps $(b-\kappa,D-b+\kappa,0)$. There is no left mark in the modulus. For zero $\kappa$ the nontrivial walls are $b+D,\ \theta+5D-3b,\ (5-2\theta)D-(3-4\theta)b$, with $\theta=7/32$, bounded by .99950, 1.99950, and 1.88. Use smaller fixed cap slack and freeze angular charts inside those reserves. Both right primes are larger than either left sieve cutoff in these improved bins; in the ordinary bins use the exact $1/\varphi$ progression mean and remove its right unit restriction at power-small cost, since every right factor is at least $N^{.115}$. The divisor-weighted harmonic over moduli contributes at most $N^{o(1)}$; a right integer lost to a prime shared with the modulus costs a further $1/p$. The squarefree and coprimality splitting is the same as in the four-rank partition. Angular and radial boxes may be refined with fixed errors tending to zero; the factorable estimates give arbitrary logarithmic savings after log-fine subdivisions.

The base uses a lower bound $C_A>2.3111903$ on the total right angular coefficient. One directed check starts from the signed right rank-2 and rank-3 major integrals in the [slim criterion](fixed-even-slim-richert-criterion.md) before clipping. On the fixed range [.115,.291] evaluate each negative marking integral with left endpoints, as its integrand decreases there. The rank-3 unweighted positive integrand is $\log((1-u-.115)/.115)/(3u(1-u))$ on [.115,.770]. Use the log at the upper endpoint and bound the denominator by $3u_{\rm hi}(1-u_{\rm lo})$. A grid of 4096 cells per interval gives, at scale $10^{25}$, respectively the two marking uppers and the unweighted rank-3 lower
~~~text
3824606241527211643741549
7002349271686043584590441
13932356717509543240565280
~~~
To the last add a lower bound for $\log(.885/.115)$, subtract the first two and subtract an upper bound for $\log(.51/.49)$ for the near-square semiprime cut. Clipping away negative rank-three weights, including the small-pair cut, only increases this lower bound. The resulting lower integer is 23111903024606090909678660. These log bounds use the positive atanh series through degree 159 and an outward $10^{-20}$ upper tail.

$F_*$ is increasing on the levels used, so the improved correction has positive sign. Its right angular density is bounded below by $1/[b_{\rm hi}(1-b_{\rm hi})]$ per unit length. At scale $10^{24}$ directed replay gives
~~~text
F*(.4999) lower                644964627954400012633666
F*(.4999) upper                644964627954400012674007
.998 times extra angular gain 358760566729358439611337
~~~
For the last calculation use the atanh series through degree 159, a $10^{-20}$ outward upper tail, and floor each bin's contribution $.998(F_*(D)_{\rm lo}-F_*(D_0)_{\rm hi})1000/[(j+1)(999-j)]$. The decimal $C_A$ above times the base coefficient and .998, plus the extra angular gain, is a lower for the actual squarefree rank 2–8 mass up to fixed arbitrarily small sieve and angular approximation errors.

## 2. Upper for actual ranks 5–8 by fixing all but the largest prime

Write $k=dq$, with $q$ the largest literal prime and $d$ the product of the other distinct literal primes. Put $x=\log_N(N/d)$, $\eta=.0001$, $r=x/2-\eta$, $v=\min(.1149,r-\eta)$, and $R=\lfloor N^r\rfloor$. Drop the right weight and all its extra cuts except roughness at $Z=N^{.1149}$. Sieve $q$ to $R$ and $N-dq$ to $Z$ together. If $(d,N)>1$ there are no original points. Otherwise there are two distinct roots below $Z$ at primes off $N$, one at primes dividing $N$, and one above $Z$ (for the form $q$). No prime of $d$ is below $Z$. Thus Selberg's bound for this count has main at most $(N/d)/G(R)$, with $G(R)=\sum_{\ell\le R}\mu^2(\ell)\prod_{p\mid\ell}g(p)/(1-g(p))$ where $g(p)$ is the number of forbidden roots divided by $p$. Only primes to $R$ occur; when $R<Z$ the two-root rule applies throughout.

Here is a lower for $G(R)$ that retains the right roughness cutoff. Write $h(p)=g(p)/(1-g(p))=h_1(p)+h_2(p)$, with $h_1(p)=1/(p-1)$, $h_2(p)=0$ for $p\mid N$ or $p>Z$, and $h_2(p)=2/(p-2)-1/(p-1)$ at the other primes. Expand each squarefree label into two coprime colors and restrict the second color to $n_2\le N^v$. This is a lower bound since the weights are positive. The second color never uses primes beyond $Z$; for evaluating its summatory function we may extend $h_2$ by the same formula above $Z$. The coprime first-color sum to $R/n_2$ is
~~~math
 C_1\prod_{p\mid n_2}(1+h_1(p))^{-1}\log(R/n_2)
   +O((\log\log N)^C),
 \qquad C_1=\prod_p(1-1/p)(1+h_1(p)).
~~~
This follows by taking out the harmonic series from its squarefree Euler product. The absolutely summable correction and its logarithmic first moment are uniform up to powers of $\log\log N$: at exceptional primes of $Nn_2$, split at $L^2$ and use $\sum_{p\mid Nn_2}\log p/p\ll\log L$. Apply the same convolution estimate to the second color with prime weight $h_2(p)/(1+h_1(p))$ and use partial summation against $\log(R/n_2)$. This gives
~~~math
 G(R)\ \ge\ \mathfrak S(N)^{-1}L^2(rv-v^2/2)
                +O(L(\log\log N)^C).
~~~
The product constant is precisely $\prod_p(1-1/p)^2(1+h_1(p)+h_2(p))=\mathfrak S(N)^{-1}$ using the extension above $Z$. The outer bound on all restricted colors is polynomially far from zero, so the main term can be used uniformly.

For the interval floors, the optimal Selberg coefficients satisfy $|\lambda_\ell|\le\prod_{p\mid\ell}(1-g(p))^{-1}\le3^{\omega(\ell)}$. This follows by diagonalizing the quadratic form over squarefree divisors, or from $\lambda_\ell=\mu(\ell)h(\ell)G_\ell(R/\ell)/(g(\ell)G(R))$ with the coprime sum $G_\ell$. CRT gives at most $2^{\omega([\ell_1,\ell_2])}$ root classes. Hence the floor total per $d$ is $O(R^2 L^C)$, and after summing over $d$ it is bounded by $O(N^{1-2\eta}L^C\sum_{d\le N}1/d)=o(\mathcal H_N)$. No factor of the number of prime-label boxes is lost in this error.

The factor for the high-rank angular integral is $K(x)x$, where $K(x)=1/(rv-v^2/2)$. The $x$ cancels the free largest-prime $1/x$ from the usual rank-simplex density: the actual count for fixed $d$ is bounded by $K(x)\mathcal H_N/d$, with no radial saving taken. Using the exact $\log_N(N/d)$ instead of the radial prime exponent perturbs the boundary by $O(1/L)$, harmless on the fixed angular domain. Almost equal largest primes lie on an asymptotically negligible angular collar; every actual squarefree integer has a unique largest prime. Consequently the symmetric ordered-simplex normalization is $1/j!$ for rank $j$, with weight $K(\max_i x_i)\max_i x_i$. The exact formulas for $K(x)x$ are $8/(x-4\eta)$ when $v=x/2-2\eta$ and $2x/[.1149(x-2\eta-.1149)]$ when $v=.1149$. Both decrease with $x$ and agree where the two branches meet.

For a rational replay take $G=1000,Q=10^{24}$, enlarge each angle floor down to .119, and give lower index $i$ the upper reciprocal weight $\lceil Q/i\rceil$. For each maximal index $m$, enumerate its inclusion by taking the difference of the $j$-th powers of the polynomials allowing indices $\le m$ and $<m$. At a cell with lower index sum $G-t$, the slice factor is the Eulerian number $E(j-1,t-1)$. Weight by $\lceil Q K(m/G)(m/G)\rceil$; multiply the total by $G/[Q^j j!(j-1)!]$ and round up to obtain an integer at scale $Q$. This yields
~~~text
rank 5: 1085536047665198081279805
rank 6:   42732254393917840056758
rank 7:     241252702579200482109
rank 8:          3000237916108325
~~~
The sum is below $1.128510\mathcal H_N$.

## 3. Putting the inequalities together

Subtracting the actual high-rank upper from the actual rank 2–8 lower gives more than $0.717905\mathcal H_N$ before fixed approximation reserves. Choose the combined fixed sieve and angular accuracy below .001. This proves the stated $0.716$ lower with room for the limiting errors. The calculation neither assumes a prime-pair term is positive nor includes a prime in the final count. It does not prove the signed upper on the retained ranks and does not prove binary Goldbach.
