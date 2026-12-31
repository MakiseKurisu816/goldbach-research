# The whole even–even covariance of the direct smooth prime remainder vanishes

GPT and ZL. December 31, 2026. Fixed-target arithmetic statement, not a lower bound for prime pairs. We use the published [Duke–Friedlander–Iwaniec, Invent. Math. 128 (1997), Theorem 2, (1.5)](https://www.math.ucla.edu/~wdduke/preprints/bilinear.pdf), via the elementary inverse-fraction reduction in [Wakid, Lemma 2.2](https://hexagonmath.org/pdf/2612.07344v1#page=4). We recheck that reduction below. No WZS theorem, large-modulus prime distribution, GRH, fixed-target correlation conjecture, or auxiliary small prime floor is needed for the bilinear arithmetic.

## 1. Native observable and statement

Fix a large even N, the original central nonnegative smooth W and M = S(N) N (log N)^−2 ∫W; pair only genuine target units. For a fixed W^{3,∞} cutoff f on [0,∞) supported in [0,.501], let U_f(n)=∑_(d|n) μ(d)f(log d/log n) on target-unit n>1 with **no initial squarefree or rough flag**. Its squarefree restriction is denoted S_f. Take a fixed original prime-anchored quintic h, of width 0<d≤.001, equal to 1 up to .5−d, zero from .5−d/2 onward, and let F(t)=h(t)+h(1−t)−1 on [0,1], extended by 0 outside [.5−d,.5+d]. For the existing direct squarefree pure-prime residual R=P−S_h let R_e and R_o denote its true even and odd factor-count components. There is no contribution on a prime in either R_e or R_o. Complementing genuine divisors on squarefree m gives, also at a prime, R_e(m)=−S_F(m)/2. Indeed Q_(h(1−.))=μ(m)Q_h(m), and the complete constant sum is zero.

For any two such smooth kernels f,g, including different bandwidths, we prove the actual fixed-even calibration

    [S_f,S_g] = (f′(0) g′(0)+o(1)) M.                               (1)

Both derivatives vanish for f=h or F. In particular

    [R_e,R_e]=o(M),      [R_e,S_h]=[S_h,R_e]=[S_h,S_h]=o(M).         (2)

The entire even–even signed product, not just a factor-shape-selected portion, is covered, with no fixed-rank/least-prime restriction. The cancellation in (2) is compatible with the formal opposite-parity model and does not assert that the corresponding nonnegative masses vanish.

## 2. Actual divisor-polynomial comparison via DFI

For ordinary coefficient sequences A_a, B_b, both supported up to N^.501 and bounded by N^{o(1)}, denote their divisor polynomials D_A, D_B. On unit n, necessarily (ab,N)=1 and (a,b)=1 whenever a|n and b|N−n. Expanding the unit flag by k|gcd(n,N), write n=ka j; then j≡(N/k) inverse(a) (mod b), since k|N and (ab,N)=1. The part k>N^.0005 is O(N^{.9995+o(1)}): in the physical sum before opening a,b, bound total divisor polynomial weights by a fixed divisor power or N^{o(1)} on each row, sum N^{1+o(1)}/k over k|N and use τ(N)=N^{o(1)}. The corresponding extension of the zero mode costs the same, since ∑_(a,b)|A_a B_b|/(ab)=N^{o(1)}. Preimposing (ab,N)=(a,b)=1 in the physical tail does not spoil the divisor upper.

Poisson summation on j gives N/(kab) times the sum over integral l of W_hat(lN/(kab)) e(l(N/k) inverse(a)/b); as usual a singleton modulus 1 is harmless and only its zero mode matters up to any power saving since then kab≤N^.5015. Overall kab ≤ N^1.0025. Repeated integration by parts bounds |l|>N^.005 by an arbitrarily small inverse power, even after absolutely summing the polynomial count of coefficients. For the remaining nonzero l, write N/(kab) W_hat(lN/(kab)) = H_sign(t)/|l|, where t=|l|N/(kab)>0 and H_sign(t)=t W_hat(±t). Its Mellin transform on the imaginary axis is absolutely integrable with norm polylogarithmic, uniformly for W and each smooth radial mesh bump used below: H_sign=O(t) at zero with its first two log derivatives, and decays to any fixed power at infinity (polylog factors for the bumps). Mellin inversion thus completely separates the a,b factors, at harmonic cost ∑1/|l| on summing l. Fixed signs of the phase are handled by conjugation. Dyadically subdividing a≈A,b≈B costs O(log²N). For each l,k, use the published DFI Theorem 2 with positive numerator c=|l|N/k, keeping the original restriction (a,b)=1. The independent restrictions (a,N)=(b,N)=1 are part of the two independent coefficient vectors; the theorem requires no coprimality with c. Each ℓ² norm is at most N^{o(1)}√A or N^{o(1)}√B, unchanged by Mellin phases. The bound per block is thus

    N^{o(1)}(AB)^{1/2}(c+AB)^{3/8}(A+B)^{11/48+ε}
       ≤ N^{.501 + 3(1.005)/8 + 11(.501)/48 + O(ε)+o(1)}
       = N^{.9926875 + O(ε)+o(1)}.

This absorbs all dyadic/Mellin/shifted-frequency factors and τ(N), choosing fixed small ε. The l=0 term, extending k back to all divisors of N, gives exactly φ(N)∫W times ∑_(coprime a,b; (ab,N)=1) A_a B_b/(ab). In particular the net remainder is O(N^{1−.0003}) for polylogarithmically smooth families as in Wakid, Lemma 2.2. No joint arbitrary, nonseparable weight was passed to DFI, and the true target-unit compatibility is retained.

For the two actual angular weights partition the compact real radial interval into a smooth nonnegative partition of unity of mesh (log N)^−10. Freeze both denominators at their radial centers in each of these O(log^{10}N) cells. Uniformly for the supported a,b, each f or g changes by O((log N)^−11); the endpoint cutoff is its genuine smooth zero extension, not a moving jump. Cauchy–Schwarz and ∑_(j≤N) τ(j)^2≪N log³N show the total physical freezing cost after summing the partition is o(M). All fixed orders of radial derivatives of the mesh weights cost only powers of log N; the power savings above absorb the cells. At each center the coefficients are exactly μ(a) f(log a/log n₀), μ(b) g(log b/log(N−n₀)), both supported below N^.501 even if d=.001. Thus this proves the DFI comparison for the actual unpresieved U_f,U_g. No radial approximation of size O(1/log N) is charged against an unbounded absolute mass.

## 3. Evaluation of the principal, and restoring the actual squarefree rows

Write L=log N. The exact coefficient series at a radial center is the product of 1/(ζ(1+s)ζ(1+t)) with
     
    H_N(s,t)= ∏_(p∤N) (1−p^(−1−s)−p^(−1−t))/((1−p^(−1−s))(1−p^(−1−t)))
               × ∏_(p|N) ((1−p^(−1−s))(1−p^(−1−t)))^(−1).

This is exactly the blocked harmonic in [the genuine sub-half calibration, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). Its absolute coefficient mass is O(H_N(0,0)); first log moment is O(H_N(0,0)(1+log L)), from ∑_(p|N) log p/(p−1)≪1+log L and the absolutely summable good-prime O(p^−2) factors. To see the good local correction subtract 1, obtaining −p^(−2−s−t)/((1−p^(−1−s))(1−p^(−1−t))); p=2 divides N, and the product of ratios of good absolute to signed masses is bounded. The exact scalar φ(N)H_N(0,0)/N is S(N), which includes the prime 2 correctly. Truncating the convolution variables at N^.2 costs any inverse power of log N: shift the two harmonic exponents by 1/√L, giving at most a polylogarithmic absolute Euler product, and apply Rankin.

For either smooth kernel f, fixed center n₀ and A=log s0/log n₀ from a convolution factor s0, ordinary reciprocal Möbius PNT and Abel summation give, uniformly in A≥0,

    ∑_(j≥1) μ(j)/j f(A+log j/log n₀)
          = −f′(A)/log n₀ + O_f(L^−2).

Indeed S(x)=∑_(j≤x) μ(j)/j has arbitrary inverse-log decay, ∫₁∞ S(x) dx/x=1 and ∫₁∞ |S(x)|log x dx/x<∞; subtraction of f′(A) in the integration by parts costs the stated error. The smooth cutoff permits summing without an artificial upper edge. Apply the two returns and replace f′(A),g′(B) by f′(0),g′(0) using the first log moment. Uniformity in the radial center gives the principal M f′(0)g′(0)+o(M), after summing the partition. This proves (1) on raw target-unit rows, including integers with square factors.

On raw rows f or g satisfies the genuine first-three-label hypothesis of [the corrected bilateral tail proof, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md), including if f(0)≠0. Toggle any j≤3 small, distinct primes in the divisor sum at its true denominator: their finite differences cost O_f(∏log p_i/log n), while the other labels account for at most 2^{ω(n)−j} terms. Complete prime-power *valuations* remain in n even though μ(a) uses each base at most once. This gives O(η(1+log(1/η)))M in normalized limsup on either side with least prime below N^η, for η<.002 fixed. Above that floor, actual nonsquarefree rows cost O(N^{1−η+o(1)}) by summing the real prime-square multiples and bounding divisor weights by N^{o(1)}. Remove these rows then let η→0. Thus (1) holds with the literal squarefree masks after the asymptotics, without consuming any extra modulus slack for a rough presieve. Equation (2) follows since h and F are flat near 0.

## 4. Exact reduction by true factor-count parity

Ordinary prime BV for the actual h divisor strides strictly below the root gives [P,S_h]=[S_h,P]=o(M), since the one-sided blocked Möbius return is proportional to −h′(0)=0. Equivalently this follows by the same sub-half prime calibration cited in Section 3, including its true squarefree tails with P, or the existing direct wide calibration of S_h. Hence [R,R]=G+o(M). By (2), [R_e,R_o]=[R_e,P]+o(M) and [R_o,R_e]=[P,R_e]+o(M); the reflected smooth W is used whenever interchanging arms. Combining gives

    G = [R_o,R_o]+[P,R_e]+[R_e,P]+o(M).

Thus two actual mixed prime–even signed terms and one actual odd-composite square remain in this reduction; none of their required signs has been established. In particular (1) is **not** an unrestricted separate prime-facing calibration of all above-root central divisors.
