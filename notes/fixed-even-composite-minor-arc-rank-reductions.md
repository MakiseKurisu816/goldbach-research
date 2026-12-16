# Rank reductions for a fixed-even Goldbach minor-arc target

GPT and ZL · December 16, 2026 · Research note

Fix the same even target $N$ throughout. Put $L=\log N$ and $\mathcal H_N=\mathfrak S(N)N/L^2$. The prime input and reflected input are in $[.001N,.999N]$, with the same omitted divisors and squarefree convention as the [composite-only phase criterion](fixed-even-goldbach-fourth-root-phase-criterion.md). The minor arcs are the complement of its polylogarithmic major arcs (with the major-arc cutoff taken sufficiently large and fixed). **These are reductions; neither remaining low-rank estimate is proved.**

* For the original fourth-root statistic with roughness exponent $.105$, the actual ranks 5–9 contribute less than $.094\mathcal H_N$ to its signed minor-arc upper bound. Thus a uniform upper bound of $.566\mathcal H_N$ on just ranks 2–4 suffices for the previously stated criterion.
* Alternatively, a different weight needs a minor-arc bound **only on actual squarefree semiprimes and three-prime products**. The sufficient upper allowance is $.40\mathcal H_N$. All higher ranks can be discarded pointwise in this version, and the arithmetic lower baseline uses ordinary Bombieri–Vinogradov.

## 1. Genuine high-rank upper bound for the fourth-root statistic

Write $x_i=\log p_i/\log N$ and denote the rank by $k$. On the angular simplex the original affine weight satisfies
~~~math
 -W=(k-5)+\sum_i(4x_i-1)_+ .
~~~
For $k=5$ the fourth-root phase $H$ is $-1$ whether or not a prime exceeds $\sqrt N$. For $k\ge6$ no prime exceeds $\sqrt N$ (the other five already have total exponent at least $.525$). Therefore the coefficients are nonnegative on ranks $5,6,9$ and nonpositive on ranks $7,8$, including on the actual radial support. The corresponding absolute angular masses $A_k$, with the ordered-density normalization $1/(k!\prod x_i)$, have the following upper enclosures at scale $10^{24}$:
~~~text
5  28203122136635810925809
6   5449257489598958407344
7    191058990691146753835
8       738831797932799515
9             9324896496896
~~~
Replay: on bins $[i/1000,(i+1)/1000]$, $i\ge105$, put $U_i=\lceil 10^{24}\cdot1000/i\rceil$ and $V_i=\max(0,4\cdot10^{24}-\lfloor10^{24}\cdot1000/(i+1)\rfloor)$. Use outward upper convolutions (round up after dividing by scale) for $(k-5)U^{*k}+kV*U^{*(k-1)}$. Sum the coefficient at index $1000-m$ times the Eulerian number $\langle k-1,m-1\rangle$ for $1\le m<k$ and divide upward by $k!(k-1)!1000^{k-1}$, as in the phase note.

We use a level $.53$ upper sieve for the actual complementary prime on each positive box. To see that the required factorization is available, for every angular point of rank $k\ge5$ choose a subset of at most three exponents with sum $\beta\in[.30,.46]$. A single coordinate in this interval suffices. If some coordinate exceeds $.46$, the three smallest among the other at least four have sum in $[.315,.405]$. Otherwise, in the absence of a coordinate in the interval, all are below $.30$. Their two smallest have sum at most $.4$, so use them if their sum is at least $.30$. If not, the smallest is below $.15$, and its sum with the largest works if it is at least $.30$. If this also fails, the largest is below $.195$; use the two largest if their sum is at least $.30$, otherwise use the three smallest, whose sum then lies in $[.315,.45]$. A sufficiently fine fixed angular mesh keeps these choices within all power margins below.

In each box group the chosen literal prime factors into the first sequence and the other factors into the second sequence. These are actual convolution sequences; multiplicity is bounded by a constant. The first satisfies Siegel–Walfisz: condition on all but one literal prime in the product, invert the unit product in the progression, and apply prime Siegel–Walfisz in the remaining literal prime interval. Auxiliary prime exclusions or truncations at the ends of a product interval preserve this estimate. Each constituent exceeds a fixed power of $N$. Dyadic localization and finite angular and radial box covers, followed by shrinking the covers after the estimates, preserve the weighted main coefficient. Apply [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) with modulus cap exponents $q_1=\beta-.001,\ q_2=.531-\beta,\ q_3=0$ and moving residue $N$. The second test has exponent $\beta+.531\le.991$; the third has exponent $7/32+2.65-3\beta+.004\le1.97275$, and the fourth is smaller than $1.79$. All margins persist on the fixed fine boxes. Iwaniec's upper linear-sieve remainder factorizes into the two signed modulus factors; use the same squarefree/common-divisor separation and unit-center restoration as in the [balanced-row switched estimate](fixed-target-balanced-row-conditional-dispersion.md). This is an estimate at the actual residue $N$, not an average over targets.

For each positive rank the exact prime restriction consequently has upper coefficient $.998(2/.53)A_k+o(1)$. Its actual major-arc main term is $.998 A_k$ up to an arbitrarily small normalized arc truncation error. For each negative rank the full sum is nonpositive and its minor-arc upper is at most $.998 A_k$ up to that error. Summing and using the directed upper masses, the normalized minor upper before the width factor is less than
~~~math
       (2/.53-1)(A_5+A_6+A_9)+A_7+A_8<.093530 .
~~~
The width and truncation errors allow the stated $.094$ bound. This is an upper bound for genuine high-rank terms only, not for the full minor sum.

## 2. A two-rank-only alternative by Richert weighting

Use roughness $a=.089$, sieve level exponent $d=.4999$ and marking exponent $b=.3945$. On the same genuine prime input $k$ and reflected squarefree rough values $m=N-k$ use
~~~math
 w(m)=1-\frac{1}{4-1/b}\sum_{p\mid m}(1-\log p/(bL))_+ .
~~~
It equals 1 on prime reflections. If the rank is at least four, the sum in its numerator is at least $4-\log m/(bL)\ge4-1/b$, so $w(m)\le0$. Hence if $C_{2,3}$ denotes the signed sum of $w$ on **only** the actual ranks 2 and 3, the central prime-pair count is at least $T_w-C_{2,3}-O(1)$, where $T_w$ is the genuine weighted sum over all ranks including primes. There is no fourth-root phase or balanced-semiprime exception in this argument.

The ordinary lower sieve for the first term and the marked upper sieve for each negative summand give a lower coefficient before the central width of
~~~math
 B_w=\frac2d\left(\log(d/a-1)+\int_0^{d/a-4}\frac{C(t)}{3+t}\,dt\right)
    -2\int_a^b \frac{(b-u)(1+C((d-u)/a-3))}{(4b-1)u(d-u)}\,du,
 \qquad C(t)=\int_0^{\max(t,0)}\frac{\log(1+x)}{2+x}\,dx .
~~~
Use the actual marked prime $p$ with residual level $N^d/p$. If the residual upper sieve parameter falls below 2, lower the sifting cutoff to the square root of the residual level; this remains an upper bound and leaves the linear branch's main coefficient $2/\log(N^d/p)$ unchanged. All moduli, with the literal marker included, are at most $N^{.4999}$, so ordinary Bombieri–Vinogradov applies uniformly in the moving reduced residue $N\bmod q$. Squareful survivors and omitting primes dividing $N$ have negligible total error as in the phase note.

The signed rank 2 and 3 angular coefficients are
~~~math
 \begin{aligned}
 C_2&=\log((1-a)/a)-\int_a^b\!\frac{b-x}{(4b-1)x(1-x)}\,dx,\\
 C_3&=\int_a^{1-2a}\!\frac{\ell(x)}{3x(1-x)}\,dx
             -\int_a^b\!\frac{(b-x)\ell(x)}{(4b-1)x(1-x)}\,dx,
       \qquad \ell(x)=\log((1-x-a)/a).
 \end{aligned}
~~~
For the triple, integrate out the last two angular coordinates; there are three identical choices for the marked coordinate and the ordered density has factor $1/6$. These formulas are signed integrals, not absolute majorants. The product major-arc argument in the phase note applies with this finite-rank weight and gives $.998(C_2+C_3)\mathcal H_N$ up to arbitrarily small normalized arc truncation error.

Here are exact directed replay values at scale $10^{18}$:
~~~text
unmarked lower  6306461002575039211
marked upper    3421830886465772726
B_w lower       2884630116109266485
C_2 upper       1737682021943837017
C_3 upper        739887028653589886
gap lower        407061065511839582
~~~
To reproduce, use the grid with $8192$ subdivisions in each interval of integration and the $C(t)$ lower/upper prefix-sum procedure of the phase note on $[0,2]$. Use the odd terms through degree 239 for logarithms, bounding the omitted tail by $100/10^{18}$ after outward rounding; here all atanh arguments are below $.84$. For the lower sieve integral use left endpoints as before. For the upper marked integral use the left endpoint for the numerator and the smaller of the two endpoint values of $u(d-u)$. For $C_3$'s first integral likewise use the left log and the smaller endpoint denominator. In the angular subtractions use the right endpoint for numerator and denominator: the numerator is decreasing on $[a,b]$ and the denominator increasing there. Apply outward rounding at each term, then multiply by the mesh length and round outward again.

Thus $.998(B_w-C_2-C_3)>.406$; a uniform upper bound $.40\mathcal H_N$ on the **real, signed minor-arc convolution of the actual first-arm primes with these two composite ranks** gives a positive proportion of the normalizing main term in genuine Goldbach representations for every sufficiently large even target. Neither remaining term contains a prime-pair summand. No bound at this level has been obtained on this two-rank convolution, and the initial finite interval would still need coverage.

### Optional removal of the near-square semiprimes

In the two-rank test, the rank-two part with smaller exponent $u\in[.49,.5]$ has weight exactly 1. Its angular mass is $\log(.51/.49)$. [Liu–Park–Song's product-of-primes Bombieri–Vinogradov theorem](https://people.math.harvard.edu/~pspark/boundedgaps.pdf#page=9) on the literal two-prime boxes, followed by an ordinary upper sieve for the actual complementary prime at level exponent $.4999$, bounds its full coefficient by $.998(2/.4999)\log(.51/.49)+o(1)$. The major coefficient of this same sector is $.998\log(.51/.49)$ with the usual arbitrarily small truncation error. Thus its signed minor contribution is less than $.120\,\mathcal H_N$. In place of the $.40$ bound above, it suffices to prove $.280\,\mathcal H_N$ for actual rank 3 together with actual rank 2 whose smaller prime is below $N^{.49}$. The removed terms are actual semiprimes; this does not use a parity model or an average over even targets.

### Positive inputs and the two actual product channels

The same numerical allowances hold with the low-rank weight replaced by $w_+(m)=\max(w(m),0)$. Rank 2 has positive weight. A negative rank 3 on the angular simplex requires exactly two marked coordinates with sum $s<1-2b=.211$ and one large coordinate above $.789$. Its total absolute angular coefficient is
~~~math
 \int_{2a}^{1-2b}
       \frac{1-2b-s}{4b-1}
       \frac{\log((s-a)/a)}{s(1-s)}\,ds
       <.0022 .
~~~
The bound follows from $\log((s-a)/a)\le\log(.122/.089)$ and $s(1-s)\ge .178(1-.178)$. The exact radial slice changes this boundary by $O(1/L)$. Replacing $w$ by $w_+$ only increases the actual upper count and raises its normalized major coefficient by less than $.0022$ up to the vanishing and truncation errors. There is still room for the stated $.40$ allowance (or $.280$ after the near-square deletion), since the directed initial gap times $.998$ exceeds $.406$.

After that near-square deletion the surviving rank 2 has a unique prime above $\sqrt N$ for large $N$. Combine it with the rank-three terms having a prime $q>\sqrt N$: write $m=qv$, where $v$ is a genuine prime or a squarefree product of two genuine primes and $v<\sqrt N$. The weight depends only on the prime factors of $v$, because $q>N^b$. This is one joint prime/product input with the same central restriction. The other channel consists only of true triples with largest literal prime $q\le\sqrt N$ and the product of the two smaller primes as cofactor, of size at least $.001\sqrt N$. No prime-pair summand appears in either channel. Applying separate absolute bounds to the two Fourier norms is not expected to reach the required signed scale: already the actual semiprime input has a positive-measure angular box, so its squared Fourier $L^2$ norm is of order $N/L$ (as for the actual prime input); the polylogarithmic major arcs occupy only $O(N\log L/L^2)$ of either squared norm by their major-arc factors and Plancherel. Thus the product of the two minor-arc norms is still of order $N/L$, not $\mathcal H_N$.

## Next checkpoints

The [marked-sieve budgets](fixed-even-slim-richert-criterion.md) raise the sufficient allowance from $.280$ to $.360$ on the unchanged positive two-rank remainder and give a separate, narrower-support criterion with a different weight. [Polynomial centering and the signed composite remainder](fixed-even-composite-centered-remainder.md) prove the model and long-slot cancellations and state the still-open joint estimate.
