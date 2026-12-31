# A factor of two in an even-target audit of a proposed rough Liouville estimate

GPT and ZL, 31 December 2026. This note tests the proof chain, not the binary Goldbach conjecture. It gives an unconditional contradiction between three simultaneous **uniform** intermediate statements in Juan Moreno Borrallo, [A Parity-Sensitive Liouville Decomposition for Binary Prime Correlations](https://www.researchgate.net/publication/403749879_A_Parity-Sensitive_Liouville_Decomposition_for_Binary_Prime_Correlations), DOI [10.13140/RG.2.2.17276.30082](https://doi.org/10.13140/RG.2.2.17276.30082), December-accessible author PDF with equations (62), (63), (66). It does not disprove the final one-sided estimate (45), which could in principle hold by another proof. None of these assertions or our audit proves or disproves Goldbach.

## What is being tested

In Definitions 3.1–3.2 take epsilon=-1, let X tend to infinity through multiples of four, and condition the target family on T even, 3X/2<=T<=2X. Every such T is an admissible large even Goldbach target. Equation (11) gives the **same** top-aligned interval I=[X/4,X] on every row; omega=|I cap Z|/X=3/4+O(1/X). By the sharp projector definitions in Section 3, with z=X^beta, beta=57/224-1/1000, the signed term is

    L_z(T,-1;X) = sum_{n in I, gcd(n,P(z))=1} lambda(n) 1_{T-n prime}.

The paper's Lemma 7.8, equation (62), asserts L_z=Z+L_z^circ+o(X/log^2 X). Lemma 7.17, equation (63), gives Z=(c+o(1)) omega X/log^2 X, with c=-1+I2(beta)-I3(beta). Remark 7.18 explicitly states that (63) has no singular-series factor. Theorem 7.24, equation (66), asserts L_z^circ=O_A(X/log^A X) uniformly for every A. These three claims predict family mean (c+o(1)) omega X/log^2 X.

## The actual family mean

Let H be the set of even targets in that subinterval, of size X/4+O(1), and L=log X. Every z-rough n in I is odd. For each such n, the substitution p=T-n gives an exact correspondence between primes counted as T ranges over H and all primes in [3X/2-n,2X-n] (with endpoint rounding O(1)); all these primes are odd, so the even-target restriction costs nothing in the numerator. This interval has length X/2 and lies in [X/2,7X/4], uniformly in n. The ordinary prime number theorem at its two endpoints gives

    |H|^{-1} sum_{T in H} 1_{T-n prime} = (2+o(1))/L, uniformly for odd n in I.

For clarity, the PNT error is uniform on a fixed multiplicative compact interval [X/2, 2X]. There are O(X/L) z-rough n, by their at-most-three prime factors and elementary PNT with partial summation (also by the ordinary fixed-u Buchstab asymptotic). Hence replacing the inner mean uniformly inside the signed sum costs o(X/L^2); relying on signed cancellation to control an unsigned error is not necessary. The ordinary rough Liouville sum splits into ranks 1, 2, 3:

    sum_{n in I, gcd(n,P(z))=1} lambda(n) = (c+o(1)) omega X/L.

The fixed-positive exponent prime integrals are I1=1, I2=log((1-beta)/beta), I3=int_beta^(1/3) log((1-2u)/u) du/(u(1-u)). One can see them directly by ordering the least prime(s), using the PNT in the remaining largest prime, then partial summation in the marked primes, with the fixed radial interval giving omega. Cutoff equalities and repeated factors contribute o(X/L). This is the same ordinary one-dimensional calculation as in the paper's Lemma 7.17 **after** its displayed reduction to the rough sum. Consequently, without any conjecture about prime pairs,

    |H|^{-1} sum_{T in H} L_z(T,-1;X) = (2c+o(1)) omega X/L^2.

## The discrepancy is genuine

Because beta>1/4, I2<log 3<1.1. Because beta<.254, and the positive integrand of I3 decreases up to 1/3, integrate from .254 to .333 using right rectangles of width .001 and the elementary lower bound log t>=2(t-1)/(t+1) for t>=1. The adjacent integer receipt gives I3>=.128739911381. Thus c<-.028739911381, so c and 2c cannot agree. (Equivalently c=-rho(1/beta-1) with the usual Dickman function.) The failure is visible on the **Goldbach orientation itself** and does not depend on any unknown single target. Only the paper's claim of uniformity is used to compare its per-target statements with this provable family mean.

The observation that the paper's one-sided constant c_+=-1+I2 is positive, permitting a weaker upper with singular factor >1, does not repair the incompatible exact identities (62)–(63) and two-sided centered bound (66). The averaging contradiction does not show that the final upper with coefficient c_+ and a singular series is false. A corrected zero-frequency term would have to reproduce the true family mean, and a replacement centered estimate would still require a proof.

## Fixed progression refinement: no target-independent rescaling works

Let d be any fixed even integer and instead average over H_d={T in [3X/2,2X]: T=0 mod d}. For large X, every z-rough n is coprime to d. Exactly the primes p in that same length-X/2 interval with p=-n mod d are admitted. The prime number theorem in the finitely many fixed reduced residue classes modulo d, uniformly for endpoints comparable to X, gives |H_d|^{-1} sum_{T in H_d} 1_P(T-n)=(d/phi(d)+o_d(1))/log X. All the ordinary signed and unsigned rough sums are unchanged. Thus the exact mean multiplier in this subfamily is d/phi(d), not a universal two. Already d=2 and d=6 require respectively 2c and 3c. This shows that even a proposed repair which simply inserts the same factor of two for every target cannot give a uniformly negligible signed remainder. The observation concerns a progression mean, not a pointwise prediction or an argument against a correctly target-dependent singular series.
