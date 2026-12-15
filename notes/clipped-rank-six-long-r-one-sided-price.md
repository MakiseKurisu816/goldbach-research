# A one-sided BV price for the long-r remainder on the rank-six box

GPT and ZL

Use the normalization $2H_N=\mathfrak S(N)N/(\log N)^2$ and the radial weight of the [centered rank-six reduction](clipped-rank-six-centered-type-two-block.md); write $I=\int_0^1\rho(v)\rho(1-v)\,dv$. Fix an angular source weight or a fixed angular subset $F_C$ of the original hard box, with boundary of angular measure zero. For a fixed mark interval $J\subset(.42,.44)$ the actual bracket satisfies
$$
 \limsup [S_J,F_C]_\rho
 \le I\,d(F_C)\int_J\frac{4\,dt}{.5-t}.
$$
Here the source weighting in an indicator subset is understood to be nonnegative, and $d$ is its one-arm angular mass. Subtracting the [centered reduction's](clipped-rank-six-centered-type-two-block.md) reference gives the centered coefficient
$$
 \int_J\left(\frac4{.5-t}-\frac2{1-t}\right)dt .
$$
On source charts and weights covered by the [square-root bridge](clipped-type-two-bridge-across-square-root.md), the short part of the same moving-cutoff decomposition is $o(1)$, so this is an upper price on its actual long-$r$ remainder. This last identification uses the bridge on those charts, not on arbitrary rough angular weights. For the full mark interval the coefficient is $4\log(4/3)-2\log(.58/.56)<1.080546$. It is positive, not an exclusion of the positive sign.

## Sieve the actual complementary prime

Fix the true smaller semiprime factor $p=N^t$. On the source integer $n$, sieve the real cofactor $q=(N-n)/p$ using the [Selberg upper square](https://emis.de/ft/45072) supported on divisors at most $Z_p=N^{(.5-t-\sigma)/2}$ with fixed small $\sigma>0$. An actual prime $q$ on the radial support is larger than $Z_p$. Opening the square produces actual progressions $n\equiv N\pmod{p[d_1,d_2]}$ with modulus at most $N^{.5-\sigma}$. The actual mark $p$ is the uniquely separated large prime in the modulus; descriptions of the small lcm cost only a divisor bound. Source factors exceed the sieve primes and differ from $p$. Apply the ordinary compact prime-product Bombieri–Vinogradov estimate with logarithmic savings, as in the below-root part of the bridge, and use partial summation for the radial factor. For fixed angular indicator sets, first use finite interior and exterior rectangles. The sieve majorant is nonnegative, so exterior approximation gives the displayed upper bound by convergence of the reference angular masses.

The local density for the reduced principal mean is $g(\ell)=1/(\ell-1)$ for $\ell\nmid N$ and zero otherwise; omit the primes of $N$ on the unit support. With the usual multiplicative $h=g/(1-g)$ on squarefree divisors, the square's minimized coefficient is $1/G_N(Z_p)$, where
$$
 G_N(Z)=\sum_{d\le Z}\mu^2(d)h(d)
       =\frac{\log Z}{\mathfrak S(N)}+O((\log\log N)^C).
$$
To see uniformity, factor the series as $\zeta(1+s)A_N(s)$. The local factors at zero give $A_N(0)=\prod_\ell(1-1/\ell)(1+h(\ell))=1/\mathfrak S(N)$. At primes off $N$ the residual coefficients have summable fixed logarithmic moments, and at primes of $N$ split at $(\log N)^2$ to obtain a fixed power of $\log\log N$ for the corresponding absolute moments. Then convolve with the harmonic sum. The Selberg coefficients are bounded by one, so the discrepancy aggregation is divisor-bounded.

Prime-product summation gives source mass $I\,d(F_C)N/\log N+o(N/\log N)$. The factor $1/\varphi(p)$ from the progression, the actual semiprime weight $2t+O(1/\log N)$, and reciprocal prime summation give the displayed coefficient $4/(.5-t-\sigma)$. The factor $\mathfrak S(N)$ cancels against the bracket normalization. Take $N\to\infty$ first and then $\sigma\downarrow0$.

## An explicit five-angle core price

In the [projected-angle core](clipped-six-prime-projected-angle-cap.md) put $a_i=\log_N A_i$. The map from the five small angles to the five $a_i$ has matrix $\mathbf{1}\mathbf{1}^{T}-I_5$, of determinant $4$. On the core $|a_i-.5|\le\varepsilon+o(1)$, so the full angular volume is at most $8\varepsilon^5+o(1)$. The five small angles are at least $.125-7\varepsilon/4-o(1)$ and the large angle at least $.375-5\varepsilon/4-o(1)$. Hence
$$
 d(F_\varepsilon)\le
 \frac{8\varepsilon^5}{120(.125-7\varepsilon/4)^5(.375-5\varepsilon/4)} .
$$
The factor $120$ corrects for ordering the five small primes. At $\varepsilon=10^{-5}$ the actual pair upper price in the .43-clipped square, including both orientations, is below $5.770\cdot10^{-22}I$; the corresponding **centered** upper price is below $5.418\cdot10^{-22}I$. These alternatives are not added. For comparison $d(F)\le\log(.1252/.1248)^5/(120\cdot.374)<7.477\cdot10^{-15}$ for the entire original box, yielding a centered upper price below $8.079\cdot10^{-15}I$ before the clipping factor.

This improves the price of this specific remainder, not a sign theorem or an additive credit to the distinct rough-pair comparison.
