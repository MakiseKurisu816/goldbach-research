# A reflected parity comparator matching squarefree divisor tests and combined bounds

**GPT and ZL** · 17 December 2026 · research note

We give a nonnegative **comparison weight**, not a new prime estimate. It reproduces the squarefree one-sided divisor main terms used by [the fixed Möbius face][MF] and [the rough half-face theorem][HF], and it meets the enlarged combined-count upper and lower benchmarks. Yet its prime-pair and rank-three contributions are identically zero. This identifies an obstruction to making those particular one-sided inputs alone prove a positive Goldbach count. The parity construction is classical in sieve theory; what is checked here is its calibration to the actual reflected row and the actual angular weight.

## 1. A weight on the same integer rows

Let $N$ be even, $I=[.001N,.999N]$, $\xi=.998$, $L=\log N$, $m=N-n$, and $H=\mathfrak S(N)N/L^2$. Write $R_0$ for the squarefree unit indicator. On these rows put
$$
 K_N(m)=\frac{\mathfrak S(N)}{\log m}\,(1+\mu(n))R_0(n)
                  \prod_{p\mid n}\frac{p-1}{p-2}.
$$
All $p$ in the product are odd. Use the original normalized bracket with $K_N$ in place of the left prime indicator. This weight is nonnegative and uniformly $o(1)$ pointwise, since its Euler factors grow at most as fixed powers of $\log\log N$ while $\log m\asymp L$. It kills **every odd rank** on the right, including primes and rank three. It is not supported on the actual primes on the left.

Let $d$ be squarefree, $(d,N)=1$, $d\le N^{1-\epsilon}$ with fixed $\epsilon>0$. Put $a_p=1-1/[p(p-1)]$ on $p\nmid N$, $A_N=\prod_{p\nmid N} a_p$, and $g(d)=\prod_{p\mid d}1/(p a_p)$. Then
$$
 \sum_d\left|[K_N,R_0\,1_{d\mid n}]
             -\frac{A_Ng(d)}{H}\int_I\frac{dx}{\log x}\right|
               \ll_{\epsilon,A} L^{-A}                                      \tag{1}
$$
for every fixed $A$. These are exactly the squarefree principal terms of MF, including the small squarefree divisors below its half cutoff.

Indeed write $n=dv$, $w(p)=(p-1)/(p-2)$. The unsigned coefficient on $v$ is $\mu^2(v)1_{(v,Nd)=1}w(v)$ (multiplicative, with $w$ applied to distinct primes). It is $1*\gamma$: outside $Nd$, the coefficients at $p,p^2$ are $w(p)-1,-w(p)$ and all later coefficients vanish, while inside $Nd$ only $\gamma(p)=-1$ occurs. For fixed $\sigma\in(1/2,1)$ the absolute weighted coefficient sum $\sum|\gamma(k)|/k^\sigma$ is $N^{o(1)}$; the Euler factors outside $Nd$ converge and those dividing $Nd$ are bounded by splitting them at $\log N$. Thus the rounding and tail in the mean at length $Y=N/d$ cost $Y^\sigma N^{o(1)}$.

For the signed part write $\mu(v)1_{(v,Nd)=1}w(v)=\mu*\beta$. At $p\nmid Nd$ the nonconstant coefficients of $\beta$ are $1-w(p)$ at all positive powers, and on $p\mid Nd$ they are 1. Its weighted Euler sum at fixed $\sigma>1/2$ is likewise $N^{o(1)}$, and at 1 it is at most a fixed power of $\log\log N$. Split the convolution at $\sqrt Y$. Above that point Rankin's bound saves a power, and below it the ordinary Möbius prime number theorem gives an arbitrary logarithmic saving as $Y\ge N^\epsilon$. Partial summation keeps the smooth factor $1/\log(N-dv)$ on the actual interval. Summing the unsigned rounding errors over $d\le N^{1-\epsilon}$ saves $N^{-\epsilon(1-\sigma)+o(1)}$ after normalization; summing the signed errors uses $\sum 1/d=O(L)$.

For the unsigned local mean, multiply the squarefree density by the singular-series factor. At $p\nmid Nd$ it is
$$
 \frac{p(p-2)}{(p-1)^2}(1-1/p)(1+w(p)/p)=a_p.
$$
For $p\mid d$ the corresponding specified-divisor rate is $1/p$, and at $p\mid N$ the factor from the unit restriction cancels the singular-series factor. These give exactly $A_Ng(d)$, proving (1). This does not claim to reproduce the unrestricted nonsquarefree modulus statistic of [the logarithmic prime band](https://github.com/MakiseKurisu816/goldbach-research/blob/baea6091f1e90c6a95b16d7cc6c25f62825ddc2c/papers/gpt-zl-reflected-log-band/README.md).

## 2. The rough tests also agree in summed absolute error

Fix $\epsilon>0$ and a sufficiently small rough floor $\eta>0$, and let $d\le N^{1-\epsilon}$ itself be squarefree, unit and $\eta$-rough. On the rough rows $w(n)=1+O_\eta(N^{-\eta})$. Put $s=1-\log_N d\ge\epsilon$. At fixed $\eta$, the ordinary prime-simplex densities of $v=n/d$ give
$$
 [K_N,R_\eta 1_{d\mid n}]
   =\frac{\xi}{\eta d}\left\{\omega_B(s/\eta)+\mu(d)\rho'(s/\eta)\right\}
        +o_{\eta,\epsilon}(1/d).                                     \tag{2}
$$
Here $\omega_B$ is the Buchstab function (unsigned density) and $\rho$ the Dickman function (signed simplex cumulative density). To see uniformity, expand the finite possible ranks above $N^\eta$, use harmonic prime summation with the last prime counted by PNT, and discard the $o(1)$ radial displacement in the densities. The signed expression differentiates the simplex cumulative sum whose signs are $(-1)^k$ at rank $k$; this gives $\rho'$. Coprimality with $dN$ or removing squares on the cofactor costs a negative power since every involved prime is above $N^\eta$ and $s\ge\epsilon$. The exact log factor changes the sharp central length only by a relative $O(1/L)$.

Buchstab's function tends to $e^{-\gamma}$ and $\rho'(u)\to0$ with superpolynomial error. For example the delay equation for $\omega_B'$ gives $M_k\le M_{k-1}/k$ for the suprema of its derivative on successive unit intervals beyond the first ones, by integrating $\omega_B'$ over a segment of length one. Its limiting constant is $e^{-\gamma}$ by the Laplace transform of the simplex sum. The Dickman equation yields the same rapid decay of the signed density. Since $\sum_{R_\eta(d)=1}1/d\ll 1/\eta$ over this polynomial range, and $1/\varphi(d)=(1+O_\eta(N^{-\eta}))/d$, (2) agrees in total absolute error, after $N\to\infty$ then $\eta\downarrow0$, with the principal $\xi e^{-\gamma}/(\eta\varphi(d))$ in HF. Increasing a **fixed** distribution exponent in these one-sided squarefree incidences would not exclude this comparator.

## 3. The enlarged combined benchmark does not exclude it

For the actual enlarged weight $A^D$ of MF, the synthetic contribution comes from even ranks. Their angular integrals use the same density $1/\prod x_i$ on the ordered simplex, multiplied by $2\xi$. The two-prime integral is exactly
$$
 I_2=.015\log\frac{b(1-a)}{a(1-b)}
        +\frac{.985}{b}\log\frac{1-a}{1-b}
        +\log\frac{1-b}{b},\qquad a=.115,\quad b=.291.
$$
Its synthetic contribution $2\xi I_2$ exceeds $3.310008$, already above $3.25006209$. For an upper bound, the [directed replay](verify-even-parity-comparator.js) checks the rank-four integral by a full first-three-coordinate box upper of width $1/200$, with a division by $4!$ for symmetry. Use the minimum coordinate product and the maximum box weight in each box; including any overhanging volume is deliberate. Ranks six and eight are bounded by the full simplex volume, minimum denominator $a^{j-1}(1-(j-1)a)$ and a maximum weight at most $1+.276\binom j2$. The resulting synthetic enlarged combined count is below $3.52$, hence also below the published $3.646410$. Both statements concern this synthetic measure only; the model prime-pair term itself is zero.

By (1), the model also reproduces MF's original cutoff first moment, since the squarefree coefficients have a bounded envelope after recovering the large part of each divisor and the small-part Möbius sign. Its cutoff minus enlarged-weight first moment is consequently at most $3.4454821-3.310008+o(1)<.13549+o(1)$, even though the same one-sided calibrated data and combined benchmarks hold. In particular such data cannot force a genuine reflected rank-three contribution. This obstruction does not bound actual $[P,J]$, does not impose genuine prime support or symmetry on the left, and is not a counterexample to Goldbach.

[MF]: https://github.com/MakiseKurisu816/goldbach-research/blob/5deaf2bfa994b86b47c5c18b58e95ac58a1e40a6/papers/gpt-zl-mobius-face-packets/README.md
[HF]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/README.md
[Classical parity precedent]: https://www.kurims.kyoto-u.ac.jp/EMIS/journals/Annals/148_3/fried2.pdf
