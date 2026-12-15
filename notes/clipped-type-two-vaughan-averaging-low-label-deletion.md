# Averaging Vaughan's cutoff deletes every fixed low-label layer of the signed block

Use the exact centered [rank-six Type II block](clipped-rank-six-centered-type-two-block.md), with its real six-prime source $`F`$, semiprime arm $`S`$, radial weight, normalization, and $`H=H_N`$. This is a **pointwise upper reduction for that block**, not an average over targets. It removes the positive part on rows with any fixed bounded number of small prime labels. It does not estimate the remaining positive part.

Put $`a=.027,\ V=N^{.029},\ L=\log N`$ and $`\eta=L^{-1/8}`$. Fix any integer $`K\ge2`$ and set $`j=K-1`$. In the Type II coefficient use the nonnegative average of Vaughan's cutoff $`U=N^u`$ over $`\eta\le u\le a`$, with probability density
$$
                    \frac{j(a-u)^{j-1}}{(a-\eta)^j}.
$$
The Type I and centered normalizations do not change. Indeed all opened short moduli still lie below $`N^{.496+o(1)}`$, and the two short-divisor main calculations are uniform for this entire range: in the inverse-zeta convolution one has $`\log U\ge L^{7/8}`$ and the residual series has the same subexponential absolute-moment bound. In particular the two main values remain the independent benchmark and zero respectively. Thus this real average only changes the coefficient of the same integer rows $`m=pdr,\ n=N-m`$ in the Type II remainder.

For $`d>1`$ write $`a_u(d)=(\mu_{>N^u}*1)(d)=-\sum_{e\mid d,\ e\le N^u}\mu(e)`$, and denote its averaged coefficient by $`\bar a_{\eta,j}(d)`$. All terms depending on $`u`$ are in this coefficient and those short-divisor terms already accounted for. The result is
$$
 \begin{split}
 [S,F]_\rho-I d(S)d(F)
 \ \le\ \frac1{2H}\sum_{\substack{\text{same real Type II rows}\\
                    \omega_{\le N^a}(d)>K}}
   (\bar a_{\eta,j}(d))_+\,\Lambda(r)
   \frac{2\log p}{\log(pdr)\log(dr)}
     \rho(pdr/N)\rho(1-pdr/N)F(N-pdr)+o_K(1).
 \end{split} \tag{1}
$$
Here $`\omega_{\le N^a}(d)`$ counts **distinct** prime divisors, and the error tends to zero for any fixed $`K`$. Equation (1) is an upper bound; the low-label signed contribution has not been asserted to be zero.

## Algebraic sign on a fixed low-label layer

It is useful to compare with the coefficient of the formally complete average from zero to $`a`$. This comparison is only for the coefficient, not for the short-divisor asymptotic. Let $`x_i=\log_N p_i`$ be the angles of the distinct primes of $`d`$ at most $`N^a`$. Integrating the cutoff of each squarefree subset gives the exact complete-average value
$$
       -a^{-j}\sum_{J}(-1)^{|J|}
                   \left(a-\sum_{i\in J}x_i\right)_+^j .
$$
For at most $`j+1=K`$ such primes the alternating finite difference inside the minus sign is nonnegative: the truncated power has derivatives of the appropriate alternating sign through order $`j`$, and at order $`j+1`$ the signed derivative is a nonnegative point mass. Equivalently integrate the signed derivative over the product of the increments, using a smooth approximation if a wall is met. The case of no labels has coefficient minus one. On these layers, truncating from zero to $`\eta`$ and renormalizing changes the coefficient by $`O_K(\eta)`$: the omitted probability is $`1-(1-\eta/a)^j=O_K(\eta)`$, and $`|a_u(d)|\le2^K`$ throughout. This is a uniform leakage bound, including rows whose small angles all exceed $`\eta`$.

## Actual Goldbach-scale cost of that leakage

One may discard proper prime powers $`r>V`$ with a power-saving error: their reciprocal sum is a negative power of $`N`$, and all other representation multiplicities and coefficients cost at most $`N^{o(1)}`$. Let $`h`$ be the full small-prime-power part of $`d`$ (primes $`\le N^a`$) and write $`d=hk`$, so $`\ell=kr`$ is $`N^a`$-rough since $`r>V`$ is prime. For each fixed $`p,h`$, the measured row is $`m=ph\ell`$. The number of choices of the prime $`r`$ in a given $`\ell`$ is bounded by $`1/.029`$. Also $`\ell>N^{.029}`$, so the length available to $`\ell`$ is at least $`N^{.029}`$ whenever that class contributes.

Both $`\ell`$ and the actual opposite hard-box source $`N-ph\ell`$ avoid every prime through the much shorter cutoff $`N^{.004}`$. Use the ordinary two-root Selberg upper square in $`\ell`$ with root legs $`\le N^{.004}`$. At primes dividing $`ph`$ one root is absent, but $`p`$ is large and $`h`$ has at most $`K`$ distinct primes, so the local-factor loss is at most a constant depending on $`K`$. At primes dividing $`N`$ the two roots coincide; the unit hypothesis handles their sharing with $`ph`$. The quadratic rounding cost is $`N^{.008+o(1)}`$ per interval, absorbed in its upper cost uniformly since its full available length is at least $`N^{.029}`$. Thus the upper cost per $`p,h`$ is $`O_K(H/(ph))`$. The factor $`\Lambda(r)/\log(dr)`$ is bounded on the retained prime rows, and the other radial and logarithmic factors are bounded as well.

The true absolute mass of these low-label layers is therefore $`O_K(H(1+\log L)^K)`$: the prime marks $`p`$ have bounded reciprocal sum in their fixed angular band, and the reciprocal sum over $`h`$ is at most a constant times $`(1+\sum_{l\le N^a,\ l\ {\rm prime}}1/(l-1))^K`$ including arbitrary repeated prime powers. Multiplying by the leakage $`O_K(L^{-1/8})`$ gives $`o_K(H)`$. Nonnegativity of all other factors now proves (1).

The proof does **not** allow $`K`$ to grow with $`N`$ without new estimates. It also cannot be proved by literally averaging the entire Vaughan identity from $`u=0`$ and carrying over the old Type I constant: the weighted inverse-zeta first moment at that endpoint contributes a nonzero main term. The remaining many-label part of the upper bound in (1) is unresolved; in particular there is no conclusion here that the full centered block is nonpositive or that Goldbach holds.

## A growing cutoff is possible, but only below the typical scale

There is a stronger version of (1) with a growing cutoff. For **every fixed** $`0<c<1`$ one may take $`K=\lfloor c\log L\rfloor`$, changing the lower integration endpoint to $`\eta=L^{-b}`$ for a suitable fixed $`b<1`$. This uses a sharper leakage count, rather than inserting growing $`K`$ into the preceding fixed-parameter $`O_K`$ estimates.

The complete-average sign is still pointwise for all $`k\le K`$, now with polynomial degree $`j=K-1`$. Let $`m_\eta=1-(1-\eta/a)^j`$ be the omitted probability. If the complete coefficient is nonpositive, the truncated coefficient from above is at most
$$
 \frac{m_\eta}{1-m_\eta}\sup_{u\le\eta}|a_u(d)|
 \ll j\eta\;2^{\omega_{\le N^\eta}(d)}.
$$
Here one counts **only** the primes no larger than $`N^\eta`$, since no other divisor term enters $`a_u`$ on the omitted segment. This can be substantially smaller than $`2^k`$.

The two-root integer upper sieve used for (1) can be taken uniform in $`h`$ with price $`O(H\log L/(ph))`$. In fact the local factors of primes of $`h`$ at which one root disappears cost at most a constant times $`\prod_{l\mid h,l>2}(l-1)/(l-2)\ll\log L`$ for $`h\le N`$. Split the product at $`L`$: the lower part follows from Mertens, the upper part has bounded reciprocal-prime mass by $`\sum_{l\mid h}\log l\le L`$. The elementary Selberg denominator asymptotic is uniform with this enlarged unit adjustment by the same absolute Euler log-moment argument as for a binary singular series. The available interval length and the rounding error remain, respectively, at least $`N^{.029}`$ and at most $`N^{.008+o(1)}`$. Prime-power exceptions in $`r`$ still cost a fixed power, even against the divisor bound for the averaged coefficient.

Including all the prime powers of $`h`$, its weighted reciprocal sum on exactly $`k`$ distinct labels is at most $`W^k/k!`$, where
$$
 W=\sum_{l\le N^a,\ l\ {\rm prime}}\frac{1+1_{l\le N^\eta}}{l-1}
        =(2-b)\log L+O(1).
$$
Therefore the positive leakage relative to $`H`$ is at most
$$
      O(j\eta\log L)\sum_{k\le c\log L}\frac{W^k}{k!}
          = L^{-b+c\log(e(2-b)/c)+o(1)} .
$$
For every fixed $`c<1`$ choose $`b<1`$ sufficiently close to one to make the exponent negative, since $`c(1-\log c)<1`$. The normalized averaging weight has total mass one, so a growing degree does not amplify the Type I errors. Those errors are still uniformly log-saving for $`u\ge\eta`$: $`\log(N^\eta)=L^{1-b}`$ is a positive power of $`L`$, and in the residual Euler convolution one can take a fixed absolute moment of order less than $`1-b`$ to make its tail exponentially small. The compact product BV bound is unchanged.

Consequently one can delete up to $`\lfloor c\log\log N\rfloor`$ true small labels for any fixed $`c<1`$. This reaches any fixed fraction below the logarithmic label scale; it still leaves the dense part near or above that scale. No control at $`c=1`$ or sign of the complete centered block follows from this argument.
