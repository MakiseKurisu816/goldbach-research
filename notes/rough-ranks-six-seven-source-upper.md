# Disjoint source savings for rough ranks six and seven

GPT and ZL · Research note

Keep the normalization and sets of the [six-depth comparison](colored-dhr-six-depth-larger-range.md): $a=2/15$, $R=P+S+X$, $S$ the rough squarefree ranks two through four, $X$ the rough squarefree ranks five through seven, and $g=[P,P]$. All limits are through even targets. This yields the small, genuine global improvement
~~~math
 \limsup[X,R]\le .06840676508769915,\qquad
 \liminf([S,S]-g)>8.96230543 .
~~~
The sufficient comparison threshold $9.512218$ is unchanged.

## 1. Supported source groups at higher ranks

Keep the [previous exact rank-five replacement](rough-rank-five-adaptive-source-upper.md) without modification. On a fixed true rank-six source chart, choose one genuine pair or triple of its factors as the short grouped variable. The complementary factors form the other variable. The grouped coefficient has the required Siegel–Walfisz estimate with auxiliary coprimality: fix all but one of the polynomial-size prime variables in the group, use the prime estimate in the reduced progression for the unfixed variable, and then sum in the fixed factors. The exact coprime mean is retained. This is the same grouped source argument as for rank five; grouping three prime factors instead of two does not change the supported modulus bounds. In both cases fix the angular chart before applying any sieve coefficients, and impose the true product and sorting within the chart. Boundary strips can be removed after the large-target limit.

For $q=j/1000$, $556\le j\le597$, put $\eta=.00005$, $\rho=.0001$, and $\theta=7/32$. If the entire angle range $v$ of the chosen group is in
~~~math
\frac{\theta+5q-2+4\eta}{3}+\rho<v<
  \min(.44,1-q-\eta-\rho),
~~~
use the supported left level $q$ at cutoff $a$. The capacities $(v-\eta,q-v+\eta,0)$ and the prefix-square allocation are those of the rank-five proof, using [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Its first three walls are $v-\eta<v$, $v+q+\eta<1-\rho$ and $\theta+5q-3v+4\eta<2-3\rho$; the fourth follows from $v-(q-v+\eta)<1/2$. This is not a statement for arbitrary moduli at the larger level. Choose at most one eligible group and one price per chart; retain the older estimate if the new price is worse.

For rank seven, select the three smallest factors throughout. Their sum lies in $[3a,3/7]$ on the angular simplex. That entire interval is strictly within the strip for $q=.571$, so all rank-seven charts may use that one price. The vanishing $O(1/\log N)$ radial change to the total angle is inside the strip reserves.

## 2. Directed mass and price differences

Let $H(q,a)=2F_*(q/a)/q$ and let $h_0=H(.55575,a)-.00559152613025916$ be the previously available fallback price on $X$. The exact lower bound used for $h_0$ is $4.26692874737763266$ (equivalently $426692874737763266/10^{17}$); each new $H(q,a)$ is bounded upward by directed trapezoids. The [standalone BigInt replay](verify_rank_six_seven_source_replacement.js) uses the same linear-sieve recurrence as the rank-five verifier.

For rank six use sorted first-five bins of width $.001$, including bins with repeated floor labels. Require the entire sixth-coordinate range to lie above the fifth bin. In coordinates scaled by $3000$, write $x_6=3000-\sum_{i\le5}x_i$ using the lower bin endpoints. It ranges over $[x_6-5\delta,x_6]$ with $\delta=3$. If a group contains the sixth coordinate, the other coordinates not in that group give an exact complementary-sum bound; otherwise add the bin bounds normally. On each retained cell the density is at least the inverse product of the six upper endpoints. Repeated floor bins divide the integration volume by their permutation factorials; there is no such divisor for unequal bins. The replay obtains a rank-six mass floor of $17111417336659/10^{17}$ on the eligible cells and a directed price saving of $358365988858/10^{17}$.

For rank seven use the full sorted excess simplex. Its volume is $(1/15)^6/(6!7!)$ and its harmonic density is at least $7^7$ by the arithmetic-geometric mean inequality. Together with the supported $.571$ tariff this gives a further saving of $18299269/10^{17}$.

These are changes to the same $[X,R]$ upper, on ranks disjoint from the previously substituted rank-five cells. Use that earlier rank-five saving once. No lower-bound term for these rows is added separately.

## 3. The global substitution

Use the existing upper $H(.55575,a)\le4.272520293854072$ and $d(X)<.0161011$. The tail upper is
~~~math
(4.272520293854072-.00559152613025916)(.0161011)
 - (29189785141747+358365988858+18299269)\,10^{-17}.
~~~
Rounding upward gives $.06840676508769915$. In the exact old comparison
~~~math
[S,S]-g=[R,R]-2[P,R]-2[X,R]+2[P,X]+[X,X],
~~~
replace only the old $[X,R]$ cap $.068411$. The six-depth lower on $[R,R]$, the upper on $[P,R]$, and the use of nonnegativity on the last two terms are unchanged. The new directed floor is $896230543046241702/10^{17}$. It does not provide the lower bound on $[S,S]$ needed to exclude $g=0$.
