# Eliminate all rank-four mixed rows from the direct 1+1 criterion

Use the [bilateral linear weight](../papers/gpt-zl-bilateral-linear-correlation/paper.md) and the symmetrized **half-line** normalization of the [cubic–linear note](cubic-linear-pointwise-triple-even-identity.md). Let $`A=U_1`$, $`E=A-P`$ and $`g=[P,P]`$. The cited bilateral estimates give $`[E,E]=g+o(1)`$ on each fixed even target. Define
$$
             R=-E\,1_{\mathrm{squarefree\ rank}\ 4},
       \qquad B=E+R .
$$
Thus $`B`$ contains the semiprime piece and the even ranks at least six, with **no** rank-four component. The rank-four formula for sorted angles $`x_1\le x_2\le x_3\le x_4`$ is
$$
              R=4\,\min\bigl(x_1,(1/2-x_4)_+\bigr)\ge0 .
$$
Indeed if $`x_4\ge1/2`$, only the lower three-angle linear finite difference contributes and it vanishes. Otherwise the three complementary pair choices give exactly this expression, as in the [low-rank sign calculation](cubic-linear-pointwise-triple-even-identity.md#which-low-rank-pieces-are-favorable).

Put $`\mu=d(R)`$ for the angular mass. The compact linear transfer gives $`[R,A]=2\mu+o(1)`$. To apply that transfer first fix a least-angle cutoff for rank four, where the source is compact; then remove it using $`|R|\le|A|`$ and the absolute bilateral face estimate. Angular convergence is also valid, for example by $`0\le R\le4x_1`$ on the sorted simplex. The symmetrized bracket uses the compact estimate in each orientation separately. Expand $`[B,B]`$ and insert $`[R,E]=2\mu-[R,P]+o(1)`$. The result is the pointwise identity
$$
 \boxed{\quad g=[B,B]-[R,R]-4\mu+2[P,R]+o(1).\quad} \tag{1}
$$
In particular the nonnegative count $`[P,R]`$ can be discarded for a sufficient condition. Equation (1) does not split the signs of the omitted mixed rows: **all** rank-four × other-rank mixed rows disappear simultaneously, including rank-four × high rank. The actual signed same-target remainder has not been bounded below.

## Exact constant and numerical target

One has
$$
 \mu=\frac{\pi^2\log 2}{3}-\frac32\zeta(3)
       =.477277466546314\ldots .
$$
Here is a derivation. Extend the homogeneous linear kernel to four arbitrary positive slot lengths $`u_i`$, writing $`A=\sum_{\epsilon_i=\pm1}(\prod_i\epsilon_i)(\sum_i\epsilon_i u_i)_+`$; on the angular simplex this is the original weight. Its squarefree rank-four negative is homogeneous of degree one and on this simplex equals $`R`$. The identity $`|s|=(2/\pi)\int_0^\infty(1-\cos(ts))\,dt/t^2`$ and cancellation of the odd linear part give
$$
        R=\frac{16}{\pi}\int_0^\infty
                              \frac{\prod_i\sin(tu_i)}{t^2}\,dt .
$$
Integrate over $`u_i>0`$ with density $`e^{-\sum u_i}\prod_i du_i/u_i`$, divided by $`4!`$, to recover the simplex angular integral: scaling out $`u_1+\cdots+u_4`$ gives radial integral $`\int_0^\infty e^{-s}ds=1`$ by degree-one homogeneity. The exchange with the sine integral is justified by an $`O(t^4)`$ bound for the product of the four one-variable absolute integrals at zero and $`O((1+\log t)^4)`$ at infinity. Each signed one-variable Laplace integral is $`\arctan(t)`$. The change $`t=\tan\theta`$ therefore gives
$$
 \mu=\frac{16}{24\pi}\int_0^{\pi/2}\theta^4\csc^2\theta\,d\theta
       =-\frac8\pi\int_0^{\pi/2}\theta^2\log(\sin\theta)\,d\theta.
$$
Integrating the cosine expansion of $`\log(\sin\theta)`$ gives the displayed closed form; the integrated coefficients beyond the constant are $`O(n^{-3})`$, so one may first use Abel regularization.

It would suffice to show $`[B,B]-[R,R]>1.909109867`$ by a fixed margin for every sufficiently large even target. This is a test on **two even-composite self-correlations**, with no assumed prime-pair input. The independent angular comparison predicts $`(1+\mu)^2-\mu^2=1+2\mu`$, since the uncut linear signed angular mass is two and prime mass one. This comparison is above $`4\mu`$ by $`1-2\mu=.0454450669\ldots`$. It is **not** an arithmetic estimate of the reflected line.

More generally the same expansion works for any nonnegative compactly approximable even-rank weight $`R'`$ and $`B'=E+R'`$. Thus one can cancel an additional disjoint negative block of $`E`$ in this way while preserving this particular positive reference margin, provided its angular mass is less than $`1/2-\mu=.02272253345\ldots`$. Absolute rank and face estimates for the unaltered linear kernel make (1) a finite test to any fixed additive accuracy. The unresolved part is a genuine uniform lower bound for that finite difference (or a joint lower bound keeping the positive $`2[P,R]`$ credit).

## One cannot remove the whole negative rank-six block and keep that margin

The budget $`1/2-\mu`$ is already smaller than a particular part of the negative rank-six component. This is a directed angular statement; it is not an estimate of the actual reflected rank-six contribution.

Let $`z`$ be the largest of the six angles and $`\beta=1/2-z`$. Write the other five as $`x_1,\ldots,x_5`$. Group complementary subsets of those five in the linear divisor weight to get the exact formula
$$
 A=-4\sum_{I\subseteq\{1,\ldots,5\}}(-1)^{|I|}
                        \left(\beta-\sum_{i\in I}x_i\right)_+ .
$$
For example the part without the largest angle equals the negative of the part's unsigned kernel before inserting its divisor sign: use $`t_+=t+(-t)_+`$, cancel the full linear finite difference, and complement the five small labels. Now take $`z\in[.340,.495]`$, let exactly one of the other five angles be $`x<\beta`$, and require all four remaining angles at least $`\beta`$. This is possible for $`0<x<m(z)=\min(\beta,3z-1)`$. Each of the remaining angles is automatically below $`z`$ since its largest possible value is $`1-z-x-3\beta\le z`$. On this whole sector $`A=-4x`$.

In the angular density the factor $`4x`$ cancels $`1/x`$. After choosing the two distinguished labels there is a factor $`1/4!`$ for the other four. Their simplex volume is $`(3z-1-x)^3/6`$, and AM–GM bounds the reciprocal of their product from below by $`(4/(1-z-x))^4`$. Setting $`x=m(z)v`$ therefore gives the lower bound
$$
 \frac{64}{9}\int_{.340}^{.495}\int_0^1
     \frac{m(z)(3z-1-m(z)v)^3}{z(1-z-m(z)v)^4}\,dv\,dz
      >.02587.
$$
A directed replay uses $`z`$ cells of width $`1/2000`$ and $`v`$ cells of width $`1/128`$; the kink of $`m`$ is a $`z`$ grid point. Use the smaller endpoint for $`m`$ outside the cube, the larger endpoint of $`m`$ and $`v`$ for the subtraction in the cube, and upper bounds for both denominator factors. The following pure integer code gives a lower sum, in units of $`10^{-24}`$, of 25872853386825197330673.

~~~python
D, V, F = 2000, 128, 10**24
m = lambda z: min(D//2-z, 3*z-D)
total = 0
for z in range(680, 990):
    lo, hi = sorted((m(z), m(z+1)))
    for k in range(V):
        num = 3*z*V-D*V-hi*(k+1)
        if num > 0:
            den = D*V-z*V-lo*k
            total += 64*F*lo*num**3//(9*(z+1)*den**4)
assert total == 25872853386825197330673
~~~

The compactly trimmed part of this sector can therefore already have angular mass exceeding $`.02272253345`$. Eliminating the entire negative rank-six block with the same identity would exceed the remaining budget and erase the **independent-reference** margin. This does not rule out targeted partial removal, a joint estimate, or a positive uniform arithmetic difference.
