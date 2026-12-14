# A Hecke fourth-moment lift at a nearly quarter-sized prime modulus factor

**Scope.** We use the fixed-residue dispersion reduction [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) (L), with the notation of [PC](preserved-congruence-lift.md) and [LC](levelwise-congruence-lift.md). This time the primary gain comes from a fourth moment in a *short* spectral coefficient and an estimate for a **single** long coefficient at the same level. This is not a claim that the Ramanujan exponent at the long argument is better than Kim–Sarnak.

## 1. The range

Use $`UV\asymp X`$, dyads $`i\sim U,j\sim V,q\sim Q,t\sim S`$, and one-bounded separated weights $`\alpha_i,\beta_j,\gamma_q,\lambda_t`$ as in PC §1. Thus $`\alpha`$ is rough through $`X^{1/(\log\log X)^3}`$ and satisfies L's (2.2), and t is prime on the support of $`\lambda`$. Put

~~~math
 u=\log_X U,\quad s=\log_X S,\quad
 \vartheta=7/32,\quad \beta_*(s)=.70\,\vartheta+\max(.25-s,0).
~~~
For fixed $`0<\kappa<10^{-4}`$ and $`0<\epsilon<\kappa/10^4`$, assume

~~~math
 .22\le s\le .2505,\qquad u\le.34,\qquad u+s\ge .5+\kappa,\qquad
                       |\log_X(QS)-.5|\le\epsilon .                 \tag{1}
~~~
Then for all fixed J,

~~~math
 \sup_{0<|a|\le X}
 \left|\sum_{(qt,a)=1}\gamma_q\lambda_t
 \sum_{i,j}\alpha_i\beta_j
 \left(1_{ij\equiv a\bmod qt}-\frac{1_{(ij,qt)=1}}{\varphi(qt)}\right)\right|
                       \ll_{J,\kappa,\epsilon} X(\log X)^{-J}.       \tag{2}
~~~
In particular $`u=1/3,s=1/4`$ is interior. The corresponding allocation of L, Proposition 5.2 would require $`\vartheta+u+4s<1.5`$; it misses that example.

## 2. Enlarging a nonnegative square

Use the proof of PC §2 through and including PC (6). Those steps require $`U/Q\gg X^{\kappa-\epsilon}`$, $`QS(\log X)^5/V<1`$ and

~~~math
 F=\lceil4U/Q\rceil,\qquad H=\lceil QS^2(\log X)^5/V\rceil,\qquad
      F,H\le X^{u+s-.5+2\epsilon},\quad 2F,2H<S,
~~~
all valid here. The constant in F may be enlarged if needed. Write $`A=|a|`$; we allow the entire range $`1\le A\le X^{1+\epsilon}`$ of L's reduction. As there it suffices to save a fixed power over $`U^2 S^3`$ on the second moment in PC (6). The choice below is different from the congruence-preserving continuation of PC.

Drop $`j\equiv i\bmod f`$ while still in the sum of nonnegative squares, merge $`it=c`$ of size $`C=US`$ with multiplicity $`\le\tau_0(c)=X^{o(1)}`$, and use fixed nonnegative smooth majorants on the two outer dyads. Here $`\tau_0`$ is the divisor count. This is the move preceding [L (5.4)](https://arxiv.org/pdf/2309.08522#page=16). It gives the upper bound $`X^{o(1)}`$ times

~~~math
 \mathcal W=\sum_{1\le f\le F}\sum_{\substack{c,j\\(j,c)=1}}
    \psi_1(c/C)\psi_2(j/U)
 \left|\sum_{\substack{r\sim S\ {\rm prime}\\(r,ac)=1}}\lambda'_r
             \sum_{1\le h\le H'} e\!\left(\frac{ahf\overline{jr}}c\right)
 \right|^2,\qquad H'\le H.                                          \tag{3}
~~~
The extra condition $`(t,a)=1`$ has been discarded. In particular no arbitrary coefficient in c is left. There is no cost F **on the first Cauchy factor**: the original congruence was used there before dropping it from (3).

Write $`z=rr'`$, $`\Delta=hr'-h'r`$ after expansion. The terms with $`\Delta=0`$ force $`r=r',h=h'`$ since $`H<S`$, and cost

~~~math
                        O(U^2S^2 FH).                               \tag{4}
~~~
For $`\Delta\ne0`$ complete j by Poisson. Its factor is

~~~math
       \frac Uc\sum_{m\in\mathbb Z}\widehat\psi_2(mU/c)
                            S_K(m\bar z,a f\Delta;c),\qquad (c,z)=1 .
~~~
As in PC, the zero mode by Ramanujan sums costs $`\ll X^{o(1)}U S^2 F H^2`$. Truncate the remaining modes to $`0<|m|\le X^\epsilon S`$ at negligible cost. Split signs and dyads $`|m|\asymp M`$, $`n=|f\Delta|\asymp D'`$, with upper bounds

~~~math
             M\ll X^\epsilon S,\qquad D'\ll F H S,\qquad
             FH/S\ll X^{2u+s-1+4\epsilon}\ll X^{-.06}.               \tag{5}
~~~
Use a unit interval for the first dyad when necessary. With signs understood define

~~~math
 b_{n,z}=\sum_{\substack{rr'=z,\ f(hr'-h'r)=\pm n\\
                   f\le F,\ h,h'\le H'}}\lambda'_r\overline{\lambda'_{r'}}.
~~~
All original conditions on $`r,r'`$ except $`(z,c)=1`$ belong in this coefficient. In particular $`(z,A)=1`$. The elementary bound needed below is

~~~math
      \sum_z\|b_{\cdot,z}\|_2^2
                \ll X^{o(1)}S^2 H^2 F\,\rho_D,\qquad
       \rho_D=\frac{D'}{F H S},\qquad \rho_M=\frac MS .               \tag{6}
~~~
In fact for distinct primes, fixed z and n give at most $`\tau_0(n)`$ choices of f, two orders of the primes, and at most one pair $`h,h'`$ per order by $`H<S`$. After summing z, bound the count per f by enumerating $`hr'\ll HS`$ and the nonzero difference of size at most $`2D'/f`$, then factoring both products. The sum costs $`X^{o(1)}H S D'`$. For $`r=r'`$ the multiplicity at fixed z and n is $`\le H\tau_0(n)`$; per f there are $`O(S H D'/(fS))`$ choices using $`0<|h-h'|\le 2D'/(fS)`$. This suffices since $`H<S`$. In particular (6) is valid also in short dyads.

## 3. The long single coefficient and the short fourth moment

For this section fix a level z, trivial character, and orthonormal Maass basis simultaneously diagonalizing Hecke operators away from z. In Whittaker convention write $`c_{\pi,\mathfrak a}(n)=\sqrt{|n|}\rho_{\pi,\mathfrak a}(n)`$ at a cusp, and use the measure $`d\omega_\pi=1/\cosh(\pi t_\pi)`$ on this discrete basis, with the usual meaning of $`\pi`$ in the hyperbolic cosine. All formulas below allow the old space. The estimate needed for $`T\ge2`$ and $`(a_0,z)=1`$ is

~~~math
 \sum_{|t_\pi|\le T}|c_{\pi,\infty}(a_0)|^2\,d\omega_\pi
          \ll X^{o(1)}(T^2+\sqrt{a_0}/z),\qquad
                         1\le a_0\le X^{1+\epsilon}.                \tag{7}
~~~
Here and in the spectral bounds any fixed arbitrarily small power of X may replace $`X^{o(1)}`$, with its corresponding constant.

For (7) use [Humphries's pre-Kuznetsov formula, §2](https://arxiv.org/pdf/1609.06740#page=6) at $`m=n=a_0`$, weight 0 and level z, and [Lemmas 6.1 and 6.2](https://arxiv.org/pdf/1609.06740#page=18). Integrate the pre-formula on $`0\le r\le T`$ with the weight proportional to $`r|\Gamma(1+ir)|^{-2}`$. The resulting spectral weight is a constant multiple of $`h_{0,T}(t)/\cosh(\pi t)`$. It is nonnegative, and $`\gg1/\cosh(\pi t)`$ on the designated range, also on the exceptional interval $`|\Im t|\le7/64`$ by the displayed integral in Lemma 6.1. The continuous diagonal is nonnegative and may be discarded. The diagonal term costs $`O(T^2)`$. For clarity the absolute off-diagonal after Lemma 6.2 and Weil is at most a constant times

~~~math
   \sum_{\substack{c\ge1\\z\mid c}}
     \frac{\tau_0(c)(a_0,c)^{1/2}}{\sqrt c}
     \min\left(\sqrt{\frac{a_0}c},
            \frac{a_0}c(1+|\log(a_0/c)|)\right).
~~~
Use the first entry for $`c\le a_0`$ and the second thereafter. For a dyad $`c\asymp C_0`$, expand the gcd over $`j\mid a_0,j\mid c`$ with weight $`\sqrt j`$. The count is $`O(C_0/(zj))`$ since $`(z,a_0)=1`$ and c is positive. Thus after the divisor bound the dyadic gcd cost is $`\ll X^{o(1)}C_0^{1+o(1)}/z`$. Summing the two ranges proves (7). Normalizations here use [the same Whittaker expansion](https://arxiv.org/pdf/1609.06740#page=5) with the factor $`\sqrt{mn}`$ in the pre-formula.

Let $`a_m`$ be arbitrary one-bounded coefficients on $`m\asymp M`$ with $`(m,z)=1`$. For $`(a_0,z)=1`$, put

~~~math
  \mathscr L_\pi=\sum_m a_m\lambda_\pi(m),\qquad
  c_{\pi,\infty}(m)=c_{\pi,\infty}(1)\lambda_\pi(m)
                                      \quad ((m,z)=1).
~~~
The latter identity is still valid when the first Fourier coefficient of an old vector vanishes. In this subsection $`z\asymp S^2`$ and $`M\ll X^\epsilon S`$. By the Hecke relations
$`\mathscr L_\pi^2=\sum_{k\ll M^2} b^*_k\lambda_\pi(k)`$, supported on $`(k,z)=1`$, with

~~~math
 |b^*_k|\le \tau_0(k)\,2M/\sqrt k,\qquad
                     \sum_k|b^*_k|^2\ll X^{o(1)}M^2.
~~~
Indeed write $`m=dv,m'=dv', vv'=k`$ in each term of the multiplication formula. The ordinary spectral large sieve at infinity on dyads up to $`O(M^2)`$ now gives

~~~math
 \sum_{|t_\pi|\le T}|c_{\pi,\infty}(1)|^2 |\mathscr L_\pi|^4 d\omega_\pi
           \ll X^{o(1)}(T^2+M^2/z)M^2 .
~~~
The other fourth moment uses $`|\lambda_\pi(a_0)|^2\ll X^{o(1)}a_0^\vartheta`$ and (7). Cauchy on these two moments, **both at infinity at exactly the same level**, proves

~~~math
 \sum_{|t_\pi|\le T}
       |\lambda_\pi(a_0)|^2\left|\sum_m a_m c_{\pi,\infty}(m)\right|^2 d\omega_\pi
 \ll X^{\epsilon+o(1)} T^2 M\,a_0^{\vartheta/2}
                              (1+\sqrt{a_0}/z)^{1/2}.               \tag{8}
~~~
No individual estimate for an old vector normalized to have first coefficient 1 has been used.

## 4. Pairing the two cusps

For each z the cusp pair is $`\infty,0`$ with the Fricke scaling at 0. The moduli are $`c\sqrt z`$ with $`(c,z)=1`$; the corresponding sum is exactly $`S_K(m\bar z,\pm A n;c)`$. For instance [Drappeau, Lemma 4.3](https://arxiv.org/pdf/1504.05549#page=10) at $`s=1,r=z`$ gives the cusp 1 with phase $`e(\pm A n/z)`$; its scaling matrix is translation by 1 times the Fricke matrix times translation by $`1/z`$, removing this phase at 0. Apply [Drappeau, Lemma 4.5](https://arxiv.org/pdf/1504.05549#page=12) as in LC §§2–3. After extracting $`1/S`$ from $`U/c`$ the weight has bounded scaled derivatives. Fourier separation in $`\log(m/M),\log(n/D')`$ costs a summable integral of unit phases as there. Put

~~~math
                   Z=\frac{C\sqrt z}{4\pi\sqrt{A M D'}}.
~~~
The test support is at argument $`\asymp1/Z\ll X^{2\epsilon}`$ since $`FH\asymp U^2S^2(\log X)^5/X`$ up to bounded factors. We restore the external trace factor $`C\sqrt z/S\asymp U S`$ at the end.

For the Maass forms we use the unramified Hecke inverse identity

~~~math
 c_{\pi,0}(\pm A n)=
  \sum_{d\mid(A,n)}\mu(d)\lambda_\pi(A/d)c_{\pi,0}(\pm n/d).          \tag{9}
~~~
Indeed the Fricke map commutes with the unramified Hecke operators for trivial character, so the ordinary coefficient multiplication formula applies to the transformed vector. Expanding the right side gives the coefficient at $`\pm A n`$ and cancellation by $`\sum_{d\mid j}\mu(d)=0`$ for every other common divisor j. This uses only $`(A,z)=1`$, not $`(n,z)=1`$. Thus in each term use $`a_0=A/d`$ in (8). The opposite sequence now has dyad length $`D'/d`$ and norm $`\|b_{d\cdot,z}\|_2\le\|b_{\cdot,z}\|_2`$; summing over $`d\mid A`$ costs $`X^{o(1)}`$. The real Hecke eigenvalues may equivalently be put on the conjugate leg. Unramified simultaneous eigenvectors can be chosen on the whole cuspidal space; see also [Humphries, §3](https://arxiv.org/pdf/1609.06740#page=7).

For clarity we bound the paired transforms, **before** restoring $`US`$, by

~~~math
  X^{\beta_*(s)/2+12\epsilon+o(1)}
           (1+(\rho_M\rho_D)^{-\vartheta/2})\,
                              \sqrt M\ \|b_{\cdot,z}\|_2 .            \tag{10}
~~~
Use [L, Theorems 8.1–8.2 and Lemma 8.3](https://arxiv.org/pdf/2309.08522#page=33). Ordinary-height transforms cost $`O(1+|\log Z|)`$ and beyond $`T=X^{3\epsilon}`$ the dyadic regular transforms cost $`O(T^{-5/2}+Z^{-1}T^{-3})`$, summable against $`T^2`$. Holomorphic orders beyond this cutoff decay rapidly, while the imaginary parameters contribute at most $`X^{o(1)}(1+Z^{2|\Im t_\pi|})`$. These are the same bounds as in LC §3. The low ordinary heights cost a factor $`X^{6\epsilon}`$ in the paired estimates. On the holomorphic and continuous spectrum the coefficient sieve [ABL (3.8)](https://arxiv.org/pdf/2005.13915#page=11) uses exponent zero, by Deligne and the explicit Eisenstein eigenvalues respectively (see ABL pp. 10–11). Here $`q_0=1,Q''=1`$. Their estimates therefore need only the ordinary $`T^2`$ cost, a divisor power saving convention $`X^{o(1)}`$, and the two sequence norms; $`M,D'\ll z`$. We detail both Maass ranges next.

**Smaller multiplier, $`A\le X^{.70}`$.** For regular spectra the crude estimate $`|\lambda_\pi(A/d)|\ll X^{o(1)}A^{\vartheta/2}`$ and the ordinary large sieve on each leg suffice. For the exceptional parameters use the two weights

~~~math
       Z_m=\max(1,Z\sqrt{D'/M}),\qquad
       Z_n=\max(1,Z\sqrt{M/D'}).
~~~
Their product is at least $`Z^2`$. Apply Cauchy using $`Z_m^{2|\Im t_\pi|}`$ and $`Z_n^{2|\Im t_\pi|}`$ in the respective squared sums. [L, Theorem 9.1](https://arxiv.org/pdf/2309.08522#page=35), with $`\mu(\infty)=\mu(0)=1/z`$, gives a factor at most

~~~math
       X^{o(1)} A^{\vartheta/2}
               (1+U/\sqrt A)^\vartheta
                \ll X^{.35\vartheta+o(1)}
~~~
in the paired bound relative to the two norms. Indeed $`Z_m M/z`$ and $`Z_n D'/(dz)`$ are both $`O(1+C/\sqrt{Az})=O(1+U/\sqrt A)`$ by (5), and $`u\le .34`$. Negative indices at 0 give the same large sieve by reflection. One may increase either weight parameter to 2. If a stated dyad excludes the index 1, for cusp forms the odd level permits $`\lambda_\pi(2)^2-\lambda_\pi(4)=1`$ and therefore $`|c_{\pi,\mathfrak a}(\pm1)|^2\ll |c_{\pi,\mathfrak a}(\pm2)|^2+|c_{\pi,\mathfrak a}(\pm4)|^2`$ at these cusps, paying only a constant in the weighted estimate. This proves (10) also for very small A; a pointwise use of the worst Bessel power without this step would not do so.

**Larger multiplier, $`A>X^{.70}`$.** Separate the m divisible by one of the primes of z. Their count is $`O(M/S)`$, also when the count is zero. For this shorter list the ordinary sieve, (9) with the crude multiplier bound and $`2|\Im t_\pi|\le\vartheta`$ cost

~~~math
       \ll X^{6\epsilon+o(1)} A^{\vartheta/2}
                       (1+Z^\vartheta) \sqrt{M/S}\,\|b_{\cdot,z}\|_2,
~~~
sufficient by $`Z^2\ll X/(A\rho_M\rho_D)`$, $`s\ge.22`$. On the unit m list use (8) and the ordinary sieve on the n leg in (9). The extra paired factor, apart from $`X^{7\epsilon+o(1)}`$, is at most

~~~math
     A^{\vartheta/4}(1+\sqrt A/z)^{1/4}(1+Z^\vartheta).
~~~
The middle factor costs $`X^{\max(.25-s,0)/2+O(\epsilon)}`$. The term with $`Z^\vartheta`$ uses

~~~math
 A^{\vartheta/4}Z^\vartheta
      \ll X^{\vartheta/2}A^{-\vartheta/4}(\rho_M\rho_D)^{-\vartheta/2}
      \le X^{.325\vartheta}(\rho_M\rho_D)^{-\vartheta/2}.
~~~
The term without Z is even smaller than the allowed $`X^{.35\vartheta}`$ in its multiplier. This establishes (10) uniformly throughout the required range.

## 5. Exponent calculation

Cauchy in z and (6) give

~~~math
                    \sum_z\|b_{\cdot,z}\|_2
                     \ll X^{o(1)} S^2 H\sqrt{F\rho_D}.
~~~
Since $`\rho_D\ll1,\rho_M\ll X^\epsilon`$ and $`\vartheta<1`$, inserting (10), summing dyads and restoring $`US`$ bounds all nonzero-frequency terms off the diagonal by

~~~math
            \ll X^{\beta_*(s)/2+14\epsilon+o(1)}
                         U S^{7/2} H\sqrt F.                         \tag{11}
~~~
Relative to $`U^2 S^3`$, the exponents for (4), the zero frequency with $`\Delta\ne0`$, and (11) are respectively bounded, up to $`20\epsilon+o(1)`$, by

~~~math
  2u+s-1,\qquad 2(u+s)-1.5,\qquad
               \tfrac12(u+4s+\beta_*(s)-1.5).
~~~
In (1) these are negative with fixed slack: in particular $`u+4s+\beta_*(s)\le .34+1.002+.153125=1.495125`$. This is enough for the remaining cost in PC (5), proving (2). The loss of the f congruence is real in the first exponent. No claim is made in this proof when $`2u+s\ge1`$.

