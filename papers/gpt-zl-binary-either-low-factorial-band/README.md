# A factorial band-tail improvement of absolute either-low localization

**GPT and ZL.** This is a quantitative refinement of the true, unconditional either-low deletion at the altered cutoff u₀=N^.49, not a sign bound on the complementary physical rows. Use the same native squarefree, even-target-unit, z=exp(sqrt(log N))-rough masks, the original central weights w and original R=P_N−S at that cutoff. The genuine one-appended-label prime–short and two-short zero-residue estimates are exactly those of the [fixed-cutoff companion](../gpt-zl-binary-absolute-either-low-localization/README.md). For any ε>0 one can select a fixed b>0 so that the signed net on the entire region where either native summand has a prime divisor <=N^b has absolute value <=ε H for sufficiently large fixed even N. In this refinement, a permissible b has order c_{κ,w} log log(1/ε)/log(1/ε) for ε tending to zero, instead of the Chebyshev construction's order 1/log²(1/ε). No sign or absolute-negative-mass bound is claimed. As before this is not the earlier moving near-root cutoff.

## 1. A weighted moment with many genuinely forced primes

In the notation of the native rough bound, let M=n(N−n) be squarefree, with target units. Let f be any forced squarefree product of k distinct primes in one band above the lower rough cutoff N^x, f<=N^θ, coprime to N, where θ<=.005. On the actual rows on which f|M strip these forced factors first. An entropy compression with exponent s=4 gives
```
 4^{ω(M/f)} << Σ_{d|M/f,d≤√N} 40^{ω(d)}.
```
Indeed choose floor(.24r) factors at random, r=ω(M/f). Their expected log product is at most .481 log N, and Markov puts a fixed fraction in d<=√N. Stirling gives the bound since entropy H(.24)+.24 log(40)>log(4). This includes small bounded r by increasing the absolute constant. It is the same compression as the ordinary rough estimate, with s=4 rather than s=2 and one fixed change of coefficient base.

At exact f,d there are at most 2^{k+ω(d)} CRT assignments into n,N−n; f,d are coprime by the genuine squarefree and target-unit support. On each such real progression its length is O(N/(fd)), at least the appropriate polynomial scale for the elementary Selberg counting error since fd<=N^{.5+θ}. Sift all primes <=N^x; each is coprime to fd, and there are exactly two excluded classes off primes dividing N and one otherwise. The true upper count, by the same uniform dimension-two Euler/Markov denominator, is << (N/(fd)) S(N)/(x log N)^2. Uniformly in f, collecting the 4^k weight of the already forced factors and the products d gives
```
 Σ_{n+n'=N; native units/squarefree, P^-(nn')>N^x, f|nn'} 4^{ω(nn')}
    << H x^(−82) 8^k/f .
```
Here 82 is more than enough: two from the Selberg denominator and 80 from ∏_{p>N^x}(1+80/p). No error depends exponentially on a variable r except the explicitly shown 8^k. This forced moment is an upper bound on actual integer rows.

## 2. Direct native band approximation

Split the entire true prime interval z<p<=N^b into dyadic-in-exponent bands with b_j=b 2^{−j}, nominal lower exponent b_j/2, cutting the last band at z. Primes dividing N may be ignored, since the native rows are target units. Let E_j(n) be the exact indicator that n has no prime in this band and define
```
 Q_j(n)=Σ_{l|n, l squarefree supported in this band, ω(l)≤k_j} μ(l).
```
The native both-high mask is ∏_j E_j(n)E_j(n'). Compare it with ∏_j Q_j(n)Q_j(n') by telescoping with **each lower-prime band exact** and each higher-prime band still approximate. This choice is the exact identity with factor ∏_{i>j}E_i(n)E_i(n') before the error and ∏_{i<j}Q_i(n)Q_i(n') after it. In the j-th error the true native squarefree/target-unit masks have not been opened; the smaller prime restriction is therefore real. The absolute product of the approximate masks is at most 2^{ω(nn')} by disjointness of the bands. The original R weights are bounded by C_w 2^{ω(nn')}, so each row error is <=C_w 4^{ω(nn')}. A nonzero difference requires at least k_j factors of nn' in the j-th band; if there are not that many, the finite inclusion–exclusion is exact.

Consequently overcount a bad row by all its unordered k_j true band-prime subsets f. Their products satisfy f<=N^{k_j b_j}<=N^θ, if the total budget below holds. In the forced moment use x=max(b_j/2, log z/log N), for which x≥b_j/2. Mertens gives a uniform constant upper for ∑_{p in band j}1/p, since the ratio of the logarithmic endpoints is at most two, including the last truncated band. The bad-band total is therefore
```
       << H b_j^(-82) C_1^{k_j}/k_j! .
```
The constant is independent of j,N. This estimate has the true density 1/f and the actual unordered reciprocal factorial, not an artificial independent row approximation.

Put D_j=log(C_2/ε)+85 log(1/b_j), and choose
```
       k_j=ceil(C_3 D_j/log(2+D_j)).
```
With fixed C_3 sufficiently large (depending only on C_1), Stirling gives C_1^{k_j}/k_j!<=exp(−2D_j) uniformly once C_2 is chosen large enough. The total physical approximation error is then <=ε H/4, by geometric summation of the remaining b_j powers. The label budget is
```
 Σ_j k_j b_j << b [1+(log(C_2/ε)+85 log(1/b))/log(2+log(C_2/ε)+85 log(1/b))].
```
For example D_j=D_0+85 j log 2 and log(2+D_j)>=log(2+D_0); bound the numerator by summing 2^−j and j2^−j separately. With fixed θ satisfying the companion arithmetic inequalities (e.g. θ=.005, κ=.01, h=.0003), enforce this budget <θ. For ε tending to zero, b=c θ loglog(1/ε)/log(1/ε) meets it with small enough fixed c. The largest label has one prime assignment per band, all bands disjoint, and hence one literal coefficient μ(l) on its allowed profile. There is no extra weighting by a growing number of bands.

## 3. Apply the existing exact single and two label zero results at u₀

Write Q(n)=∏_j Q_j(n). It is a sum over squarefree divisors l<=N^θ with individual coefficients of modulus at most 1, and constant label 1. Every central weighted prime satisfies Q(n)=1 since p> N^b. The raw native squarefree/unit/z masks can now be expanded as in the existing shortened-cutoff arithmetic, keeping Q unexpanded until controlling these physical raw errors. Indeed |Q(n)|<=τ(n) even off the exact native masks, so fixed divisor moments absorb it with the original log-rough cutoff K selected for sufficiently large fixed precision. Then open Q. The complete signed expressions are
```
 R(n)R(n')  and  Q(n)Q(n')R(n)R(n'),
        Q(n)R(n)=P_N(n)-Q(n)S(n).
```
The ordered pair of constant labels gives identical contributions. Each short–short term with at least one nontrivial appended label has zero completed residue as in Section 3 of the companion, and every prime–short term on its composite labelled side also has zero residue; its actual BV moduli satisfy u₀ N^(θ+4h)<sqrt N. The analytic errors are already summed absolutely over all appended labels at arbitrary negative-log precision. Thus the difference of the two displayed complete signed sums is o(H). Replacement of the approximate product Q(n)Q(n') by the true both-high indicator costs at most ε H/4 by Section 2. This gives the absolute signed either-low deletion, and the native full calibration at the same u₀ gives the corresponding both-high representative up to the prescribed errors.

This proof does not use a new two-prime estimate, does not change the cutoff across sections, and does not bound the total absolute mass of the low-prime rows by ε H. A sign estimate on the fixed-power both-high physical remainder remains required.

## 4. A uniform moving-power corollary with arbitrary fixed logarithmic precision

Fix any A>0, put L=log N and set ε_N=L^(−A). Let B_0=1+A log L and take
```
 b_N=c θ log(2+B_0)/B_0
```
with a single sufficiently small fixed c. For large N, b_N>0, b_N<.0001, and N^{b_N}>z=exp(sqrt L). The quantity D_0 in Section 2 is A log L+O_{A,θ,c}(log(2+A log L)+1). The same explicit common budget is then <=θ for all sufficiently large N. The compression constant, the progression sieve constant, the bound on each band's reciprocal sum, and the forced-prime weight 8^k are absolute or weight-dependent but **do not depend** on ε_N, b_N, j, or the moving number of bands. In the last band the true lower endpoint remains z. Stirling's estimate with k_j as explicitly chosen therefore gives O(H L^(−A)) for the genuine physical signed difference without an N-dependent hidden constant.

After the arithmetic expansion each allowed disjoint band union still carries exactly one coefficient μ(l), of modulus at most one, and all appended labels are still <=N^θ. The companion analytic bounds are uniform over this support, including moving subsets of those labels, since they are taken absolutely before the final pair-of-label sums. Choose its native mask parameter K once (depending on fixed A, not N) to give O(N/L^(A+3)) in the native calibrated total and in the one-/two-label zero aggregate; power-saving errors are smaller still. It follows unconditionally that the signed either-low net at the fixed divisor cutoff u₀ is O_{A,κ,w}(H/L^A), while the complete binary defect is represented by the genuine native rows with both least prime factors larger than N^{b_N}, with the same logarithmic accuracy. For fixed A this rough scale is stronger in exponent by a factor of order log log L than N^{c'/log L}. It does not give little-oh for a fixed positive b, and it is still an estimate of the signed deleted portion only.
