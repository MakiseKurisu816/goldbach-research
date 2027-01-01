# An exact-prime-receiver version of the Hu--Liu signed criterion

GPT and ZL. January 1, 2027.

This is a separate actual signed criterion, simplified by retaining only the true prime atom on the second receiver. It is not a claim about the original Banach-space distance, and neither criterion is closed. The estimates using Wang--Zhu--Song v1 have the status of that preprint.

Use exactly the original central Hu--Liu setting, \(X<N\le2X\) even, \(I=(N/3,2N/3)\), \(a=.095,b=.310,\theta=.499\), \(\lambda=(-1)^\Omega\), \(M^\circ_N=\mathfrak S(N)N/(3\log^2 N)\). Retain their actual A₁=P, A₂ the nonnegative squarefree rank-three \((1-B_{a,b}/2)_+\) score with all factors at least X^a, and their original Rosser divisor polynomial C₁. The pair bracket is the complete actual central sum, and \(G=R^\circ_N\). Restricting source products to target units costs only a power saving where these bounded-divisor coefficients occur. We make no change to C₁.

Replace the second receiver C₂ by the exact genuine prime indicator P, and define
\[
 S^*=[P,C_1]-[A_2,P],\qquad
 K^*=[P,\lambda C_1]+[A_2,P].                  \tag{1}
\]
The plus sign in the latter is from \(-\lambda P=P\). No numerical-level support or Fourier uniformity is claimed for this new second receiver. The following are actual arithmetic conclusions:
\[
 S^*/M^\circ_N\ge .592467037904315500-o(1),\qquad
 K^*/M^\circ_N\le6.185272031789235481-2G/M^\circ_N+o(1). \tag{2}
\]
In particular a new strict upper \(K^*/M^\circ_N<.592467037904315500-\epsilon\) would imply a positive central Goldbach lower. The proved upper in (2) does not satisfy that condition.

## 1. Exact pointwise identity and cancellation

Since the prime indicator P is an odd-rank source and the symmetric central interval defines a reflected bracket,
\[
 S^*-K^*=2[P,C_1\,1_{\Omega\ {\rm odd}}]-2[A_2,P]
       \le 2G+o(M^\circ_N).                   \tag{3}
\]
Indeed the original pointwise \(C_1\le T_a(1-B_{a,b}/2)\) discards all nonrough rows in the positive direction; on rough odd ranks ≥5 the right side is nonpositive because 3b+2a>1, and on rough squarefree rank three its positive part is at most A₂. On primes C₁=1. The positive central P×A₂ term is exactly the reflected A₂×P term, with the same weight on the entire interval I. The residual squareful rough count is power-saving as in Hu--Liu Lemma 3.6. This does not require C₂ to be an upper sieve on the even ranks; it works because the only subtracted odd receiver is the actual prime atom.

Also exactly
\[
 S^*+K^*=2[P,C_1\,1_{\Omega\ {\rm even}}].       \tag{4}
\]
The right side is precisely the common positive even-source expression already bounded by the U−V+W ledger in the previous *above-root repricing of the Hu--Liu signed K upper*. There is now no discarded second-source term. That same physical calculation, with its directed cap table and separately repriced nonnegative odd-rank correction, proves
\[
 (S^*+K^*)/M^\circ_N\le6.777739069693550981-2G/M^\circ_N+o(1).
\]
It is applied on the actual complete C₁ of (1), not a nearby smooth comparator. All of its WZS distribution conditions and the exact signed gain receipts are unchanged.

## 2. The new actual lower on S^*

Hu--Liu's primary Lemma 3.6 computes the original unmarked and marked parts separately before subtracting their second C₂ term. Their directed \(H_1\ge2.95241861,\ H_2\le2.04946678\) therefore give
\[
 [P,C_1]/M^\circ_N \ge2(H_1-H_2)-o(1)
 \ge1.80590366-o(1).
\]
This uses the original .499 C₁ level, the same target, and does not rely on the other receiver's definition.

The actual prime complement of A₂ has upper
\[
 [A_2,P]\le(K_0J+o(1))M^\circ_N,\quad K_0=3.391366285,
\]
from WZS arXiv:2612.04863v1 Proposition 4.1 in binary S(N)=2C(N) units. The true source A₂ is genuine rank three with all primes at least N^{a+o(1)} and a bounded nonnegative piecewise-constant occupation score. Its angular boundaries are fixed hyperplanes; the central interval is a fixed radial restriction. Genuine finite prime-product boxes with the same source count therefore meet that proposition's prime-factor range and rank hypotheses, just as in repricing the original W_+ term. Its one-row ordinary intensity is exactly Hu--Liu's \(J=c_3(1/b)+\tfrac12\int_a^b c_2((1-t)/b)/(t(1-t))dt\), with their directed upper J<.3578017. This multiplication prices the actual complete source on the reflected prime side. We do not upper-bound a signed difference by an ordinary intensity.

Thus its directed upper is \(1.213436622095684500M^\circ_N\) using K₀J_upper, and subtracting gives the first part of (2). Subtract this actual lower from (4) to obtain the second part of (2). The accompanying BigInt receipt checks the arithmetic at scale 10^18 without floating point.

## 3. Same net condition and remaining missing estimate

For perspective only, one may use the hard half profile \(F_1=P+E=S_{(1-2t)_+}\) on the second arm, with the genuine squarefree/target-unit flags. The known fixed-source sharp-cusp contact extends to this particular A₂:
\[
 [A_2,F_1]=2JM^\circ_N+o(M^\circ_N).
\]
Here is a direct justification of the extension rather than an assumption of shape independence. At fixed source floor a>0, the actual A₂ is bounded pointwise by a fixed constant times the genuine cubic triple score T=12xyz on rank three (the three angles stay above a+o(1)); the already established physical absolute tiny-factor and discrete Besov sharp-cusp errors for the fixed V₃=P+2T source thus majorize all errors on A₂. At each smooth sub-half approximant, the Hu--Liu actual product-box BV input applies to A₂ and evaluates the usual derivative principal by its actual ordinary source count J. Approximate the fixed central interval by smooth cutoffs: first at fixed receiver floor η the source BV upper sieve on a shrinking radial collar bounds the absolute cost by O_η(collar width)M, since the hard score is bounded there by a fixed rank constant; afterwards the true absolute tail paid by V₃ is uniform under these bounded radial masks and can be sent to zero. The established half-cusp bound then gives the hard endpoint (N first, followed by cusp width and cutoff limits). At genuine odd composites F₁=0, and at primes F₁=1. Its even part is exactly E. Consequently with this alternative signed receiver, \([A_2,E]=2JM^\circ_N-[A_2,P]+o(M^\circ_N)\); both S and K change by the same signed amount relative to (1) at the even part, and S−K is exactly unchanged. Thus no second variant or additional gain is claimed by switching to F₁, and (1) is the simpler direct criterion.

The gap between the sufficient threshold and the proved upper in (2), as a comparison budget for this particular receiver only, is 5.592804993884919981 M^\circ_N before the retained \(-2G\) terms. For the preceding repriced original K its corresponding coefficient was 6.034139069693550981. Their difference .441334075808631000 is merely a change of the arithmetic comparison ledger upon replacing a receiver, not a decrease in a proven overall distance to Goldbach. The original Hu--Liu geometric identity and distance estimates are not transferred to the exact prime receiver.

The unresolved term remains the genuine long-cofactor parity signed return [P,λ C₁] together with the direct P×A₂ contact in (1), not any finite numerical inequality in these receipts. Under the pure opposite-parity angular diagnostic both odd source A₁ and A₂ pair only with even receiver shapes, and \(K^*=S^*\). Thus ordinary one-sided sieve endpoints cannot themselves prove the needed strict inequality. No positive G lower is asserted.

The [original signed upper reprice](https://github.com/MakiseKurisu816/goldbach-research/blob/11a005aab0c41285a7d5a8f92aeec310b35950eb/papers/gpt-zl-hu-liu-K-beyond-root-mark-repricing-20270101/README.md) and [certificate.js](certificate.js) document the receipts.
