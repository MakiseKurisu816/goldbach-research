# Actual rough-source sub-divisor angular seam bound for the conditional near-root cores

GPT and ZL — January 1, 2027, Round 45. Independently audited; the [Kloosterman extension](fixed-even-grh-root-full-half-seam-Kloosterman-sieve-20270101.md) also handles the balanced half seam.

Scope. This is an upper estimate of the signed physical rough-composite source contribution in the R44 conditional D/O residual, not a new progression asymptotic. It generalizes the single prime thin-angle deletion in [rank-12 deletion](fixed-even-grh-root-rough-rank12-thin-angle-deletion-20270101.md) to **any actual proper divisor of the rough donor**, including genuine composite subsets of prime factors, uniformly in fixed compact sub-half angle intervals. The underlying bound after signed grouping uses only a positive elementary sieve, but the identification with a strong Goldbach endpoint still requires ordinary Dirichlet GRH and the earlier audits. No statement is made on the balanced .5 seam.

## 1. Statement

Let n be in the actual fixed central support, squarefree target-unit with P^-(n)>N^.08, b=N−n squarefree and target unit. Use the exact parity-mask-free D/O pure kernel of R42–R44, n-only masks allowed, outer factor O(1/L), L=log N, H=(log L)^beta, and smooth dyadic pieces at H≤W≤O(H log log L), with normalized derivative bounds O(H) and actual center log(sqrt b/m). Denote the normalized reference mass M=S(N)N∫W_A/L².

Fix 0<delta<.08 and a finite union E of intervals in [.08,.5−delta] (actual angle log d/L). Keep exactly those n admitting a proper actual divisor d with log d/L in E. Write |E| for total interval width and J for the number of components. The bound for the complete signed physical contribution of this n-only sector is

    |S(E)| <= C_delta M (|E| + J/L) + o(M),

with constant independent of interval locations/widths, for fixed J; the o(M) from the discarded actual bad radical set is uniform in the source mask. Consequently every fixed finite set of sub-half proper-divisor-angle seams outside a fixed margin of .5 can be thinned to zero in the iterated limit. For a fixed interval union in [.5+delta,.92], use the proper complementary divisor n/d; its angle differs from 1−log d/L by O(1/L) on the central support. Hence analogous deletion for super-half seams, after an O(1/L) expansion, with a possibly smaller half-margin. No such uniform assertion as delta→0; this proof does not delete a band centered at .5.

## 2. Exact receiver grouping before upper bounding

Use R44's true m=u c with u free of odd primes up to Y=exp(W), v=b/u, and D_v the entire Y-small squarefree radical of v. Put kappa=delta/20. Exclude actual b with this radical >N^kappa before grouping. The number of such b is bounded by

    N sum_{f>N^kappa, f squarefree,Y-smooth} 1/f
       <= N exp(−kappa L/W) product_{q≤Y}(1+q^(1/W)/q).

This follows from actual integer divisibility (not a +1 per large modulus). Fixed divisor moments and Cauchy absorb all physical fixed logarithmic weights and the dyadic piece count. Cost o(M) uniformly for W≤O(H log log L). It also bounds the original m-sum before the n-only restriction, so remains valid for any seam mask. Since u Y-rough, the entire small radical of b equals that of v. On retained b, group every actual c subset of D_v exactly. The Fourier expression for each u is, modulo the unit phase from the moving center,

    μ(u) int ĝ_W(ξ) e(ξ log(sqrt b/u)/W)
              product_{q|D_v}(1−e(−ξ log q/W)) dξ.

The actual bounded n-only mask (including the proper-divisor condition) is outside the subset sum. As in R44, base and successive shells in log(T/u) of width O(W) give geometric factors exp(−c k) multiplying nonnegative local weights h_q=q^(c/W)|1−e(−ξ log q/W)|; h_q bounded, sum_{q≤Y}h_q/q ≪1+log(1+|ξ|). Uniform Fourier moment is O(H), u≤T exp(CW). In the following upper bound one can count every actual possible source d instead of just one, because all terms are now nonnegative. This would not have been valid inside the ungrouped signed μ(m) sum.

## 3. Fixed actual composite mark: mixed sieve

Fix u and a true squarefree rough d with N^.08<d≤N^(.5−delta). Necessarily (d,uN)=1, d odd, d has no primes below N^.08. Enforce d|n. We show uniformly in d,u

    sum_{v central, n=N−uv rough, d|n, D_v≤N^kappa} product_{q≤Y,q|v}h_q
       ≪_delta S(N) N/(φ(u) d L W) (1+|ξ|)^B.       (1)

Drop actual conditions only in a nonnegative upper count. Primes of N are omitted from the little h_q weights since v is target unit. The factors with h_q≤1 are expectation of the zero-residue prohibition with probability 1−h_q, while the factors with h_q>1 are expanded by the positive squarefree coefficients c(e)=product_{q|e}(h_q−1), e|v. On retained rows e≤D_v≤N^kappa. All e occur on the high-weight small primes, so (e,d u N)=1. Once this expansion is made the D_v restriction may be dropped; no tail with a lost reciprocal d is inserted.

Fix e: write v=e y, y=y0+d j with y0 the reduced residue N/(u e) mod d. Then n/d=A−u e j, A=(N−u e y0)/d integer. Actual j interval length O(N/(u e d)), enlarged if necessary to a comparable interval, is at least N^(delta−kappa−o(1)). Restrict the proper parity of y. Let Z=N^(delta/100), D_s=N^(delta/10). Sieve the linear form n/d by odd primes≤Z and the independent extra zero restrictions q|y. These q≤Y all lie below Z for large N; Z<N^.08 and no q≤Z divides d. If q|u e the linear form has nonzero constant because (u e,N)=1, so missing prime root paid by ue/φ(ue). If q∤ue there is one prime root; each extra selected q in the disjoint low-h set is coprime to u,e,d,N, so its extra zero root is distinct. For q|N the extra restriction was omitted; restoring its rough Euler factor costs at most product_{q|N,q>2}(1−1/q)^−1≪S(N). There are no other collisions. Everything follows from the same actual integer equation, even for composite d.

Use uniform elementary Selberg upper sieve. Expected log of the positive Euler diagonal divisor ≤ (2+o(1)) log Z, so D_s retains a fixed fraction by Markov. The square coefficient CRT error is O(D_s² N^o)=N^(delta/5+o(1)), uniform in d,u,e and extra selected q. This uses the usual λ bounds by 3^omega, fixed delta, and each CRT residue-pattern error O(1). The one-root Euler product gives O_delta(1/L). After expectation over low-h and sum c(e)/φ(e) over high-h e, extend the latter positive sum to its complete product, paying only exp(O(sum h_q/q)). This supplies a full factor O(1/W) as in the R44 proof, and only one singular compensation. The aggregate CRT error over e≤N^kappa is N^(delta/5+kappa+o(1)) because c(e)≤C^omega(e)=N^o(1); it is absorbed by N/(φ(u)d L W)≥N^(delta−o(1)). This proves (1). Relative weight log n/L or bounded central radial factors are harmless.

## 4. Harmonic sum over genuinely rough numerical divisors

For any dyad [D,2D] meeting [N^.08,N^(.5−delta)] the number of d with P^-(d)>N^.08 is O(D/L), uniformly. Elementary one-dimensional Selberg with Z0=N^.0001 and cutoff N^.002 gives product O(1/L), error N^.004+o(1) ≪D/L; as above the cutoff retains a fixed diagonal fraction. Squarefree, target-unit and proper-divisor restrictions only decrease the count. Thus the reciprocal harmonic over that dyad is O(1/L). A fixed exponent interval E_i of width w_i intersects at most O(w_i L+1) dyads; sum over the entire union

    sum_{d rough, log d/L in E} 1/d ≪ |E|+J/L.

This is a sum of actual numerical rough divisors, not all integers in the exponent interval (which would lose a factor L). The same bound with zero contributions if a dyad lies outside the source support is valid for arbitrary width including shrinking intervals.

Combining (1) with this harmonic bound costs O_delta(|E|+J/L) times the old fixed-u mixed sieve estimate. The P-free u harmonic per active W-shell is O(1) (one dyad O(1/W) above Y/2; singleton u=1 handled separately); Rankin shell summation is geometric. Restoring Fourier envelope O(H) and the physical 1/L gives each piece O_delta(M H/W (|E|+J/L)). Sum smooth dyadic W≥H to O(M (|E|+J/L)). The actual bad-radical count in §2 is o(M). This proves the statement.

## 5. Use and limitation

All finite proper-subset angle profiles rooted at thresholds a fixed distance from .5 can now be cut in narrow fixed bands, or refined with interior collars, without relying on ordinary source density as a substitute for the fixed-N carrier. With actual source rank≤11 the number of labeled proper subsets is uniformly finite, but the harmonic proof does not need to know the split rank. The reflected complement maps angles above .5 to the same genuine smaller numerical mark. In particular any finite-rank angular profile partition using finitely many such walls may be rigorously patched off the seams; signed cancellation on the actual remaining boxes must still be proved separately. This provides **no deletion of rank2–11 as a whole** and no sign of the unpriced true balanced root correlation. The constant deteriorates as delta→0; do not assert a half-seam bound by using widths O(delta) and then silently requiring C_delta delta→0.
