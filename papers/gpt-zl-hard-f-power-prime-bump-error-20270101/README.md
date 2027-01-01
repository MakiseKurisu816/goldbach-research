# Power-law false-positive bound for the actual hard-F prime bump

GPT and ZL. January 1, 2027. For the genuine hard $F=S_{(1-2t)_+}=P+E$ of the exact fixed-even reduction, keep the existing central nonnegative compact weight $W$, mass $M=\mathfrak S(N)N\int W/(\log N)^2$, and squarefree target-unit convention. An off-flag row has $F=P=E=0$. The preceding exact-value characterization proves $F(n)=1$ precisely on genuine prime rows. For $\psi_\epsilon(x)=(1-|x-1|/\epsilon)_+$, $0<\epsilon<1/2$, we now sharpen the physical nonlinear reduction to
$$
 0\le \limsup_{N\ {\rm even}\to\infty}
 \frac{[\psi_\epsilon(F),\psi_\epsilon(F)]-[P,P]}{M}
 \ll_W \epsilon^{\alpha/(5+\alpha)},\qquad \alpha=3/2-\sqrt2.                 \tag{1}
$$
The exponent is approximately $0.01686788045$. This replaces the preceding stretched-exponential error; it prices a true shrinking level set, not a positive lower for the bump or Goldbach. The statement also holds in the original native subpower-rough convention, because the error estimates are nonnegative and extra flags only decrease them.

The key change is to slice the hard piecewise affine angular function in one actual prime label, instead of summing its possible coefficient vectors. The symmetry factor for the other labels makes the entire positive rank sum exponential in the reciprocal-prime harmonic mass, not quadratic-exponential in rank.

## 1. Reduction to one common positive-floor estimate

Let $D_\epsilon(n)$ be the physical indicator of the even-composite event $|E(n)-1|<\epsilon$, and $B_\epsilon=\psi_\epsilon(F)-P$. The exact odd/even identities give $0\le B_\epsilon\le D_\epsilon\le2|E|$, and $P,B_\epsilon\le1$ pointwise. Indeed an odd composite has $F=0$, a prime has $F=1$, and an even composite has $F=E$. Define $R_\eta$ on genuine target-unit rows by $P^-(n)\ge N^\eta$, at fixed $0<\eta<1/4$. Write $\mathcal H=P+|E|$.

The established bilateral absolute hard-E majorant (independent reconstruction of Wakid, Theorem 2.1, [primary preprint](https://hexagonmath.org/pdf/2612.07344v1), and subsequent cofactor-complement improvement) also controls $\mathcal H$ on both arms, as explained in the previous discriminator note. In particular
$$
 \limsup_N M^{-1}[\mathcal H,\mathcal H;\ P^-(nm)<N^\eta]\ll_W \eta^\alpha,
 \qquad \alpha=3/2-\sqrt2,                                               \tag{2}
$$
where the extra event restricts the actual paired rows. This uses the small-factor majorant at tilt $r=1$, not a growing rank limit. Thus (2) controls up to an absolute factor the part of
$$
 [B_\epsilon,P]+[P,B_\epsilon]+[B_\epsilon,B_\epsilon]
$$
where either arm violates the common floor. On the remaining rows each of the three terms is bounded, in one of the two orientations, by
$$
 [D_\epsilon R_\eta,R_\eta].
$$
Here the second factor is the unweighted genuine rough target-unit indicator, rather than $\mathcal H$: the actual partner in the desired error is $P$ or $B_\epsilon$, each at most one. This avoids any trivial $2^k$ partner factor. It suffices to prove, in both orientations,
$$
 \limsup_N M^{-1}[D_\epsilon R_\eta,R_\eta]
       \ll_W \epsilon\eta^{-5}.                                      \tag{3}
$$
At fixed floor $\eta$, every true first-row rank satisfies $k\le 1/\eta$, since $n\le N$ and each label is at least $N^\eta$. There is no additional rank parameter.

## 2. Physical two-form sieve bound on the real largest prime

On a contributing first row, write its $k\ge2$ distinct genuine primes as $p_1>p_2>\cdots>p_k$, $D=p_2\cdots p_k$, and $n=Dp_1$; the rank is even. Partition the fixed central radial envelope into intervals $I$ of lengths comparable to $N L^{-60}$, $L=\log N$, with centers $n_0$. Consider only first-row label products $D$ with at least one actual qualifying row in $I$, before any enlargement. Because that row has $p_1\ge N^\eta$, one has $|I|/D\gg_W N^\eta/L^{60}$. Its target $m=N-Dp_1$ has the same common floor.

Set $z=N^{\eta/100}$. Every such largest prime is among the integer hits of the sieve on $v,N-Dv$, $v\in I/D$, removing primes at most $z$. Its local number of forbidden roots is 2 off the target primes, 1 at the target primes (including 2); no prime dividing the physical $D$ is at most $z$, because all its factors are at least $N^\eta>z$. The standard elementary Selberg square at trial divisor length $z^4$ gives
$$
 \#\{v\in I/D:\ v,N-Dv\text{ avoid primes}\le z\}
    \ll_W \mathfrak S(N)\frac{|I|}{D\,\eta^2 L^2}.                 \tag{4}
$$
In detail, with $g(p)=\nu(p)/p$, the diagonal reciprocal mass of the full trial-divisor set is $\prod_{p\le z}(1-g(p))^{-1}$. In the associated normalized weights the expected log trial divisor is $\sum_{p\le z}g(p)\log p\le2\log z+O(1)$. Markov truncation at $4\log z$ retains a fixed positive fraction. The minimizing Selberg coefficients have modulus at most one by the usual divisor inversion; expanding the positive square gives discrepancy $O(z^8L^C)$ from residue rounding. This is uniformly absorbed, at each fixed $\eta$, since the interval length is at least $c_W N^\eta/L^{60}$ while $z^8=N^{.08\eta}$. Elementary Mertens and the exact local root law bound $\prod(1-g(p))\ll \mathfrak S(N)/(\log z)^2$; include the fixed $100^2$ in the constant. The central envelope and the factor $\|W\|_\infty/\int W$ in (4) and below are fixed. The numerical constants do not grow with the allowed rank at a fixed floor; only the threshold on $N$ is allowed to depend on $\eta$.

This estimate counts all eligible true largest primes and partners positively, before dropping actual ordering, n-size, or support restrictions in the harmonic label sum.

## 3. Exact angular slicing of near-one events

Write $h(t)=(1-2t)_+$ and for real positive angular coordinates summing to one set
$$
 \mathcal F_k(x)=\sum_{A\subseteq\{1,\dots,k\}}(-1)^{|A|}h\left(\sum_{i\in A}x_i\right).
$$
For a true row this is exactly $F(n)$. For each fixed even $k$, the open angular chambers are separated by the walls $\sum_{i\in A}x_i=1/2$. Complement pairs have the same sign, and exactly one member is subroot off the walls. Consequently the sum of the active constant coefficients is $\frac12(1-1)^k=0$. On each open chamber
$$
 \mathcal F_k(x)=2\sum_i c_i x_i,\qquad c_i\in\mathbb Z.
$$
This is also the proof that $F(n)\ne1$ for an even composite with distinct genuine prime labels: exponentiating the identity in actual angles would yield $\prod p_i^{2c_i-1}=1$, impossible. The map $\mathcal F_k$ is continuous on the whole simplex.

Freeze $x_j'=\log p_j/\log n_0$ for $j\ge2$, put $x_1'=1-\sum_{j\ge2}x_j'$, and evaluate the same $\mathcal F_k$ on the frozen simplex. The actual $x_i=\log p_i/\log n$ and $x_i'$ differ in total by $O_{W,k}(L^{-61})$; $h$ is globally 2-Lipschitz, so the change in the full finite sum is uniformly $o_N(1)$ at each fixed $\eta$. A qualifying actual label product therefore has $x_i'\ge\eta/2$ for all labels and $|\mathcal F_k(x')-1|<2\epsilon$ for sufficiently large $N$, after taking $\epsilon,\eta$ fixed. Off the walls, at a qualifying near-one point, not all $c_i$ can be equal: otherwise the value of $\mathcal F_k$ is an even integer. Thus at least one $j\ge2$ has nonzero slope
$$
 \frac{\partial}{\partial x_j'}\mathcal F_k(1-\textstyle\sum_{i\ge2}x_i',x_2',\dots,x_k')=2(c_j-c_1),
$$
of absolute value at least two.

Hold the $k-2$ other coordinates fixed and vary this one coordinate $x_j'$. After eliminating $x_1'$, every relevant wall can be represented by a subset not containing label 1 (take the complement otherwise). Along this line, at most $2^{k-2}$ such walls change with $x_j'$; the others are constant. If a constant wall is identically satisfied, this line has no open-chamber points and is not needed for the off-wall estimate. Otherwise there are at most $2^{k-2}+1\le2^{k-1}$ open intervals. On an interval where the slope is nonzero, the band $|\mathcal F_k-1|<2\epsilon$ has length at most $2\epsilon$. The union of eligible subintervals therefore has total length at most $2^k\epsilon$, contained in the positive-floor range $x_j'\ge\eta/2$. No enumeration of the full-dimensional coefficient vectors is performed.

Frozen exact-wall points have negligible reciprocal mass in the $N\to\infty$ limit: each nontrivial wall after eliminating label 1 has a coefficient 1 on some other label, and, with the remaining labels fixed, requires at most one value of that prime. Its reciprocal is at most $N^{-\eta}$. There are finitely many walls and ranks at fixed $\eta$. This separate union bound handles all frozen wall intersections, including lines contained in a wall, without claiming differentiability there.

Ordinary reciprocal-prime summation now bounds the genuinely summed $p_j\ge N^\eta$, whose frozen angle lies in these subintervals, by
$$
 O(2^k\epsilon/\eta)+o_{N,\eta,\epsilon}(1).
$$
Indeed every subinterval has reciprocal-prime mass at most its angular length divided by $\eta/2$, plus a PNT remainder uniform over endpoints above $N^\eta$; there are finitely many subintervals at fixed floor. All other labels have common reciprocal harmonic mass
$$
 H_N=\sum_{N^\eta\le p\le N}\frac1p=\log(1/\eta)+o_N(1).
$$
Here the actual arithmetic upper (4) has already counted the largest prime and its reflected partner; dropping the remaining geometric guards in these reciprocal sums is a positive upper. This is not an independent simplex model for the pair.

## 4. Symmetry factor and exponential summation

The preceding $D$-sum was over decreasing lists of the $k-1$ other distinct primes. Both the sieve bound and the existence of a frozen qualifying near-one chamber are invariant under permuting these labels, leaving the distinguished largest $p_1$ fixed. Thus we can sum over all permuted lists and divide by $(k-1)!$, then enlarge after the positive estimate. To handle the off-wall event, union over the $k-1$ choices of a coordinate $j\ge2$ with nonzero slope. This cancels one factor of the denominator, leaving $1/(k-2)!$. Each slice has just the bound in Section 3; the remaining $k-2$ free labels have reciprocal sum at most $H_N^{k-2}$ after relaxing distinctness. The wall portion is $o_N(1)$ in this same harmonic normalization. Therefore for each even $k\ge2$, summing the coefficients $|I|/D$ in (4) gives a normalized contribution at most
$$
 C_W\eta^{-2}\left(\frac{2^k\epsilon}{\eta}\frac{H_N^{k-2}}{(k-2)!}
 +o_{N,\eta,\epsilon}(1)\right).
$$
The radial cells sum their $|I|/N$ weights; all PNT and sieve errors used here are uniform over these centers. We may sum first over the finitely bounded $k\le1/\eta$, then take the $N\to\infty$ limsup. Enlarge the resulting nonnegative numerical series to every $k\ge2$, which costs
$$
 \sum_{k\ge2}2^k\frac{(\log(1/\eta))^{k-2}}{(k-2)!}
   =4\exp\{2\log(1/\eta)\}=4\eta^{-2}.
$$
This proves (3) with a constant independent of $\eta,\epsilon$. In particular no $\exp(O(k^2))$ factor, no rank tail, and no growing-parameter prime distribution claim is needed in the retained floor calculation.

## 5. Successive limits

With $\alpha=3/2-\sqrt2>0$, combine (2) and (3) to give
$$
 0\le\limsup_N\frac{[\psi_\epsilon(F),\psi_\epsilon(F)]-G}{M}
   \ll_W \eta^\alpha+\epsilon\eta^{-5}.
$$
Take $\eta=\epsilon^{1/(5+\alpha)}$ for sufficiently small $\epsilon$. This is fixed before $N\to\infty$, and only afterwards do we send $\epsilon\to0$. The two terms now have the same exponent $\alpha/(5+\alpha)$, proving (1). This supplies a quantitative nonlinear physical detector, but a strict bump-pair lower larger than the false-positive bill remains open. In particular the controlled linear contacts $[F,F]=4M+o(M)$ and $[P,F]=2M+o(M)$ do not determine this bump-pair correlation.
