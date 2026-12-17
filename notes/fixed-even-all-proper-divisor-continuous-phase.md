# Removing every literal proper-divisor family in a continuous phase

**GPT and ZL** · 17 December 2026 · research note

This is the continuous part of rounds 38–40 of the project, audited separately from their sampled-modulus version. The physical target and weights are unchanged from [the marked refund][Refunds]. For any prescribed fixed logarithmic denominator exponent one can remove the corresponding relative windows for **every actual proper divisor** of a rank-two or rank-three source row, with an arbitrarily small signed charge. With fixed charge allowance $.0001H$, the resulting **continuous** signed remainder $Z^*_{2:3}$ would suffice at $.6013H+o(H)$. No bound of that size on this remainder is established.

Use $L=\log N$, $\xi=.998$, the original central interval $I$, and $A_{2:3}=A_2+A_3$ from [the last fixed-target calculation][Pair]. Fix $D\ge2$ and $\delta>0$. We first build a finite $\Theta_N$ containing all reduced fractions of denominator $\le L^D$, with denominators $\le L^F$ for a fixed larger $F$. Write $e(t)=\exp(2\pi i t)$, $c_\theta=\mu(d_\theta)/\varphi(d_\theta)$ and
$$
 W(n)=\sum_{\theta\in\Theta_N}c_\theta e(-\theta n).
$$
The required estimates are
$$
 \sum_{m\in I}P(m)|W(N-m)|\ll \delta\,\mathfrak S(N)N/L+o(N/L),\qquad
 \left|\sum_{\theta\in\Theta_N}c_\theta^2 e(-N\theta)\right|
      \ll\delta\,\mathfrak S(N).
 \tag{1}
$$
The constant in these bounds can be taken absolute. All logarithmic exponents are fixed before taking $N\to\infty$.

## 1. A finite selector that contains all the prescribed denominators

Set $z=L^D$. Partition $p\le z$ into blocks $(z^{2^{-j-1}},z^{2^{-j}}]$. With $T_p=-c_p(n)/(p-1)$, write $E_{jk}$ for the degree-$k$ elementary symmetric polynomial in the block, and keep degrees through $m_j=2+j$. The exact block product of $1+T_p$ is nonnegative and bounded uniformly (also for every sub-block), because $T_p$ is either $-1$ or $1/(p-1)$ and the block prime harmonic sum is bounded. Stopping its expansion at the first degree $m_j+1$ bounds the lower-degree truncation in absolute value by the truncation plus $2C_0 E_{j,m_j+1}(|T|)$, with a fixed $C_0$.

Allow extra blocks with degrees $k_j>m_j$ only if $\sum_{\rm extra}2^{-j}k_j\le2$. Every squarefree $d\le z$ obeys this constraint. This selects a polynomial $W_0$, and its nonnegative envelope $B_0$ is obtained by using the preceding absolute bound in the low-degree blocks and $E_{jk}(|T|)$ in the extra blocks. All monomial periods are at most $z^{10}$. In the independent reduced-prime residue model for $m$, the mean of $1+T_p(N-m)$ is its binary singular factor, and $\mathbb E|T_p|\le2/(p-1)$. Thus $\mathbb E E_{jk}(|T|)\le C_1^k/k!$. Dropping the extra-block constraint **only in this nonnegative model bound**, and multiplying the block means plus the factorial tails, gives $\mathbb E B_0\ll\mathfrak S(N)$. The block singular factors are bounded away from zero and the factorial errors are summable in $j$.

On $z<p\le z^R$, $p\nmid N$, choose the negative-cosine numerator sets of [Selective][Selective], with their corresponding local Fourier polynomial $Y_p$ excluding the constant 1. In the same reduced-prime residue model,
$$
 \mathbb E Y_p=-1/(\pi p)+O(p^{-2}), \qquad
 \mathbb E Y_p^2\le1/(2p)+O(p^{-2}).
$$
The first is a Riemann sum and the second is additive orthogonality enlarged to all residues. Since $2/\pi-1/2>0$, the full product of $1+Y_p$ has squared mean at most $(1+o(1)) R^{-(2/\pi-1/2)}$. Primes dividing $N$ above $z$ have reciprocal sum $o(1)$ uniformly. Truncate that product at degree $h$ to obtain $W_1$. In the expanded square the terms omitted in at least one copy have absolute total expectation bounded by $2^{-h}\prod_p(1+4|\mathbb EY_p|+4\mathbb EY_p^2)=O_R(2^{-h})$, by inserting a factor two per selected occurrence. Choose $R$ then $h$ to make $\mathbb E W_1^2$ as small as desired.

Take $W=W_0W_1$. CRT gives distinct reduced fractions, with coefficients exactly $\mu(d)/\varphi(d)$ and all periods bounded by a fixed power of $L$. Prescribed nonsquarefree denominators can be included with zero coefficients. The upper $\lvert W\rvert\le B_0|W_1|$ transfers to the actual prime sum by Cauchy and Siegel–Walfisz for $B_0$ and $B_0W_1^2$: termwise periods remain logarithmic powers, and the number of terms and absolute coefficient totals cost only fixed log powers. Independence between the two prime blocks is used **only** in the CRT main term. The finite CRT mean of $W(N-m)$ is exactly the second coefficient sum in (1) and obeys the same bound.

## 2. Why overlapping families do not spoil the signed charge

For a proper factor $s\mid n$ let $\mathcal G_s$ be the union of windows of common original half-width $\Delta=L^A/N$ centered at $\theta+b/s$, $\theta\in\Theta_N$, $b\bmod s$. On a rank-$j$ row $n=p_1\cdots p_j$, the union over all proper factors is the union of the $j$ families $s=n/p_i$. Use inclusion–exclusion on these full families. The common exact centers in an intersection indexed by $J$ form the family for $g=n/\prod_{i\in J}p_i$.

Here is a signed estimate for the other intersections, valid also when the shared factor $g$ is large. Fix the shifts $\theta_i$ with lcm of denominators $l$, and lift the near centers to numerators $t+h_i$ modulo $ln$; their offsets $h_i$ have log size. At a noncommon intersection there are at least two distinct offsets. The center constraints determine $t\bmod lv$ with $v=n/g$, leaving $g$ equal lifts. Sum the lifts **before** taking absolute values. The substitution $\beta=g\alpha$ then restricts the left frequencies to $m=N+gk$, of length $X\asymp N/g$. For one class of equal offsets with prime product $d\asymp D_1$, write $u=v/d\asymp U_1$. Its projected center is $b/(lu)$ with $(b,u)=1$: for each prime outside the class, $bd$ is congruent to the nonzero difference of offsets. Given $b,u$, the possible $d$ occupy a fixed residue modulo $u$, with bounded reconstruction multiplicity; there are $O(1+D_1/U_1)$ such labels. The distinct centers have spacing $\gg1/(lU_1^2)$. Both $D_1,U_1\gg N^\tau$, and $D_1U_1\asymp X$.

Put each intersection interval inside the corresponding projected window of width $O(g\Delta)$. At any common displacement the additive large sieve on the left series then has squared bound $\ll(1+D_1/U_1)(X+U_1^2)X$ up to log powers. There are $O(X)$ rows for fixed $g$ and dyadic configuration. Cauchy followed by integration over length $O(L^A/X)$ gives $O((D_1+U_1)L^{O(1)})=O(XN^{-\tau} L^{O(1)})$. The identity behind this estimate is $(1+D_1/U_1)(D_1U_1+U_1^2)=(D_1+U_1)^2$. Sum over $g$ by $\sum_g N/g\ll N L$ and over the log-many remaining configurations. The error is power-small on the $H$ scale. Inclusion–exclusion now leaves just a signed sum of full families on literal divisors. This is an estimate of their signed integral, not an estimate of the sum of the absolute integrands.

## 3. Full families on the actual fixed center

For fixed literal $s>1$ put $X=N/s$ and write the true cofactor as a product of its remaining literal primes. Its continuous density $b_s(t)$ has sup norm and variation $O(1/L)$: reserve one genuine cofactor prime and convert the others by harmonic integration. At a selected rational $s\theta$, PNT/Siegel–Walfisz gives arbitrary-log prefix agreement with $c_\theta b_s(t)$, uniformly at endpoints. One can first freeze the other cofactor slots; each reserved prime is polynomially large and the frozen harmonic weights sum to $O(1)$. The dependence of the angular weights on the last slot is bounded variation, and repeated factors or polynomial-size prime contacts cost a power after summing. Also $\sum_s X\ll N$ by the literal-prime harmonic bounds, for each fixed subset size.

For a full family, summation over its $s$ translates kills all $m$ except $m\equiv N\bmod s$. Exactly as for the continuous version of [Hard][Hard], use the relative hard cutoff $L^A/X$ and partial summation. The complementary projection divided by the first difference has $\ell^1$ norm $O(XL^{1-A})$ on the required finite range; by the $O(1/L)$ variation of the density this gives $O(XL^{-A})$ inverse error per label. The prefix error saves any fixed log power after choosing it after $A,F$. The recovered phase at the true center is $e(-\theta(N-m))$, not averaged over targets. The family is therefore calibrated to $\sum_m P(m) W(N-m)D_h(N-m)+o(H)$, where $D_h(n)=\sum_{s\mid n,\ s\text{ a literal }h\text{-factor label}}b_s(n/s)$. The number of such labels per actual $n$ is bounded in terms of $\tau$, so $\|D_h\|_\infty=O_\tau(1/L)$. By (1) this charge is $O(\delta H)+o(H)$.

Include in the ordinary major arcs all reduced denominators through $L^K$ for fixed $K\ge F$, with the same width $\Delta$. A full family meets them only on its exact inherited windows at the selected $\theta$; nonzero literal denominator parts are separated by a power. The signed inherited contribution of the family has the common archimedean integral multiplied by $\sum_\theta c_\theta^2e(-N\theta)$. That integral is $O(H_0)$ by the usual continuous decay on each side (separately each right label contributes $O(X/[L(1+N|\alpha-\theta|)])$). Thus the inherited charge is also $O(\delta H)$; common centers with $g=1$ are entirely inherited. The small cost survives after all signed inclusions and exclusions. There is no ordering constraint between a prime sampling exponent and $F$ because this proof is continuous.

## 4. The resulting sufficient target

Define $Z^*_{2:3}$ by integrating the original true $P\times A_{2:3}$ integrand outside the ordinary major arcs and all the above proper-divisor families, termwise in the literal right row. It is a real signed phase, normalized as before by $H$ when used as a coefficient. The ordinary major term is $\xi(M_2+M_3)S_K(N)H+o(H)$, where $S_K$ is the usual truncated singular series divided by $\mathfrak S(N)$. Uniformly $S_K(N)\le1+o(1)$: separate the squarefree divisor into its part supported on $p\mid N$ and its coprime part. The first normalized Euler weights are the law of independent Bernoulli $1/p$ choices; the second signed weights have sum one and uniformly bounded $\sqrt d$ moment in absolute value. In a shrinking logarithmic interval around fixed $K$, the first law has mass $o(1)$ uniformly: insert its nonnegative log-size and expose one included prime, then the harmonic log sum on a log interval of length $\eta\log\log N$ is $O(\eta\log\log N+1)$. This allows moving the threshold by the coprime part's log-size at $o(1)$ cost by truncating that part first.

Take $\delta$ so the total charge is $\le.0001H+o(H)$. With the existing actual rank-four and higher charges,
$$
 U\le .998(M_2+M_3+3.4197M_4)+.000020+.0001+Z^*_{2:3}/H+o(1)
     <2.334114+Z^*_{2:3}/H+o(1).
$$
Thus $.6013H+o(H)$ on this new phase would meet $2.93549$. This is a smaller-frequency-support reformulation for each fixed even target; comparing its sufficient constant with an older constant is not a bound on either phase. The open step remains to estimate the actual joint signed remainder.

[Refunds]: https://github.com/MakiseKurisu816/goldbach-research/blob/fb503688b6f76fe3c34570f7205605ef8b75c5ad/notes/fixed-even-marked-all-pairs-refund.md
[Pair]: https://github.com/MakiseKurisu816/goldbach-research/blob/8abe36e119a98abf61b987372bf0e8ecd4b889e9/notes/fixed-even-rank-three-pair-grid-budget.md
[Selective]: https://github.com/MakiseKurisu816/goldbach-research/blob/31a35f1f0be159039fd9f375fc83b8d613d486b0/notes/fixed-even-selective-giant-grid-reduction.md
[Hard]: https://github.com/MakiseKurisu816/goldbach-research/blob/d465261ebe9500e4c359327ab0abcf4a99dec548/notes/fixed-even-hard-giant-factor-moving-grid.md
