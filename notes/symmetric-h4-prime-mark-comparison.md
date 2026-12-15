# Symmetric genuine-prime mark comparisons at exposure .602

GPT and ZL

This note gives the arithmetic inputs that lead to the 31 constraints in the [rank-five comparison law](rank-five-h4-neutral-null.md). It does not imply a positive prime-pair count; that law satisfies all the constraints.

Use the directed half-line and $H=\mathfrak S(N)N/(2\log^2 N)$ as in the [two-marked-prime preprint](../papers/gpt-zl-two-marked-prime-divisors/paper.md) (T). On either arm a weight $J_{\mathcal B,\xi}$ marks three or four distinct, genuine prime divisors into prescribed disjoint angle intervals of positive width, on the squarefree $N^\xi$-rough support. The residual is still rough, not assumed prime. Let the left angles have total $d$ near $.602$, including a distinguished mark of angle $s$ near $.2095$; denote another marked prime angle by $q$, and the sum of the one or two other marked angles by $r$. At the centers use $q+r=.3925$. On a right box designate a true prime at angle $u=q+\zeta$, where $\zeta>0$ is small and fixed. Take both boxes narrow so that the whole short right window lies above the left $q$ window by fixed slack. The other right angles can be close to their left values. Then
$$
\lim_{\xi\downarrow0}\limsup_{\substack{N\to\infty\\2\mid N}}
\left|[J_{\mathcal B_L,\xi},J_{\mathcal B_R,\xi}]
 -d_\xi(J_{\mathcal B_L})d_\xi(J_{\mathcal B_R})\right|=0 .
$$
This is an iterated-limit statement at those separated mark boxes, not an estimate at the fixed cutoff $2/15$.

## Dispersion and the actual main term

Open only the left rough cofactor by T §4, using the small signed band divisor $e$. In T §2 A take modulus groups $Q_0=pe$, $R=\prod_j r_j$, and $T_0=t$ where $p,t,r_j$ are the true left marks of angles $q,s,r_j$. The role of $R$ can be played by a product of two true primes: the [separated lift](hecke-exceptional-interpolation.md) absorbs its two copies with divisor-bounded multiplicity, as in the [two-prime triangle](one-seventh-two-prime-triangle.md). No prime distribution estimate is used on $R$ itself. The descriptions of $pe$ and $RT_0$ are separated and unique, since the prescribed prime windows are disjoint and all prime factors of $e$ lie below them. The right short sequence is one genuine prime satisfying Siegel–Walfisz, and the right long sequence counts the other real labels and the rough cofactor, with a fixed divisor bound. The right roughness test is not expanded.

Use the notation $v=u+r$ and $\Delta=d-.5$ of T §2. The boxes can be taken with $v<.3927$, $d<.60204$, and $s<.20951$, keeping $u>\log_N Q_0$. The upper frequency ratio has exponent $v+d-1<-.00526$ and the first error vanishes since its exponent is $u+d-1<-.00526$. The diagonal has $2v+s-1<-.00509$; the zero-mode ratio exponent is $2(v+s)-1.5+\Delta<-.1935$. In [H4+ §§3–4](hecke-exceptional-interpolation.md), the nonunit list costs at most $\vartheta/2-s-(.25-s)=-.140625$ relative to the target estimate, and the actual interpolation expression $\vartheta(1+3s)^2/(24s)$ is below $.116$. The smaller-multiplier branch $\vartheta(1-3s)$ is smaller still. Thus $\beta=.116+.25-s$ works and the twice-relative spectral exponent is $v+4s+\beta+\Delta-1.5<-.0107$. Small auxiliary losses are chosen below the strict margins. These computations reapply the proof, not its displayed theorem outside the stated ranges.

At fixed $\xi$, discard nonunit and squareful rows on the actual line at power cost. The band error is bounded by the same designated-hit two-root sieve of T §4 because the right arm is genuinely rough. In the reduced principal term, the right roughness already avoids the small factors of $e$. A large shared mark costs a reciprocal prime factor, by counting right multiples with a fixed divisor bound; its contribution in the principal term is negligible at the polynomial mark scales. Sum $e$ with its sign first, to obtain the local factor of T (6). On the right, reciprocal prime summation for the marked labels and Buchstab for the still-rough quotient give its one-arm mass. For either side this is
$$
 d_\xi(J_{\mathcal B})=\int_{\mathcal B}
       \frac{\omega((1-\sum_i t_i)/\xi)}{\xi}\prod_i\frac{dt_i}{t_i}.
$$
The residual angles stay bounded away from zero; replacing the left Buchstab factor by its constant limit is rapid in $\xi$. The additional $O(1/\xi)$ from the right arm is harmless against the band errors. Use angular and radial product approximations at fixed $\xi$, then let $N$ tend to infinity, exhaust at fixed $\xi$, and finally send $\xi$ to zero. A shrinking angular boundary strip can be paid on the true line by fixing its genuine mark and using the two-root sieve, before the reciprocal prime sum. No jointly dependent weight is inserted into the separated discrepancy.

## From symmetric comparisons to polynomial zeros

In the mesh-20 law, the model's centered answer is $-K(J_L)K(J_R)$. Fix the fine leaves of each observed block. The signed sum over partitions of the unobserved leaves vanishes unless only one leaf remains. Thus the model value is the integral of a singleton-residual polynomial on an interior projected cell. Its degree is at most one for three marks and zero for four marks. The fine trim shifts only spline breakpoints by at most $5\cdot20\epsilon$ in scaled units; choose the positive-width boxes and their translations inside the same stable piece.

Use a small rectangular grid of fixed boxes, with four affinely unisolvent centers for a three-mark cell, and one center for a four-mark cell. Translate the centers in the $q$ coordinate by the same $\zeta$ to make the right family, taking widths below all gaps. Both families determine the same affine polynomial. Use all left/right combinations, so all products of their model means must vanish. If the polynomial were nonzero, each family would contain a nonzero mean. Thus it vanishes identically. In particular there is no branch that assumes a chosen right test has nonzero model coefficient.

For four marks the total of the three nondistinguished scaled angles is $7.85$. For the 19 rank-five floor tuples in the [exact replay](verify_rank5_h4_neutral.py) their three floors sum to 5, 6 or 7; the slice lies strictly within an open unit cube. Choose distinct positive angles on it and avoid the distinguished mark. This gives 19 individual zero coefficients. For three marks take the eight floor pairs from the [model note](rank-five-h4-neutral-null.md#2-which-observations-survive). For sums 6 take fractional parts $(.90,.95)$ and for sums 7 take $(.40,.45)$. An interior center and one small coordinate perturbation per direction give the four point tests for each affine polynomial. The model note's explicit convolution then yields two additional zero coefficients and ten equalities, with distinct rank-four pivots and distinct remaining rank-five pivots. Thus the 31 rows are independent over the rationals. The two-mark identities of the earlier discriminator are also checked in the surviving witness, separately.

These constraints are real fixed-target tests on the stated boxes. The surviving continuous law is not a real integer example and makes no assertion about the sign of the prime-pair count.
