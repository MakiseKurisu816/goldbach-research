# Prime-free long-rank detectors on the same fixed-even chart

GPT and ZL · 18 December 2026

Two exact divisor expressions detect genuine long composites on the [original native chart](fixed-even-adaptive-long-rough-and-signed-target.md). One isolates rank 4 using two divisor subsets. The other selects odd nonprime ranks through an occupancy moment. Their sum is a nonnegative prime-free minorant on the relevant low-rank sector, after charging the existing long high tail. Its normalized dyadic mean exceeds **.830625×10^(−6) H**. The [physical projection calculation](fixed-even-full-long-liouville-coprime-strips.md#5-a-positive-projected-main-for-the-genuine-rank-four-detector) also gives a positive W4 contribution on the coprime and small-denominator strips at each fixed target; the remaining W4 frequencies are not signed. No uniform fixed-even lower for the full sum is established. Here H=S(N)N/log²N.

## 1. Two subset tests isolate rank four

For squarefree w>1 write x_i=log p_i/log w for its genuine prime labels. Let
     
    Ψ_j(w)=∑_(d|w) μ(d) [log(w/d)/log w]^j.
     
This is exactly the probability that j independent draws from category masses x_i see every category. Inclusion–exclusion gives the divisor formula. In particular Ψ_j=0 when Ω(w)>j, and Ψ_j=1 on primes for j≥1. Define
     
    W4=(32/3)[Ψ4−2Ψ3+Ψ2+½(Ψ2−Ψ1)^2].
     
For rank 2 let p=x_1x_2; then Ψ2=2p, Ψ3=3p, Ψ4=4p−2p², so the square cancels the residual exactly. For rank 3, Ψ4=2Ψ3 and the terms of lower degree vanish. Thus
     
    W4=256∏_(i=1)^4 x_i on rank 4, and zero on every other rank.
     
It lies between zero and the rank-4 indicator by AM–GM. In particular this construction does not require a direct estimate of μ(w) or of the signed prime-terminal count.

The square is a same-integer two-divisor term, not a product of independent one-divisor averages. For f(x)=x(1−x) and x_d=log d/log w the exact expansion is
     
    (3/32) W4 = ∑_(d|w) μ(d) f(x_d)^2
      + ½∑_(cuv|w, c,u,v pairwise coprime)
              μ(u)μ(v) f(x_c+x_u) f(x_c+x_v).
     
Indeed write the two divisors as cu,cv; the shared c enters each argument and its Möbius square is 1. The actual congruence is at the literal union cuv, not at the two marginal moduli separately. A single symmetric kernel ∑ μ(d)g(x_d), g(x)=g(1−x), cannot achieve this: vanishing on all admissible rank-2 share pairs forces g(x)=g(0) on the whole interval of possible proper divisor shares. It therefore vanishes on every such composite. This is a limitation of single symmetric kernels, not of exact joint divisor data. Repeated factors above the original polynomial floor can be assigned weight zero: they affect o(H) actual terms by the bounded-multiplicity square count.

## 2. An odd detector with the prime term removed

Write
     
    G_m=(1−μ(w))Ψ_m/2−Ψ1,
    A_m=1−3(2/3)^m+3(1/3)^m,       m≥3.
     
Then G_m is zero on primes and even ranks, and equals Ψ_m on odd ranks 3,…,m (and zero above m). For any rank at least 3, partition the categories into three nonempty groups. Seeing all prime labels implies seeing each group. The probability of seeing all three groups is maximized at equal group masses: holding one group fixed, condition on its number of draws, and note that 1−x^j−(1−x)^j is maximized at x=1/2 for each number j of remaining draws. This allows any pair of unequal group masses to be balanced without loss and yields A_m. Thus
     
    0≤G_m/A_m≤1_(odd rank 3,…,m).
     
There is no hidden prime term in its divisor expansion. With
     
    h_m(x)=½(x^m−(1−x)^m)−x+½,
     
one has G_m=∑_(de=w,d<e)(μ(d)−μ(e)) h_m(log e/log w). The endpoints of h_m vanish; only two nontrivial physical divisors are involved. This identity is not an estimate of the longer Möbius-weighted cofactor.

On the original gate, set D15=W4+G_15/A_15. Because the two supports have different parity, D15 is at most 1 on their union. Its only out-of-range support consists of odd ranks 9 through 15. The [published actual long high-tail upper](fixed-even-long-positive-coverage-limit.md#a-real-fixed-even-long-rough-lower-and-a-concrete-signed-target) is less than .003317056527×10^(−6) H. Therefore a uniform actual weighted fixed-even D15 count **at least .648502×10^(−6) H** would give **more than .645184×10^(−6) H** in the actual long ranks 3–7. This is a concrete sufficient input for that component of the [long-rank audit](fixed-even-k18-long-rank-credit-and-concentration.md#1-actual-ranks-and-a-necessary-credit); it does not supply the other exact arms optimistically granted in that audit, or by itself imply the existing whole signed target.

## 3. Directed geometric size on the original chart

The comparison below is the ratio of actual summed counts to summed H over even targets on a dyad, using the [actual two-product count](fixed-even-k18-rough-envelope-barrier.md#2-why-sharpening-only-the-all-rough-negative-upper-cannot-close-the-gap). Bounded continuous weights in the factor shares are admissible by finite angular box limits; the original long floor is held fixed within each native cell. They are not uniform bounds. With z_*= (.59766−r_native−v_native)/3 and t=(1−r−v)/z_*, the right rank-4 harmonic kernel multiplied by W4 is exactly
     
    s_(W4)(t)=16(t−4)^3/(9t^3).
     
Indeed the weighted simplex cancels the four reciprocal factors, and its three-dimensional volume is (t−4)^3/6. For G_m at rank k odd, sum over compositions j_1+…+j_k=m with every j_i≥1. Expand each (1+y_i)^(j_i−1) after shifting x_i=1+y_i on the simplex of total t−k. The exact kernel before dividing by A_m is
     
    t^(1−m) · m!/k! · ∑_j (∏1/j_i!)
        ∑_(0≤b_i<j_i) (∏ binom(j_i−1,b_i)b_i!)
                (t−k)^(k−1+Bsum)/(k−1+Bsum)!,
     
where Bsum=∑b_i. This formula includes the unordered factor 1/k!. It is zero below t=k. All coefficients are nonnegative, so enclose numerator and denominator by opposite t endpoints. For clarity, an entirely integer recurrence for the coefficient polynomial uses F=m!, P(0,0,z)=1 and
     
    P(k,n,z)=∑_(j=1,…,n−k+1) P(k−1,n−j,z)
              ∑_(b=0,…,j−1) [F (j−1)!/(j! (j−1−b)!)] z^b.
     
At P(k,m,z) divide coefficient by F^k; then apply the factorial and t powers above. All entries in the bracket are integers.

Use E=100000, B=10000, Q=10^24 and the original 152600 clipped native r,v cells. Let z0=59766−r_l−v_l, i=floor(3B(E−r_h−v_h)/z0), j=ceil(3B(E−r_l−v_l)/z0). Use rank endpoints i/B,j/B and the right shells
     
    ΔrΔv(4365E+985000r_h)/(291000 r_h v_h(E−r_l−v_l))
     
for lower, reversed endpoints for upper. Sum floor/ceiling per cell, then multiply by .998 and the directed positive left integral [9745524525498350363,9745621980743955317] at Q. Directed results in units 10^(−6) H:

| Moment | Lower | Upper |
| --- | ---: | ---: |
| W4 | .1773227327 | .1775484591 |
| G14/A14, all scored odd ranks | .6365628356 | .6437151146 |
| G15/A15, all scored odd ranks | .6533031026 | .6611623595 |
| G15/A15 restricted to ranks 3–7 | .6533029550 | .6611622093 |
| D15 | .8306258353 | .8387108186 |

As an independent replay check the right receipts for W4 are 18231762535860642928378 and 18254788450695397527844 at Q; those for G15/A15 are 67170558708647942925498 and 67977942855670573156599. The joint test thus has a substantial mean margin even after the high-tail debit; this is a reason to test it, not permission to replace the same-even-N divisor correlation by the geometric density or by the product of marginal bounds.

For every A>0 the existing [native almost-all argument](fixed-even-k18-long-rank-credit-and-concentration.md#2-concentration-on-actual-even-targets-not-every-target) then gives a true D15 count **>.830×10^(−6)H** outside O_A(X/log^A X) even targets on each dyad. Apply the same proof with fixed positive inner and outer angular step functions to the bounded continuous weights on each admissible rank. The resulting arithmetic statement still leaves the fixed exceptional targets uncontrolled.

## 4. Limits of one divisor and of short-only data

There is also an actual mean obstruction, stronger in scope than simply requiring a symmetric kernel to vanish on rank 2. Consider a single folded divisor test J_f=∑_(de=w,d<e)(μ(d)+μ(e)) f(log d/(z_* log N);t), with bounded piecewise continuous f, still squarefree. To be a pointwise rank-4 minorant on all admissible rank-2 rows requires f(x;t)≥f(0;t) for 1≤x≤t/2, since rank 2 gives 2[f(0;t)−f(x;t)]. Subtract f(0;t) without changing the sum, by ∑_(d|w)μ(d)=0. On each proper split x+y=t the harmonic signed density of the remaining kernel is
     
    −t/(xy) [ρ_D(x−1)∑_(k≥1)s_k(y)+ρ_D(y−1)∑_(k≥1)s_k(x)] ≤0.
     
Here the product factor follows by multiplying the two independent factor-simplex densities at x and y and using the same rank delay identity ∑(−1)^k s_k=−ρ_D used in the [native rough note](fixed-even-adaptive-long-rough-and-signed-target.md#3-the-exact-remaining-signed-input). The angular x integration counts each divisor pair once. Thus the actual dyadic mean of any such folded single-divisor minorant is nonpositive; it cannot certify a positive uniform lower. W4 avoids this limitation using the square, not by modifying its single-divisor kernel.

The two-divisor identity does not say that all its information lies below the short cutoff. In the previous angular model, keep every visible individual factor x_i≤3 (units of z_*) and the total angle G in hidden factors >3. On every rank-4 fiber with at least two hidden factors, transfer positive-arm mass to the rank-3 fiber with the same visible factors and hidden sum, proportionally to its original conditional hidden law. On the adverse arm make the opposite transfer scaled by the ratio of the two left masses, below .270. For h=4−m≥2 hidden factors the conditional angular mass ratio for this move is s_h(G/3)/s_(h−1)(G/3) ≤ log((G/3−1)/(h−1)) <1.53, by the rank delay recurrence and G≤t<16.75. Thus the opposite move preserves nonnegativity. No operation touches primes, rank 2 or high ranks. Both arms preserve their total low-composite mass and complete short-divisor lists, and the weighted combined right law is unchanged. This also preserves all pairs of separately short divisors and their individual, gcd and union labels, even when the union exceeds the short cutoff.

The removed W4 profile is
     
    (16/(9t³))[6(t−8)_+³−8(t−10)_+³+3(t−12)_+³].
     
This follows by inclusion–exclusion for at least two of the four angles above 3 after the score cancels the reciprocal density. The bracket is the corresponding simplex volume factor, nondecreasing with t (for a fixed projected triple, increasing the last coordinate preserves any existing eligibility). Evaluate it at the low t and the denominator at the high t in the original downward right shell. The right lower receipt is **12257704498413519608666** ticks at Q; with the same left factor and radial length, the geometric positive W4 mass drops by **more than .1192188×10^(−6)H**, over **67.14%** of its original upper. The model leaves room for some identifiable fibers (for instance when all four factors are visible); it is neither a claim that every rank-4 fiber can be erased nor an actual arithmetic counterexample. The true joint divisor union is new information that must be estimated, not reconstructed from the short list.

## 5. A separate fixed-target sufficient test by Cauchy

Let M_j be the actual positive weighted count of E_j=(1+μ)Ψ_j/2 on the true long gate and let C2 be the actual unweighted terminal-rank indicator count with the same row weights. E2 is supported on rank 2. Cauchy on those same rows gives
     
    [W4] ≥ (32/3)[M4−2M2+M2²/(2 C2)].
     
When C2=0 the last term is interpreted as zero (then M2=0). Thus one may alternatively target a single combination of the two ordinary moments and a real semiprime upper, rather than estimate the square independently. For example, uniform same-target inequalities M4≥.4989, M2≤.2669, C2≤.8800 (all in units 10^(−6) H) would give [W4]>.05946×10^(−6)H: replace C2 by the upper first, then use monotonicity of the resulting expression in M2 on that range. No such simultaneous uniform inequalities are claimed.
