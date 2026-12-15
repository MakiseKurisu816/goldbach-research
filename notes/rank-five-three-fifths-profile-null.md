# A rank-five zero-prime profile passing the balanced-triple and XOR gates

This is an exact **continuous profile model**, not a counterexample on integers. It extends the [rank-four profile coupling](two-arm-profile-zero-coupling.md) from exposure $`.55`$ to exposure $`.60`$. In particular the earlier sufficient gates for excluding the opposite-parity model and the *specific rank-four model* do **not** exclude all profile nulls: the coupling constructed here satisfies both gates and still has zero mass on prime × prime.

Use the same simplex intensity $`\mu_\delta`$, prime atom $`P`$, and marked-subset observable $`D_F`$ as in the rank-four note, with $`0<\delta\le1/20`$ and the exposure wall now $`3/5`$. The accompanying [standalone rational verifier](verify-rank-five-three-fifths.py) gives a real signed kernel $`K`$ such that
$$
 K(P)=-1,\quad |K|\le\mu_\delta,\quad
 K(D_F)=0\quad\text{for every test of subsets of total angle }\le3/5.
$$
It is supported on ranks one through five with all angles strictly above $`1/20`$. Thus
$$
                 \Pi=\mu_\delta\otimes\mu_\delta-K\otimes K
$$
is nonnegative, has the correct marginals, has no prime pair, and preserves every such observation against an arbitrary full opposite profile. The statement concerns subset expectations, not arbitrary products of observations exposing more than $`3/5`$ together.

## Exact construction and replay

For $`j=3,4,5`$ let the fine angles $`x_i`$ sum to one. For each set partition of the fine labels, merge the angles in each block, and give the resulting profile coefficient
$$
                 \prod_{C\ {\rm block}}(-1)^{|C|-1}(|C|-1)! .
$$
Write $`T_j(\mathbf x)`$ for the signed sum of these point masses. With $`M=20`$, let $`a`$ be the sorted list of the integer parts of $`M x_i`$, and let $`z_a`$ be the entry of the verifier's integer array divided by $`10^6`$ (zero off the listed cells). The unnormalized kernel is
$$
 \widetilde K=\sum_{j=3}^5\frac{M^{j-1}}{j!}
                \int_{\sum_i x_i=1}z_a T_j(\mathbf x)\,dx_1\cdots dx_{j-1}.
$$
Every fine angle is in $`(.05,.40)`$ except on null boundaries. Once the exposed blocks in an observation are fixed, the unexposed fine labels have total at least $`.40`$, hence there are at least two. The sum of their partition coefficients is the sum of signs of permutations, by cycle decomposition, and therefore is zero. This proves annihilation for every observation, including the empty observation, before averaging.

For checking the bound pointwise, let $`Mt_i=b_i+u_i`$ on a sorted rank-$`r`$ output cell, with $`0<u_i<1`$ and total fractional part $`M-\sum b_i`$. If a block of size $`d_i`$ uses incoming floors $`a_\nu`$, put $`\ell_i=b_i-\sum_{\nu\in C_i}a_\nu`$. Its scaled contribution is zero outside $`0\le\ell_i<d_i`$ and otherwise is
$$
    (-1)^{d_i-1}\sum_{k=0}^{\ell_i}(-1)^k
                    \binom{d_i}{k}(\ell_i+u_i-k)^{d_i-1}.
$$
This is the convolution density of $`d_i`$ unit intervals multiplied by the cycle coefficient; its factorial cancels the convolution denominator. For a sorted incoming list, divide by the factorials of equal-floor multiplicities; sum over ordered output blocks. As in the rank-four replay, a cell's coefficient function $`W_b`$ relative to $`M^{r-1}dt_1\cdots dt_{r-1}/r`!$ has relative density $`W_b\prod_i(b_i+u_i)/M`$ against $`\mu_\delta`$. Its degree is at most $`5-r`$.

For ranks four and five the verifier bounds $`W_b`$ at the binary vertices of the cell. For rank three it uses the quadratic Bernstein coefficients on the triangular cell, obtaining its three edge coefficients from midpoint values and endpoint averages. For rank two it uses the cubic Bernstein coefficients from the values at parameters $`0,1/3,2/3,1`$. The basis is nonnegative and sums to one. The maximum of the coordinate product is computed separately by filling the smallest tied floors first, sharing their available increment equally. Thus no estimate of a continuum density rests on sampled optimization values. The exact results are
$$
 \widetilde K(P)=-24113083/24000000,\qquad
 \left(
   \frac{1600071}{1600000},\
   \frac{256023}{256000},\
   \frac{40002417}{40000000},\
   \frac{160003107}{160000000}
 \right)
$$
as respective upper bounds for the absolute densities on ranks two through five. All four bounds are below $`1.001`$. Normalize by $`-\widetilde K(P)>1.004`$ to obtain the asserted inequalities.

## Which previous gates it passes

For $`B`$ the balanced triple test, use just the rank-three output cells with largest floor at most nine. Each of their quadratic Bernstein functions integrates to the same value; the verifier combines those values and yields
$$
 K(B)=-254635859/578713992 .
$$
As $`d_\delta(B)=\pi^2/12+O(\delta)`$ by the [balanced triangle calculation](xor-target-low-rank-null-and-balanced-triples.md), in the full ordered normalization the prediction $`2d_\delta(B)^2-2K(B)^2`$ is above **.96569** at $`\delta=10^{-30}`$. It therefore clears the previous **.852905** discriminator, which was designed only for the rank-four model.

For the [XOR test](divisor-correction-parity-and-two-arm-probe.md), the support constraint gives $`|K(T_5)|\le .05(1-5/20)^4=.0158203125`$ and $`K(T_6)=0`$. The positive credit in the full ordered bracket is at least
$$
 [P,T_5]_{\Pi}+[R,T_6]_{\Pi}
      \ge .1-2(.0158203125)+28/225+O(\delta)>.19280.
$$
This exceeds **.185744**. The signed test is also above $`-.122`$, from $`|K(R)|\le28/15`$ and $`|K(T_3)|\le1/60`$, so it also passes the earlier rejection level near $`-.2488`$. All of these are compatibility checks for a model with $`\Pi(P,P)=0`$. None says that a true arithmetic line realizes the model. In particular, an arithmetic lower bound at the old balanced-triple threshold would still be useful, but it cannot by itself distinguish this stronger null or prove 1+1.
