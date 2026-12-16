# Simultaneous roughness on the two balanced Type II factors

GPT and ZL · Research note

Both factors of the [balanced Type II row](balanced-two-sided-type-ii.md) can be restricted simultaneously to squarefree integers with no prime factor below a small **fixed power** of the original even target. The price tends to zero as that power tends to zero through the sequence below, after the large-target limit. The proof does not assume that a sharp roughness indicator commutes with a Fourier projection. It inserts short divisor polynomials before the two Type I removals and bounds their excess on the physical lattice.

## 1. Statement and weights

Use the notation and fixed central support of [the cofactor Type I note](balanced-type-i-cofactor-removal.md). Write $L=\log N$, $H=NI\mathfrak S(N)/L^2$ with $I>0$ fixed, and
~~~math
 \|E\|_{\rm row}^2=\sum_r r|E_r|^2,\quad
 N^{1/3}<r\le N^{1/2-\epsilon},\quad r\ \text{prime},\quad r\nmid N,
 \quad X=N/r,\qquad m=N-rk .
~~~
Every sum in $k$ is primitive: $(k,N)=1$. In particular $(m,N)=1$ and $(m,rk)=1$. The fixed radial weights $v(rk/N)$ and $w(m/N)$ have bounded variation and support with $k\asymp X$, $m\asymp N$. Take $Y=N^\xi$ with $4\xi<\epsilon$, $4\xi<1/2$, and choose fixed $0<\eta<\min(\xi,.01)$ so that
~~~math
       \sigma=2\xi+\eta<\epsilon/2,\qquad 2\sigma<1/2.
~~~
On both central ranges $\Lambda=T+R$ with
~~~math
 T=\mu_{\le Y}*\log-\mu_{\le Y}*\Lambda_{\le Y}*1,
 \qquad R=\mu_{>Y}*1*\Lambda_{>Y}.
~~~
Let $E_r$ denote the unmasked balanced Type II row
~~~math
  \sum_{(k,N)=1}v(rk/N) w(m/N)\frac{R(k)R(m)}{\log k\log m}.
~~~
For an integer $A\ge2$, set $\delta=\eta/[16(A+1)^2]$, $z=N^\delta$. Form $E_r^{(A)}$ by restricting this sum to squarefree $rk$ and $m$, both with all primes strictly above $z$. We prove
~~~math
       \lim_{A\to\infty}\limsup_{\substack{N\to\infty\\2\mid N}}
                   H^{-1}\|E-E^{(A)}\|_{\rm row}=0.                 \tag{1}
~~~
This replacement applies at the row-sum stage of the true balanced variance reduction, with the original near-strip and endpoint limits as in the cited notes. It is not an identity for one projected frequency or a specified constituent box of $R(k)R(m)$.

Use the prime bands $\mathcal P_j=(N^{\delta/2^{j+1}},N^{\delta/2^j}]$, $j\ge0$, omitting empty bands. Put $K_j=2(A+j)$, and let $\omega_j(n)$ count distinct prime divisors of $n$ in that band. Define
~~~math
       W(n)=\prod_j\sum_{i=0}^{K_j}(-1)^i{\omega_j(n)\choose i}
           =\sum_{t\mid n}\lambda_t .
~~~
Here $\lambda_1=1$, $|\lambda_t|\le1$, $t$ is squarefree on the support, and $t\le N^\eta$ since $\delta\sum_j 2^{-j}K_j=4\delta(A+1)<\eta$. A factor at $\omega>0$ equals $\binom{\omega-1}{K_j}$ since $K_j$ is even. Thus $0\le W(n)\le\tau(n)$, and $W(n)=1$ on $z$-rough integers. A nonzero value at a nonrough integer requires at least $K_j+1$ distinct primes in the band of its smallest prime factor.

## 2. The weighted Type I removals

First we show that inserting $W(k)W(m)$ into the **whole** row $E$ changes it by $o(H)$ in the row norm for fixed $A$. This step works for any squarefree-supported divisor polynomial with the same coefficient bounds, support in $t\le N^\eta$, and $\lambda_1=1$.

Use the common starting row
~~~math
 \sum_{(k,N)=1} v(rk/N)\frac{W(k)\Lambda(k)}{\log k}
       \left(w(m/N)\frac{W(m)\Lambda(m)}{\log m}
                       -\widehat M_Q(m)\right).                    \tag{2}
~~~
The predictor is the original **unmasked** one:
~~~math
 \widehat M_Q(m)=\frac{\mathcal A(N)w(m/N)}{\log m}
       \sum_{\substack{u\le Q\\(u,N)=1}}
                 \frac{\mu(u)c_u(m)}{\varphi(u)},\qquad
 \mathcal A(n)=\prod_{q\mid n,\ q\ {\rm prime}}(1-1/q)^{-1},
 \qquad Q=L^D .
~~~
Use a common sufficiently large fixed $D$ for the masked and unmasked applications of the cofactor Type I note. On a prime in either central interval $W$ equals one: both intervals are of polynomial scale strictly above $z$. Proper powers cost at most $N^{o(1)}(\sqrt X+\sqrt N)$ per row by divisor bounds, including the fixed-log-power predictor. This saves a power relative to $X$ since $X\ge N^{1/2+\epsilon}$. Consequently (2) differs from the true prime-cofactor row with this predictor by $o(H)$ in row norm. We may thus compare $W$ with the constant choice $1$ before using any limiting comparison of predictors.

Expand $\Lambda(k)$. The term $W(k)T(k)/\log k$ in (2) is a short Type I weight: its divisibility labels are $h=\operatorname{lcm}(t,d)$ or $h=\operatorname{lcm}(t,df)$ with $d,f\le Y$, $t\le N^\eta$, hence $h\le N^\sigma$. Each of $t,d,f$ divides $h$, so the grouped coefficients have fixed divisor-power and log-power bounds. The logarithm $\log(k/d)=\log k-\log d$ leaves only bounded-variation factors after division by $\log k$. On the other side $W(m)\Lambda(m)/\log m$ equals the prime flag up to the same proper-power error. Thus [the cofactor Type I estimate, §2](balanced-type-i-cofactor-removal.md#2-cancellation-against-the-whole-type-i-part) removes this whole term in norm. Its modulus bound is $rh\le N^{1/2-\epsilon/2}$ and its comparison uses the unmasked predictor; no extra factor $W(m)$ multiplies that predictor.

For the remaining reflected Type I and predictor subtractions we need the following progression assertion. Uniformly for $X$ as above and any fixed $C,M$, with $J$ ranging over subintervals of the central $k$ range,
~~~math
 \sum_{\substack{a\le N^\sigma\\(a,N)=1}}\tau(a)^C
    \max_{\substack{(b,a)=1\\J}}
    \left|\sum_{\substack{n\in J,\ (n,N)=1\\n\equiv b\ (a)}}
                       W(n)R(n)\right|
              \ll_{C,M} X L^{-M}.                                  \tag{3}
~~~
For $W\Lambda$ this holds after subtracting $|J|/\varphi(a)$ by maximal Bombieri–Vinogradov as in [the two-sided Type II mean calculation](balanced-two-sided-type-ii.md#1-the-residual-has-zero-short-progression-main-term). The allowable level follows from $2\sigma<1/2$. Proper powers contribute $O(X^{1/2+o(1)}N^\sigma)$ after summing the moduli, and primes dividing $N$ cost even less. Polynomial divisor weights are absorbed by Cauchy with the trivial progression bound and fixed divisor moments, as in that calculation.

For $WT$, set $B=aN$. The progression is a unit class and $n$ is primitive, so the divisibility label $h$ must satisfy $(h,B)=1$. On writing $n=h u$, the remaining class is $u\equiv b\overline h\bmod a$, with $(u,N)=1$. Its density in $n$ is $1/(a h\mathcal A(N))$ by inversion over divisors of $N$. Total rounding and partial summation errors in (3) are $O(N^{2\sigma+o(1)})$, since there are at most $N^\eta Y^2$ parameter triples per modulus. This is smaller than $X L^{-M}$ for all fixed $M$.

At a real integration point $x$, factor out $1/(a\mathcal A(N))$. For squarefree $t$ with $(t,B)=1$, the logarithm branch contributes, before multiplication by $\lambda_t$,
~~~math
 \frac1t\sum_{g\mid t}\mu(g)
       \left(\log(x/g)S_0(Bt;Y/g)-S_1(Bt;Y/g)\right),\quad
 S_i(C;U)=\sum_{\substack{d\le U\\(d,C)=1}}
                         \frac{\mu(d)(\log d)^i}{d}.
~~~
Indeed $g=(d,t)$ and $d=gk'$ enforce $(k',Bt)=1$ on the nonzero Möbius support and $1/\operatorname{lcm}(t,d)=1/(t k')$. Uniformly $Y/g\ge N^{\xi-\eta}$, so the harmonic estimates from the cited two-sided calculation give $S_0=O_J(L^{-J})$ and $S_1=-\mathcal A(Bt)+O_J(L^{-J})$ for arbitrarily large fixed $J$. The putative main term cancels identically for $t>1$ by $\sum_{g\mid t}\mu(g)=0$. For $t=1$ it equals $\mathcal A(B)$.

In the second branch use $(df,t)=(f,t)(d,t/(f,t))$. The same splitting, now with $t'=t/(f,t)$, gives the expression before its subtraction
~~~math
 \frac1t\sum_{\substack{f\le Y\\(f,B)=1}}\frac{\Lambda(f)(f,t)}f
       \sum_{g\mid t'}\mu(g) S_0(Bt';Y/g).
~~~
Only $S_0$ occurs. Since $\sum_{f\le Y}(f,t)/f\ll\tau(t)(1+\log Y)$ by expanding the gcd, the two errors summed over $t$ are smaller than every fixed inverse log power, using $\sum_{t\le N^\eta}\tau(t)^2/t\ll L^{O(1)}$. The main density is $\mathcal A(aN)/(a\mathcal A(N))=1/\varphi(a)$, as required for (3).

In (2), after the cofactor Type I removal, $W(m)T(m)$ involves the same grouped short moduli $a\le N^\sigma$. Each forces $k\equiv N\overline r\bmod a$, a **unit** class, since $(m,N)=1$ and $a<r$. For the predictor expand $c_u(m)=\sum_{a\mid(u,m)}a\mu(u/a)$; the resulting moduli are only polylogarithmic. The weights left after either grouping have bounded variation up to fixed log powers on the central range. Thus (3) removes both terms with error $O_M(XL^{-M})$ per row. Since $\sum_r 1/r=O(1)$, their row norm is $o(H)$. This proves the transfer to $W(k)W(m)R(k)R(m)$ with the original radial and logarithmic factors, by applying the argument also to $W=1$.

## 3. A physical two-root upper bound with short forced divisors

The passage from $W$ to roughness needs relative, rather than absolute, control of the loss from the many small primes. The following estimate is uniform in the band index and in $A$.

For each of $n_1=k,n_2=m$, let $y_i$ be either $z$ or the lower endpoint of a nonempty band. Thus $\log y_i\ge(\log 2)/2$ for sufficiently large $N$: a nonempty band has upper endpoint at least $2$, and its lower endpoint is the square root of that endpoint. Suppose $H_i\mid n_i$ are enforced, $H_i\le N^{\theta+\eta}$ with $\theta=.02$, and each $H_i$ has all prime factors above $y_i$. We may assume $(H_1,H_2)=1$, $(H_1H_2,N)=1$ and $(r,H_2)=1$ by primitivity. Then
~~~math
 \#\{k:\ H_i\mid n_i,\ P^-(n_i)>y_i,\ i=1,2\}
 \ll \frac{X\mathfrak S(N)\tau(H_1)\tau(H_2)}
              {H_1 H_2\log y_1\log y_2}.                          \tag{4}
~~~
Here the allowed $k$ satisfy the original size and primitive restrictions; $P^-(1)=+\infty$.

In fact $k\equiv0\bmod H_1$, $k\equiv N\overline r\bmod H_2$ define one progression modulo $H_1H_2$. For an upper bound drop primitivity after imposing these conditions. At each prime $q\le\max(y_1,y_2)<r$ outside $H_1H_2$, exclude $0$ if $q\le y_1$ and $N\overline r$ if $q\le y_2$, in the $k$ variable. This forbids $\nu(q)$ residue classes in the progression parameter. If both are present they coincide exactly for $q\mid N$. In particular $\nu(2)\le1$ since $N$ is even. Drop all tests at primes of $H_1H_2$: such a prime can be under at most one of the two cutoffs, and omitting its one factor costs at most two in the product comparison below.

In each band majorize the indicator of no forbidden hits by the same even binomial polynomial as in §1, now applied to the number of primes at which a hit occurs. The product is nonnegative and majorizes simultaneous avoidance. Its expansion uses squarefree moduli $t\le N^\eta$, with at most $2^{\omega(t)}$ classes for each $t$ by the Chinese remainder theorem. Counting on an enclosing interval of length $O(X)$ gives total rounding $O(N^{\eta+o(1)})$. The main term is bounded by a constant times $X/(H_1H_2)$ multiplied by the product of the bandwise truncated inclusion-exclusion densities at rates $\nu(q)/q$.

To compare with the full Euler product, $\sum_{q\in\mathcal P_j}\nu(q)/q$ is bounded by an absolute constant by the prime harmonic estimate on $(y,y^2]$, also when $y<2$. Every rate is at most $2/3$, including the previous check at $2$, so each band Euler product is bounded below by an absolute positive constant. The Bonferroni error in the band density is at most the elementary symmetric function of degree $K_j+1$, hence at most $C_0^{K_j+1}/(K_j+1)!$. Thus the product of all the ratios to the full Euler products is bounded independently of $A,N$: the sum of these factorial errors is uniformly bounded.

For the full product compare with $\prod_{q\le y_1}(1-1/q)\prod_{q\le y_2}(1-1/q)$. Where both roots are present and distinct use $1-2/q\le(1-1/q)^2$. Coalescence costs at most $\mathcal A(N)\ll\mathfrak S(N)$ in total, by the usual even-target singular product, and omitted primes of $H_1H_2$ cost at most $\tau(H_1)\tau(H_2)$. Mertens' product bound now gives (4); the rounding error is absorbed since $X\ge N^{1/2}$, $H_1 H_2\le N^{2(\theta+\eta)}$, and $\mathfrak S(N)\gg1$.

## 4. Bound the excess of the positive weights

We have $|R(n)|/\log n\le\tau(n)$ since the inner sum of $\Lambda$ over divisors of each cofactor is at most $\log n$. The absolute error in replacing $W(k)W(m)$ by the indicator of simultaneous $z$-roughness therefore costs at most a constant times $\tau(k)^2\tau(m)^2$ at each point where both weights are nonzero but at least one side is nonrough.

Classify each side as good if $P^-(n)>z$, in which case set $G=1$, $y=z$. Otherwise if the smallest prime factor is in band $j$ and $W(n)>0$, then $P^-(n)>y=N^{\delta/2^{j+1}}$ and $G\mid n$ for a product $G$ of $t_j=K_j+1$ distinct primes from that band. Sum over all such choices for an upper bound. They satisfy $G\le N^{\delta t_j/2^j}\le N^\eta$.

To absorb the divisor weights there is a fixed $J=J(\theta)$ such that, for all $n\le N$,
~~~math
       \tau(n)^2\ll_\theta
            \sum_{\substack{h\mid n\\h\le N^\theta}}\tau(h)^J .
~~~
Indeed isolate the at most $1/\theta$ prime occurrences exceeding $N^\theta$. Partition the remaining occurrences greedily into successive blocks of product at most $N^\theta$, starting a new block when the next prime would exceed the bound. Any two adjacent blocks have combined product greater than $N^\theta$, so there are $O(1/\theta)$ blocks. Submultiplicativity bounds $\tau(n)^2$ by a fixed constant times a fixed power of the largest block divisor count, including the choice $h=1$ if necessary.

On each side take $H_i=\operatorname{lcm}(G_i,h_i)$ in (4), retaining only $h_i$ with all primes above the corresponding $y_i$. For one side,
~~~math
 \sum_{\substack{h\le N^\theta\\P^-(h)>y}}
          \frac{\tau(h)^J\tau(\operatorname{lcm}(G,h))}
               {\operatorname{lcm}(G,h)}
 \ll \frac{C_1^{\omega(G)}}{G}\left(\frac L{\log y}\right)^{B_0}.    \tag{5}
~~~
Indeed $\tau(\operatorname{lcm}(G,h))\le\tau(G)\tau(h)$. Factor out $1/G$ and use an upper Euler product for $h$: primes outside $G$ have local factors $1+O_J(1/q)$, and those of squarefree $G$ have local factors at most a constant depending only on $J$, since the first power no longer pays $1/q$ but subsequent powers do. The prime harmonic sum over $y<q\le N$ proves (5), with $C_1,B_0$ independent of $A,j$.

Dividing the row cost by $X\mathfrak S(N)/L^2$, the two side costs now multiply, with one additional $L/\log y$ per side from (4). A good side costs $O(\delta^{-B})$, where $B=B_0+1$. Summed over all witnesses $G$ for an exceptional side in band $j$, its cost is at most
~~~math
  C_2(2^{j+1}/\delta)^B\,\frac{C_3^{t_j}}{t_j!}.
~~~
Here $\sum_G1/G\le(\sum_{q\in\mathcal P_j}1/q)^{t_j}/t_j!$. All constants in this bound are independent of $A,j,N$. Denote the sum of these upper bounds over $j\ge0$ by $U_A$. The ratio of consecutive bounds is $2^B C_3^2/((t_j+1)(t_j+2))$, uniformly less than $1/2$ once $A$ is large. Hence $U_A$ tends to zero faster than every fixed inverse power of $A$, since $\delta^{-1}=O_\eta((A+1)^2)$. The normalized per-row error with at least one exceptional side is $O(\delta^{-B}U_A+U_A^2)=o_{A\to\infty}(1)$. The row norm has the same relative error by $\sum_r1/r=O(1)$.

Finally, at fixed $A$, on $z$-rough inputs the divisor counts are $O_\delta(1)$ since there are at most $1/\delta$ prime occurrences. The number of $k$ with a square prime divisor above $z$ is $O(X/z)$; the corresponding number on $m$ is $O(X/z+\sqrt N)$ by one residue of $k$ modulo each $q^2$, with $q=r$ impossible. The extra condition $r\nmid k$ costs $O(X/r)$. Each of these is power-small relative to $X$ in the truncated balanced range. Together with §2 and the just-proved bound on the weight excess, this proves (1).

## 5. What remains

On a squarefree central input, the residual has the exact form
~~~math
 R(n)=-1_{\{n\ {\rm composite}\}}
        \left(\sum_{\substack{d\mid n\\ d\le Y}}\mu(d)\right)
        \left(\sum_{\substack{q\mid n\\q>Y,\ q\ {\rm prime}}}\log q\right).
~~~
For a prime input $R(n)=0$ directly. Otherwise, opening the long prime label $q$, the full Möbius sum on $n/q>1$ is zero and no divisor $d\le Y$ contains $q$. This proves the formula. In particular a nonzero term requires a genuine large prime on each side, and the product of the primes at most $Y$ on either side must be either $1$ or greater than $Y$. At each fixed $A$ this leaves finitely many factor ranks and bounded angular weights. Primitivity also gives $(rk,m)=1$, so the prime factors are disjoint across the two sides. The roughness restriction is on the entire unprojected signed row; it cannot be applied retrospectively to a single completed component of the cross-row Gram. The required control of their signed fixed-target correlation is not supplied by (1).
