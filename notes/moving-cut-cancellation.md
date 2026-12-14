# Arbitrary weights on both sides of the physical label split

Use [MC](moving-parity-crossing.md), [FC](moving-full-compensation.md), and [the exact-v lemma, FV](moving-fibre-cancellation.md). Keep FV's fixed even target, moving exponents, left interval, good labels $`h=bQ`$, $`m=hv`$, $`n=N-m`$, full right $`M=1_{P^->W}\mu^2\sum_{d\mid\,\cdot,\ d\le B}\mu(d)`$, and $`P+V=M-S_B`$. Recall

~~~math
 L=\log N,\quad l=\log L,\quad
 \sigma=L^{-.8},\quad \eta=L^{-.8/.9995},\quad W=N^\eta,\quad Y=N^\sigma,
 \quad U=\log(1/\sigma),\quad \zeta=U^{-2},\quad Z=N^\zeta .
~~~
We upgrade the exact-v lemma: **the prime $`q_1`$ itself can now have arbitrary weight**. A global q-only principal substitution for arbitrary coefficients is not an input and would generally be false. Instead we keep every small character and exploit the original signed divisor sum. In particular this argument needs no exceptional-conductor exclusion.

## 1. Statement and precise independence

On each true good row split the label as

~~~math
   x=Qp_0 b_I,\qquad y=b_{I^c}v,\qquad xy=m.
~~~
Here I is its distinguished subset of the ordered primes of $`b_1`$. Fix any $`D_0>0`$. Let $`\mathcal C`$ be the cell index consisting of I and the cells of **all** prime coordinates of h on the multiplicative grid with ratio $`1+L^{-D_0}`$, with individual prime endpoints also cut. One may include the dyads of x,y in the index. We have

~~~math
 \boxed{\qquad
 \sum_{\mathcal C}
       \sup_{|a|\le1,\ |b|\le1}
       \left|\sum_{\substack{hv\ \mathrm{good}\\\mathrm{cell}=\mathcal C}}
                      a(x)b(y) M(N-hv)\right|
                \ll_{A,D_0} H L^{-.0125} .\qquad}                     \tag{1}
~~~
Here a,b in the supremum are arbitrary functions on integers, not the exponent or the small label product of MC. The same bound holds with $`P+V`$. This permits, in particular, the sum of absolute values **over every exact x**, or over every exact y, within every cell. More generally one may choose the signs on x after specifying a different y test per cell, and vice versa. The test $`b(y)=\mu(v)`$ is allowed since all the primes of $`b_{I^c}`$ are below Z and v has none there. The estimate does **not** allow an arbitrary function of the joint pair $`(x,y)`$; in particular it does not in general condition on the whole integer h.

By taking phases and splitting real and imaginary parts and signs it suffices to treat $`0\le a,b\le1`$, allowed to vary with $`\mathcal C`$, with a summed signed error bound on all cells. The real untreated edge and squares are removed exactly as in FV §§2,4 **once**, using the positive majorant on all labels with no masks. Thus for $`\delta=L^{-.995},\ t=L^{-.799}`$ it suffices to bound

~~~math
 \sum_{\rm good} a(x)b(y)1_{P^-n>W}
          \sum_{\substack{d\mid n\\d\in\mathcal D}}\mu(d),\qquad
 \mathcal D=\{d\le B:\ \mu^2(d)=1,\ P^-d>W\}\setminus\mathcal E,
~~~
where $`\mathcal E`$ is the untreated set in FV §§1–2. We recall

~~~math
 \sum_{d\in\mathcal E}1/d\ll\delta t/\eta,\qquad
 \left|\sum_{\substack{d\in\mathcal D\\(d,N)=1}}\frac{\mu(d)}{\varphi(d)}\right|
       \ll \delta t/\eta+O_J(L^{-J}).                                \tag{2}
~~~
This is FV (3) and the W-smooth convolution of FC §1, with the rapid reciprocal errors in FC §5.

Use the finer product boxes of FV §3, additionally splitting at the prescribed grid endpoints; the number remains $`\exp(O(l^2))`$ with constants depending on the fixed accuracy. The prescribed cell of an actual tuple never changes under freezing inside a finer box. The good Boolean on y, computed using the true v and frozen h coordinates, and the x,y weights are bounded by 1 on their respective supports. The two arguments x,y in the weights are **not** rounded. The aggregate true boundary error is therefore unchanged from FV (6). A box contributes two sequences $`\alpha_x,\beta_y`$ on dyads in $`\sqrt N L^{\pm(2A+100)}`$. Unlike FV §4 neither of them is required to be Siegel–Walfisz.

## 2. A Bessel estimate localized to the two sparse supports

Let $`T_*=\exp(l^6)`$ and $`\mathcal X`$ consist of all distinct primitive Dirichlet characters of conductor at most $`T_*`$, including the constant character of conductor 1. In each fine box there are positive bounds $`A_*,B_*`$ with

~~~math
 \sum_{\chi\in\mathcal X}
  \left|\sum_x\alpha_x\chi(x)\right|
  \left|\sum_y\beta_y\chi(y)\right|\le A_*B_*,
 \qquad
           \sum_{\rm boxes} A_*B_*
               \ll \frac NL\,L^{\alpha+o(1)},\quad
 \alpha=.8\cdot.74(1+\log(2/.74))-1 .                                  \tag{3}
~~~
The $`L^{o(1)}`$ in this formula can be replaced by a fixed power of l. The proof does not discard the sparse density by Cauchy over all integers.

For a positive-integer interval J and $`z=N^{.001}`$ or Z (eventually $`Z<N^{.001}`$), take the nonnegative Selberg square

~~~math
    U_z(n)=\left(\sum_{d\mid n}\lambda_d\right)^2,\qquad
    \lambda_1=1,\quad d\le N^{.02},\quad
    \mu^2(d)=1,\quad P^+d\le z,\qquad |\lambda_d|\le d.
~~~
It majorizes $`1_{P^-n>z}`$, and can be chosen with
$`\sum_{d,e}\lambda_d\lambda_e/[d,e]\ll1/\log z`$.
Indeed on this support put $`g(d)=1/d,\ b(d)=1/\varphi(d),\ G=\sum b(d)`$. Solve by inversion
$`\sum_{u\mid d}g(d)\lambda_d=\mu(u)b(u)/G`$ where the sum is over supported d divisible by the fixed u. Then $`|\lambda_d|\le b(d)/g(d)\le d`$, and the gcd expansion gives the quadratic form $`1/G`$. In the full product for G the expected log divisor is $`\sum_{p\le z}\log p/p\le .001L+O(1)`$, so more than half the mass survives and $`G\gg\log z`$.

For distinct $`\chi,\chi'\in\mathcal X`$, their product $`\chi\overline{\chi'}`$ is nonprincipal modulo the lcm of their conductors, by uniqueness of the inducing primitive character. Therefore

~~~math
 \sum_{n\in J}U_z(n)\chi(n)\overline{\chi'(n)}
     =O(N^{.08}T_*^2)\quad(\chi\ne\chi'),\qquad
 \sum_{n\in J}U_z(n)\ll |J|/\log z+N^{.08}.
~~~
In the first estimate each $`[d,e]`$ multiple sum vanishes if the multiplier is not a unit; otherwise there is only the incomplete last period. The square coefficient cost is $`O((\sum_{d\le N^{.02}}d)^2)`$. Thus the operator norm of the Gram matrix on these characters with weight $`U_z`$ is $`O(|J|/\log z+N^{.09})`$ by the absolute row-sum bound, since $`\#\mathcal X\ll T_*^2=N^{o(1)}`$. Multiplying the argument n by a fixed integer merely conjugates by a diagonal contraction.

On the x side write $`x=c q_1,\ c=p_0b_I q_2q_3q_4`$. For each actual allowed c, majorize the free prime in its cell interval $`J_c`$ (including the x dyad) by $`U_{N^{.001}}`$. On the y side write $`y=b'v,\ b'=b_{I^c}`$ and similarly majorize v in its allowed interval $`J'_{b'}`$, obtained from frozen h and the y dyad, by $`U_Z`$. Drop the other restrictions only in the majorants. By positivity of the Gram quadratic form, both the cardinality and the Gram norm of each actual support are bounded respectively by

~~~math
 A_*=C_1\left(\sum_c |J_c|/L+N^{.23}\right),\qquad
 B_*=C_1\left(\sum_{b'}|J'_{b'}|/(\zeta L)+N^{.12}\right)
~~~
for a sufficiently large fixed constant $`C_1`$. Indeed $`c<N^{.12}`$ from $`q_1>N^{.38}`$ with fixed slack in the label range, and $`b'\le N^{a}=N^{o(1)}`$. The Gram matrices of the enlarged lists dominate those of the restricted supports even when the latter have missing or repeated arithmetic patterns. The actual slot decompositions on each side are unique. By duality the squared character moments of $`\alpha,\beta`$ are at most $`A_*^2,B_*^2`$, since their squared sequence norms are bounded by the respective support sizes. Cauchy on characters gives the first assertion in (3).

To sum the two masses, both uninflated length sums are $`O(N^{1/2+o(1)})`$ per box by the harmonic bound over cofactors and the dyad lengths. Hence all the additive errors $`N^{.23},N^{.12}`$ cost $`O(N^{.75})`$ in total, even with the box count. Sum over the x,y dyads by interval partition, and fix all actual small slots, I and $`q_2,q_3,q_4`$. For each $`q_1`$ cell the v length is $`O(N/(p_0 b_1 q_2q_3q_4 \widetilde q_1))`$, where the tilde denotes the representative. The total over the allowed $`q_1`$ cells of their length divided by $`L\widetilde q_1`$ is $`O_A(l/L)`$, since their log widths together lie in the MC physical interval of width $`2Al/3`$ in natural logarithms, enlarged by $`O(kL^{-T_0})`$ at its endpoints. This bound uses the full interval for $`q_1`$ after summing dyads, and real lengths; rounding was covered above. Other primality or comparison tests need only decrease the count. The reciprocal masses of $`p_0,q_2,q_3,q_4`$ are bounded by constants. For the k ordered primes of $`b_1`$, including the choice of I, their reciprocal cost is at most

~~~math
       \frac{(2U+O(1))^k}{k!}
             \ll \exp\!\big(.74(1+\log(2/.74))U\big)
~~~
by Mertens and Stirling. Each list of these primes belongs to just one finer tuple of cells for fixed I; multiplying by the number of boxes here would be incorrect. Combining yields

~~~math
   \sum A_*B_*\ll \frac{N}{\zeta L}\frac{l}{L}
                       \exp\!\big(.74(1+\log(2/.74))U\big)+O(N^{.75}),
~~~
which proves (3); the only extra factor required is $`O(l^3)`$.

## 3. Keeping all the small characters before summing d

Separate the two signs of d, apply the adjacent Bonferroni brackets of FV §1 to $`n/d`$ through W, omitting primes of N, and use the same modulus $`dc`$, now writing c for the **sieve** variable. It is coprime to d. The direction of each bracket is chosen according to the sign and the desired upper or lower estimate. Both bracket expressions can use the same fine partition. The transition from the true to the boxed counts, including this signed expansion, is covered by FV (6), since $`dc`$ uniquely determines d,c. All errors called rapid below are $`O_J(NL^{-J})`$ for any desired fixed J, with the fineness of the boxes chosen accordingly.

Use FV (2) on the lift classes and set $`q=dc,\ r=1`$ on the ordinary class. All cases now have a comparison to

~~~math
                 \frac1{\varphi(r)}
                    \sum_{xy\equiv N\ (q)}\alpha_x\beta_y,\qquad
                     q\le\sqrt N e^{-L^{.005}/2}.
~~~
Here $`(dc,N)=1`$, $`(q,r)=1`$, and r is 1 or has every prime above $`Z_1=\exp(L^{.001})`$. The lift error is rapid, as in FV. Expand the q residue by characters. The contribution of primitive conductors $`s>T_*`$ is rapid **without any hypothesis on either sequence**. Indeed use the large-conductor part of FC §3: at $`s\sim S_0,\ q=h_0s`$, absorb the $`h_0`$ unit restrictions on the two lists, and Cauchy plus the primitive multiplicative large sieve gives

~~~math
 \ll \frac{L^{O_A(1)}}{\varphi(h_0)}
             \left(N/S_0+N^{3/4}+S_0\sqrt N\right).
~~~
Summing over $`h_0`$, dyads and all boxes, and allowing the sum of absolute coefficients $`\ll L`$ from the possible r at each q, is harmless since $`T_*=\exp(l^6)`$ and $`L^{.005}\gg l^6`$ eventually.

For each remaining primitive $`\chi`$ of conductor $`s\le T_*`$, we have exactly

~~~math
              s\mid q\quad\Longleftrightarrow\quad s\mid c .
~~~
Indeed no prime through $`T_*`$ can divide d or r. In the numerator one can drop the further unit condition at q: the loss at a given boxed m is at most $`O(L^2/Y)`$ in reciprocal modulus weight as in FV §4, since every prime of m exceeds Y. Even multiplying by $`O(T_*^2)`$ and the box count gives rapid error. Thus, **after** lifting, the coefficient of

~~~math
    \overline{\chi(N)}
        \left(\sum_x\alpha_x\chi(x)\right)
        \left(\sum_y\beta_y\chi(y)\right)
~~~
is independent of the two lists and is exactly the following, up to the already charged errors:

~~~math
 \sum_{\substack{d\in\mathcal D\\(d,N)=1}}
         \frac{\mu(d)}{\varphi(d)}\,C_s(K_d),\qquad
 C_s(k')=\sum_{\substack{c\ {\rm squarefree},\ P^+c\le W,\ (c,N)=1\\
                         s\mid c,\ \omega(c)\le k'}}
                          \frac{\mu(c)}{\varphi(c)} ,                  \tag{4}
~~~
where $`K_d`$ is either $`2\lceil l^2\rceil`$ or one more. This regrouping uses every sieve c for each retained d, in particular the fact that the untreated exceptional set depends on d alone.

Uniformly in s and in both orders we have, for every fixed J,

~~~math
 C_s(k')=
 \begin{cases}
 \displaystyle
 \frac{\mu(s)}{\prod_{p\mid s}(p-2)}\,\mathfrak S(N)V_0(W)+O_J(L^{-J}),
                  &s\text{ squarefree},\ (s,N)=1,\\
 0,               &\text{otherwise}.
 \end{cases}                                                        \tag{5}
~~~
Indeed the absolute omitted sum over **all** c of rank greater than $`2\lceil l^2\rceil`$ is rapidly small, by the exponential series with mean $`\sum_{p\le W,p\nmid N}1/(p-1)=O(l)`$. The restriction $`s\mid c`$ can only reduce this tail. In the full product a forced prime p of s changes the local factor from $`1-1/(p-1)`$ to $`-1/(p-1)`$. These primes are odd since N is even. The ratio per prime is $`-1/(p-2)`$, of modulus at most 1. The unfixed product is $`\mathfrak S(N)V_0(W)(1+O(L/W))`$ by FC §5.

The rapid terms in (5) are **not** summed against the number of characters. By (3) and $`\sum_d1/\varphi(d)\ll L`$ their total cost, with the character sums still attached, is rapid. The main term in (5) does not depend on the sign of d. Recombine the two signs **before** using absolute values, for either side of the bracket. Equations (2)–(5) give the bound

~~~math
 \ll \mathfrak S(N)V_0(W)\frac{\delta t}{\eta}
              \frac NL L^\alpha l^3+O_J(NL^{-J})
      \ll H\,L^{\alpha-.995-.799+1.6/.9995}l^3+O_J(NL^{-J}).
~~~
The exponent is $`-.0126022539\ldots`$, strictly less than $`-.0125`$ even after absorbing the fixed log-log power for sufficiently large N. Adding FV (4) and then the $`S_B`$ majorant of FC (3) proves (1) in both versions.

## 4. Interpretation

For example, let $`E_x`$ denote the actual sum over good labels with that exact x of the small-gap term
$`-1_{\gamma\le.048}V(N-hv)`$ less $`P(N-hv)+1_{\gamma>.048}V(N-hv)`$, each multiplied by the **same** chosen function of y of modulus at most 1. Then $`\sum_x|E_x|\ll H L^{-.0125}`$. The corresponding statement with x,y exchanged holds too. The previous small-gap offset is thus robust to the exact prime $`q_1`$ information on its own side. The proof uses the full signed d-prefix and does not give a new positive lower bound for prime pairs or for an individual high-gap packet.

