# The signed XOR probe separates the parity model on a positive fraction of targets

**Status.** This is an arithmetic result about the [signed XOR probe](divisor-correction-parity-and-two-arm-probe.md) on genuine reflected lines, using the previously proved [short-square upper bound](nonradial-short-selberg-square.md#the-signed-xor-probe). It does not give a lower bound for the probe on every line, for the two positive credits on every line, or for the prime-pair count.

Let $`F_N=[R,T]`$ with the full ordered bracket, and use exactly the weights, unit condition, central range, and floor $`\delta=10^{-30}`$ in those notes. Let $`d_\delta(F)`$ denote the angular mass after that floor. Then
$$
 \lim_{X\to\infty}\frac{2}{X}\sum_{\substack{X<N\le 2X\\2\mid N}} F_N
 = 2 d_\delta(R)d_\delta(T),\qquad
 \big|2d_\delta(R)d_\delta(T)\big|<10^{-28}.
$$
Consequently, for every sufficiently large $`X`$, **at least 36.4%** of even targets in $`(X,2X]`$ have $`F_N>-.2488`$. The continuous opposite-parity model predicts $`F_N<- .2488`$ with a fixed gap for this same cutoff. Thus that particular comparison is ruled out on those actual targets, but this is not a Goldbach conclusion even there.

## Unweighted dyadic mean

Write $`C_0=\prod_{p>2}(1-(p-1)^{-2})`$ and truncate the reciprocal singular factor:
$$
 C_z(N)^{-1}=C_0^{-1}\prod_{\substack{2<p\le z\\p\mid N}}\frac{p-2}{p-1}.
$$
First replace $`C_N^{-1}`$ by $`C_z(N)^{-1}`$ in the definition of the bracket, keeping the same numerator. For the absolute numerator the [short-square bound](nonradial-short-selberg-square.md) applied to $`X=|T|`$, with $`0\le R\le P+U`$, gives $`[R,|T|]\le Kd_\delta(|T|)+o(1)`$ uniformly. Accordingly the mean replacement error is bounded by a fixed constant times the mean of
$$
 \frac{C_N}{C_z(N)}-1
 =\prod_{\substack{p>z\\p\mid N}}\left(1+\frac1{p-2}\right)-1 .
$$
Expanding the nonnegative terms over nontrivial squarefree divisors, the even-target average of $`1_{d\mid N}`$ for odd $`d\le2X`$ is at most $`O(1/d)`$, uniformly. The mean error is therefore $`O(\prod_{p>z}(1+1/(p(p-2)))-1)=O(1/z)`$.

Fix $`z`$ and put $`q=\prod_{2<p\le z}p`$. For either compact weight, the one-variable measure of $`n/X`$ after multiplication by $`\log X/X`$, on each unit class modulo $`q`$, tends to $`d_\delta(F)\,dt/\varphi(q)`$ on bounded intervals. Here and below the same statement applies to each nonnegative rank component of the signed weight. To see it, expand over ordered prime factors, divide by the rank factorial, and use the [prime number theorem in fixed arithmetic progressions](https://terrytao.wordpress.com/2009/09/24/the-prime-number-theorem-in-arithmetic-progressions-and-dueling-conspiracies/) on the last prime. For given first $`j-1`$ primes of product $`D`$, the last prime varies on intervals at size $`X/D`$, in the single residue class required by the product. Summing the earlier primes with harmonic weights gives the simplex element $`(j`)^{-1}\prod_i dt_i/t_i!$ (using the first $`j-1`$ coordinates on the simplex), times Lebesgue measure in $`n/X`$. For this argument first use rectangles in the first $`j-1`$ log angles and intervals in $`n/X`$ bounded away from zero; approximation applies because the compact angular density is integrable and the cutoff faces have measure zero. The small $`n/X`$ segment can then be discarded by the identical one-variable count up to fixed $`\epsilon X`$, with fixed floor $`X^\delta`$, contributing $`O_\delta(\epsilon)`$ in normalized mass. Repeated prime factors can be discarded: the unweighted count with any repeated prime above $`X^\delta`$ is $`O(X^{1-\delta})`$. A change from the floor $`X^\delta`$ to $`N^\delta`$ stays in a shrinking angular face strip for $`n,m\asymp X`$; a fixed-width strip bound followed by width going to zero handles it.

Averaging converts the reflected sum into a sum of independent one-variable measures with the test $`1_{\{1<u+v\le 2\}}/(u+v)`$; its Lebesgue integral over positive $`u,v`$ is one. The central range removes only a vanishing near-axis strip. The coprimality condition removes at most $`O(X^{2-\delta})`$ unweighted pairs: if $`(n,n+m)>1`$, both summands are divisible by a common prime exceeding $`X^\delta`$. The factor $`2`$ in the mean comes from counting only even targets: both summands are already odd.

It remains to average the truncated reciprocal factor at the sum of two independent uniform units modulo $`q`$. For each $`p\mid q`$ the probability that their sum vanishes modulo $`p`$ is $`1/(p-1)`$. The mean of its local reciprocal factor is exactly $`1-1/(p-1)^2`$. By the Chinese remainder theorem the truncated mean is therefore
$$
 2d_\delta(R)d_\delta(T)C_0^{-1}\prod_{2<p\le z}(1-(p-1)^{-2}).
$$
Letting $`z`$ tend to infinity proves the claimed dyadic mean. No independence of the two summands at a fixed $`N`$ was assumed.

## Numerical margins and scope

Before cutting, $`d(R)=28/15`$ and the signed masses of $`T`$ are $`1/60,-1/20,1/30`$. The angular densities of the last two ranks after including their weights are uniform simplex densities. The lost fraction at rank $`j`$ is at most $`j(j-1)\delta`$ by the union bound. At rank three the weighted density is Dirichlet with parameters $`(2,2,2)`$, whose marginal density is $`20t(1-t)^3`$; its lost fraction is at most $`30\delta^2`$. Thus $`|d_\delta(T)|\le 2\delta+\delta^2/2`$. The same estimates hold for the change in $`d_\delta(\lambda T)`$, where $`\lambda=(-1)^j`$. At rank two, $`0\le R\le48t^2`$ at the lesser angle $`t`$, so $`0\le d(R)-d_\delta(R)\le48\delta^2`$. The opposite-parity prediction in the full normalization is
$$
 2d_\delta(R)\big(d_\delta(T)-d_\delta(\lambda T)\big)
 =-56/225+O(\delta),
$$
with absolute floor error at most $`16\delta`$ by the preceding explicit bounds.

By the short-square upper estimate, $`F_N\le .4346322+o(1)`$ uniformly. If $`p_X`$ is the fraction of targets with $`F_N>-.2488`$, the mean over the dyadic interval is at most
$$
 -.2488+(.4346322+.2488)p_X+o(1).
$$
Its proven lower limit exceeds $`-10^{-28}`$, so $`\liminf p_X\ge (.2488-10^{-28})/.6834322>.364`$. Meanwhile $`-56/225<-.2488`$. Neither the mean nor this density bound controls the other targets. In particular it cannot replace the pointwise arithmetic input sought in the preceding note.
