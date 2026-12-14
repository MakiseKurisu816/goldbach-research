# Two intermediate primes in the residual conductor

Continue [MD](primitive-middle-divisor.md) with all its conventions, especially the strict half-lines, the **integer** label, and the order of limits. Only the conductors in MD (15) are considered here. The estimates below use [Maynard III, Propositions 5.3 and 5.4](https://arxiv.org/pdf/2006.08250#page=9), and [ADL](all-difference-lift.md) (1) with the scale check of MD §2.1.

## 1. Statement and the genuinely thin case

Write $`\mathcal C`$ for the union of the two shapes $`(j,m)=(1,2),(1,3)`$ in MD (15), with **all** the restrictions in MD §7 on the original squarefree k. We prove MD (1) and (2) with $`\mathcal M`$ replaced by $`\mathcal C`$, at cost

~~~math
                         O_{\rm ls}(\eta^{.99}).
~~~
This bound has cancellation **inside** each label; it is not an absolute sum over k. If PC's $`\Xi_{100\chi}=1`$ set has already been removed, its intersection with this test costs rapid error by PC (2). Equivalently one may remove $`\Xi_{100\chi}=1`$ last. There is no second charge for MD's two-wall term or its matching cases $`2j+m=6`$ and $`j=0,m=5`$: these are disjoint from $`\mathcal C`$.

Use $`t_1\le t_2`$ for the **two smallest** intermediate prime exponents of k and $`S=t_1+t_2`$. They satisfy

~~~math
  .066<t_1\le t_2<\alpha=.1+20000\kappa,\qquad
  S>\beta=1/6-20000\kappa,\qquad z+t_1<\alpha .
~~~
The case $`t_1\ge .1-100000\kappa`$ is paid on the original expression. Both intermediate exponents then have reciprocal cost $`O_{\rm ls}(\kappa)`$ apiece by prime Mertens, allowing the other primes above $`N^{.066}`$ at bounded reciprocal cost. All factors of exponent at most .066 have product of exponent $`z<120000\kappa`$. As in MD §7, bound their reciprocal cost weighted by the divisor count and $`3^{\omega(a)}`$ by $`O_{\rm ls}((\kappa/\sigma)^6)`$. Thus by HC (7) and MD (3) this contribution, even absolute in k, is

~~~math
  \ll_{\rm ls}\frac{\rho\kappa^2}{\sigma^2}(\kappa/\sigma)^6
                        =\eta^{.9916}.                              \tag{1}
~~~
This holds without inserting the progression identity.

## 2. The two overlapping estimates

On the rest,

~~~math
  t_1<.1-100000\kappa,\quad S<.2-80000\kappa,\qquad
         3S-t_1=2t_1+3t_2<.5-140000\kappa .                        \tag{2}
~~~
Use the same opening of G and the same progression reduction as MD §§2–3. For each elementary box, use MD §4 if there is a slot of exponent at least .48. Otherwise, if there is a subproduct of exponent in $`[.4,.5]`$, fix the first one in a predetermined order. Write u for its representative exponent, as in MD §2.2. We will use it as the short, rough Siegel–Walfisz sequence, refining into prime meshes as there. Its actual dyadic exponent $`u'`$, now in base $`X`$ with $`N/L^{10}\le X\ll N`$, satisfies $`u'=u+o_\eta(\kappa)`$.

For the high range $`q>B_*`$ of MD (7), neither selected prime is lost from $`d=k/w`$: each exceeds $`N^{.066}`$ whereas $`w<N^{2\chi}`$. The primes are also above Z. Let $`v`$ and $`s_*`$ be the exponents after grouping and changing the base, respectively for the smaller prime and their product. Then $`v=t_1+o_\eta(\kappa)`$, $`s_*=S+o_\eta(\kappa)`$. Set $`\varepsilon=\kappa/10^7`$ and take $`\eta`$ small enough that $`100\chi<\varepsilon`$. The modulus dyads have offset $`|\Delta|\le\varepsilon`$ from exponent $`.5`$.

* If $`u\ge .5-t_1+100\kappa`$, use the smaller prime as the second group in Maynard III, Proposition 5.3. The conditions

~~~math
     .5+3\Delta-v+\varepsilon<u'<.5+v-\Delta-\varepsilon,\qquad
                  3.5+7\Delta+5v<4-10\varepsilon
~~~
follow with margins $`>90\kappa`$ in the first two inequalities and $`>400000\kappa`$ in the last. Use N in both nested suprema. The modulus sum is absolute at the grouped progression-test level; one representation per q suffices. This applies after summing w with the coefficient bound in MD §3.2. The short and long coefficients on the integer r are independent of the choice of the smaller prime.

* Otherwise use the **product** of the two primes as the rough modulus slot in ADL (1). Indeed $`u'+s_* > .56,\ u'<.44`$ for sufficiently small $`\eta`$, and

~~~math
                  u'+3s_*<1-139000\kappa                            \tag{3}
~~~
by (2). When $`s_*\ge1/6`$, ADL's exponent is
$`\max\{2.5s_*-.5,\ u'+3s_*-1\}`$, which is below $`-\kappa`$. When $`s_*<1/6`$ it is
$`s_*-.25+\frac12(2u'+s_*-1)_+`$, below $`-.05`$ since $`u'<.44`$.
These conditions continue to hold for $`u\le .5-t_1+1000\kappa`$ with $`139000`$ in (3) replaced by $`138000`$. Proposition 5.3 already holds for $`u\ge .5-t_1+10\kappa`$ with the lower margin reduced to $`8\kappa`$. Thus this is a true overlap, not a touching of the permissible open intervals.

Here ADL uses its full (1), not just the smaller application range MD (4). The check at $`a=N`$ in MD §2.1 depends on $`u'+s_*\ge .5+\kappa,\ u'\le .5-\kappa`$, and the bound for the exponent in ADL (1), not on $`s_*<1/6`$. In particular $`F,H_2\ll X^{u'+s_*-.5+2\varepsilon}<X^{s_*}/2`$ and the internal multiplier $`N<X^{1+\varepsilon}`$ remains valid.

**Separation.** For ADL split off exactly these two primes; at fixed w merge the ordered lists of MD §3.2. The shape tests use individual cuts, ordering and subset-product comparisons only. The comparison $`u<.5-t_1+100\kappa`$ is a threshold on the smaller prime once the r box is chosen; ties go to the first branch above. The k-only tests can be imposed before expanding (7), with the selected split for $`q>B_*`$ then uniquely determined by the lists. The two selected primes are above Z, so a remains known from the complementary group and w. MD's joint Fourier expansions apply with precisely the same label bound, including arbitrary $`\theta_s`$. There is no additional phase on both modulus groups. The low q range uses MD §3.3 without separating the modulus weights.

## 3. When the balanced product is absent

If there is no subproduct in $`[.4,.5]`$, the same argument as MD §5 step 3 gives exactly three free slots of exponent $`>.2`$, of total $`>.9`$. Use Maynard III, Proposition 5.4 with the product of the two selected primes as the R group. After the smooth-slot sieve the remaining coefficient has exponent at most $`.1+3\xi+o_\eta(1)`$. Both admissible upper thresholds $`s_*-4\Delta`$ and $`(.5+\Delta-s_*)/2-2\Delta`$ exceed .14, by (2) and the lower bound on S. The grouped absolute discrepancy, the three freed slots and the low q estimate are handled as in MD §§3.1–3.3, with no separate cost for every sieve divisor.

These cases cover the entire opened column, with rapid error on the part outside (1). The claimed estimate follows. In particular the original signed statistics of HC can now be restricted, to the combined accuracy already stated in MD, to

~~~math
                      (j,m)=(1,0),(1,1),(2,0),(2,1).
~~~
This says nothing about the sign of that restricted sum.
