# An uncentered composite-only form of the one-sixth-minus test

Use the [four-packet criterion](one-sixth-window-four-composite-packets.md), with its marked weight $`B`$, compact high-rank weight $`V`$, correction $`R`$ and unaccounted central triples $`C`$. Let $`c_0=1-2d(C)>.15823`$. Choose the mark's smooth profile $`\Phi`$ equal to one in a fixed neighborhood of zero, still within the support required there; the calibration allows this choice. The high-rank projection then has a useful exact limiting center. With sufficiently small fixed cutoff errors, the criterion takes the form
$$
 g-[V^{K,\delta},E_{J,\epsilon}]
          -2[B^{K,\delta},R]\ \ge\ .3164
$$
for all sufficiently large even $`N`$. Here $`E_{J,\epsilon}`$ is the compact truncation, to even ranks $`2,\ldots,J`$ and least angle at least $`\epsilon`$, of the signed linear-divisor composite weight $`E=A-P`$ in the [compact transfer note](one-seventh-composite-only-singleton-variation.md). Both tested reflected sums are purely composite; no reference-measure term needs to be subtracted from them.

## Centers for flat profiles

Let $`U_\xi`$ and $`M_\xi`$ denote the unsigned and parity-signed total-angle measures, including their empty atoms. The positive-angle unsigned density is $`\omega(v/\xi)/\xi`$ for $`v>\xi`$ (Buchstab), and the signed one is $`-\rho(v/\xi-1)/v`$ there (Dickman); see the [one-seventh paper, §5](../papers/gpt-zl-one-seventh-divisor-window/paper.md) and the [parity calculation](one-seventh-threshold-and-parity-null.md). The latter is nonpositive away from zero, its total including the atom is zero, and its total variation is two. For example the total follows by taking the Laplace argument to zero in $`\exp(-\int_\xi^\infty e^{-sv}\,dv/v)`$; the negative Dickman density is integrable. The signed variation above any fixed positive angle is rapid by Dickman decay. On fixed positive compact ranges the unsigned density is $`e^{-\gamma}/\xi`$ up to rapid error by Buchstab convergence.

The reference integral of $`Z_e`$ splits the marked divisor and its complement. The divisor has signed measure $`M_\xi`$ and the complement has unsigned density at mass at least $`1/2+e`$. Replacing that density by $`e^{-\gamma}/\xi`$ costs a rapid error. The remaining test is flat near zero and integrates against a signed measure of total zero whose tail is rapid. Thus $`d_\xi(Z_e)=o(1)`$.

For $`B`$ use the analogous two-bucket calculation. After the marked prime $`a`$ and the split into $`b,c`$, separate each of $`b,c`$ into the part belonging to the Möbius divisor and its complement. Write $`u,v`$ for the two marked masses. These two parts carry $`M_\xi\otimes M_\xi`$, tested against $`\Phi(u+v)`$; the complements carry unsigned densities at angles $`y-u`$ and $`1-x-y-v`$. On the support of the test both complement angles are bounded below by a fixed positive constant, so their densities may again be replaced by constants. When $`u+v`$ is in a sufficiently small fixed neighborhood of zero the profile is one. In the complementary region at least one of $`u,v`$ is bounded away from zero, so replacing $`\Phi(u+v)`$ by one costs a rapid error even after the factor $`\xi^{-2}`$. The integral of the tensor signed measure against one is zero. The fixed integral over the marked prime and the window does not affect this argument. Consequently $`d_\xi(B)=o(1)`$.

By the rank-one through rank-three projection $`Z_e+2B=P-2C`$ off its small smoothing walls, the high-rank part therefore has reference mass $`-c_0+O(e(1+\log(1/e)))+o(1)`$. The absolute rank and face bounds allow $`d(B^{K,\delta})`$ to be made arbitrarily small and $`d(V^{K,\delta})`$ arbitrarily close to $`-c_0`$, in the same sequential choice of cutoffs. The mass $`d(R)`$ is fixed and finite.

## The raw signed bound

Before replacing the centers, the four-packet criterion gives $`g+E_\xi(V^{K,\delta},P)-2E_\xi(B^{K,\delta},R)\ge c_0-\mathrm{err}`$. Apply the compact transfer on $`V^{K,\delta}`$, namely $`E_\xi(V^{K,\delta},P)=d(V^{K,\delta})-[V^{K,\delta},E]+o(1)`$, and truncate $`E`$ as in that note. Inserting the centers just computed yields the displayed inequality with right side $`2c_0-\mathrm{err}'`$, where the errors can be made arbitrarily small in the stated order. This permits the safe constant .3164.

A uniform lower bound on the **sum** $`[V^{K,\delta},E_{J,\epsilon}]+2[B^{K,\delta},R]`$ strictly above $`-.3164`$ by a fixed margin would force a positive normalized prime-pair count. Neither term is known to have the required sign or size, and this change of observable and of center is not an improvement of the previous arithmetic bounds.
