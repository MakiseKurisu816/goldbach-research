# A bounded-angular-mass composite probe for the first signed shell

Research checkpoint. In the normalization of the [signed-shell paper](../papers/signed-shells-beyond-half/paper.tex), retain $`Y_1=S_1-P`$ and $`g=[P,P]`$. The proof below uses its ordinary linear sieve, CRT calibration and level of distribution; it does not claim an independent upper bound for the new probe.

Let $`\ell=.4987`$, $`a=\ell/2`$, and fix $`1/3<\beta<\ell`$. Write $`Z_t(n)=1_{P^-(n)>N^t}`$. Let $`L_a`$ be the paper's small-prime Bonferroni times lower Rosser weight at cutoff $`N^a`$ and level $`N^\ell`$, with the same lower-weight correction as in its construction. For primes $`N^a<r\le N^\beta`$, let $`U_r`$ be the corresponding upper sieve on the cofactor, of level $`N^\ell/r`$ and cutoff $`(N^\ell/r)^{1/2}<r`$. Set
$$
R=L_a-\sum_{\substack{r\mid n\\N^a<r\le N^\beta}}U_r(n/r),
\qquad E_\beta=Z_\beta-R .
$$
Buchstab's identity writes $`E_\beta`$ as $`Z_a-L_a`$ plus the sum over the same $`r`$ of $`U_r(n/r)-1_{P^-(n/r)\ge r}`$. These are nonnegative by the pointwise sieve inequalities. For central primes and semiprimes the errors vanish: a single factor at or below $`N^a`$ is canceled exactly by the lower weight, and any $`r\le N^\beta`$ on a semiprime is the smaller factor, with the other factor above $`r`$. Thus $`E_\beta`$ is supported on composite rows of multiplicity rank at least three. A prime-square row has both factors above all the cutoffs for large $`N`$.

The expanded divisor weights of $`R`$ have coefficients bounded by one. A modulus from the $`U_r`$ part has $`r`$ as its unique largest prime factor, so these moduli neither overlap those of $`L_a`$ nor receive two distinct $`r`$'s. Their total length is $`N^{\ell+o(1)}`$. With the principal-value normalization of the signed-shell paper, the ordinary $`s=2`$ sieve gives $`\mathcal P(L_a)=o(1)`$ and the tagged upper mean $`(2/(\ell-\log_N r)+o(1))/(r-1)`$, uniformly in this fixed range for $`r\nmid N`$. Hence
$$
\mathcal P(R)=-2\int_a^\beta\frac{dx}{x(\ell-x)}+o(1)
=-\frac{2}{\ell}\log\frac{\beta}{\ell-\beta}+o(1).
$$
Bombieri–Vinogradov gives $`[P,R]=\mathcal P(R)+o(1)`$. The paper's CRT calculation gives $`[S_1,R]=\mathcal P(R)+o(1)`$: the sum of support exponents is below one, small-prime Bonferroni tails decay faster than any log power, and the large-prime overlaps cost $`O(L^C/\exp\sqrt L)`$ for $`L=\log N`$. The bounded principal value absorbs the radial normalization error. Thus $`[Y_1,R]=o(1)`$.

Write $`C_\beta`$ for the product of two distinct primes above $`N^\beta`$, and $`c_\beta=\log((1-\beta)/\beta)`$. Ordinary product Bombieri–Vinogradov at the first shell's levels gives $`[S_1,C_\beta]=c_\beta+o(1)`$. The ordinary dimension-one upper sieve gives $`[P,C_\beta]\le 4c_\beta+o(1)`$. Since $`Z_\beta=P+C_\beta`$ up to the negligible prime-square rows, this yields
$$
[Y_1,E_\beta]\ge 1-g-3c_\beta-o(1).
$$
At $`\beta=.498`$ this is $`0.97599987-g-o(1)`$. In ordinary one-arm angular normalization the mass of the probe is $`1+c_\beta+(2/\ell)\log(\beta/(\ell-\beta))`$ (about $`19.607586`$ at $`\beta=.4939`$).

A separate arithmetic upper bound strictly below $`0.97599987`$ at $`\beta=.498`$ would exclude $`g=0`$ for sufficiently large even targets. We do not establish that upper bound here. The statement is for $`Y_1`$; no extension to the second signed shell is used.
