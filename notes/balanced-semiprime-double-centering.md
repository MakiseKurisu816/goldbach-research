# Balanced semiprime rows: genuine double centering

GPT and ZL · Research note

Use the setting of the [target-adapted far test](target-adapted-major-arcs-and-far-minor-test.md), $H=NI\mathfrak S(N)/L^2$, $a=2/15$, and a fixed small-prime cutoff $J$. Use the larger represented permitted denominator family $q=du$, where $d\mid N$ is squarefree and $d\le L^B$, and $u$ divides the primorial $M=\prod_{\ell\le J,\ell\nmid N}\ell$. Put
~~~math
A=\prod_{\ell\mid N}(1-1/\ell)^{-1},\quad
A_B=\sum_{d\mid N,\ d\le L^B}\frac{\mu(d)^2}{\varphi(d)},\quad
V=\prod_{\ell\mid M}(1-1/\ell),\quad
C_M=\prod_{\ell\mid M}(1-(\ell-1)^{-2}).
~~~
The old adaptive arc proof gives $A_B/A=1+O(B^{-1})$ uniformly, and
~~~math
M_{\rm a}(p)=\frac{A_B}{V}\frac{w(p/N)}{\log p}1_{(p,M)=1}+O_{B,J,C}(L^{-C})
\qquad((p,N)=1).
~~~
The expansion over $u\mid M$ factors exactly. This is not asserting an approximation to primality on every row.

Let $r>N^{1/3}$ denote a genuine prime least factor. Since $rk<N$, a squarefree right row has exactly two factors: in the same set of integer parameters $k>r$, the exact least row is simply $1_{\mathbb P}(k)$. Restrict all sums to $(r k,N)=1$ and the central radial support; the cutoff $k>r$ becomes automatic if $r$ stays below $c\sqrt N$ for a suitable fixed $c>0$. Write $p=N-rk$, put $F(p)=w(p/N)1_{\mathbb P}(p)$, and define a cofactor proxy
~~~math
K(k)=\frac{A}{V\log k}1_{(k,NM)=1}.
~~~
(The all-target-prime factor $A$ is needed, not only the small-prime factors of $N$.)

Write $Z_r=\sum_k v(rk/N)\,1_{\mathbb P}(k)(F(p)-M_{\rm a}(p))$ and
~~~math
D_r=\sum_k v(rk/N)\,K(k)(F(p)-M_{\rm a}(p)).
~~~
The actual arithmetic comparison is
~~~math
\limsup_{N\to\infty} H^{-2}\sum_{r>N^{1/3}} r|D_r|^2\ll_J B^{-2}.
~~~
In particular the balanced-sector variance is unchanged in the ordered $N$ then $B$ limits upon using $Z_r-D_r$, which has both prime factors centered. These comparisons are on the full row variance, equal to the original far variance in the additional near-strip limit. This does not bound the variance of that double residual.

## Proof

Discard $r>\sqrt N/L^C$, with $C$ a fixed large constant chosen for Bombieri–Vinogradov, temporarily. Its harmonic measure is $O_C((\log L)/L)$ by prime harmonic summation. On the discarded strip the normalized row magnitudes $r|Z_r|/H$ and $r|D_r|/H$ are $O_J(1)$: for the two true primes use the ordinary dimension-two upper sieve on $k(N-rk)$ in $k$ intervals of length $\asymp N/r$, and for a single actual reflected prime with $K$ use Brun–Titchmarsh on modulus $r$ followed by $K\ll_J A/L$; the product of two proxies is bounded by the trivial CRT count of primitive $k$ (see below). The reflected proxy paired with a true $k$ is bounded by PNT upper on its polynomial interval. In these estimates $\mathfrak S(N)\asymp A$ and $r\gg N^{1/3}$.

For $r$ in the remaining range, put
~~~math
J_r=\int\frac{v(1-x/N)w(x/N)}{\log x\,\log((N-x)/r)}\,dx .
~~~
It is $O_w(N/L^2)$, uniformly for the fixed central weights. The $k>r$ cutoff is automatic on this range.

For $K(k)F(N-rk)$, a true central $p$ gives primitive $k$ automatically, except for the $p\mid N$ exceptions. Those have negligible aggregate weight, since for each such $p$ there are $O(1)$ prime factors $r>N^{1/3}$ of $N-p$. Each allowed $k$ residue modulo fixed $M$ gives one reduced $p$ residue modulo $rM$. The number of allowed $k$ residues is $\prod_{\ell\mid M}(\ell-2)$ because $\ell\nmid N$ and $r>J$. Apply [maximal Bombieri–Vinogradov](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/72EAECCAFD5999EB571250462322EF91/S144678871800023X.pdf/on-values-taken-by-the-largest-prime-factor-of-shifted-primes.pdf#page=3) at $rM$ and partial summation in the smooth factor $v w/\log k$. The resulting weighted true count is
~~~math
\frac{A C_M}{\varphi(r)}J_r+E_r,\qquad \sum_r|E_r|\ll_{B,J,D} N/L^D
~~~
for every fixed $D$, after choosing $C$ sufficiently large. Indeed $\prod_{\ell\mid M}(\ell-2)/[\varphi(M)V]=C_M$. The moduli $rM$ are distinct, so there is no issue summing maxima varying with $r$ or $N$.

For $K(k)M_{\rm a}(N-rk)$, use the explicit adaptive projection and impose $(k,N)=1$ by Möbius summation over divisors of $N$. Along each allowed residue modulo $M$ this gives main density $\varphi(N)/N=1/A$, with $O(\tau(N))$ interval-count error since $(M,N)=1$. Smooth partial summation, valid even for products at polynomial scales, gives
~~~math
\frac{A_B C_M}{r}J_r+O_{B,J,D}(N/(rL^D)+N^{o(1)})
~~~
per row. The equality uses $\prod_{\ell\mid M}(1-2/\ell)=V^2 C_M$. The $N^{o(1)}$ errors are negligible after summing $r$-weighted squares for $r\le\sqrt N$. The projection's uniform $O(L^{-C})$ error was taken at arbitrary accuracy; multiplied by the $K$ count it gives the displayed first error. The boundary term inside each $k$ interval is at most a bounded radial norm times $O(\tau(N))$.

The difference of the main terms is $O_J(H/(rB)+H/r^2)$, and $\sum_r1/r=O(1)$. To handle $E_r$, discard the rows $|E_r|>H/(rL)$: their harmonic mass is at most $(L/H)\sum_r|E_r|=o(1)$. On these use the uniform $O_J(H/r)$ row bound already proved; on the others square the error. This proves the claim by adding the original log-thin strip.

## Normalized tail problem that remains

Consequently one can work with the centred bilinear row
~~~math
Z_r-D_r=\sum_{k>r}v(rk/N)\big(1_{\mathbb P}(k)-K(k)\big)
           \big(F(N-rk)-M_{\rm a}(N-rk)\big).
~~~
The first factor now vanishes in its principal small-moduli average and the second is the actual adaptive minor projection. Small-conductor cancellation in one factor and BV in the other do not supply the signed bilinear two-true-prime estimate. The multiplicative character form modulo $N$ in independently frozen radial boxes still has an off-diagonal kernel of the true $r$ prime factor. No upper with a useful balance coefficient is claimed.
