# Two large primes and one intermediate prime: four independent walls

This continues [MD](primitive-middle-divisor.md) and [TI](primitive-two-intermediates.md) on the same actual primitive-conductor measurement. We do not insert an arbitrary phase on the conductor. In particular the result does not estimate the sign of the final sum.

## 1. Statement and two reductions

Use MD §§1–3 and §7, including $`G,r,n,N,H,\kappa,\alpha,\beta,\varepsilon=\kappa/10^7`$, and $`100\chi<\varepsilon`$ for sufficiently small $`\eta`$. Let $`\mathcal D`$ denote the **original** conductors in the $`(j,m)=(2,1)`$ shape of MD (15). We prove

~~~math
      \text{MD (1) and (2) with }\mathcal D
                    \text{ in place of }\mathcal M,
             \qquad\text{at cost }O_{\rm ls}(\eta^{.93}).             \tag{1}
~~~
Thus one can restrict the HC signed sums to $`(1,0),(1,1),(2,0)`$, up to the combined error already allowed in MD. The reduction of the singly labelled terms uses [HC (6)](single-primitive-band.md), not the stronger exponent in (1). PC's absolute deletion may as before be applied last. No cost of MD's or TI's disjoint walls has to be taken again here.

Let $`t\in(.066,\alpha)`$ be the exponent of the intermediate prime and let $`a_1\le a_2`$ be the exponents of the two large primes, both $`>\beta`$. Write z for the exponent of the entire part through $`N^{.066}`$, and $`\tau=\nu k`$. These are the actual prime factors of k, each used once. Thus

~~~math
          w=t+z<\alpha,\qquad
          a_1+a_2=\tau-w,\qquad |\tau-.5|<2\chi .
~~~
Here w is a real number; denote the integer $`k/d`$ of MD (7) by $`w_0`$.

* If $`t\ge .1-100000\kappa`$, pay the original absolute cost as in TI (1). The t interval has reciprocal mass $`O_{\rm ls}(\kappa)`$; $`z<120000\kappa`$. For each fixed small part, intermediate prime and first large prime, the condition $`|\tau-.5|<2\chi`$ restricts the other large prime to reciprocal mass $`O_{\rm ls}(\chi)`$, uniformly since $`a_2>.16`$. Thus the cost is at most $`O_{\rm ls}(\eta^{.9916})`$.
* Suppose $`t<.1-100000\kappa`$ and $`3a_1-t\le .5-10000\kappa`$. Use the proof of TI §§2–3 with its $`t_1`$ replaced by t and its S by $`a_1`$, a disjoint **single** prime. Indeed $`1/6-20000\kappa<a_1<.2-36000\kappa`$. For a subproduct of representative exponent $`u\in[.4,.5]`$ the switch is still $`u=.5-t+100\kappa`$. Below it $`u+a_1>.56,\ u<.44,\ u+3a_1<1-9900\kappa`$, enough for [ADL (1)](all-difference-lift.md). Above or at it use Maynard III, Proposition 5.3 as in TI. In the absence of that subproduct the same giant or three-smooth estimates apply. Neither selected prime divides $`w_0`$ when $`q>B_*`$ because $`w_0<N^{2\chi}`$; the exponent comparisons, including $`3a_1-t`$, are integer-product inequalities. Thus the separate coefficients used for ADL have the same cost as in MD.

For the rest we have

~~~math
 \begin{split}
     &t<.1-100000\kappa,\qquad .188<a_1<.2171,\quad
                 .2-10001\kappa<a_2<.246,\\
     &a_2/2-t>89000\kappa,\qquad 0\le z<.035 .
 \end{split}                                                        \tag{2}
~~~
In fact $`a_1>(.5+t-10000\kappa)/3`$, $`a_1\le(\tau-w)/2\le a_2`$, and $`a_2\le\tau-t-a_1`$. These estimates hold for all sufficiently small $`\eta`$ in the stated iterated limit.

## 2. Distribution inputs, including the small outer modulus

In addition to the MD estimates, we use the following three inputs. They are applied at $`N/L^{10}\le X\ll N`$, with harmless constant changes to dyadic endpoints and the actual residue N. A representative exponent on the r side is normalized as in MD §2.2, so the total is exactly 1. Changes of base and dyadic rebinning cost $`o_\eta(\kappa)`$ in exponent. When converting representative inequalities with margin $`\kappa`$ to actual dyads, take the CS and TPR margin parameter to be $`\kappa/2`$; the fixed $`\varepsilon`$ remains admissible. The temporary sieve divisors have exponents at most $`\xi`$. Use MD §§2–3 to open G, bound repeated prime factors and mesh errors, and perform the sieving, projection, unit removal and $`q\le B_*`$ estimates. As there, choose the additional log cutoff after all mesh expenses. Nothing in the true four-wall estimate of §4 below uses the temporary sieve.

**Split modulus.** Use [CS §1 (3)](composite-short-slots.md) with modulus groups $`Q_0,R_0,S_0`$, the last two rough, and the short factor of r of length U rough and Siegel–Walfisz. The three modulus coefficients are separated. Put

~~~math
  s_*=\log_X S_0,\qquad v=\log_X(UR_0).
~~~
We will have $`|\log_X(Q_0R_0S_0)-.5|\le\varepsilon,\ .18<s_*<.25`$, and

~~~math
                   v+s_*\ge .5+\kappa,\qquad
                           2v+s_*\le 1-\kappa .                     \tag{3}
~~~
For $`s_*\le.22`$, [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) directly allows $`N<X^{1+\varepsilon}`$, with the three modulus factors in the order $`Q_0,S_0,R_0`$; CS §4 gives margin even at .22. For $`s_* > .22`$ use the proof of CS §4 and [H4+ §2](hecke-exceptional-interpolation.md), whose first step [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) allows the same full range of multipliers. Specifically $`U/Q_0\gg X^{\kappa-\varepsilon}`$ and the other factor of r has length $`\asymp X/U\gg X^{.59}`$. No lower bound on the exponent of $`Q_0`$ is needed: the auxiliary factor in Proposition 4.5 is 1, and $`\log_X U>0`$ is fixed away from zero at each fixed $`\eta`$. In the second error the bounds on the difference quotient and frequency are $`F,H'\ll X^{v+s_*-.5+2\varepsilon}`$, $`FH'/S_0\ll X^{-\kappa+4\varepsilon}`$. Counting the outer pairs in their retained congruence uses $`O(U^2\log X+UF)`$, which is $`O(U^2\log X)`$ even at bounded $`Q_0`$, since $`F\asymp U/Q_0`$. After Cauchy the two scales are $`UR_0,UR_0 S_0`$, without a separate bound on $`R_0/S_0`$. The combined product coefficient has at most divisor multiplicity, as allowed in CS; split supports into a bounded number of shorter intervals to make their products lie in one dyad. All subsequent upper bounds use $`|a|\le X^{1+\varepsilon}`$ inside the dispersion errors, including the small dyads in H4+, not just the external $`|a|\le X`$ in the literal statement of CS. This verifies the scale for the original N.

For high $`q>B_*`$, the primes represented by $`a_1,a_2,t`$ are intact in $`d=k/w_0`$. In the CS tests take $`S_0`$ from one of the two large primes. The $`R_0`$ group uses a prescribed disjoint sublist or **all** remaining primes of d above Z; an empty group denotes the unit. Thus the full low part a in HC is still recovered from the $`Q_0`$ group and $`w_0`$, and the other two groups are Z-rough. Their actual exponents differ by $`o_\eta(\kappa)`$ from those specified by the lists, except that using all the remaining primes above Z may lose at most $`2\chi+\rho R`$ in exponent. The split of MD §3.2 applies with three lists instead of two: fix $`w_0`$, retain the increasing order of the merged lists by strict comparisons, and use Fourier expansion of each comparison in logarithms. A product of three integers has a separated Fourier phase just as for two. All our tests on the k-primes are integer-product comparisons, clearing fixed rational powers where necessary; the r-side box representatives are fixed before imposing them. This includes the decision between successive applicable intervals. The common Dickman cutoff has its two rough phases independent of the sum on $`s,x`$; arbitrary label phases stay on $`Q_0`$. Thus the cost is $`L^{O_\eta(1)}`$, not a power of N. In counting each decomposition, $`Q_0`$ always carries the through-Y part of q; no identity with a primitive principal term has been used after restricting d.

**One smooth slot.** For a smooth slot of exponent $`b\in(.391,.435)`$ and a disjoint slot of exponent $`c\in(.174,.235)`$, MD §2.1's OSM use extends to this entire rectangle. Here we use the proof rather than the upper cutoff .4 in [OSM (1)](one-smooth-merged.md). With its first length $`K_1=N^{c+o(1)}`$, smooth length $`T_1=N^{b+O(\xi)+o(1)}`$, and the remaining length M, one has $`M\ge N^{.329}`$,

~~~math
       B_1/K_1=(Q/M)/K_1\ll N^{-.06},\qquad
       H_1/K_1=(N^\varepsilon Q/T_1)/K_1\ll N^{-.06}.
~~~
Thus the original inequality $`B_1\ll K_1 N^{-.09}`$ need only be used with .06: $`J,D'\ll N^{-.05}K_1^2`$ individually, $`JD'\ll N^{4\varepsilon+o(1)}K_1^2`$, and the counting argument of OSM §1 only needs $`H_1<K_1`$. The diagonal and zero-frequency ratios are $`O(N^{o(1)}H_1/K_1)`$ and $`O(N^{o(1)}H_1^2/Q)`$. The two scale changes with actual multiplier N are exactly those computed in MD §2.1. In OSM §§2–3 the merged leg and the other two spectra therefore apply unchanged; the relative exponent before cutoff losses is $`(c-b)/2<-.077`$. The d slot of length $`K_1`$ is odd and we remove $`(d,N)>1`$ on the measured line **before** freeing the smooth slot, as in MD §5 step 4. That d slot need not be smooth.

**Three-factor estimate.** Finally use [TPR (1)](trilinear-pair-retention.md) and [TL §1](trilinear-variable-lift.md) for the whole high modulus. With rough slots of exponents $`k',l'`$ grouped into the length of exponent $`u'=k'+l'`$, it suffices here to have

~~~math
    .51<u'<.61,\qquad 2u'-1+\kappa\le l',
                      \qquad k'+4l'<1.27 .                         \tag{4}
~~~
The fixed slack in the last condition implies TPR's version. The input convolution has the auxiliary Siegel–Walfisz property by the prime-list grouping of MD §2.2; the two factors are above the required roughness. On narrow boxes their product is confined to one dyad with freely chosen lower endpoint. No sharp joint mask is put on this convolution. Again Proposition 4.5 permits the actual N; TL §1 bounds the two resulting errors for all $`|a|\le X^{1+\varepsilon}`$, and TPR retains that internal range in both the pair count and the short spectral dyads.

## 3. Removing all but five nearly equal elementary slots

We now treat (2). In using the intervals below the exponent u refers to a subproduct of the **opened** r-slots on the normalized mesh. When several subproducts or several tests work, use the first in a fixed order. First use MD §4 on any box with a slot of exponent $`\ge .48`$. Next dispose of a box if any subproduct exponent belongs to

~~~math
 \begin{split}
   I_1&=[100\kappa,\ w+a_2/2-100\kappa],\\
   I_2&=[a_1+z+100\kappa,\ .5-a_1/2-100\kappa],\\
   I_3&=[.5-t+100\kappa,\ .5].
 \end{split}                                                         \tag{5}
~~~
Here $`w=t+z`$. For $`I_3`$ use Maynard III, Proposition 5.3 with the t prime as in TI. For the other two use (3). The following table gives the nominal exponent of the S slot, that of the R slot, and the resulting **untrimmed** u interval. In the first row the R slot takes all remaining primes of d above Z; in the others it takes precisely the primes named. The nominal endpoints round $`\tau`$ to .5.

~~~math
 \begin{array}{c|c|c}
    S&R&\text{interval}\\ \hline
    a_2&.5-a_2 &[0,\ a_2/2]\\
    a_2&a_1+t &[z,\ z+a_2/2]\\
    a_2&a_1 &[w,\ w+a_2/2]\\ \hline
    a_2&t &[a_1+z,\ .5-a_2/2-t]\\
    a_2&0 &[.5-a_2,\ .5-a_2/2]\\
    a_1&0 &[.5-a_1,\ .5-a_1/2]
 \end{array}                                                         \tag{6}
~~~
Use only points at least $`50\kappa`$ inside the two ends of the chosen row. These trimmed rows still cover $`I_1,I_2`$: consecutive overlaps in the first group have lengths $`a_2/2-z,\ a_2/2-t`$, and those in the second group have lengths $`a_2/2-t,\ a_1-a_2/2`$, all $`>200\kappa`$ by (2). The substitutions at $`\tau`$ and $`w_0`$, and the actual dyads, change the endpoints by less than $`\kappa`$. Thus $`v+s_*-.5>\kappa,\ 1-2v-s_*>\kappa`$ with room. The short product of r is grouped by MD §2.2; there is no change in its support when a modulus is split. If the first and second intervals themselves overlap, the first-test rule still counts the box only once. In the low q estimates any dependence of the choice on k is handled at fixed r box, so the summed modulus weight stays $`O_\eta(L)`$.

When no such test applies, each elementary slot is either tiny, of exponent $`<100\kappa`$, or in one of the two gaps

~~~math
 \begin{split}
  \mathsf C&=(w+a_2/2-100\kappa,\ a_1+z+100\kappa)
                                               \subset(.174,.235),\\
  \mathsf D&=(.5-a_1/2-100\kappa,\ .5-t+100\kappa)
                                               \subset(.391,.435).
 \end{split}                                                         \tag{7}
~~~
Indeed $`w+a_2/2\ge\tau/4+3w/4`$, $`a_1+z\le\tau/2+w/2-t`$, and (2) handles the other gap. The sum of the tiny exponents is $`<100\kappa`$ by a first crossing into $`I_1`$. If a $`\mathsf D`$ slot occurs, then a $`\mathsf C`$ slot must occur: two $`\mathsf D`$'s and the tiny slots cannot reach 1, and three $`\mathsf D`$'s exceed 1. Use the one-smooth estimate of §2 with that $`\mathsf D`$ slot smooth and the $`\mathsf C`$ slot as the odd d. The sizes are separated from the displayed outer endpoints by an absolute margin for sufficiently small $`\eta`$; the sieve-divisor changes preserve the required ranges.

There remain exactly five $`\mathsf C`$ slots, since $`4\cdot .235<1`$ and $`6\cdot .174>1`$. Order their exponents as $`y_1\le\cdots\le y_5`$. Put $`k'=y_1+y_2,\ l'=y_3,\ u'=k'+l'`$ at the representatives. Then

~~~math
   .522<u'\le .6,\qquad
   k'+4l'\le 1+y_3<1.235,
~~~
since the largest two exponents are at least $`y_3`$. If $`y_4+y_5-y_1-y_2\ge 100\kappa`$, then $`1-2u'+l'\ge100\kappa`$, and the change to actual dyads preserves (4). Use TPR with the first two slots together, the third separately and the remaining factors on the long side. Otherwise $`y_5-y_1<100\kappa`$ and the first-five sum is $`1+O(\kappa)`$, whence

~~~math
                          |y_i-.2|\le 120\kappa
                               \qquad(1\le i\le5).                  \tag{8}
~~~

In this last case also separate, on each elementary slot, its **whole** product of prime factors through $`N^{.001}`$. If any of these products exceeds $`N^{300\kappa}`$, take the first such slot and the first ordered crossing of that threshold. The crossing exponent is in $`[300\kappa,.001+300\kappa]`$, inside the first row of (6). Use CS there with that short factor of r. This is a selection on the prime lists of the elementary slots; the mesh crossings, coefficient bounds and grouped Siegel–Walfisz check are as in MD §2.2. It does not require smoothness of the opened slots. Only now impose the absence of these crossings on the true remaining rows.

## 4. Four reciprocal costs on the measured line

The remainder is handled before the sieve replacements and before the projection MD (7). Use (8), allowing the $`o_\eta(\kappa)`$ mesh enlargements. Write each elementary variable as $`b_i w_i`$, with $`b_i\le N^{300\kappa}`$ its entire part through $`N^{.001}`$; all its factors exceed Y. Each tiny slot has $`w_i=1`$; the five others have $`\nu w_i>.19`$. The cost in true harmonic sums of the $`b_i`$'s, allowing prime powers, is $`O_{\rm ls}((\kappa/\sigma)^{60})`$, as in MD §6.

On the k side let $`k_0`$ be its through-$`N^{.066}`$ part; thus $`k_0<N^{.035}`$, and $`a\mid k_0`$. At fixed r the complementary part has total absolute kernel cost at most

~~~math
          \prod_{N^{.066}<p\le N}(1+|\partial_p(r)|)\ll 1
~~~
by $`n=N-r>0`$ and Mertens. The coefficient bound MD (3) uses $`3^{\omega(a)}`$, **not** $`3^{\omega(k_0)}`$ on the full part through $`N^{.066}`$. Retain this distinction. Expand the absolute small-part kernel by

~~~math
             \sum_{v\mid k_0,\ v\mid n}1/\varphi(k_0/v).
~~~
Choose one of the five $`w_i`$'s, say $`w_5`$, with $`r=g w_5`$; hold all other variables fixed. Since $`(v,N)=1`$, the congruence forces $`(g,v)=1`$ and specifies one class modulo v. With $`w_5\le N/g`$ its progression length is at least $`N^{.15}`$ whenever a row is possible. The two-root upper sieve MD (12), using $`P^-g>Y`$, $`P^-w_5>N^{.001}`$ and $`P^-(N-gw_5)>Y`$, gives $`O(H/(\sigma g v))`$. This retains the true complement roughness; the squarefree condition on n may only lower this count.

At fixed $`b_i`$'s the **four other** $`w_i`$'s each have a separate interval of exponent width $`O(\kappa)`$ by (8), independent of $`w_5`$ and of one another. Each costs $`O_{\rm ls}(\kappa)`$ in reciprocal sum, by the one-root upper bound for $`N^{.001}`$-rough integers above $`N^{.19}`$ on each dyad. In this upper count each factorization carries at most the absolute constant of the Heath–Brown opening; the balanced mesh is a nonnegative partition, and the number of choices of five indices is absolutely bounded. No additional cost for a rank depending on $`\eta`$ occurs.

The remaining k harmonic cost, after the common $`\rho/\sigma`$ of MD (3), is bounded by

~~~math
 \prod_{Y<p\le Z}(1+3/p+3/(p-1))
       \prod_{Z<p\le N^{.035}}(1+1/p+1/(p-1))
            \ll_{\rm ls}(\rho/\sigma)^6\rho^{-2}.
~~~
This uses $`\sum_{v\mid k_0}1/(v\varphi(k_0/v))`$, with a locally forced a part. Consequently the absolute cost, normalized by H, is

~~~math
       \ll_{\rm ls}
          (\rho/\sigma)^7
             \frac{\kappa^4}{\sigma\rho^2}
                         (\kappa/\sigma)^{60}
             =\eta^{.9384}.
~~~
This and the thin case in §1 are sufficient for (1); the other estimates were used on the signed expression at fixed dual phase. Neither the four-wall calculation nor the increase in the number of removed shapes gives a lower bound on the remaining signed statistic.
