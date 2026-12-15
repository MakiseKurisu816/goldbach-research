# Arbitrary logarithmic savings for the positive XOR-credit exceptions

This strengthens the [almost-all XOR-credit estimate](signed-xor-almost-all-parity-separation.md#the-positive-credit-also-crosses-its-target-almost-everywhere). Keep the full ordered normalization, the unit condition, and the floor $`\delta=10^{-30}`$. For **each fixed** $`A>0`$, unconditionally,
$$
 \#\{X<N\le2X:2\mid N,\ [R,T_3+T_6]\le .186\}
       \ll_A \frac{X}{(\log X)^A}.
$$
In particular this applies to failures of the weaker joint target $`[J,T_5]+[R,T_3+T_6]\ge .185744`$. Every subinterval of $`(X,2X]`$ of length at least $`X/(\log X)^B`$, for any fixed $`B`$, has an exceptional proportion $`O_{B,D}((\log X)^{-D})`$ for any fixed $`D>0`$. This follows by applying the dyadic bound with $`A=B+D`$; it is not a pointwise estimate, nor a claim about intervals of power-short length.

## Keep an exact lower comparison instead of a fixed mean error

Both weights are nonnegative. Fix $`\epsilon>0`$ and take a finite nonnegative rectangular **minorant** of each angular weight in the variables $`\log_X p_i`$. Give a rectangle coefficient equal to the infimum of the exact weight in a fixed slightly enlarged angular box. Keep boxes strictly inside the angular floor and omit any boxes intersecting its boundary. The coefficient lies below the target weight at every point of the original box, even if the true angle vector uses base $`n`$, for all sufficiently large $`X`$ on $`\epsilon X\le n\le2X`$; the angle difference is uniformly $`O_\epsilon(1/\log X)`$. Each kept prime coordinate exceeds $`\delta`$ by a fixed margin in base $`X`$, so the roots also obey the actual floor $`p>N^\delta`$ for $`N\le 2X`$. Use all labelled tuples with the factorial normalization and discard repeated prime factors. The resulting sequences $`f_X,h_X`$ are bounded above by the original weights on the retained region, **pointwise**, not only on average. The spatial restriction $`\epsilon X\le n\le2X`$ is inside the true central range for large $`X`$. On multiplying and summing, the only exclusions from the comparison are the nonunit pairs, handled below.

The minorants can be chosen with angular masses arbitrarily close from below to $`d_\delta(R)`$ and $`d_\delta(T_3+T_6)`$: their angular densities are integrable on the fixed compact region, and the positive weights are continuous except at null boundary sets. Explicitly one may floor the grid infima after first leaving a positive margin from the floor, then make the boxes and their enlargement small. Pick the fixed grid and $`\epsilon`$ so that
$$
 2d(f)d(h)(1-2\epsilon)>.1864.
$$
This is possible because the uncut constant is $`14/75=.186666\ldots`$ and the floor loss is negligible by the [explicit simplex bounds](signed-xor-dyadic-mean-and-parity-separation.md#numerical-margins-and-scope). The fixed grid is only for this numerical inequality. There is no fixed nonzero approximation error in an exceptional-set estimate.

## Make the circle-method errors quantitatively exceptional

For these fixed sequences use the argument in the [almost-all note](signed-xor-almost-all-parity-separation.md) with $`L=\log X`$ and $`Q=L^K`$ for a freely chosen fixed $`K`$. On the minor arcs the same dyadic semiprime estimate gives
$$
 \sup_{\mathfrak m}|\widehat f_X|\ll X L^{5/2}Q^{-1/2}.
$$
Indeed the $`Q^{-1}`$ terms in the squared relative bound cost at most one extra factor $`L`$, and there are $`O(L^2)`$ dyadic boxes. The polynomially small terms from the two variable lengths are absorbed for any fixed $`K`$. With $`\int|\widehat h_X|^2\ll X`$, Bessel's inequality shows that the count of Fourier coefficients of the minor-arc product exceeding $`c X/L^2`$ in absolute value is $`O_c(XL^9/Q)`$ for a fixed $`c>0`$.

On the major arcs the [Siegel–Walfisz theorem](https://icmu.ua/f/240358/x/2a4eb35b21/numbers-in-the-universe-tao-course-notes.pdf#page=8) still gives as many log savings as needed for this fixed $`K`$. The product coefficient is
$$
 L^{-2}\,\mathfrak S_Q(N)\,(u_X*v_X)(N)+o(X/L^2)
$$
uniformly in the dyadic interval; $`u_X,v_X`$ are the continuous product densities multiplied by $`L`$, as in that note. Their convolution equals $`d(f)d(h)(N-2\epsilon X)+o(X)`$ uniformly. To replace the truncated series, the mean bound in the same note gives
$$
 X^{-1}\sum_{X<N\le2X}|\mathfrak S(N)-\mathfrak S_Q(N)|
 \ll \sum_{q>Q}\frac{\mu(q)^2\,2^{\omega(q)}}{\varphi(q)^2}
 \ll Q^{-1/2}.
$$
For the last step the Euler product of the series weighted by $`q^{1/2}`$ converges, with local added term $`2\sqrt p/(p-1)^2`$. Thus the loss from replacing the series exceeds $`cX/L^2`$ on at most $`O_c(XQ^{-1/2})`$ targets. For even $`N`$, the full series equals $`2C_N`$ and $`C_N\ge C_0>0`$.

Also the total number of discarded nonunit pairs across the dyadic interval is $`O(X^{2-\delta})`$, by summing $`(2X/p)^2`$ over common prime divisors $`p>X^\delta`$. Its weighted analogue obeys the same bound since the weights are bounded. Such a correction exceeds $`cX/L^2`$ on at most $`O_c(X^{1-\delta}L^2)`$ targets. Discarding repeated tuples already costs a power saving uniformly for each coefficient, since it changes either sequence in $`\ell^1`$ by $`O(X^{1-\delta})`$ and the other sequence is bounded.

After dividing by $`H_N`$, the full-series main term is uniformly at least $`.1864-o(1)`$ from the minorant inequality and $`(\log N/L)^2=1+O(1/L)`$. Choose the fixed tolerance $`c`$ small enough relative to the gap $`.0004`$ and the lower bound for $`H_N/(X/L^2)`$. The three exceptional counts above are consequently enough. For example $`K=2A+40`$ makes both logarithmic counts $`O_A(X/L^A)`$, and the power-saving count is smaller as $`X\to\infty`$. There is no claim of an effective onset from these estimates.

This excludes the same single parity comparison on the nonexceptional lines via the existing signed XOR inequality. It gives neither prime-pair positivity on those lines nor a proof that the sparse exceptional set is empty. Changing $`K`$ improves the exceptional **count**, not the control of an individual exceptional line.
