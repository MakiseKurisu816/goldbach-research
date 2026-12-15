# The variance in the residue test is larger than the target scale

Use the [asymmetric residue energy](balanced-triple-asymmetric-residue-energy.md), including its Dirichlet GRH prime input. This note evaluates the **unsigned variance**, not the shifted reflection term. Let $`A`$ be a fixed finite union of separated sorted prime-angle boxes lying strictly inside the balanced simplex; take a smooth radial factor $`0\le\rho\le1`$ of compact support in $`(0,1)`$. Use the sequence $`b(m)=\rho(m/N)1_{A,(m,N)=1}`$, with angles in base $`N`$. Fixed boxes and the compact radial support provide positive margins from all zero angles and from the upper angle $`1/2`$. The angular mass is denoted by $`d`$. Such a test with $`d>.64152`$ was [explicitly constructed](balanced-triple-mixed-term-pair-retention.md).

For $`x\in(0,1/2)`$ let $`f(x)`$ be the density in the other two angular variables after fixing **any one** slot at $`x`$, adding the three slot possibilities but counting each sorted profile only once per marked slot. Thus the marked angular density is $`f(x)\,dx/x`$. Put
$$
 I_1(f)=\int_0^{1/2}(1/2-x)f(x)^2\,\frac{dx}{x},\qquad
 I_2(f)=\int_0^{1/2}\!\!\int_0^{1/2}(1/2-x-y)_+
                         f(x)f(y)\frac{dx\,dy}{xy}.
$$
For the real primitive-frequency residue vector $`Y_q`$ in the preceding note (now formed from $`A`$ and $`\rho`$) and its nonnegative modulus weights $`a_q`$, the variance satisfies
$$
 \boxed{\quad
 \sum_{V<q\le2U}a_q\|Y_q\|_2^2
 =\frac{N}{L}\left(\int\rho(v)^2\,dv\right)
       \left(d+\frac{d^2}{2}-I_1(f)-I_2(f)+o(1)\right).\quad} \tag{1}
$$
In particular for $`d>.64152`$, the coefficient in parentheses, before $`o(1)`$, is greater than **.1964**. The variance scale is $`N/L`$, whereas the sign needed in the balanced-triple test is on the $`H=C_NN/L^2`$ scale. This explains why a bound by the absolute variance does not close that test. It does not say whether the reflection defect cancels all, some, or more than this variance.

## Use the difference diagonal instead of the shifted sum

Use the same exact delta identity with $`h=m-n`$. The arithmetic side is $`\sum b(m)^2=(d+o(1))(N/L)\int\rho^2`$, by counting the fixed prime boxes. The Fourier side now has an absolute square, with no factor $`e(-t)`$ from a target shift. For every modulus and frequency parameter the principal term is orthogonal to all nonprincipal terms upon summing over the reduced numerator: the latter are nontrivial characters lifted to that unit group and sum to zero. The logarithmically shortened moduli $`q\le V`$ have nonprincipal energy $`O(V^2 L^C)=o(N/L)`$ by the same GRH bound as before. For $`q>V`$ the exact residue formula gives the sum of the principal and centered weighted squared norms, without a cross term.

At most one prime factor of a retained $`m`$ divides $`q\le2U`$. Indeed the largest factor is below $`N^{1/2-\epsilon_0}`$ for some fixed $`\epsilon_0>0`$, and $`m\gg_\rho N`$, so any product of two factors exceeds $`2U`$ eventually. Write $`F_p(t/N)=\sum_{p\mid m}b(m)e(tm/N)`$. The Ramanujan divisor expansion now gives exactly
$$
 \varphi(q)\Pi_q(t)=\mu(q)F(t/N)+\sum_{p\mid q}p\,\mu(q/p)F_p(t/N). \tag{2}
$$
Only boundedly many primes in a modulus can be relevant for the marked sum since they are powers of $`N`$ bounded away from exponent zero. The one-variable prime-product estimate gives $`|F(0)|,p|F_p(0)|\ll N/L`$. Therefore the large-modulus principal energy is
$$
 \ll\frac{N^2}{UL^2}\sum_{q>V}\frac1{q\varphi(q)}
 \ll \frac{N}{L^2}=o(N/L).
$$
Here $`\sum_{q>V}1/(q\varphi(q))\ll1/V`$ follows by expanding $`q/\varphi(q)`$ into its positive divisor sum. The weights $`a_q\ll1/U`$ were used. To prove (1) it remains to compute the principal energy for $`q\le V`$.

## Evaluate the small-modulus principal energy

Put $`r(t)=\int\rho(v)e(tv)\,dv`$. In weighted $`L^2(|W_q(t)|\,dt)`$, uniformly on the small moduli and for contributing primes $`p\mid q`$ with $`p\nmid N`$,
$$
 F(t/N)=\frac NL d\,r(t)+o(N/L),\qquad
 pF_p(t/N)=\frac NL f(\log_Np)\,r(t)+o(N/L). \tag{3}
$$
For completeness, replace the prime measures in the fixed boxes by $`du/\log u`$ plus a discrepancy measure. Terms with one continuous and one discrepancy slot can be integrated in the continuous slot by fixing the product; the interval in the discrepancy slot is then fixed by the remaining prime and the product value. The RH prime error and partial summation give a power saving in the density, just as in the principal calculation of the [character-dispersion note](balanced-triple-pointwise-character-dispersion.md#principal-term-and-remaining-signed-quantity). The all-discrepancy term is bounded by the same multiplicative-twist and weighted additive estimates there: in the marked case the additive variable is at scale $`N/p`$, so after multiplying by $`p`$ its squared norm costs $`O((N/p)p^2(1+V/q)L^{O(1)})=O(N^{3/2}L^{O(1)})`$ since $`p\mid q`$ and $`p\le V`$. The unmarked case is the same with $`p=1`$. The completely continuous density gives (3): throughout the fixed radial support $`\log_N(m/N)=O(1/L)`$, so the interval endpoints for the remaining slots move by $`O(1/L)`$; the marked slot stays in its original half-open box. Deleting primes of $`N`$ in the other slots and repeated slots gives power-saving errors. This verifies (3) at the actual positive angle cutoffs and does not require uniformity as the boxes approach their limiting faces.

Moduli containing a square of a relevant prime $`p\gg N^{\delta_0}`$, for a fixed $`\delta_0>0`$, contribute negligibly to the principal energy: $`\sum_{p\gg N^{\delta_0}}\sum_{q\le V,p^2\mid q}1/\varphi(q)\ll L N^{-\delta_0}`$ up to a harmless fixed factor in the exponent. All other nonsquarefree moduli give zero in (2). On squarefree moduli $`\mu(q/p)=-\mu(q)`$. Replacing $`W_q(t)`$ by one against $`|r(t)|^2`$ is valid for the leading coefficient: $`q>V/L`$ has harmonically weighted cost $`O(\log L)`$, whereas on $`q\le V/L`$ the kernel error is $`O((1+|t|)/L+U^{-2})`$ and $`r`$ decays rapidly. Primes dividing the fixed target cost $`o(1)`$ in marked reciprocal mass. It follows that the small-modulus principal energy is
$$
 \frac{N}{L^2}\int\rho^2
 \sum_{q\le V}\frac{\mu(q)^2}{\varphi(q)}
           \left(d-\sum_{p\mid q}f(\log_N p)\right)^2
       +o(N/L). \tag{4}
$$

The elementary asymptotic $`\sum_{j\le Z}\mu(j)^2/\varphi(j)=\log Z+O(1)`$ follows by extracting $`\zeta(1+s)`$: the residual Euler factor is $`1+(p^{-s}-p^{-2s})/(p(p-1))`$, whose absolutely convergent coefficients have a finite logarithmic moment. For one or two marked primes in (4), coprimality of the leftover factor removes $`O(L/p)`$ or $`O(L/p+L/p')`$ of this harmonic sum; it is negligible once the subsequent reciprocal prime weights are included. The harmonic main terms for the leftover factor, divided by $`L`$, are $`1/2`$, $`(1/2-x)_+`$, or $`(1/2-x-y)_+`$ for zero, one, or two marks. Prime reciprocal summation gives from (4) the coefficient
$$
 \frac{d^2}{2}-2d\int(1/2-x)f(x)\frac{dx}{x}+I_1(f)+I_2(f)
   =-\frac{d^2}{2}+I_1(f)+I_2(f).
$$
The identity uses $`\int f(x)\,dx/x=3d`$ (three marks) and $`\int f(x)\,dx=d`$ (sum of the three angles equals one). Distinct prime marks in the square are already ordered in the double integral. Subtracting (4) from the arithmetic diagonal proves (1).

## Explicit uniform separation of scales

Without any fit, $`0\le f(x)\le h(x)=-\log(1-2x)/(1-x)`$, the single marked-slot density on the entire balanced simplex. Substitute $`u=1-2x`$ to obtain
$$
 I_1(f)\le I_1(h)=\int_0^1\frac{2u\log^2u}{(1-u)(1+u)^2}\,du
       =\frac74\zeta(3)-\frac{\pi^2}{6}<.45867.
$$
The evaluation uses the partial fractions $`\frac1{2(1-u)}+\frac1{2(1+u)}-\frac1{(1+u)^2}`$ and their integrated power series. For the second integral one has the elementary bound
$$
 I_2(f)\le I_2(h)\le2d_0(3d_0/4-1/2)<.19222,\qquad d_0=\frac{\pi^2}{12}.
$$
Indeed $`h(y)/y`$ is increasing, so $`z^{-2}\int_0^z(z-y)h(y)\,dy/y`$ increases with $`z`$ and is at most $`2d_0`$ at $`z=1/2`$. Integrate this bound with $`z=1/2-x`$ against $`h(x)dx/x`$; use $`\int h/x=3d_0`$, $`\int h=d_0`$, and $`\int xh=d_0-1/2`$. The last identity follows by integrating $`(1-x)h(x)=-\log(1-2x)`$. Consequently the variance coefficient for $`d>.64152`$ exceeds $`.1964`$. Thus even on a fixed explicit set of real composite rows, applying the bound $`|\langle Y_q,J_NY_q\rangle|\le\|Y_q\|_2^2`$ and summing with the positive weights gives an error scale larger than $`H`$ by a factor of order at least $`L/C_N`$. The unresolved task is to bound the *shift-specific* defect relative to the variance, not merely to bound the variance.

## A target-dependent weighting removes the logarithmic loss in the norm

The large norm in (1) is not intrinsic to the count. Let $`\delta_0>0`$ be a fixed least-angle bound on $`A`$, and choose fixed $`0<a<\min(\delta_0,1/4)`$. Take the usual squarefree unit Selberg coefficients with $`\lambda_1=1`$ and support $`d\le N^a`$ (use $`w=0`$ in the [short-square construction](nonradial-short-selberg-square.md#diagonal-variables)). Put $`s(n)=\sum_{d\mid n}\lambda_d`$. On the actual support of $`b`$, $`s(m)=1`$ because no nontrivial divisor lies within the coefficient support. Define the real sequence
$$
 c_N(m)=b(m)s(N-m).
$$
For every target the reflected pair count is preserved **exactly**:
$$
           \sum_m c_N(m)c_N(N-m)=\sum_m b(m)b(N-m).
$$
Both factors of $`s`$ equal one on each pair counted on the right. In contrast with the unweighted variance scale, the ordinary squared norm is now
$$
 \|c_N\|_2^2=\sum_m b(m)^2 s(N-m)^2
      =\left(\frac{2}{a}d\int\rho(v)^2\,dv+o(1)\right)H .
$$
Indeed the [ordinary product-distribution calculation for the square](nonradial-short-selberg-square.md#real-arithmetic-price), with $`w=0`$ and compact source $`b^2`$, gives exactly this main term. It uses moduli at most $`N^{2a}`$ and does not require GRH. This norm change is made before estimating the reflected count; the old circle-method principal term cannot be held fixed after the sequence is changed.

For symmetric $`\rho(v)=\rho(1-v)`$, one concrete further certificate is the reflection-symmetric vector $`r_N(m)=\rho(m/N)s(m)s(N-m)`$. It satisfies $`\langle c_N,r_N\rangle=\|c_N\|^2`$. By orthogonal projection onto the symmetric subspace of the reflection $`m\mapsto N-m`$,
$$
 \sum_m b(m)b(N-m)\ \ge\
       2\frac{\|c_N\|_2^4}{\|r_N\|_2^2}-\|c_N\|_2^2 .
$$
This is an exact lower certificate if $`\|r_N\|\ne0`$. No favorable bound for its right side is claimed. The shift-dependent weighting really removes a logarithm from the norm scale while preserving the target, but a positive margin still requires a usable symmetric component or a different sign estimate.

### An angle-floor-independent numerical norm bound

The same exact preservation can be obtained with the norm below $`78H`$, independently of how small the fixed least-angle bound of the boxes is. In the [nonradial short-square construction](nonradial-short-selberg-square.md#uniform-asymptotics-of-the-coefficients) use $`a=.249`$, the cutoff $`D=N^a`$, and
$$
 w(t)=(5/9)t^{-3/4}1_{t\ge\theta}
$$
with fixed positive $`\theta`$ strictly below the smallest relevant prime angle divided by $`a`$. The coefficient formulas there apply to this bounded piecewise continuous function: approximate it away from its one jump in the integral terms; the term taking its point value is kept exactly. On a supported balanced triple there is at most one prime at most $`D`$: two such primes would force the third above the square root for large $`N`$ on the compact radial window. Thus $`s(m)=1+o(1)`$ when there is none, and otherwise
$$
 s(m)=U_w(v)+o(1),\qquad v=\log_D p,\qquad
 U_w(v)\ge(5/9)\{v+v^{1/4}(1-v)\}\ge(5/9)v^{1/4}.
$$
Here $`b(v,t)\le vt`$ for the kernel in (4) of that construction, and $`\int t w(t)dt\le4/9`$. In particular $`s(m)`$ is nonzero on the support for all sufficiently large targets. Use $`c_N(m)=b(m)s(N-m)/s(m)`$ there and zero elsewhere. The ratios cancel exactly in the reflected pair product. The short-square main term with compact source $`b^2/s(m)^2`$ now gives
$$
 \|c_N\|^2/H=\frac{2}{a}J(w)\int\rho^2\,
               \int_A U^{-2}\,d\mu+o(1),
$$
where $`U=1`$ if there is no such prime and equals $`U_w(v)`$ otherwise. Uniform asymptotics on the fixed boxes justify replacing the actual inverse square by this angular function. By positivity of the subtracted kernel in $`J(w)`$ one has $`J(w)\le1+100/243`$. Also, with the marked density $`h(x)`$ above,
$$
 \int_A U^{-2}d\mu\le d_0+(9/5)^2
                \int_0^a\frac{h(x)}{x}\sqrt{\frac ax}\,dx
        \le .823+(9/5)^2(3.70)(.498)<6.80 .
$$
The last bound uses monotonicity of $`h(x)/x`$ and its value below $`3.70`$ at $`a=.249`$. Since $`\int\rho^2\le1`$, these bounds give the asserted strict $`78H`$ norm bound for all sufficiently large targets. The previous symmetric-projection formula was for the version **without** division by $`s(m)`$; it does not transfer unchanged to this normalized version. No positive lower bound for the normalized reflection is obtained here.
