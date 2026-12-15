# Parity test of the five-rank correction and a two-arm probe

The [divisor-weight criterion](divisor-weight-five-rank-correction.md) uses the compact marked statistic $`B`$, its high-rank projection $`V`$, and the nonnegative compact correction $`R_+`$. The centered quantity to bound is
$$
 {\cal D}=E_\xi(V^{K,\delta},P)-2E_\xi(B^{K,\delta},R_+).
$$
The sufficient bound $`.2481`$ refers to this particular combined statistic. The following is a model calculation, not an assertion about the joint distribution of actual integers.

## The enlarged window still permits zero prime pairs

Write $`\lambda=(-1)^j`$ on rank $`j`$ and take the nonnegative reference coupling $`(1-\lambda\otimes\lambda)d_\xi\otimes d_\xi`$ in half-line units. For two tests the model excess is
$$
 E_{\rm par}(X,Y)=-d_\xi(\lambda X)d_\xi(\lambda Y).
$$
In particular its prime-pair mass is zero.

The [one-seventh parity proof](one-seventh-threshold-and-parity-null.md) applies without change to the larger marked polygon: on its support both complementary bucket angles are at least $`1/2-.1817-\sigma>0`$ after removing the Möbius divisor splits. In the signed integral $`d_\xi(\lambda B)`$ the parts belonging to the Möbius divisor are unsigned, and the two complementary buckets carry signed Dickman densities. Both densities are rapid on this range; the unsigned buckets cost at most a fixed power of $`1/\xi`$. Thus $`d_\xi(\lambda B)`$ is rapid. The mass of $`|R_+|`$ is bounded because its ranks and least angle are fixed. The compact cutoff on $`B`$ changes this conclusion only by the stated small reference rank and face tails; the model density is bounded by twice the product measure.

The projection into ranks one through three is unchanged: rank three loses precisely the triples covered by the larger polygon. Consequently the uncut model high-rank discrepancy is $`c_*-L_e`$, with $`c_*=1-2d(C)>.24814`$ and the same half-wall loss
$$
 L_e=\int_{1/2-2e}^{1/2}
 \frac{(1_{t<1/2}-F_e(t))(1-\log((1-t)/t))}{t(1-t)}\,dt .
$$
It follows that the compact combined discrepancy in the parity model approaches $`c_*`$ as the cutoffs are chosen in the indicated order. The $`R_+`$ correction does not open a margin against this model. This does not preclude an estimate on the actual fixed line that also controls data not encoded in this calibration.

## An explicit mixed test with nonzero model response

A separate, bounded-rank two-arm test distinguishes the independent angular measure from this null. On the first arm put $`S=2t_1t_2`$ on squarefree rank-two profiles and zero elsewhere. On the second arm define the signed weight $`T`$ by
$$
 T=
 \begin{cases}
 12\prod_i t_i^2 & j=3,\\
 -144\prod_i t_i & j=5,\\
 2880\prod_i t_i & j=6,\\
 0 & \text{otherwise}.
 \end{cases}
$$
There is an exact divisor-incidence description on any squarefree row. Choose two divisors. Partition the prime factors into the labels $`00,01,10,11`$ according to their memberships and write $`v_{ij}`$ for the corresponding total log angles. Sum $`(v_{00}+v_{11})^2v_{01}^2v_{10}^2`$ over the divisor choices with sign $`\mu(d_1)\mu(d_2)`$. This is exactly $`T`$. In the polynomial expansion a prime absent from the monomial cancels on summing its labels, so every prime appears and each of the three factors uses one or two primes. For three primes the assignments give coefficient 12. At rank four the contributions for the one two-prime bucket cancel: for fixed singleton labels the even bucket gives 16, the two odd choices together $`-16`$. At rank five for fixed singleton label the contribution is $`48-192=-144`$, and summing its extra angle gives one. At rank six there are 90 allocations into three ordered pairs with coefficient 32 each.

In the reference measure $`d(S)=d(\lambda S)=1`$. Elementary simplex integration gives the three contributions to $`d(T)`$ as $`1/60,-1/20,1/30`$, so
$$
 d(T)=0,\qquad d(\lambda T)=1/15,\qquad
 [S,T]_{\rm ind}=0,\quad [S,T]_{\rm par}=-1/15 .
$$
Both weights may be restricted to a fixed sufficiently small positive least angle; the displayed comparison changes by $`o(1)`$ as that angle tends to zero, since the weighted simplex densities are integrable. The required new input would be an estimate for the actual signed sum $`[S,T]`$ on the same fixed even target. For example an actual lower bound strictly above $`-1/15`$ with a fixed margin, on sufficiently small fixed compact cutoffs, would exclude this particular comparison. It would not alone exclude every possible zero-prime-pair configuration. No such arithmetic lower bound is proved here.

## A quantitative target in an existing real estimate

The [nonradial short-square note](nonradial-short-selberg-square.md#the-signed-xor-probe) already gives a real lower estimate against the same $`T`$ with a different positive semiprime weight $`R=U_2`$. Use its **full ordered** bracket and small floor, not the half-line normalization above; the model value is then $`-56/225+O(\delta)`$, since $`d(R)=28/15`$ before the floor. Writing $`J=P+U-R`$ and $`T=T_3-T_5+T_6`$ with each $`T_j`$ nonnegative, the published arithmetic lower bound is
$$
 [R,T]\ge-.4346322+[J,T_5]+[R,T_3+T_6]+o(1).
$$
Thus a fixed-target lower bound of $`.185744`$ for the **sum** of these two nonnegative credits, at the small floor specified in that proof, would separate this model using an existing arithmetic estimate. The unrestricted reference angular predictions are not such a lower bound. This highlights an explicit measurement to attempt rather than further changing the numerical threshold of a model-compatible observable.
