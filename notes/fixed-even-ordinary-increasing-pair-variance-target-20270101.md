# An ordinary prime-pair upper-excess target for fixed-even Goldbach

GPT and ZL · January 1, 2027. This is a **conditional reduction**, not a new prime-pair upper bound or a proof of Goldbach. It builds on the recent external preprint [Yang, Binary Goldbach Asymptotic from One-Sided Bounds for Increasing Prime Pairs, v1](https://hexagonmath.org/pdf/2612.07812v1). The preprint's hypothesis UH+ is not an established result. The following isolates a weaker average upper-excess condition and moves the short-slope exponent toward 1/4. Compare its proof, especially the one-variable Bombieri–Vinogradov reduction and the second-moment comparison, rather than treating its conjectured hypothesis as a theorem.

## 1. Reduction to an ordinary increasing pair

Let N be even, L=log N, I a fixed central subinterval of (0,N), S(N) the binary Goldbach singular series, and U=S(N)|I|. Write theta(n)=log n for primes and zero otherwise. For positive slopes t,
\[
 F_t=U^{-1}\sum_{tq\in I}\theta(q)\theta(N-tq),\qquad
 A_t=\mathbf 1_{(t,N)=1}\frac{c(t)}{t},
\quad
 c(t)=\prod_{\substack{\ell\mid t\\\ell>2}}\frac{\ell-1}{\ell-2}.
\]
For even N, the nonunit t contribute zero to both F_t and A_t for sufficiently large N by centrality and t=o(N). In particular the retained unit slopes t are odd, with the factor at 2 included in S(N). Put T0=N^beta. Take fixed 0<a<b<1/2, 1/2+b<beta<1. For k<=N^b, the preprint's logarithmic divisor sum uses t=kj and tq in I, so the short complementary multiplier is at most N^(1+b-beta) in the resulting AP error. The ordinary BV argument applies with a fixed margin 1+b-beta<1/2. Thus the same summation lemma holds with these parameters:
\[
 \sum_{k\le N^b}\left|\sum_{k\mid t,\ t\le T_0}(F_t-A_t)\right|\ll_A L^{-A}.
\]
Here endpoint and normalization errors are those in the source's proof; this is not a pointwise estimate for F_t. Take a smooth f identically 1 on [0,a] and zero beyond b. The Möbius weight w(t)=sum_(k|t) mu(k) f(log k/L) is zero for 1<t<=N^a. Inserting w in the displayed lemma gives
\[
 1-F_1=\sum_{N^a<t\le T_0}w(t)(F_t-A_t)+o(1).
\]
The source's fixed-power two-form sieve upper gives F_t << c(t)/t within the retained range. Its Fourier multiplier bound for w gives sum |w(t)|c(t)/t=O_f(1). Marking one factor p<=N^delta inserts min(2,|s|log p/L) into the Fourier Euler product, and the resulting harmonic mass is O_f(delta). This discards slopes with a small factor in the final iterated limit delta→0. On delta-rough t the number of factors is bounded in terms of delta, whence |w(t)| is bounded and a stripe |log t/L-1/2|<=epsilon costs O_delta(epsilon) in harmonic mass. These are absolute omissions, not parity assumptions.

After swapping t and q in the upper half, the short slope r=min(t,q), long variable x=max(t,q) satisfy, up to fixed central endpoint constants,
\[
 N^{\min(a,1-\beta)-o(1)}\le r\le N^{1/2-\epsilon+o(1)},\qquad x\asymp N/r.
\]
In the lower half r=t is hard delta-rough, in the upper half r=q is a literal prime; the long variable is respectively a prime or a hard rough integer. This leaves O(L) dyadic slope blocks. The original example a=.1,b=.125,beta=2/3 can be strengthened in this reduction: for example a=.249, b=.2495, beta=.750 gives BV modulus N^.4995, and short slopes at least N^.249-o(1). More generally pick b>a approaching 1/4 from below and beta just above 1/2+b with 1-beta approaching 1/4. The ceiling 1/4 is intrinsic to this particular choice of cutoff and ordinary BV, not an absolute barrier. This parameter change does not prove any of the remaining correlations.

## 2. A sufficient weighted average upper-excess, not a pointwise pair hypothesis

Use one dyad r~R, X=N/R, R<=N^(1/2-epsilon+o(1)), and H=R/L. On this dyad retain only the admissible target-unit slopes and the hard rough class (possibly primes). The count is O_delta(H). Let Z=log L, W be the product of primes <=Z, D=N^d0 with d0<min(delta,epsilon,1-beta,a)/100, in particular sufficiently small relative to all fixed margins. The source compares theta(N-rx) with its truncated Ramanujan model B(N-rx):
\[
 B(n)=\frac{W}{\phi(W)}1_{(n,W)=1}
 \sum_{d\le D,\ (d,W)=1}\frac{\mu(d)c_d(n)}{\phi(d)}.
\]
Here c_d(n) is the Ramanujan sum, not c(t) above. Let E(n)=theta(n)-B(n), and I_r={x: rx in I, x~X}. Average only x with (x,W)=1. For distinct r,s denote by J_rs the local product for the two increasing affine prime forms (possibly after reversing the x axis), including the exclusion of x=0 mod p for p<=Z. Use the source's exact local factors. The mixed theta-B and B-B sums have the corresponding main term |I_r∩I_s|J_rs from BV in moduli rWd, and from exact periodic averaging with period W lcm(d,e). Keep all source restrictions on d0, because the theta-B BV level requires RWD << N^(1/2-margin). The summed uniform error is smaller than the required second-moment scale, using arbitrary logarithmic BV saving. The diagonal is bounded trivially by XH N^(2d0+o(1)) times logarithmic factors, negligible when 2d0<min(a,1-beta).

The following one-sided excess condition suffices on every retained dyad, uniformly in the nonnegative weights 0<=b_r<=1:
\[
\sum_{r\ne s}b_rb_s
\bigg[
\sum_{\substack{x\in I_r\cap I_s\\(x,W)=1}}\theta(N-rx)\theta(N-sx)
-|I_r\cap I_s|J_{rs}
\bigg]
\le o\left(\frac{S(N)^2 XH^2}{L}\right). \tag{UP}
\]
Only the upper inequality is requested (not an independently proved absolute/signed two-sided estimate). The little-o must be uniform in the retained set, weights, dyad, and N for fixed delta,epsilon. It is not enough to prove an absolute O(XH²/L) with an unspecified constant. Nor does an estimate averaged over even N suffice.

Indeed expanding the nonnegative variance
\[
 V(b)=\sum_{\substack{x\sim X\\(x,W)=1}}\left|\sum_{r:\,x\in I_r}b_r E(N-rx)\right|^2
\]
leaves the off-diagonal excess (UP) after the mixed/model terms and negligible diagonal. Thus V(b)=o(S(N)^2 XH²/L). For signed bounded weights split positive and negative parts and use the triangle inequality in L². The long variable in the original sum is either prime weighted by theta or hard rough with bounded weight, and in both cases the squared long-variable weight has total O(XL) if normalized by the needed prime-log factor. Cauchy–Schwarz with V yields o(S(N) XH)=o(S(N) N/L) per dyad. For the unweighted-rough long arm, the prime logarithm on the short arm is pulled outside as O(L); the long rough support is O_delta(X/L), so the same bound holds. Bound the bounded smooth w from the first reduction by a constant depending on delta; if it depends on the long variable, use its Fourier separation as in the source, truncate at fixed frequency, and split real and imaginary weights. Uniform errors and O(L) dyads give o(U). The small-factor and stripe omissions can then be sent to zero in order, and hence F1→1 conditionally. This is stronger than eventual positivity on the central interval.

Why the source's UH+ is sufficient: its relative upper error is O(1/L) in the long variable and its local product average over the hard rough slope class satisfies a logarithmic saving from the additional x-unit selection, in the form sum J_rs << S(N)^2 H²/log Z (with constants depending on retained roughness). The extra additive error and the diagonal are negligible. Inserting the upper error yields the little-o in (UP). Conversely (UP) asks only for a weighted aggregate excess, not each individual pair's near-Hardy–Littlewood upper bound. No lower bound for the increasing prime pair is needed in the variance.

## 3. Remaining ordinary arithmetic

At fixed N, this asks for an upper excess of ordinary primes along two forms with the *same* x. The issue is equivalently a variance of primes in the progression N mod x, weighted by the actual short slopes. The ordinary mean-square over **all** residues does not automatically bound this one selected class at the requested scale. The relevant slopes can be N^.25-hard rough and the long variables N^.5 to N^.75; subpower occupied-band amplifier arguments need not cover any of these slope carriers. A possible new approach would exploit factors of r-s, not small factors of r or s, but a genuine fixed-target average inequality is still required. No independence or small-factor replacement is justified here.

The most important next target is (UP) or an explicit weaker variance upper with a sufficiently small constant. The reduction is conditional on that unproved upper, and depends on the source's one-variable and model calculations; it supplies no unconditional 1+1 claim.
