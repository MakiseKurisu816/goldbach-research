# Two-sided price of the true four-rank observable

This is a second estimate, independent of the antichain **tail** estimate. It prices the same finite observable with smaller constants by paying fixed-angular cells at level $1/2$ and accounting for the two signs by separate Laplace integrals. It gives an actual upper bound, **not** the stronger one-sided separation that would prove positivity.

## 1. Statement

Use [CA §§1–2](cubic-antichain.md) with the same $J_-$, $B$, $H$, $A$, $R_X$, $P$, $\mathbf p_X,\mathbf l_X$ and either $X=Y$ or $X=Z$ throughout. In particular
\[
   \mathcal C_X=H^{-1}\sum_{\substack{m\in J_-,\, 2\le\omega(m)\le4}}
   R_X(m) A(m)P(N-m)
\]
has only nonnegative **composite** rows. The statement remains valid replacing A by the original-cutoff $A_B$ since this costs $o_\eta(1)$. We prove
\[
 \boxed{\quad 5.956-O_{\rm ls}(\eta^{.043})
   \ \le\ \mathcal C_X+\mathbf p_X-\mathbf l_X
   \ \le\ 6.199+O_{\rm ls}(\eta^{.043}).\quad}                     \tag{1}
\]
Consequently $\mathcal C_X\le6.199+O_{\rm ls}(\eta^{.043})$ on the actual line, by $[P,P]\ge0$. A hypothetical uniform upper strictly below $5.956$ with a fixed margin (in the iterated sense of CA (3)) would suffice, but is not established here.

## 2. Fixed-rank product price on this half

For any fixed $\eta$ and fixed $k\ge2$ use the ordered simplex with $t_j=\log_m p_j$, $t_1<\cdots<t_k$, $\sum t_j=1$. Let
\[
 d_k(F)=\int_{\Delta_k^\uparrow} F(t)\frac{\mathrm dt_1\cdots\mathrm dt_{k-1}}
                                                  {t_1\cdots t_k}.
\]
For a nonnegative continuous weight on this simplex extending continuously to the faces with $t_i\ge\xi=\log_N X$, the true upper is
\[
 \limsup_{N\to\infty,\ 2\mid N}
 \frac{[R_X\,1_{\omega=k}F,P]}H
      \le 4d_k(F\,1_{t_1\ge\xi})\le4d_k(F).                        \tag{2}
\]
Only (2), not equality to the angular density, will be used. We give the half-interval details of the ordinary product-BV calculation of checkpoints 38 and 45.

Use upper boxes in the exponents $\nu p_i=\log_N p_i$, initially of fixed mesh. On overlapping prime intervals retain labeled products, including repeats, with upper weights; boxes crossing ties may be overcounted, and have vanishing limiting angular measure as the mesh shrinks. The replacement $\log_m p_i=\nu p_i+o(1)$ is uniform. For a box let $G(m)$ count the ordered-slot products in it with $m\in J_-$ and each $p_i>X$; $G(m)\le k!$. Prime number and reciprocal-prime summation give $\sum G\sim N/(2L)$ times the unrestricted slot integral of the box with density $\mathrm dt_1\cdots\mathrm dt_{k-1}/\prod t_i$, interpreted with additive $o_\eta(N/L)$ at zero mass. Indeed fix the first $k-1$ primes; away from boundary strips the last prime runs from $N/(L^8p_1\cdots p_{k-1})$ to $N/(2p_1\cdots p_{k-1})$, giving the factor $1/t_k$. Boundary strips have measure tending to zero. All coordinates are bounded away from zero at this stage.

For fixed $\epsilon>0$, $Q=N^{1/2-\epsilon}$, the sum over $q\le Q,(q,N)=1$ of the absolute errors
\[
    \sum_{m\equiv N\bmod q}G(m)
      -\frac1{\varphi(q)}\sum_{(m,q)=1}G(m)
\]
is $O_{\eta,\epsilon,C}(NL^{-C})$ for every C. To recall the proof, split a single prime from the other $k-1$ primes, and decompose the two lengths into dyads $U,V$ with $UV\asymp N/L^{O(1)}$, $U,V\gg N^\xi$. Expand nonprincipal characters by primitive conductor $r$, $q=rs$, retaining the two separate coprimality masks with s. For $r\le L^D$, take the prime slot last and use Siegel–Walfisz on its interval, endpoints included by taking differences. The s-mask excludes at most $O_\eta(1)$ individual primes there. This saves any log power after summing $\sum_{s\le Q}1/\varphi(s)\ll L$ and paying $O(L^D)$ conductors. For $r\asymp R>L^D$, separate the exact product cutoff by Perron at half-integer endpoints with height $N^{10}$ and logarithmic cost. The two coefficient square sums are $O_k(U),O_k(V)$ uniformly on the Perron line with real part $1/L$; the truncation error is negligible since each integer product is at least $1/2$ away from the endpoints. At fixed s, character Cauchy and the multiplicative large sieve give, up to fixed log powers,
\[
        \frac{\sqrt{UV(U+R^2)(V+R^2)}}{R\varphi(s)}.
\]
This saves any desired power by choosing D large since $R\le Q$, $U,V\gg N^\xi$. One can restore a weight $\tau_3(q)$ by Cauchy with the trivial individual error $O_k(NL/q)$ and divisor moments.

Apply the Selberg square to $N-m$ with support $a\le D_0=N^{1/4-\epsilon/2}$, squarefree $a$ coprime to N. The actual partner prime always exceeds $D_0$. The square expansion has coefficients of magnitude at most $\tau_3(q)$ on $q\le Q$, by the coefficient construction of CA §3 with $g(p)=1/(p-1)$ off N, zero on N. On the principal side removing $(m,q)=1$ costs $O_{k,\eta}(N^{1-\xi}L^{O(1)})$: for each m sum $\tau_3(q)/\varphi(q)$ over multiples of one of its primes $>X$. The remaining square main factor is
\[
   \left(\sum_{\substack{a\le D_0\\(a,N)=1}}
     \mu^2(a)\prod_{p\mid a}(p-2)^{-1}\right)^{-1}
             \sim\mathfrak S(N)/\log D_0 .
\]
As in CA §3, here convolve $1/n$ with the residual Euler polynomials $(1+z/(p-2))(1-z/p)$ for $p\nmid N$ and $1-z/p$ for $p\mid N$. The residual mass at one is $1/\mathfrak S(N)$, with absolute first log moment $(\log L)^{O(1)}$. Combining with the box totals, refining the boxes and letting $\epsilon\downarrow0$ proves (2). There is no dependence of 4 on rank or on $\eta$ in this first limsup.

## 3. Exact signed moment and an absolute majorant

Let $a_k(t)$ denote the restriction of A to rank k, extended homogeneously to all positive coordinates as
\[
       a_k(t)=\sum_{\varepsilon\in\{\pm1\}^k}
                 \Big(\prod_i\varepsilon_i\Big)
                 \Big(\sum_i\varepsilon_i t_i\Big)_+^3 .
\]
For even $k\ge6$ put $u_k=d_k(a_k)$ and $v_k=d_k(|a_k|)$. Then
\[
 \begin{split}
 u_k&=\frac{3(-1)^{k/2}}{\pi k!}
            \int_0^\infty (2\arctan y)^k\,\frac{\mathrm dy}{y^4},\\
 v_k&\le\frac3{\pi k!}
            \int_0^\infty G(y)^k\,\frac{\mathrm dy}{y^4},\qquad
 G(y)=2\int_0^\infty e^{-x}|\sin(yx)|\,\frac{\mathrm dx}{x}.
 \end{split}                                                        \tag{3}
\]
Indeed $x_+^3=(x^3+|x|^3)/2$ and
\[
 |x|^3=\frac{12}{\pi}\int_0^\infty
             (\cos(yx)-1+(yx)^2/2)\,\frac{\mathrm dy}{y^4},
\]
by two integrations by parts and the Dirichlet integral. All polynomial terms disappear in the k differences. The remaining cosine difference is $(-1)^{k/2}\prod_i 2\sin(yt_i)$. Integrate first on the positive orthant against $\prod e^{-t_i}\mathrm dt_i/t_i$; the radial factor is $\Gamma(3)=2$, and ordering costs $k!$. This gives (3), by $\int_0^\infty e^{-x}\sin(yx)\mathrm dx/x=\arctan y$. Absolute integrability follows from the bounds below.

For $0<y\le1$ we use $G(y)\le2y$. For $y\ge1$,
\[
                   G(y)\le 1.60+1.274\log y.                        \tag{4}
\]
To see this, the signed integral at 1 equals $\pi/2$. The negative half-periods add at most
\[
   \frac4\pi\sum_{j\ge0}\int_{(2j+1)\pi}^{(2j+2)\pi}
                        e^{-x}|\sin x|\,\mathrm dx
       =\frac2{\pi(e^\pi-1)}
\]
to that value, so $G(1)<1.60$. Substituting $v=yx$ and then differentiating gives
$G'(y)=2\coth(\pi/(2y))/(1+y^2)$ by summing the positive half-periods of $|\sin v|$. At $z=\pi/(2y)$, $z\coth z\le1+z^2/3$: use the power series for $(1+z^2/3)\sinh z-z\cosh z$. Since $\pi^2/12<1$, this gives $yG'(y)\le4/\pi<1.274$, proving (4).

These elementary bounds give
\[
       \sum_{k\ge8,\ k\ {\rm even}}v_k<.01914,\qquad
       |u_6|<.040,\quad u_8<.00273 .                                \tag{5}
\]
For the first, put $b=1.274/3$. At $y\ge1$, substitute $v=\log y$ and extend the integral after translating $v$ by $1.60/(3b)$, so the price after division by $k!$ is at most $e^{1.60/b}b^k/3$. The low range costs at most $2^k/(k!(k-3))$. Sum the two geometric majorants from rank eight, using $e^{1.60/b}<43.5$. For the last two, use the alternating arctangent series on $[0,1]$, also after $y\mapsto1/y$ on $y\ge1$. A rational check follows. 

```python
from fractions import Fraction as F
from math import factorial
lo, hi = F(333,106), F(355,113)
b = F(1274,3000)
v = F(8,5)/b
assert sum(v**i/factorial(i) for i in range(21)) + (
       v**21/factorial(21))/(1-v/22) < F(87,2)
assert 3/lo*(F(2**8, factorial(8)*5)/(1-F(4,90))
           + F(87,2)*b**8/(3*(1-b*b))) < F(1914,100000)
def power(a,k):
    c = [F(1)]
    for _ in range(k):
        h = [F(0)]*(len(c)+len(a)-1)
        for i,x in enumerate(c):
            for j,y in enumerate(a):
                h[i+j] += x*y
        c = h
    return c
# p(x) bounds 2 atan(x); q(x) bounds 2 atan(1/x).
p, q = [F(0)]*14, [hi]+[F(0)]*15
for j in range(8):
    t = F(2*(-1)**j, 2*j+1)
    if j < 7:
        p[2*j+1] = t
    q[2*j+1] = -t
for k, cap in [(6,F(1,25)),(8,F(273,100000))]:
    I = sum(t/(i-3) for i,t in enumerate(power(p,k)) if t)
    I += sum(t/(i+3) for i,t in enumerate(power(q,k)))
    assert 3/lo/factorial(k)*I < cap
```

## 4. Two directions

The signed integrals in (3) alternate, with successive absolute-value ratio at most $\pi^2/((k+1)(k+2))<1$. Therefore
$0\le\sum_{k\ge8,\ k\ {\rm even}}u_k\le u_8$. Rank six is nonpositive by CA §2, and all odd ranks above three vanish. For each fixed $\eta$, apply (2) to the positive and negative parts **separately**, and then extend their nonnegative angular bounds to all ranks. The positive price of the ranks above four is less than
\[
             2(.01914+.00273)<.044 ,
\]
and the negative magnitude costs at most
\[
             4(.040)+2(.01914)<.199 .
\]
The signed angular identities on the full simplex were used only *within these upper bounds*, not to claim cancellation of the reflected prime payments themselves. Subtracting both prices in their respective directions from CA (4) gives (1).
