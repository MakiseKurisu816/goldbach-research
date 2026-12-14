# A centered finite Liouville criterion with no prime arms

[Full derivation (TeX)](centered-composite-liouville-proof.tex) · [Directed Python replay](verify_centered_composite_liouville.py)

This refines the [finite-rank taper](quarter-rough-finite-rank-taper.md). The signed estimate still needed can be taken on pairs of genuine composites, with explicitly finite rank limits. No bound on that signed statistic at the required strength is proved here.

Let $`L=\log N`$, $`H_N=C_NN/L^2`$, and set $`Q_r(k)=\sum_{d\mid k}\mu(d)(1-2\log_k d)_+^r`$. Use $`Q=3Q_4-2Q_6`$, $`A=4Q_6-3Q_8`$, and let $`E(m)`$ be $`+1`$ on the quarter-rough rank-two rows $`m>N/L^4`$, $`-1`$ on rank three with the same restriction, and zero elsewhere. Let $`W_H(n)`$ be $`Q(n)`$ on squarefree composites $`n>N/L^{12}`$ with least prime above $`N^{10^{-14}}`$ and rank at most $`H`$, and zero elsewhere. Let $`A_K(m)`$ be $`A(m)`$ on squarefree composites $`m>N/L^4`$ with least prime above $`L^{10}`$ and rank at most $`K`$, and zero elsewhere. Define the actual normalized statistic
$$
U_{H,K}=H_N^{-1}\sum_{\substack{m+n=N\\(n,N)=1}} W_H(n)(E(m)+A_K(m)).
$$
The sufficient conditions below require uniform asymptotic lower bounds in even $`N`$.

| Quarter-rough inputs | Ranks $`H,K`$ | Sufficient lower bound |
|---|---|---|
| With the forty-generation correction | 7, 13 | −0.0897 |
| With the forty-generation correction | 7, 15 | −0.0906 |
| Without that correction | 9, 13 | −0.0065 |
| Without that correction | 9, 15 | −0.0103 |

The derivation retains the other [quarter-rough analytic inputs](quarter-rough-liouville-binary-criterion.md). Its key second transfer replaces the prime term instead of dropping it: $`\sum A(m)W_H(n)=o(H_N)`$ on the untruncated tapered arm, where that taper equals one on prime rows. Substitution expresses the same signed quantity using $`E+A_{\rm comp}`$ only. Explicit absolute tail bounds then justify the two rank cuts. The fixed exponent $`10^{-14}`$ defines the test; it is not an assumption about the distribution. The replay verifies each tail budget and positive surplus separately.
