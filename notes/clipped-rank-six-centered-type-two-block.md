# A concrete signed Type II block left by negative clipping

This identifies the remaining arithmetic task on one genuine semiprime × six-prime block of the [clipped direct Goldbach criterion](direct-goldbach-high-rank-negative-clipping.md). It is not a bound on the sign of that block. The elementary decomposition uses Vaughan's identity; estimating its two short-divisor main terms uses ordinary compact product Bombieri–Vinogradov and the classical zeta zero-free region. No GRH or independent model assertion is needed for the reduction.

Use the full reflected sum divided by $`2H_N`$, with radial weight $`\rho(m/N)\rho(n/N)`$ for a fixed symmetric nonnegative smooth compact cutoff $`\rho`$, and write $`I=\int\rho^2`$. Let $`F`$ be the squarefree rank-six indicator with five small angles $`x_i\in(.1248,.1252)`$ and $`w=1-\sum x_i`$ the largest angle. On the other arm use $`S=E_2\,1_{.42<t_1<.44}`$. Either convention for angles (base of the argument or base $`N`$) gives the formula below, by starting with compact box interiors and exhausting the angular interval. All unit and central restrictions of the preceding notes apply.

## This block is not removed by clipping or by ordinary group rearrangement

With $`\beta=1/2-w`$, the [rank-six negative formula](direct-goldbach-high-rank-negative-clipping.md#rank-six-has-exactly-one-negative-sorted-vertex) gives
$$
   -E=4\left(\beta-\sum_{i=1}^5(\beta-x_i)_+\right)> .48
$$
on this open box. Indeed $`\beta>.124`$ and each deficit is less than $`.0008`$. Thus the first clipped weight at cap $`.43`$ has value **minus .43 on the entire block**. This is not just a contribution of the clipped-off excess.

Here is a scoped distribution obstruction. Try the existing three-group [Lichtman 5.2 walls](https://arxiv.org/pdf/2309.08522#page=20), as used in the [subproduct anchor](richert-complete-semiprime-packet-removal.md#actual-subproduct-choices), choosing the short source as a proper subproduct of the original, unsplit six primes. The marked small semiprime factor $`p`$ at angle $`t\in(.42,.44)`$ is a genuine prime, so a group must contain it whole. If it is in group two, the wall containing $`7/32+5t`$ fails. If it is in group three, $`2s+2t>1`$ for any such short source angle $`s\ge .1248`$. In group one we require $`s>t`$. Subproducts of at most three small primes and the largest prime alone are too small; every remaining proper subproduct larger than $`t`$ has angle at least $`.4992`$. Then $`A<s`$ and $`2s+B+2C<1`$ force the total level $`A+B+C<1-s\le.5008`$. Thus **with this specific choice of unsplit source slots**, even level .501 cannot price this block. This is not a barrier to other decompositions or estimating its sign by a different method.

## The centered quantity is exactly a signed Type II sum

Write the measured semiprime as $`m=pq`$ where $`p`$ is its smaller genuine prime, and keep $`p`$ in the indicated band. Replacing $`1_{\rm prime}(q)`$ by $`\Lambda(q)/\log q`$ introduces a power-saving error (the higher powers contribute at most $`N^{.72+o(1)}`$ unweighted tuples). Set $`U=N^{.027}`$, $`V=N^{.029}`$. Vaughan's identity in the range $`q>V`$ writes
$$
 \Lambda(q)=
  (\mu_{\le U}*\log)(q)
 -(\mu_{\le U}*\Lambda_{\le V}*1)(q)
 +((\mu_{>U}*1)*\Lambda_{>V})(q).
$$
In the first two terms the actual reflected moduli are $`pd`$ and $`pd\ell`$, of size at most $`N^{.467+o(1)}`$ and $`N^{.496+o(1)}`$ respectively. Apply compact product BV to the true six-factor source, with divisor-bounded coefficient aggregation and partial summation in the radial logarithmic factors. The errors are $`o(H_N)`$ for fixed angular boxes. Moduli sharing a prime with $`N`$ have empty classes on the unit support. The principal values below use the actual compact source mass given by one-variable prime-product PNT, not a positive statement about the remaining term.

For the first main term, write $`L_q=\log(m/p)`$. After removing the harmless prime mark from the divisor coefficients, the inner principal divisor sum is
$$
 \sum_{\substack{d\le U\\(d,N)=1}}
           \frac{\mu(d)}{\varphi(d)}
          \left(1-\frac{\log d}{L_q}\right)
      =\frac{\mathfrak S(N)}{L_q}+o(L^{-A})
$$
for any fixed $`A`$. To verify the uniform calculation, factor the Dirichlet series of $`\mu(d)1_{(d,N)=1}/\varphi(d)`$ as
$`\zeta(1+z)^{-1}G_N(z)`$. Outside $`N`$, its residual local coefficients have absolute log moments bounded by a convergent prime sum; at primes dividing $`N`$ the residual local factor is $`(1-p^{-1-z})^{-1}`$. All fixed absolute log moments are $`(\log L)^{O(1)}`$ uniformly by splitting the divisors of $`N`$ at $`L`$. Its value at zero is $`G_N(0)=\mathfrak S(N)`$. Convolve with the classical log-saving sums for $`\mu(k)/k`$ and $`\mu(k)\log k/k`$, splitting the residual index at $`\sqrt U`$ and using an arbitrarily high log moment for the tail. The resulting main values are zero and $`-\mathfrak S(N)`$. The prime $`p`$ is bigger than $`UV`$ so it does not divide any divisor in these short sums.

The second principal value is negligible. After $`r=\ell^j`$ is fixed, the divisor sum involving $`\mu(d)/\varphi(d\ell^j)`$ equals the ordinary independent factor times the unit Möbius sum, except for a correction factor $`1-1/\ell`$ if $`\ell\mid d`$. The independent part is log-saving by the preceding uniform sum. The correction can be split at $`\ell=\sqrt U`$: below this point use the same inverse-zeta estimate with the shortened divisor range $`U/\ell`$ and mask $`N\ell`$; above it use the crude $`O(L)`$ bound and the summable weights $`O(\log\ell/\ell^3)`$ after summing the prime powers. Thus neither part creates a second main term.

The first principal term, multiplied by $`2\log p/\log m`$ and summed over the true prime marks, is exactly $`I\,d(F)d(S)+o(1)`$ after normalization. Indeed $`L_q=(1-t+o(1))L`$ on the radial window, and prime reciprocal summation gives angular mass $`\int_{.42}^{.44}2\,dt/(1-t)`$ for $`S`$. Consequently the residual **centered** signed block is
$$
 \begin{split}
 [S,F]_\rho-I\,d(S)d(F)=\frac1{2H_N}
       \sum_{\substack{p,d,r\\p\ {\rm prime},\ .42<\nu p<.44\\
                       d>U,\ r>V}}
       &(\mu_{>U}*1)(d)\Lambda(r)
       \frac{2\log p}{\log(pdr)\log(dr)}\\[-2pt]
       &{}\times \rho(pdr/N)\rho(1-pdr/N)F(N-pdr)+o(1),
 \end{split}
$$
with the original unit condition. The two long variables are genuine arithmetic variables, not constants. Controlling the **upper sign** of this remaining Type II block would control the centered adverse semiprime × six-prime contribution on this box. No such estimate is proved here. In particular the reduction is not a numerical improvement of the full clipped Goldbach criterion.

There is an additional exact sign filter on this last expression. For $`d>U>1`$ its coefficient is
$$
                         (\mu_{>U}*1)(d)=-\sum_{e\mid d,\ e\le U}\mu(e).
$$
It is minus one if $`d`$ has no prime divisor at most $`U`$, and zero if it has exactly one distinct such prime, however many larger primes it has. More generally it is zero if the nonempty product of all distinct prime divisors at most $`U`$ lies below or at $`U`$. With exactly two such primes, it is plus one precisely when their product exceeds $`U`$. Thus the positive part relevant for an upper bound is supported on at least two actual small factors whose squarefree product exceeds $`U`$; other signs may still cancel it. Dropping all negative contributions would be an upper bound but not a sharp evaluation of the needed sign.
