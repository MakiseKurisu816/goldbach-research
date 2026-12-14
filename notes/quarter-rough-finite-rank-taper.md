# Finite-rank signed criteria on the quarter-rough route

This extends the [quarter-rough Liouville criterion](quarter-rough-liouville-binary-criterion.md), with the same $`H_N,T,\Phi`$. It gives an absolute tail bound, not a signed bound for the remaining low ranks.

For squarefree $`n`$ let
$$
f(t)=3(1-2t)_+^4-2(1-2t)_+^6,\qquad
Q_f(n)=\sum_{d\mid n}\mu(d)f(\log_n d).
$$
Use actual central unit rows $`m+n=N`$ with $`n`$ composite, squarefree, $`n>N/(\log N)^{12}`$, and $`P^-(n)>(\log N)^{10}`$. Let $`S_{\mathcal H}`$ be the sum of $`\Phi(m)Q_f(n)`$ restricted to ranks $`h=\Omega(n)`$ in $`\mathcal H`$. Two sufficient conditions, neither established, are:
- With the stronger forty-generation input of the linked note, $`S_{\{2,\ldots,7\}}/H_N\ge -.090-o(1)`$.
- Without that correction, $`S_{\{2,\ldots,7,9\}}/H_N\ge -.0105-o(1)`$.

In both cases an asymptotic inequality is required uniformly in even $`N`$. The other analytic inputs of the original criterion are still needed.

## Transfer and tail

The smooth-divisor transfer gives $`T=-S_{\{2,3,\ldots\}}+o(H_N)`$. In the proof of the hard truncation use $`Y=(\log N)^{10}`$, $`E=\exp((\log\log N)^3)`$, and $`D=\sqrt N/E^2`$. The omitted divisor range $`D<d\le\sqrt n`$ has $`|f|\ll(\log\log N)^6/(\log N)^2`$, since $`f`$ vanishes to fourth order at the half-wall (even a second-order estimate suffices). The elementary upper sieve on the progression $`m=N-dk`$, together with $`\sum_{D<d\le\sqrt N}1/\varphi(d)\ll1+(\log\log N)^3`$, makes this part $`o(H_N)`$. Below $`D`$, use the fundamental lemma at $`E`$ and the same product BV transfer; freeze $`\log n`$ on relative log-power boxes. The constant Möbius harmonic sum saves arbitrary log powers as before. For the other polynomial terms, use convolution with the harmonic Möbius moments up to order six. The polynomial has no linear term, so its principal error is $`O(N(\log\log N)^C/(\log N)^3)=o(H_N)`$. Prime $`n`$ has $`Q_f(n)=1`$, giving the sign in the transfer.

Complementation of divisors gives $`Q_f=0`$ at even ranks at least eight. To bound odd ranks, put $`u_i=\log_n p_i`$, and $`Q_r=\prod_i(\tau_{u_i}-\tau_{-u_i})t_+^r(0)`$, using either consistent shift convention. Up to the sign common to both terms, $`Q_f=3Q_4-2Q_6`$. For $`h>r`$ the finite difference is compactly supported, with Fourier multiplier $`r!\prod_i2i\sin(\xi u_i)/(i\xi)^{r+1}`$. For the ordinary unordered angular measure $`d\nu_h=\prod_i(du_i/u_i)/h!`$ on $`\sum u_i=1`$, with the last differential eliminated, Cauchy–Schwarz with exponent $`a=2r/h`$ gives
$$
\int |Q_r|\,d\nu_h\le
\frac{r!}{\pi h!}\left(\frac{2}{(2r-1)!}
 \left[\frac{h^2}{2r^2\operatorname{sinc}(\pi r/h)}\right]^h I
 \right)^{1/2}.
$$
Here $`I=\int_0^1[(1+t)^a-(1-t)^a]^h t^{-r-1}\,dt`$. This follows by ordering the two Fourier variables, putting the smaller equal to $`t`$ times the larger, and integrating the individual sine products. With $`z=(1-t)/(1+t)`$,
$$
I\le 2^{2r+1}\left(B(h,1)+\frac{r+1}{3}B(h-r-1,3)\right),\qquad
B(k,i)=\prod_{j=1}^k\frac{2rj}{2rj+ih}.
$$
To see the bound, split off the denominator 1 from $`(1-z^2)^{-r-1}`$, use $`1-(1-z^2)^{r+1}\le(r+1)z^2`$ and $`1-z^a\le1-z^2`$, then evaluate the two beta integrals.

On fixed compact factor boxes ordinary product BV and the upper sieve at exponent approaching .5 on the quarter-rough arm give the absolute price $`8\int |Q_f|\,d\nu_h`$ in $`H_N`$ units. The extension to all factor boxes and ranks follows from a uniform Fourier tail: the smooth extension of $`f`$ has transform $`O((1+|\xi|)^{-5})`$; after marking the largest prime, the true two-linear-form upper sieve bounds its count by $`O(C_N(N/R)h^2/(\log N)^2)`$, with $`R`$ the remaining product. The reciprocal mass of the other labels carries factors $`|1-e^{i\xi\log_N p}|`$. Their sum over primes is at most $`2\log(2+|\xi|)+O(1)`$ by splitting at $`\exp(\log N/(1+|\xi|))`$. Thus any exponential moment $`1<\rho<2`$ of the rank is bounded. For fixed rank a small-exponent slot contributes $`O(|\xi|\epsilon+|\xi|/\log N)`$ when its exponent is at most $`\epsilon`$, so dominated convergence removes the compact cutoff. The final tail bounds are therefore for the actual integer sum, not just the continuous model.

The absolute costs for ranks at least 9, 11, and 13 are respectively at most $`0.040589135770672`$, $`0.002955117060408`$, and $`0.000322120902600`$, times $`H_N`$, up to $`o(H_N)`$. Combining the first two with the two quarter-rough thresholds proves the sufficient conditions above.

~~~python
from fractions import Fraction as F
from math import factorial as fac, prod, isqrt
S=10**15
def sinc_l(x): return 1-x*x/6+x**4/120-x**6/5040
assert sinc_l(F(22*6,7*10))>F(1,2)
assert F(11,4)**2/16<F(1,2)
def price(r,h):
    B=lambda k,i: prod(F(2*r*j,2*r*j+i*h) for j in range(1,k+1))
    I=2**(2*r+1)*(B(h,1)+F(r+1,3)*B(h-r-1,3))
    s=sinc_l(F(22*r,7*h))
    x=(F(fac(r)*106,333*fac(h)))**2*F(2,fac(2*r-1))*(F(h*h,2*r*r)/s)**h*I
    return isqrt(S*S*x.numerator//x.denominator)+1
for h0,expect in ((9,40589135770672),(11,2955117060408),(13,322120902600)):
    u,v=[sum(price(r,h) for h in range(h0,31,2))+2*price(r,31) for r in (4,6)]
    assert 8*(3*u+2*v)==expect
~~~

The two-step analytic majorant ratio from rank 31 on is less than one half: the one-step ratio is bounded by $`e/(r\sqrt{2\operatorname{sinc}(\pi r/(h+1))})`$. Thus twice the rank-31 upper term covers the unevaluated odd-rank tail.


## Signs at the retained ranks

Write $`g_0(z)=3z_+^4-2z_+^6`$ to distinguish the taper polynomial from Goldbach mass $`g`$. With $`x_i=\log_n p_i`$ the exact even-rank formulas are $`Q_f=1-g_0(1-2\min x_i)\ge0`$ at rank two, $`Q_f=192\prod x_i(3-10\sum x_i^2)`$ at rank four, and $`Q_f=-46080\prod x_i`$ at rank six, by pairing complementary subsets. A giant factor $`x_i\ge.5`$ leaves a polynomial difference in the other variables, so all giant odd ranks at least nine vanish.

At balanced rank three, $`Q_f=1-\sum_i g_0(1-2x_i)\ge0`$. Indeed the nonnegative arguments sum to one, and the two least may be combined using that $`g_0(t)/t`$ increases up to $`2/3`$; finally $`1-g_0(t)-g_0(1-t)=4t^2(1-t)^2(t^2-t+3)`$. At giant rank three the sign can vary. For rank seven, the quartic contribution is nonpositive: five central differences give 24 times a symmetric unimodal convolution, and the other two compare its values at the sum and the absolute difference of the two shifts. The sextic contribution is nonnegative by its seventh distributional derivative, so their combination is nonpositive.

At rank five, let $`\psi`$ be the density of $`U`$, the sum of independent uniforms on $`[-x_i,x_i]`$. Taking five derivatives gives $`Q_6/Q_4=15\,\mathbb E|U|/\psi(0)`$. A density bounded by $`\psi(0)`$ has $`\mathbb E|U|\ge1/(4\psi(0))`$. Averaging two radii with fixed sum increases the central density after convolution with the other three: the two-uniform densities before and after averaging cross once on the positive half-line, and the convolving density is symmetric unimodal. Iterating gives $`\psi(0)\le575/384<3/2`$, by the elementary equal-radii convolution. Thus $`Q_6/Q_4>5/3`$ and $`Q_f<0`$. None of these signs specifies the sign of the mixed factor $`\Phi(m)Q_f(n)`$ on actual additive rows.
