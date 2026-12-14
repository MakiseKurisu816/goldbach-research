# A smooth trilinear estimate at target X via higher Hecke moments

Here the progression residue is **the actual integer target** $`a=X`$ throughout. There is no dispersion reduction involving a larger supremum in a. We use one Poisson summation on a smooth factor, Cauchy, and another Poisson summation, following the Type I/II approach but retaining $`a`$ in the spectral argument. For spectral normalizations see [H4 §§3–4](hecke-fourth-lift.md). The product modulus need not have any approximately quarter-sized factor.

## 1. Range and a simple sufficient interval

Let $`KMT\asymp X`$ with exponents $`k=\log_X K,\ t=\log_X T`$. Let $`r\ge2`$ be a fixed integer, $`0<\kappa<10^{-4}`$ and $`0<\epsilon<\kappa/(10^4 r)`$. Suppose

~~~math
 \begin{gathered}
  |\log_X Q-.5|\le\epsilon,\quad .25+\kappa\le t\le .4,
 \quad .10\le k\le .31,\quad b=k+t-.5\ge\kappa,\quad rb\le 2k,\\
   1.5k-.5t-.25+\frac7{64r}+(1-1/r)(.25-k)_+
                                                     \le-\kappa .    \tag{1}
 \end{gathered}
~~~
Use dyads $`d\sim K,m\sim M,q\sim Q`$ and complex coefficients $`\alpha_d,\beta_m`$ bounded by a fixed power of the divisor function, with $`(d,X)=1`$ on the first support. Also let d be odd, as is automatic for the even target here. Let W be smooth of fixed compact support in the positive reals, with each fixed derivative bounded by a fixed power of $`\log X`$. For any fixed C the following has a fixed power saving:

~~~math
 \sum_{\substack{q\sim Q\\(q,X)=1}}\tau_0(q)^C
 \left|\sum_{d,m,v}\alpha_d\beta_m W(v/T)
       \left(1_{dmv\equiv X\bmod q}
              -\frac{1_{(dmv,q)=1}}{\varphi(q)}\right)\right|
                              \ll X^{1-c(\kappa,r)} .                \tag{2}
~~~
Here v runs over positive integers. We use $`\tau_0`$ for the divisor function.

For example the whole interval

~~~math
                 .25<t\le.4,\qquad .5-t<k\le .25+.1(t-.25)          \tag{3}
~~~
works with fixed slack at the lower endpoints and with $`\epsilon`$ sufficiently small. In fact take $`r=\lfloor2k/b\rfloor\ge 2`$, so $`1/r\le b/(k+.5-t)`$. For $`k\le.25`$ the last expression in (1) is

~~~math
             (k-t)/2+(k-9/64)/r .
~~~
Here $`b\le t-k`$ and when $`k>9/64`$ we have $`(k-9/64)/(k+.5-t)<.32`$. For $`k\ge.25`$ put $`s=t-.25`$, so $`k-.25\le.1s`$. The expression is at most
$`-.35s+(7/64)(1.1s)/.35<-.006s`$.
For uniformity one can choose r on the actual dyads before applying (1); there are finitely many choices for fixed slack. If exponent rounding slightly changes the non-strict upper endpoint of (3), its proof still gives power room by the same inequalities.

## 2. The two completions at the actual target

Put $`H=X^\epsilon Q/T`$, $`B=Q/M`$. Poisson summation on v for $`(dm,q)=1`$ has zero mode $`T\widehat W(0)/q`$, and the principal term on this support is the same up to $`O(X^{o(1)}/\varphi(q))`$ by inclusion-exclusion and summation over intervals. The aggregate zero-mode error is $`\ll X^{o(1)}KM`$. Truncate $`0<|h|\le H`$ at negligible cost by smoothness. The phases are

~~~math
                          e(Xh\,\overline{dm}/q).
~~~
Only $`\widehat W(hT/q)`$ joins h to q. Separate it by partial summation with $`X^{o(1)}`$ cost since $`\int|\widehat W'|\ll X^{o(1)}`$. For each common frequency cutoff use Cauchy on $`(q,m)`$, after removing $`T/q`$. The result, apart from the preceding errors, is bounded by

~~~math
               X^{o(1)}(T/Q)(QM)^{1/2}\mathcal W^{1/2},
~~~
where with fixed nonnegative smooth dyadic majorants

~~~math
 \mathcal W=\sum_{(q,m)=1}\psi_1(q/Q)\psi_2(m/M)
     \left|\sum_{\substack{d\sim K\\(d,q)=1}}\alpha_d
         \sum_{1\le h\le H'} e(Xh\,\overline{dm}/q)\right|^2,
          \qquad H'\le H .
~~~
We split signs of h first, allowing the opposite phase as well. Dropping $`(q,X)=1`$ and the original sharp exterior weights here uses positivity. Neither step changes the fixed multiplier X. The target for the square is

~~~math
                                Q M K^2 .                           \tag{4}
~~~

Expand the square and write $`z=d_1d_2`$, $`n=h_1d_2-h_2d_1`$. The diagonal $`n=0`$ has $`X^{o(1)}HK`$ choices by factoring $`h_1d_2`$, so costs at most $`X^{o(1)}H/K`$ relatively. This saves a power by $`b\ge\kappa`$. For $`n\ne0`$ complete m:

~~~math
    \frac Mq\sum_{j\in\mathbb Z}\widehat\psi_2(jM/q)
                         S_K(j\bar z,Xn;q),\qquad (q,z)=1,           \tag{5}
~~~
using $`S_K(A,B;q)=\sum_{m\bmod q}^*e((Am+B\bar m)/q)`$. The zero mode uses $`\sum_{q\asymp Q}|S_K(0,Xn;q)|\ll QX^{o(1)}`$ by the Ramanujan bound and $`n\ne0`$, for a total cost $`\ll X^{o(1)} M K^2 H^2`$, or relative $`X^{o(1)}H^2/Q`$. This saves a power since $`t\ge .25+\kappa`$.

Truncate $`0<|j|\le X^\epsilon B`$ and split signs and dyads $`|j|\asymp J`$, $`|n|\asymp D'`$. Write $`\rho_J=J/B,\ \rho_D=D'/(HK)`$. Let $`b_n`$ be the multiplicity of n on one fixed ordered pair. As in [TL §3](trilinear-variable-lift.md), including the non-coprime pairs, we have

~~~math
                  \sum_{d_1,d_2}\|b\|_2
                       \ll X^{o(1)}K^2 H\sqrt{\rho_D}.               \tag{6}
~~~
Indeed at fixed gcd g the total count of nonzero differences in the dyad is $`\ll X^{o(1)}HK D'/g^2`$ by enumerating the two products after division by g. The individual multiplicity is $`O(1+Hg/K)`$ since the reduced coefficients are coprime. Sum the squared norms then use Cauchy with $`O(K^2)`$ pairs and $`H<K`$.

## 3. The short spectral leg to the power r

Here $`z\asymp K^2`$ is odd and $`(z,X)=1`$. Use the notation $`c_{\pi,\mathfrak a}=\sqrt{|n|}\rho_{\pi,\mathfrak a}`$ for spectral coefficients with argument n and $`d\omega`$ for the Maass spectral measure as in H4 §3. For $`A_0\mid X`$, a dyad $`J\ll X^\epsilon B`$ and arbitrary coefficients $`|a_j|\le1`$, the estimate at height $`T_0\ge2`$ is

~~~math
 \sum_{|t_\pi|\le T_0}|\lambda_\pi(A_0)|^2
    \left|\sum_{j\asymp J}a_j c_{\pi,\infty}(\pm j)\right|^2d\omega_\pi
 \ll X^{4r\epsilon+o(1)} T_0^2 J\,
            X^{\vartheta/r}(1+\sqrt X/z)^{1-1/r},\quad
                   \vartheta=7/32 .                                 \tag{7}
~~~
We check the terms sharing primes with the level rather than assuming all j are units. Split $`j=e m`$, $`e\mid z^\infty`$, $`(m,z)=1`$. The number of choices for e is $`X^{o(1)}`$: for any fixed $`h>0`$ it is at most $`(2J)^h\prod_{p\mid z}(1-p^{-h})^{-1}=O_h(X^{h+o(1)})`$ since $`\omega(z)=o(\log X)`$. For each e, $`c_{\pi,\infty}(\pm em)=c_{\pi,\infty}(\pm e)\lambda_\pi(m)`$ by the unramified Hecke identity. Let $`W_0\asymp J/e`$ be a fixed upper scale, enlarged by a constant to include endpoints. Then

~~~math
       \left(\sum_{m\le W_0}a_{em}\lambda_\pi(m)\right)^r
             =\sum_{h\le W_0^r} b_h^*\lambda_\pi(h),\qquad
       \sum|b_h^*|^2\ll X^{o(1)}W_0^r,                              \tag{8}
~~~
using zero extension on undesignated or nonunit m. All resulting h are units. For completeness the coefficient at step s satisfies
$`|b_h^{(s)}|\le X^{o(1)}(W_0^s/h)^{1/2}`$.
This is immediate for $`s=1`$. At step s write the previous index and the new index as $`dv,du`$ in the Hecke multiplication formula with $`uv=h`$. By induction the sum over $`d\le W_0/u`$ costs at most
$`X^{o(1)}(W_0^{s-1}/v)^{1/2}(W_0/u)^{1/2}`$ per factorization. Since r is fixed this proves (8).

The weighted $`2r`$ moment with weight $`|c_{\pi,\infty}(\pm e)|^2`$ is the squared spectral sum on coefficients $`b_h^*`$ placed at indices $`eh`$. Its maximal length is

~~~math
         e W_0^r\ll_r J^r/e^{r-1}\ll_r X^{2r\epsilon+o(1)}z,
~~~
because $`B=X^{k+t-.5+O(\epsilon)+o(1)}`$ and $`rb\le2k`$. Thus the ordinary large sieve [L, Theorem 8.2](https://arxiv.org/pdf/2309.08522#page=33) on dyads gives $`\ll X^{2r\epsilon+o(1)}T_0^2 W_0^r`$. The conjugate moment is bounded by

~~~math
 \begin{split}
  \sum_{|t_\pi|\le T_0}
    |c_{\pi,\infty}(\pm e)|^2|\lambda_\pi(A_0)|^{2r/(r-1)} d\omega_\pi
   &\ll X^{\vartheta/(r-1)+o(1)}
        \sum_{|t_\pi|\le T_0}|c_{\pi,\infty}(\pm eA_0)|^2d\omega_\pi\\
   &\ll X^{\vartheta/(r-1)+o(1)} T_0^2 e(1+\sqrt X/z).
 \end{split}
~~~
The first line uses $`(z,A_0)=1`$, hence $`(e,A_0)=1`$, and the Kim–Sarnak pointwise bound. For the second use the same pre-trace estimate as [H4 (7)](hecke-fourth-lift.md) but now at $`eA_0`$. In a dyad of moduli $`c\asymp C_0`$ with $`z\mid c`$, the gcd sum is bounded by

~~~math
   \sum_{j\mid eA_0}\sqrt j\, O(C_0/[z,j])
       \ll X^{o(1)} (C_0/z) \sqrt{(eA_0,z)}
       \le X^{o(1)} (C_0/z)\sqrt e.
~~~
Indeed $`(j,z)/\sqrt j\le\sqrt{(j,z)}`$. The [Humphries, Lemma 6.2](https://arxiv.org/pdf/1609.06740#page=18) dyad summation therefore gives off-diagonal cost $`\ll X^{o(1)}\sqrt{eA_0}\sqrt e/z`$; the argument needs only that $`eA_0`$ be polynomially bounded. Use parity to cover the negative indices.

Apply Hölder with powers $`1/r`$ and $`1-1/r`$ on the two estimates. Since $`W_0 e^{1-1/r}\ll J`$, summing e by Cauchy gives (7). As usual a separate singleton in the ordinary large sieve may be treated via $`\lambda(2)^2-\lambda(4)=1`$ at the odd level.

## 4. The spectral sum

Apply the $`\infty,0`$ cusp pair at level z to (5) as in [H4 §4](hecke-fourth-lift.md). In particular the condition is exactly $`(q,z)=1`$; the modulus in the trace formula is $`q\sqrt z`$, and the external factor is $`M\sqrt z\asymp MK`$. The scale is

~~~math
       Z=\frac{Q\sqrt z}{4\pi\sqrt{X J D'}},\qquad
             Z^2\asymp X^{-\epsilon}/(\rho_J\rho_D).
~~~
The latter is where it matters that the residue is X, not an unknown smaller multiplier. The weights have bounded scaled derivatives and $`1/Z\ll X^{2\epsilon}`$. Fourier separation of the remaining smooth factors in the two dyadic variables costs summable seminorms. Use the unramified Hecke inverse H4 (9) to move the multiplier from $`c_{\pi,0}(\pm Xn)`$ onto the short j leg with $`A_0=X/d_0`$ for each $`d_0\mid X`$. The n sequence is then downsampled to $`b_{d_0\cdot}`$ at scale $`D'/d_0`$, its norm no greater than the original. Use (7) and the ordinary sieve on the opposite leg, where $`D'\ll HK\ll z`$. For holomorphic and Eisenstein terms the ordinary multiplier bound of [Assing–Blomer–Li, (3.8)](https://arxiv.org/pdf/2005.13915#page=11) has exponent zero at $`(X,z)=1`$ as in H4. Here also $`J\ll z`$ from (1).

Using [L, Theorem 8.1 and Lemma 8.3](https://arxiv.org/pdf/2309.08522#page=33) as in H4 §4, the ordinary spectral heights through $`X^{3\epsilon}`$ cost at most $`X^{6\epsilon+o(1)}`$ after Cauchy; the higher dyads are summable by the same transform decay and the exceptional growth is $`\ll X^{o(1)}(1+Z^\vartheta)`$. Thus apart from $`MK`$ the estimate per ordered pair is

~~~math
 X^{\beta/2+12r\epsilon+o(1)}
            (1+(\rho_J\rho_D)^{-\vartheta/2})\sqrt J\ \|b\|_2,\qquad
 \beta=\vartheta/r+(1-1/r)(.5-2k)_+ .
~~~
After (6), $`\sqrt{\rho_J\rho_D}`$ absorbs the short-dyad losses at cost $`O(X^\epsilon)`$. Restoring $`MK`$ the nonzero off-diagonal cost is

~~~math
             \ll X^{\beta/2+14r\epsilon+o(1)}
                               M K^3 H\sqrt B .
~~~
Relative to (4) this has exponent at most
$`1.5k-.5t-.25+\beta/2+17r\epsilon+o(1)`$, which has the required margin by (1). This proves (2).

## 5. Application to actual single-high discrepancy boxes

Use the notation of [the one-high gate §5](single-high-signed-gate.md) and [HB §3](terminal-hb-overshoot.md), with $`X=N`$. On an elementary box choose any one free smooth slot of exponent t and any disjoint product of slots of total exponent k, leaving the others for m. Suppose (1) holds with fixed margins, including any needed margin to absorb the roughness removal on the smooth slot. The q range of the gate fits for fixed $`\kappa,r`$ and sufficiently small $`\eta`$. The estimate applies also without the restriction to those q, with the same width about exponent one half.

Here is one point about the residue. Write $`z_0=X^{1/(\log\log X)^3}`$. In the d product keep the support $`P^-d>z_0`$. Before applying (2), remove the terms with $`(d,X)>1`$. In the actual discrepancy for the box this costs every logarithmic saving. Indeed each affected integer $`s=dmv<X`$ shares a prime $`p>z_0`$ with X, hence the number of these integers is $`\ll X(\log X)/z_0`$. Their multiplicities cost fixed powers of divisors of s and of $`X-s`$ on the progression side, or the same on s and a fixed log power from the sum of reciprocal totients on the principal side. Apply Cauchy and the fixed divisor moments. The original interval is inset as in HB.

Remove roughness only on the chosen smooth slot by including a $`z_0`$-smooth divisor $`e\le X^\xi`$ there, where $`\xi>0`$ is arbitrarily small but fixed after the margins. The rest has every logarithmic saving by the Rankin bound of HB §3.3 and the same moment argument. Put **e into the m coefficient**, replacing $`v`$ by $`ev'`$ and grouping $`m e`$ as the new m. On each dyad $`e\asymp E`$ the old weight $`W(ev'/T)`$ is separated in $`e/E`$ and $`v'/(T/E)`$ by smooth Fourier inversion in their logarithms on compact supports. The Fourier seminorms cost fixed log powers after any fixed number of derivatives, or one can truncate the Fourier parameters at a sufficiently high log power for the Gevrey cutoffs of HB. Thus $`T/E`$ is now the smooth scale, the m coefficient is divisor-bounded up to fixed log normalization, and the product scale remains X. All inequalities allow the change $`t\mapsto t-\log_X E`$ for sufficiently small $`\xi`$ (this only decreases $`rb`$). The principal and progression conditions both use the new product. The residue remains X, **not** $`X\bar e\bmod q`$, and the number of e dyads costs only a log power. The grouped d and m dyads do not change their divisor bounds. The resulting application of (2) eliminates these discrepancies with every logarithmic saving, after the mesh costs already treated in HB.

In particular the four-slot examples $`(.330,.332,.233,.105)`$ and $`(.329,.335,.250,.086)`$ admit $`(t,k)=(.332,.233),(.335,.250)`$ and $`r=7,5`$ respectively. More generally in a four-slot box with original block counts $`(1,1,2)`$ up to permutation, let $`s\le t`$ be the single-slot exponents and $`w\le w'`$ the split pair, with total tiny exponent at most $`\xi`$. Since the original block exponents are at most $`.389`$,
$`t\ge(1-.389)/2-O(\xi)-o(1)`$. Moreover

~~~math
        w'\ge .5-t+(t-s)/2-O(\xi)-o(1).
~~~
Away from $`s=t`$ and the equality walls by more than the rounding and tiny costs, (3) applies if either $`w'`$ or s is at most $`.25+.1(t-.25)`$ (always $`s+t>.61-O(\xi)`$). Thus, apart from the indicated thin possibilities, the untreated region for this test has three slots above a quarter and the remaining slot below $`.5-t`$. An example not covered by (1) is $`(.330,.332,.290,.048)`$: choosing the small slot alone makes $`k+t<.5`$, while any other k has $`1.5k-.5t-.25>0`$. These are statements about elementary discrepancies only; no absolute or signed bound for the exceptional walls is asserted here.

