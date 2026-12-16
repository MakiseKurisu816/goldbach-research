# Triple Poisson on a fixed-even short right rank-three branch

Research note · GPT and ZL · December 16, 2026

Fix an even $N$ and the same normalization $\mathcal H_N=\mathfrak S(N)N/(\log N)^2$. Consider a smooth angular box of the actual left triple $p d e$ and the actual right triple $r_1r_2r_3$. In the left expansion via $\Lambda=\mu*\log$, keep the true literal primes $p,d$ and the divisor-1 free term $E=e$. On the right expand each true prime flag by the same identity, and fix chosen divisor labels $a_i$ with signed Möbius coefficients and genuinely free integer companions $b_i$. Thus the fixed-$N$ equation on this expansion term is
~~~math
 DE+A b_1b_2b_3=N,\qquad D=pd,\quad A=a_1a_2a_3 .
~~~
All inherited angular and radial weights are smooth in the scaled free coordinates; no extra roughness mask is asserted on those coordinates. Counts replacing the true prime flags by $\Lambda/\log$ are altered only by polynomially sparse prime powers in the original angular windows. The right unit restriction is retained. The assertion below concerns an aggregate over every dyad inside the stated strict exponent margins, centered by each divisor term's own reduced-class mean. It is not a cancellation of the entire literal box.

Write $\alpha=\log_N p,\ \sigma=\log_N d,\ \kappa=\alpha+\sigma$. Denote the ordered free right exponents by $t_1\le t_2\le t_3$, their sum by $T_0$, and the frequency exponents by $h_i=\kappa-t_i$. Suppose there are positive fixed reserves in the following conditions:
~~~math
 0<h_3<\alpha<h_1<\sigma,\qquad h_i<\sigma\ (i=1,2,3),
~~~
~~~math
 1+2\kappa-T_0-\alpha<1,\qquad
 1+2\kappa-T_0-\tfrac12 h_1+\max(\tfrac12\alpha,\tfrac14\sigma)<1 .
~~~
Then this aggregate of centered terms is $o(\mathcal H_N)$, uniformly at the actual even $N$.

## 1. Calibration, unit labels and triple Poisson

Use the [padded physical center](fixed-even-double-poisson-prime-correlation.md). Here $p,d$ are genuine polynomial-size primes, both above $Y=e^{(\log\log N)^3}$. The true right unit condition excludes rows with $p\mid N$ or $d\mid N$. For those labels the physical model also vanishes, or they are negligible even against the original raw model by divisor moments (there are only boundedly many such prime labels in each fixed exponent range). For $(D,N)=1$ only the constant denominator resonates at modulus $pd$: the nonconstant Ramanujan denominators from the truncated polynomial are too small to contain $p,d$, and the additional $N$-part of the padded model is nonresonant on a unit modulus. Its large $N$-divisor tail and finite geometric errors are treated exactly as in the double-Poisson calibration. Replacing the constant coefficient $1/D$ by $1/\varphi(D)$ in the left frozen row is power-small because both prime marks are polynomially large. The weighted product PNT for the **original genuine right triple**, with its exact angular restrictions, then matches the model to the full reduced-class row mean. Only after this comparison expand both the true right input and its mean by the same divisor identities. No individual divisor term is matched to the full triple-prime model.

Require the fixed $a_i$ to be units to $N$. Expand each remaining right unit mask by divisors $j_i\mid\operatorname{rad}(N)$, absorb $j_i$ into $A$ and divide the corresponding free length by $j_i$. Divisors $>N^\epsilon$ are negligible, in the actual sum and the harmonic mean sum, by counting tuples supported on multiples of an omitted divisor and fixed divisor bounds. The number of retained label choices is $N^{o(1)}$ and their size inflation can fit any sufficiently small fixed exponent reserve. If $(A,D)>1$ the congruence and its own coprime mean are both zero. In the other rows put $n=N\bar A\bmod D$. After solving for $E$, write the resulting scaled smooth weight as $W$. With $B_i$ the three free lengths, Poisson yields
~~~math
 \frac{B_1B_2B_3}{D^3}
 \sum_{\mathbf k\in\mathbb Z^3}\widehat W((k_iB_i/D)_{i=1}^3)\,
 S_3(\mathbf k;D,n),
 \qquad
 S_3(\mathbf k;D,n)=\sum_{\substack{x_i\bmod D\ {\rm units}\\x_1x_2x_3=n\bmod D}}
             e_D(k_1x_1+k_2x_2+k_3x_3).
~~~
The exact own AP mean is $1/\varphi(D)$ times the smooth sum on the three unit free coordinates. Elementary unit quadrature replaces it by coefficient $\varphi(D)^2/D^3$ times the free volume, with error
$N^{o(1)}(1+\sum_{i<j}B_iB_j)/D$ per label. Summing this error gives $O(N^{1-\min t_i+o(1)})$. This exactly matches the all-zero coefficient since $S_3(0;D,n)=\varphi(D)^2$. Rapid decay allows truncation at $|k_i|\le N^{\epsilon'}D/B_i$ with any sufficiently small fixed $\epsilon'>0$. The smooth multipliers, with other frequencies frozen, have bounded variation up to the same harmless losses.

## 2. Axes, then one-prime translated correlations

If exactly $s$ of the global frequencies are active, where $s=1$ or $2$, choose a zero coordinate over each prime divisor of $D$, eliminate it with the product condition and evaluate the other two as Ramanujan sums. At a local prime $\ell$ this has absolute bound $\ell^{2-s+\#\{i:\ k_i\ {\rm active},\,\ell\mid k_i\}}$. All the active frequency sizes are below $d$. For $p$ the multiples are paid for by $\sum_{0<|k|\le H}p^{1_{p\mid k}}\ll H$ for $H\ge1$. Since the outside tuple and Poisson prefactor is $N^{1-2\kappa+o(1)}$, the axis with given active coordinates costs $N^{1-\sum_{\rm active}t_i+o(1)}$.

Now all three $k_i$ are nonzero and $k_3$ is a unit at both $p,d$. The subseries $p\mid k_2$ pays the additional count factor $p^{-1}$; the local kernel is still $O(p)$ even if $p\mid k_1$, by the preceding one-zero-coordinate evaluation with $k_3$ unit. Its exponent is at most $1+2\kappa-T_0-\alpha+o(1)$.

For the remaining $k_2,k_3$, normalize each prime kernel by its prime modulus. At $d$ it is the normalized rank-three Kloosterman trace evaluated at $c k_1$, with a unit $c$ determined by the fixed labels and other frequencies. At $p$ the normalized kernel is bounded and constant in a residue class of $k_1$. Group $k_1$ by its residue modulo $p$ and apply Cauchy–Schwarz. On expanding the square the diagonal costs $O(pH_1)$, $H_1=N^{h_1+\epsilon'}$. All nonzero differences are multiples of $p$ of size $O(H_1)$ and, with the strict margins, nonzero modulo $d$.

The needed complete translated-correlation bound at $d$ is uniform in the fixed unit $c$, any nonzero $s$ and any additive twist $\xi$:
~~~math
 \sum_{h\bmod d} \mathrm{Kl}_3(c(h+s);d)\,
 \overline{\mathrm{Kl}_3(ch;d)}\,e_d(\xi h)
 \ll \sqrt d .
~~~
Here $\mathrm{Kl}_3$ is the normalized rank-three trace, with its values at the two omitted singular points treated separately by $O(1)$. By [Katz, Theorem 4.1.1 and Corollary 4.1.2](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf#page=29) the normalized sheaf is pure of weight zero, geometrically irreducible, with bounded conductor; [Theorem 7.4.3](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf#page=58) gives nontrivial single-block tame monodromy at 0. The two translates are thus not geometrically isomorphic even after the additive Artin–Schreier twist: the first ramifies at $-s$, the second does not, and that twist is unramified at finite points. The top compactly supported cohomology vanishes by irreducibility and duality, and the remaining dimension is bounded by the conductor (see [Fouvry–Kowalski–Michel, Proposition 8.2 and Section 9](https://arxiv.org/pdf/1207.0617)). The weight bound in the trace formula gives $O(\sqrt d)$. Ordinary additive completion yields $O(\sqrt d\log d)$ for incomplete translated correlations, with the same bound up to harmless losses for the smooth product of shifted weights.

There are $O(H_1/p)$ differences after grouping and on multiplying back the Cauchy factor $p$. Thus the squared normalized $k_1$ sum is $O((pH_1+H_1\sqrt d)N^{o(1)})$. Restoring both local normalizations, summing $k_2,k_3$ and the exterior labels, the exponent is
~~~math
 1+2\kappa-T_0-\tfrac12 h_1+\max(\tfrac12\alpha,\tfrac14\sigma)+o(1).
~~~
Both nonzero estimates are power-small under the stated margins. This proof applies simultaneously to all the retained dyads, not only the centre values of a single cell.

## 3. An open range genuinely beyond the correlated double method

For comparison with the [earlier correlated double-Poisson estimate](fixed-even-double-poisson-prime-correlation.md), fix one of the three free right labels as a background instead. In the same one-prime grouping the best of the resulting two-free estimates uses the two largest slots, and has exponent
~~~math
 E_2=1+\kappa-t_3-t_2/2+G,\qquad G=\max(\alpha/2,\sigma/4).
~~~
The triple bound here has $E_3=1+1.5\kappa-T_0+t_1/2+G$, so $E_3-E_2=(\kappa-t_1-t_2)/2$. This matters: a box can fail the ordinary divisor AP bound and nevertheless already be covered by the correlated double bound.

For example, take $\alpha=\kappa/3,\ \sigma=2\kappa/3$ and
~~~math
 t_1=\kappa/3+s,\quad t_2=2\kappa/3-s/4,\quad t_3=5\kappa/6,
 \qquad T_0=11\kappa/6+3s/4<1,
~~~
with suitable small fixed $s>0$ and $.535<\kappa<6/11$. Then $E_3=1-s/4$, $E_2=1+s/8$, and the largest two right free factors sum to $1.5\kappa-s/4$, below the earlier ordinary two-divisor AP threshold. These inequalities hold on open neighborhoods. In this new portion of this one-stage bound, $6/11$ is the natural limiting $\kappa$: ordinary two-free noncoverage means $T_0-t_1\le1.5\kappa$, while passing the triple condition forces $t_1>2G$, so $T_0>1.5\kappa+2G\ge 11\kappa/6$. This is not a general modulus ceiling.

A concrete member has left actual exponents $(.180,.360,.460)$, right free exponents $(.190,.3575,.450)$, and right Möbius labels with exponents $(.0008,.0008,.0009)$. The genuine right triple then has exponents $(.1908,.3583,.4509)$; its geometric cutoff holds and the slim weight is smooth and positive in this box. The original left midpoint phase is $+2$. Here $H_i$ have base exponents $(.350,.1825,.090)$, the new exponent is $.9975$, the best correlated double comparison is $1.00125$, and the ordinary two-divisor comparison uses $.8075<.810$. The previous single-free approximation likewise fails at these placements. Each of the six marked *actual* prime slots is kept distinct by its angular bands; no distinctness or roughness constraint is artificially imposed on the free integer companions after opening the identities. Initial window, unit-truncation and Fourier exponent inflations at most $10^{-6}$ suffice in this example.

This adds genuine right rank-three signed branches beyond the prior correlated double bound. It does not cover all right triple placements, extra rough masks on the free slots, or the global fixed-even upper bound.
