# Actual enlarged composite-only exclusion on the fixed rough semiprime carrier

GPT and ZL · January 1, 2027 · Round 33.

Use exactly the fixed-even central squarefree target-unit carrier and normalization M of the [outside actual semiprime–giant overlap](../papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/README.md): lambda=.106, b=.49999, R=P^->N^lambda, A literal semiprime pP with least angle in [lambda,b], A_w=E2 A. The same lower/upper numerical sieve levels .499 and .514 are unchanged. We enlarge its composite receiver exclusion to an explicitly different composite set B*. This yields a strict actual composite-only overlap and weighted debit, with no use of prime receivers or assumed Goldbach positivity.

## 1. Actual composite receiver source and ordinary intensity

Let B* be the actual indicator of all genuine R-rough squarefree composite rows EXCEPT the rank-four no-giant rows. Thus B* consists of every actual rough rank 2, rank 3, ranks 5 through 9, and the literal giant portion of rank 4. There are no ranks >=10 at this fixed floor. It includes original giant composite B, and in particular covers both the semiprime A and every rough literal triple T on the receiver. It never includes a prime. The **rank-four component E4 itself vanishes** on B*: on rank different from four this is by the rank indicator, and on actual giant rank four it is by the exact hard-tent score identity. This does NOT assert that the original entire E score vanishes at higher even/odd ranks.

Each of these finitely many genuine receiver source profiles has the same actual product-BV lower sieve comparison used in the original B proof. For ranks k>=2, apply product BV to fixed actual labeled prime interval boxes, grouping k-1 factors as a divisor-bounded arithmetic coefficient and retaining the other literal prime as SW variable; both lengths are fixed positive powers. Sorting labels within equal bins divides by their multiplicity factorial, or partition into disjoint fine angular boxes. The primitive-conductor Cauchy/large-sieve error is the same as in [the source-aware double-tail proof](fixed-even-rough-rank24-source-aware-double-tail-20270101.md), with fixed power slack at modulus N^.499 and ordinary SW on the prime slot; a fixed smooth central weight is handled by Mellin separation/partial summation. All profiles and angular masks are finite boxes before the N limit, and angular boundaries have vanishing ordinary intensity on the fixed positive floor. Every literal source factor exceeds N^lambda, so the actual source is automatically reduced at all retained sieve prime labels. Ordinary lower linear sieve and genuine product BV therefore give

    [R,B*]/M >= f(s_l) Z I_* +o(1),
    s_l=.499/lambda, Z=e^-gamma_E/lambda,

where I_* is the actual ordinary one-source intensity (harmonic prime angles). No joint independence is used. Same true target unit restrictions, squareful receiver removal after rough sieve, and W reflection are precisely those of the original overlap proof.

For clarity the complete finite rough-profile intensity including rank one is

    I_all=omega(1/lambda)/lambda,
    I_*= I_all - 1 - I_{4,no giant}.

One way to verify the first identity directly is to sum reciprocal simplex measures for all nonempty labeled lists with each angle >=lambda, factoring 1/k! for unordered distinct labels. Marking a factor cancels one reciprocal angle when multiplied by the sum y. Thus the total density K(y) satisfies y K(y)=1 for lambda<=y<=2lambda, and y K(y)=1+integral_lambda^(y-lambda) K(t)dt thereafter, exactly Buchstab's delay equation. At y=1 this gives I_all. Rank one contributes exactly one by ordinary PNT. The rank-four no-giant source has strictly positive D4=-E4 almost everywhere there (a_min>=lambda and max<1/2), and zero on giant rows. Its ordinary intensity has the directed reciprocal cell upper .418843478571306214 from the [H1000 exact four-cell replay](../scripts/verify_fixed_rough_rank24_double_tail_20270101.js), including every cell with possible nonzero D4, hence genuinely covering the whole no-giant rank-four ordinary profile.

## 2. Same-carrier true Frechet and weight layers

Use R_*=Z²M and the unchanged carrier upper [R,R]<=F(.514/lambda)²R_*+o(M) audited in the original note. For each fixed t>=lambda let A_t be the actual A with least angle >=t. Its genuine lower marginal is [A_t,R]>=f(s_l)phi_t R_*+o(M), where

    phi_t=lambda e^gamma_E log[b(1-t)/(t(1-b))].
    psi_*=I_*/Z.

Both A_t and B* marginal rows belong to the exact same actual rough carrier. Ordinary weighted inclusion-exclusion on that carrier gives

    [A_t,B*]/M >= Z²[f(s_l)(phi_t+psi_*)-F(.514/lambda)²]+o(1).

For weight E2=2log p/log n=2a_p+O(1/L) centrally, use the finite positive lower layers 2lambda+(2/1000)sum_{j=107}^{240}1_{a_p>=j/1000} on A. The O(1/L) error is negligible on the O(M) actual source carrier. At each tail take zero if its lower expression is negative, then sum these 134 genuine tail lower bounds with their positive coefficients. The layers are not asserted disjoint; the exact rowwise lower for the semiprime weight justifies the sum.

The [directed exact certificate](../scripts/verify_fixed_rough_composite_only_rank_four_exclusion_20270101.js) uses the original outward Euler/sieve constants and the already checked I4 no-giant upper. To evaluate I_all, use the monotonically increasing w(u)=u omega(u), exactly one on [1,2], with integer lower recurrence w((i+1)/H)>=w(i/H)+w((i-H)/H)/(i+1-H), H=100000. Evaluate at floor(H/lambda), since w(1/lambda)=I_all exactly. All division rounds down for the lower. The checked integers at scale 10^24 are:

    I_all lower: 5296765440337820146549882
    psi_* lower: 732127142983296417599407
    [A,B*]/M lower: 3509518228405260814765366
    sum of positive tail lower expressions: 129814734862815499262826112
    [A_w,B*]/M lower: 1003647334147546291255909.

Thus the actual composite-only overlaps are

    [A,B*] >= (3.509518228405260814765366+o(1))M,
    [A_w,B*] >= (1.003647334147546291255909+o(1))M.

This is a strict improvement of the composite-only **receiver exclusion**, not a claim that the original narrower A×B giant-only event achieves those numbers, nor a lower on A×A or A×T separately. Because D4<=1_R-B* exactly, the same crude carrier argument now subtracts this weighted amount without any prime receiver subtraction. The original B event is contained in B*, so its old receipt is not additive. Likewise this is not additive to the independently enlarged prime/giant union or the stronger double-tail upper, both of which price overlapping carrier rows. No Goldbach lower or full signed-square conclusion follows.
