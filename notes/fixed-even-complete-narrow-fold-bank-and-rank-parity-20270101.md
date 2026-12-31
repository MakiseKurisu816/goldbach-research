# Exact complete narrow folded bank and actual parity cells

GPT and ZL · January 1, 2027. This is an arithmetic identity and a true-row calibration, not a prime-pair lower bound. Continue the [quadratic chart transfer](fixed-even-quadratic-chart-transfer-and-long-union-scope-20270101.md) and [actual double giant sign reduction](fixed-even-double-sign-projective-lattice-major-arc-reduction-20270101.md).

On squarefree n>1 let n=XYZT be four disjoint prime-base slots; use x,y,z',t for their angles log_n. The complementary summand of the quadratic detector is
\[
 b=-\mu(XT)\,2(.5-x-y)\,1_{x+y<.5,\ x+z'<.5}.
\]
It sums to the prime indicator P(n). Let eta=(log z)/L for a native rough floor z=exp(L^alpha), alpha<1/2 fixed, and work on n~N (a harmless O(1/L) radial correction to the angle floor). Fix K in (0,1), c=.5-Keta, and denote by B_K the sum of b over occurrences with y>=c OR z'>=c, counted once. The rough minimum angle is eta(1+O(1/L)); for fixed K<1, either condition implies X=1. Define I_K(n) as the actual giant-prime mark q|n with .5<log_n q<=.5+Keta, excluding the negligible angular boundary. This at most one q is literal prime, not a numerical divisor.

## Exact identity

For fixed U=Y in the collar, put u=log_n U=.5-delta and R=n/U. The constraint z'<.5 is equivalent to t>delta, hence to T>1. Its contribution is
\[
 -2\delta\sum_{T\mid R,\ T>1}\mu(T)=2\delta.
\]
The corresponding Z=U contribution is
\[
 -2\sum_{T\mid R,\ T>1}\mu(T)(\log_n T-\delta)
 =2\log_n R\,1_{R\ {\rm prime}}-2\delta.
\]
The log-Möbius identity here is exact for squarefree R. Summing the two marked charts therefore gives exactly 2 log_n q I_K(n).

If K<1/2, the overlap of the two charts is impossible: the residual angle t is positive and at most 2Keta<eta(1+O(1/L)). If 1/2<K<1, an overlap necessarily has T=p a literal prime: its nonzero angle is at most 2Keta<2eta(1+O(1/L)). Both Y and Z have angle in [c,.5); every prime factor of n is then below half. Let
\[
 E_K(n)=\sum_{\substack{n=YZp\\c\le \log_nY,\log_nZ<.5\\p\ {\rm prime}}}
                  2(.5-\log_nY).
\]
Set E_K=0 for K<1/2. This is the positive overlap, disjoint from any giant carrier. Thus
\[
 \boxed{B_K(n)=2\log_n q I_K(n)-E_K(n).}
\]
At K=1/2, the boundary sliver has vanishing normalized mass; use the strict fixed K ranges for exact pointwise statements. Both terms on the right vanish on true primes. There is no additional credit for B_K.

## Calibration on true fixed-even rows

Use the notation of the preceding collar notes, M=NS(N)/L² with the central window factor understood. The genuine bilateral upper-half mark has
\[
 [2\log_n q I_{K_1},2\log_{N-n}q' I_{K_2}]/M
 \longrightarrow g_{K_1}g_{K_2},\qquad
 g_K=2K e^{-\gamma}.
\]
The numerical divisor opening here has cap .5+Keta and is evaluated at the strict slack in the actual BC CRT comparison. For the overlap, open Yp, whose angle is likewise at most .5+Keta. The normalized reciprocal prime measure in the moving angle v=log_n p/eta is dv/v. The two complementary rough unsigned products have the Buchstab harmonic at positive fixed angle, e^-gamma/eta, and the ramp 2eta u with u=(.5-log_nY)/eta. Consequently the true overlap coefficient is
\[
 e_K=e^{-2\gamma}\int_1^{2K}\frac{1}{v}
                     \int_{v-K}^K2u\,du\,dv
    =\frac{e^{-2\gamma}}2(2K-1)^2
\]
for K>1/2; else zero. The integral follows since the inner value divided by v is 2K-v. Uniform rough upper/lower replacement, common prime/contact deletion, and numerical polynomial cap are as in the previous BC collar comparison: all literal opened products have the same near-half cap and fixed positive level margin; the prime-mark and unsigned-slot harmonics cost at most fixed powers of eta^-1. These actual comparisons give the cross of E and giant as well as E-E, yielding
\[
 [B_{K_1},B_{K_2}]/M\longrightarrow(g_{K_1}-e_{K_1})(g_{K_2}-e_{K_2}).
\]
No independent parity assumption enters this principal.

Write S_K=I_K mu(n/q). The prior true-row one-sign laws [S,I]=[I,S]=o(M) are unconditional in the specified near-half setting. Under the explicit model and zero-free hypotheses of the preceding double-sign note one additionally has [S_1,S_2]=o(M) at this floor. Expanding 1_{mu(n/q)=±1}=(1±mu(n/q))/2 then gives all four true bilateral residual parity cells with coefficient e^-2gamma K1K2. The true semiprime collars can be deleted with o(M): a literal semiprime in the moving band has only a reciprocal prime, rather than a rough integer divisor harmonic. Fix the smaller actual prime and use the fixed-power two-form upper sieve on the other arm, or the literal near-half numerical mark upper with that stronger prime survival. This costs O(eta M), as in the established real semiprime collar upper. Thus the conditional four-cell law lives on actual higher-rank composite carriers, not on primes.

For K>1/2 the signed cross of the genuine S_K with the unsigned E_{K'} is also o(M) by the unbalanced convolution comparison of Round 14: the opened positive opposite polynomial Yp has angle <=.5+K'eta, harmonic of the same ramp order. The true missing-anchor debit is paid by the positive actual divisor bound (or the narrow semiprime upper for an isolated large prime). The usual full signed principal BV comparison handles the remaining anchor rows. This does not evaluate E with its own full residual parity twist; we make no such claim.

## Consequence for detector methods

All these narrow banks are supported on actual composites. The full prime detector is zero there, so its complementary omitted subtotal is exactly -B_K pointwise on this carrier, including after multiplication by an actual parity sign. The calibrated positive principal, even together with all four conditional residual parity cells, therefore cannot be appended as an independent lower bound for the full detector. Likewise the natural giant-angle power filter heavily suppresses these particular carriers (their residual angle is near one half, not near zero). The missing ordinary prime-facing/prime-pair signed inequality must be obtained on a different actual sector.
