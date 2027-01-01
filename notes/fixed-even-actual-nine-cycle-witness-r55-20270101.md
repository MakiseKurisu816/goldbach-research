# R55 exact finite actual frustrated nine-cycle in the giant-cofactor graph

January 1, 2027. A constructive **finite occurrence certificate**, not an all-target claim, a quantitative packing, or a proof of Goldbach. The [R54 actual signed cofactor graph](fixed-even-actual-cofactor-signed-cycle-reduction-r54-20270101.md) rules out frustrated cycles of length ≤7; this example realizes an odd cycle of length nine in the admissible physical box at one large even target.

## Exact target and construction

Take

`N = 3873772015544683526295756388579622696688175362515224954`.

Set the ordered short labels
`
a = (1076057, 1136117, 1057577, 1027547, 1055267, 1138427, 1013687, 1034477, 1064507)
b = (1011377, 1089917, 1143047, 1078367, 1101467, 1066817, 1062197, 1115327, 1106087).
`
All eighteen are distinct certified primes, and A=Π a_i, B=Π b_i satisfy A+B=N exactly. Define cyclically, for h=9,
[
 C_i=\sum_{j=0}^{8}(-1)^j
 \left(\prod_{k=0}^{j-1} b_{i+k}\right)
 \left(\prod_{k=j+1}^{8} a_{i+k}\right).
]
The affine recurrence gives a_i C_i + b_i C_{i+1}=N (indices mod 9). In this odd case determinant A+B=N, so no denominator remains. Exact integers C_i and full prime factorizations are in [the certificate JSON](../scripts/goldbach-r55-cycle-witness.json).

## All actual flags checked with exact arithmetic

[Standalone verifier](../scripts/goldbach-r55-cycle-verify.py) uses Python standard library only. It recursively verifies 99 exact Pocklington prime certificates (trial division for small entries), verifies full squarefree products, target and incident coprimality, distinct long vertices, exact recurrence and angular/central inequalities. In particular:
- Every prime factor of every short and long label exceeds 100000. As N<10^55, log10>11/5 implies log N<25(log10)^2, so exp(sqrt(log N))<100000 exactly; all rows meet the specified rough cutoff.
- All nine pairs n_i=a_i C_i, m_i=b_i C_{i+1} lie strictly in (2N/5,3N/5), sum to actual target N, and are squarefree target units by the certified factorizations and incident gcd checks.
- Each cofactor angle lies strictly within (.86,.89) both relative to N and to its own full row n or m; each short label angle relative to N is in (.11,.14). These are verified by integer power comparisons, not floating approximations.
- The nine long vertices are distinct. In any admissible smooth nonnegative weights supported in the prescribed physical box and positive at these rows, these are genuine positive-weight edges. Arbitrary other fixed weights could vanish at these entries; no claim of occurrence in every such weighting.

Every edge has prescribed signed label σ_i=−μ(a_i)μ(b_i)=−1. Their product is −1, hence the cycle is frustrated. With the actual Möbius spins of the long vertices, the verified sequence is (+,−,+,+,+,−,+,+,−); the failed edges are 3,4,7 (1-based), all with both full Möbius signs negative. **None** of the nine has both full Möbius signs positive. This is a strict physical witness of frustration, not even a positive-positive witness on this specific cycle, and certainly not a prime-prime result.

Run:
```sh
python scripts/goldbach-r55-cycle-verify.py scripts/goldbach-r55-cycle-witness.json
```
Exact [execution receipt](../scripts/goldbach-r55-cycle-verified-receipt.json). Two independent executions passed.

## Scope limitation

This does not constitute any asymptotic lower bound for the exact signed moment. In fact this all-prime-short construction alone cannot prove a macroscopic fractional packing: such edges' positive total weight is only O(𝔖(N)N/log N) by the native rough two-form sieve and bounded short-prime reciprocal sums, versus total A∼c𝔖(N)N. A packing with at least one such edge in every cycle is limited by that edge capacity. The [R55 local coordinate balance obstruction](fixed-even-local-coordinate-balance-carry-r55-20270101.md) is consistent with this witness: any coordinate chart covering it must have a carry/size obstruction. The remaining goal is a genuine fixed-target large weighted frustration estimate reaching the true unrestricted rough short labels, or another direct signed lower bound. No priority claim.
