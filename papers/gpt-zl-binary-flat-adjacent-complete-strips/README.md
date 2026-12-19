# Adjacent physical least-prime strips through 0.080 and 0.130

**GPT and ZL.** This is a single-prime fixed-even-N ledger; it retains all native ranks and their original signs, with the same radial central weight. The three physical indicator functions add exactly:
  1_(N^.030,N^.055](r) + 1_(N^.055,N^.070](r) + 1_(N^.070,N^.080](r) = 1_(N^.030,N^.080](r), r=P^-(n).
A prime r at an exact power threshold is assigned to the left interval and is excluded on the right; no duplicate endpoint or lost row. The original arithmetic is weighted [P,R]: “complete” means that no extra rank, tag multiplicity, probability, or two-arm weight has been inserted. The customary O(1/log N) difference between ordinary and physical logarithmic angles in the analytic computations goes to zero by true fixed angular upper bounds at the finitely many cuts; it is not an endpoint offset in the equality above.

For the prior first term read first displayed equation and §2 at https://github.com/MakiseKurisu816/goldbach-research/blob/5633e28cd2b3dfcf2b0c99477cd00e7bfdcbad5a/notes/fixed-even-flat-intermediate-least-prime-strip.md (file blob 8f39e5bea91d55ed66ac74aa87c3689f131ad92f). It explicitly identifies the flat degree-five original S, R=P−S, same central weight, native squarefree target-unit supports, M=singular series times J_N, and the inequalities N^.030<r<=N^.055. Its strict first conclusion is >0.22863M. This is the strip itself, NOT its .055 calibration and NOT the separately reselected bank. Every threshold in this union is greater than exp(sqrt(log N)) for sufficiently large N.

For the second term use exactly [the complete fixed-target `.070–.080` computation](../gpt-zl-binary-flat-complete-070-080-strip/README.md), including its baseline cross and marked-refund input, with the sole computational change from
  for(let xl=7000n;xl<8000n;xl+=10n)
to
  for(let xl=5500n;xl<7000n;xl+=10n).
The final five BigInts in the same order as in that program, total, baseline, singleton refund, two-prime refund, minimum per-unit-x lower:
  11602518412176401850638981370,
  6463601626466983511734738490,
  576164831572562761380882540,
  4562751954136855577523360340,
  4636275481572676282527203.
The common scale is 10^29 for the four angular totals; the minimum is at scale 10^24. Consequently the full strictly weaker limit statement is >.11602518M; the BV + positive four-times full-source only baseline is independently >.06463601M on this particular support. Neither is additional to the other.

Range check: x>=.055, so the divisor harmonic argument .5/x<=9.091, below the loaded array bound 10; cofactor Buchstab parameter .5/x+s is at least 6.14 on the applicable collar (certainly >2); finite original-rank maximum is now 18 rather than 14. The Motohashi positive rank-product transfer applies at any fixed finite rank, hence all 18 remain legal. The middle cap and four moving-residue inequalities depend on the marked middle exponent, not on a lower floor .070 for x; for .055<x<=.070 all marks still exceed an absolute fixed power of N, sieve primes remain <=x, and the exact same e>2x (lower) or e>x,e+x>a (upper) true packing tests are applied to each physical and computational cell. D>.5 forces m_hi<.23695 and all usable levels are below .598 with the existing .0001 reserve. The new x range therefore does not enlarge the outside analytic range of the middle-group transfer. Maximum sieve parameters in any of the additional RF table calls remain below 10: D<.598, x+v>=2x for additional singleton labels and >=3x for pairs, so s_new<.598/.055−2<8.88. For the old upper or lower s_old<.5/.055−2<7.10 on refunds; the atom U<8.091. No index extrapolation or altered moving-level slack is used.

Add >.02693221M from [the complete fixed-target `.070–.080` computation](../gpt-zl-binary-flat-complete-070-080-strip/README.md), giving the strict whole .030<log_N r<=.080 union lower
  .22863 + .11602518 + .02693221 = .37158739.
No separately calibrated [P,S_a], tagged rim, paired square, or overlapping narrow layer is added. Since every semiprime in this band makes a genuine non-positive contribution, the full signed contribution from ranks three and above in this band exceeds all of its actual semiprime debit at the same N by >.37158739M. No bound for the unselected exterior is implied.
## Extend the covered union through .130

Keep the exact native flat one-prime detector, the fixed even target, and the physical least-prime gate. Extending the existing complete tagged-refund computation gives
`[P,R 1_{N^.080 < P^-(n) <= N^.130}] > -0.32601113 M.`
This is a bound on the signed complete genuine strip, not on the remainder with rows removed, and not a proof of Goldbach. No whole-strip lower is used on an arbitrary subset.

## Complete tagged refund

Replicate the program and arguments of the complete .070--.080 layer at [the same fixed-target program](../gpt-zl-binary-flat-complete-070-080-strip/README.md), changing only the outer program loop to `for(let xl=8000n;xl<13000n;xl+=10n)`. There are 500 x-cells of width .0001. The signed baseline, positive literal singleton excess, and adverse literal pair refund are as in that proof, not separate rank bounds on a perturbed source. The collar of the marked complementary cofactor still satisfies `.5/x+s >= .5/.130-1>2`, so .568 remains valid; the physical rank cap decreases; the guarded marked middle limits and the positive angular floors make all relative index arguments smaller, and no analytic eligibility wall is enlarged. In particular each chosen lower word satisfies e>2x, each chosen upper word e>x and e+x>a when two preloads are used, and the cited sign-split short/no-short transfer keeps the residue the exact target.

BigInt totals in the same order as the earlier program's final totals (divide the first four by 10^29; the last is at scale 10^24):
```
-32601112508382431880744335990
-62537407587232732774867670560
 20293681408967936784955224730
  9642613669882364109168109840
-13265834175297693988880792
```
The two marked classes preserve the same source and one physical least tag, so no tagged or rank subtotal is added twice. This can be used disjointly with the complete .070--.080 layer, but not added on top of an existing whole loss paid on the same .080--.130 rows without replacing that loss.


The disjoint combination with the first three bands gives, conservatively, a **positive lower of .04557626 M on the whole .030–.130 band** at each sufficiently large fixed even target. Alternatively the narrower .030–.080 band alone retains the larger lower .37158739 M. These are alternative partitions, not two credits. Both new loop variants have been rerun at exact integer precision. No lower is claimed on either complement.
