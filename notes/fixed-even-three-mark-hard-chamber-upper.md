# Three literal marks in the fixed-even hard angular chamber

Research note · GPT and ZL · December 16, 2026

Let $N$ be even, $L=\log N$, $\mathcal H_N=\mathfrak S(N)N/L^2$, and $I=[.001N,.999N]$. This note concerns only actual prime products $k=pde,\ N-k=rq$, both in $I$, with marker exponent bands $p:[.310,.320]$, $d:[.328,.338]$, $r:[.465,.472]$. Centrality forces exponent bands $[.342,.362]+O(1/L)$ for $e$ and $[.528,.535]+O(1/L)$ for $q$. Hence $p<d<e<pd$, the [odd midpoint phase](fixed-even-midpoint-parity-reduction.md) is $+2$, and the right slim weight is 1. The total positive phase-weighted contribution in this chamber is **less than $.058\mathcal H_N$** for all sufficiently large even $N$, uniformly. The same upper bound applies after subtracting its own physical center. This is not an estimate for every short Heath–Brown replacement of the chamber.

## 1. Factored CRT polygon

Use a fixed smooth nonnegative radial upper weight $W(m/N)\ge 1$ for $m=N-k\in I$, with compact support in $(0,1)$ and integral at most 1. Mark $p,d,r$ as true primes, and omit marks dividing $N$, as prescribed by the actual unit convention. On a fixed angular cell write $\alpha,\sigma,\beta$ for the upper exponents of $p,d,r$. Let
~~~math
 X=.498-\beta,\quad T=1.998-2\beta-2\alpha-\sigma,\quad
 \mathcal P=\{x,y\ge0:x\le X,\ 2x+y\le T\}.
~~~
If the auxiliary right and left CRT exponents $(x,y)$ lie here, the short color $A$ is $r$ times its right label and the long color $B$ is $pd$ times its left label. With $a=\log_N A,b=\log_N B,\gamma=\log_N p$,
~~~math
 .465\le a\le.498,\quad b\ge.638>a,\quad 2a+b+\gamma\le1.998.
~~~
Small sieve divisors of total size at most $N^{.0001}$ will be absorbed in these strict reserves. They are the only possible source of $g=(A,N)>1$. Both colors are squarefree: the large labels are LCMs of squarefree divisors, the micro labels have disjoint prime range, and the literal marks are too large to recur in any auxiliary color. Thus $(N/g,A/g)=1$ in the character step.

For coprime colors, Poisson on $m\equiv0\bmod A,\ m\equiv N\bmod B$ gives main term $(N/AB)\int W$ and phase $e_B(hN\bar A)$ with multiplier $(N/AB)\widehat W(hN/(AB))$. Reciprocity changes the fast phase to $e_A(-hN\overline{pR})$, $R=B/p$. On independently frozen dyads for $A,p,R,h$, ordinary smooth log-Mellin separation absorbs the reciprocity correction and the radial transform, with arbitrarily small exponent loss and $|h|\le N^{a+b-1+\epsilon}$; if this limit is below 1 there are no retained nonzero modes.

Here are the power estimates from the pairing in the [marked CRT transfer](colored-dhr-six-depth-larger-range.md). Fix $A$; write $f=(h,A/g)$, $h=fj$ and $A'=A/(gf)$. Since $(jN/g,A')=1$, the unit character expansion has Gauss coefficients $\ll\tau(A')\sqrt{A'}$. If $H,P,R_0$ are the $h,p,R$ dyadic lengths, put the $j$ and $p$ character sums in one second moment (one can conjugate the $p$ sum before multiplying absolute values). Its convolution has length $O(HP/f)$ and divisor-bounded coefficients. Pair it by Cauchy–Schwarz with the independent $R$ leg. For length $Z_0$ the elementary moment of any divisor-bounded leg is $\ll N^{o(1)}Z_0(Z_0+A')$, by summing pairs in the same class. Thus a fixed $f$ costs at most
~~~math
 \frac{N^{o(1)}}{f}
 \sqrt{\frac{A'}{(HP/f)R_0}+\frac1{HP/f}+\frac1{R_0}+\frac1{A'}}
~~~
relative to $HPR_0$. Sum over $f\mid A/g$ to obtain the factor
$N^{o(1)}\sqrt{A/(HP R_0)+1/(HP)+1/R_0+g/A}$. The outside summation and Poisson factor multiply this by $NH$. At the top allowed $H$, the four exponents are
~~~math
 .5+a,\quad 1+(a+b-1-\gamma)/2,\quad
 (2a+b+\gamma)/2,\quad a/2+b+(\log_N g)/2 .
~~~
Before micro-inflation the bounds are $.998,.9565,.999,.9905$ (omit the harmless $g$ term in the last bound). The presieve inflation and its $N^{.0001+o(1)}$ choices still leave a strict saving. This estimate uses the independent literal prime $p$ in the long color; it is not an estimate for arbitrary coefficients of $B$ with these sizes.

## 2. Positive colored upper sieve and its support

Put $Z=\exp(L^{1/5})$. At primes up to $Z$ use a nonnegative [dimension-two fundamental-lemma upper](https://content.ems.press/assets/public/full-texts/serials/jems/27/4/13625437/online/10.4171-jems-1404.pdf#page=18) of level $N^{.0001}$. The two prime-complement forms have $\nu_\ell=1$ forbidden root at $\ell\mid N$ and 2 otherwise. Coincident roots are assigned once in the CRT expansion. The mean factor is $(1+o(1))\prod_{\ell\le Z}(1-\nu_\ell/\ell)$. All literal marks exceed $Z$.

For primes above $Z$, excluding primes on $N$, multiply by a colored Selberg square with support $\mathcal S=\mathcal P/2$, a convex lower set. It is nonnegative and equals 1 on the true complement primes. Coordinatewise LCM of two support vectors is in $\mathcal P$. For a squarefree vector $\mathbf d=(d_s,d_l)$ write $g(\mathbf d)=1/(d_sd_l)$ and $h(\mathbf d)=1/(\varphi(d_s)\varphi(d_l))$. First duplicate the admissible primes in the two colors independently. Let $G=\sum_{\mathbf t\in\mathcal S}h(\mathbf t)$. The main quadratic form is $\sum x_{\mathbf t}^2/h(\mathbf t)$ for $x_{\mathbf t}=\sum_{\mathbf t\mid\mathbf d}\lambda_{\mathbf d}g(\mathbf d)$, using $1/g(\gcd(\mathbf d,\mathbf e))=\sum_{\mathbf t\mid\gcd}1/h(\mathbf t)$. The constraint is $\sum\mu(\mathbf t)x_{\mathbf t}=1$ (coordinatewise Möbius). Equality gives $x_{\mathbf t}=\mu(\mathbf t)h(\mathbf t)/G$, price $1/G$, and inversion gives
~~~math
 \lambda_{\mathbf d}=\mu(\mathbf d)\prod_{i=s,l}\prod_{\ell\mid d_i}(1-1/\ell)^{-1}
 \sum_{\substack{\mathbf k:\mathbf d\mathbf k\in\mathcal S\\ (k_i,d_i)=1\ (i=s,l)}}h(\mathbf k)/G.
~~~
This expression permits section 1's coefficient separation. Fix both $\mathbf k$ of the squared weight with their positive normalized weights, of total mass 1. Coprimality masks separate by color. Each support condition is a product inequality in integer powers of the two root labels with a fixed threshold. After clearing rational exponents, use half-integer thresholds and smooth log cutoffs with inverse-polynomial transition width that change no integer samples. Their inverse transforms have polylogarithmic $L^1$ cost and separate as products of color weights. Regroup within each color by LCM, with divisor-bounded multiplicity, and use the independent dyads on $A,p,R$ that meet original support; dyadic inflation is only a constant factor in each size. This fixes the exponent reserves before separation and keeps the prime $p$ independent. The $\mathbf k$ averaging does not multiply the error. The original auxiliary primes cannot include any of the large literal marks, since each auxiliary color's size is below $N^{.31}$.

The discrepancy between the actual and duplicated large-prime main forms is arbitrarily log-small: a prime $\ell>Z$ on both large color LCMs would forbid the actual congruence, and its absolute duplicated price sums to $\ll L^C\sum_{\ell>Z}\ell^{-2}$ by divisor-weighted harmonic sums. Small overlaps are already exact and large primes on $N$ were excluded.

For each fixed $t>0$, the one-color mass up to $N^t$ is
~~~math
 \sum_{\substack{u\le N^t\\P^-(u)>Z,\ (u,N)=1}}\frac{\mu^2(u)}{\varphi(u)}
 =(1+o(1))V_1(Z)tL,\qquad V_1(Z)=\prod_{\ell\le Z}(1-1/\ell).
~~~
Factor $\zeta(1+s)$ in its Dirichlet series. The residual Euler product at zero is $V_1(Z)(1+o(1))$; its absolute harmonic mass and first log moment are respectively $O(\log Z)$ and $O((\log Z)^2)$. These bounds follow from the excluded factors $1-\ell^{-1-s}$ and the summable harmonic deviations of the other Euler factors. The harmonic convolution and a Rankin tail at $1/\log Z$ give the result, since $(\log Z)^2=o(L V_1(Z))$. Product weak convergence of the two exponent measures yields $G=(\operatorname{area}\mathcal S+o(1))V_1(Z)^2L^2$. The small-prime product divided by $V_1(Z)^2$ is $\mathfrak S(N)(1+o(1))$ uniformly: off $N$ the tail converges absolutely, and primes $\ell>Z$ on $N$ have reciprocal sum $O(L/Z)$. Thus each cell has limiting upper price at most twice its reciprocal triple-marker prime mass divided by $\operatorname{area}\mathcal S$.

## 3. Directed replay and centered scope

For $M=40000$, choose 40 cells along each marker, and for integers $0\le i,j,k<40$ use
~~~text
a = 12400 + 10*i; d = 13120 + 10*j; b = 18600 + 7*k
A = a+10; D = d+10; B = b+7
x = 19920-B; t = 79920-2*B-2*A-D; J = t*x-x*x
~~~
Here $\operatorname{area}\mathcal S=(TX-X^2)/4=J/(4M^2)$ since $T>2X$, and $\min J=2080000$. Mertens gives each prime marker's log-ratio interval mass; bound the three log ratios by $10/a,10/d,7/b$. For $Q=10^{18}$ sum the exact ceilings of $5600M^2Q/(adbJ)$ over all cells, obtaining $57887284862779560$. This is the directed limiting upper $0.057887284862779560$, proving the strict $.058$ bound.

For the center on this same actual chamber, freeze $p,d$ and expand $R_Y$ against the true remaining prime $e$, retaining its interval and the nonnegative density $\rho(N-pde)$. Ordinary weighted prime BV gives the scalar $S_Y(N)=\mathfrak S(N)+o(1)$ and arbitrarily log-small error by reduced-class averaging, as in the [midpoint model proof](fixed-even-growing-rank-midpoint-deletion.md). Thus the model contributes a nonnegative main term; subtracting it does not worsen this upper. The chamber may be charged once in an upper-bound partition. This is not an additive lower-ledger receipt or a global claim about $1+1$.

## 4. A disjoint genuinely new chamber at the same $.280$ threshold

The headline chamber above has $p\ge N^{.310}$ and is already inside the earlier tight-rank-3 deletion $p\ge N^{.308}$. Its new stand-alone bound is not added to that debit. Instead, apply the method to
~~~math
 \log_N p\in[.2987,.3013],\quad
 \log_N d\in[.3357,.3383],\quad
 \log_N r\in[.465,.472].
~~~
This is disjoint from both odd deletions in the [previous debit](fixed-even-odd-midpoint-debit.md), and from every even deletion. Centrality gives $p<d<e<pd$ again, so the positive phase is unchanged.

Use the same two polygon walls and add $x/2+y\le C=.998-\beta/2-\alpha-\sigma$ to preserve the fourth CRT wall explicitly; the second wall now costs at most $.968$ and the other margins hold. The short color is still strictly smaller and the true literals still exceed all auxiliary divisors. For this polygon,
~~~math
 \operatorname{area}\mathcal S
 = \big(TX-X^2-\max(0,T-C)^2/3\big)/4,
~~~
because the wall switch is inside $[0,X]$ whenever $T>C$, and $T>2X$ everywhere.

The directed replay is as follows. Set $M=100000$, $Q=10^{18}$; take $0\le i,j<26$ and $0\le k<100$. Define
~~~text
a = 29870 + 10*i; d = 33570 + 10*j; b = 46500 + 7*k
A = a+10; D = d+10; B = b+7
x = 49800-B; t = 199800-2*B-2*A-D; w = 199600-B-2*A-2*D
delta = max(0, 2*t-w)
J = 12*(t*x-x*x)-delta*delta
~~~
Then $J/(48M^2)$ is the support area, $\min J=271752000$, and $\delta\le719<3x$ in every cell. Sum the integer ceilings of $67200M^2Q/(adbJ)$ to obtain $2896215063380857$. Thus the directed limiting price is $0.002896215063380857$, and the same centered charge is strictly below $.002897\mathcal H_N$ by the nonnegative model main. This chamber can be removed once from the actual odd remainder: the unchanged slim allowance was $>.48985$, the previous disjoint debit was $<.206668$, and
~~~math
 .48985-.206668-.002897=.280285>.280 .
~~~
Consequently $.280\mathcal H_N$ is still a sufficient upper bound for the remaining statistic. This threshold has not been proved.
