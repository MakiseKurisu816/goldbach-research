# A short-square bound on adverse terms, and its limitation

[Full proof (TeX)](signed-complement-upper-proof.tex) · [Exact replay (Python/SymPy)](verify_signed_complement.py)

Use the normalization and the signed weight $`W=W_{25}`$ of the [finite composite square](finite-composite-self-correlation.md). For the union of selected smaller-summand negative cores, the **signed** contribution of its complement is at least $`-9.019760-o(1)`$. The actual sum of absolute values of all opposite-sign products (both orientations) is at most $`99.088238+o(1)`$ on the full square. These are different bounds, not additive debits. The bounds are too weak to certify positivity.

For the low-rank positive part $`U=1_{2\le\Omega\le4}W_+`$, the proof uses the genuine pointwise majorant
$$
U(n)\le
\left(\sum_{d\mid n}\mu(d)f(\log_n d)\right)^2,\qquad
f(t)=(1-4t)_+(1-3t+5t^2).
$$
The only polynomial case needing a two-variable check, at rank three, is verified by a nonnegative Bernstein representation. For the arithmetic upper estimate, express $`f`$ as a positive superposition of linear cutoff functions $`(1-t/s)_+`$ and approximate them by actual optimal Selberg weights. A finite positive quadrature with $`s<1/4`$ is performed before the target limit. Its square is covered by ordinary product Bombieri–Vinogradov. The limiting diagonal form gives energy $`\int|f'|^2=431/96`$, yielding upper price $`431/48`$ for the compact low-rank positive part in the symmetric smaller-summand convention. The higher positive rows and the transfer residues have separate absolute budgets detailed in the proof.

**Why sharpening this square alone will not close the argument.** On a balanced semiprime both factors exceed every cutoff at $`N^{1/4}`$, so a sum of short divisor squares uses only its constant coefficients on that row. Since $`W_2`$ tends to 1 at balanced angles, their squared sum must be at least $`1-o(1)`$. Selberg diagonalization then requires a leading price of at least $`8-o(1)`$ for this class of pointwise majorants. This is not a lower bound on the true debit. Independently, the [mean-value obstruction](disjoint-signed-cores-expanded.md#the-unconditional-pointwise-upper-is-false) rules out a uniform bound of 1.9334 on the specific $`Z_{23}`$ statistic even beyond this square method. Joint or null-conditioned estimates are needed.
