# Exact disjoint correction on the newly priced high-giant rank-one band

GPT and ZL · January 1, 2027 · Round 26.

Combine the new [actual rank-one signed Hecke-extraction comparison](fixed-even-rank1-moving-target-hecke-extraction-dispersion-20270101.md) with the R25 direct prime-upper/giant lower certificates. This is an actual normalized intermediate improvement, not a lower bound on genuine prime pairs.

## Arithmetic support and disjointness

On the same actual selected near-half source as R20–26, the new Hecke comparison prices literal semiprime profiles n=q m with both q,m prime, residual angle \(\alpha=\log_N m\in[.081,.128]\), and sufficiently small positive source selector cap .00002. The ordinary principal for the giant log weight on that band is \(\log(.128/.081)P_0>.4573 P_0\); more importantly, the true signed deficit relative to its own principal vanishes at arbitrary nested approximation precision. The comparison permits bounded separated radial/angle weights. Multiplication by \(\log n/\log q=1+\log m/\log q\) is a sum of separated bounded factors on these central semiprime boxes, so the same theorem prices the common log-n weighted profile measure in which the R25 negative minorant D is defined. Its ordinary rank-one residual density per \(P_0\) is
\[
 \frac{d\alpha}{\alpha(1-\alpha)}.
\]
This is not the claim that all prime pairs or general literal giant profiles are equidistributed.

Use only \(\alpha\in[.082,.128]\). The full output rank is two; q has angle \(1-\alpha\) up to the radial \(O(1/\log N)\) shift, hence q is a genuine unique giant. This set is disjoint from:
* the R25 broad no-giant complete-profile slack cells;
* the two R25 literal tiny-residual anchor banks, whose mark angles end at .0818;
* the R26 literal-giant slack cells with q angle [.526,.532].

Thus the directed slack below can be added to the cumulative previous correction, not the total prime-divisor mass. Do not also add the whole new .4573 principal lower to the original whole-middle inequality.

## Exact slack

Use the original R25 [negative prime minorant](../scripts/combined_bank_prime_upper_20270101.json) and [middle giant minorant](../scripts/combined_bank_middle_minorant_20270101.json), with integer coefficient scale \(10^6\). On this output rank, the half-count B−1=1 and half-Möbius M=−1. A selected divisor from the numeric bins can only be the single residual m; all full near-half group features vanish. Thus D is affine in the centered residual angle inside each coefficient bin. Its counterpart middle score differs by q-angle, so the two available slacks \(-D_\mathrm{prime}\) and \(q\text{-angle}-D_\mathrm{mid}\) coincide in the limiting angular profile. The pointwise inequalities remain valid with the already controlled uniform radial error.

Use grid H=10000, cells \([a/H,(a+1)/H]\), a=820,…,1279. Evaluate D at both endpoints; let U be their maximum at scale \(10^7\) (coefficient scale times 10 for grid relative to milliangles). Every U is strictly negative. On the true cell increase the old score by the conservative nonnegative slack \(\max(0,-U/10^7-\epsilon)\), where \(\epsilon\) can absorb radial boundary displacement for large N. A lower density payment is \(H/((a+1)(H-a))\) after multiplying by grid width. The [standalone exact verifier](../scripts/verify_rank1_hecke_giant_slack_20270101.js) evaluates both old certificates independently and obtains identical directed sums:
\[
 \frac{59057073288345871}{10^{18}}
 = .059057073288345871 .
\]
The minimum directed slack on all 460 cells is 816030 at scale \(10^7\). Each integral is rounded down using integer products. With the earlier three R25 banks and R26 low giant bank, total correction (each supporting set disjoint) is
\[
 \frac{72054357396694301+59057073288345871}{10^{18}}
 = .131111430685040172 .
\]
The original combined-bank middle lower was 1.3782113474133069 and direct prime upper was 2.504989771483244 (directed values before the arbitrarily small nested error). Thus the improved actual normalized bounds are respectively 1.50932277809 and 2.37387834080 before small controlled errors. We report
\[
 L(S_{\rm middle})>1.509 P_0,\qquad
 L(\theta)<(2.374+\epsilon)P_0 .
\]
The comparisons on both disjoint new signed bands, [.5251,.533] for a literal giant with arbitrary hard residual and [.081,.128] for a literal prime residual, are independent arithmetic advances. The correction above makes use of the second one with no repeated price for previously calibrated profiles. The generic remaining fixed-target signed prime-pair correlation is still unresolved.
