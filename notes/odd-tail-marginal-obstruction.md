# Exact marginal twins for the high-minimum odd tail

This is a **continuous model obstruction**, not a counterexample on integers and not a statement that any fixed target realizes these measures. Its target is the remaining tail of [DB (4)](dynamic-odd-rank-balance.md). The marginal equalities below are exact at every sufficiently small fixed roughness exponent. The prime mass equals its ordinary value **one** in both models.

## 1. Observables and conclusion

Let $`0<\beta\ll1`$. A profile is an unordered list of positive prime exponents $`\mathbf t=(t_1,\ldots,t_k)`$, $`t_i>\beta`$, $`\sum_i t_i=1`$. Use the reference prime-simplex measure $`\mu_\beta`$ given on symmetric tests by

~~~math
 \int F\,d\mu_\beta=
     \sum_{k\ge1}\frac1{k!}\int_{\sum t_i=1}
                F(\mathbf t)\prod_{i=1}^k g(t_i)\,dt_1\cdots dt_{k-1},
             \qquad g(t)=1_{t>\beta}/t .
~~~
Integrate in $`k-1`$ coordinates, putting $`t_k=1-\sum_{i<k}t_i`$; the prime atom has mass one. This is the usual limiting one-variable density **relative to prime mass**, not a probability measure. Equalities at the cutoff $`\beta`$ are immaterial in positive-dimensional integrals.

For a visibility parameter $`\theta`$ a divisor observable is

~~~math
 D_F(\mathbf t)=
     \sum_{\substack{I\subseteq[k]\\s_I:=\sum_{i\in I}t_i\le\theta}}
                   F((t_i)_{i\in I}),                              \tag{1}
~~~
for every bounded measurable symmetric F on the union of the smaller profile spaces, including the empty profile. Thus the **whole subfactor profile** of a marked divisor may be tested: for example internal ordered labels, existence or counts of slots, or any number of further marked divisors whose union has exponent $`\le\theta`$. In the latter case group the tuples by their union, and include the internal sum in F. The complementary total $`1-s_I`$ is also known. A separate test of the complementary factorization, a global absence or a product of observables with union exceeding $`\theta`$ need not be of type (1). The assertion concerns linear expectations, not equality in law of the entire observation vector.

Define the half-cutoff weight and its odd tail by

~~~math
 M(\mathbf t)=\sum_{I:s_I\le1/2}(-1)^{|I|},\qquad
 P=1_{k=1},\quad R_3=1_{\{k=3,\ \max_i t_i<1/2\}},\qquad
 Z_5=1_{\{k\ge5,\ k\ \mathrm{odd}\}}M .
~~~
Off walls of zero measure the actual complement calculation gives

~~~math
                         M=P-2R_3+Z_5 .                            \tag{2}
~~~
Indeed a subset and its complement have equal signs in even rank, giving zero half sum; for a triple the value is $`-2`$ if all three slots lie below $`1/2`$, zero otherwise. This is exactly the limiting **ordinary B** test of DB; there is no two-cap deformation. A finite replacement of $`1/2`$ by $`.5-A\log\log N/\log N`$ has the same limit here for fixed $`\beta`$, as the models are absolutely continuous relative to $`\mu_\beta`$ and have no nonempty wall atom there.

**Claim.** For each of the following two parameter pairs there is a fixed $`e>0`$, independent of sufficiently small $`\beta`$, and two nonnegative measures $`\nu_-,\nu_+`$ such that

~~~math
 \begin{gathered}
 (\theta,C)=(.57,C_0)\ {\rm for\ an\ absolute\ finite}\ C_0,\qquad
          \text{or}\quad (\theta,C)=(.55,2),\\
 0\le\nu_\pm\le C\mu_\beta,\qquad
 \int D_F\,d\nu_\pm=\int D_F\,d\mu_\beta\quad\text{for every (1)},\qquad
 \int P\,d\nu_\pm=1,                                                \tag{3}\\
 \int Z_5\,d\nu_-<-e,\qquad \int Z_5\,d\nu_+>e .
 \end{gathered}
~~~
The same strict sign split holds for $`2R_3-P`$. Even the empty test has equal mass. In particular this family of exact marginals and a **separate exact prime scalar** cannot by themselves force a sign on the odd tail.

## 2. An exactly invisible parity displacement

Write $`*`$ for additive convolution on positive real exponents, $`\delta_0`$ for its unit. All series below are locally finite in convolution degree, as each non-unit factor is supported above $`\beta`$. Define

~~~math
 a=\delta_0-\exp_*(-g)=\sum_{j\ge1}(-1)^{j-1}\frac{g^{*j}}{j!}.
~~~
This is a nonnegative density: for $`t>\beta`$,

~~~math
        t a(t)=1-\int_0^{t-\beta}a(s)\,ds
                   =\varrho(t/\beta-1),                            \tag{4}
~~~
where $`\varrho`$ is the Dickman function. For the first equality distribute $`t`$ over the j slots, canceling one denominator. For the second, $`1-\int_0^x a`$ starts at 1 on $`[0,\beta]`$ and satisfies the Dickman delay equation by the first equality. Nonnegativity and the factorial bound $`\varrho(u)\le1/\lfloor u\rfloor!`$ for $`u\ge1`$ follow from $`u\varrho(u)=\int_{u-1}^u\varrho(v)\,dv`$ and monotonicity, or by induction in unit intervals.

Put $`\lambda=1-\theta`$ and truncate **the density $`a`$, not $`g`$**:

~~~math
 a_0(t)=a(t)1_{t<\lambda},\qquad
 h=-\log_*(\delta_0-a_0)=\sum_{j\ge1}a_0^{*j}/j .
~~~
Then $`0\le h\le g`$ because $`-\log_*(\delta_0-a)=g`$ by the power-series identity. The conventions are pointwise, in particular $`a_0(\lambda)=0`$. For $`0<t\le1`$,

~~~math
 0\le g-h\le(a-a_0)*\exp_*(g),\qquad
 \|g-h\|_{\infty,(0,1]}\le
       \frac{1}{\beta\lambda\,\lfloor\lambda/\beta-1\rfloor!}.      \tag{5}
~~~
Indeed bound $`a^{*j}-a_0^{*j}`$ by $`j(a-a_0)*a^{*(j-1)}`$ and sum the geometric series. The mass of $`\exp_*(g)`$ up to 1 is at most $`\exp(\int_\beta^1dt/t)=1/\beta`$.

Form the base $`\nu_0`$ by replacing the numerator $`\prod g(t_i)`$ of $`\mu_\beta`$ in every rank by

~~~math
                      \prod_i g(t_i)+(-1)^k\prod_i h(t_i).          \tag{6}
~~~
It is nonnegative and at most twice the reference measure. For an observed subset of j slots with total $`s\le\theta`$, summing (6)'s difference over all complementary slots gives the factor

~~~math
        \sum_{r\ge1}\frac{(-1)^r h^{*r}(1-s)}{r!}=-a_0(1-s)=0 .
~~~
The choice of the observed subset converts $`1/k!`$ to $`1/(j!r!)`$; its remaining factor $`(-1)^j\prod_{i\le j}h(t_i)`$ never needs estimating. This also treats $`j=0`$ and the prime atom. Hence (6) preserves **exactly** every observable (1).

On the support of $`g`$ in $`(0,1]`$ we have $`g\ge1`$, and $`k\le1/\beta`$. Consequently (5) makes the ratio of (6) to the ordinary density uniformly $`o(1)`$ on odd ranks and $`2-o(1)`$ on even ranks. In fact all odd contributions to $`\int (1+|M|)\,d\nu_0`$ vanish faster than every fixed power of $`\beta`$: use

~~~math
 \sum_{k\ge1}\frac{2^k}{k!}\left(g^{*k}-h^{*k}\right)(1)
      \le 2\big((g-h)*\exp_*(2g)\big)(1)
      \le 2\beta^{-2}\|g-h\|_{\infty,(0,1]} .
~~~
Write $`p_0=\int P\,d\nu_0=1-h(1)`$. It is nonnegative and superpower-small. This parity displacement alone does **not** meet the prime-scalar requirement.

## 3. Finite partition perturbations and their signs

Start with labeled positive fine atoms $`x_1,\ldots,x_k`$ of sum 1, each strictly below $`\lambda`$ and above $`\beta`$. For each set partition $`\pi`$ of $`[k]`$, coalesce the atoms in each block into a single prime exponent. Give the resulting unordered profile weight

~~~math
                    w_\pi=\prod_{B\in\pi}(-1)^{|B|-1}(|B|-1)! .    \tag{7}
~~~
Denote this signed sum of point masses by $`\mathcal T_k(\mathbf x)`$. For any (1) fix the observed collection of disjoint blocks before summing the other blocks. Their complement has mass at least $`\lambda`$ and therefore contains at least two atoms. The sum of (7)'s complementary factors is zero: it is the sum of signs of all permutations of the remaining labels, grouped by cycles. Thus **every** $`\mathcal T_k`$ is invisible to every allowed marginal, before any averaging. This uses the exponent bound on the whole observed union, not the number of chosen blocks.

For $`k=5`$ take two probability distributions of fine atoms about

~~~math
             x^-=(.415,.14625,.14625,.14625,.14625),\qquad
             x^+=(.2,.2,.2,.2,.2).
~~~
For example the first four coordinates vary independently uniformly by $`\pm10^{-4}`$, the last enforces the sum. All are below $`.43`$. Write $`T_-,T_+`$ for the resulting averages of (7). These finite signed measures have bounded densities relative to $`\mu_\beta`$, uniformly as $`\beta\downarrow0`$: each block-sum projection has full rank in its output simplex, as is seen by varying one atom of each block against one of the last block. The input has bounded density on a fixed compact box and all slot sizes stay bounded away from zero. Lower ranks include only the permitted prime atom as a point mass.

In either case the rank-one weight is 24. The contributions to $`R_3`$ are

~~~math
       \int R_3\,dT_- = 4\cdot2+3=11,\qquad
       \int R_3\,dT_+ =15 .
~~~
For $`x^-`$ the single large atom must stay by itself, as merging it with a small one gives more than $`1/2`$. The remaining four can form a triple and a singleton in four ways, each of weight two, or two pairs in three ways. For $`x^+`$ only block sizes $`(2,2,1)`$ qualify, with fifteen partitions. None of these inequalities changes inside the stated boxes. Formula (2) and invisibility of M now give

~~~math
          \int Z_5\,dT_-=-2,\qquad \int Z_5\,dT_+=6.                \tag{8}
~~~
Equivalently these are the actual rank-five values at the two fine profiles. For odd input rank the weights (7) are positive at every odd output rank and negative at every even one.

A three-atom version will restore the prime mass without changing either sign. It contributes $`+2`$ at the prime, $`+1`$ at $`R_3`$, and one negative pair $`(x_i,1-x_i)`$ for each atom. Its atoms all lie below $`\lambda<1/2`$, so its contribution to $`2R_3-P`$ and $`Z_5`$ is zero. We need a sufficiently spread out probability distribution of these three atoms, to ensure the physical measures stay nonnegative after this calibration.

## 4. Exact prime calibration with nonnegative measures

First take $`\theta=.57`$, $`\lambda=.43`$. For independent $`u,v`$ uniform on $`[0,1/2]`$ use

~~~math
 \mathbf a=(u,u+1/2,1-2u),\qquad
 \mathbf b=(v+1/2,1-2v,v),\qquad
 x_i=\tfrac13+.188(a_i-\tfrac12)+.002(b_i-\tfrac12).
~~~
Here, before forming the $`x_i`$, exchange the first two entries of $`\mathbf b`$ with probability $`1/2`$, independently of $`u,v`$. The $`x_i`$ sum to 1 and each lies in $`[1/3-.095,1/3+.095]\subset(0,.43)`$. The two derivative directions $`(1,1,-2)`$ and either $`(1,-2,1)`$ or $`(-2,1,1)`$ are independent in the sum-zero plane. Thus the three-slot law has bounded two-dimensional density. Let $`T_3`$ be the average of (7) for these atoms. The **sum of the three one-slot marginal densities** is at most $`3/.188`$. After averaging over the exchange, the shift seen by the first slot and by the second has exactly the same marginal distribution and is independent of u. Their unshifted intervals are adjacent, so their summed density after the common convolution is at most $`2/.188`$. The third adds at most $`1/.188`$. We use this averaged law, hence the asserted bound. No singular measure on the triple simplex is needed.

For a common constant $`e>0`$ to be chosen small, set

~~~math
       c_\beta=\frac{1-p_0-24e}{2},\qquad
       \nu_\pm=\nu_0+c_\beta T_3+eT_\pm .                          \tag{9}
~~~
Then $`0<c_\beta\le1/2`$ eventually for $`e<1/48`$. All divisor marginals remain exact, and the prime mass is exactly one by construction. In rank two use the smaller coordinate $`x<1/2`$. The reference density is $`1/[x(1-x)]`$ (the two permutations cancel the factorial), so the base density in (6) is at least $`8-o(1)`$ throughout this coordinate range. The three-atom subtraction costs at most $`1.5/.188<7.979`$ in the same units. This leaves a fixed positive margin on its compact support, also relative to the reference measure. Outside that support the unaltered even base has a uniform margin. Rank four requires no three-atom subtraction. Since $`T_\pm`$ have fixed bounded densities relative to the reference, choosing e sufficiently small, independent of $`\beta`$, keeps both even ranks nonnegative. Every odd-rank addition is positive. All ratios remain bounded by an absolute finite constant. This establishes the first domination in (3).

## 5. A sharpened version with density at most twice ordinary

Here take $`\theta=.55,\ \lambda=.45`$. Replace the triple law in §4 by the following probability measure. On the ordinary unordered triple measure with maximum coordinate $`m<\lambda`$, put weight

~~~math
            A(m)=\min\!\left(2,\frac{2}{\log(\lambda/(1-\lambda-m))}\right).
~~~
All coordinates exceed $`1-2\lambda=.1`$; the ordinary triple density on this region does not depend on sufficiently small $`\beta`$. The mass before normalization is

~~~math
           J_3=\int_{1/3}^{\lambda}
              A(m)\frac{\log(m/(1-2m))}{m(1-m)}\,dm>.508 .          \tag{10}
~~~
Indeed fix the largest coordinate m, with three choices in the labeled integral and a $`1/6`$ divisor. The second coordinate lies between $`1-2m`$ and m; integration gives (10). The following short lower sum uses rational operations only, included for reproducibility. With $`r=(x-1)/(x+1)`$ put

~~~math
   L(x)=2\sum_{j=0}^{15}\frac{r^{2j+1}}{2j+1},\qquad
   U(x)=L(x)+\frac{2r^{33}}{33(1-r^2)} .
~~~
These enclose $`\log x`$ for all arguments here. Take $`d=(.45-1/3)/128,\ a_i=1/3+id,\ b_i=a_i+d`$. A lower bound for (10) is

~~~math
 d\sum_{i=0}^{127}
    \frac{L(a_i/(1-2a_i))}{b_i(1-b_i)}
       \min\left(2,\frac{2}{U(.45/(.55-b_i))}\right)>.5088 .
~~~
For verification one may multiply each summand including d by $`10^8`$, take its integer floor, and check that the 128 floors sum to $`50\,883\,906>50\,880\,000`$. The bound uses the increasing numerator and denominator separately and the nonincreasing A.

For this weighted probability law the absolute pair cost density of $`T_3`$ at the smaller coordinate x is

~~~math
 \frac{1}{2J_3 x}\int_{1-x-\lambda}^{\lambda}
       \frac{A(\max(x,y,1-x-y))}{y(1-x-y)}\,dy
 \ \le\ \frac{2}{J_3\,x(1-x)}
~~~
for $`1-2\lambda<x<\lambda`$, and zero otherwise. Indeed $`A(\max)\le A(x)`$ if one extends the same formula to $`x<1/3`$ in this interval, and $`A(x)\log(\lambda/(1-\lambda-x))\le2`$. The uncontracted triple addition itself has density at most $`2/J_3`$ relative to the ordinary triple law. Upon multiplication by $`c_\beta\le1/2`$, both ratios are at most $`1/J_3<1.97`$. There is thus a fixed margin in rank two above zero and rank three below twice ordinary, by (5)–(6). The prime ratio is exactly one, rank four only loses mass from (7), and rank five only gains a bounded multiple times e. Taking e small as in (9) gives $`0\le\nu_\pm\le2\mu_\beta`$ on **every** rank, with exact (3).

Finally $`\int Z_5\,d\nu_0=o(1)`$ by §2 and the triple calibration has zero such contribution. Equations (8)–(9) give $`-2e+o(1)`$ and $`6e+o(1)`$ respectively. The identical conclusions hold for $`2R_3-P`$ by the same calculation. This proves the strict margins in (3).

**Scope.** The visibility condition covers all single-divisor exponent profiles up to the stated level, not residue-by-residue data on actual integers. Neither model is claimed to match additional non-divisor observables such as a prescribed triple distribution, or joint observations whose union exceeds the level. In particular this argument does not contradict a result using separate arithmetic input on a full true rank-three box. It identifies information that cannot come solely from the listed limiting marginals, even if those marginals and the prime scalar are supplied exactly.

