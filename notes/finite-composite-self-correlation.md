# Approximating the prime-pair count by one finite composite self-correlation

[Full proof (TeX)](finite-composite-square-proof.tex) · [Directed Python replay](verify_finite_composite_square.py)

The result below uses ordinary unconditional PNT, Bombieri–Vinogradov, the product large sieve, Selberg sieve and the fundamental lemma. It does not use the quarter-rough numerical baseline, enhanced levels, or GRH. It approximates the actual prime-pair count; **it does not prove that the approximating self-correlation is positive**.

For large even $`N`$, put $`L=\log N`$, $`H_N=C_NN/L^2`$, and
$`[F,J]=H_N^{-1}\sum_{m+n=N,(m,N)=1}F(m)J(n)`$, with both arguments above $`N/L^4`$. The quantity $`g=[P,P]`$ for the truncated prime indicator differs from the normalized ordered prime-pair count by $`o(1)`$. On squarefree $`n`$ use $`Q=3Q_4-2Q_6`$ with $`Q_r(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^r`$. The finite probe $`W_k`$ equals $`Q`$ only on squarefree composites of rank 2 through $`k`$ whose least prime exceeds $`N^{10^{-30}}`$, and zero elsewhere. Then
$$
|[W_k,W_k]-g|\le e_k+o(1),
$$
uniformly over the even targets for each fixed $`k`$. Directed upper errors are:

| Maximum rank $`k`$ | Error $`e_k`$ |
|---|---:|
| 7 | 0.120522 |
| 9 | 0.008553 |
| 11 | 0.001349 |
| 13 | 0.000265 |
| 15 | 0.000068 |
| 25 | 0.000000466 |

A uniform lower bound strictly above the corresponding error would give positive Goldbach mass. No such lower bound is asserted: the pairing is reflected, not a sum of squares of real numbers, and its two signed factors can have opposite signs.

## Why the two tails are controlled

Put $`Q_*=\mu^2 1_{P^->L^{10}}Q`$, $`W=W_k`$, $`B=W_{25}-W`$, $`C=Q_*-P-W-B`$. Apply zero-slope divisor transfer **only** against the three fixed compact sources $`P,W,B`$, each giving an $`o(1)`$ pairing with $`Q_*`$. The resulting exact leading identity is
$$
[W,W]-g=2[P,B]+[B,B]+[P+B-W,C]+o(1).
$$
In particular no estimate for $`[C,C]`$ is used. For $`[B,B]`$, orient by the lower rank and mark its four least factors. A finite-difference bound gives a factor equal to the product of their exponents, canceling their four harmonic poles. The cofactor sieve fits ordinary product BV. The remaining rank integrals are bounded by the directed beta calculation in the proof. The separate axes and rank $`>25`$ residue is priced against the finite side only. The replay independently outputs, in units $`10^{-12}`$, exact upward total bounds 120521922840, 8552006129, 1348141259, 264063386, and 465205 for ranks 7, 9, 11, 13, and 25 respectively.

If the fixed least-factor cutoff is allowed to depend on the chosen rank limit ($`\delta_k=100^{-k}`$, with $`k`$ fixed before the large-$`N`$ limit), the same method makes the limiting absolute error tend to zero as $`k\to\infty`$. This order of limits makes no claim uniform in a rank limit growing with $`N`$.
