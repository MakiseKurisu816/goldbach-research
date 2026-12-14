# Merging the two spectral legs in the one-smooth estimate

Use [OST](one-smooth-trilinear.md), in particular the fixed target $`a=X`$, $`KMT\asymp X`$ with exponents $`k=\log_X K,\ t=\log_X T`$, and all the coefficient assumptions in its §1. We improve OST (2) by combining the short legs rather than taking a separate high moment. Here is the range: for fixed $`0<\kappa<10^{-4}`$ and $`0<\epsilon<\kappa/10^5`$ suppose

~~~math
 \begin{gathered}
     |\log_X Q-.5|\le\epsilon,\quad .25+\kappa\le t\le.4,\quad
             .10\le k\le .31,\qquad k+t\ge.5+\kappa,\\
                  1.5k-.5t-.25+(.25-k)_+\le-\kappa.               \tag{1}
 \end{gathered}
~~~
There is no moment parameter r. Equivalently, away from the boundary by fixed margins, with $`.25<t\le.4`$ the interval for k is

~~~math
                          .5-t<k<\frac{.5+t}{3}.                   \tag{2}
~~~
For $`k\le.25`$ the last expression in (1) is $`(k-t)/2`$. The use of a common residue of full size and the imposition of $`(d,X)=1`$ in OST §5 are unchanged.

## 1. The ramified part of the short difference

Keep OST §2 through (5), including the quantities $`H=X^\epsilon Q/T`$, $`B=Q/M`$, $`z=d_1d_2`$, $`n=h_1d_2-h_2d_1`$, $`|j|\asymp J\ll X^\epsilon B`$, and $`0<|n|\asymp D'\ll HK`$. In particular $`H<K`$ and $`B\ll K X^{-.09}`$. The previous diagonal and zero frequency estimates still hold. For each ordered pair use its coefficient $`b_n`$ and restrict it to the terms with $`f=(|n|,z^\infty)`$, the part supported on primes of z, to obtain $`b_n^{(f)}`$. We need the stronger form of OST (6):

~~~math
        \sum_{d_1,d_2}\sum_f \sqrt f\,\|b^{(f)}\|_2
               \ll X^{o(1)}K^2 H\sqrt{\rho_D},
                   \qquad \rho_D=D'/(HK).                         \tag{3}
~~~
The f sum cannot simply be dropped from the spectral estimate.

Fix $`g=(d_1,d_2)`$ and write

~~~math
      w=h_1d_2/g,\qquad v=n/g=w-h_2d_1/g.
~~~
Every prime of z dividing v also divides $`gw`$: for a prime outside g this follows from the two product expressions if it divides either $`d_1/g`$ or $`d_2/g`$. Hence

~~~math
                      f\le g\,(|v|,(gw)^\infty).
~~~
For fixed w we have

~~~math
 \sum_{0<|v|\ll D'/g}(|v|,(gw)^\infty)
       \le\sum_{\substack{e\mid(gw)^\infty\\e\ll D'/g}}
                        e\, O(D'/(ge))
             \ll X^{o(1)}D'/g,
~~~
using the uniform polynomial-range smooth-divisor count of OST §3. There are $`O(HK/g)`$ choices of w and each pair $`w,w-v`$ gives at most $`X^{o(1)}`$ choices by factorization. The individual multiplicity $`O(1+Hg/K)`$ at a fixed pair and n therefore gives

~~~math
        \sum_{(d_1,d_2)=g}\sum_f f\,\|b^{(f)}\|_2^2
            \ll X^{o(1)} (1+Hg/K)HKD'/g.
~~~
There are $`O(K^2/g^2)`$ pairs in this gcd group and $`X^{o(1)}`$ possibilities for f per pair. Apply Cauchy **in each g group first**, then sum using
$`\sum_{g\le2K}g^{-3/2}\sqrt{1+Hg/K}\ll X^{o(1)}`$.
This proves (3), including the equal-slot group $`g=d_1=d_2`$.

## 2. The spectral product identity

At fixed ordered pair the crucial length inequality is

~~~math
             J D'\ll X^\epsilon BHK
                   \ll X^{4\epsilon}K^2\asymp X^{4\epsilon}z.        \tag{4}
~~~
Use the same Kuznetsov formula, scalings at infinity and 0, and separated test as in OST §4. Work with the full orthonormal Maass basis diagonalizing the unramified Hecke operators. For simplicity suppress the fixed signs of j and n, using positive indices in the following products. Write $`n=f n_0`$, so $`(n_0,z)=1`$. Since $`(X,z)=1`$,

~~~math
 c_{\pi,\infty}(j)\overline{c_{\pi,0}(Xn)}
   =\sum_{d\mid(X,n_0)}\mu(d)
     \sum_{h\mid(j,n_0/d)}
             c_{\pi,\infty}\!\left(\frac{j n_0}{d h^2}\right)
                \overline{c_{\pi,0}(X f/d)} .                       \tag{5}
~~~
Indeed use the inverse of Hecke multiplication as in [H4 (9)](hecke-fourth-lift.md) at the Fricke cusp to express $`c_{\pi,0}(Xn)`$ as the sum of
$`\mu(d)\lambda_\pi(n_0/d)c_{\pi,0}(X f/d)`$.
The unramified eigenvalues are real and Fricke commutes with those operators. Apply Hecke multiplication with the same eigenvalue and $`c_{\pi,\infty}(j)`$, with no unit requirement on j. Both identities hold for negative coefficients by keeping the original sign in each leg.

For fixed $`f,d,h`$ the merged sequence at infinity has length $`O(JD'/(fdh^2))`$. If the original j sequence has coefficients bounded by one, the norm of the new sequence is

~~~math
                \ll X^{o(1)} \sqrt{J/h}\,
                   \left(\sum_w |b^{(f)}_{fdhw}|^2\right)^{1/2}.    \tag{6}
~~~
Indeed write $`j=h j'`$, $`n_0=dhw`$, so the index is $`j'w`$, and use Cauchy on each factorization of this product. In (6) we only sum over h with at least one such j. After summing h, Cauchy with $`\sum_{h\le 2J}1/h`$ and divisor multiplicity on n gives
$`X^{o(1)}\sqrt J\,\|b^{(f)}\|_2`$ per d. Summing $`d\mid X`$ costs $`X^{o(1)}`$.

For each fixed $`f,d,h`$ use Cauchy in the spectrum. The ordinary large sieve with (4) bounds the first norm up to height $`T_0\ge2`$ by $`X^{2\epsilon+o(1)}T_0`$ times (6). The second is a **single** coefficient:

~~~math
           \sum_{|t_\pi|\le T_0}|c_{\pi,0}(\pm Xf/d)|^2\,d\omega_\pi
             \ll X^{o(1)}T_0^2 f(1+\sqrt X/z).
~~~
Here apply the Fricke change of basis to the whole squared sum and use the nonunit pre-trace estimate of OST §3, since $`d\mid X`$ and $`(X,z)=1`$. This explains the factor $`\sqrt f`$ in (3). No pointwise improvement of a Ramanujan bound is used.

## 3. Reassembly and examples

As in OST §4 the other two spectra use the ordinary unramified multiplier estimate with exponent zero and the original two separate norms; $`J,D'\ll z`$ individually. The Maass squared estimates just obtained have combined height cost $`T_0^2`$. Use the same ordinary decay and exceptional $`1+Z^{7/32}`$ bound with $`Z^2\asymp X^{-\epsilon}/(\rho_J\rho_D)`$. Equation (3) and $`\sqrt J`$ from (6) absorb any short dyads, as in OST §4. We obtain for the nonzero off-diagonal part of the square

~~~math
           \ll X^{(.25-k)_+ +20\epsilon+o(1)}
                              M K^3 H\sqrt B .
~~~
Dividing by OST (4) gives exponent
$`1.5k-.5t-.25+(.25-k)_++23\epsilon+o(1)`$, sufficient by (1). This proves OST (2) in the new range.

On the actual single-high test use the very same roughness removal, grouping the smooth divisor into M as in OST §5. In the four-slot notation of OST §5, two whole original blocks have single exponents $`s\le t`$, the split block has $`w\le w'`$. Away from the rounding and equality walls, either $`s`$ or $`w'`$ in (2) suffices. For instance $`(.330,.332,.270,.068)`$ now works via $`k=.270,t=.332`$ and $`r`$ is not needed. However $`(.330,.332,.290,.048)`$ still fails (2) for every choice of the smooth slot and disjoint product. These results are about the indicated discrepancy boxes and do not by themselves evaluate the remaining true signed sum.

