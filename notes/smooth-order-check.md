# Two different sieve orders in the widened one-high estimates

This checks the change of the **temporary free-slot** roughness polynomials in [TW §3](trimmed-switch-wall.md), [IX §2](inverse-labels-and-fixed-switch.md) and the [one-smooth case](cofactor-perturbation.md) §4. It does not change the original c-sum. Write $L=\log N$, $h=\log(1/\eta)$, $a=h^2$, $Y=N^\sigma$, $\sigma=\eta^{.9995}$, and take $\kappa=\eta^{.99949}$ or $\eta^{.99895}$. The order is $N\to\infty$ at fixed $\eta$ first, then $\eta\downarrow0$.

* **Actual c.** Keep $K=2\lceil 4h/\log h\rceil$, band caps $K+2j$. In particular $2K+6<a$ eventually. The cutoff comparison $c\le Y^{2K+4}<Y^a$ and the below-B removal in the original discrepancy use this fact; replacing this K by $2\lceil a\rceil$ there would invalidate that argument. The band survivors, (7)–(8) of TW, upper bounds on the positive remainders and the two-root wall sieve do not change.
* **New temporary order.** For each freed slot, use $M_0=2\lceil h^2\rceil$ and $M_j=M_0+2j$ on **all primes** of the j-th log-halved band through Y. This replaces the old $2\lfloor\eta^{-.0002}\rfloor$ only on these slots. In each band the even polynomial is nonnegative, equals 1 on zero hits and equals $\binom{t-1}{M_j}$ for $t>0$ hits. Its excess over no hits is at most $\binom{t}{M_j+1}$, the even-minus-next-odd difference. For the joint lower bracket subtract the sum of each one-band difference times all other even polynomials. Telescoping with the other exact survivors bounded by their nonnegative uppers proves the pointwise sandwich, even though the lower bracket can be negative. Applied separately on each fixed-sign piece to the two nonnegative kernels after the complete c sum, this proves TW (9) with no additional absolute c cost.

For one freed slot the exponent of the squarefree divisor in any expanded bracket term is at most
\[
    \sigma\sum_{j\ge0}2^{-j}(M_0+2j+1)
                =(2M_0+6)\sigma=:\omega .
\]
For the smaller margin, $\omega/\kappa\ll h^2 e^{-.00001h}\to0$; even three such costs, the c cost, and $a\sigma$ together are $o(\kappa)$. For TW/IX, with the selected exponent sum $>1+90\kappa$, the complementary product has exponent below $.5-90\kappa+o(\kappa)$. Adding the three divisors and c, then $b\mid N$ up to $N^\kappa$ as in TW, keeps the exponent below $.5-80\kappa$. Only $b$ and the first two small divisors can contribute to the common factor with N in that level, giving at most $N^{\kappa+2\omega}\le N^{2\kappa}$. Each selected exponent above .03 still exceeds .02 after removing its divisor. The truncation of $b>N^\kappa$ uses the same divisibility and reciprocal estimates on the positive true difference and the principal side: the small-divisor expansion has only fixed divisor multiplicities (or reciprocal divisor sums), and the threshold for b is unchanged. For the one-smooth estimate put the extracted divisor in the nonsmooth group: only $t\mapsto t-O(\omega)$ changes, not the actual residue or the q cutoff.

At fixed $\eta$ the lower correction has at most three times the number of nonempty bands, $O(1+\log L)$ choices. A product monomial in one slot has coefficient of absolute value at most 1 for each such choice by its unique band split. All logarithmic meshes and divisor sums in the signed estimates are paid against $N^{-c(\eta)}$ or arbitrary log savings with $\eta$ fixed. A positive gap is estimated differently: pool the nonnegative partitions **before** counting dyads. On a selected dyad of length $X\gg N^{.029}$ the tilted divisor mean of TW §3 has individual error $O(X^{-1}L^{O(1)})$ and rates
\[
                       \frac{1+C/p}{p+C/p}.
\]
The shift from $1/p$ is $O_C(1/p^2)$ and the rates are uniformly bounded below 1. The product of tilted normalizations is bounded since $\prod_p(1+C/p^2)<\infty$. The aggregate rounding error costs at most $N^{3\omega}L^{O(1)}N^{-.029}$ per normalized joint dyad, negligible as $\eta$ is sufficiently small before taking N large. No factor depending exponentially on $1/\sigma$ enters this step.

The independent no-hit probability of every band is bounded below by a constant depending only on the fixed tilt. By the first omitted factorial moment the total **relative** upper-minus-lower cost on either one or three variables is
\[
       \ll \sum_{j\ge0}\frac{C_0^{M_0+2j+1}}{(M_0+2j+1)!}
           \ll \exp(-M_0\log M_0/2).
\]
Indeed the successive ratio is at most $1/2$ eventually and the product of the remaining upper-to-survival ratios is bounded by the exponential of a constant times this sum. The normalized joint gap includes $(\sigma L)^{-3}$ for three variables or $(\sigma L)^{-1}$ for one. In the three-slot case the other principal factor contributes $O(\mathfrak S(N)/(\sigma L))$ after separating the reciprocal modulus factors. At fixed other m variables there are $O(L)$ pairs of selected m dyads on the product range, and at fixed modulus factors including f the freed r dyads number $O(1+a\sigma L)$ in the restored narrow strip. Thus no uncancelled L remains after normalization by $H=\mathfrak S(N)N/(2L^2)$. In the one-slot case the selected m dyad count is bounded at fixed other m variables; the same cancellation uses the single survival and the principal factor. Nonselected indexed rough variables have harmonic price $O(1/\sigma)$ each with **fixed** multiplicity of slots, including at most 47 additional r slots in IX, and the entire f costs at most $O(1/\sigma)$. Other fixed polynomial losses in $a,1/\sigma$ are harmless:
\[
       (1+a+1/\sigma)^C\exp(-M_0\log M_0/2)=O_J(\eta^J)
\]
for any fixed $C,J$. The estimates above use only that the relevant dyad lower exponents are fixed positive and the c sum is entire, not any statement of probability independence on the actual reflected integers. This check alone does not enlarge a support or establish the sign of a remaining branch.
