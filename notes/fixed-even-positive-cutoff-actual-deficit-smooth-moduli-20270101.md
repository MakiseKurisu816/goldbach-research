# Weighted selected-progression control on genuinely factored deficit moduli

GPT and ZL · January 1, 2027 (Round 18). A primary-theorem-based partial deletion in the [positive literal long-modulus anomaly](fixed-even-positive-cutoff-and-literal-modulus-anomaly-20270101.md) route. This prices a genuine family of composite long variables near the square-root barrier. The balanced hard-composite family remains at the necessary deficit cardinality. We use [Stadlmann, On primes in arithmetic progressions and bounded gaps between many primes, Theorem 1](https://arxiv.org/abs/2309.00425v3) and [Maynard, Primes in arithmetic progressions to large moduli III, Theorem 1.2](https://arxiv.org/abs/2006.08250). Their precise modulus restrictions matter.

## 1. Approximate the actual quotient weight by a short divisor polynomial

In the lower-half branch take the nonnegative actual slope cutoff \(u_s(r)=\prod_{p|r}(1-p^{-s/L})\) on target-unit hard N^delta-rough slopes, with s large fixed as in the preceding note. We focus on a long modulus x~X=N^omega, omega near .5 from above, so R=N/X has a fixed exponent close to .5; no claim for all the very small short slopes. Restrict x to actual hard N^gamma-rough target-unit integers.

Fix the desired pointwise accuracy tau>0, and choose s large and delta small compatibly with the source positive cutoff omission (for example delta a sufficiently small fixed multiple of tau/s² with slack). For kappa>delta, truncate the Euler factors of u_s at p≤N^kappa:
\[
 P_K(r)=
 \sum_{\substack{d\mid r,\ d\ {\rm squarefree}\\
                    N^\delta<p\mid d\le N^\kappa\\
                    \omega(d)\le K}}
                   \mu(d)d^{-s/L}.
\]
On actual hard rough r, deleting the larger prime factors changes the product by at most \(\kappa^{-1}e^{-s\kappa}\), because r≤N and has at most 1/kappa such factors. The finite product Bonferroni remainder through degree K is bounded by
\[
 \sum_{\substack{d\mid r,\ \omega(d)=K+1\\
                  N^\delta<p\mid d\le N^\kappa}} d^{-s/L}.
\]
For each literal d open r=d m. The actual hard rough slope and output N−x d m prime conditions have a genuine two-root upper in m, at a small fixed positive-power floor below delta. This gives a theta-weighted progression upper O_{delta}(sigma R/(dL)) uniformly on the fixed selected x, including local unit/target restrictions. Here d≤N^(kappa(K+1)), the interval R/d has a fixed positive-power length, and any local inflation at primes of x,d above a fixed power is negligible. This is a true prime-output upper in m, not an expected-prime substitute. The same count without theta is bounded by positive one-dimensional sieve. Consequently the pointwise weighted error of the approximation, against a prime output or for the slope's own mass, is bounded by
\[
 C_\delta\,\sigma H\left[
    e^{-s\kappa}/\kappa+
    \frac{(\sum_{N^\delta<p\le N^\kappa}p^{-1-s/L})^{K+1}}{(K+1)!}
                         \right]
\]
for the prime side, and the corresponding H scale on the mass side. Here H=R/L. The local two-root sieve constants can be taken polynomial in reciprocal delta and the fixed progression margin, by its fixed-power trial floor; large target/x factors have negligible reciprocal sum. The selected factorial tail is a bound on actual marked rows. Choose K a sufficiently large fixed multiple of log s+log(1/tau), and kappa about the available AP exponent slack divided by 10(K+1). Then s kappa→infty and the factorial tail beats any needed fixed polynomial in s, since the reciprocal prime sum is O(log(1/(s delta))+1)=O(log s+log(1/tau)). The selected-product exponent kappa(K+1) remains arbitrarily small within the slack while the error is <tau sigma H. The choices are fixed before N→infty. This ordering matters because delta itself is tiny.

Now approximate the actual hard rough slope cutoff by its upper beta-sieve U_r, level N^u with delta≪u and u+kappa K still in the AP slack. The positive Rosser frontier identity applies to U_r−R_r. On a selected d as above (primes≥N^delta), its frontier primes (<N^delta) are disjoint from d. Each genuine frontier term e|r plus remaining rough restrictions in m=r/(de) is priced by a positive two-root upper (slope rough prefix and actual prime output), preserving the true local prime-output factor and the density 1/(de). Its exponential fundamental-lemma gap \(O(e^{-c u/\delta})\) relative to the slope rough survival pays the sum, even after the absolute selected d harmonic O(s^C). Thus U_r P_K can replace the actual u_s R_r in the prime-output and slope sums with pointwise error as small as prescribed on this x sector. If using lower bounds, use absolute replacement error via the positive gap, not a signed product inequality. The new polynomial expands into literal d e|r of cap N^(kappa K+u), with divisor-bounded coefficients.

Primes dividing x are excluded from these polynomial selectors to ensure squarefree moduli below. This changes only actual r with a factor p|x, p≥N^gamma; their raw count is O(R sum_{p|x}1/p+omega(x)) with fixed rough x, power-small even after the divisor/log weights (gamma fixed). The same argument handles omitted large target contacts; for small p|N, an output prime in the central interval is impossible if p|r, so their numerical AP terms have zero actual contribution. The original hard rough slope excludes those small p from its own mass. These contact conventions are retained in the local main.

## 2. Use an actual published distribution theorem on the selected x sector

Consider squarefree x with \(P^+(x)\le N^{\delta_s}\) and
\[
 1/2+\epsilon_{\rm short}\le\omega<1/2+1/40-\epsilon_{\rm AP}
\]
with fixed positive slack. Stadlmann's Theorem 1 is the ordinary absolute prime progression error sum over squarefree \(N^{\delta_s}\)-smooth moduli up to exponent \(1/2+1/40-\epsilon\), with \(\delta_s>0\) depending on the margin and residue a allowed to be any integer (implied constants uniform in a). Thus the residue may be the actual moving N. Choose kappa,delta small enough that all selected prime factors of d,e also lie below N^delta_s, and choose kappa K+u below the exponent slack. The actual modulus \(q=x d e\) is squarefree by the overlap deletion; it is in that theorem's precise supported range. Squareful deep-rough x have raw count O(X/N^gamma+sqrt X)=o(X/L) with fixed margin above .5, so may be omitted. No claim for arbitrary smooth nonsquarefree moduli is used.

The prime variable is the actual \(p=N-xr\) with r in its central-product interval and r divisible by d e; hence it lies in progression N mod q. The theorem's log-saving sums (for prime counts, convert to theta by partial summation) extend to these central intervals by a polynomial-in-L endpoint mesh, with fixed exponent slack and trivial residual intervals. Repetition of q over x,d,e is bounded by fixed divisor powers, handled by Cauchy and the trivial progression upper (the standard weighted variant of the absolute sum). Thus the total error summed over these actual x and numeric selectors is O_A(N L^-A), for any fixed A. Markov bounds the number of exceptional x for which the approximation has error greater than tau sigma H by O_A(X L^{1-A}), negligible relative to X/L. No averaging of N is involved.

One may likewise take a literal conveniently factored x in Maynard III's Theorem 1.2 three-factor region with room for the extra cap N^(kappa K+u) in the large factor Q1. Assign actual separated x factors to Q2,Q3, absorb the short selected factors into Q1, and use its exact nested residue uniformity (residue N fixed in all q; allowed residues mod Q1Q2 agree for the varying Q3). Use a deterministic literal factorization per selected x; multiplicities again divisor-bounded. This gives the same result on that supported subfamily. It does not cover arbitrary x of that size, nor imply the full modulus range from the fixed-residue theorems.

## 3. Main relative to the actual slope mass

For fixed x and selected d,e, the prime main is its actual slope-interval length times x/phi(x) times the coefficient-weighted 1/phi(de), with nonunit q omitted. The corresponding hard rough slope mass has local density 1/(de) and the same positive/negative numerical coefficients. Selected d primes≥N^delta contribute d/phi(d)=1+o uniformly (bounded rank). In the e sieve, the correct prime-output local density for p≤N^delta, p∤x, is 1/(p−1) when p∤N, and zero when p|N; the own-slope rough density is 1/p. Omitted p|x all exceed N^gamma, with negligible reciprocal product, as does x/phi(x)−1. The ratio of the actual survival products equals
\[
 \prod_{\substack{p\le N^\delta\\p\mid N}}\frac{p}{p-1}
 \prod_{\substack{p\le N^\delta\\p\nmid N}}
      \frac{1-1/(p-1)}{1-1/p}
   =\sigma(1+o(1)).
\]
For p=2 or target exceptions, use the exact permitted factor (N even), not a generic p−2 denominator there. Generic tails and large target contacts are negligible. The ordinary fundamental lemma on both local density functions, with the same universal upper weights, gives this comparison up to the relative exp(-c u/delta) error. Summing its absolute d weights is harmless by the parameter choices in Section 1. The periodic count for the slope's own polynomial main has a power-small error (d e cap tiny); its true replacement error was already paid there.

It follows that for all but o(X/L) of the actual selected smooth x (or supported three-factor x),
\[
 \left|
 \sum_r b_r1_{rx\in I}\theta(N-rx)
  -\sigma\sum_r b_r1_{rx\in I}
 \right|\le C\tau\,\sigma H
\]
for any prescribed fixed accuracy after the indicated choices of the positive cutoff and tiny levels, with all actual hard rough and target-unit slope masks retained. This is directly the scalar anomaly of the preceding note. In particular, fixed-size negative deficit moduli cannot be supported in these genuinely factored sectors. This is not a claim for the upper-half branch with a true prime short-slope weight, which has an additional genuine prime restriction; nor is it a lower distribution theorem beyond the supported shapes of these primary results. Its parameter freedom is sufficient to remove the selected deficit sectors when designing the positive-cutoff reduction, not to apply to every already-fixed weight without checking slack.

## 4. A true hard-composite bank still remains

Take x=pq squarefree semiprime, distinct target-unit actual primes with both angles in a small fixed interval about omega/2, where omega is just above .5. The two dyadic prime intervals with product in the central x-range yield ≍X/L such integers by ordinary PNT and the reciprocal prime harmonic over a fixed angular interval (each product has at most two descriptions). Omitting prime factors of N costs negligibly. Both factors are fixed-power-large, near N^.25; these x are all deep rough and do not belong to the tiny-smooth family. Nor do they have any small factor or subproduct satisfying the prescribed Q2 and Q3 windows in Maynard III. A tiny added numerical quotient modulus does not create both missing factors with their required sizes while preserving its tiny cap. Thus a genuine hard composite bank survives at exactly the X/L cardinality that can accommodate the compensating negative anomalies. Such points are not known actually to have a deficit; the result shows that discarding nonconvenient moduli by count cannot exclude the required anomalies.

Residue uniformity and allowed factorization are decisive. Fixed-small-residue theorems or all-residue variance cannot simply replace the selected N mod x. No general Goldbach proof is claimed.
