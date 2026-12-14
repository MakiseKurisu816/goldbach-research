# Four disjoint signed contributions on the finite composite square

The [rank-25 finite composite square](finite-composite-self-correlation.md) approximates the actual prime-pair mass with absolute error at most $`4.66\times 10^{-7}+o(1)`$. The following lower bounds concern selected actual symmetric subsets of that square. Select all subsets by the **smaller summand**. Pairings with both signs on the other arm are retained, so these are net contributions, not positive-product counts.

| Smaller-summand subset | Directed net lower bound (up to $`o(1)`$) |
|---|---:|
| Expanded two-tag gate, **replacing** the original two-tag gate ([proof](expanded-two-tag-signed-core.tex), [replay](verify_expanded_two_tag.py)) | 1.75211 |
| [Three-tag gate](three-tag-symmetric-core.md) | 0.44045 |
| Four-tag gate below ([replay](verify_four_tag_signed_core.py)) | 0.01852 |
| [Higher second factor gate](larger-second-tag-signed-core.md) | 0.0627227 |

Their combined net contribution exceeds **2.27380**, up to $`o(1)`$. The union uses disjoint sets; the older two-tag bound 1.3518 is not an additional contribution.

## Disjointness

In the expanded two-tag gate $`x<y`$, $`T=x+y`$, $`D=1/2-T`$, and the third exponent must exceed $`\max(y,D/3)`$, while $`y<D/2`$. The three-tag gate forces the third exponent $`z<D/3`$. For the four-tag gate, write $`z,w`$ for the third and fourth angles and $`Y_4=1-x-y-z-w`$. Then $`13w<2Y_4`$ implies $`17z\le15w+2z<2(1-T)`$, whereas the expanded two-tag gate requires $`z>\max(T/2,D/3)\ge(1-T)/8`$. The three-tag and four-tag gates are disjoint since $`13w<2Y_4`$ implies $`15w<2(Y_4+w)`$, contrary to the residual lower wall in the three-tag gate. Finally, the higher-second-factor term requires $`T+2y>.5`$. That contradicts the $`y<D/2`$ wall in the expanded two-tag gate, the $`T+3z<.5`$ wall in the three-tag gate, and the total four-tag cap $`5/18`$ in the four-tag gate.

The complement could still contribute enough negative mass to cancel this union. In particular failure to pass the rank-25 sufficient threshold forces a complementary contribution at most $`0.000000466-2.27380+o(1)`$. No lower bound excluding that case is obtained here.

## Four-tag band

Retain exactly the normalization, notation, and unconditional inputs of
the three-tag calculation. For the ordered four least tags $`x<y<z<w`$
in base $`N`$, now put $`U=x+y+z+w`$, $`Y=1-U`$,
$`D=1/2-U`$, $`a=2Y/13`$, $`b=D/2`$. Select squarefree integers
of rank 5 through 7 with
$
 x>\delta,\qquad U<5/18,\qquad w<a,\qquad P^-(R)>N^a,
$
where $`R`$ is the remaining quotient. Call this set $`\mathcal S_4`$.
The three-tag test fails since $`13w<2Y`$ implies
$`w<2(Y+w)/15`$. The two-tag test fails since $`5z<5w<Y`$,
giving $`6z<1-x-y`$. This gives an additional disjoint contribution
$`>.01852+o(1)`$ on the **smaller** summand.

For $`a\le v\le b`$ require survival to $`N^v`$. The three pointwise
bounds for $`-Q/(xyzw)`$, up to $`o(1)`$, have common minimum
$
 c(U,v)=\min\left\{
 32(360Y^2-36),\ 46080v(Y-v),\
 \frac{92160v^2(Y-2v)}{\sqrt{U^2+2v^2+(Y-2v)^2}}
 \right\}.
$
Indeed at rank five delete the first four uniforms in the three-tag
argument: the remaining uniform has absolute moment $`Y/2`$ and
density $`1/(2Y)`$ at zero. The ranks six and seven follow from the
same product minimum and square-sum maximum as before. All entries
are positive and nondecreasing in $`v`$ since $`v\le Y/4`$.

The ordered section of four tags at sum $`U`$, each in $`[e,a]`$,
is
$
 A_e(U,a)=\frac1{144}\sum_{i=0}^4(-1)^i\binom4i
       (U-ia-(4-i)e)_+^3 .
$
The same layer argument with all ranks present and the lower sieve
$`2\le D/v\le13/4`$ gives
$
 \int_0^{5/18} A_\delta(U,a)\int_a^b
           \frac{4c(U,v)}{v(D-v)}\,dv\,dU\ \ge\ .0399566113242
$
as the gross lower bound for twice the smaller-side prime pairing,
up to $`o(1)`$. The four tags are unique since the quotient is
rougher than the fourth. Their combined modulus with the sieve
divisor is still below $`N^{1/2-\epsilon}`$.

The quotient has at most six factors. Subtract all the charged
weight from the unwanted quotient ranks $`j=4,5,6`$ using the
same switched $`8d`$ upper price on the opposite prime. For
$`v_j=\min(b,Y/j)`$, these costs total at most
$
 \sum_{j=4}^6 8\int_0^{5/18} A_0(U,a)c(U,v_j)
 \frac{13(13-2j)^{j-1}}{2^{j-1}(15-2j)(j-1)!\,j!\,Y}\,dU
 \ \le\ .0214356576992 .
$
This is the residual translated-simplex estimate, not a sign
assumption on ranks eight through ten. The symmetric signed
contribution on $`\min(n,m)\in\mathcal S_4`$ is therefore at least
$`.018520953625-14000\cdot44\cdot10^{-12}+o(1)>.01852+o(1)`$
by the same compact zero-slope transfer and tail bound. This adds to the other disjoint contributions in the table above; it is not a lower bound on the entire square.

The [four-tag verifier](verify_four_tag_signed_core.py) uses 384 cells on each of
$`18U/5`$ and $`(v-a)/(b-a)`$, and directed roundings at
$`10^{13}`$. The area is symmetric unimodal in $`U`$ for a fixed wall;
for the upper area use the larger wall and the closest point to its
center $`2a`$, for the lower use the smaller wall and the lesser endpoint
value with $`e=10^{-6}`$. The root and numerator bounds follow the
same directions as in the three-tag calculation.


## Reduction of the adverse contribution to smaller rank-two and rank-three positives

Put $`W=W_{25}`$ and $`W_\pm=\max(\pm W,0)`$. Define the genuine signed statistic
$$
Z_{23}=2[\,W_+1_{n<N/2,\ \Omega(n)=2\ {\rm or}\ 3},\, W_- - W_+\,].
$$
All negative smaller-summand rows may be treated together by the compact zero-slope transfer. Indeed
$$
2[-W_-1_{n<N/2},W]=2[W_-1_{n<N/2},P]+2[W_-1_{n<N/2},C_{25}]+o(1).
$$
The first term includes the four disjoint nonnegative prime pairings already measured. The absolute error for the second term is less than $`2\cdot12000\cdot44\cdot10^{-12}+o(1)`$, by the one- and four-tag upper prices in the finite-square proof.

For the positive smaller-summand ranks other than two and three, the same transfer prices the entire part against $`P`$ and $`C_{25}`$, rather than pricing its positive and negative products separately. Rank four has exact positive angular mass
$$
d(W_{4,+})\le\frac{16\pi}{15\cdot20^{3/2}}<.03747.
$$
To see this, in the simplex $`\sum_i x_i=1`$ the weight is $`192\prod_i x_i(3-10\sum_i x_i^2)_+`$. The harmonic denominators cancel. The positive set is a three-dimensional ball of radius $`1/\sqrt{20}`$ about $`(1/4,1/4,1/4,1/4)`$, contained in the simplex; projection onto the first three coordinates scales its Euclidean volume by $`1/2`$. Integrate the positive quadratic on that ball and divide by $`4!`$. The rank-five, six and seven weights are nonpositive by the [exact sign formulas](quarter-rough-finite-rank-taper.md#signs-at-the-retained-ranks) and even ranks at least eight vanish. The remaining positive angular mass above rank seven is at most .005074. Ordinary product BV and the prime-arm upper sieve charge at most $`8(.03747+.005074)`$ for these higher positive ranks in the symmetric sum; the half-interval cancels the factor two.

Use the four directed prime receipts from the linked proofs and the same $`C_{25}`$ price for the higher positive part. After the finite-square error, this yields the conservative necessary localization
$$
g\ge 1.9334-Z_{23}+o(1).
$$
For example, the directed budget is at least
\(1.75211865+.440454072966+.018520953625+.0627233270438066
-8(.03747+.005074)-4(12000)(44\cdot10^{-12})-.000000466>1.9334\).
Thus a null must have $`Z_{23}\ge1.9334-o(1)`$. This condition is not a bound on $`Z_{23}`$; the needed upper bound to exclude a null remains unproved. The four positive receipts are used once, in the first paired term, and are not added independently to this localization.


## The unconditional pointwise upper is false

The preceding necessary condition is still valid, but $`Z_{23}<1.9334`$ cannot hold uniformly over all even targets. The reason is already visible in the contribution with a smaller semiprime.

Let $`U_{23}=W_+1_{n<N/2,\ \Omega(n)\in\{2,3\}}`$ and $`U_2`$ its rank-two part. Zero-slope transfer gives $`Z_{23}=2[U_{23},P]+2[U_{23},C_{25}]+o(1)`$. The absolute error of the last paired term is less than $`2e_{25}+o(1)`$, using the same finite-square prices. Since $`U_{23}\ge U_2\ge0`$, it is enough to lower-bound the average of $`2[U_2,P]`$.

For $`X<N\le2X`$ even, multiply by $`H_N`$ before averaging. Summing over $`N`$ then simply counts actual odd squarefree semiprimes $`m`$, primes $`n>m`$, and $`X<m+n\le2X`$, with the weight $`2Q_2(m)`$. There is no reflected-distribution assumption after this summation. On compact interior radial ranges the prime number theorem on the independent variables gives densities $`d_2/\log X`$ and $`1/\log X`$, respectively. The one-arm angular mass is
$$
d_2=\int_\delta^{1/2}
 \frac{1-3(1-2x)^4+2(1-2x)^6}{x(1-x)}\,dx
 =\frac{28}{15}-O(\delta^2),\qquad \delta=10^{-30}.
$$
Remove the radial cut after taking the large-$`X`$ limit; all terms in this lower bound are nonnegative. The area of the oriented region is $`3X^2/4`$. After the factor two, its contribution is at least $`(3d_2/2-o(1))X^2/\log^2X`$.

The denominator is $`\sum_{X<N\le2X,\;2\mid N}H_N\sim3X^2/(4\log^2X)`$. Indeed, writing $`C_N=C_2\sum_{r\mid N,\ r\ {\rm odd}}a_r`$ with $`a_r`$ supported on odd squarefree integers and $`a_p=1/(p-2)`$, the mean of $`C_N`$ on even integers is $`C_2\sum a_r/r=1`$. The series converges absolutely, and the floor errors use $`\sum_{r\le2X}a_r\ll(\log X)^3`$. Partial summation gives the displayed denominator.

Thus the $`H_N`$-weighted mean of $`Z_{23}`$ has lower limit at least $`56/15-2e_{25}-O(\delta^2)`$, in particular above 3.7333. The uniform inequality $`Z_{23}<1.9334`$ is impossible. A viable strategy needs a bound conditioned on a putative Goldbach null, or a joint comparison that tracks the variation of the positive part on the same even target. This does not invalidate any of the four disjoint core lower bounds.
