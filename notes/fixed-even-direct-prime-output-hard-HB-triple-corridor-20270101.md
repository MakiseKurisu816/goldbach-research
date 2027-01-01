# Direct prime-output discrepancy: exact hard divisor expansion and a narrow surviving triple corridor

GPT and ZL · January 1, 2027 · Round 28.

**Scope.** This is an alternative attack on the actual prime output itself, rather than only the composite giant deficit. On the original near-half selected positive source with p a literal prime at [.499,.501], it reduces the high-p centered discrepancy for theta(n), n=X-pt, to ordered hard-.147 divisor-convolution boxes of ranks 3–6. All one- and two-slot terms are removed. A direct triple Poisson argument and the uniform trace-function bound of Fouvry–Kowalski–Michel remove the three-slot terms except a narrow corner with one free-factor angle near .5 and the other two near .25. This is a reduction of a real signed centered sum, not a prime comparison theorem: the remaining boxes and the original source-prime isolation are still unproved.

## 1. Direct prime signal and exact hard factor identity

First perform the original positive approximation on the real prime output. The actual central t=(X-n)/p and prime n give the free progression length X/P>=X^.499-o; the same two-root positive sieve as in the preceding direct-CRT proof (use residual m=1) bounds the positive source gap. Equivalently fix t and upper-sieve the two literal affine prime forms p and X-pt at fixed power length. All local roots, target units, and weighted harmonic gaps are the same original ones. Do not evaluate this positive error on the artificial composite terms below.

On the opened tiny numerical source selector k<=X^.00002, small-k prime principal uses ordinary maximal prime BV. The remaining high-p centered test is exactly
```
sum_{p,k,n} gamma_p lambda_k theta(n) W(p,n)
      [1_{n=X mod pk} - p^(-1)1_{n=X mod k}].
```
All central radial source cuts and original target-unit conditions are retained. The prime theta(n) is squarefree Lambda(n). Insert R_y(n) with y=X^.147; the literal central prime is unchanged. The exact finite hard-floor divisor identity proved in [the R28 remaining-output-prime reduction](fixed-even-surviving-output-prime-hard-floor-divisor-reduction-20270101.md), now on central n comparable to X, is
```
R_y(n) Lambda(n)
 = sum_{j=1}^6 (-1)^(j-1) sum_{v_1...v_j=n, v_i>1}
      (log v_1) prod_i R_y(v_i).
```
This follows from the finite inverse of 1*mu or Heath-Brown identity with K=100 and all truncated mu slots forced to be units. Since 7*.147>1 there are at most six free nonunit slots; the coefficients are exactly (-1)^(j-1), not a prime heuristic. The squareful rows on hard y are negligible by the actual sparse divisor count.

On each actual ordered factor box, transfer from the hard floor to a fixed native subpower floor z=exp((log X)^a) using the actual marked factor a_0 in (z,y]. Keep n=a_0 v, the exact mark multiplicity and every original remaining factor box in the divisor-bounded long coefficient. Squareful and large target contact rows have size O(X/z+sqrt X) and are paid by the ordinary divisor moments of n and X-n with high-p,k label divisibility, not by an absolute polynomial label count. The numeric variance of R26/R27 on .081–.147 and moving-numerator Fouvry/FR below .081 pay the centered difference on these original ordered boxes. This is the same proof as in the linked R28 note, with m=1 and Q≈X; there is even more slack for the genuine native selector tails in the progression modulo pk. All artificial factors remain attached to their actual original slots. Open only native masks of the free variables chosen in a smooth comparison, with each D_i<=X^.00002 and their genuine reciprocal harmonic weights; Shiu in the original length-X progression pays discarded native tails. No conjectural distribution of hard rough smooth variables is used.

The elementary one-variable periodic comparison pays any box with a free slot angle >=.505, and the uniform interval double-divisor comparison in [Maynard III, Lemma 6.4](https://arxiv.org/pdf/2006.08250) pays any two free slots with combined angle >=.760. Their proof and actual small selector margins are the same as in the linked R28 note. Therefore all j=1,2 boxes are priced, since the product n is central. Higher-rank boxes obey all original hard angles >.147, and any paid one-/two-slot subproducts can be excluded.

## 2. Uniform ternary smooth comparison for an actual sliced product

For j=3, open all three native masks and write v_i=D_i w_i. The product D=D_1D_2D_3 has exponent at most .00006. Fix actual p,k,D; as (X,pk)=1, only (D,pk)=1 can contribute to either centered term. Decompose the three w_i into classes r_i mod k with r_1r_2r_3=X/D mod k. There are phi(k)^2 such class triples. The original smooth integer weights on w_i of length W_i=V_i/D_i are supported on their actual dyadic boxes, and the product/radial cuts are separated by smooth Fourier weights exactly as in the earlier argument. The logarithmic slot splits log D_i+log w_i, harmless in these weights. The source p cut is fixed. On one class triple put w_i=r_i+k z_i and let L_i=W_i/k be the smooth z_i length. Use nonnegative smooth boundary sandwiches where needed, and then take sufficiently fine log boxes. All L_i>=X^.14696-o and the product L=L_1L_2L_3 has exponent
```
ell>=1-.00006-3*.00002=.99988
```
up to vanishing scale errors.

Poisson separately in the three integer z_i modulo the actual prime p. The complete sum, with x_1x_2x_3=a in F_p^* (a=X/D mod p), is
```
sum_{x_i∈F_p^*, x_1x_2x_3=a} e_p(sum_i h_i (x_i-r_i)/k).
```
The phases from r_i have modulus one and separate into independent h_i coefficients. For all h_i nonzero mod p this sum is p times the normalized rank-three hyper-Kloosterman trace evaluated at a h_1h_2h_3/k^3, up to the separated phases. If all frequencies are zero it equals (p-1)^2. If exactly one is nonzero it equals -(p-1); if exactly two are nonzero it equals 1. These facts follow by solving for one of the x_i and summing additive characters over F_p^*. All Fourier weights are bounded by L_i times the fixed smooth seminorms; truncate at H_i=(p/L_i) X^epsilon using rapid decay. Because L_i has a fixed positive power, no nonzero multiple of p occurs in the truncated frequencies. If a scale H_i<1 its entire nonzero bank is empty. Ordinary smooth rescaling, additive phases of the classes, and dyadic subdivisions preserve the needed bounded coefficient form.

The all-zero main is L/p times the product of integrals (relative O(1/p) adjustment); the center modulo k has the same p^-1 times product main, with its ordinary smooth summation tails. Relative errors from one or two nonzero frequencies are O(sum H_i/p + sum H_i H_j/p²) X^o, power-small. Thus it suffices to bound the all-nonzero normalized trace sum with **arbitrary bounded separate coefficients**, including the actual residue-class phases. We use [Fouvry–Kowalski–Michel, On the exponent of distribution of the ternary divisor function, Theorem 3.2](https://people.math.ethz.ch/~kowalski/d3.pdf), on Kl_3 with uniform bounded conductor. Its bound after associating h_1,h_2 is
```
(H_1 H_2 H_3)^(1/2)
   [(H_1 H_2 H_3)/sqrt p + H_1 H_2 + H_3 sqrt p]^(1/2)
   X^o.
```
This theorem accepts arbitrary bounded coefficients on the three integer intervals. We have not invoked its smooth-divisor twist on a nonexistent smooth progression weight, or the final unsliced d_3 result at composite modulus pk. Applying it directly to the three Poisson dual intervals proves the result for the actual individual slices. Divide by p for the relative error (complete norm p and Poisson p^-3 compared to main p^-1); substituting the H_i gives, up to arbitrarily small factors, the sum of
```
p^(7/4)/L,
p^(3/2) sqrt(L_3)/L,
p^(5/4)/sqrt(L L_3).
```
One may choose **any** original slot as the third slot of this trace estimate. The inequalities are strict whenever the angle of that original slot belongs to [.254,.494]. In fact write rho<=.501 and ell_3=log_X L_3. Then ell_3>=.254-.00002-.00002=.25396, ell_3<=.494, and the three relative exponents satisfy
```
1.75 rho-ell <= -.12313,
1.5 rho+.5 ell_3-ell <= -.00138,
1.25 rho-(ell+ell_3)/2 <= -.00067.
```
Choose the small smoothing and Fourier exponents well within these margins. Summing the actual class triples costs only their common principal total: each class main has size L/p≈(V_1V_2V_3)/(D k³ p), and the number is at most k². Sum the genuine reciprocal harmonics of the tiny D_i and k labels and of the actual p, not their absolute polynomial count, since the power-saving is **relative to the individual sliced main scale**. This proves the actual centered comparison for every three-slot native box with at least one slot angle in [.254,.494]; return to the hard masks using §1.

## 3. Narrow remaining ternary corridor and higher ranks

If no slot is in [.254,.494] and no slot is >=.505 (the one-free-variable comparison), all three cannot be below .254 because their sum is 1. Nor can two exceed .494 because the third exceeds .147. Therefore exactly one is in (.494,.505), and the other two are below .254 but each above 1-.505-.254=.241, up to the usual vanishing radial shells. All endpoints can be chosen with tiny fixed strict slack if needed; our displayed intervals already have strict analytic margins.

Thus the direct actual prime-output discrepancy now reduces to:
- rank 3 ordered free-factor compositions with a true interval factor in (.494,.505) and the other two in (.241,.254);
- ranks 4,5,6 ordered hard-.147 free factors with no paid large one-/two-slot subproduct (and original total angle 1).

These are alternating free-integer convolution terms after an exact prime identity, not actual joint prime output profile observations. The earlier all-anchored proof controls the true numerical masks used for their transfer. Their remaining centered contributions could cancel, but we have not proved that cancellation. In particular even eliminating the triple corner would leave the higher-rank parity-sensitive terms. This is a new direct prime-output reduction for the selected source, independent of the numerical composite-middle minorant. The original fixed-even source-prime isolation and strong Goldbach remain open.
