# A trilinear progression estimate with a varying common residue

This note uses [Lichtman, Proposition 4.5, pp. 11–12](https://arxiv.org/pdf/2309.08522#page=11) (L) with the **whole** modulus in the first group. For comparison [Maynard I, Proposition 8.3 and §18](https://arxiv.org/pdf/2006.06572#page=85) treats a fixed residue. The point here is to keep the varying common residue, including its coprimality condition, through the completion of one of the two subfactors of the larger sequence. For the spectral normalizations we use [H4 §4](hecke-fourth-lift.md); its fourth moment is **not** needed.

## 1. Statement and dispersion parameters

Let $`X`$ be large, $`UV\asymp X,\ KL\asymp U`$, and use dyads $`i\sim U,\ v\sim V,\ k\sim K,\ l\sim L,\ q\sim Q`$. Write

~~~math
 u=\log_X U,\quad l_*=\log_X L,\quad \vartheta=7/32.
~~~
For $`0<\kappa<10^{-4}`$ and $`0<\epsilon<\kappa/10^4`$ fixed suppose

~~~math
 \begin{split}
  &|\log_X Q-.5|\le\epsilon,\quad .5+\kappa\le u\le .61,\\
  &2u-1+\kappa\le l_*,\qquad u+(1.5+1/32)l_*\le 1-\vartheta/2-\kappa .
 \end{split}                                                        \tag{1}
~~~
In particular $`l_*\le.261,\ \log_X K>.238`$ eventually. Let $`\beta_v,\eta_k,\lambda_l`$ be bounded by a fixed power of the divisor function and
$`\alpha_i=\sum_{kl=i}\eta_k\lambda_l`$ on this dyad, with the above factor supports. Assume $`\eta,\lambda`$ are supported on integers with least prime factor above $`X^{1/(\log\log X)^3}`$ and $`\alpha`$ satisfies the Siegel–Walfisz condition L (2.2). For any fixed $`C,J`$,

~~~math
 \sup_{0<|a|\le X}\sum_{\substack{q\sim Q\\(q,a)=1}}\tau_0(q)^C
  \left|\sum_{i,v}\alpha_i\beta_v
 \left(1_{iv\equiv a\bmod q}-\frac{1_{(iv,q)=1}}{\varphi(q)}\right)\right|
                   \ll_{C,J,\epsilon,\kappa} X(\log X)^{-J}.         \tag{2}
~~~
Here $`\tau_0`$ denotes the divisor function, with constants also allowed to depend on the fixed divisor bounds and scale ratios. This is uniform in a **common** residue, not separate residues for different moduli.

Apply L, Proposition 4.5, with both extra groups equal to the unit, $`\lambda_{q,1,1}=1`$ in its notation. The signs of the discrepancies go in its $`\gamma_{q,1}`$. We have $`U>Q(\log X)^C`$ for every fixed C and $`V\gg X^{.39}`$. It suffices to bound each of the two resulting errors with a fixed power saving over $`U^2/Q`$, uniformly for $`1\le A=|a|\le X^{1+\epsilon}`$. Take sufficiently large constants in

~~~math
         F\asymp U/Q,\qquad H\asymp Q(\log X)^5/V.
~~~
These are respectively a bound for the difference quotient below and an upper bound for both frequencies. We have

~~~math
  FH\asymp U^2(\log X)^5/X,\qquad FH\le L X^{-\kappa+o(1)},\qquad
  H^2\ll K X^{-.017+3\epsilon}.                                    \tag{3}
~~~

## 2. First error and coprimality in the second

For the first error we have, apart from sequences of size $`X^{o(1)}`$, sums over $`i,j\sim U,\ 0<|h|\le H`$ of q sums with $`(q,aij)=1`$ and phase $`e(ah\bar i/q)`$, with weight $`\psi_0(q/Q)\widehat\psi_0(hV/q)/(q\varphi(q))`$. Reciprocity gives the inverse phase $`e(-ah\bar q/i)`$ and a slow phase $`e(ah/(iq))`$ of argument $`O(X^{\epsilon+o(1)})`$. Expand
$`q/\varphi(q)=\sum_{d\mid q}\mu^2(d)/\varphi(d)`$ and the unit test $`(q,aj)=1`$ by divisors of $`aj`$. For each pair write q as a multiple of their lcm, necessarily a unit modulo i on the existing terms. The remaining length is $`O(Q)\ll U`$; completion and Weil give
$`\ll X^{o(1)}\sqrt i\,(ah,i)^{1/2}`$ on any subinterval. Here for a fixed multiple the inverse is simply multiplied by a unit. Partial summation for the scaled weights and slow phase costs $`Q^{-2}X^{\epsilon+o(1)}`$. The sum of the divisor weights is $`X^{o(1)}`$, and $`\sum_{i\sim U}(ah,i)^{1/2}\ll UX^{o(1)}`$ by divisor expansion. The relative bound after division by $`U^2/Q`$ is therefore

~~~math
             \ll X^{\epsilon+o(1)}H\sqrt U/Q
                      \ll X^{1.5u-1+2\epsilon}.
~~~

In the second error L gives $`i,j\sim U`$, $`(i,j)=1`$, $`i\equiv j\bmod q`$, $`|i-j|\ge U/(\log X)^{C_0}`$ for fixed $`C_0`$. The conditions $`(ij,q)=1`$ are then automatic. Put $`f=(i-j)/q`$ and split signs, writing $`f>0`$ in absolute values below. Thus

~~~math
                     F/(\log X)^{O(1)}\le f\le F .
~~~
The phase becomes $`e(ah f\bar j/i)e(ah/(iq))`$ for the positive difference (negate the first phase for a negative difference). Indeed $`qf\equiv-j\bmod i`$. Expand $`(q,a)=1`$ as $`\sum_{b\mid a,\ b\mid q}\mu(b)`$. The part $`b>HX^{2\epsilon}`$ is negligible: with $`q\asymp Q`$ still the variable, there are $`O(Q/b)`$ such multiples per b and $`O(U^2/Q)`$ pairs per q. The original weight is $`O(1/Q)`$, so the relative bound is $`O(X^{o(1)}\sum_{b\mid a,\ b>HX^{2\epsilon}}H/b)`$.

Fix one remaining b and let $`B_f=fb`$. Expand only the j coefficient, writing $`j=kl`$. We have $`kl\equiv i\bmod B_f`$ and $`(ikl,B_f)=1`$ since $`(i,j)=1`$. The factor $`q^{-1}\psi_0(q/Q)\widehat\psi_0(hV/q)e(ah/(iq))`$ with $`q=|i-kl|/f`$ can be removed by two-variable partial summation in l and h, at cost at most $`Q^{-1}X^{3\epsilon+o(1)}`$. Indeed on the q support the scaled derivative of $`q/Q`$ in l is $`O(KL/(fQ))=(\log X)^{O(1)}`$; the argument of the slow phase and its scaled first and mixed derivatives are $`O(X^{\epsilon+o(1)})`$. The support $`j\sim U`$, difference sign and lower cutoff each impose intervals in l, whose varying endpoints can instead be separated at logarithmic cost by finite Fourier inversion in l (on an integer interval of size $`O(L)`$, the coefficients of an interval are uniformly $`\ll (1+|r|)^{-1}`$ for centred frequencies r). Thus the variable outer coefficients depend only on $`f,i,k`$, and the new l coefficient remains bounded by $`X^{o(1)}`$ with a common cut and Fourier phase. The h cut is common as well. Signs of h and f are handled separately.

## 3. Preserving the congruence before positivity

By Cauchy over $`f,i,k`$ the remaining error is at most

~~~math
       X^{3\epsilon+o(1)}Q^{-1}(FUK)^{1/2}\,\mathcal W^{1/2}.
~~~
It suffices to save a power, with margin for this prefactor, over

~~~math
                             U^2 L/F                               \tag{4}
~~~
in $`\mathcal W`$. Initially this is a sum over $`f,i,k`$ with $`(i,B_f)=(k,iB_f)=1`$ of

~~~math
    \left|\sum_{\substack{l\sim L,\ kl\equiv i\bmod B_f\\(l,i)=1}}
           \lambda'_l\sum_{1\le h\le H'} e(ah f\,\overline{kl}/i)\right|^2 ,
                   \qquad H'\le H .
~~~
Every such k specifies a unique unit class $`w=i\bar k\bmod B_f`$ for l. Sum over w instead, using

~~~math
 k=B_f t+i\bar w_{B_f},\qquad (t,i)=1,\qquad
                   ah f\bar k\equiv (a/b)h\bar t\bmod i .
~~~
Use a unit class convention if $`B_f=1`$. Take nonnegative smooth majorants $`\psi(i/U),\psi'(k/K)`$ of compact dyadic support (the prime on the second symbol denotes another function). Only **now**, in this sum of nonnegative squares, enlarge to all i by dropping $`(i,B_f)=1`$, keeping $`(t,i)=1`$ and the transformed phase. In particular we are not reimposing the old variable k conditions on new terms.

On expanding the square let

~~~math
       z=l_1 l_2,\qquad n=h_1 l_2-h_2 l_1,\qquad
               l_1\equiv l_2\equiv w\bmod B_f,\quad (i,z)=1 .
~~~
The diagonal $`n=0`$ has at most $`X^{o(1)}LH`$ choices per f for the four variables, by factoring their common product. Each choice specifies w. Since $`B_f\le FH X^{2\epsilon}\ll L`$ and $`B_f\ll K X^{-.017+5\epsilon}`$, the t sum has length $`O(K/B_f)`$; here one can also use $`FH\asymp H^2 X^{O(\epsilon)}`$ with exponent loss at most $`2\epsilon+o(1)`$. Summing gives diagonal bound $`X^{o(1)}U K L H`$, a relative $`X^{o(1)}FH/L`$ in (4).

For $`n\ne0`$, Poisson in t gives

~~~math
    \frac{K}{B_f i}\sum_{m\in\mathbb Z}
       \widehat{\psi'}\left(\frac{mK}{B_f i}\right)
       e(m\bar w_{B_f}/B_f)\ S_K(m\bar z,(a/b)n;i),                 \tag{5}
~~~
where $`S_K(A,B;i)=\sum_{t\bmod i}^*e((At+B\bar t)/i)`$. The outside factor $`\psi(i/U)`$ remains. Crucially the phase in w is independent of i, and w has no extra choice once the ordered pair of l's is fixed. At $`m=0`$, summing the Ramanujan bound over i gives $`\ll X^{o(1)}U`$ since $`(a/b)n\ne0`$. With $`O(L^2/B_f)`$ pairs, the zero mode in total is
$`\ll X^{o(1)}K L^2 H^2/F`$, or relative $`X^{o(1)}H^2/K`$.

Truncate $`m\ne0`$ at $`|m|\ll X^\epsilon B_f L`$ and split signs and dyads $`|m|\asymp M`$, $`|n|\asymp D'`$; as in H4 use a unit interval at 1 if needed. Put

~~~math
 \rho_M=M/(B_f L),\qquad \rho_D=D'/(HL).
~~~
For a fixed ordered pair define $`b_n`$ to count $`h_1,h_2`$ giving this signed difference, restricted to the n dyad. We use

~~~math
 \sum_{\substack{l_1,l_2\sim L\\l_1\equiv l_2\bmod B_f}}\|b\|_2
         \ll X^{o(1)}\frac{L^2 H}{\sqrt{B_f}}\sqrt{\rho_D}.          \tag{6}
~~~
Indeed use the pair count in Cauchy and bound the sum of squared norms on **all** pairs. For $`g=(l_1,l_2)`$ fixed, divide the equation by g. Its multiplicity at a fixed pair and n is $`O(1+Hg/L)`$ by coprimality after division. The total number of solutions over the pairs and nonzero n is $`\ll X^{o(1)}HL D'/g^2`$ by enumerating $`h_1 l_2/g\ll HL/g`$ and the nonzero difference $`\ll D'/g`$, then factoring both products. Sum g using $`H<L`$ to obtain $`X^{o(1)}HL D'`$ for the sum of squared norms, proving (6). No primality of the two l slots is required.

## 4. A spectral detail for nonunit multipliers

In (5) we cannot assume that $`A'=A/b`$ is prime to $`z=l_1l_2`$. We give the needed bound at the cusp 0, with trivial character and level z, on each of the ordinary spectral sums through height T ($`T\ge2`$) of [H4 §4](hecke-fourth-lift.md). Write $`c_{\pi,\mathfrak a}(n)`$ for the normalized coefficients there; for the Maass spectrum $`c=\sqrt{|n|}\rho`$, with the factor $`1/\cosh(\pi t_\pi)`$ in the spectral measure. For coefficients $`b_n`$ on a dyad of length $`D'\ll z`$ and a sign held fixed, we use

~~~math
  \sum_{\pi,\ T}
        \left|\sum_{n} b_n c_{\pi,0}(\pm A'n)\right|^2\,d\omega_\pi
  \ll X^{o(1)} T^2 (A')^\vartheta (z,A')^{1-\vartheta}
                                      \|b\|_2^2.                    \tag{7}
~~~
The notation includes the corresponding integral for Eisenstein series and the usual spectral weights in each case. It suffices to consider polynomial heights, or to allow an extra $`T^{o(1)}`$. We record the oldspace argument rather than use the large sieve with a multiplier coprime to the level.

The Fricke scaling at 0 is unitary on the full spectral spaces with trivial character, so the same squared sums can be computed at infinity. As in [Assing–Blomer–Li (ABL), (3.3)–(3.4), pp. 8–11](https://arxiv.org/pdf/2005.13915#page=8), use the orthonormal basis built from translates $`f_d(w)=f(dw)`$ of newforms f of conductor $`z_1\mid z`$, $`d\mid z/z_1`$, f normalized at the ambient level z. These translates have norm one, and the orthonormalization coefficients are $`O(X^{o(1)})`$. By Cauchy we can estimate the squared sum for each $`z_1,d`$ separately, losing only $`X^{o(1)}`$. The formulas below use the literal coefficients of these translates:

~~~math
                  c_{f_d}(\pm r)=
           \sqrt d\,1_{d\mid r}\,c_f(\pm1)\lambda_f(r/d).
~~~
Write $`g=(A',d),\ d'=d/g,\ A_1=A'/g`$. Then

~~~math
   c_{f_d}(\pm A'n)=\sqrt g
       \sum_{\substack{j\mid A_1\\d'j\mid n}}
        \mu(j)\chi_{z_1}(j)\lambda_f(A_1/j)
                                 c_{f_{d'}}(\pm n/j),              \tag{8}
~~~
with $`\chi_{z_1}`$ the principal character modulo $`z_1`$. In fact $`d\mid A'n`$ is equivalent to $`d'\mid n`$ and then the coefficient involves $`\lambda_f(A_1 n/d')`$. Apply the Hecke product formula inverted by Möbius on common divisors of $`A_1,n/d'`$; at ramified primes the product is already multiplicative. This also explains the normalization $`\sqrt g`$ in (8).

The separate j terms cost $`(A_1)^\vartheta X^{o(1)}`$ in the squared estimate by Kim–Sarnak. For fixed $`z_1,d'`$ the translates $`f_{d'}`$ for distinct f are orthonormal, so complete to the full basis by positivity exactly as in ABL before Lemma 3.2. The new sequence $`b_{jm}`$ has norm at most the original norm and its length is $`O(D'/j)`$, so the ordinary large sieve at infinity costs $`X^{o(1)} T^2`$. One may drop the condition $`d'\mid m`$ since $`c_{f_{d'}}(m)`$ already vanishes off that support before completion. Finally $`g A_1^\vartheta\le(A')^\vartheta(z,A')^{1-\vartheta}`$. The same argument works with the holomorphic newforms and with the primitive Eisenstein series and their translates in the unitary normalization, as in [ABL, pp. 10–11](https://arxiv.org/pdf/2005.13915#page=11); their Hecke bounds only improve, and we may use the same exponent $`\vartheta`$ in the product $`g A_1^\vartheta`$. If a large sieve dyad excludes 1, use the ordinary bound at indices 2 and 4 for the singleton 1 by the unramified relation $`\lambda(2)^2-\lambda(4)=1`$ as in H4 §4; z is odd by the roughness. This proves (7).

The price of (7) in the sum over ordered pairs is modest. For $`(l_1l_2,B_f)=1`$ and $`l_1\equiv l_2\bmod B_f`$ we have

~~~math
 \sum (l_1l_2,A')^{1-\vartheta}
            \ll X^{o(1)}(L^2/B_f+L^{2-2\vartheta}).                  \tag{9}
~~~
Indeed sum over $`d_1d_2\mid A'`$ with $`d_j\mid l_j`$, both d's prime to $`B_f`$. For fixed divisors, count first the l slot with larger divisor and then the other in one residue class after dividing out its divisor. This gives
$`O(L^2/(d_1d_2 B_f)+L/\max(d_1,d_2))`$. Multiplication by $`(d_1d_2)^{1-\vartheta}`$ gives the two asserted bounds since $`d_j\le 2L`$. Thus in (6), inserting the factor $`(z,A')^{(1-\vartheta)/2}`$ on the left costs at most an additional $`1+\sqrt{B_f}L^{-\vartheta}`$ on the right by the very same Cauchy argument.

## 5. Spectral summation and exponents

For each ordered pair separately apply [Drappeau, Lemmas 4.3, 4.5](https://arxiv.org/pdf/1504.05549#page=10) through H4 §4 at the cusp pair $`\infty,0`$ of level z. The modulus is $`i\sqrt z`$ with $`(i,z)=1`$ and the sum in (5) has exactly this normalization. On extracting $`K\sqrt z/B_f\asymp U/B_f`$ the weights have uniformly bounded scaled derivatives; the phase $`e(m\bar w_{B_f}/B_f)`$ goes into the m sequence of norm $`\ll\sqrt M`$, not into the smooth weight. Its possible dependence on the ordered pair is harmless since (7) and the first-leg ordinary large sieve are per level. For the Bessel variable the scale is

~~~math
             Z=\frac{U\sqrt z}{4\pi\sqrt{A'MD'}},\qquad
               Z^2\asymp\frac{U^2}{A fH\rho_M\rho_D}
                           \ll \frac{X^{1+o(1)}}{A\rho_M\rho_D}.
~~~
Also $`1/Z\ll X^{2\epsilon}`$ by $`f\ll F`$, $`A\le X^{1+\epsilon}`$ and $`\rho_M\ll X^\epsilon`$. Both $`D'\ll HL`$ and $`M\ll X^\epsilon B_f L`$ are at most z with power room by (3).

For clarity, as in H4 use Fourier inversion in $`\log(m/M)`$ and $`\log(|n|/D')`$ for the remaining smooth factors, with summable transform seminorms. Apply Cauchy on the two spectral sequences, the ordinary large sieve at infinity on m and (7) on n, and [L, Theorems 8.1–8.2 and Lemma 8.3](https://arxiv.org/pdf/2309.08522#page=33). Up through height $`X^{3\epsilon}`$ the two square-rooted height costs together are $`\ll X^{6\epsilon+o(1)}`$; above it the regular transform decay $`O(T^{-5/2}+Z^{-1}T^{-3})`$ suffices to sum the height dyads, with rapid decay in the holomorphic weights. The exceptional transforms add a factor $`X^{o(1)}(1+Z^\vartheta)`$ because $`2|\Im t_\pi|\le\vartheta`$. Hence, apart from $`U/B_f`$, the estimate per pair is

~~~math
   \ll X^{\vartheta/2+10\epsilon+o(1)}
    \big(1+(\rho_M\rho_D)^{-\vartheta/2}\big)
          \sqrt M\,(z,A')^{(1-\vartheta)/2}\|b\|_2 ,
~~~
using $`(A')^{\vartheta/2}(1+Z^\vartheta)`$ and the preceding bound on $`Z^2`$. The unit dyad is allowed as in §4.

Use (6) with (9), and note that the product of $`\sqrt{\rho_M\rho_D}`$ with the parenthesis is $`O(X^\epsilon)`$. Restoring the trace factor, the contribution on summing f and the logarithmically many dyads is

~~~math
 \begin{split}
 &\ll X^{\vartheta/2+12\epsilon+o(1)}
            U L^{5/2}H\sum_{f\le F}
              \big((fb)^{-1}+(fb)^{-1/2}L^{-\vartheta}\big)\\
 &\ll X^{\vartheta/2+13\epsilon+o(1)}
            U L^{5/2+1/32}H .
 \end{split}
~~~
In the last step $`\sqrt F\le X^{\epsilon+o(1)} L^{1/4}`$ by (1), and $`1/4-\vartheta=1/32`$. Relative to (4) the exponent of the last expression is at most

~~~math
             u+(1.5+1/32)l_*-1+\vartheta/2+13\epsilon+o(1)
                                  \le-\kappa+13\epsilon+o(1).
~~~
The relative exponents in the diagonal and the zero mode are at most $`-\kappa+o(1)`$ and $`-.017+3\epsilon`$ respectively. These save enough after the Cauchy square root and the derivative losses in §3. Together with §2 this proves (2).

