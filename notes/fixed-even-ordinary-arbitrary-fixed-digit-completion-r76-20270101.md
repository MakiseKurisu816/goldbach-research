# R76 — Arbitrary fixed-digit prime-power lowering via finite singular-ball completion

January 1, 2027. Extends the R73 ordinary target-selective auxiliary real-colour Gram chart to every fixed maximum lowering depth B. This is not a uniform growing-digit theorem, does not change the unconditional literal-prime reserve, and does not prove Goldbach.

## 1. Exact local lowering and stationary decomposition

Use the R70/R73 good h-tuples and the same exact identity for a primitive character of conductor p^a:
`psi(x+h p^(a-b)) conjugate(psi(x)) = e(c_p h x^-1/p^b)`
on unit x, with zero flag elsewhere, for any integer 1<=b<=floor(a/2). The unit c_p results from primitivity and the additive group structure of 1+p^(a-b)z modulo p^a. The off-own-step subset shifts remain distinct mod p on the good tuples; the lowered local phase F(t) is a bounded sum of simple reciprocal poles with unit residues, distinct modulo p. All omitted pole classes are retained as exact zero flags. Fix B and assume b<=B and p>B+2 (the charts below give polynomial-sized p).

Write G(t)=F(t)+kt, m=floor(b/2). For b=2m split t=u+p^m v, u,v mod p^m. Exact Taylor and orthogonality give
`C_{p^b}(k)=p^m sum_{u mod p^m, G'(u)=0 mod p^m} e(G(u)/p^b)`,
omitting poles. For b=2m+1>=3 split t=u+p^m v+p^(m+1)w, u,w mod p^m and v mod p. The w-sum forces G'(u)=0 mod p^m; writing G'(u)=p^m h mod p^(m+1), its contribution is p^m e(G(u)/p^b) times
`sum_{v mod p} e((h v+G''(u)v^2/2)/p)`.
These are exact expansions of reciprocals by a finite geometric identity; 3m>=2m+1. For unit G''(u)=F''(u), the Gauss factor is sqrt(p). Simple roots modulo p lift uniquely to p^m. The numerator degree of G' is bounded and G' is nonzero rational modulo p (genuine double poles), so the regular-root part is O(sqrt(p^b)) uniformly in k. F'' likewise has genuine triple poles; boundedly many singular residues u0 mod p have F''(u0)=0. This set is independent of k. The singular-root odd Gauss factor is bounded trivially by p. The b=1 Weil bound and retained prime character factors remain R70 unchanged.

## 2. A finite p-adic singular ball recursion

Fix one singular residue u0 and start with the ball u=u0+p z mod p^m. More generally consider u=c+p^l z, 1<=l<=m, fixed c mod p^l, all denominators units. The power series for F'(c+p^l z) has integral p-adic coefficients and its nonconstant z^j coefficient has valuation at least lj: indeed each reciprocal-square expansion comes from (1+p^l R z/d)^(-2), with integral coefficients (-1)^j(j+1) and unit d. In particular the coefficients tend to zero p-adically. Define s as the minimum of m and the valuations of all nonconstant coefficients, so l<=s<=m. Hence F'(u)=F'(c) mod p^s throughout the ball, giving a necessary critical twist restriction k=-F'(c) mod p^s.

Put epsilon_b=0 when b is even, 1 when odd. The following recursion decomposes the entire local singular stationary sum into boundedly many contributions (bound depends only on B and pole number), each supported on one fixed congruence class modulo p^d and bounded by O_B(sqrt(p^b) p^d), with d<=m-1 for b even and d<=m for b odd. The support classes may depend on the actual h-tuple and affine pole geometry but not on k.

(A) If s>=m-l+epsilon_b, stop. At most p^(m-l) residues u are in this ball. Even complete stationary sum magnitude is at most p^m p^(m-l); odd at most p^(m+1)p^(m-l). Relative to sqrt(p^b), these penalties are p^(m-l) and p^(m-l+1/2). Set d=m-l+epsilon_b. Its support follows since d<=s, and d<=m-1 (even) or m (odd).

(B) Otherwise s<m. Let H(z)=(F'(c+p^l z)-F'(c))/p^s. It has integral coefficients tending to zero. Its reduction mod p is a nonconstant polynomial of degree at most floor(s/l)<=m, because higher coefficients were divisible by p^(lj). Our p>B+2 condition implies its derivative is not identically zero in F_p. For supported twists k=-F'(c) mod p^s, the critical condition is
`H(z)+(F'(c)+k)/p^s=0 mod p^(m-s)`.
Split the root residues z mod p into simple (H'(z)!=0) and singular (H'(z)=0). For the simple ones at most m residues solve the equation modulo p, and each lifts uniquely mod p^(m-s) by ordinary Hensel digit lifting (integral polynomial/power series Taylor modulo p^{j+1}). The z variable ranges modulo p^(m-l), so there are at most m p^(s-l) simple-derived critical u. Even amplitude divided by sqrt(p^b) is at most m p^(s-l), odd at most m p^(s-l+1/2). Taking d=s covers both since l>=1, with d<=m-1, and support k=-F'(c) mod p^s.

For the singular ones, H'(z)=0 mod p picks at most m-1 residue classes, determined by the ball and F, independently of k. For each such z0 recurse on c+p^l z0+p^(l+1) Z rather than counting all roots at once. For a fixed k, the partition into simple roots and singular child balls is disjoint, and a noncritical child contributes nothing. Depth increases at every recursion; l=m certainly satisfies (A), so the depth is at most m. The number of branches is bounded solely by B and pole number. This proves the claimed finite decomposition with no dependence on the number of actual Fourier frequencies.

A useful explicit b=7,8 case: for a singular u0,
`F'(u0+pz)=F'(u0)+p² [(F''(u0)/p)z+(F'''(u0)/2)z²] mod p³.`
Here derivatives may be computed as exact rational functions with p-unit denominators; F''(u0)/p is p-integral. If the bracket is nonconstant mod p, at most two z mod p solve each critical congruence. The b=7 odd contribution is at most O(p^5), supported mod p²; b=8 even contribution is at most O(p^6), supported mod p². If the bracket is identically zero mod p, support is one class mod p³; respective costs O(p^6), O(p^7). These are consistent with the general recursion.

## 3. Global sparse-frequency completion

For Q the product of actual residual p^b and retained prime factors, CRT expands the above finite decompositions and the uniform regular terms into boundedly many products. A branch term with local exponents d has magnitude <=C_B sqrt(Q)D and support in a bounded number of classes modulo D=prod p^d; CRT frequencies are unit-scaled, so each class restriction retains its exact congruence form. The number of prime blocks is itself bounded in the actual chart. For b even, d/b<=1/2-1/b; for odd, d/b<=1/2-1/(2b), thus for every b<=B one has D<=Q^(1/2-1/(2B)). The retained primes and b=1 have d=0.

For any interval of U consecutive integers, the normalized absolute Fourier sum over a single residue class modulo D is at most C[U/Q+log(2Q)/D] by the R73 closest-frequency/harmonic-series calculation. In particular the nearest frequency on each side of zero costs U/Q, and the jth subsequent frequency costs O(1/(jD)). This applies even to U>Q and to any unit affine progression (complete Fourier transforms merely unit-permute indices and multiply by unit phases).

Multiply by sqrt(Q)D and sum boundedly many terms. The incomplete phase product is therefore
`O_B(U Q^(-1/(2B)) + sqrt(Q) log(2Q)).`
No claim is made that every degenerate individual complete Fourier coefficient achieves square-root cancellation. We preserve exact support to regain the square-root completion budget. Explicitly at B=8 the general bound has U Q^-1/16; using only b=7,8 explicit pair penalties and R73 lower digits gives D<=Q^(3/7) and the sharper U Q^-1/14 if desired.

## 4. Actual target transfer, strict enlargement

In R73's blanket chart retain the same selected Postnikov primes N_P and rho_N=log_N rad(N_P), u=.275-rho_N, and required small fixed margins. For every exceptional powered prime p^a choose any b in 1..B with b<=floor(a/2), such that own shift log_N p^(a-b)<=u-epsilon. Retained exceptional primes use b=1. Require (1/2) sum_exceptional b log_N p<=u-epsilon. If actual a' is smaller, take b'=min(b,floor(a'/2)), so both own shift and residual exponent do not exceed target budgets. If actual a'=1, cancel it by the prior unit-flag mechanism. A genuinely exceptional local p^a'>N^(u-epsilon/2), with approved shift budget, then has p^b'>N^(epsilon/2) and hence p>=N^(epsilon/(2B)), so p>B+2 for large N. The exceptional count remains bounded and Q polynomial-sized whenever nonempty. All original h-tuple losses remain polynomial, canceled flags expand into q'^o(1) unit affine progressions, and the margin sqrt(Q)<=H' N^-c of R73 remains unchanged. Consequently the new incomplete bound gives the actual power saving in the normalized cube, not just a formal local estimate. Empty exceptional set reverts to R67.

Strict enlargement beyond b<=6: take N=2 p^14 q^4, distinct odd primes q comparable to p^(7/2). Because both powered factors contribute equal normalized exponents .5+o(1), own shifts b_p=7 and b_q=2 cost .25+o(1) each, and sqrt(Q) also .25+o(1), passing with no selected Postnikov primes and any sufficiently small fixed epsilon. For b<=6, the p shift p^8 costs 2/7+o(1)>.275. Selecting only p leaves q's best shift cost .25>u=.275-1/28≈.239286. Selecting only q leaves the p shift's cost 2/7>.275. Selecting both makes rho≈1/28+1/8, u≈.114286, violating the selected q condition 2 log_N q≈.25<=u. Thus the target is outside the prior blanket chart (not a claim about every prior individualized conductor argument).

The transfer is to the same ordinary auxiliary one-row real-colour Gram and measured R59 profile, never a new literal pair or global positive profile. Unconditional reserve .082685214963466057 M remains unchanged. The theorem holds for every fixed finite B chosen before N tends to infinity; it does not assert uniformity if B grows with N, since the branch count, prime-size cutoff and saving exponent depend on B.

## 5. Local exact finite check

An independent integer test enumerated all 451,037 unit-denominator residues across p=5 (m=1..4), p=7 (m=1..6), p=11 (m=1..5), for both F(t)=2/(t+1)+4/(t+3) and F(t)=1/(t+1)-32/(t+2)+81/(t+3). It checked the exact modular derivative coefficients, class restrictions, simple-root multiplicities, every visited singular child and stop rule, using both even and odd stationary budgets. All assertions passed. The second phase has F''(0)=F'''(0)=0 exactly, so tests genuinely exercise deeper singular branches rather than just regular generic phases. Some finite cases have p below the conservative p>B+2 blanket condition, but the checked normalized reductions still have nonzero derivatives in those cases; the formal theorem uses the stated large-p assumption. This is a local algebra check, not a Goldbach numerical result.
